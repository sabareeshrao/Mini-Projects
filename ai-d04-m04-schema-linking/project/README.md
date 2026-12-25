# D04-M04 — Schema Discovery and Safe Schema Linking

Day 04, learning-order position 4. Reuses actual
[D04-M03 business glossary](../../ai-d04-m03-business-glossary/project/),
[D04-M02 official Chinook explorer and benchmark](../../ai-d04-m02-chinook-gold-dataset/project/),
[D04-M01 read-only SQL fundamentals](../../ai-d04-m01-sql-query-fundamentals/project/)
and [D01-M02 structured output generator](../../ai-d01-m02-structured-output-generator/project/)
through local uv path dependencies. The prior model's strict Pydantic configuration
is reused for a new table-selection schema (not its language-fact fields).
The prior glossary's pure lookup is reused; its broader full-database schema
scan is intentionally not called. The previous packages are untouched.

## Install and run

From the repository root with Python 3.12, uv 0.13.15 and Bash/Git Bash:

```bash
cd ai-d04-m04-schema-linking/project
uv sync --locked --python 3.12
uv run --locked chinook-gold init chinook.db
uv run --locked schema-link discover chinook.db
uv run --locked schema-link link chinook.db 'Revenue by genre'
uv run --locked schema-link link chinook.db 'Revenue by country'
uv run --locked schema-link link chinook.db 'Revenue by genre' --selection '{"tables":["Genre","InvoiceLine"]}'
uv run --locked schema-link link chinook.db 'Sales by country'
uv run --locked schema-link link chinook.db 'Revenue by customer email'
uv run --locked pytest -q
```

The earlier initializer creates a fixture exclusively; don't rerun it over an
existing file. Supply an existing official Chinook path instead if available.
Dependency installation may require registry access; application runtime is local.
No paid API, live model, SQL generator or arbitrary user SQL execution.

## Access policy

Five of the actual eleven Chinook tables are approved for this lesson:

| Table | Approved columns |
|---|---|
| Customer | CustomerId, Country |
| Genre | GenreId, Name |
| Invoice | InvoiceId, CustomerId, InvoiceDate, BillingCountry |
| InvoiceLine | InvoiceLineId, InvoiceId, TrackId, UnitPrice, Quantity |
| Track | TrackId, GenreId, Milliseconds, UnitPrice |

All other tables and columns are denied by default. Customer contact fields,
invoice billing address, employee and other unrelated schema are not read or
returned as samples. Initial discovery uses bound allowlist filters, selected
single-column foreign-key metadata and the actual prior latest_date helper.
The latest invoice date in the pinned data is 2025-12-22. Discovery returns only
allowed present table names, approved join edges and date, not full schemas or rows.

The linker derives required roots from actual matched glossary formula and date
references; checks glossary dependencies against the fixed policy; supplies the
invoice date source for simple temporal cues on purchase-line metrics; parses
strict bounded selection JSON; rejects duplicate, missing, invented, unauthorized,
irrelevant and incomplete candidate tables; then completes actual authorized join
paths with deterministic breadth-first traversal. E.g. revenue by genre requires
Genre and InvoiceLine and inserts Track; revenue by customer country inserts
Invoice. Catalog tracks by genre uses only Track and Genre, omitting sales tables.

Only selected tables' approved column metadata is fetched and their projected
CREATE statements built from validated types, primary keys and selected allowed
foreign keys. Raw database DDL, defaults and restricted field names are not copied.
These projected statements are context descriptions, not migration scripts.
Each selected table has at most three rows read via explicit approved columns,
ordered by real primary key, with a bound LIMIT. Every free-text sample value
is replaced by `<redacted>`; nulls, actual finite numeric values in approved
numeric columns and validated ISO dates are retained. The fixture is official
synthetic sample data. This intentionally masks even country and genre values.
The original read-only SQLite connection and one read transaction protect the
snapshot; tests trace actual metadata and sample queries, not just final output.

## JSON contract and scope

- `discover`: available_tables, latest_date, joins.
- `link`: status, message, latest_date, selection_mode, proposed_tables,
  required_tables, selected_tables, added_bridges, joins, tables, glossary,
  clarifications. Each table contains table, create_table, columns and sample_rows.
- **linked** means approved table context for the recognized glossary terms,
  not that the complete question is understood. Glossary formulas and date rules
  remain unchanged; dependency hints are projected to the selected schema.
- **clarify**, **unknown**, and **restricted** return no table context or sample
  rows. Recognized restricted requests are denied before DB access. The lexical
  check is supplemental and not a general privacy classifier; the explicit
  authorization policy enforces actual retrieval. No arbitrary SQL is accepted.
- Default root proposal is deterministic, and optional supplied JSON exercises
  the actual strict candidate boundary. Neither is a live model call. Output
  shape validation is not authorization; a separate semantic graph/policy
  check rejects proposed names before selected table context is read.
- Limits: 500 UTF-8 bytes for the question, 512 bytes for candidate JSON, five
  selected tables, three rows per table, 16,000 serialized JSON context bytes.
- The linker supports the curated glossary and official fixture's single-column
  key relationships and types. It is not a general SQL parser or production
  privacy guarantee; it does not infer novel metrics, full date semantics or
  all intent. Approved numeric fields are assumed non-sensitive under this policy.
  A later AST validator must enforce generated SQL separately.

## Scaling beyond a small warehouse

Do not send every table, all DDL or raw customer samples into a prompt.
In a large warehouse, index authorized table/column descriptions and glossary
terms, apply the caller's role and column privileges **before retrieval**, fetch
a bounded relevant subgraph, then expand necessary verified join bridges;
use a server-enforced candidate budget, sanitized samples and provenance.
Cache versioned metadata with invalidation and require real catalog key graphs
or approved join definitions. Search relevance, row access and column access
are distinct; enforce role, row-level security, query timeouts and SQL validation
at the execution service too. This mini-project uses a small deterministic
allowlist and actual SQLite metadata instead of a warehouse/vector index.

## Verify

```bash
uv run --locked pytest -q
```

29 actual checks include real allowed discovery, distinct genre and
country bridges, strict malformed JSON, invented and unauthorized table proposals,
irrelevant and missing roots, real selected-only query tracing, restricted
column omission, redaction of planted sentinel values (including a permitted
text column), dynamic graph/date context, exact sample limits, serialization
bound and byte-for-byte unchanged DB. From the repository root:

```bash
node tests/verify-schema-linking.cjs
```

The shared GradStudio browser simulator has introduction + 120 guided
steps, 85 code edits, 33 terminal steps and a separate
16-item confidence checklist. It displays real snapshots and captured or expected
terminal output; it does not run SQLite or an LLM in the browser.
The lockfile is generated rather than manually retyped.

[Live simulator](https://sabareeshrao.github.io/Mini-Projects/ai-d04-m04-schema-linking/#step=0)
