# Parallel Researchers with LangGraph Send (D01-M10)

A validated research plan becomes 3–5 independent LangGraph Send packets. Each asynchronous researcher looks up local fixture evidence, cleans it, validates exact grounded claims and returns only its own update. The existing findings list reducer and a new branch-result reducer retain all outcomes. One failed researcher does not erase its siblings.

## Run locally

From the clone of Mini-Projects with Python 3.12 and uv:

```bash
uv sync --locked --python 3.12
uv run --locked parallel-research --case partial
uv run --locked parallel-research --case retry
uv run --locked parallel-research --case all-success --sample cloud-backups --limit 2
uv run --locked parallel-research --case forged
uv run --locked parallel-research --case timeout
uv run --locked pytest -q
```

The default traffic plan comes from the actual D01-M09 validated planner. Its three branches produce two findings each for q1 and q3; q2 has a controlled permanent failure. Retry mode simulates 429 on q2's first attempt, then succeeds. Other local cases cover exhausted retries, insufficient evidence, forged URL and timeout. Five-branch cloud-backups demonstrates dynamic fan-out (ten findings). No model call, search network access, credentials, real empirical claims or throughput benchmark: all snippets and model responses are scripted. Browser replay is not Python execution.

## Reusable contract and dependencies

- Real LangGraph 1.0.5 StateGraph, Send and async invoke; config max_concurrency is set to 1–5 (default 2). A per-invocation meter independently counts admitted researcher entries and records actual completion history; test-injected I/O independently verifies the observed limit. The limit is per invocation, not global service rate limiting.
- Actual D01-M09 plan_node / FixtureModel, D01-M08 ResearchState and findings reducer, D01-M03 search cleaner, D01-M06 EvidenceStore and D01-M07 extract / Finding are imported via pinned local packages. D01-M24's cooperative await, stable IDs, bounded backoff and timeout concepts are applied to the LangGraph scheduler rather than nesting another task runner.
- await run_parallel(state, model, searcher, extractor_factory, limit=2, backoff=0.01, timeout=0.5) returns ParallelState. BranchInput contains round-scoped ID and sub_question. Search is an injected awaitable returning cleaned SearchHit list; fixture calls actual search() via a local provider. Extractor factory creates an isolated synchronous in-memory fixture; real blocking model clients must not be placed on the event loop. Timeout covers cooperative admitted search and backoff, not queue wait or noncooperative CPU/synchronous work.
- Every branch emits ID, status (findings/insufficient/error/timeout), attempts, cleaned evidence and validated claim mapping. Retry only transient_http, at most two attempts with a configurable fixed backoff 0–1 seconds. Other failures remain distinct status records. No catch of CancelledError.
- LangGraph's inherited findings reducer appends actual Finding objects; branches also append through an independent reducer. The single merge node checks exact branch ID coverage and merges URL/title registry without overwriting previous sources. Repeated URLs may have different branch evidence and distinct claims: numerical source IDs and E1-style IDs are branch-local, not global citation numbers. URLs provide global identity, first existing title wins. All harvested evidence survives in scoped branch results. A writer with global numbered citations is a later lesson.
- One round only; prior round, report, findings and existing sources preserved. Verdict indicates complete/partial/failed branching for this invocation, not correctness of a written research brief. Result ordering is not a correctness assumption; tests compare IDs and claim multisets. No checkpoint or live service.
- 24 pytest cases passed, including actual Send packets, three/five branches, independent peaks 1/2/3, bounded retry/backoff, partial and all-failed runs, forged/insufficient/timeout, deduplication, shared URLs, inherited state preservation and validation before I/O. One upstream LangGraph pending-deprecation warning (serializer default); checkpointing is not configured.
