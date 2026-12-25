from dataclasses import dataclass
from operator import add
from typing import Annotated, Literal, TypedDict
from document_grader.schema import GradingState
from grounded_draft.schema import DraftResult
from local_retrieval.retrieval import SearchReply
from web_fallback.schema import FallbackState

MAX_RETRIES = 2
MAX_REWRITES = 1
MAX_REGENS = 2
MAX_RETRIEVALS = 2
MAX_WEB_GATES = 1
MAX_MODEL_CALLS = 14
RECURSION_LIMIT = 24


@dataclass(frozen=True)
class TraceEvent:
    node: str
    outcome: str
    model_calls: int
    relevant_count: int | None = None


class RagState(TypedDict):
    question: str
    query: str
    route: str
    source: FallbackState | None
    search: SearchReply | None
    grading: GradingState | None
    draft: DraftResult | None
    answer: str | None
    status: Literal["pending", "accepted", "refused"]
    reason: str
    rewrites: int
    regenerations: int
    retrievals: int
    web_gates: int
    web_calls: int
    next_node: str
    trace: Annotated[list[TraceEvent], add]


def initial_state(question: str) -> RagState:
    return dict(question=question, query=question, route="unrouted", source=None,
                search=None, grading=None, draft=None, answer=None,
                status="pending", reason="pending", rewrites=0, regenerations=0,
                retrievals=0, web_gates=0, web_calls=0, next_node="route", trace=[])
