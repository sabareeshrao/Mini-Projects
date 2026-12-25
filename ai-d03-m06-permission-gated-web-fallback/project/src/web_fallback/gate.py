from collections.abc import Callable
from contextlib import AbstractContextManager
from dataclasses import replace

from http_json_client.client import ClientError
from web_search_tool.search import SearchProvider, search
from .policy import sanitize_query
from .schema import Evidence, FallbackState, SearchAttempt

ProviderFactory = Callable[[], AbstractContextManager[SearchProvider]]


def guarded_search(question: str, state: FallbackState, open_search: ProviderFactory) -> FallbackState:
    if state.web_allowed is not True:
        return replace(state, status="refused", reason="web_permission_required")
    try:
        query, redactions = sanitize_query(question)
    except ValueError:
        return replace(state, status="refused", reason="unsafe_search_query")
    state = replace(state, search_query=query, redactions=redactions)
    calls = 0
    try:
        with open_search() as provider:
            calls += 1
            hits, trace = search(query, provider, limit=5)
    except ClientError as error:
        attempts = tuple(SearchAttempt(a.method, a.status, a.outcome) for a in error.trace)
        return replace(state, status="refused", reason="search_" + error.category, web_calls=calls, http_attempts=attempts)
    attempts = tuple(SearchAttempt(a.method, a.status, a.outcome) for a in trace)
    evidence, seen = [], set()
    for hit in hits:
        if hit.url not in seen:
            seen.add(hit.url)
            evidence.append(Evidence(f"W{len(evidence) + 1}", "web", hit.snippet, url=hit.url, title=hit.title))
    state = replace(state, web_calls=calls, http_attempts=attempts, web_evidence=tuple(evidence))
    if not evidence:
        return replace(state, status="refused", reason="no_web_evidence")
    return replace(state, status="web_evidence", reason="permitted_web_candidates")
