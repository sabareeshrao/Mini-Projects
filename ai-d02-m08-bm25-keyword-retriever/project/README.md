# D02-M08 — BM25 Keyword Retriever

Build lexical retrieval over the **same original chunks** used by M05/M06 dense retrieval, using the actual LlamaIndex BM25 implementation. Contrast matching an exact code, product name and acronym with a paraphrase, then compare the frozen corpus's lexical and dense gold-page hits.

## Reproduce

Use Python 3.12, uv 0.13.15, and the sibling project folders in one checkout. Install the committed lock (LlamaIndex BM25 0.9.0, bm25s 0.3.17, PyStemmer 2.2.0.3; prior M07 dependency versions unchanged). From this project directory:

```bash
uv sync --locked --python 3.12 --link-mode copy
uv run --locked pytest -q
uv run --locked keyword-search fixture ERR-42 --k 3
uv run --locked keyword-search fixture Northstar --k 2
uv run --locked keyword-search fixture TLS
uv run --locked keyword-search fixture "speedy lookups"
uv run --locked keyword-search fixture TLS --k 0  # exit 1, invalid k
```

The four-passage fixture is synthetic, but BM25 ranking is real. No embedding model, external API or Qdrant server is required for keyword-only search. For actual dense comparison and full-corpus ranking, prepare previously pinned artifacts:

```bash
(cd ../../ai-d02-m01-document-corpus/project && bash data/download.sh)
(cd ../../ai-d02-m04-local-text-embedding/project && bash scripts/download-model.sh)
model_dir=../../ai-d02-m04-local-text-embedding/project/model
corpus_dir=../../ai-d02-m01-document-corpus/project
dense_report=../../ai-d02-m07-chunk-size-benchmark/project/results/full-benchmark.json
uv run --locked keyword-search compare-fixture --model-dir "$model_dir"
uv run --locked keyword-search compare-corpus --corpus-project "$corpus_dir" --dense-report "$dense_report" --output bm25-report.json
```

The full report destination must not already exist. The simulator displays static captured output, not a live Python process.

## Public interface (0.1.0)

`KeywordRetriever(chunks: list[Chunk]).search(question: str, k: int = 3) -> KeywordResponse` returns `question`, `k`, and an immutable tuple of M06 `RankedHit` records (rank, raw **lexical** score, stable original chunk ID, deterministic Qdrant point UUID, exact source file, physical page, page label, text and start/end offsets). Input is the actual M03 chunk type; no unrelated chunking implementation or document-ID scheme. M05's deterministic point ID function ensures both methods can join on the same identity. Duplicate identities, malformed provenance and invalid k (integer 1–50) or blank queries are refused. A valid unmatched query or empty collection returns no hits.

BM25 weighs exact matching terms by term frequency, inverse document frequency (rarity across indexed passages) and passage-length normalization. Policy `en-stopwords-lower-no-stem-compound-v1` uses English stopwords, lowercasing, no stemming, and pattern `(?u)\b\w+(?:[-.]\w+)*\b` so ERR-42 is distinct from ERR-43. Metadata is deliberately excluded from indexed text. This is a chosen identifier-focused tokenizer, not a universal optimal policy. It retrieves the candidate population from the LlamaIndex library, removes nonpositive scores and sorts by descending raw score then ascending stable point UUID before taking k. This approach guarantees deterministic tie handling for the small corpus; it is not a scalable production optimization.

Raw BM25 scores are **not** cosine scores or probabilities. Do not add the raw lexical and dense scores directly without calibration; the next project will teach rank fusion.

## Actual fixture observations

[Complete observed fixture report](results/fixture-comparison.json) includes the exact shared point IDs and lexical/dense scores. The dense portion builds and queries a real disposable on-disk Qdrant index with pinned BGE CPU embeddings, then verifies the entire point-ID set against BM25.

| Query | BM25 returned pages (positive scores only) | Actual dense rank 1 |
|---|---|---|
| ERR-42 | 1 (no ERR-43 match) | 1 |
| Northstar | 2, 1 (tie resolved by point ID) | 1 |
| TLS | 1 | 1 |
| speedy lookups | none | 3 (database index) |

## Actual frozen corpus comparison

[Full corpus report](results/full-corpus.json) records all 40 paired question outcomes plus input fingerprints and the recreated ID-population digest. Use M07's measured winning configuration, 256 cl100k tokens and 32-token target overlap, over 366 physical pages and 1,146 chunks. The actual lexical run uses the identical M01 label and corpus hashes, 20 single-page question IDs, gold file/page references, M02/M03 processing and top-five maximum. The recorded M07 dense ranks are **reused**, not newly embedded in this full-corpus run. Every saved dense reference is checked against the recreated original chunk IDs and provenance, and the dense page-hit metric is independently recomputed.

| Retrieval method | Gold page hits / 20 | Hit Rate@5 |
|---|---:|---:|
| Real LlamaIndex BM25 | 9/20 | 45% |
| Prior actual BGE/Qdrant dense | 8/20 | 40% |

These are fixed development labels, not held-out accuracy or evidence-anchor/answer correctness. They do not imply BM25 is universally better. Full ranking results enable future rank fusion and error analysis. Twenty-three real pytest cases and the replay/report verifier check exact-code, names, acronyms, missing evidence, top-k, stable ties, original metadata, and explicit invalid inputs; CI additionally reruns the real fixture and corpus comparison when relevant files change.
