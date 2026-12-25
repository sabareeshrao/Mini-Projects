from dataclasses import dataclass
from operator import add
from typing import Annotated, TypedDict

from sql_draft.generator import Generation
from sql_validator.contract import Validation
from sql_executor.contract import Execution

MAX_ATTEMPTS = 3
RECURSION_LIMIT = 16


@dataclass(frozen=True)
class Trace:
    node: str
    outcome: str
    attempts: int


class State(TypedDict):
    original: str
    question: str
    context: dict
    selected_tables: tuple[str, ...]
    clarification: dict | None
    draft: Generation | None
    approval: Validation | None
    result: Execution | None
    feedback: str | None
    last_safe_sql: str | None
    last_safe_attempt: int | None
    status: str
    reason: str
    next_node: str
    trace: Annotated[list[Trace], add]


def initial(question: str) -> State:
    return dict(original=question, question=question, context={}, selected_tables=(),
                clarification=None, draft=None, approval=None, result=None,
                feedback=None, last_safe_sql=None, last_safe_attempt=None,
                status="pending", reason="pending", next_node="clarify", trace=[])
