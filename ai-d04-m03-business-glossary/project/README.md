# D04-M03 — Business Glossary and Metric Lookup

Day 04, learning-order position 3. This project implements a deterministic semantic
layer before schema linking and Text-to-SQL generation. Reuses the actual
[D04-M02 Chinook explorer and gold benchmark](../../ai-d04-m02-chinook-gold-dataset/project/)
and [D04-M01 SQLite fundamentals](../../ai-d04-m01-sql-query-fundamentals/project/)
through their local uv path dependencies. No model, SQL generator, production DB,
paid service or arbitrary SQL user input is required. These are project-approved
educational definitions, not a claim of organization-specific business approval.

## Install and run

From the repository root, Bash/Git Bash with Python 3.12 and uv 0.13.15:

```bash
cd ai-d04-m03-business-glossary/project
uv sync --locked --python 3.12
uv run --locked chinook-gold init chinook.db
uv run --locked metric-lookup chinook.db 'Revenue by country'
uv run --locked metric-lookup chinook.db 'TRACKS SOLD by billing-country'
uv run --locked metric-lookup chinook.db 'Active customers'
uv run --locked metric-lookup chinook.db 'Sales by country'
uv run --locked metric-lookup chinook.db 'Profit by country'
uv run --locked pytest -q
```

The prior init command creates a new database exclusively; do not run it again
on an existing file. Alternatively pass an existing official Chinook database path.
Both prior packages install in this environment and the YAML file is installed
as a package resource. Dependency installation may require registry access;
lookups are local. The actual pinned resource is Chinook v1.4.5 from D04-M02.

## Canonical glossary

Authoritative file: [src/business_glossary/glossary.yaml](src/business_glossary/glossary.yaml).
Its version-one format contains 11 records, eight metrics and three dimensions:

| ID | Type | Meaning |
|---|---|---|
| `revenue` | metric | Line revenue in integer cents, not billed invoice totals. |
| `customer_country` | dimension | Customer's registered country; not the invoice billing address. |
| `billing_country` | dimension | Country on the invoice billing address, distinct from registered customer country. |
| `active_customers` | metric | Distinct customers with an invoice in the trailing 12 dataset months. |
| `invoice_count` | metric | Number of distinct invoices; invoices represent orders in this fixture. |
| `purchasing_customers` | metric | Distinct customers who have at least one invoice in the selected period. |
| `registered_customers` | metric | Number of distinct customer records in the catalog. |
| `tracks_sold` | metric | Total track units purchased on invoice lines. |
| `catalog_tracks` | metric | Number of distinct tracks in the catalog, including unsold tracks. |
| `average_order_value` | metric | Mean line revenue cents per distinct invoice; may be fractional cents. |
| `genre` | dimension | Genre name assigned to a track; join invoice lines through Track. |

Each entry includes a canonical ID, kind, explicit aliases, description, formula,
qualified schema dependencies and date rule. Revenue is
`SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)`,
in integer cents; it is not invoice billed total. Country is Customer.Country
unless the longer billing-country phrase is matched. Invoice counts use distinct
IDs. Active customers are distinct invoice customer IDs in the trailing 12 months,
exclusive lower boundary and inclusive latest date. The latest invoice in the
pinned dataset is 2025-12-22. AOV is line revenue divided by distinct line invoice
IDs; may be fractional cents and null for zero invoices.

The prior explorer's public metadata helpers validate all declared dependencies
against the real schema. The lookup opens SQLite in the original read-only mode
and calls the prior latest_date helper. Runtime metadata queries do not execute
the canonical metric expressions. The two reference consistency tests execute
only trusted authored expressions and compare the rows against J06 and T05.
A future project will select necessary schema/join bridges and generate or validate
SQL; this project does not construct executable user queries.

## Matching behavior

- Fixed English lexicon: lowercase whole-word tokens, deterministic longest
  phrase first at each position, canonical IDs deduplicated in question order.
- **matched**: at least one explicitly recognized metric and no matched
  ambiguity. This does not guarantee full question understanding.
- **clarify**: recognized ambiguous phrase, with explicit alternatives and
  human-readable question. Sales can mean revenue, units or invoice count;
  unspecified customers can be registered, purchasing or active; best/top
  customers can be ranked by revenue or number of invoices.
- **unknown**: no supported metric phrase was recognized. Known dimensions can
  remain partial context. Profit by country therefore does not invent profit.
- The matcher is not semantic NLP: unsupported phrases, negation, complex
  period requests, multiple-intent conflicts and unrecognized fragments
  require downstream validation or clarification. It intentionally never
  declares an arbitrary natural-language query fully resolved.
- The CLI returns JSON with schema_version, original question, status,
  latest_date, message, matches and clarifications. Unknown and clarify
  are normal structured results; missing DB or invalid config exits 1.
- The safe YAML parser, typed frozen records, canonical ID checks, normalized
  alias conflict checks and option reference validation protect ordinary
  configuration integrity. Not a security validator for arbitrary SQL.

## Verify

```bash
uv run --locked pytest -q
```

22 actual pytest checks, including real known schema, supported and
unsupported phrases, overlap, case normalization, duplicate aliases, ambiguity
options, revenue and active customer gold formulas, dataset-relative changed
date, missing database handling and unchanged DB bytes. From repository root:

```bash
node tests/verify-business-glossary.cjs
```

The simulator is the existing shared static replay: introduction + 104
guided steps, 73 source blocks, 29 terminal steps and
a 16-item confidence checklist. It displays actual source snapshots and captured
or expected terminal output; it does not execute SQLite in a browser. uv.lock is
generated rather than manually retyped in a lesson.

[Live simulator](https://sabareeshrao.github.io/Mini-Projects/ai-d04-m03-business-glossary/#step=0)
