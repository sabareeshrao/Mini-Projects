# D05-M01 — Resume Dataset and PDF/DOCX Text Extractor

Day 05, learning-order position 1. D02-M02 was published during implementation
at commit `a8e581c785a067042844599996d96f958f1f1865`. This project now imports
its actual `page_ingest.extract.extract_pages` function via a pinned local
`page-aware-ingestion==0.1.0` uv dependency. The upstream corpus package is
resolved through its own sibling path. No previous source is duplicated.
A real multi-page fixture test compares raw text and physical page numbers
with upstream records. Reuse D01-M21 package layout and D01-M22 typed-record
concepts. Clone the whole Mini-Projects repository to resolve sibling paths.

## Dataset and purpose

All 20 profiles are fictional, authored for this lesson, with no real names,
contact information, scraped resumes, or real job postings. Two practice
job descriptions are synthetic because none were supplied by the learner.
The corpus includes 10 PDF and 10 DOCX resumes spanning junior, mid and senior
roles, single-column, two-column, multi-page and table layouts. Five separate
edge cases include an actual embedded raster scan, blank PDF, empty DOCX,
and intentionally corrupt PDF/DOCX. The generated corpus is committed in
`data/resumes/`. It can also be regenerated into a fresh directory.

Two TSV benchmark files are authored reference fixtures, not independently
human-validated labels or measured model accuracy:

- `evals/gold.tsv`: 15 manually specified titles, companies, role intervals
  and skills, verified against extracted text by tests.
- `evals/manual-fit.tsv`: 10 profiles ordered for the synthetic Data Engineer
  JD before any scoring implementation. Required Python/SQL take priority,
  then documented preferred skills and responsibility alignment. This is a
  subjective learning benchmark for document fit only, not a hiring decision,
  and no model or ranking algorithm is evaluated here.

## Run locally (Bash or Git Bash)

Python 3.12 and uv 0.13.15. Initial installation needs package registry access;
thereafter the tool runs locally. No API key, external inference or network
request is used during extraction.

```bash
python --version
uv --version
uv sync --locked --python 3.12
uv run --locked resume-extract generate data/profiles.tsv generated/resumes
uv run --locked resume-extract inspect data/resumes/R01.pdf
uv run --locked resume-extract inspect data/resumes/R05.pdf
uv run --locked resume-extract inspect data/resumes/R02.docx
uv run --locked resume-extract inspect data/resumes/scanned.pdf
uv run --locked pytest -q
```

The generator requires a new output folder; use a different name for another
run. The inspected scan returns exit 1. Normal and review results return 0;
read the status and flags before using any evidence.

## Public interface v0.1.0

`resume_extract.extract.extract(path: Path) -> Extraction` accepts a local PDF
or DOCX and returns basename, status, ordered immutable Evidence units and
flags. Evidence preserves raw extracted text, normalized text, locator
(`page:N`, `paragraph:N` where N is top-level block ordinal, or
`table:N/row:N/cell:N/paragraph:N`), and flags. Source basename + locator
makes an evidence reference within a corpus; callers should establish a stable
corpus ID separately.

- ok: extractable nonempty text without detected layout concern.
- review: text exists, but at least one unit is sparse, blank, unreadable,
  possibly multi-column, or table-ordered. Inspect original document.
- invalid: no usable text, unsupported extension, unreadable/encrypted file.

Normalization replaces nonbreaking spaces and bullet characters, collapses
horizontal whitespace, trims lines and removes empty lines; never invents
text or changes raw evidence. Quote checks must refer to the appropriate
raw or normalized text, not pretend normalized quotes are byte-exact
substrings of the original file. DOCX table order is always marked for review.

The upstream package supplies physical page identity, raw extracted text and
text/no-text/image-only/error state. This adapter does not remove repeating
header/footer lines from resumes: it preserves original role text and applies
only whitespace/bullet normalization plus layout review. A PDF with no extracted text and embedded images is flagged
`image_only_or_scanned` (heuristic, not OCR). Very short text is flagged.
A layout-mode gap is a heuristic for columns, not a reading-order guarantee.
No OCR, image interpretation, complex Word headers/footers, floating text,
nested/merged-table repair, or password handling is implemented. Treat
untrusted files and huge documents separately in a sandbox; this is a local
small-fixture lesson, not a hardened upload service. Real resumes may contain
personal information, so only inspect authorized files locally; anonymization
is taught in D05-M02 before any model calls.

## Verification

18 pytest cases cover all 20 synthetic documents, the 15 reference records,
both JD fixtures, the 10-profile reference order, evidence locations, text
normalization, multi-page, columns, DOCX paragraphs/tables, blank/scanned/
corrupt/missing/unsupported files, unsafe generator IDs, no overwrite and actual upstream raw-page compatibility.
The replay verifier exercises the installed CLI, fresh generated corpus and
committed fixtures from a separate directory. Generated PDF/DOCX binaries
and uv.lock are not manually typed into the simulator.
The browser is an honest static source replay with reproduced local output,
not a live Python runtime. Actual Day 02 page extraction compatibility is verified; no OCR or AI inference claimed.
