from dataclasses import dataclass
from pathlib import Path

from schema_link.context import build_context
from .prompt import build_messages
from .provider import Provider
from .schema import SQLDraft, parse_draft


@dataclass(frozen=True)
class Generation:
    mode: str
    status: str
    selected_tables: tuple[str, ...]
    attempts: int
    draft: SQLDraft

    def to_dict(self) -> dict:
        return {"mode": self.mode, "status": self.status,
                "selected_tables": list(self.selected_tables), "attempts": self.attempts,
                "draft": self.draft.model_dump()}


def generate(path: Path, question: str, provider: Provider,
             selection_json: str | None = None) -> Generation:
    context = build_context(path, question, selection_json)
    status = context["status"]
    if status == "restricted":
        raise ValueError("Requested context is not authorized.")
    if status in ("clarify", "unknown"):
        options = context["clarifications"]
        question_text = options[0]["question"] if options else "Which approved business metric do you mean?"
        draft = SQLDraft(sql=None, reasoning=context["message"], needs_clarification=True,
                         clarifying_question=question_text)
        return Generation("NO_MODEL", "clarification", (), 0, draft)
    messages = build_messages(question, context)
    reply = provider.complete(messages)
    draft = parse_draft(reply.output_text)
    status = "clarification" if draft.needs_clarification else "draft"
    return Generation(provider.mode, status, tuple(context["selected_tables"]), 1, draft)
