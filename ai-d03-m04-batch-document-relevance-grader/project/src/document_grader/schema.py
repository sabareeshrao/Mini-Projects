from dataclasses import dataclass
from typing import Literal

from pydantic import BaseModel, ConfigDict, Field
from structured_output.schema import LanguageFact
from local_retrieval.retrieval import Hit


class GradeDoc(BaseModel):
    model_config = ConfigDict(**(LanguageFact.model_config | {"str_strip_whitespace": False, "frozen": True}))
    id: str = Field(min_length=1)
    relevant: bool


class GradeBatch(BaseModel):
    model_config = ConfigDict(**(LanguageFact.model_config | {"frozen": True}))
    grades: list[GradeDoc] = Field(max_length=6)


@dataclass(frozen=True)
class GradeLog:
    id: str
    relevant: bool
    status: Literal["accepted", "missing", "invalid", "duplicate", "batch_invalid", "backend_error"]


@dataclass(frozen=True)
class GradingState:
    grades: tuple[GradeLog, ...]
    relevant_hits: tuple[Hit, ...]
    relevant_count: int
    issues: tuple[str, ...]
    model_calls: int
    status: Literal["ok", "partial", "batch_invalid", "backend_error", "empty"]
    corpus_sha256: str
    embedding_id: str
    backend: str
    model: str
    mode: str
