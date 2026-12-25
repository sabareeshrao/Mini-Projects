# D04-M08 — Read-Only SQL Executor with Timeout

Day 04 · learning order position 8. Reuses [D04-M07's actual SQL validator](../../ai-d04-m07-sql-ast-and-data-access-validator/project/) and [D04-M02's official pinned Chinook fixture](../../ai-d04-m02-chinook-gold-dataset/project/). No independent parser or mock database runtime.

## Installation and CLI

From the repository root with Python 3.12, uv 0.13.15 and Bash/Git Bash:

```bash
cd ai-d04-m08-read-only-sql-executor-with-timeout/project
uv sync --locked --python 3.12
uv run --locked chinook-gold init chinook.db
uv run --locked sql-executor chinook.db 'SELECT COUNT(*) AS customers FROM Customer' --table Customer
uv run --locked sql-executor chinook.db 'SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3'
uv run --locked sql-executor chinook.db 'SELECT TrackId FROM Track ORDER BY TrackId LIMIT 900'
uv run --locked sql-executor chinook.db 'SELECT c.Email FROM Customer AS c'
uv run --locked sql-executor chinook.db 'SELECT CustomerId FROM Customer WHERE CustomerId=-1'
uv run --locked sql-executor chinook.db 'SELECT COUNT(a.TrackId) AS total FROM Track a JOIN Track b ON a.TrackId >= b.TrackId JOIN Track c ON c.TrackId >= b.TrackId' --table Track --timeout-seconds 0.1
uv run --locked pytest -q
```

Exit 0 on success, exit 1 on controlled failure. JSON on stdout, measured timings vary:

```json
{
  "status": "ok",
  "code": "OK",
  "message": "Query completed.",
  "elapsed_ms": 4.262,
  "columns": [
    "customers"
  ],
  "rows": [
    [
      59
    ]
  ],
  "row_count": 1
}
```

## Python API

- `execute_validated(path: Path, decision: Validation, selected_tables=None, *, timeout_seconds=5.0, cancel=None)`: accepts the real frozen prior approval; revalidates its exact SQL under the independently trusted selection and requires exact agreement, including canonical tables and limit. An omitted selection uses the global canonical policy; an explicit tuple narrows it. Never treat details from model output as trusted authorization.
- `execute_sql(path, sql, selected_tables=None, *, timeout_seconds=5.0, cancel=None)`: first validates raw SQL through the actual M07 boundary, then invokes guarded execution for an approval.
- `Execution`: status (ok, denied, error, timeout, cancelled), stable code, safe message, elapsed milliseconds, ordered column names, rows, derived row_count. Failed outcomes have no partial rows or column data. Successful empty results retain actual column labels. Initial raw validation time is reported for a validation denial; successful or guarded failed execution time includes the fresh approval check and guarded connection work.

## Safety controls and limits

Fresh SQLite URI with mode=ro, no lock wait or cached statements. Required SQLite DBCONFIG flags disable extension loading, trusted schema, double-quoted string literals in DML, views and triggers, and enable defensive mode. Query-only mode is verified. Temp storage in memory, attached database count 0, SQL length 8 KiB, max columns 64 and max SQLite value/encoded database row 256,000 bytes. Uses a read transaction and fixed metadata checks to ensure referenced main tables are ordinary tables with the expected non-generated normal allowed columns. Install authorizer before preparing generated SQL. Permit only SELECT, main physical table/column reads (including approved row-only reads for COUNT(*)) and reviewed functions. Deny other actions, extension loading, unrelated tables and restricted columns.

One monotonic deadline with default five seconds, caller may shorten but never exceed five seconds, checks between operations and SQLite progress every 1,000 VM instructions. Optional threading.Event cancellation and KeyboardInterrupt (during guarded execution). Cooperative interruption, not an OS hard wall-clock guarantee: filesystem/OS work may block outside progress callbacks. No partial data on failure. Independent row collector enforces verified limit ≤200 and total JSON size ≤512,000 bytes; non-finite numbers, unsupported value types and oversized results fail safely. Actual SQLite column labels are preserved.

Requires Python 3.12 with SQLite supporting the required config flags and ordinary table metadata features; unsupported builds fail closed. Intended only for the trusted local fixture, not arbitrary malicious database files, custom extensions or a general sandbox. No live LLM calls or self-correction; execution success does not establish semantic correctness.

References: [Python sqlite3](https://docs.python.org/3.12/library/sqlite3.html), [SQLite authorizer](https://www.sqlite.org/c3ref/set_authorizer.html), [SQLite progress handler](https://www.sqlite.org/c3ref/progress_handler.html).

## Verification

58 pytest checks cover real Chinook counts and ordered values, empty results, CTE, 200-row cap, byte bounds, manipulated approvals, direct real authorizer denials and allowed reads, faulty upstream approval simulation, read-only configuration, missing/locked database errors, actual five-second progress interruption, actual in-flight cancellation, unchanged fixture bytes, 10 previous generation drafts and 10 clarification resolutions. No paid service required.

From repository root:

```bash
node tests/verify-read-only-sql-executor.cjs
```

Static browser replay: 121 guided steps, 89 progressive code edits, 30 terminal steps, final output and confidence checklist. Snapshots match actual runnable files; generated uv.lock committed separately.

[Live simulator](https://sabareeshrao.github.io/Mini-Projects/ai-d04-m08-read-only-sql-executor-with-timeout/#step=0)
