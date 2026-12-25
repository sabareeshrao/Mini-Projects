# Token-Based Document Chunker (D02-M03)

Split **cleaned physical pages from D02-M02** into sentence-aware chunks with a reproducible token budget, stable node IDs and original evidence locations. No embedding model, retrieval score, LLM, OCR or vector database is needed. The original workbench is a static guided replay; execute the package locally for real results.

## Prerequisites

Keep the D02-M01, D02-M02 and D02-M03 directories in the same repository checkout. Python 3.12 and uv 0.13.15 were tested. The locked environment uses the actual sibling packages (0.1.0), llama-index-core 0.14.26, tiktoken 0.12.0 and pytest 8.3.5. First-time setup requires internet for dependencies and tokenizer data (cl100k_base and sentence tokenizer resources); afterward cached local splitting does not send document text to a model.

From this project directory:

```bash
uv sync --locked --python 3.12 --link-mode copy
uv run --locked document-chunker --fixture --size 256 --output fixture-256.jsonl
uv run --locked document-chunker --fixture --size 512 --output fixture-512.jsonl
uv run --locked document-chunker --fixture --size 1024 --output fixture-1024.jsonl
uv run --locked pytest -q
```

The synthetic fixture contains one long page and one no-text page. Results: 7, 4 and 2 chunks; maximum actual length 228, 468 and 935 tokens respectively. The emergency-recovery sentence appears in both of the first two 256-token chunks. No chunk is produced for the no-text page.

## Use the real upstream records

Download the exact approved PDFs with D02-M01's `data/download.sh` (from that project's directory). Then, **from this project directory**, run the actual installed D02-M02 CLI and consume its output:

```bash
uv run --locked pdf-ingest --corpus-project ../../ai-d02-m01-document-corpus/project --output pages.jsonl
uv run --locked document-chunker --pages pages.jsonl --size 256 --output chunks.jsonl
uv run --locked python -m document_chunker.audit ../../ai-d02-m01-document-corpus/project
```

Use copy mode for the installed package resources: LlamaIndex’s path-security checks can reject hard-linked tokenizer data. If an existing environment was installed through hardlinks, run `uv sync --locked --python 3.12 --link-mode copy --reinstall` once.

Output files use exclusive creation; choose a fresh filename for each run. The audit uses the actual previous corpus and ingestion interfaces, verifies page coverage and reports how many gold anchor references fit completely inside one chunk. Coverage is not a retrieval score. A reference may span two chunks even when all its source text is preserved.

## Versioned API and JSONL contract

`document_chunker.chunk.chunk_pages(pages: list[PageRecord], config: ChunkConfig) -> list[Chunk]` is the reusable 0.1.0 interface. `PageRecord` is imported from the real page-aware-ingestion package. `ChunkConfig(size)` validates the three supported sizes; target overlap is 12.5% (32, 64, 128 tokens). Sentence boundaries mean realized overlap is not necessarily exactly the target; `overlap_chars` measures actual repeated characters in the normalized page. The budget counts text only, excluding future prompt or metadata tokens.

Each output line is one JSON object:

- `node_id`: SHA-256 of filename, physical page, encoding, size, overlap target, character span and exact chunk text. Deterministic for identical input and settings; changing settings changes IDs.
- `file`, `page`, `page_label`, `label_source`: carried forward from the upstream physical page record; page is one-based.
- `ordinal`: zero-based order within a page.
- `start`, `end`: zero-based half-open character offsets in **whitespace-normalized cleaned text**, not raw PDF bytes or original page coordinates.
- `text`, `tokens`: exact normalized-page span and actual cl100k_base token count.
- `overlap_chars`, `size`, `target_overlap`, `encoding`: observed overlap and settings for later experiments.

Chunks never cross physical pages. The splitter prefers sentence boundaries and can split long sentences. We recount emitted strings; if the library's estimation exceeds the selected budget, the splitter retries with a smaller internal budget while retaining the requested overlap target. Non-text or empty pages emit no chunks; duplicate page identities and non-whitespace alignment gaps fail closed. The CLI rejects malformed records and existing output paths. Raw text and original extraction audit remain in D02-M02.

Full-corpus verification is provided by the audit command; no size is declared the retrieval winner until D02-M07 measures hit rate.
