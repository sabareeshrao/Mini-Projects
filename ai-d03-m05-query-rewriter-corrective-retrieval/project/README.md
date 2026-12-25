# D03-M05 — Query Rewriter and Corrective Retrieval

**Status:** Implemented, actual vector-store retrieval, scripted relevance/rewrite, actual SDK mock-wire sequence and installed CLI verified. Real trained-model inference and original Day 02 corpus comparison pending. [GradStudio replay](https://sabareeshrao.github.io/Mini-Projects/ai-d03-m05-query-rewriter-corrective-retrieval/#step=0).

## Contract

`corrective_retrieve(adapter, question, index, embedder) -> CorrectionState` calls the actual D03-M02 retrieval and D03-M04 grading interfaces using the D03-M01 adapter. Both retrievals use the same compatible bound index. Both grade prompts contain the exact original user question. The initial pass uses the question verbatim. An initially sufficient count of at least two stops; a valid weak grading result spends one correction credit before requesting a retrieval-only query. This query must be strict JSON with one nonblank string field, bounded to 4000 characters; reject extra fields, duplicate keys, invalid JSON, control characters and normalized unchanged text. The model is instructed to preserve original meaning, named entities, negation and constraints and only expand search terms when justified. The schema does not prove semantic intent preservation.

A valid changed proposal triggers at most one additional retrieval and original-question grading; no recursion or loop. On malformed rewrite, provider or retrieval failure, stop explicitly. Unusable grading envelopes or provider failure are not valid evidence judgments and do not trigger correction. The strongest single completed round wins by validated relevant count (first on ties), never summing or merging evidence across rounds. Returned records include untouched original question, accepted rewritten query if any, completed rounds with actual SearchReply and GradingState, ordered retrieval/grade/rewrite/stop trace, selected original evidence, status/reason, retrieved and rewrite attempts, grader calls, remaining credit and original corpus/embedding/backend provenance. CLI rounds display scores only; underlying Python evidence is unchanged.

Normal correction costs at most three chat requests and two retrieval attempts. No answer generation, web search or autonomous provider fallback. Two accepted passages are a pedagogical heuristic, not proof of sufficient grounding or source independence. Prompt guidance and strict schema do not guarantee model accuracy or prompt-injection immunity.

## Setup and runnable examples

From a repository clone, use Python 3.12 and uv 0.13.15:
```bash
cd ai-d03-m05-query-rewriter-corrective-retrieval/project
uv sync --locked --python 3.12
CORPUS=../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json
env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY uv run --locked corrective-retrieve --corpus "$CORPUS" --fixture-cases fixtures/cases.jsonl 'How does an index map keys and narrow the query?'
uv run --locked corrective-retrieve --corpus "$CORPUS" --fixture-cases fixtures/cases.jsonl 'How does the query lookup work, not the cache, vector, model or backup?'
uv run --locked corrective-retrieve --corpus "$CORPUS" --fixture-cases fixtures/cases.jsonl 'Which backup protects data from power outages?'
uv run --locked corrective-retrieve --corpus "$CORPUS" --fixture-cases fixtures/cases.jsonl 'What does a cache store in memory?'
uv run --locked pytest -q
```

| Case | Accepted counts | Search / rewrite / grade calls | Selected evidence | Outcome |
|---|---|---|---|---|
| C01 focused | 2 | 1 / 0 / 1 | E8, E2 | initial_sufficient |
| C02 noisy | 1 → 2 | 2 / 1 / 2 | E8, E2 | corrected_sufficient |
| C03 unsupported backup | 0 → 0 | 2 / 1 / 2 | none | still_weak |
| C04 invalid rewrite | 1 | 1 / 1 / 1 | E1 | rewrite_invalid_output |

C02 actual ranked IDs before: E1,E5,E7,E3,E6,E8. After: E8,E2,E1,E5,E3,E4. The independent gold IDs for the original are E2 and E8. The existing actual vector store retrieves these using deterministic keyword embeddings; the labeled client grades only the intersection of actual candidates and independently specified relevant IDs and returns a scripted focused rewrite. It is not evidence of trained-model rewriting or classification quality. C03 has no supporting passages. Invalid/failed/worse corrections retain original accepted evidence. The tests record every model request independently and verify original intent on both grade prompts (21 automated checks). Actual SDK serialization is exercised through an in-memory HTTP transport, not a running model.

## Python usage and live mode

```python
from local_retrieval.records import load_chunks
from local_retrieval.embeddings import get_embeddings
from local_retrieval.retrieval import build_index
from corrective_retrieval.fixture import fixture_adapter
from corrective_retrieval.pipeline import corrective_retrieve
from pathlib import Path

embedder = get_embeddings(fixture=True)
index = build_index(load_chunks(Path("../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json")), embedder)
adapter = fixture_adapter(Path("fixtures/cases.jsonl"))
state = corrective_retrieve(adapter, "How does the query lookup work, not the cache, vector, model or backup?", index, embedder)
print(state.status, state.relevant_count, state.trace)
```

Optional real local chat comparison (requires earlier Ollama setup and llama3.1:8b):
```bash
env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY uv run --locked corrective-retrieve --corpus "$CORPUS" --live --fixture-embeddings 'How does the query lookup work, not the cache, vector, model or backup?'
```
Remove explicit `--fixture-embeddings` to use the previously selected local nomic-embed-text model too. Live API model selection requires `--allow-api` and valid credentials; authorize the user question and source evidence before transmission. Fake API settings with fixture mode never make external model calls. Real model and original Day 02 baseline evaluations remain pending. D03-M06 will implement independent permission-gated web fallback.
