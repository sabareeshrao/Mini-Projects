from dataclasses import dataclass
from typing import Literal

from pydantic import BaseModel, ConfigDict
from structured_output.schema import LanguageFact


class RouteQuery(BaseModel):
    model_config = ConfigDict(**LanguageFact.model_config, frozen=True)
    datasource: Literal["vectorstore", "web", "direct"]


@dataclass(frozen=True)
class DirectTask:
    operation: Literal["summarize", "rewrite", "uppercase", "lowercase"]
    text: str


@dataclass(frozen=True)
class RouteState:
    route: RouteQuery
    attempts: int
    reason: Literal["model", "retry", "invalid_output", "backend_error", "direct_guard"]
    web_allowed: bool
    next_action: Literal["vectorstore", "web", "await_web_permission", "direct"]
    direct_task: DirectTask | None
    backend: str
    model: str
    mode: str
    corpus_sha256: str
