# Day 07 — Plan-and-Execute Equity Research Analyst: mini-project build briefs

Source: [original Day 07 workbook instructions](day-07-plan-and-execute.md). Read the [shared implementation contract](IMPLEMENTATION_CONTRACT.md), [AGENTS.md](../AGENTS.md) and [PROJECT_CREATION_GUIDE.md](../PROJECT_CREATION_GUIDE.md) before any future implementation.

**Scope:** 14 mini-project specifications; 0 completed, 14 required pending. Documentation only. No minimum or maximum count. Build only a separately requested project. Follow the learning-order index and direct dependencies; IDs are stable identifiers, not sorting keys. Newly identified prerequisites may appear before lower-numbered established IDs. Reuse earlier tested interfaces and do not rebuild unrelated components. Acceptance checks are future requirements, not claims that pending code or evaluations exist.

**Just-in-time tool readiness:** Fixture historical data, local numeric/table/chart helpers, optional yfinance/Tavily; actual data timestamps and units required, no trading or investment actions. Check needed tools at the relevant project, not all at once. A static replay or fixture is not verified operation of a real service.

## Learning-order index

| Order | Stable ID | Mini-project | Status |
|---:|---|---|---|
| 1 | [D07-M01](#d07-m01) | Research Tool Provenance and Reproducible Cache | Required pending |
| 2 | [D07-M02](#d07-m02) | Historical Financial Statements Tool | Required pending |
| 3 | [D07-M03](#d07-m03) | Price History and Benchmark Tool | Required pending |
| 4 | [D07-M04](#d07-m04) | Peer Metrics Comparison Tool | Required pending |
| 5 | [D07-M05](#d07-m05) | Dated News and Catalyst Evidence Tool | Required pending |
| 6 | [D07-M06](#d07-m06) | Safe Financial Calculation Tool | Required pending |
| 7 | [D07-M07](#d07-m07) | Structured Equity Research Planner | Required pending |
| 8 | [D07-M08](#d07-m08) | Step-Scoped ReAct Executor | Required pending |
| 9 | [D07-M09](#d07-m09) | Adaptive Replanner | Required pending |
| 10 | [D07-M10](#d07-m10) | Plan-and-Execute LangGraph Orchestration | Required pending |
| 11 | [D07-M11](#d07-m11) | Provenance-Backed Report and Chart Renderer | Required pending |
| 12 | [D07-M12](#d07-m12) | Numeric Report Verification and Repair Gate | Required pending |
| 13 | [D07-M13](#d07-m13) | Plain ReAct Baseline and Architecture Benchmark | Required pending |
| 14 | [D07-M14](#d07-m14) | Plan-and-Execute Equity Research Analyst (Day 07 Integration) | Required pending |

## Source-backed data and calculations

<a name="d07-m01"></a>
### D07-M01 — Research Tool Provenance and Reproducible Cache

- **Status:** Required pending.
- **Learning objective:** Define common source-backed tool results and caching.
- **Prerequisites and reuse:** [D01-M03](day-01-mini-projects.md#d01-m03) — Web Search Tool; [D01-M17](day-01-mini-projects.md#d01-m17) — Research Run Metrics and Cost Tracking; [D01-M23](day-01-mini-projects.md#d01-m23) — HTTP and JSON API Client Fundamentals.
- **Build brief:** Define a reusable typed tool result containing data, call ID, tool name, normalized arguments, retrieval timestamp, source and as-of period. Wrap public data queries in a disk cache keyed by function, arguments and date, with explicit refresh and cached/fresh status; use dated synthetic fixtures for repeatable tests, handle missing fields and never invent figures.
- **Example input:** Fixture ticker/date/function call repeated.
- **Expected output:** Result with call ID, source, timestamps, cache state.
- **Acceptance criteria:** Cache key includes normalized args/date; refresh and missing values explicit.

<a name="d07-m02"></a>
### D07-M02 — Historical Financial Statements Tool

- **Status:** Required pending.
- **Learning objective:** Collect historical financials and company-profile evidence.
- **Prerequisites and reuse:** [D07-M01](day-07-mini-projects.md#d07-m01) — Research Tool Provenance and Reproducible Cache.
- **Build brief:** Implement `get_financials(ticker)` through a yfinance adapter returning up to five fiscal years of revenue, gross profit and operating income where available with currency, units and fiscal-year end. Preserve source provenance, avoid treating missing history as zero, and test normal and incomplete responses for two ticker fixtures; no real-time trading or forecasting. Add a source-backed get_company_profile(ticker) companion response from official company/filing evidence or explicit synthetic profile fixture, including name, business segments/products and source date/URL. Preserve it through plan state; if unavailable mark business summary unknown rather than inferring from numbers.
- **Example input:** Fictional ticker ACME with five fiscal years and company profile passage.
- **Expected output:** Revenue/margins inputs plus source-backed company product/segment summary.
- **Acceptance criteria:** Preserve currency/period and call IDs; missing field/profile marked unknown; two ticker fixtures.

<a name="d07-m03"></a>
### D07-M03 — Price History and Benchmark Tool

- **Status:** Required pending.
- **Learning objective:** Align historical prices against a benchmark.
- **Prerequisites and reuse:** [D07-M01](day-07-mini-projects.md#d07-m01) — Research Tool Provenance and Reproducible Cache.
- **Build brief:** Implement `get_price_history(ticker, period)` returning timestamped historical observations and source call IDs. Align the company's series with an explicitly named benchmark on common dates and document adjusted-price and normalization choices; test missing sessions and empty histories using fixtures.
- **Example input:** Dated fixture prices with one missing benchmark date.
- **Expected output:** Common-date normalized price and benchmark series.
- **Acceptance criteria:** Correct date intersection; explain adjusted price method; no forecast or guessed fill.

<a name="d07-m04"></a>
### D07-M04 — Peer Metrics Comparison Tool

- **Status:** Required pending.
- **Learning objective:** Compare consistently dated valuation and margin metrics.
- **Prerequisites and reuse:** [D07-M01](day-07-mini-projects.md#d07-m01) — Research Tool Provenance and Reproducible Cache; [D07-M02](day-07-mini-projects.md#d07-m02) — Historical Financial Statements Tool.
- **Build brief:** Implement `get_peers_metrics(tickers)` for three explicitly selected comparable companies and available historical P/E, EV/EBITDA and margins, with timestamps, currency/period context and missing/undefined markers. Test multiple ticker sets, avoid mixing incompatible periods or inventing unavailable multiples, and explain that comparisons are descriptive, not recommendations.
- **Example input:** Three peer fixtures including unavailable multiple.
- **Expected output:** Comparable peer rows with units/period and unavailable marker.
- **Acceptance criteria:** Preserve source IDs; no incompatible periods/undefined denominator masquerading as number.

<a name="d07-m05"></a>
### D07-M05 — Dated News and Catalyst Evidence Tool

- **Status:** Required pending.
- **Learning objective:** Retrieve dated news evidence without speculative claims.
- **Prerequisites and reuse:** [D01-M03](day-01-mini-projects.md#d01-m03) — Web Search Tool; [D07-M01](day-07-mini-projects.md#d07-m01) — Research Tool Provenance and Reproducible Cache.
- **Build brief:** Reuse Day 01's search adapter for `search_news(query, days=30)` with a clearly dated 30-day window, normalized URLs, publication dates and snippets. Distinguish confirmed historical news from speculation, deduplicate sources and preserve exact provenance; use synthetic fixtures offline and optional real search, with no unsupported forward estimates.
- **Example input:** 30-day window and duplicate news fixture.
- **Expected output:** Dated deduplicated evidence snippets with source IDs.
- **Acceptance criteria:** Out-of-window filtered; missing/conflicting news flagged; no fabrication.

<a name="d07-m06"></a>
### D07-M06 — Safe Financial Calculation Tool

- **Status:** Required pending.
- **Learning objective:** Calculate financial ratios deterministically with provenance.
- **Prerequisites and reuse:** [D07-M02](day-07-mini-projects.md#d07-m02) — Historical Financial Statements Tool; [D07-M03](day-07-mini-projects.md#d07-m03) — Price History and Benchmark Tool; [D07-M04](day-07-mini-projects.md#d07-m04) — Peer Metrics Comparison Tool.
- **Build brief:** Implement a deterministic `python_calc` substitute that supports only allowlisted arithmetic operations on named input data, not arbitrary Python execution. Compute revenue CAGR over the actual number of fiscal-year intervals, margins, changes and normalized price returns; retain input call IDs, formula, rounding and units in derived provenance. Test zero denominators, missing years and mismatched periods.
- **Example input:** Revenue 100→121 over two intervals; denominator zero.
- **Expected output:** CAGR 10%, labeled inputs/formula or undefined error.
- **Acceptance criteria:** Test exact/tolerance maths and period mismatch; no arbitrary code execution.

## Planning and execution

<a name="d07-m07"></a>
### D07-M07 — Structured Equity Research Planner

- **Status:** Required pending.
- **Learning objective:** Plan a complete report with dependency-aware tool steps.
- **Prerequisites and reuse:** [D07-M02](day-07-mini-projects.md#d07-m02) — Historical Financial Statements Tool; [D07-M03](day-07-mini-projects.md#d07-m03) — Price History and Benchmark Tool; [D07-M04](day-07-mini-projects.md#d07-m04) — Peer Metrics Comparison Tool; [D07-M05](day-07-mini-projects.md#d07-m05) — Dated News and Catalyst Evidence Tool; [D07-M06](day-07-mini-projects.md#d07-m06) — Safe Financial Calculation Tool; [D01-M26](day-01-mini-projects.md#d01-m26) — Model Messages, Prompt Templates and Response Controls.
- **Build brief:** Define `Plan(steps: list[Step])` with step ID, goal, approved tool hint and expected output. For a ticker, construct 6–10 ordered steps covering the report requirements and dependencies; validate unique IDs, allowed tools and missing sections. Test three fictional ticker cases; document Plan-and-Execute versus ReWOO placeholder plans and LLMCompiler DAG parallelism without implementing those alternatives. Include company profile research as an explicit planned step so the final business summary has facts backed by a source.
- **Example input:** Ticker ACME + eight report sections.
- **Expected output:** Validated 6–10 steps with IDs/goal/tool/expected output, including company profile.
- **Acceptance criteria:** Reject duplicate IDs/unknown tools/missing sections; test three fictional ticker plans.

<a name="d07-m08"></a>
### D07-M08 — Step-Scoped ReAct Executor

- **Status:** Required pending.
- **Learning objective:** Execute current step with minimal relevant context and bounded tools.
- **Prerequisites and reuse:** [D01-M05](day-01-mini-projects.md#d01-m05) — Framework-Free ReAct Agent; [D07-M01](day-07-mini-projects.md#d07-m01) — Research Tool Provenance and Reproducible Cache; [D07-M07](day-07-mini-projects.md#d07-m07) — Structured Equity Research Planner.
- **Build brief:** Reuse Day 01 tool-calling/ReAct skills to execute one plan step with LangChain's agent pattern, passing only the current step and relevant prior results. Limit each step to six tool calls, validate arguments, store typed results and provenance under the step ID and explicitly handle missing evidence. Test success, tool errors and budget exhaustion using fixtures.
- **Example input:** Step 'compute margin' plus financial result and irrelevant history.
- **Expected output:** Typed result/provenance or bounded missing-evidence error.
- **Acceptance criteria:** ≤6 tool calls; approved args; only selected context; no invented values.

<a name="d07-m09"></a>
### D07-M09 — Adaptive Replanner

- **Status:** Required pending.
- **Learning objective:** Replan based on measured gap or completed work.
- **Prerequisites and reuse:** [D07-M07](day-07-mini-projects.md#d07-m07) — Structured Equity Research Planner; [D07-M08](day-07-mini-projects.md#d07-m08) — Step-Scoped ReAct Executor.
- **Build brief:** After each completed step, return a structured continue/modify/finish action and validated remaining steps. Demonstrate adding a bounded investigation when historical margin changes require context, skipping an unavailable metric and finishing when required evidence is complete; preserve completed steps and reject duplicate/unapproved tasks or more than 12 total steps.
- **Example input:** Margin dropped or required field unavailable.
- **Expected output:** Continue/modify/finish and remaining valid plan.
- **Acceptance criteria:** Never repeat completed ID without reason; ≤12 total steps; explicit incomplete state.

<a name="d07-m10"></a>
### D07-M10 — Plan-and-Execute LangGraph Orchestration

- **Status:** Required pending.
- **Learning objective:** Compose planning execution and replanning in typed graph.
- **Prerequisites and reuse:** [D03-M09](day-03-mini-projects.md#d03-m09) — Bounded Adaptive RAG Graph and Path Tracing; [D07-M08](day-07-mini-projects.md#d07-m08) — Step-Scoped ReAct Executor; [D07-M09](day-07-mini-projects.md#d07-m09) — Adaptive Replanner.
- **Build brief:** Combine Planner, step-scoped Executor and Replanner in typed state with completed/remaining steps, result registry, provenance, tool counts and stop reason. Cap the run at 12 total steps and six tool calls per step, enforce recursion limits and demonstrate normal, modified, incomplete-data and exhausted-budget paths.
- **Example input:** Normal, modified and budget-exhausted scripted plans.
- **Expected output:** Trace, results and source registry with terminal reason.
- **Acceptance criteria:** ≤12 steps and ≤6 calls/step; test all stops; preserve provenance.

## Reporting, evaluation and delivery

<a name="d07-m11"></a>
### D07-M11 — Provenance-Backed Report and Chart Renderer

- **Status:** Required pending.
- **Learning objective:** Render report from source-backed figures and company facts.
- **Prerequisites and reuse:** [D04-M10](day-04-mini-projects.md#d04-m10) — DataFrame Result Presenter and Chart Builder; [D07-M02](day-07-mini-projects.md#d07-m02) — Historical Financial Statements Tool; [D07-M06](day-07-mini-projects.md#d07-m06) — Safe Financial Calculation Tool; [D07-M10](day-07-mini-projects.md#d07-m10) — Plan-and-Execute LangGraph Orchestration; [D04-M15](day-04-mini-projects.md#d04-m15) — Pandas DataFrame and Chart Fundamentals.
- **Build brief:** Render a 2–3 page educational initiation-style note using Jinja2/Markdown, with numeric values inserted from validated state variables rather than generated freehand. Include business summary, historical revenue/margin trends, valuation comparisons with three peers, news/catalysts, risks, charts for revenue/margins, price versus benchmark and peer multiples, and a Data Provenance appendix mapping figures and derived formulas to call IDs, sources, timestamps and periods. Use neutral narrative and mark unavailable figures explicitly. Populate the business summary from get_company_profile evidence, not model memory, and identify the source for nonnumeric facts as well.
- **Example input:** Fixture report state with historical metrics, profile and 3 peers.
- **Expected output:** 2–3 page style note, three charts and provenance appendix.
- **Acceptance criteria:** Numbers inserted from state, cited company facts, missing values explicit; neutral educational wording.

<a name="d07-m12"></a>
### D07-M12 — Numeric Report Verification and Repair Gate

- **Status:** Required pending.
- **Learning objective:** Verify semantic numeric provenance before granting report status.
- **Prerequisites and reuse:** [D07-M11](day-07-mini-projects.md#d07-m11) — Provenance-Backed Report and Chart Renderer.
- **Build brief:** Extract numbers from the rendered report/narrative and verify against the correct labeled state metric, date, scale, units and rounding tolerance; do not accept a number simply because it appears anywhere in state. Check tables/chart inputs and provenance entries too; flag planted incorrect values or unsupported numbers, give one bounded repair attempt and suppress unverifiable figures on failure.
- **Example input:** Report says 12% instead of measured 10%, and unknown year.
- **Expected output:** Mismatch list and one repaired/withheld figure result.
- **Acceptance criteria:** Check label, period, units, rounding and source; one repair cap; reject accidental same-number match.

<a name="d07-m13"></a>
### D07-M13 — Plain ReAct Baseline and Architecture Benchmark

- **Status:** Required pending.
- **Learning objective:** Compare fair architecture quality/efficiency.
- **Prerequisites and reuse:** [D01-M18](day-01-mini-projects.md#d01-m18) — Research Baseline and Evaluation Harness; [D07-M10](day-07-mini-projects.md#d07-m10) — Plan-and-Execute LangGraph Orchestration; [D07-M12](day-07-mini-projects.md#d07-m12) — Numeric Report Verification and Repair Gate; [D01-M25](day-01-mini-projects.md#d01-m25) — Evaluation Dataset and Metrics Calculator.
- **Build brief:** Use an isolated original stock-research baseline on two fixture/authorized tickers and build a plain single-agent ReAct comparator with the same tools, prompt, data snapshots and comparable budgets as Plan-and-Execute. Compare both architectures on five tickers using an eight-section completeness checklist, ten source-checked numbers per report, total/duplicate tool calls, tokens/cost and latency; report actual outcomes, not assumed superiority.
- **Example input:** Five fictional tickers, identical snapshots and single-agent vs plan runs.
- **Expected output:** Coverage, accuracy, tool duplication, cost/latency comparative table.
- **Acceptance criteria:** Eight-section coverage and ten source-checks/report; honest budget/data equivalence; no invented scores.

<a name="d07-m14"></a>
### D07-M14 — Plan-and-Execute Equity Research Analyst (Day 07 Integration)

- **Status:** Required pending.
- **Learning objective:** Deliver historical research with auditable export.
- **Prerequisites and reuse:** [D01-M19](day-01-mini-projects.md#d01-m19) — Streaming Research Dashboard; [D07-M12](day-07-mini-projects.md#d07-m12) — Numeric Report Verification and Repair Gate; [D07-M13](day-07-mini-projects.md#d07-m13) — Plain ReAct Baseline and Architecture Benchmark.
- **Build brief:** Integrate cached provenance tools, deterministic calculations, bounded Planner/Executor/Replanner, numeric verification and chart/report rendering. Streamlit ticker input shows plan/replanning, tool status, dated sources, charts and completeness, exports Markdown and optional PDF. Demonstrate an auditable historical sample and five-ticker benchmark; README documents actual accuracy/cost/latency, missing fields, unofficial API, dated snapshots and no forecasts/buy/sell/trade actions. Optional Agno executor comparison remains stretch.
- **Example input:** ACME ticker scenario with one unavailable peer value.
- **Expected output:** Plan trace, sourced report/charts and Markdown/PDF preview.
- **Acceptance criteria:** Validate figures, citations, caps, missing data and educational disclaimer; benchmark documented.
