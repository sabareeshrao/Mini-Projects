# Day 11 — Supervisor Multi-Agent Competitive-Intelligence Team: mini-project build briefs

Source: [original Day 11 workbook instructions](day-11-multi-agent-team.md). Read the [shared implementation contract](IMPLEMENTATION_CONTRACT.md), [AGENTS.md](../AGENTS.md) and [PROJECT_CREATION_GUIDE.md](../PROJECT_CREATION_GUIDE.md) before any future implementation.

**Scope:** 12 mini-project specifications; 0 completed, 12 required pending. Documentation only. No minimum or maximum count. Build only a separately requested project. Follow the learning-order index and direct dependencies; IDs are stable identifiers, not sorting keys. Newly identified prerequisites may appear before lower-numbered established IDs. Reuse earlier tested interfaces and do not rebuild unrelated components. Acceptance checks are future requirements, not claims that pending code or evaluations exist.

**Just-in-time tool readiness:** LangChain/LangGraph agent/tool support, existing evidence/search/callback helpers and controlled concurrency; local evidence snapshots default. Check needed tools at the relevant project, not all at once. A static replay or fixture is not verified operation of a real service.

## Learning-order index

| Order | Stable ID | Mini-project | Status |
|---:|---|---|---|
| 1 | [D11-M01](#d11-m01) | Multi-Agent Coverage Plan and Shared Schemas | Required pending |
| 2 | [D11-M02](#d11-m02) | Company Web Research Specialist | Required pending |
| 3 | [D11-M03](#d11-m03) | Product and Pricing Analyst Specialist | Required pending |
| 4 | [D11-M04](#d11-m04) | Voice-of-Customer Specialist | Required pending |
| 5 | [D11-M05](#d11-m05) | News and Funding Analyst Specialist | Required pending |
| 6 | [D11-M06](#d11-m06) | Agents-as-Tools Delegation Adapter | Required pending |
| 7 | [D11-M07](#d11-m07) | Supervisor Coverage and Parallel Delegation | Required pending |
| 8 | [D11-M08](#d11-m08) | Multi-Agent Budget and Context Guard | Required pending |
| 9 | [D11-M09](#d11-m09) | Evidence-Grounded Battlecard Writer | Required pending |
| 10 | [D11-M10](#d11-m10) | Comparable Single-Agent Baseline | Required pending |
| 11 | [D11-M11](#d11-m11) | Multi-Agent Architecture Benchmark | Required pending |
| 12 | [D11-M12](#d11-m12) | Competitive Intelligence Supervisor Team (Day 11 Integration) | Required pending |

## Specialist subagent contracts

<a name="d11-m01"></a>
### D11-M01 — Multi-Agent Coverage Plan and Shared Schemas

- **Status:** Required pending.
- **Learning objective:** Define specialist interfaces and coverage before delegation.
- **Prerequisites and reuse:** [D01-M02](day-01-mini-projects.md#d01-m02) — Structured Output Generator; [D07-M07](day-07-mini-projects.md#d07-m07) — Structured Equity Research Planner.
- **Build brief:** Define competitive-intelligence input (one product, three competitors), four typed specialist summary schemas, source records and a 12-cell coverage matrix. Compare subagents-as-tools, handoffs, routers and hierarchy, and choose supervisor-controlled delegation for this task. Add a separate evidence-backed own-product baseline row (same four dimensions where relevant), outside the 12 competitor cells. Distinguish own product evidence supplied by the user from public evidence.
- **Example input:** Own product + three fictional competitors.
- **Expected output:** Four summary schemas, 12 competitor cells plus own-product evidence row.
- **Acceptance criteria:** Each dimension mapped to source and unknown state; explain pattern choice.

<a name="d11-m02"></a>
### D11-M02 — Company Web Research Specialist

- **Status:** Required pending.
- **Learning objective:** Research evidence-backed positioning and product claims.
- **Prerequisites and reuse:** [D01-M03](day-01-mini-projects.md#d01-m03) — Web Search Tool; [D01-M07](day-01-mini-projects.md#d01-m07) — Grounded Claim Extraction; [D11-M01](day-11-mini-projects.md#d11-m01) — Multi-Agent Coverage Plan and Shared Schemas; [D01-M26](day-01-mini-projects.md#d01-m26) — Model Messages, Prompt Templates and Response Controls.
- **Build brief:** Build an independently testable subagent for positioning, target users and major features using search/fetch with scoped context and evidence. Return a structured concise summary with URLs, no more than 300 words, and explicit gaps. Run the research specialist for the own product as well and return citations or explicitly unknown facts.
- **Example input:** Own product and competitor fixture pages.
- **Expected output:** ≤300-word structured company profile with sourced facts/gaps.
- **Acceptance criteria:** Cite exact evidence for own/competitor product; unknown explicit; bounded calls.

<a name="d11-m03"></a>
### D11-M03 — Product and Pricing Analyst Specialist

- **Status:** Required pending.
- **Learning objective:** Extract dated comparable pricing and feature facts.
- **Prerequisites and reuse:** [D11-M01](day-11-mini-projects.md#d11-m01) — Multi-Agent Coverage Plan and Shared Schemas; [D07-M04](day-07-mini-projects.md#d07-m04) — Peer Metrics Comparison Tool.
- **Build brief:** Build a specialist that extracts plan names, dated prices and key features from authorized source evidence, preserves currency and limits, and marks contact-sales/unknown fields explicitly. Test a pricing page fixture and conflicting information.
- **Example input:** Two pricing plans and contact-sales field.
- **Expected output:** Plan/features/prices with currency/date and unknown price.
- **Acceptance criteria:** No guessed prices; conflicting dates/currency preserved; citation checks.

<a name="d11-m04"></a>
### D11-M04 — Voice-of-Customer Specialist

- **Status:** Required pending.
- **Learning objective:** Extract praise/complaint themes without overgeneralizing.
- **Prerequisites and reuse:** [D11-M01](day-11-mini-projects.md#d11-m01) — Multi-Agent Coverage Plan and Shared Schemas; [D01-M07](day-01-mini-projects.md#d01-m07) — Grounded Claim Extraction.
- **Build brief:** Summarize recurring praise and complaints from permitted review evidence with accurate citations, distinguish sample observations from population claims and avoid collecting unnecessary personal details. Return a concise structured summary.
- **Example input:** Five anonymized review snippets.
- **Expected output:** Structured cited themes and sample caveat.
- **Acceptance criteria:** No personal data; distinguish sample observations vs population claims.

<a name="d11-m05"></a>
### D11-M05 — News and Funding Analyst Specialist

- **Status:** Required pending.
- **Learning objective:** Synthesize dated news and funding evidence.
- **Prerequisites and reuse:** [D11-M01](day-11-mini-projects.md#d11-m01) — Multi-Agent Coverage Plan and Shared Schemas; [D07-M05](day-07-mini-projects.md#d07-m05) — Dated News and Catalyst Evidence Tool.
- **Build brief:** Collect dated, sourced news and reported funding where available; separate confirmed facts from unverified claims or speculation and emit a compact digest. Test missing and contradictory sources.
- **Example input:** Duplicate news and unconfirmed funding claim.
- **Expected output:** Dated cited digest with unconfirmed item flagged.
- **Acceptance criteria:** No invented funding or future claims; dedupe; bounded output.

<a name="d11-m06"></a>
### D11-M06 — Agents-as-Tools Delegation Adapter

- **Status:** Required pending.
- **Learning objective:** Expose isolated specialist summaries as tools.
- **Prerequisites and reuse:** [D11-M02](day-11-mini-projects.md#d11-m02) — Company Web Research Specialist; [D11-M03](day-11-mini-projects.md#d11-m03) — Product and Pricing Analyst Specialist; [D11-M04](day-11-mini-projects.md#d11-m04) — Voice-of-Customer Specialist; [D11-M05](day-11-mini-projects.md#d11-m05) — News and Funding Analyst Specialist; [D01-M04](day-01-mini-projects.md#d01-m04) — Tool-Calling LLM Application.
- **Build brief:** Wrap each specialist in a typed callable tool with accurate descriptions and isolated inputs, returning only the validated summary and source references instead of the full transcript. Enforce allowed specialist calls and per-agent tool budgets.
- **Example input:** Calls to pricing and customer voice with scoped input.
- **Expected output:** Validated compact JSON/Markdown summaries, not transcripts.
- **Acceptance criteria:** Approved specialist only; source refs preserved; per-tool budget.

## Supervisor, coverage and budget

<a name="d11-m07"></a>
### D11-M07 — Supervisor Coverage and Parallel Delegation

- **Status:** Required pending.
- **Learning objective:** Delegate independent dimensions and check coverage.
- **Prerequisites and reuse:** [D11-M06](day-11-mini-projects.md#d11-m06) — Agents-as-Tools Delegation Adapter; [D01-M10](day-01-mini-projects.md#d01-m10) — Parallel Researchers with LangGraph Send; [D01-M24](day-01-mini-projects.md#d01-m24) — Asynchronous I/O and Bounded Task Concurrency.
- **Build brief:** Build a supervisor that plans 3 competitors × 4 dimensions, delegates independent specialist calls concurrently and merges structured outputs without losing evidence. Track the coverage matrix; allow no more than two follow-up rounds for missing cells. Plan the own-product baseline plus the three competitors. The 12-cell benchmark remains competitor-only; separately check own-product positioning/feature claims before comparison.
- **Example input:** Three competitors plus own product with one missing cell.
- **Expected output:** Parallel tool trace, 12-cell matrix and own baseline, follow-up results.
- **Acceptance criteria:** ≤2 follow-up rounds; no overwritten results; own evidence required.

<a name="d11-m08"></a>
### D11-M08 — Multi-Agent Budget and Context Guard

- **Status:** Required pending.
- **Learning objective:** Bound overall cost and context at delegation boundary.
- **Prerequisites and reuse:** [D11-M07](day-11-mini-projects.md#d11-m07) — Supervisor Coverage and Parallel Delegation; [D01-M17](day-01-mini-projects.md#d01-m17) — Research Run Metrics and Cost Tracking.
- **Build brief:** Add configurable global token/tool limits and per-specialist context size limits with usage records. Stop additional delegation when exhausted, return explicit gaps and ensure the writer sees only compact validated summaries; measure peak context per call.
- **Example input:** Fixture near max_calls/tokens with bulky specialist response.
- **Expected output:** Budget stop with gaps and peak context/usage.
- **Acceptance criteria:** Stop on limit; only compact summaries pass; writer handles partial coverage.

<a name="d11-m09"></a>
### D11-M09 — Evidence-Grounded Battlecard Writer

- **Status:** Required pending.
- **Learning objective:** Write comparisons from company and competitor evidence.
- **Prerequisites and reuse:** [D01-M13](day-01-mini-projects.md#d01-m13) — Deterministic Citation Validator; [D11-M07](day-11-mini-projects.md#d11-m07) — Supervisor Coverage and Parallel Delegation; [D11-M08](day-11-mini-projects.md#d11-m08) — Multi-Agent Budget and Context Guard.
- **Build brief:** Generate a positioning summary, comparison table, customer themes, news and neutral sales talking points from validated specialist results. Preserve claim-source mappings, mark unknowns and qualify time-sensitive pricing; verify citations using Day 01 checks. Base own-versus-competitor differences and sales talking points on the verified own-product evidence, not guessed advantages.
- **Example input:** Validated pricing/features/review/news of all four products.
- **Expected output:** Battlecard table, neutral talking points and citations.
- **Acceptance criteria:** Own-product advantages need evidence; unresolved fields marked unknown.

## Comparison and integration

<a name="d11-m10"></a>
### D11-M10 — Comparable Single-Agent Baseline

- **Status:** Required pending.
- **Learning objective:** Create equivalent single-agent baseline.
- **Prerequisites and reuse:** [D01-M05](day-01-mini-projects.md#d01-m05) — Framework-Free ReAct Agent; [D11-M01](day-11-mini-projects.md#d11-m01) — Multi-Agent Coverage Plan and Shared Schemas.
- **Build brief:** Build a plain agent with the same raw search/fetch tools, requested deliverables, source snapshots and comparable budget as the team. Save its battlecard and traces for the same five fixture markets.
- **Example input:** Five frozen markets with identical raw search tools/data.
- **Expected output:** Baseline battlecards and traces.
- **Acceptance criteria:** Same prompt/deliverables/budget; no inaccessible sources or hidden treatment differences.

<a name="d11-m11"></a>
### D11-M11 — Multi-Agent Architecture Benchmark

- **Status:** Required pending.
- **Learning objective:** Compare team vs single-agent quality and context efficiency.
- **Prerequisites and reuse:** [D11-M09](day-11-mini-projects.md#d11-m09) — Evidence-Grounded Battlecard Writer; [D11-M10](day-11-mini-projects.md#d11-m10) — Comparable Single-Agent Baseline; [D01-M25](day-01-mini-projects.md#d01-m25) — Evaluation Dataset and Metrics Calculator.
- **Build brief:** Evaluate the team versus single-agent baseline across five markets: 12-cell coverage, ten source-checked claims per report, tokens/cost, latency, peak context and failure cases. Report whether specialization truly helped rather than assuming it did.
- **Example input:** Five markets × two configurations.
- **Expected output:** Coverage/checked claims/tokens/cost/latency/peak context table.
- **Acceptance criteria:** 12 competitor cells and own-product checks; ten checked claims/report; honest tradeoffs.

<a name="d11-m12"></a>
### D11-M12 — Competitive Intelligence Supervisor Team (Day 11 Integration)

- **Status:** Required pending.
- **Learning objective:** Deliver traceable supervisor battlecard with reusable UI.
- **Prerequisites and reuse:** [D01-M19](day-01-mini-projects.md#d01-m19) — Streaming Research Dashboard; [D11-M08](day-11-mini-projects.md#d11-m08) — Multi-Agent Budget and Context Guard; [D11-M09](day-11-mini-projects.md#d11-m09) — Evidence-Grounded Battlecard Writer; [D11-M11](day-11-mini-projects.md#d11-m11) — Multi-Agent Architecture Benchmark.
- **Build brief:** Deliver supervisor plus four scoped specialists, source-grounded writer, coverage/budget guard and Streamlit input/progress/download view. Demonstrate authorized research or fixtures, include pattern rationale, architecture and measured comparison in README.
- **Example input:** Own + three competitors; one contact-sales missing price.
- **Expected output:** Live delegation, sourced battlecard/download and measured comparison.
- **Acceptance criteria:** All four specialists scoped; budget, data gaps and citation tests; no fabricated comparisons.
