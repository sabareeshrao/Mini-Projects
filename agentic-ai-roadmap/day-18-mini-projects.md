# Day 18 — Agent Observability and Cost Optimization: mini-project build briefs

Source: [original Day 18 workbook instructions](day-18-observability.md). Prerequisites: Reuse [Day 11](day-11-mini-projects.md) competitive-intelligence system, [Day 13](day-13-mini-projects.md) Agent Framework and [Day 17](day-17-mini-projects.md) eval patterns.

**Scope:** 11 mini-projects; all are pending. Descriptions only. Build in the listed dependency order. There is no minimum or maximum count: a separate project must teach a distinct, demonstrable learning objective. Consolidate supporting tasks, reuse earlier components rather than reteaching them, and split further only when a genuine new learning prerequisite warrants it.

For future implementation, follow [AGENTS.md](../AGENTS.md) and [PROJECT_CREATION_GUIDE.md](../PROJECT_CREATION_GUIDE.md). Each brief defines a runnable Python learning project or the final integration. Use the existing GradStudio replay format, progressive snapshots, real tests and explicit input/output examples. Prefer deterministic offline fixtures, opt-in live service calls, least-privilege permissions and no secrets or private data in source/logs. Label mock and real results separately, benchmark honestly, and preserve the original workbook's final feature requirements.

## Trace collection and analysis

| Mini-project | Build brief |
|---|---|
| **01 — Trace and Span Contract** | Define run/child span hierarchy for agents, model and tool calls including safe session/task/version IDs, timings, tokens, cost and error class. Select Langfuse, LangSmith or another workbook-listed platform based on framework/privacy/cost; use an in-memory exporter in offline tests. |
| **02 — LangChain and LangGraph Trace Integration** | Attach supported top-level tracing instrumentation to Day 11 and verify propagation across supervisor, subagents and tool calls; add app/prompt/session/user/task tags using pseudonymous user IDs. Redact secrets and private payloads by default; test nested spans and error capture. |
| **03 — Agent Framework OpenTelemetry Integration** | Instrument the Day 13 Agent Framework system with OpenTelemetry and a local OTLP exporter or supported collector so both architectures have comparable span types. Test context propagation and unreachable collector without losing agent functionality. |
| **04 — Baseline Dashboard and Hotspot Ranking** | Run the same 20 controlled tasks, export traces and produce cost per run, tokens by agent, node p50/p95 latency, retries and tool failure rates. Rank steps by total cost/latency and identify actual measured opportunities instead of assuming bottlenecks. |

## Measured optimization techniques

| Mini-project | Build brief |
|---|---|
| **05 — Per-Role Model Tiering** | Make model choice per role configurable and benchmark moving routine classification/extraction/summarization to a cheaper model while retaining a stronger supervisor/writer. Check structured output reliability and quality before accepting changes. |
| **06 — Safe Retrieval and Prompt Caching** | Implement normalized-query search/fetch cache with TTL near one day, source timestamps, tenant separation and stale-data invalidation. Test hit/miss/expiry and keep static prompt instructions stable where the selected provider supports caching; measure actual cache impact. |
| **07 — Independent Subtask Parallelism** | Use existing Day 11 delegation pattern to compare sequential and bounded independent parallel calls with the same output contracts. Measure wall-clock time, cancellation/failure and backend load; respect rate limits and dependency ordering. |
| **08 — Context Trimming and Summary Budgets** | Reduce supervisor context by retaining compact structured summaries, citations and required fields instead of raw transcripts. Measure token/latency reduction and verify required source and coverage fields remain available. |

## Ongoing monitoring and integration

| Mini-project | Build brief |
|---|---|
| **09 — Trace Alerts and Failure Grouping** | Build a local/scheduled alert script querying recent traces for cost threshold, error-rate spikes and p95 regressions; output alerts or optional authorized webhook only. Group failed/retried spans by error type/tool and document the top three actual failure modes. |
| **10 — Before-and-After Quality-Guarded Benchmark** | Re-run identical 20 tasks after each accepted optimization or an explicitly defined combination. Compare cost/run, latency p50/p95, coverage and source spot-check accuracy using Day 11 metrics or Day 17 judge; roll back or disclose quality regression rather than claiming savings alone. |
| **11 — Agent Observability and Optimization Suite (Day 18 Integration)** | Deliver instrumented systems, dashboard/export analysis, measured optimization settings, alerts and before/after quality reports. Document trace hierarchy, privacy/retention, hotspots, observed savings or regressions and an observability checklist in README. |
