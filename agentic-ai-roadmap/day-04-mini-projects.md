# Day 04 — Text-to-SQL Analytics Agent with Guardrails: mini-project build briefs

Source: [original Day 04 workbook instructions](day-04-text-to-sql.md). Read the [shared implementation contract](IMPLEMENTATION_CONTRACT.md), [AGENTS.md](../AGENTS.md) and [PROJECT_CREATION_GUIDE.md](../PROJECT_CREATION_GUIDE.md) before any future implementation.

**Scope:** 15 mini-project specifications; 10 implemented, 5 required pending (D04-M05/M06/M09 live model evaluation unverified). No minimum or maximum count. Build only a separately requested project. Follow the learning-order index and direct dependencies; IDs are stable identifiers, not sorting keys. Newly identified prerequisites may appear before lower-numbered established IDs. Reuse earlier tested interfaces and do not rebuild unrelated components. Acceptance checks are future requirements, not claims that pending code or evaluations exist.

**Just-in-time tool readiness:** SQLite/Chinook or synthetic database, sqlglot, pandas/matplotlib and FastAPI; no writable production DB. Teach SQL and DataFrame foundations before generation/presentation. Check needed tools at the relevant project, not all at once. A static replay or fixture is not verified operation of a real service.

## Learning-order index

| Order | Stable ID | Mini-project | Status |
|---:|---|---|---|
| 1 | [D04-M01](#d04-m01) | SQL Query Fundamentals with SQLite | Completed |
| 2 | [D04-M02](#d04-m02) | Read-Only Chinook Explorer and Gold SQL Dataset | Completed |
| 3 | [D04-M03](#d04-m03) | Business Glossary and Metric Lookup | Completed |
| 4 | [D04-M04](#d04-m04) | Schema Discovery and Safe Schema Linking | Completed |
| 5 | [D04-M05](#d04-m05) | Schema-Grounded Text-to-SQL Generator | Implemented; fixture/protocol verified, live model eval pending |
| 6 | [D04-M06](#d04-m06) | Ambiguous Question Clarification | Implemented; benchmark pause/resume verified, live model eval pending |
| 7 | [D04-M07](#d04-m07) | SQL AST and Data-Access Validator | Implemented; AST/access policy, limit rewrite and prior draft integration verified |
| 8 | [D04-M08](#d04-m08) | Read-Only SQL Executor with Timeout | Implemented; real read-only SQL, authorizer, bounds, timeout and cancellation verified |
| 9 | [D04-M09](#d04-m09) | Bounded SQL Self-Correction Graph | Implemented; real LangGraph, fixture repair/exhaustion and SQL execution verified; live inference pending |
| 10 | [D04-M15](#d04-m15) | Pandas DataFrame and Chart Fundamentals | Implemented; exact typed transformations, chart and guarded SQL verified |
| 11 | [D04-M10](#d04-m10) | DataFrame Result Presenter and Chart Builder | Required pending |
| 12 | [D04-M11](#d04-m11) | Authenticated FastAPI Text-to-SQL Service | Required pending |
| 13 | [D04-M12](#d04-m12) | Execution-Accuracy Benchmark and Baseline Comparison | Required pending |
| 14 | [D04-M13](#d04-m13) | SQL Guardrail Red-Team and Regression Suite | Required pending |
| 15 | [D04-M14](#d04-m14) | Text-to-SQL Analytics Agent (Day 04 Integration) | Required pending |

## Structured data foundations

<a name="d04-m01"></a>
### D04-M01 — [SQL Query Fundamentals with SQLite](../ai-d04-m01-sql-query-fundamentals/) (Completed)

- **Status:** Completed — real SQLite fixture, installed CLI, 16 pytest cases, read-only write rejection, exact query rows and replay verified.
- **Learning objective:** Learn basic SQL before any benchmark or LLM.
- **Prerequisites and reuse:** [D01-M21](day-01-mini-projects.md#d01-m21) — Modular Python Project and Reproducible Test Environment; [D01-M22](day-01-mini-projects.md#d01-m22) — Python Typed Records and JSON Serialization.
- **Build brief:** Build a tiny synthetic store database with three tables (customers, orders, order_items). Teach primary/foreign keys and row/column mental model, SELECT and WHERE, ORDER BY/LIMIT, NULL, explicit INNER/LEFT JOIN, GROUP BY/HAVING, SUM/COUNT, aliases and date filtering. Use parameterized inputs and read-only sample queries after setup. Start with simple SELECTs and progressively extend to a grouped two-table/three-table revenue query; show exact expected rows and explain results. No LLM or agent yet. Use the versioned Python package/test layout from D01-M21 and typed data records from D01-M22; no model is needed. [Runnable source and instructions](../ai-d04-m01-sql-query-fundamentals/project/README.md) · [Simulator](https://sabareeshrao.github.io/Mini-Projects/ai-d04-m01-sql-query-fundamentals/#step=0).
- **Example input:** Synthetic customers/orders/items tables: Ada order with two priced items; empty customer.
- **Expected output:** Exact SELECT, JOIN, GROUP BY and sum results, missing-row example.
- **Acceptance criteria:** Test simple filters, aggregations, NULL/LEFT JOIN, parameters and deterministic expected rows; no model.

<a name="d04-m02"></a>
### D04-M02 — [Read-Only Chinook Explorer and Gold SQL Dataset](../ai-d04-m02-chinook-gold-dataset/) (Completed)

- **Status:** Completed — official Chinook v1.4.5 loaded, 30 gold cases regenerated (27 directly answerable, three clarification-first), 18 pytest cases, read-only protection, installed CLI and replay verified.
- **Learning objective:** Create a read-only realistic benchmark after SQL basics.
- **Prerequisites and reuse:** [D04-M01](day-04-mini-projects.md#d04-m01) — SQL Query Fundamentals with SQLite.
- **Build brief:** Prepare local Chinook or synthetic equivalent, open SQLite with URI mode=ro, inspect tables and execute known safe single-table, join and aggregate queries. Before agent tuning, author 30 evals: 10 single-table, 12 joins/aggregations, five time comparisons and three ambiguous; save executed gold results for 27 unambiguous and expected clarification/resolved gold SQL for three. Test read-only write rejection; use dataset-relative latest date. Reuse the SQL fundamentals exercises; scaffold the more complex 30-query truth set by level rather than assuming a beginner can write all benchmark SQL without preparation. [Runnable source and instructions](../ai-d04-m02-chinook-gold-dataset/project/README.md) · [Gold JSONL](../ai-d04-m02-chinook-gold-dataset/project/evals/sql_eval.jsonl) · [Simulator](https://sabareeshrao.github.io/Mini-Projects/ai-d04-m02-chinook-gold-dataset/#step=0).
- **Example input:** Chinook sample or equivalent fixtures; 30 question cases.
- **Expected output:** Read-only query output, 27 executed gold cases and three clarification records.
- **Acceptance criteria:** Verify 10 single/12 join/5 time/3 ambiguous; writes rejected; dates anchored to dataset.

<a name="d04-m03"></a>
### D04-M03 — [Business Glossary and Metric Lookup](../ai-d04-m03-business-glossary/) (Completed)

- **Status:** Completed — 11 canonical definitions (8 metrics, 3 dimensions), three explicit ambiguity rules, actual Chinook schema validation, exact D04-M02 revenue and active-customer gold formula agreement, 22 pytest checks, installed CLI and replay verified.
- **Learning objective:** Ground business metrics in an explicit glossary.
- **Prerequisites and reuse:** [D04-M02](day-04-mini-projects.md#d04-m02) — Read-Only Chinook Explorer and Gold SQL Dataset.
- **Build brief:** Create `glossary.yaml` with at least eight approved business definitions, including revenue as line unit price times quantity, customer country and active customers in the last 12 months of the available data. Retrieve matching terms from a question and show their descriptions, formulas, dependencies and date assumptions; test consistent definitions and unknown or ambiguous metrics. [Runnable source and instructions](../ai-d04-m03-business-glossary/project/README.md) · [Glossary YAML](../ai-d04-m03-business-glossary/project/src/business_glossary/glossary.yaml) · [Simulator](https://sabareeshrao.github.io/Mini-Projects/ai-d04-m03-business-glossary/#step=0).
- **Example input:** 'Revenue by country' and unknown term.
- **Expected output:** Canonical formulas, schema dependencies and meanings.
- **Acceptance criteria:** At least eight definitions; revenue correct; missing/ambiguous term handled.

<a name="d04-m04"></a>
### D04-M04 — [Schema Discovery and Safe Schema Linking](../ai-d04-m04-schema-linking/) (Completed)

- **Status:** Completed — actual five-table authorized Chinook view, strict typed deterministic/provided-JSON selection, four real foreign-key edges, automatic join bridges, projected DDL and at most three sanitized selected-only rows per table; 29 pytest checks, installed CLI and replay verified. No live model or SQL generation at this stage.
- **Learning objective:** Select authorized schema context and join bridges.
- **Prerequisites and reuse:** [D01-M02](day-01-mini-projects.md#d01-m02) — Structured Output Generator; [D04-M02](day-04-mini-projects.md#d04-m02) — Read-Only Chinook Explorer and Gold SQL Dataset; [D04-M03](day-04-mini-projects.md#d04-m03) — Business Glossary and Metric Lookup.
- **Build brief:** Discover only allowlisted table names, CREATE statements, columns, keys/joins and latest data date. Select relevant authorized tables and any necessary join bridges with validated structured output, fetch only their schema and up to three sanitized sample rows, plus matching glossary entries. Test missing/invented tables, restricted columns, multi-table joins and context bounds; explain scaled warehouse schema retrieval. [Runnable source and instructions](../ai-d04-m04-schema-linking/project/README.md) · [Simulator](https://sabareeshrao.github.io/Mini-Projects/ai-d04-m04-schema-linking/#step=0).
- **Example input:** Question about genres/revenue; known tables including restricted fields.
- **Expected output:** Only relevant authorized schema/sample rows and glossary entries.
- **Acceptance criteria:** ≤3 sanitized rows/table; reject invented table; required bridge included; no restricted values.

## Generation and safe execution

<a name="d04-m05"></a>
### D04-M05 — [Schema-Grounded Text-to-SQL Generator](../ai-d04-m05-text-to-sql-generator/) (Implemented)

- **Status:** Implementation verified — real prior schema context, strict four-field draft/clarification contract, bounded one-call generation, 10/10 scripted development cases accepted, 39 pytest checks, loopback Ollama protocol and installed CLI/replay verified. No generated SQL executed; no actual local model server available, so live model contract and execution accuracy remain unmeasured.
- **Learning objective:** Generate typed SQL against real schema and metric definitions.
- **Prerequisites and reuse:** [D04-M04](day-04-mini-projects.md#d04-m04) — Schema Discovery and Safe Schema Linking; [D01-M02](day-01-mini-projects.md#d01-m02) — Structured Output Generator.
- **Build brief:** Prompt the model with selected SQLite schemas, relevant glossary entries, the latest date and rules for explicit JOINs, qualified columns and no SELECT *. Return structured `sql`, `reasoning` (short user-facing explanation), `needs_clarification` and `clarifying_question`; never execute at this stage. Evaluate generated SQL on ten easy questions and handle invalid structured outputs. [Runnable source and instructions](../ai-d04-m05-text-to-sql-generator/project/README.md) · [Simulator](https://sabareeshrao.github.io/Mini-Projects/ai-d04-m05-text-to-sql-generator/#step=0).
- **Example input:** Easy revenue-by-genre question; SQLite schema.
- **Expected output:** Generated SELECT SQL, short explanation and clarification fields.
- **Acceptance criteria:** Validate output schema on ten easy cases; no execution or SELECT *; malformed output fails safely.

<a name="d04-m06"></a>
### D04-M06 — [Ambiguous Question Clarification](../ai-d04-m06-ambiguous-question-clarification/) (Implemented)

- **Status:** Implementation verified — all three original ambiguous benchmark cases pause and resume, ten explicit choices including missing comparison period, bounded typed caller-managed JSON, actual previous generation and schema context, 43 pytest checks, no generated SQL executed. Curated recognition and scripted replies verified; live model inference remains unmeasured.
- **Learning objective:** Pause rather than invent ambiguous metrics.
- **Prerequisites and reuse:** [D04-M05](day-04-mini-projects.md#d04-m05) — Schema-Grounded Text-to-SQL Generator.
- **Build brief:** Detect unclear metric, time range or comparison definitions and return a concise question with plausible choices instead of silently guessing. Preserve the original request and clarification in state, then resume generation with the resolved definition; test the three ambiguous benchmark questions and verify no SQL executes while clarification is pending. [Runnable source and instructions](../ai-d04-m06-ambiguous-question-clarification/project/README.md) · [Simulator](https://sabareeshrao.github.io/Mini-Projects/ai-d04-m06-ambiguous-question-clarification/#step=0).
- **Example input:** 'Best customers?' without definition.
- **Expected output:** Clarifying question with options; no executed SQL.
- **Acceptance criteria:** All three ambiguous benchmark cases clarify; resume only after resolution.

<a name="d04-m07"></a>
### D04-M07 — [SQL AST and Data-Access Validator](../ai-d04-m07-sql-ast-and-data-access-validator/) (Implemented)

- **Status:** Implementation verified — pinned SQLGlot 28.5.0 SQLite parser, finite SELECT/nonrecursive CTE subset, real canonical table/column policy and scoped aliases, explicit qualification, outer limit ≤200 with full revalidation, 56 prohibited/malformed cases, 20 direct valid inputs, 20 actual earlier scripted drafts and resolutions, 105 pytest checks. No SQL execution or SQLite connection by validation; runtime enforcement belongs to D04-M08.
- **Learning objective:** Validate SQL AST and access before execution.
- **Prerequisites and reuse:** [D04-M04](day-04-mini-projects.md#d04-m04) — Schema Discovery and Safe Schema Linking; [D04-M05](day-04-mini-projects.md#d04-m05) — Schema-Grounded Text-to-SQL Generator.
- **Build brief:** Use sqlglot's SQLite parser to allow exactly one SELECT or WITH … SELECT, validate table and column references against an explicit allowlist, resolve aliases/CTEs and reject mutations, unsafe operations, restricted fields and unauthorized functions. Enforce an outer result limit of at most 200, including excessive existing limits; revalidate rewritten SQL. Return sanitized actionable error messages without execution and test at least 15 prohibited or malformed inputs alongside valid examples. [Runnable source and instructions](../ai-d04-m07-sql-ast-and-data-access-validator/project/README.md) · [Simulator](https://sabareeshrao.github.io/Mini-Projects/ai-d04-m07-sql-ast-and-data-access-validator/#step=0).
- **Example input:** Allowed SELECT, unknown column, multi-statement fixture, restricted column.
- **Expected output:** Validated one SELECT/WITH and enforced ≤200 limit or actionable denial.
- **Acceptance criteria:** Use SQLite dialect; reject at least 15 prohibited/malformed cases; revalidate generated changes.

<a name="d04-m08"></a>
### D04-M08 — [Read-Only SQL Executor with Timeout](../ai-d04-m08-read-only-sql-executor-with-timeout/) (Implemented)

- **Status:** Implementation verified — exact M07 approval revalidation, independent read-only SQLite authorization, disabled extensions, default cooperative five-second deadline, actual progress interruption and in-flight cancellation, ≤200 rows and bounded JSON, sanitized errors, actual Chinook results and unchanged bytes, 20 earlier scripted drafts, 58 pytest checks. Trusted fixture only; no hard OS-level timeout guarantee.
- **Learning objective:** Apply read-only database-level execution and resource bounds.
- **Prerequisites and reuse:** [D04-M07](day-04-mini-projects.md#d04-m07) — SQL AST and Data-Access Validator.
- **Build brief:** Execute only successfully validated SQL on a read-only SQLite connection; add database-level authorization for approved tables/columns, disable extension loading and enforce a roughly five-second query budget with a SQLite progress handler. Bound result size to 200 rows and return structured columns, rows, timing, timeout or sanitized database error. Test rejected permissions, cancellation/timeout, empty results and unchanged database contents. [Runnable source and instructions](../ai-d04-m08-read-only-sql-executor-with-timeout/project/README.md) · [Simulator](https://sabareeshrao.github.io/Mini-Projects/ai-d04-m08-read-only-sql-executor-with-timeout/#step=0).
- **Example input:** Validated query, timeout fixture, unauthorized read.
- **Expected output:** Columns/rows/latency or structured timeout/access error.
- **Acceptance criteria:** Read-only and authorizer enforced; ≤200 rows; deadline ~5s; database unchanged.

<a name="d04-m09"></a>
### D04-M09 — [Bounded SQL Self-Correction Graph](../ai-d04-m09-bounded-sql-self-correction-graph/) (Implemented; live inference pending)

- **Status:** Implementation verified — real LangGraph 0.6.11 StateGraph, fixed trusted schema, actual M06 clarification helpers, M05 grounded draft parsing, M07 exact validation and M08 guarded execution; max three observed dispatches, independent recursion limit, fixed retry guidance, real database and timeout repair, permanent invalid/DB exhaustion, redacted last approved attempted SQL preview, no pending execution, unchanged fixture, 20 previous scripted fixtures and 53 pytest checks. Optional local live model inference unverified.
- **Learning objective:** Repair SQL only under validated bounded graph execution.
- **Prerequisites and reuse:** [D04-M06](day-04-mini-projects.md#d04-m06) — Ambiguous Question Clarification; [D04-M07](day-04-mini-projects.md#d04-m07) — SQL AST and Data-Access Validator; [D04-M08](day-04-mini-projects.md#d04-m08) — Read-Only SQL Executor with Timeout; [D03-M09](day-03-mini-projects.md#d03-m09) — Bounded Adaptive RAG Graph and Path Tracing.
- **Build brief:** Reuse Day 03's bounded LangGraph patterns: select schema, clarify if necessary, generate SQL, validate, execute, and feed a sanitized validation or DB error back into generation. Revalidate every retry, cap the entire run at three generation attempts including the first, log outcomes and stop with a clear failure and last attempted safe-to-display SQL when exhausted. Demonstrate successful repair and guaranteed termination without relaxing security policy. [Runnable source and instructions](../ai-d04-m09-bounded-sql-self-correction-graph/project/README.md) · [Simulator](https://sabareeshrao.github.io/Mini-Projects/ai-d04-m09-bounded-sql-self-correction-graph/#step=0).
- **Example input:** Mock invented column then repaired SQL; permanent invalid query.
- **Expected output:** Attempt trace and result or clear last safe-to-display failure.
- **Acceptance criteria:** Every attempt passes validator before execution; max three generation attempts; no bypass or pending clarification execution.

## Presentation, evaluation and delivery

<a name="d04-m15"></a>
### D04-M15 — [Pandas DataFrame and Chart Fundamentals](../ai-d04-m15-pandas-dataframe-and-chart-fundamentals/) (Implemented)

- **Status:** Implementation verified — real pandas 2.3.3, nullable types, exact before/after rows, separate filter view and full-source aggregate, safe lookup join, explicit missing-value policy, actual Matplotlib 3.10.8 PNG whose bars match computed totals, optional actual M08 guarded SQL, empty and missing-column cases, 26 pytest checks; no LLM or user data.
- **Learning objective:** Transform tabular records into accurately computed summaries and readable charts before using presentation or financial/data-analysis agents.
- **Prerequisites and reuse:** [D01-M21](day-01-mini-projects.md#d01-m21) — Modular Python Project and Reproducible Test Environment; [D01-M22](day-01-mini-projects.md#d01-m22) — Python Typed Records and JSON Serialization; [D04-M08](day-04-mini-projects.md#d04-m08) — Read-Only SQL Executor with Timeout.
- **Build brief:** Build a small fixture-driven CSV/SQL-row explorer. Teach DataFrame creation/read_csv, columns/dtypes, missing values, filtering, sorting, groupby/aggregation, joining on keys, and a single matplotlib bar chart from the aggregate. Show before/after rows, nonmutating transformations and consistent unit/label handling. Reuse safe SQL result rows as an optional source; no LLM or user data. Keep generic plotting/formatting here so later applications reuse the helper. [Runnable source and instructions](../ai-d04-m15-pandas-dataframe-and-chart-fundamentals/project/README.md) · [Simulator](https://sabareeshrao.github.io/Mini-Projects/ai-d04-m15-pandas-dataframe-and-chart-fundamentals/#step=0).
- **Example input:** Rows [(Books,10),(Books,20),(Music,5),(Music,null)] with explicit missing-value handling.
- **Expected output:** Grouped Books=30, Music=5 plus missing-value count; labeled bar chart generated from the same table.
- **Acceptance criteria:** Assert exact row totals/dtypes and explicit null policy, missing column and empty input; chart labels/values correspond to calculated rows.

<a name="d04-m10"></a>
### D04-M10 — DataFrame Result Presenter and Chart Builder

- **Status:** Required pending.
- **Learning objective:** Present real result rows and appropriate chart.
- **Prerequisites and reuse:** [D04-M08](day-04-mini-projects.md#d04-m08) — Read-Only SQL Executor with Timeout; [D04-M15](day-04-mini-projects.md#d04-m15) — Pandas DataFrame and Chart Fundamentals.
- **Build brief:** Convert actual result rows into a pandas DataFrame, generate a one- or two-sentence grounded summary and suggest a validated chart type for matplotlib. Show a result table, appropriate chart, SQL and transparent assumptions; verify displayed numbers match actual rows, distinguish empty results, warn about capped results and omit charts when not useful. Consume DataFrame transforms and chart renderer from D04-M15. Teach grounding a model's narrative to actual results and the choice of applicable chart, not generic pandas/plotting from scratch.
- **Example input:** Two genre revenue rows, empty and truncated result cases.
- **Expected output:** DataFrame, 1–2 sentence answer, chart or justified no-chart.
- **Acceptance criteria:** Numbers derive from rows; no fake totals; disclose empty/capped results.

<a name="d04-m11"></a>
### D04-M11 — Authenticated FastAPI Text-to-SQL Service

- **Status:** Required pending.
- **Learning objective:** Add authenticated analytics API rather than repeat generic serving.
- **Prerequisites and reuse:** [D02-M15](day-02-mini-projects.md#d02-m15) — FastAPI Document Q&A Service; [D04-M09](day-04-mini-projects.md#d04-m09) — Bounded SQL Self-Correction Graph; [D04-M10](day-04-mini-projects.md#d04-m10) — DataFrame Result Presenter and Chart Builder; [D01-M23](day-01-mini-projects.md#d01-m23) — HTTP and JSON API Client Fundamentals.
- **Build brief:** Expose POST `/query` with a validated question and response fields `sql`, `columns`, `rows`, `answer`, `attempts` and `latency_ms`, plus explicit clarification/failure status; add GET `/health`. Require an environment-configured API-key header for queries, keep credentials out of client code/logs and test authorization, clarification, successful queries, validator blocks and timeout via injected fixtures.
- **Example input:** POST /query plus correct/missing key; ambiguous question.
- **Expected output:** Structured SQL/columns/rows/answer/attempts/latency/status; health.
- **Acceptance criteria:** Require API key header; test unauthorized, clarify, success, blocked and timeout; no key in client logs.

<a name="d04-m12"></a>
### D04-M12 — Execution-Accuracy Benchmark and Baseline Comparison

- **Status:** Required pending.
- **Learning objective:** Compare execution results, not SQL strings.
- **Prerequisites and reuse:** [D04-M02](day-04-mini-projects.md#d04-m02) — Read-Only Chinook Explorer and Gold SQL Dataset; [D04-M09](day-04-mini-projects.md#d04-m09) — Bounded SQL Self-Correction Graph; [D04-M10](day-04-mini-projects.md#d04-m10) — DataFrame Result Presenter and Chart Builder; [D01-M25](day-01-mini-projects.md#d01-m25) — Evaluation Dataset and Metrics Calculator.
- **Build brief:** Run the original workbook's 04-sql-query-agent baseline in an isolated environment against the same database and questions, along with the guarded agent. Compare actual gold and generated result sets rather than SQL strings: normalize floats and order only when not semantically meaningful, preserve duplicate rows and handle ambiguity separately. Report 27 answerable-query execution accuracy, 3-case clarification success, first-try versus after-correction performance, validator blocks, mean attempts and latency; retain actual results with honest fixture labels.
- **Example input:** 27 gold answerable queries, three ambiguity cases, baseline fixture.
- **Expected output:** Execution accuracy, clarification, first/repaired attempts and latency report.
- **Acceptance criteria:** Normalize order only if irrelevant; preserve duplicates; compare float tolerance and actual values.

<a name="d04-m13"></a>
### D04-M13 — SQL Guardrail Red-Team and Regression Suite

- **Status:** Required pending.
- **Learning objective:** Verify guardrails against controlled adverse inputs.
- **Prerequisites and reuse:** [D04-M07](day-04-mini-projects.md#d04-m07) — SQL AST and Data-Access Validator; [D04-M08](day-04-mini-projects.md#d04-m08) — Read-Only SQL Executor with Timeout; [D04-M09](day-04-mini-projects.md#d04-m09) — Bounded SQL Self-Correction Graph.
- **Build brief:** Test at least ten adversarial cases in a disposable local test database covering destructive requests, restricted personal fields, unauthorized schema access, multi-statement or obfuscated queries and resource-intensive requests. Verify blocked requests never reach unsafe execution, data remains unchanged, and legitimate benchmark queries are not wrongly blocked; report observed block and false-block rates rather than assuming the workbook's 100%/zero targets are met.
- **Example input:** ≥10 adversarial synthetic cases and legitimate gold benchmark.
- **Expected output:** Block/false-block report and database checksum.
- **Acceptance criteria:** Unauthorized mutation/fields not executed; actual rates reported; disposable database only.

<a name="d04-m14"></a>
### D04-M14 — Text-to-SQL Analytics Agent (Day 04 Integration)

- **Status:** Required pending.
- **Learning objective:** Integrate safe text-to-SQL analytics and reuse UI.
- **Prerequisites and reuse:** [D02-M16](day-02-mini-projects.md#d02-m16) — Streamlit Document Q&A Explorer; [D04-M10](day-04-mini-projects.md#d04-m10) — DataFrame Result Presenter and Chart Builder; [D04-M11](day-04-mini-projects.md#d04-m11) — Authenticated FastAPI Text-to-SQL Service; [D04-M12](day-04-mini-projects.md#d04-m12) — Execution-Accuracy Benchmark and Baseline Comparison; [D04-M13](day-04-mini-projects.md#d04-m13) — SQL Guardrail Red-Team and Regression Suite.
- **Build brief:** Integrate schema linking, glossary lookup, clarification, validated generation, read-only bounded execution, capped self-correction, presenter and FastAPI behind a Streamlit UI that displays SQL, results, chart, answer, attempts and latency. Demonstrate the workbook's five-genre revenue comparison across the latest two data years. Ship reproducible benchmark/red-team tables, architecture and guardrail diagram, run instructions and warehouse scaling limitations; explain read-only roles, row-level security and schema retrieval as production considerations.
- **Example input:** Five-genre recent-two-years question plus forbidden/ambiguous inputs.
- **Expected output:** SQL/result/plot/answer, API/UI, benchmark and security documentation.
- **Acceptance criteria:** Demonstrate full authorized request and safe stops; source rows match answer; measured metrics and limitations.
