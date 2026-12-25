# D03-M04 — Batch Document Relevance Grader

**Status:** implemented; real retrieval, labeled fixtures, actual adapter integration and Ollama SDK mock-wire contract verified. Actual trained-model relevance quality remains pending. [GradStudio replay](https://sabareeshrao.github.io/Mini-Projects/ai-d03-m04-batch-document-relevance-grader/#step=0).

## Public contract

`grade_documents(adapter, question, search: SearchReply) -> GradingState` consumes the actual earlier D03-M02 ranked retrieval result, with up to six immutable `Hit` records. It validates inputs before model invocation, then submits the exact question and all supplied hit IDs and text in **one** structured-output request via the actual D03-M01 `Adapter.ask()`. That adapter's specialized structured mode validates a different schema, so the grader supplies its own JSON schema and enforces it locally.

`GradeDoc` requires exactly an unchanged evidence ID and a strict JSON boolean `relevant`. `GradeBatch` describes the outer `{"grades": [...]}` response. The decoder rejects duplicate JSON keys, malformed or oversized envelopes and excessively large row lists. It reconciles each row against the requested IDs:

- Valid, unique, exactly identified booleans are accepted.
- Unknown IDs cannot create evidence.
- Missing rows, malformed booleans, extra row fields and ambiguous repeated IDs are conservatively false.
- Count mismatches and malformed rows are recorded in the controlled issue list; independently valid unique grades can survive. Up to 12 raw rows can be inspected defensively; more rejects the entire batch.
- Invalid whole-batch or provider failure returns all false with one attempted model call and no provider fallback or retry.
- An empty search result returns empty state, zero calls and zero relevant evidence.

State contains one ordered `GradeLog` per supplied hit, `relevant_hits` (original, unmodified Hit objects in retrieval order), `relevant_count`, `issues`, `model_calls`, `status`, original corpus SHA-256 and embedding identity, configured grading backend/model and fixture/live mode. The CLI displays rounded cosine scores only; Python state retains original numeric values. The per-ID log distinguishes accepted false from missing, invalid, duplicate, batch-invalid and backend-error verdicts. Raw model output is not logged. The downstream corrective retriever can inspect `relevant_count` and `status`.

The question is limited to 4000 characters and each hit to 4000 text characters and a 160-character ID; oversized inputs are rejected rather than silently truncated. Provider context/output limits still apply. Model relevance can be wrong; the schema and ID guard validate format and identity, not semantic accuracy or prompt-injection immunity.

## Earlier interfaces reused (0.1.0)

- D01-M02 `structured_output.schema.LanguageFact.model_config`: strict Pydantic convention, no unrelated fact fields reused; exact grade IDs are not whitespace-normalized.
- D03-M01 `switchable_llm.adapter.Adapter`, `get_llm`, settings and controlled errors: actual provider selection and SDK message processing.
- D03-M02 `local_retrieval`: actual `SearchReply`, `Hit`, page-aware record loader/validation, embedding and index/retrieval functions. Uses the exact earlier eight synthetic passages without copying them.

The starting repository commit was `2f30c0e4ea83380c67b3065b0ad15e2dee66791e`. The packages are installed directly from their pinned sibling source paths; no earlier lesson code is changed.

## Setup and observed fixture outcomes

From a repository clone:

```bash
cd ai-d03-m04-batch-document-relevance-grader/project
uv sync --locked --python 3.12
CORPUS=../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json
env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY uv run --locked grade-documents --corpus "$CORPUS" --fixture-labels fixtures/relevance.jsonl 'Which backup protects data from power outages?'
uv run --locked grade-documents --corpus "$CORPUS" --fixture-labels fixtures/relevance.jsonl 'What does a cache store in memory?'
uv run --locked grade-documents --corpus "$CORPUS" --fixture-labels fixtures/relevance.jsonl 'How does an index map keys and narrow the query?'
uv run --locked pytest -q
```

Use Python 3.12, uv 0.13.15 and clean local configuration. Each labeled fixture uses the actual earlier memory store and deterministic keyword embeddings, all six actual candidates, and one model-client invocation. Observed counts are zero, one (E1), two (E8 then E2). The fixture labels are independent hand-written expectations, not evidence of trained classification accuracy. Unlabeled fixture questions produce unusable output and conservative batch-invalid state. The 24 pytest checks verify input boundaries, strict ID/boolean handling, count mismatches, original identity, ordered logs, one-call behavior and the actual SDK mock HTTP wire request.

## Python integration

```python
from pathlib import Path
from local_retrieval.records import load_chunks
from local_retrieval.embeddings import get_embeddings
from local_retrieval.retrieval import build_index, retrieve
from switchable_llm.config import load_settings
from document_grader.fixture import fixture_adapter
from document_grader.grader import grade_documents

question = "How does an index map keys and narrow the query?"
chunks = load_chunks(Path("../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json"))
embedding = get_embeddings(fixture=True)
search = retrieve(build_index(chunks, embedding), question, embedding, load_settings())
state = grade_documents(fixture_adapter(Path("fixtures/relevance.jsonl")), question, search)
assert state.relevant_count == 2 and state.model_calls == 1
```

## Optional real local model — unverified

If Ollama and `llama3.1:8b` are installed and the loopback daemon is running, evaluate the real model on the identical synthetic candidate set:

```bash
env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY uv run --locked grade-documents --corpus "$CORPUS" --live --fixture-embeddings 'How does an index map keys and narrow the query?'
```

Omit `--fixture-embeddings` only when the earlier local `nomic-embed-text` embedding model is available. Actual model grades may differ; no real model ran in verification. D03-M10 will measure independently labeled question-chunk precision/recall; original Day 02 corpus/embedding comparison also remains pending. Live external mode requires valid settings and explicit `--allow-api`, may transmit the question and passage text and incur costs; call only with approved data. Library callers must enforce authorization before constructing an external adapter. No external model requests were made during this build.

## Files

- `schema.py`: strict per-document/batch models, audit log, grading state.
- `prompt.py`: input validation and one structured request.
- `validation.py`: conservative ID reconciliation of untrusted output.
- `grader.py`: one-call pipeline and original evidence filter.
- `fixture.py`: independent labeled cases and deterministic client.
- `cli.py`: actual retrieval, explicit mode and serialized result.
- `fixtures/relevance.jsonl`: three synthetic zero/one/two examples.
- `tests/test_grader.py`: automated contract checks.
- `uv.lock`: generated dependency lockfile.

The browser is a static guided replay; Python executes the actual package and tests separately.
