from dataclasses import dataclass
from typing import Literal
from pydantic import BaseModel, Field
from document_grader.schema import GradeDoc
from web_fallback.schema import Evidence


class Contract(BaseModel):
    model_config = GradeDoc.model_config

class Claim(Contract):
    text: str = Field(min_length=1, max_length=500)
    citation_ids: list[str] = Field(min_length=1, max_length=5)


class GroundedDraft(Contract):
    claims: list[Claim] = Field(max_length=5)

class GroundingVerdict(Contract):
    grounded: bool
    unsupported_claims: list[int] = Field(max_length=5)


class DirectDraft(Contract):
    text: str = Field(min_length=1, max_length=4000)

class DirectVerdict(Contract):
    valid: bool
    introduced_claims: list[str] = Field(max_length=5)
    reason: str = Field(min_length=1, max_length=300)

@dataclass(frozen=True)
class DraftResult:
    question: str
    source_status: str
    status: Literal["grounded", "invalid", "insufficient_evidence", "direct_valid", "direct_invalid"]
    reason: str
    answer: str | None = None
    draft: GroundedDraft | DirectDraft | None = None
    verdict: GroundingVerdict | DirectVerdict | None = None
    citations: tuple[Evidence, ...] = ()
    unsupported_texts: tuple[str, ...] = ()
    model_calls: int = 0
