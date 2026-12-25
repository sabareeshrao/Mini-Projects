# Day 18 — Agent Observability and Cost Optimization: mini-project build briefs

Source: [original Day 18 workbook instructions](day-18-observability.md). Read the [shared implementation contract](IMPLEMENTATION_CONTRACT.md), [AGENTS.md](../AGENTS.md) and [PROJECT_CREATION_GUIDE.md](../PROJECT_CREATION_GUIDE.md) before any future implementation.

**Scope:** 11 mini-project specifications; 0 completed, 11 required pending. Documentation only. No minimum or maximum count. Build only a separately requested project. Follow the learning-order index and direct dependencies; IDs are stable identifiers, not sorting keys. Newly identified prerequisites may appear before lower-numbered established IDs. Reuse earlier tested interfaces and do not rebuild unrelated components. Acceptance checks are future requirements, not claims that pending code or evaluations exist.

**Just-in-time tool readiness:** Supported tracing callback and OpenTelemetry/OTLP local collector or in-memory exporter, fixture runs/plotting; optional self-hosted dashboard and approved alert delivery. Check needed tools at the relevant project, not all at once. A static replay or fixture is not verified operation of a real service.

## Learning-order index

| Order | Stable ID | Mini-project | Status |
|---:|---|---|---|
| 1 | [D18-M01](#d18-m01) | Trace and Span Contract | Required pending |
| 2 | [D18-M02](#d18-m02) | LangChain and LangGraph Trace Integration | Required pending |
| 3 | [D18-M03](#d18-m03) | Agent Framework OpenTelemetry Integration | Required pending |
| 4 | [D18-M04](#d18-m04) | Baseline Dashboard and Hotspot Ranking | Required pending |
| 5 | [D18-M05](#d18-m05) | Per-Role Model Tiering | Required pending |
| 6 | [D18-M06](#d18-m06) | Safe Retrieval and Prompt Caching | Required pending |
| 7 | [D18-M07](#d18-m07) | Independent Subtask Parallelism | Required pending |
| 8 | [D18-M08](#d18-m08) | Context Trimming and Summary Budgets | Required pending |
| 9 | [D18-M09](#d18-m09) | Trace Alerts and Failure Grouping | Required pending |
| 10 | [D18-M10](#d18-m10) | Before-and-After Quality-Guarded Benchmark | Required pending |
| 11 | [D18-M11](#d18-m11) | Agent Observability and Optimization Suite (Day 18 Integration) | Required pending |

## Trace collection and analysis

<a name="d18-m01"></a>
### D18-M01 — Trace and Span Contract

- **Status:** Required pending.
- **Learning objective:** Define framework-neutral trace/span contract and sensitive-data rules.
- **Prerequisites and reuse:** [D01-M17](day-01-mini-projects.md#d01-m17) — Research Run Metrics and Cost Tracking.
- **Build brief:** Define run/child span hierarchy for agents, model and tool calls including safe session/task/version IDs, timings, tokens, cost and error class. Select Langfuse, LangSmith or another workbook-listed platform based on framework/privacy/cost; use an in-memory exporter in offline tests.
- **Example input:** Supervisor run with child tool/model spans and error fixture.
- **Expected output:** Trace schema with IDs,parent,version, latency, usage and redacted fields.
- **Acceptance criteria:** Parent/child valid and usage labels; no secret/PII export; local exporter works.

<a name="d18-m02"></a>
### D18-M02 — LangChain and LangGraph Trace Integration

- **Status:** Required pending.
- **Learning objective:** Instrument nested LangGraph/LLM/tool calls.
- **Prerequisites and reuse:** [D11-M12](day-11-mini-projects.md#d11-m12) — Competitive Intelligence Supervisor Team (Day 11 Integration); [D18-M01](day-18-mini-projects.md#d18-m01) — Trace and Span Contract; [D01-M17](day-01-mini-projects.md#d01-m17) — Research Run Metrics and Cost Tracking.
- **Build brief:** Attach supported top-level tracing instrumentation to Day 11 and verify propagation across supervisor, subagents and tool calls; add app/prompt/session/user/task tags using pseudonymous user IDs. Redact secrets and private payloads by default; test nested spans and error capture.
- **Example input:** Fixture team run and tool exception.
- **Expected output:** Correlated child spans with safe metadata.
- **Acceptance criteria:** Trace includes nested agents, errors/usage; protect data; offline exporter test.

<a name="d18-m03"></a>
### D18-M03 — Agent Framework OpenTelemetry Integration

- **Status:** Required pending.
- **Learning objective:** Correlate Agent Framework spans through OpenTelemetry.
- **Prerequisites and reuse:** [D13-M10](day-13-mini-projects.md#d13-m10) — Multi-Agent Debate Fact-Checker (Day 13 Integration); [D18-M01](day-18-mini-projects.md#d18-m01) — Trace and Span Contract; [D08-M12](day-08-mini-projects.md#d08-m12) — Microsoft Agent Framework Single-Agent Foundations.
- **Build brief:** Instrument the Day 13 Agent Framework system with OpenTelemetry and a local OTLP exporter or supported collector so both architectures have comparable span types. Test context propagation and unreachable collector without losing agent functionality. Reuse D08-M12's minimal Agent Framework application and D13's debate integration; instrument rather than rebuild either.
- **Example input:** Debate workflow and unreachable collector.
- **Expected output:** OTLP/local trace with parent IDs and safe failure behavior.
- **Acceptance criteria:** Context propagated; unavailable collector doesn't corrupt run; redact data.

<a name="d18-m04"></a>
### D18-M04 — Baseline Dashboard and Hotspot Ranking

- **Status:** Required pending.
- **Learning objective:** Identify actual measured performance hotspots.
- **Prerequisites and reuse:** [D18-M02](day-18-mini-projects.md#d18-m02) — LangChain and LangGraph Trace Integration; [D18-M03](day-18-mini-projects.md#d18-m03) — Agent Framework OpenTelemetry Integration; [D11-M11](day-11-mini-projects.md#d11-m11) — Multi-Agent Architecture Benchmark.
- **Build brief:** Run the same 20 controlled tasks, export traces and produce cost per run, tokens by agent, node p50/p95 latency, retries and tool failure rates. Rank steps by total cost/latency and identify actual measured opportunities instead of assuming bottlenecks.
- **Example input:** 20 controlled tasks and exported trace data.
- **Expected output:** Dashboard cost/run, tokens/agent,p50/p95, error/retry rates and ranked hotspots.
- **Acceptance criteria:** Compute fixture percentiles/cost; actual trace records; version and sample counts.

## Measured optimization techniques

<a name="d18-m05"></a>
### D18-M05 — Per-Role Model Tiering

- **Status:** Required pending.
- **Learning objective:** Test model-role tiering against measured quality.
- **Prerequisites and reuse:** [D18-M04](day-18-mini-projects.md#d18-m04) — Baseline Dashboard and Hotspot Ranking.
- **Build brief:** Make model choice per role configurable and benchmark moving routine classification/extraction/summarization to a cheaper model while retaining a stronger supervisor/writer. Check structured output reliability and quality before accepting changes.
- **Example input:** Strong model vs cheaper role config on same fixtures.
- **Expected output:** Quality/cost delta by role.
- **Acceptance criteria:** Only change model tier; validate structured results; reject undisclosed regression.

<a name="d18-m06"></a>
### D18-M06 — Safe Retrieval and Prompt Caching

- **Status:** Required pending.
- **Learning objective:** Cache retrieval safely across repeats and expiry.
- **Prerequisites and reuse:** [D07-M01](day-07-mini-projects.md#d07-m01) — Research Tool Provenance and Reproducible Cache; [D18-M04](day-18-mini-projects.md#d18-m04) — Baseline Dashboard and Hotspot Ranking.
- **Build brief:** Implement normalized-query search/fetch cache with TTL near one day, source timestamps, tenant separation and stale-data invalidation. Test hit/miss/expiry and keep static prompt instructions stable where the selected provider supports caching; measure actual cache impact.
- **Example input:** Repeated query, TTL expiry and two tenants.
- **Expected output:** Hit/miss/expired records with source timestamps and cost delta.
- **Acceptance criteria:** Tenant isolation; stale invalidation; no identity leaks; supported provider cache only.

<a name="d18-m07"></a>
### D18-M07 — Independent Subtask Parallelism

- **Status:** Required pending.
- **Learning objective:** Compare sequential and bounded parallel independent work.
- **Prerequisites and reuse:** [D11-M07](day-11-mini-projects.md#d11-m07) — Supervisor Coverage and Parallel Delegation; [D18-M04](day-18-mini-projects.md#d18-m04) — Baseline Dashboard and Hotspot Ranking; [D01-M24](day-01-mini-projects.md#d01-m24) — Asynchronous I/O and Bounded Task Concurrency.
- **Build brief:** Use existing Day 11 delegation pattern to compare sequential and bounded independent parallel calls with the same output contracts. Measure wall-clock time, cancellation/failure and backend load; respect rate limits and dependency ordering. Reuse the bounded gather/semaphore/timeout helper from D01-M24 and compare actual serial/parallel dependency-equivalent runs.
- **Example input:** Two independent slow fixture tools and dependent step.
- **Expected output:** Concurrent trace, timing comparison and outcomes.
- **Acceptance criteria:** Preserve dependency order, rate limit and result equivalence; record failure/cancel.

<a name="d18-m08"></a>
### D18-M08 — Context Trimming and Summary Budgets

- **Status:** Required pending.
- **Learning objective:** Trim context while preserving source and coverage contracts.
- **Prerequisites and reuse:** [D11-M08](day-11-mini-projects.md#d11-m08) — Multi-Agent Budget and Context Guard; [D18-M04](day-18-mini-projects.md#d18-m04) — Baseline Dashboard and Hotspot Ranking.
- **Build brief:** Reduce supervisor context by retaining compact structured summaries, citations and required fields instead of raw transcripts. Measure token/latency reduction and verify required source and coverage fields remain available.
- **Example input:** Raw transcript plus compact typed summaries.
- **Expected output:** Reduced token count/context and same required evidence fields.
- **Acceptance criteria:** Validate retained citation/coverage; no silent loss; measure actual usage.

## Ongoing monitoring and integration

<a name="d18-m09"></a>
### D18-M09 — Trace Alerts and Failure Grouping

- **Status:** Required pending.
- **Learning objective:** Detect abnormal cost/latency/errors and classify failures.
- **Prerequisites and reuse:** [D18-M04](day-18-mini-projects.md#d18-m04) — Baseline Dashboard and Hotspot Ranking.
- **Build brief:** Build a local/scheduled alert script querying recent traces for cost threshold, error-rate spikes and p95 regressions; output alerts or optional authorized webhook only. Group failed/retried spans by error type/tool and document the top three actual failure modes.
- **Example input:** Recent trace fixtures breaching thresholds.
- **Expected output:** Redacted alert and top three grouped fault categories.
- **Acceptance criteria:** Known thresholds trigger, benign not; absence of telemetry handled; no unauthorized webhook.

<a name="d18-m10"></a>
### D18-M10 — Before-and-After Quality-Guarded Benchmark

- **Status:** Required pending.
- **Learning objective:** Require quality guard before accepting savings.
- **Prerequisites and reuse:** [D18-M05](day-18-mini-projects.md#d18-m05) — Per-Role Model Tiering; [D18-M06](day-18-mini-projects.md#d18-m06) — Safe Retrieval and Prompt Caching; [D18-M07](day-18-mini-projects.md#d18-m07) — Independent Subtask Parallelism; [D18-M08](day-18-mini-projects.md#d18-m08) — Context Trimming and Summary Budgets; [D17-M07](day-17-mini-projects.md#d17-m07) — Repeated-Run Reliability and Report; [D01-M25](day-01-mini-projects.md#d01-m25) — Evaluation Dataset and Metrics Calculator.
- **Build brief:** Re-run identical 20 tasks after each accepted optimization or an explicitly defined combination. Compare cost/run, latency p50/p95, coverage and source spot-check accuracy using Day 11 metrics or Day 17 judge; roll back or disclose quality regression rather than claiming savings alone.
- **Example input:** Identical 20 tasks pre/post and source checks.
- **Expected output:** Before-after quality/cost/latency report by change.
- **Acceptance criteria:** Same data/eval; detect rollback-worthy loss; measured results only.

<a name="d18-m11"></a>
### D18-M11 — Agent Observability and Optimization Suite (Day 18 Integration)

- **Status:** Required pending.
- **Learning objective:** Integrate observable optimized agents with reproducible reporting.
- **Prerequisites and reuse:** [D18-M09](day-18-mini-projects.md#d18-m09) — Trace Alerts and Failure Grouping; [D18-M10](day-18-mini-projects.md#d18-m10) — Before-and-After Quality-Guarded Benchmark.
- **Build brief:** Deliver instrumented systems, dashboard/export analysis, measured optimization settings, alerts and before/after quality reports. Document trace hierarchy, privacy/retention, hotspots, observed savings or regressions and an observability checklist in README.
- **Example input:** 20 fixture tasks and exceptional run.
- **Expected output:** Trace explorer/dashboard, alerts, before-after report and checklist.
- **Acceptance criteria:** End-to-end nested trace, privacy, actual metrics and no unsupported cost/quality claims.
