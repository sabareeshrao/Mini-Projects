# D03-M09 — Bounded Adaptive RAG Graph and Path Tracing

Actual LangGraph 0.6.11 StateGraph, actual prior Day 03 packages, 22 independent scenario paths and 33 automated tests. [Guided simulator](https://sabareeshrao.github.io/Mini-Projects/ai-d03-m09-bounded-adaptive-rag-graph/#step=0).

## Architecture

The public function run_graph(question, chunks, adapter, embeddings, open_search, *, allow_web=False, recursion_limit=24, model_limit=14) compiles an actual typed graph per invocation. It imports D03-M03 adaptive routing, D03-M02 checked six-hit retrieval, D03-M04 batch grading, D03-M05 minimum threshold and actual rewrite function (decomposes its earlier monolithic correction into graph nodes), D03-M06 guarded search, D03-M07 generation plus support/direct validation, and D03-M08 separate usefulness/actual bounded rewrite handoff.

| Node | Actual behavior | Allowed next steps |
|---|---|---|
| route | Adaptive datasource; direct-task eligibility | retrieve, web, draft |
| retrieve | Real local vector index, current search terms, top six, clear old evidence | grade, finish |
| grade | Batch relevance against original question, exact evidence | draft (at least two), rewrite (credit), web (weak), finish (malformed) |
| rewrite | Real D03-M05 rewrite with original question and local relevant hints | retrieve, web, finish |
| web | Existing gate with trusted permission and original sanitized question | draft, finish |
| draft | Existing generation and grounding or direct validator | usefulness, regenerate (invalid factual), finish |
| regenerate | Reserve correction, clear draft, reuse evidence | draft, finish |
| usefulness | Existing judge; valid negative factual verdict can invoke remaining rewrite | retrieve, finish |
| finish | Accepted answer or refusal | END |

Limits: MAX_RETRIES=2 total corrections; MAX_REWRITES=1; MAX_REGENS=2; two local retrieval attempts, one web gate entry (including denial), 14 attempted chat requests, and actual LangGraph recursion_limit=24. Only exact lower trusted model/recursion limits are accepted. Regeneration charged before another draft; dispatched rewrite charged even on invalid or unchanged output. A guard interruption records the last completed state and independently counted attempted model calls, not guessed partial node traces; no partial accepted answer. No model can allocate retry credit. Web calls use the original question through the previous permission and sanitizer; usefulness rewrite after web may retrieve locally but cannot repeat the web gate.

The original question remains fixed; only retrieval terms may change. Direct tasks skip retrieval, factual grounding and regeneration, but still pass the separate usefulness check. Empty claims abstain; malformed grade, invalid retrieval, and malformed usefulness output refuse.

## Install and run

Python 3.12, uv 0.13.15. LangGraph 0.6.11 is intentionally pinned: newer 1.0.5 requires LangChain core 1.x incompatible with actual prior retrieval pin 0.3.86. No prior project was modified. One dependency pending-deprecation warning is emitted; no persistence or checkpoint configured.

```bash
cd ai-d03-m09-bounded-adaptive-rag-graph/project
uv sync --locked --python 3.12
CORPUS=../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json
unset MODEL_BACKEND API_MODEL OPENAI_API_KEY ALLOW_WEB TAVILY_API_KEY
Q='How does an index map keys and narrow the query?'
uv run --locked adaptive-rag --corpus "$CORPUS" --case A01 "$Q"
uv run --locked adaptive-rag --corpus "$CORPUS" --case A04 "$Q"
uv run --locked adaptive-rag --corpus "$CORPUS" --case A06 "$Q"
uv run --locked adaptive-rag --corpus "$CORPUS" --case A02 'How does the query lookup work, not the cache, vector, model or backup?'
uv run --locked adaptive-rag --corpus "$CORPUS" --case A08 'vector index'
ALLOW_WEB=true uv run --locked adaptive-rag --corpus "$CORPUS" --case A14 'vector index'
uv run --locked adaptive-rag --corpus "$CORPUS" --case A10 'Uppercase this text: "local retrieval"'
uv run --locked adaptive-rag --corpus "$CORPUS" --case A01 --recursion-limit 1 "$Q"
uv run --locked adaptive-rag --corpus "$CORPUS" --case A01 --model-limit 2 --trace-only "$Q"
uv run --locked pytest -q
```

Fixture file defaults to fixtures/cases.jsonl; supply an absolute --fixtures path outside the package directory.

| Case | Outcome | Rewrites | Regens | Retrievals | Actual web calls |
|---|---|---:|---:|---:|---:|
| A01 initial good | accepted | 0 | 0 | 1 | 0 |
| A02 weak → rewrite → sufficient | accepted | 1 | 0 | 2 | 0 |
| A03 unsupported → regenerate → supported | accepted | 0 | 1 | 1 | 0 |
| A04 repeated unsupported | refused | 0 | 2 | 1 | 0 |
| A05 rewrite then repeated unsupported | refused | 1 | 1 | 2 | 0 |
| A06 supported cache fact but off topic → rewrite → useful | accepted | 1 | 0 | 2 | 0 |
| A07 exhausted rewrite credit | refused | 1 | 0 | 2 | 0 |
| A08 web denied | refused | 0 | 0 | 0 | 0 |
| A09 permitted fake web | accepted | 0 | 0 | 0 | 1 |
| A10 direct uppercase | accepted | 0 | 0 | 0 | 0 |
| A11 direct negative usefulness | refused | 0 | 0 | 0 | 0 |
| A12 invalid direct | refused | 0 | 0 | 0 | 0 |
| A13 persistent weak, web denied | refused | 1 | 0 | 2 | 0 |
| A14 persistent weak, permitted fake web | accepted | 1 | 0 | 2 | 1 |
| A15 malformed grade | refused | 0 | 0 | 1 | 0 |
| A16 malformed usefulness | refused | 0 | 0 | 1 | 0 |
| A17 invalid rewrite, denied fallback | refused | 1 | 0 | 1 | 0 |
| A18 web unhelpful, local weak, repeat gate blocked | refused | 1 | 0 | 1 | 1 |
| A19 malformed grounding then recovery | accepted | 0 | 1 | 1 | 0 |
| A20 empty claims | refused | 0 | 0 | 1 | 0 |
| A21 invalid usefulness rewrite | refused | 1 | 0 | 1 | 0 |
| A22 last allowed regeneration succeeds | accepted | 0 | 2 | 1 | 0 |

A05 actual path route → retrieve → grade → rewrite → retrieve → grade → draft → regenerate → draft → finish; correction_budget_exhausted, total 2, answer null. A06 uses rewriting inside the actual usefulness node, so the graph trace shows usefulness → retrieve, not a fictitious additional rewrite node. Trace records completed node names, controlled outcome codes, cumulative attempted chat requests and optional relevance count, excluding raw original/rewritten queries, model reasons, prompts, snippets, URLs and candidate text. The final approved answer can intentionally contain user text; use --trace-only to omit it. Timing measured around graph execution varies. Backend indicator local/api, not custom model name. Embedding/search are not chat-call counts; web calls separate. LangSmith tracing disabled; no checkpoint. Caller-supplied adapters/providers must be trusted; not a security sandbox.

33 tests cover 22 independent fixture paths, observed model attempts and provider opens, actual recursion and call guard interruptions, invalid caps, real SDK mock-wire, actual six-hit batches, original question preservation, private trace projection, retrieval failure and router repair. No genuine model inference or live search executed. Fixture labels test mechanics not semantic quality; D01-M14/D02-M11 prior integrations remain pending.

## Optional live mode

Configure actual D03-M01 Ollama and D03-M02 embeddings locally first (not executed here):

```bash
uv run --locked adaptive-rag --live --fixture-embeddings --corpus "$CORPUS" "$Q"
```

Remove --fixture-embeddings for actual local embedding inference. Hosted chat requires explicit --allow-api; models may receive original input and local snippets. Web search separately requires ALLOW_WEB=true, --provider tavily, configured key and reviewed public query. Earlier sanitizer is limited. D03-M10 and D03-M11 address independent evaluation.
