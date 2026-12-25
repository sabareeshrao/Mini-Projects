# D02-M07 — Chunk-Size Benchmark and Hit Rate@5

A controlled offline retrieval experiment, not a question-answering quality score. Reuse the actual frozen M01 corpus and question labels, M02 cleaned physical pages, M03 chunker, M04 pinned BGE model, M05 Qdrant index and M06 typed retriever. The three configurations use 256, 512 and 1024 cl100k_base tokens with 12.5% **target** overlap (32, 64, 128 tokens); realized overlap and chunk lengths can differ at sentence/page boundaries.

## Reproduce

Use Python 3.12, uv 0.13.15 and the sibling projects in one checkout. Download previously pinned source PDFs and ONNX artifacts if absent. Commands run from this project directory:

```bash
(cd ../../ai-d02-m01-document-corpus/project && bash data/download.sh)
(cd ../../ai-d02-m04-local-text-embedding/project && bash scripts/download-model.sh)
uv sync --locked --python 3.12 --link-mode copy
uv run --locked pytest -q
corpus_dir=../../ai-d02-m01-document-corpus/project
model_dir=../../ai-d02-m04-local-text-embedding/project/model
uv run --locked chunk-benchmark --corpus-project "$corpus_dir" --model-dir "$model_dir" --output benchmark.json
```

The command validates source PDF SHA-256 digests and all original gold anchors, then ingests the same 366 physical pages. It freezes manifest and label hashes and the 20 single-page IDs before the comparison. The 5 multi-page and 5 unanswerable questions are excluded because they require different metrics. Each configuration gets its own temporary on-disk Qdrant collection and exact stored point-count check; temporary storage is removed after the trial. Each question is embedded once and the same vectors, model, cosine settings and k=5 are reused. The output is exclusively created and contains all 60 measured query outcomes (20 × 3), ranked chunk IDs, file/page pairs and raw scores.

## Why 1024 cl100k tokens do not fit native BGE

The chunker's cl100k tokenizer differs from BGE's tokenizer. The pinned BGE model accepts at most 512 model tokens including special tokens. Do not silently truncate the larger chunks or change models between configurations. The fixed policy `nonoverlap-window480-unit-mean-v1` applies to **all** document chunks: if a passage exceeds the actual model limit, choose model-token character offsets around 480 content tokens, recount and verify each window fits; the exact concatenation must reproduce the original chunk. Encode all windows with the original model and compute the L2-normalized arithmetic mean of their unit vectors to yield one 384-dimensional vector per original chunk. Single-window chunks follow the same policy. Query-prefix encoding is unchanged. Cache exact input vectors for repeat text; the explicit experiment model identity includes the policy suffix. This is a documented pooled-window experiment, not native 1024-token BGE inference, and not a direct comparison with a different model.

## Metric and interpretation

```
hit(q) = 1 if the gold (filename, physical page) appears among the first 5 retrieved chunks, else 0
Hit Rate@5 = sum(hit(q)) / 20
```

Repeated chunks from the same gold page count as one success for the question. A correct page at rank six is a miss. No result is not a hit. The metric requires exactly the frozen question IDs, rejects empty denominators and returns every tied maximum. D01-M25 (generic evaluation metrics utility) is not yet implemented at this point in the repository. The small `metrics.py` here is an independent reusable page-hit implementation scoped to M07; no claim is made that the rest of M25 is complete.

The dataset is a small fixed development benchmark, not an independently held-out evaluation. Hit Rate@5 measures **page discovery**, not whether the retrieved chunk contains the precise anchor, answer correctness, grounding, retrieval latency, or production performance. Chunk-size selection may overfit these 20 questions; rerun on independent labels before using a winning size as a production choice. Similarity scores are not probabilities; tiny differences can occur across CPU implementations and ties at the retrieval cutoff. The browser shows static actual captured outputs and never runs the model or database.

## Observed results

The full real CPU and local Qdrant run is saved as [results/full-benchmark.json](results/full-benchmark.json).

| Chunk target (cl100k tokens) | Target overlap | Indexed points | Multi-window chunks | Gold hits / 20 | Hit Rate@5 |
|---:|---:|---:|---:|---:|---:|
| 256 | 32 | 1146 | 0 | 8/20 | 40% |
| 512 | 64 | 611 | 220 | 6/20 | 30% |
| 1024 | 128 | 373 | 284 | 6/20 | 30% |

Measured winner(s): 256 tokens. No independently held-out performance claim.
