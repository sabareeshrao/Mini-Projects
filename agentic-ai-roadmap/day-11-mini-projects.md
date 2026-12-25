# Day 11 — Supervisor Multi-Agent Competitive-Intelligence Team: mini-project build briefs

Source: [original Day 11 workbook instructions](day-11-multi-agent-team.md). Prerequisites: Reuse [Day 01](day-01-mini-projects.md) parallel research/citation checks, [Day 07](day-07-mini-projects.md) planning and budgets.

**Scope:** 12 mini-projects; all are pending. Descriptions only. Build in the listed dependency order. There is no minimum or maximum count: a separate project must teach a distinct, demonstrable learning objective. Consolidate supporting tasks, reuse earlier components rather than reteaching them, and split further only when a genuine new learning prerequisite warrants it.

For future implementation, follow [AGENTS.md](../AGENTS.md) and [PROJECT_CREATION_GUIDE.md](../PROJECT_CREATION_GUIDE.md). Each brief defines a runnable Python learning project or the final integration. Use the existing GradStudio replay format, progressive snapshots, real tests and explicit input/output examples. Prefer deterministic offline fixtures, opt-in live service calls, least-privilege permissions and no secrets or private data in source/logs. Label mock and real results separately, benchmark honestly, and preserve the original workbook's final feature requirements.

## Specialist subagent contracts

| Mini-project | Build brief |
|---|---|
| **01 — Multi-Agent Coverage Plan and Shared Schemas** | Define competitive-intelligence input (one product, three competitors), four typed specialist summary schemas, source records and a 12-cell coverage matrix. Compare subagents-as-tools, handoffs, routers and hierarchy, and choose supervisor-controlled delegation for this task. |
| **02 — Company Web Research Specialist** | Build an independently testable subagent for positioning, target users and major features using search/fetch with scoped context and evidence. Return a structured concise summary with URLs, no more than 300 words, and explicit gaps. |
| **03 — Product and Pricing Analyst Specialist** | Build a specialist that extracts plan names, dated prices and key features from authorized source evidence, preserves currency and limits, and marks contact-sales/unknown fields explicitly. Test a pricing page fixture and conflicting information. |
| **04 — Voice-of-Customer Specialist** | Summarize recurring praise and complaints from permitted review evidence with accurate citations, distinguish sample observations from population claims and avoid collecting unnecessary personal details. Return a concise structured summary. |
| **05 — News and Funding Analyst Specialist** | Collect dated, sourced news and reported funding where available; separate confirmed facts from unverified claims or speculation and emit a compact digest. Test missing and contradictory sources. |
| **06 — Agents-as-Tools Delegation Adapter** | Wrap each specialist in a typed callable tool with accurate descriptions and isolated inputs, returning only the validated summary and source references instead of the full transcript. Enforce allowed specialist calls and per-agent tool budgets. |

## Supervisor, coverage and budget

| Mini-project | Build brief |
|---|---|
| **07 — Supervisor Coverage and Parallel Delegation** | Build a supervisor that plans 3 competitors × 4 dimensions, delegates independent specialist calls concurrently and merges structured outputs without losing evidence. Track the coverage matrix; allow no more than two follow-up rounds for missing cells. |
| **08 — Multi-Agent Budget and Context Guard** | Add configurable global token/tool limits and per-specialist context size limits with usage records. Stop additional delegation when exhausted, return explicit gaps and ensure the writer sees only compact validated summaries; measure peak context per call. |
| **09 — Evidence-Grounded Battlecard Writer** | Generate a positioning summary, comparison table, customer themes, news and neutral sales talking points from validated specialist results. Preserve claim-source mappings, mark unknowns and qualify time-sensitive pricing; verify citations using Day 01 checks. |

## Comparison and integration

| Mini-project | Build brief |
|---|---|
| **10 — Comparable Single-Agent Baseline** | Build a plain agent with the same raw search/fetch tools, requested deliverables, source snapshots and comparable budget as the team. Save its battlecard and traces for the same five fixture markets. |
| **11 — Multi-Agent Architecture Benchmark** | Evaluate the team versus single-agent baseline across five markets: 12-cell coverage, ten source-checked claims per report, tokens/cost, latency, peak context and failure cases. Report whether specialization truly helped rather than assuming it did. |
| **12 — Competitive Intelligence Supervisor Team (Day 11 Integration)** | Deliver supervisor plus four scoped specialists, source-grounded writer, coverage/budget guard and Streamlit input/progress/download view. Demonstrate authorized research or fixtures, include pattern rationale, architecture and measured comparison in README. |
