from document_grader.grader import grade_documents
from local_retrieval.embeddings import CheckedEmbeddings
from local_retrieval.records import RetrievalError
from local_retrieval.retrieval import Index, retrieve
from switchable_llm.adapter import Adapter

from .rewrite import rewrite_once
from .schema import CorrectionState, RetrievalRound, TraceEvent


MIN_RELEVANT = 2


def run_round(adapter: Adapter, index: Index, embedder: CheckedEmbeddings, original: str, query: str, trace: list[TraceEvent]) -> tuple[RetrievalRound | None, str]:
    try:
        search = retrieve(index, query, embedder, adapter.settings)
    except RetrievalError as error:
        trace.append(TraceEvent("retrieve", query, error.code))
        return None, "retrieval_failed"
    trace.append(TraceEvent("retrieve", query, "ok"))
    try:
        grading = grade_documents(adapter, original, search)
    except (ValueError, RetrievalError):
        trace.append(TraceEvent("grade", original, "invalid_input"))
        return None, "grade_failed"
    trace.append(TraceEvent("grade", original, grading.status, grading.relevant_count))
    return RetrievalRound(query, search, grading), "ok"


def corrective_retrieve(adapter: Adapter, question: str, index: Index, embedder: CheckedEmbeddings) -> CorrectionState:
    if not isinstance(question, str) or not question.strip() or len(question) > 4000:
        raise ValueError("Supply a nonempty question of at most 4000 characters.")
    trace, rounds = [], []
    rewritten = None
    credit = 1
    first, outcome = run_round(adapter, index, embedder, question, question, trace)
    reason = "initial_" + outcome
    if first is not None:
        rounds.append(first)
        reason = "initial_sufficient" if first.grading.relevant_count >= MIN_RELEVANT else "still_weak"
        if first.grading.status in {"batch_invalid", "backend_error"}:
            reason = "initial_grade_failed"
        elif first.grading.relevant_count < MIN_RELEVANT and credit:
            credit -= 1
            proposal = rewrite_once(adapter, question, first.grading.relevant_hits)
            trace.append(TraceEvent("rewrite", question, proposal.status))
            rewritten = proposal.query
            if rewritten is None:
                reason = "rewrite_" + proposal.status
            else:
                second, outcome = run_round(adapter, index, embedder, question, rewritten, trace)
                reason = "correction_" + outcome
                if second is not None:
                    rounds.append(second)
                    if second.grading.status in {"batch_invalid", "backend_error"}:
                        reason = "correction_grade_failed"
                    else:
                        reason = "corrected_sufficient" if second.grading.relevant_count >= MIN_RELEVANT else "still_weak"
    selected = max(range(len(rounds)), key=lambda i: rounds[i].grading.relevant_count, default=None)
    hits = rounds[selected].grading.relevant_hits if selected is not None else ()
    status = "sufficient" if len(hits) >= MIN_RELEVANT else "weak_evidence"
    trace.append(TraceEvent("stop", question, reason, len(hits)))
    return CorrectionState(
        question, rewritten, tuple(rounds), tuple(trace), hits, len(hits), status, reason,
        selected + 1 if selected is not None else None,
        sum(e.action == "retrieve" for e in trace),
        sum(e.action == "rewrite" for e in trace),
        sum(r.grading.model_calls for r in rounds), credit,
        index.corpus_sha256, index.embedding_id, adapter.settings.backend, adapter.settings.model, adapter.mode,
    )
