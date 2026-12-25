# D04-M01 — SQL Query Fundamentals with SQLite

Day 04, learning-order position 1. Knowledge prerequisites:
[D01-M21](../../ai-d01-m21-modular-python-project/project/) and
[D01-M22](../../ai-d01-m22-python-typed-records/project/) (v0.1.0, inspected
at commit `9d0394c2dd770c174004e8acedf3ed24445300d5`). Reuse the src layout,
pinned setuptools and pytest, uv lock workflow, dataclass and typed JSON
patterns. Their prompt/catalog packages are unrelated to SQL and are not runtime
dependencies.

## Goal and fixture

Create a synthetic store and learn explicit SQL before an LLM, evaluation benchmark,
or agent. The standard-library sqlite3 connection uses the three tables:

| Table | Primary key | Foreign key |
| --- | --- | --- |
| customers | id | — |
| orders | id | customer_id → customers.id |
| order_items | id | order_id → orders.id |

Ada has orders 10 (January 15) and 11 (February 1); Ben has order 12
(February 10); Cy has no orders. Ben's city is NULL. Prices are integer cents
to make revenue exact. All dates are fixed, ISO YYYY-MM-DD strings.

## Run in Bash / Git Bash

From this directory, using Python 3.12 and uv 0.13.15:

```bash
python --version
uv --version
uv sync --locked --python 3.12
uv run --locked store-query init store.db
uv run --locked store-query query store.db customers
uv run --locked store-query query store.db city Austin
uv run --locked store-query query store.db recent
uv run --locked store-query query store.db unknown-city
uv run --locked store-query query store.db orders
uv run --locked store-query query store.db left-join
uv run --locked store-query query store.db counts
uv run --locked store-query query store.db revenue
uv run --locked store-query query store.db high-revenue
uv run --locked store-query query store.db date-revenue 2025-02-01 2025-03-01
uv run --locked pytest -q
```

Initialization creates a new database file only, with foreign key enforcement;
choose a new path to initialize again. Query commands open an existing file in
read-only mode and never accept arbitrary SQL text. Registry access may be
needed for installation; actual CLI/database work needs no network. Successful
queries print JSON `columns` and `rows` in deterministic order. SQL NULL becomes
Python None and JSON null. Query names are fixed and values are bound separately.
Date arguments must be canonical ISO dates; the SQL example treats them as text,
with an inclusive start and exclusive end (not a general date parser).

Expected revenue results (integer cents):

```json
{"columns": ["name", "revenue_cents"], "rows": [["Ada", 3800], ["Ben", 900], ["Cy", 0]]}
```

For February: Ada 2500, Ben 900 (no row for Cy because this query uses INNER
JOIN). A missing required value produces an error and exit status 1. A city
with no matches returns an empty rows array, exit 0. A failed setup never
overwrites an existing file.

## Verified public interface (v0.1.0)

- `store_sql.database.initialize(path: Path) -> None`: creates a new local
  database from packaged SQL files; raises FileExistsError if it already exists,
  OSError or sqlite3.Error on setup failure.
- `open_readonly(path: Path) -> sqlite3.Connection`: opens an existing file
  with SQLite URI mode=ro; caller closes the connection.
- `run_query(path: Path, name: str, params: tuple[str, ...] = ()) -> QueryResult`:
  runs one of the ten named queries against the fixture; returns ordered
  column names and rows. Unknown name raises ValueError; missing database or
  incorrect bindings raises sqlite3.Error.
- `QueryResult`: dataclass containing `columns: tuple[str, ...]` and
  `rows: list[tuple[int | str | None, ...]]`; JSON uses arrays in both fields.
- CLI: `store-query init DB` or `store-query query DB NAME [PARAM ...]`.
  Operational errors exit 1; argparse usage errors exit 2.

## Verification

16 pytest cases passed on real temporary SQLite databases. Covered:
SELECT, filter, DESC and LIMIT, NULL, inner and left joins, COUNT, SUM, HAVING,
date boundaries, parameter binding, foreign keys, read-only writes, invalid
names and arity, missing files and prevention of overwrite.
From repository root run `node tests/verify-sql-fundamentals.cjs` to verify
the full replay, install the locked package, execute the CLI and run tests
from a separate temporary directory.

The generated lockfile is included, not manually authored in the replay.
The static simulator shows captured/expected terminal demonstrations rather
than executing SQL in the browser. No LLM or agent is part of this lesson.
