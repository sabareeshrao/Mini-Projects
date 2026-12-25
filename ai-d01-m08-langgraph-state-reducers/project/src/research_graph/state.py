from operator import add
from typing import Annotated, TypedDict

from grounded_claims.extract import Finding


class ResearchFields(TypedDict):
    question: str
    sub_questions: list[str]
    sources: dict[str, str]
    round: int
    report: str
    verdict: str


class ResearchState(ResearchFields):
    findings: Annotated[list[Finding], add]


class NoReducerState(ResearchFields):
    findings: list[Finding]


def initial_state(question: str) -> ResearchState:
    if not isinstance(question, str) or not question.strip():
        raise ValueError("invalid_question")
    return {"question": question, "sub_questions": [], "findings": [],
            "sources": {}, "round": 0, "report": "", "verdict": "pending"}
