from switchable_llm.adapter import Adapter
from switchable_llm.config import BackendError
from local_retrieval.retrieval import SearchReply

from .prompt import build_prompt, validate_input
from .schema import GradingState
from .validation import parse_grades, reject_all


def grade_documents(adapter: Adapter, question: str, search: SearchReply) -> GradingState:
    hits = validate_input(question, search)
    ids = tuple(hit.id for hit in hits)
    calls = 0
    logs, issues = (), ()
    status = "empty"
    if hits:
        calls = 1
        try:
            reply = adapter.ask(build_prompt(question, hits))
            logs, issues, usable = parse_grades(reply.text, ids)
            status = "batch_invalid" if not usable else "partial" if issues else "ok"
        except BackendError as error:
            status = "batch_invalid" if error.code == "empty_output" else "backend_error"
            logs = reject_all(ids, status)
            issues = (status,)
    relevant_ids = {log.id for log in logs if log.relevant}
    relevant_hits = tuple(hit for hit in hits if hit.id in relevant_ids)
    return GradingState(
        logs, relevant_hits, len(relevant_hits), issues, calls, status,
        search.corpus_sha256, search.embedding_id,
        adapter.settings.backend, adapter.settings.model, adapter.mode,
    )
