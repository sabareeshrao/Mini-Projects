import json
from dataclasses import replace
from adaptive_router.prompt import direct_task
from document_grader.validation import unique_keys
from switchable_llm.adapter import Adapter
from switchable_llm.config import BackendError
from web_fallback.schema import FallbackState
from .evidence import render, select_evidence, validate_citations
from .prompts import draft_prompt, grounding_prompt, direct_prompt, direct_judge_prompt
from .schema import Contract, DirectDraft, DirectVerdict, DraftResult, GroundedDraft, GroundingVerdict


def invoke(adapter: Adapter, message: str, schema: type[Contract]) -> Contract | None:
    try:
        text = adapter.ask(message).text
        raw = json.loads(text, object_pairs_hook=unique_keys) if len(text) <= 16000 else None
        return schema.model_validate(raw)
    except (BackendError, ValueError, RecursionError):
        return None

def generate_direct(adapter: Adapter, question: str, source: FallbackState, state: DraftResult) -> DraftResult:
    task = direct_task(question)
    state = replace(state, status="direct_invalid", reason="invalid_direct_task")
    if task is None or task != source.direct_task or source.route != "direct" or source.local_evidence or source.web_evidence:
        return state
    draft = invoke(adapter, direct_prompt(task), DirectDraft)
    state = replace(state, model_calls=1, draft=draft, reason="invalid_direct_draft")
    if not isinstance(draft, DirectDraft) or not draft.text.strip():
        return state
    if task.operation in {"uppercase", "lowercase"}:
        expected = task.text.upper() if task.operation == "uppercase" else task.text.lower()
        if draft.text != expected:
            return replace(state, reason="direct_exact_mismatch")
        verdict = DirectVerdict(valid=True, introduced_claims=[], reason="Exact case transformation.")
        return replace(state, status="direct_valid", reason="direct_exact", answer=draft.text, verdict=verdict)
    verdict = invoke(adapter, direct_judge_prompt(task, draft), DirectVerdict)
    state = replace(state, model_calls=2, verdict=verdict, reason="invalid_direct_verdict")
    if not isinstance(verdict, DirectVerdict) or not verdict.reason.strip():
        return state
    if not verdict.valid or verdict.introduced_claims:
        return replace(state, reason="direct_rejected", unsupported_texts=tuple(verdict.introduced_claims))
    return replace(state, status="direct_valid", reason="direct_semantic", answer=draft.text)

def generate_and_grade(adapter: Adapter, question: str, source: FallbackState) -> DraftResult:
    if not isinstance(question, str) or not question.strip() or len(question) > 4000:
        raise ValueError("invalid_question")
    state = DraftResult(question, source.status, "insufficient_evidence", "no_permitted_evidence")
    if source.status == "direct":
        return generate_direct(adapter, question, source, state)
    try:
        evidence = select_evidence(source)
    except ValueError:
        return replace(state, status="invalid", reason="invalid_evidence")
    if not evidence:
        return state
    draft = invoke(adapter, draft_prompt(question, evidence), GroundedDraft)
    state = replace(state, status="invalid", reason="invalid_draft", draft=draft, model_calls=1)
    if not isinstance(draft, GroundedDraft):
        return state
    if not draft.claims:
        return replace(state, status="insufficient_evidence", reason="draft_abstained")
    try:
        cited = validate_citations(draft, evidence)
    except ValueError as error:
        return replace(state, reason=str(error))
    verdict = invoke(adapter, grounding_prompt(question, draft, cited), GroundingVerdict)
    state = replace(state, citations=cited, verdict=verdict, reason="invalid_grounding_verdict", model_calls=2)
    if not isinstance(verdict, GroundingVerdict):
        return state
    ids = verdict.unsupported_claims
    if len(set(ids)) != len(ids) or any(i < 1 or i > len(draft.claims) for i in ids) or verdict.grounded != (not ids):
        return state
    if not verdict.grounded:
        return replace(state, reason="unsupported_claims", unsupported_texts=tuple(draft.claims[i - 1].text for i in ids))
    return replace(state, status="grounded", reason="grounded_by_judge", answer=render(draft))
