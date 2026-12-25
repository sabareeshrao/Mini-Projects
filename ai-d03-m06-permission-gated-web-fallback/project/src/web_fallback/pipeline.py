from collections.abc import Callable
from dataclasses import replace

from adaptive_router.router import route_query
from corrective_retrieval.schema import CorrectionState
from local_retrieval.records import Chunk
from switchable_llm.adapter import Adapter
from .gate import ProviderFactory, guarded_search
from .schema import Evidence, FallbackState


def resolve_evidence(question: str, chunks: tuple[Chunk, ...], adapter: Adapter,
                     correct: Callable[[str], CorrectionState], open_search: ProviderFactory,
                     *, allow_web: bool = False) -> FallbackState:
    if type(allow_web) is not bool:
        raise ValueError("Web permission must be a boolean.")
    route = route_query(adapter, question, chunks, allow_web=allow_web)
    state = FallbackState(route.route.datasource, route.reason, allow_web, "refused", "no_permitted_evidence")
    if route.route.datasource == "direct":
        return replace(state, status="direct", reason="direct_task", direct_task=route.direct_task)
    if route.route.datasource == "web":
        return guarded_search(question, state, open_search)
    local = correct(question)
    if local.original_question != question or local.corpus_sha256 != route.corpus_sha256:
        return replace(state, reason="local_state_mismatch")
    evidence = tuple(Evidence(h.id, "local", h.text, file=h.file, page=h.page, score=h.score)
                     for h in local.relevant_hits)
    state = replace(state, local_status=local.status, local_reason=local.reason, local_evidence=evidence)
    if local.status == "sufficient" and local.relevant_count >= 2 and len(evidence) >= 2:
        return replace(state, status="local_evidence", reason="local_sufficient")
    if local.status == "weak_evidence":
        return guarded_search(question, state, open_search)
    return replace(state, reason="invalid_local_state")
