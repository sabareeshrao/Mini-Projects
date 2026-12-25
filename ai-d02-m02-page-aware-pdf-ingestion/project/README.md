# D02-M02 — Page-Aware PDF Ingestion and Cleanup

This lesson builds directly on D02-M01's frozen corpus and gold dataset. It uses
the actual installed `corpus-benchmark==0.1.0` source in the sibling project
through a relative uv dependency; no earlier validator is copied or replaced.

## Requirements and use

Clone the whole Mini-Projects repository (both project directories are needed).
From this project directory, use Python 3.12, uv 0.13.15 and Bash/Git Bash:
```bash
uv sync --locked --python 3.12
uv run --locked pdf-ingest --fixture fixtures --output fixture-records.jsonl --preview
uv run --locked pytest -q
```

The supplied `fixtures/handbook.pdf` has two pages of text with repeating
headers/footers, one blank page, and one embedded-image-only page. It contains
PDF page labels i, ii, App-1 and App-2. The fixture removes four edge lines but
preserves repeated body lines, including a body line identical to the header.

To process the full frozen NIST corpus, first obtain the originals using the
prior project's documented command:
```bash
(cd ../../ai-d02-m01-document-corpus/project && bash data/download.sh)
uv run --locked pdf-ingest --corpus-project ../../ai-d02-m01-document-corpus/project --output records.jsonl
```

The previous project's loader validates file identities, hashes and page counts;
its dataset validator verifies the 30 reference questions. Our pipeline processes
each physical page independently and verifies every gold anchor in both raw and
cleaned text before exporting. Local verified run: 366 pages, all with text,
362 recurring edge lines removed, all 30 gold evidence references preserved.
It writes one UTF-8 JSON object per page; use a new output path on later runs,
because the exporter intentionally refuses to overwrite an existing file.

## Public contract v0.1.0

`ingest_corpus(readers)` accepts the prior project's verified filename-to-PdfReader
map and returns ordered frozen `PageRecord` objects. Process each document
separately, keeping its source order and physical page count.

Fields exported as JSON Lines:
- `file`: exact frozen source filename; `page`: one-based physical PDF index.
  Together they are the stable evidence identity.
- `page_label`: PDF metadata label where available, otherwise physical index
  as text; `label_source`: pdf_metadata or physical_index. These are not OCR
  of printed page numbers. Do not use the label as a replacement for the index.
- `status`: text, no_text, image_only, or unreadable. image_only means an
  embedded image was detected but no meaningful extractable text; no_text may
  include blank or vector-only pages. No OCR is performed. An unreadable record
  remains in the list and has the exception type in `error`.
- `raw_text`: exact text returned by pypdf (null if unavailable).
- `cleaned_text`: same text minus conservatively removed edge lines.
- `removed_edges`: audit entries with edge (header/footer), one-based original
  extracted line index and exact removed line including newline.
- `error`: null or extraction exception class.

Cleanup is a per-document heuristic using only the first and last nonblank lines
of pages with at least four nonblank extracted lines. Compare normalized edge
text against the same edge on at least two and 60% of eligible pages. Remove
only matched boundary lines, never globally substitute body text. Preserve raw
text and an audit trail so changes are reversible. Variations in repeated
headers such as page numbers are deliberately left alone; extracted order is
not guaranteed to match visual layout. A meaningful repeated line at a boundary
could still be removed, so review audit entries when tuning and keep raw text.
The full integration protects all benchmark gold anchors, but cannot establish
that every other semantically important line was retained.

The 17 automated tests cover genuine PDF labels and extraction, repeated body
content, exact raw preservation, reconstructability, blank/image-only flags,
simulated unreadable pages, vote isolation, thresholds, gold guard and JSONL
output. The unreadable-page case is a controlled synthetic exception rather than
a corrupt document. The static simulator is a guided replay, not a Python runner.
