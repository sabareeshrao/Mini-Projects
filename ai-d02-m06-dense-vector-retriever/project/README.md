# D02-M06 — Dense Vector Document Retriever

This is the read-only retrieval layer over D02-M05. Use its existing persistent Qdrant collection and exact encoder contract; ask one question, embed it with D02-M04 in query mode, call the real LlamaIndex Qdrant adapter with top-k, and return typed ranked hits. Each contains the point UUID, original chunk ID, file, physical page, page label, character offsets, text, cosine score and one-based rank.

## Run locally

Use Python 3.12, uv 0.13.15 and the earlier sibling projects in the same checkout. Commands are from this project directory. An initial dependency/tokenizer download is required. Use a fresh local exercise path or point at your existing M05 collection (close other disk clients first).

```bash
uv sync --locked --python 3.12 --link-mode copy
uv run --locked qdrant-index seed --fixture
uv run --locked dense-retrieve "fast database lookups" --fixture --k 2
uv run --locked dense-retrieve "fast database lookups" --fixture --k 50
uv run --locked dense-retrieve "fast database lookups" --fixture --k 0
```

The fixture returns two hits for k=2 (demo.pdf page 1, similarity 1.0; page 2, similarity 0.8); k=50 returns all three, not fabricated results. The last command exits one with an explicit range error. Fixture mode supports the earlier known input only; it is not model inference.

## Actual BGE model: exact wording vs paraphrase

```bash
(cd ../../ai-d02-m04-local-text-embedding/project && bash scripts/download-model.sh)
model_dir=../../ai-d02-m04-local-text-embedding/project/model
uv run --locked qdrant-index seed --collection documents_bge --model-dir "$model_dir"
uv run --locked dense-retrieve "How does a database index locate matching records quickly?" --collection documents_bge --model-dir "$model_dir" --k 2
uv run --locked dense-retrieve "How can a search find rows without examining every record?" --collection documents_bge --model-dir "$model_dir" --k 2
uv run --locked dense-retrieve "fast database lookups" --collection documents_bge --fixture --k 2
```

Actual observed CPU inference and Qdrant disk search:

| Question | Rank 1 | Cosine similarity | Rank 2 |
|---|---|---:|---|
| Exact wording | demo.pdf physical page 1 | 0.8741 | page 2 (0.5473) |
| Paraphrase | demo.pdf physical page 1 | 0.8071 | page 2 (0.4759) |

These are the same three sample passages from the previous project, not a corpus benchmark. Scores are not probabilities. Scores can differ slightly across hardware or after serialization. The last command must refuse the incompatible fixture encoder before search. The collection remains unchanged.

## Typed API and test boundaries

- `DenseRetriever(index, encoder).search(question, k=3)` takes an existing model-checked index and encoder; `search_vector(embedding, k)` also supports precomputed query vectors for later retrieval experiments.
- `k` must be an actual integer from 1 through 50 (local API policy); retrieve at most k, return fewer if fewer exist, and return an empty tuple/JSON array when the compatible collection is empty. No minimum similarity threshold or filtering is claimed.
- Validate aligned IDs, nodes, scores, provenance and original span; return scores from Qdrant, not recomputed local approximations. Sort the **returned set** by descending score then point ID on ties. Membership at a tied cutoff is Qdrant's choice.
- Read-only collection operations: no collection creation or writes from retrieval; opening a nonexistent disk directory can create local client storage but no collection. The M05 client factory also allows explicit `--url http://127.0.0.1:PORT`; reuse its Docker lifecycle rather than rebuild it. The new implementation was tested in real Qdrant local disk mode, not separately against Docker server mode.
- `uv run --locked pytest -q`: 23 tests, including real local query, source gold page, limits, empty collection, exact model and dimension checks, disk reopen, tie sort, and intentionally malformed adapter responses. When comparing reopened scores allow tiny floating point differences; compare all source fields exactly.
- No sparse retrieval, reranking, question answering, full 20-question benchmark, or production security claim. D02-M07 measures chunk-size effects with the benchmark corpus.
- The browser is a static interactive replay of actual source and captured outputs; no model or Qdrant runs inside the browser.
