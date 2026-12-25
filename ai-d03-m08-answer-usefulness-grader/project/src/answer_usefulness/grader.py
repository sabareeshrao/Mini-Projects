from dataclasses import replace
from math import isfinite
from corrective_retrieval.rewrite import rewrite_once
from grounded_draft.evidence import render, validate_citations
from grounded_draft.pipeline import invoke
from grounded_draft.prompts import prompt
from grounded_draft.schema import DraftResult, GroundedDraft, GroundingVerdict
from grounded_draft.schema import DirectDraft, DirectVerdict
from local_retrieval.retrieval import Hit
from switchable_llm.adapter import Adapter
from .schema import UsefulnessResult, UsefulnessVerdict


def usefulness_prompt(result: DraftResult) -> str:
    instruction = (
        "Decide whether the accepted answer directly and adequately fulfills the original request. "
        "Reject irrelevant, incomplete or evasive answers even if factual claims are supported. "
        "For direct tasks check the requested transformation and task fulfillment. "
        "Do not re-grade factual support. Give a short reason."
    )
    return prompt("usefulness", instruction, UsefulnessVerdict, {
        "question": result.question, "answer": result.answer,
        "upstream_status": result.status,
    })


def eligible(result: DraftResult) -> bool:
    if not isinstance(result.answer, str) or not result.answer.strip() or len(result.answer) > 8000:
        return False
    if result.unsupported_texts:
        return False
    if result.status == "grounded":
        if not isinstance(result.draft, GroundedDraft) or not result.draft.claims:
            return False
        if not isinstance(result.verdict, GroundingVerdict) or not result.verdict.grounded or result.verdict.unsupported_claims:
            return False
        if not result.citations or len({e.id for e in result.citations}) != len(result.citations):
            return False
        try:
            return validate_citations(result.draft, result.citations) == result.citations and render(result.draft) == result.answer
        except ValueError:
            return False
    if result.status == "direct_valid":
        return (isinstance(result.draft, DirectDraft) and result.draft.text == result.answer
                and isinstance(result.verdict, DirectVerdict) and result.verdict.valid
                and not result.verdict.introduced_claims and not result.citations)
    return False


def local_hints(result: DraftResult) -> tuple[Hit, ...]:
    return tuple(Hit(e.id, e.file, e.page, e.text, e.score)
                 for e in result.citations if e.source_type == "local"
                 and type(e.page) is int and e.page > 0 and bool(e.file)
                 and type(e.score) in {int, float} and isfinite(e.score))


def grade_usefulness(adapter: Adapter, result: DraftResult, *, rewrite_credit: int) -> UsefulnessResult:
    if type(rewrite_credit) is not int or rewrite_credit not in {0, 1}:
        raise ValueError("invalid_rewrite_credit")
    if not isinstance(result.question, str) or not result.question.strip() or len(result.question) > 4000:
        raise ValueError("invalid_question")
    state = UsefulnessResult(result.question, result.status, "refused", "upstream_not_approved",
                             remaining_rewrite_credit=rewrite_credit)
    if not eligible(result):
        return state
    verdict = invoke(adapter, usefulness_prompt(result), UsefulnessVerdict)
    state = replace(state, usefulness_calls=1, reason="invalid_usefulness_verdict")
    if not isinstance(verdict, UsefulnessVerdict) or not verdict.reason.strip():
        return state
    state = replace(state, verdict=verdict)
    if verdict.useful:
        return replace(state, status="useful", reason="useful_by_judge", answer=result.answer)
    if result.status == "direct_valid":
        return replace(state, reason="direct_unhelpful")
    if not rewrite_credit:
        return replace(state, reason="rewrite_credit_exhausted")
    proposal = rewrite_once(adapter, result.question, local_hints(result))
    state = replace(state, rewrite_attempts=1, remaining_rewrite_credit=0)
    if proposal.query is None:
        return replace(state, reason="rewrite_" + proposal.status)
    return replace(state, status="rewrite_ready", reason="unhelpful_rewrite_ready", rewritten_query=proposal.query)
