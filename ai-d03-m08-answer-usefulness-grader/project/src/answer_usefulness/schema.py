from dataclasses import dataclass
from typing import Literal
from pydantic import Field
from grounded_draft.schema import Contract


class UsefulnessVerdict(Contract):
    useful: bool
    reason: str = Field(min_length=1, max_length=300)


@dataclass(frozen=True)
class UsefulnessResult:
    question: str
    upstream_status: str
    status: Literal["useful", "rewrite_ready", "refused"]
    reason: str
    answer: str | None = None
    verdict: UsefulnessVerdict | None = None
    rewritten_query: str | None = None
    usefulness_calls: int = 0
    rewrite_attempts: int = 0
    remaining_rewrite_credit: int = 0
