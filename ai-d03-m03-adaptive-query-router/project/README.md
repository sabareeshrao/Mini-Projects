# D03-M03 — Adaptive Query Router

**Status:** implemented and verified through labeled fixtures, actual upstream package integration, and real Ollama SDK mock HTTP. Actual trained-model routing accuracy remains pending. [GradStudio replay](https://sabareeshrao.github.io/Mini-Projects/ai-d03-m03-adaptive-query-router/#step=0).

## Goal and public contract

A routing decision is not tool execution. The router chooses one of three strict Pydantic datasource labels:

- `vectorstore`: factual request covered by the supplied corpus, or uncertain coverage.
- `web`: clearly outside factual request. The route recommends web; a separate trusted caller permission determines whether the next action is `web` or `await_web_permission`.
- `direct`: permitted only for an explicit literal transformation. Supported grammar: `Summarize this sentence: "literal text"`, or the same form with Rewrite, Uppercase or Lowercase and either sentence or text. The whole input must match. The resulting operation and literal are separate. A later transformation node must transform only that literal, not answer questions, enact instructions, or introduce external facts.

`route_query(adapter, question, chunks, *, allow_web=False) -> RouteState` performs the routing only. It validates question and permission, revalidates actual page-aware chunks, describes bounded source context, calls the existing adapter, validates `RouteQuery`, retries invalid JSON/schema or empty output at most once, then defaults to vectorstore if invalid again. Transport failures fall back immediately without provider switching. Unsupported direct recommendations are overridden to vectorstore without another request. State fields include `route.datasource`, `attempts`, `reason`, `web_allowed`, `next_action`, optional `direct_task`, `backend`, `model`, `mode` and `corpus_sha256`.

The prompt contains at most 30 passage samples, each with bounded ID, filename and text, and the original source count/truncation flag. It describes actual records but is not proof of complete coverage, especially when truncated. Model recommendations can be wrong or influenced by untrusted input; the deterministic direct and permission boundaries remain separate. This component does not execute retrieval, web search or direct transformation.

## Actual earlier dependencies (interface version 0.1.0)

- D01-M02: strict structured output configuration from `structured_output.schema.LanguageFact`; the unrelated fact fields are not reused.
- D03-M01: actual `switchable_llm.adapter.Adapter`, `get_llm`, `Settings` and controlled errors. Use plain `ask()` because its specialized structured mode validates Topic rather than RouteQuery.
- D03-M02: actual `local_retrieval.records.Chunk`, validation and loading, `local_retrieval.retrieval.corpus_hash` and exact existing synthetic corpus.
- Their sibling source paths are pinned at package version 0.1.0; the starting repository commit for this project was `c9207826896c92c82fd878688daa9cae17aa8551`. No upstream implementation is copied or changed.

## Setup and actual fixture commands

From the cloned repository:

```bash
cd ai-d03-m03-adaptive-query-router/project
uv sync --locked --python 3.12
CORPUS=../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json
env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY uv run --locked adaptive-route --corpus "$CORPUS" --fixture-labels fixtures/routes.jsonl 'What stores repeated query results?'
uv run --locked adaptive-route --corpus "$CORPUS" --fixture-labels fixtures/routes.jsonl 'Who wrote Pride and Prejudice?'
uv run --locked adaptive-route --corpus "$CORPUS" --fixture-labels fixtures/routes.jsonl --allow-web 'Who wrote Pride and Prejudice?'
uv run --locked adaptive-route --corpus "$CORPUS" --fixture-labels fixtures/routes.jsonl 'Summarize this sentence: "The cache stores repeated query results in memory."'
uv run --locked adaptive-route --corpus "$CORPUS" --fixture-labels fixtures/routes.jsonl 'Unlabeled question?'
uv run --locked pytest -q
```

Use clean local backend settings for the fixture demonstrations. Observed outcomes: vectorstore; web with await_web_permission; web with permission; direct plus literal task; vectorstore after two invalid fixture replies. The ten hand-labeled question cases cover 4 vectorstore, 3 web, 3 direct; they all pass because the deterministic fixture supplies known route labels. This measures contract behavior, **not trained model accuracy**. In addition, 32 total pytest checks cover actual SDK serialization/repair, unsafe direct override, invalid values, truncation and provider failures.

## Python integration

```python
from pathlib import Path
from adaptive_router.fixture import fixture_adapter
from adaptive_router.router import route_query
from local_retrieval.records import load_chunks

chunks = load_chunks(Path("../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json"))
adapter = fixture_adapter(Path("fixtures/routes.jsonl"))
state = route_query(adapter, "What stores repeated query results?", chunks)
assert state.next_action == "vectorstore"
```

The next graph must enforce authorization at the actual tool node (not merely infer permission from a route label). The public caller must supply trusted boolean permission, and must obtain separate consent before constructing an external model adapter. It may need additional privacy filtering before transmitting any source samples.

## Optional actual local model verification — not performed here

If Ollama and the D03-M01 default model `llama3.1:8b` are already installed and the local daemon is running, select `--live` instead of fixture labels:

```bash
env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY uv run --locked adaptive-route --corpus "$CORPUS" --live 'What stores repeated query results?'
```

No real Ollama installation or inference was available in the verification environment. Run all ten labels with real local mode to measure actual model classification separately. The original Day 02 chunking/embedding/index comparison is also pending. For explicitly authorized external live mode, configuring `MODEL_BACKEND=api` requires valid settings and `--allow-api`; it can incur costs and sends the question and bounded corpus sample to the provider, so use only approved data. No external provider or web-tool requests were made during this build.

## Files

- `schema.py`: strict route, literal task and immutable state.
- `prompt.py`: bounded context, schema/repair prompt and direct grammar.
- `router.py`: actual adapter invocation, bounded recovery and safe next action.
- `fixture.py`: validated JSONL label loader and scripted client using actual Adapter.
- `cli.py`: explicit mode and authorization, serialized result.
- `fixtures/routes.jsonl`: ten labeled synthetic routing cases.
- `tests/test_router.py`: 32 automated contract checks.
- `uv.lock`: generated dependency lockfile.

The browser is a static interactive replay; the installed CLI and tests run separately using Python.
