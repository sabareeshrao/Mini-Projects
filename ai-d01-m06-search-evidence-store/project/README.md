# Search Evidence Store and Stable Source Registry (D01-M06)

Filter supplied search hits before they become numbered citation context. Reuses actual D01-M03 search types and URL validation, D01-M22 typed source records, and the prior HTTP client through locked local package dependencies.

## Run

From this directory, with Python 3.12 and uv:

```bash
uv sync --locked --python 3.12
uv run --locked evidence-store --case seven
uv run --locked evidence-store --case search
uv run --locked evidence-store --case empty
uv run --locked pytest -q
```

The seven-hit example accepts three records (E1–E3, source IDs 1–3), rejects one malformed URL, one short snippet, one duplicate URL and one over-cap hit. Repeat ingestion adds no sources. The search case invokes the earlier actual search implementation using its local HTTP fixture; empty returns no citations.

## Contract

- Ingest `SearchHit` objects; non-records, non-string fields, blank titles and invalid URLs are rejected. Snippets need at least 20 characters after trimming for the length check; accepted snippets are preserved exactly, including whitespace and instruction-like text.
- Canonical keys lowercase the host, remove terminal host dots, default ports and fragments, and treat an empty path as "/". Scheme, non-default port, path and query remain distinct. Domain limit is two per normalized hostname (not registrable domain); subdomains are separate. No URL is fetched.
- First accepted URL wins. Numeric IDs are monotonically assigned in encounter order inside an in-memory registry; repeat input (including duplicate URLs across batches) cannot renumber existing evidence. A fresh registry with the same ordered input reproduces the IDs; reordering or restarting with different input is not guaranteed to preserve IDs.
- `link_claim(claim_id, evidence_id)` accepts only existing evidence IDs, returns its numeric source ID, and rejects conflicting remappings. It validates reference identity, not semantic entailment. `snapshot()` returns detached JSON-ready evidence, a numeric source map, and claim-to-source map (JSON object keys become strings).
- Retrieved text is untrusted data, never instructions. All samples use invented offline fixture text. No live web results or factual verification are claimed. The GitHub Pages simulator is an educational replay of actual source and captured execution, not a browser-hosted Python service.

## Tests

21 pytest cases cover cleanup, repeat stability, URL canonicalization, malformed inputs, length boundary, exact snippets, cross-batch caps, dangling/conflicting IDs, detached snapshots, and integration with actual earlier search.
