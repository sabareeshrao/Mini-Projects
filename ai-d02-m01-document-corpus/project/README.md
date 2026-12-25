# D02-M01 — Document Corpus and Gold-Standard Q&A Dataset

Build and freeze a small document benchmark **before** indexing, retrieval or model tuning.
This independently implements Day 02 position 1 at the learner's request; the
pending D01-M18 research evaluation harness is a knowledge prerequisite and was
intentionally deferred. No integration with it is claimed.

## Run locally

Python 3.12, uv 0.13.15, Bash/Git Bash, and curl. Use the locked environment:
```bash
uv sync --locked --python 3.12
uv run --locked corpus-benchmark --fixture
bash data/download.sh
uv run --locked corpus-benchmark
uv run --locked pytest -q
```

The fixture uses a real two-page synthetic PDF and three labels; it does not
count toward the full-corpus requirements. It runs offline after dependency
installation. The public source PDFs are downloaded rather than copied into
the repository. The manifest contains SHA-256 digests and physical page counts
verified from all three downloaded originals; a changed PDF fails validation.
See [data/SOURCES.md](data/SOURCES.md) for titles and public download URLs.

The full corpus has 366 physical pages across three NIST publications.
`evals/qa.jsonl` is the frozen reference set, not generated results: 20
single-page, 5 multi-page and 5 unanswerable questions. Reference answers
are manually paraphrased from the listed gold pages; multiple-page questions
require both evidence records. Unanswerable questions refer to fictional
organizations for which the corpus has no actual data; the expected answer is
null, not an invented response. No model calls, ranking or tuning are involved.

## Contract v0.1.0

One JSON object per line in UTF-8: `id` (unique stable string), `kind`
(`single`, `multi`, `unanswerable`), `question`, `reference_answer`
(string for answerable, null for unanswerable), `gold` (list of
`{"file": "document.pdf", "page": 1, "anchor": "short literal phrase"}`).
Page is the one-based physical PDF page, not the printed page label.
The validator checks the exact distribution, distinct references, schema,
bounds, checksum and anchor presence on the PDF page. It cannot prove
semantic entailment or universal absence of an answer: review reference answers
and supporting pages manually; keep corpus version and labels frozen before any
later evaluation. No claim of independent annotator agreement.

`load_corpus(manifest, folder, fixture)` returns a filename-to-PdfReader map;
`validate_dataset(path, readers, fixture)` returns counts by kind or raises
a row-specific ValueError. The CLI exits 0 only on valid inputs, 1 for errors.
The tiny synthetic PDF is a prebuilt test fixture, not external material.
The static browser replay does not execute Python or fetch documents.
