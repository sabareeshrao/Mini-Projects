# D04-M02 — Read-Only Chinook Explorer and Gold SQL Dataset

Day 04, learning-order position 2. Reuses [D04-M01](../../ai-d04-m01-sql-query-fundamentals/project/)
`store-sql` v0.1.0, verified at repository commit
`f5a392b7b9e572bd15fbb79d2b4cde4c39bb255a`. The local uv path dependency
installs its actual `open_readonly` and `QueryResult` interfaces; do not copy them.
No model, arbitrary SQL input, sqlglot validator, external service or paid API.

## Data provenance

Official [Chinook Database v1.4.5](https://github.com/lerocha/chinook-database/tree/v1.4.5),
Luis Rocha, MIT license. The original
[Chinook_Sqlite.sql](https://github.com/lerocha/chinook-database/blob/v1.4.5/ChinookDatabase/DataSources/Chinook_Sqlite.sql)
and full [license](src/chinook_gold/vendor/LICENSE.md) are bundled unchanged.
SHA256 of the exact script bytes: `fdcb271b3e9c840216b09168752bddca973ed3917b40e49b603b15831114aea1`.
The initializer verifies the checksum, creates a new file exclusively, and
checks relational integrity. The official script includes DROP statements;
it is **only** executed on that newly created file, never an existing database.
Dataset contains catalog and sample billing metadata, not audio recordings.
All application query paths use the preceding package's SQLite URI mode=ro.
Direct source setup is local; the dependency installation may need registry access.

Real dataset facts: 11 tables, 3503 tracks, 59 customers, 412 invoices,
2240 invoice lines, latest invoice date **2025-12-22**. The latest calendar
year is partial only through that date; annual comparisons are calendar-year
totals as available, not a claim of matched full-year duration.
Trailing intervals use exclusive start and inclusive end.
Prices are represented in integer cents:
`CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity`.
Invoice.Total is billed totals, not a replacement for the line-revenue metric.

## Run (repository checkout, Bash/Git Bash)

From repository root:

```bash
cd ai-d04-m02-chinook-gold-dataset/project
python --version
uv --version
uv sync --locked --python 3.12
uv run --locked chinook-gold init chinook.db
uv run --locked chinook-gold explore chinook.db
uv run --locked chinook-gold schema chinook.db InvoiceLine
uv run --locked chinook-gold case chinook.db S01
uv run --locked chinook-gold case chinook.db J06
uv run --locked chinook-gold case chinook.db T02
uv run --locked chinook-gold case chinook.db A01
uv run --locked chinook-gold build-gold chinook.db evals/local_gold.jsonl
wc -l evals/local_gold.jsonl
uv run --locked pytest -q
```

Use a new database/output path for each initialization or generation; neither
operation replaces existing files. The generated reference already lives at
[evals/sql_eval.jsonl](evals/sql_eval.jsonl), so regenerate under a new filename.
The installed CLI also works in an unrelated directory after dependency sync.

## Benchmark contract (v0.1.0)

The `cases.py` catalogue contains **30** distinct stable IDs:
S01–S10 single-table; J01–J12 joins/aggregations; T01–T05 temporal comparisons;
A01–A03 ambiguous. Every original answerable question was executed against
the pinned database, with column names, rows and parameters saved.
Every ambiguous question has null primary SQL, parameters, columns and rows,
an explicit target clarification, a clarified question, resolved gold SQL,
bound parameters, and separately executed resolved result fields.
Previewing ambiguous cases does **not** run the resolved SQL; the export mode
does so only to prepare an explicit later evaluation target.

The generated JSONL is a flat UTF-8 object per line:

- `id`, `type`, `question`, `order_sensitive`.
- `dataset_version`, `source_sha256` (the pinned upstream script digest),
  `latest_date` (observed database date; not the wall clock).
- `gold_sql`, `params`, `expected_columns`, `expected_rows`:
  actual primary reference query and result; null for ambiguous originals.
- Only ambiguous cases additionally contain `expected_clarification`,
  `clarified_question`, `resolved_gold_sql`, `resolved_params`,
  and the export-only `resolved_expected_columns`, `resolved_expected_rows`.

Do not treat the script digest as a checksum of an arbitrary SQLite file.
Regenerate gold only from the pinned initialized fixture to reproduce the
committed artifact. Duplicate rows are preserved; ordering is significant
when the question requests a ranked/ordered response. J10 intentionally
returns an empty result. No claimed model accuracy; that is a later project.

## Public interfaces

- `initialize(path: Path)`: new DB only, verifies the source and checks relations.
- `list_tables(path)`, `describe_table(path, table)`: read-only table/column
  metadata, unknown names raise ValueError.
- `latest_date(conn)`: MAX(date(InvoiceDate)); rejects absent dates.
- `preview_case(path, case_id)`: returns the original case result or
  clarification metadata; unknown IDs raise ValueError.
- `build_records(path)`: runs known reference SQL on one read-only snapshot,
  returns 30 records including separate explicitly resolved gold fields.
- `write_gold(path, output)`: exclusive UTF-8 JSONL export; returns observed
  summary counts and latest data date.

All SQL references are authored constants. Internal execution helpers are
not general-purpose validators for unknown or model-generated SQL; later
D04-M07/M08 add that distinct functionality.

## Verified results

```json
{"total": 30, "answerable": 27, "categories": {"single_table": 10, "join_aggregation": 12, "time_comparison": 5, "ambiguous": 3}, "latest_date": "2025-12-22"}
```

18 pytest cases passed. Tests verify the exact category mix,
unique IDs, known real rows, 27 primary and three unresolved cases, actual
time anchor and changed-data behavior, no execution while clarification
is unresolved, database write rejection, no file overwrite, and regeneration
of every saved JSONL record. Re-run from repository root:
`node tests/verify-chinook-gold.cjs`.

The browser simulator displays real source snapshots and captured/expected
terminal output, not live database execution. The imported vendor script and
license, uv.lock and gold JSONL are supplied/generated artifacts, not
manually retyped source snapshots.
