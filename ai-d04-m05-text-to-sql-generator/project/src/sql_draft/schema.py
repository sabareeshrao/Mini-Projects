import json
import re

from pydantic import BaseModel, ConfigDict, Field, ValidationError, model_validator
from structured_output.schema import LanguageFact


MAX_REPLY_BYTES = 8192
MAX_SQL_CHARS = 4000
MAX_REASON_CHARS = 400
MAX_QUESTION_CHARS = 300


class SQLDraft(BaseModel):
    model_config = ConfigDict(**LanguageFact.model_config)
    sql: str | None = Field(max_length=MAX_SQL_CHARS)
    reasoning: str = Field(min_length=1, max_length=MAX_REASON_CHARS)
    needs_clarification: bool
    clarifying_question: str | None = Field(max_length=MAX_QUESTION_CHARS)

    @model_validator(mode="after")
    def consistent(self):
        if self.needs_clarification:
            if self.sql is not None or not self.clarifying_question:
                raise ValueError("Clarification requires a question and null SQL.")
        elif not self.sql or self.clarifying_question is not None:
            raise ValueError("A draft requires SQL and null clarification.")
        return self


def unique_object(pairs):
    result = {}
    for key, value in pairs:
        if key in result:
            raise ValueError("Duplicate JSON property.")
        result[key] = value
    return result


def screen_sql(sql: str) -> None:
    text = sql.rstrip()
    if text.endswith(";"):
        text = text[:-1].rstrip()
    if not re.match(r"^SELECT\b", text, re.IGNORECASE):
        raise ValueError("Only SELECT drafts are supported.")
    if any(marker in text for marker in (";", "--", "/*", "*/", "\x00")):
        raise ValueError("Comments or multiple statements are unsupported.")
    wildcard = r"(?:\bSELECT\s+(?:(?:DISTINCT|ALL)\s+)?|[,.(]\s*)\*"
    if re.search(wildcard, text, re.IGNORECASE):
        raise ValueError("Use explicit columns, not wildcard projections.")


def parse_draft(raw: str) -> SQLDraft:
    if not isinstance(raw, str) or len(raw.encode("utf-8")) > MAX_REPLY_BYTES:
        raise ValueError("Invalid or oversized model reply.")
    try:
        data = json.loads(raw, object_pairs_hook=unique_object)
        draft = SQLDraft.model_validate(data)
    except (ValueError, ValidationError, RecursionError):
        raise ValueError("Invalid structured SQL output.") from None
    if draft.sql is not None:
        screen_sql(draft.sql)
    return draft
