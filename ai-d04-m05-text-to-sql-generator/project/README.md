# D04-M05 — Schema-Grounded Text-to-SQL Generator

Day 04 · learning-order position 5. Reuse the real
[D04-M04 schema linker](../../ai-d04-m04-schema-linking/project/),
[D01-M02 structured output generator](../../ai-d01-m02-structured-output-generator/project/),
and [D01-M26 model messages](../../ai-d01-m26-model-messages-and-prompts/project/)
through versioned uv path dependencies. Their actual glossary, official Chinook
and read-only database dependencies are installed as well. This project only
generates **unexecuted drafts**.

## Installation and scripted demonstrations

From the repository root with Python 3.12, uv 0.13.15 and Bash/Git Bash:

```bash
cd ai-d04-m05-text-to-sql-generator/project
uv sync --locked --python 3.12
uv run --locked chinook-gold init chinook.db
uv run --locked sql-draft generate chinook.db 'Revenue by genre'
uv run --locked sql-draft generate chinook.db 'Revenue by customer country'
uv run --locked sql-draft generate chinook.db 'Invoice count in the latest year'
uv run --locked sql-draft generate chinook.db 'Sales by country'
uv run --locked sql-draft evaluate chinook.db
uv run --locked pytest -q
```

The prior initializer exclusively creates a new database, so skip init if the
pinned official fixture already exists. Dependency installation may require registry
access; scripted runtime is local and free. The CLI defaults to **SCRIPTED_FIXTURE**,
supporting the exact ten development questions in `src/sql_draft/fixtures.py`.
An arbitrary recognized question has no canned reply and fails clearly. Upstream
unresolved questions yield a clarification even in fixture mode, and restricted
context is rejected.

## Optional local model inference

If you already have [Ollama and the llama3.1:8b model from D03-M01](../../ai-d03-m01-local-ollama-backend/project/), start the local service and run:

```bash
ollama serve
# In another terminal, from this project directory:
uv run --locked sql-draft generate chinook.db 'Revenue by genre' --live
uv run --locked sql-draft evaluate chinook.db --live
```

Use `ollama pull llama3.1:8b` only if the model is not installed and you want
to download it. The generator uses a direct non-streaming HTTP POST to
`127.0.0.1:11434/api/chat`, with the SQLDraft JSON schema as format, a 30-second
socket timeout, 8192 context tokens and 1024 output tokens requested; max HTTP
body 65536 bytes. It translates developer to system role. No external service,
API key, tool schema or automatic retry. This project reuses the actual prior
Message and Reply contracts; the narrower HTTP transport is new because the
earlier topic-specific chat adapter does not expose this four-field SQL schema
or the needed output budget. No model server was available in the build
environment. The production transport was verified against a real loopback HTTP
protocol stub, not inference. Live model contract acceptance and semantic
accuracy are **unmeasured**.

## Public contract (version 0.1.0)

`generate(path: Path, question: str, provider: Provider, selection_json: str | None = None) -> Generation`
uses the real `schema_link.context.build_context()` result. Provider receives only
two role-separated messages (no filesystem path or database connection). The
developer message carries SQLite rules, explicit JOIN ON, qualified columns,
no SELECT *, canonical glossary formulas and units, actual dataset date and
JSON schema. The user data message carries question, selected projected DDL,
column metadata and sanitized rows, actual join edges and matched glossary.
Total serialized messages are limited to 24,000 UTF-8 bytes.

`Generation` includes mode, status, selected_tables, attempts and `draft`:
```json
{
  "sql": "SELECT Genre.Name, SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity) AS revenue_cents FROM InvoiceLine JOIN Track ON InvoiceLine.TrackId = Track.TrackId JOIN Genre ON Track.GenreId = Genre.GenreId GROUP BY Genre.Name",
  "reasoning": "Join invoice lines to tracks and genres, then sum line revenue by genre.",
  "needs_clarification": false,
  "clarifying_question": null
}
```
SQL is an unexecuted draft. `reasoning` is a short user-facing explanation of
intended operations, not hidden deliberation or an answer from rows. The four
properties are required and extra fields, wrong types, duplicate keys,
malformed/oversized JSON and inconsistent clarification fields reject. SQL is
null whenever clarification is pending; clarification question is null whenever
SQL is present. Shape-valid SQL is screened for a SELECT prefix, comments,
embedded semicolons and common wildcard projections (also COUNT(*)); explicit
arithmetic multiplication remains permitted. This conservative lexical screen
may reject valid constructs, including comments and CTEs, and does not prove
valid syntax, table/column access, join correctness, or semantic accuracy. Do
not run generated drafts until the later AST validator and executor are built.
Upstream known restricted requests reject before a model; known ambiguous/unknown
metrics preserve null SQL and zero model calls. Stateful clarification and
self-correction are later projects. No retry is performed here.

## Evaluation and verification

`sql-draft evaluate chinook.db` runs the ten development questions, from
single-table counts to genre/customer-country joins, a date-bound count and
average order value. The report includes per-case outcomes, provider mode,
total, accepted (valid structured non-null drafts), executed=0 and
execution_accuracy=null. A failed case is recorded and evaluate exits nonzero
unless all drafts pass. The questions/answers are curated fixture cases,
not held-out benchmarking; the live path sees only the question and context,
not the scripted SQL. Actual fixture evaluation: **10/10** accepted. No
generated SQL is executed at this stage.

39 pytest cases verify the real prior schema/context and prompt,
strict types, malformed and oversized responses, wildcard/non-SELECT draft
rejection, known clarifications, restricted context, actual SQLite trace equal
to linking-only and unchanged DB bytes, actual loopback HTTP request and
transport failure. From repository root:

```bash
node tests/verify-text-to-sql-generator.cjs
```

The browser simulator has 107 steps: 74 code edits,
31 terminal steps, one final output preview and one separate
15-item self-assessment. Static replay, not a live SQLite or model server.
Generated uv.lock is committed separately.

[Live simulator](https://sabareeshrao.github.io/Mini-Projects/ai-d04-m05-text-to-sql-generator/#step=0)
