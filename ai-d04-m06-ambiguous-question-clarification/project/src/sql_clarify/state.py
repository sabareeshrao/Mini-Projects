import json
from typing import Literal

from pydantic import BaseModel, ConfigDict, Field, ValidationError, model_validator
from structured_output.schema import LanguageFact
from schema_link.context import asks_restricted
from schema_link.policy import MAX_QUESTION_BYTES

from sql_draft.generator import Generation
from sql_draft.schema import unique_object


MAX_TURNS = 3
MAX_STATE_BYTES = 16000
STRICT = ConfigDict(**LanguageFact.model_config, frozen=True)


def check_question(question: str) -> str:
    if not isinstance(question, str) or not question.strip():
        raise ValueError("Question must be nonempty.")
    if len(question.encode("utf-8")) > MAX_QUESTION_BYTES:
        raise ValueError("Question exceeds the byte limit.")
    if asks_restricted(question):
        raise ValueError("Requested context is not authorized.")
    return question.strip()


class Choice(BaseModel):
    model_config = STRICT
    id: str = Field(min_length=1, max_length=40)
    label: str = Field(min_length=1, max_length=160)


class Clarification(BaseModel):
    model_config = STRICT
    kind: Literal["choice", "restatement"]
    rule_id: str | None
    question: str = Field(min_length=1, max_length=400)
    options: list[Choice] = Field(max_length=4)

    @model_validator(mode="after")
    def consistent(self):
        if self.kind == "choice":
            if not self.rule_id or not self.options or len({o.id for o in self.options}) != len(self.options):
                raise ValueError("Choice clarification needs distinct options and a rule.")
        elif self.rule_id is not None or self.options:
            raise ValueError("Restatement cannot contain rule choices.")
        return self


class Resolution(BaseModel):
    model_config = STRICT
    asked: str = Field(min_length=1, max_length=400)
    answer: str = Field(min_length=1, max_length=500)
    resolved_question: str = Field(min_length=1, max_length=500)


class Session(BaseModel):
    model_config = STRICT
    version: Literal[1]
    original_question: str = Field(min_length=1, max_length=500)
    effective_question: str = Field(min_length=1, max_length=500)
    history: list[Resolution] = Field(max_length=MAX_TURNS)
    status: Literal["pending", "draft"]
    clarification: Clarification | None
    generation: Generation | None
    model_calls: int = Field(ge=0, le=MAX_TURNS + 1)

    @model_validator(mode="after")
    def consistent(self):
        check_question(self.original_question)
        check_question(self.effective_question)
        for turn in self.history:
            check_question(turn.resolved_question)
        expected = self.history[-1].resolved_question if self.history else self.original_question
        if self.effective_question != expected:
            raise ValueError("Session history does not match effective question.")
        if self.model_calls > len(self.history) + 1:
            raise ValueError("Session call count does not match its history.")
        if self.status == "pending":
            if self.clarification is None or self.generation is not None:
                raise ValueError("Pending session cannot contain a SQL draft.")
        elif self.clarification is not None or self.generation is None:
            raise ValueError("Draft session requires a generation and no clarification.")
        elif self.generation.status != "draft" or self.generation.draft.needs_clarification:
            raise ValueError("Session requires a completed unexecuted draft.")
        return self


def dump_session(session: Session) -> str:
    text = session.model_dump_json(indent=2)
    if len(text.encode("utf-8")) > MAX_STATE_BYTES:
        raise ValueError("Session exceeds its byte limit.")
    return text


def load_session(raw: str) -> Session:
    if not isinstance(raw, str) or len(raw.encode("utf-8")) > MAX_STATE_BYTES:
        raise ValueError("Invalid or oversized session.")
    try:
        json.loads(raw, object_pairs_hook=unique_object)
        return Session.model_validate_json(raw)
    except (ValueError, ValidationError, RecursionError):
        raise ValueError("Invalid session JSON.") from None
