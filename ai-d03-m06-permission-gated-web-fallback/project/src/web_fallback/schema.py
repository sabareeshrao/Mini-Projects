from dataclasses import dataclass
from typing import Literal

from adaptive_router.schema import DirectTask

@dataclass(frozen=True)
class Evidence:
    id: str
    source_type: Literal["local", "web"]
    text: str
    url: str | None = None
    title: str | None = None
    file: str | None = None
    page: int | None = None
    score: float | None = None


@dataclass(frozen=True)
class SearchAttempt:
    method: str
    status: int | None
    outcome: str

@dataclass(frozen=True)
class FallbackState:
    route: str
    routing_reason: str
    web_allowed: bool
    status: Literal["local_evidence", "web_evidence", "direct", "refused"]
    reason: str
    direct_task: DirectTask | None = None
    local_status: str | None = None
    local_reason: str | None = None
    local_evidence: tuple[Evidence, ...] = ()
    web_evidence: tuple[Evidence, ...] = ()
    search_query: str | None = None
    redactions: tuple[str, ...] = ()
    web_calls: int = 0
    http_attempts: tuple[SearchAttempt, ...] = ()
