# D04-M07 — SQL AST and Data-Access Validator

Day 04 · learning order position 7. Reuse [D04-M04's canonical schema policy](../../ai-d04-m04-schema-linking/project/), [D04-M05 generation](../../ai-d04-m05-text-to-sql-generator/project/) and [D04-M06 clarification](../../ai-d04-m06-ambiguous-question-clarification/project/) via actual path dependencies. This stage never connects to SQLite or executes draft SQL.

## Installation and CLI

From the repository root with Python 3.12, uv 0.13.15 and Bash/Git Bash:

```bash
cd ai-d04-m07-sql-ast-and-data-access-validator/project
uv sync --locked --python 3.12
uv run --locked sql-validator 'SELECT Country FROM Customer' --table Customer
uv run --locked sql-validator 'WITH counts AS (SELECT CustomerId, COUNT(InvoiceId) AS n FROM Invoice GROUP BY CustomerId) SELECT n FROM counts ORDER BY n LIMIT 800'
uv run --locked sql-validator 'SELECT CustomerId FROM Customer LIMIT 3 OFFSET 2'
uv run --locked sql-validator 'SELECT c.Email FROM Customer AS c'
uv run --locked sql-validator 'SELECT Country FROM Customer; DELETE FROM Customer'
uv run --locked sql-validator 'SELECT Country FROM Customer' --table Invoice
uv run --locked pytest -q
```

The command returns exit 0 for an approved result and exit 1 for safe denial with JSON on stdout. No database path or inference is needed. Installation may require package registry access. An example actual result:

```json
{
  "allowed": true,
  "code": "OK",
  "message": "Authorized bounded SELECT; not executed.",
  "sql": "SELECT \"customer\".\"country\" FROM \"customer\" LIMIT 200",
  "tables": [
    "Customer"
  ],
  "limit": 200
}
```

## Public Python contract

- `validate_sql(sql, selected_tables=None) -> Validation`: default is the canonical five-table policy, not unrestricted SQLite access. Pass a tuple of trusted table names to narrow selection. An explicit empty tuple allows no physical tables.
- `validate_generation(generation, selected_tables) -> Validation`: require a completed real Generation record and an explicit independently trusted selected-table tuple. Recorded selected tables must match; all referenced physical tables and fields must be approved. Obtain trusted selection through the real prior linker in orchestration, not from a model or caller-controlled session JSON.
- `validate_session(session, selected_tables) -> Validation`: require completed real clarification state; pending state denies without SQL.
- `Validation`: frozen record, allowed, code, message, sql, tables, limit. Denials return null SQL and limit, and empty tables. Returned SQL is text, **not a capability token or an execution result**.

## Policy and rewrite

Uses SQLGlot 28.5.0 SQLite dialect tokenizer, strict parser and scope traversal. Exactly one SELECT or nonrecursive WITH SELECT, optional trailing semicolon; comments, multi-statements, mutations, command fallback (including raw warning logs), set operations, database-qualified sources, system/unknown tables, unknown/restricted columns and unreviewed AST nodes/functions/active modifiers are denied. Every physical source and column node must be covered by local scope analysis. Aliases and named derived/CTE outputs resolve to permitted fields. Bare columns must have one authorized local match and are quoted and explicitly qualified in emitted SQL; a unique explicit ORDER BY projection alias is supported directly. All identifiers are normalized to lowercase and quoted; output label casing may change. CTE names cannot duplicate or shadow approved tables. All computed derived outputs require distinct explicit aliases.

Supported subset includes named SELECT projections, DISTINCT, explicit INNER or LEFT JOIN ON with column references, nonrecursive CTEs without column-list aliases, derived SELECTs, noncorrelated subqueries, filters, grouping, having, ordering, common arithmetic/comparison/Boolean expressions, CASE, and reviewed functions such as COUNT, SUM, AVG, MIN, MAX, ROUND, CAST to INTEGER/REAL/TEXT, NULLIF, COALESCE, ABS, LOWER/UPPER, LENGTH, SUBSTR, DATE and DATETIME. COUNT(*) is permitted (row count, not column projection); projection wildcards are forbidden. Unsupported valid SQLite constructs can be denied, e.g. recursion, CTE column lists, correlated subqueries, implicit joins, windows, comments, unreviewed functions and set operations. No claim of semantic equivalence to ambiguous unqualified original text: the canonical SQL resolves fields by the trusted restricted schema.

8 KiB input, maximum 600 AST nodes and depth 40. Numeric bounds must be literal nonnegative signed 64-bit integers; offsets ≤10,000 and require a LIMIT. Outer LIMIT is inserted at 200 or clamped to min(existing, 200), preserving a smaller limit, zero, offset and existing nested limits. The exact emitted SQL is reparsed and fully reauthorized; physical tables, outer limit ≤200 and canonical round-trip rendering must agree. The SQLGlot version is pinned because the strict parser overrides its unsupported-command warning hook to avoid raw input logging.

SQLGlot is a parsing/authorization stage, not a guarantee SQLite will prepare or run every accepted statement, query correctness, execution accuracy, runtime cost or authorization on an arbitrary connection with custom functions, attached/temp schemas or a changed database. No live inference or generated SQL execution occurs. D04-M08 must independently use a known read-only database, authorizer, disabled extension loading, timeout and result limits. Do not intentionally execute draft text by bypassing that stage.

## Verification

105 pytest checks: 56 prohibited or malformed cases, 20 direct valid examples, 10 actual D04-M05 fixture drafts, 10 actual D04-M06 resolutions, plus policy, rewrite revalidation and connection/byte-integrity regressions. Test-only faulty rewrites simulate a restricted column and an excessive limit; both fail. Integration invokes earlier packages against the official pinned fixture for context, then uses a connection trap to verify no database access by the validator. No generated or rewritten SQL is executed; execution accuracy remains unmeasured.

From repository root:

```bash
node tests/verify-sql-ast-validator.cjs
```

Static browser replay has 115 guided steps, 84 progressive code edits, 29 terminal steps, one visual result and one confidence checklist; snapshots match actual runnable files. The generated uv.lock is committed separately.

[Live simulator](https://sabareeshrao.github.io/Mini-Projects/ai-d04-m07-sql-ast-and-data-access-validator/#step=0)
