from dataclasses import dataclass
from typing import Literal

from pydantic import BaseModel, ConfigDict, Field
from document_grader.schema import GradeDoc, GradingState
from local_retrieval.retrieval import Hit, SearchReply


class RewriteQuery(BaseModel):
    model_config = ConfigDict(**(GradeDoc.model_config | {"str_strip_whitespace": True}))
    query: str = Field(min_length=1, max_length=4000)


@dataclass(frozen=True)
class RetrievalRound:
    retrieval_query: str
    search: SearchReply
    grading: GradingState


@dataclass(frozen=True)
class TraceEvent:
    action: Literal["retrieve", "grade", "rewrite", "stop"]
    query: str
    outcome: str
    relevant_count: int | None = None


@dataclass(frozen=True)
class CorrectionState:
    original_question: str
    rewritten_query: str | None
    rounds: tuple[RetrievalRound, ...]
    trace: tuple[TraceEvent, ...]
    relevant_hits: tuple[Hit, ...]
    relevant_count: int
    status: Literal["sufficient", "weak_evidence"]
    reason: str
    selected_round: int | None
    retrieval_attempts: int
    rewrite_attempts: int
    grade_calls: int
    correction_credit: int
    corpus_sha256: str
    embedding_id: str
    backend: str
    model: str
    mode: str
