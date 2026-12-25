# Day 12 — CrewAI Sales Lead-Scoring Flow with Human Review: mini-project build briefs

Source: [original Day 12 workbook instructions](day-12-crewai-lead-flow.md). Prerequisites: Reuse [Day 05](day-05-mini-projects.md) transparent rubric/structured extraction, [Day 10](day-10-mini-projects.md) approvals and [Day 11](day-11-mini-projects.md) specialist agents. Use synthetic or authorized inbound leads; drafts only, no autonomous sending.

**Scope:** 10 mini-projects; all are pending. Descriptions only. Build in the listed dependency order. There is no minimum or maximum count: a separate project must teach a distinct, demonstrable learning objective. Consolidate supporting tasks, reuse earlier components rather than reteaching them, and split further only when a genuine new learning prerequisite warrants it.

For future implementation, follow [AGENTS.md](../AGENTS.md) and [PROJECT_CREATION_GUIDE.md](../PROJECT_CREATION_GUIDE.md). Each brief defines a runnable Python learning project or the final integration. Use the existing GradStudio replay format, progressive snapshots, real tests and explicit input/output examples. Prefer deterministic offline fixtures, opt-in live service calls, least-privilege permissions and no secrets or private data in source/logs. Label mock and real results separately, benchmark honestly, and preserve the original workbook's final feature requirements.

## Typed business workflow

| Mini-project | Build brief |
|---|---|
| **01 — Inbound Lead Dataset and ICP Rubric** | Prepare 50 synthetic/authorized inbound leads and author a 100-point Ideal Customer Profile rubric: industry 25, company size 20, role/buying-power signal 20, stated need 20, tech fit 15. Define full, half and zero anchors and hand-label 30 examples; avoid personal sensitive traits, guessed qualifications or scraped private contacts. |
| **02 — CrewAI Typed Flow State** | Create a Pydantic LeadState with validated leads, ID-keyed results and feedback. Build a minimal start/listen/router example using fixture leads, verify state transitions and demonstrate resumable outcomes without repeating completed work. |
| **03 — Company Enrichment Crew** | Define Researcher role/goal/task in YAML, use scoped read-only search and output_pydantic CompanyProfile with company-level, dated source evidence. Bound iterations, distinguish unknown company size or stack from guesses and avoid collecting irrelevant personal details. |
| **04 — Evidence-Grounded Lead Scoring Crew** | Define a structured LeadScore with criterion scores, tier, source-linked reasons and risks. Validate each criterion range and compute total/tier deterministically from the rubric; compare model rationale to provided profile facts and test missing evidence. |
| **05 — Deterministic Routing and Drafting Crew** | Use Flow router/listener outcomes hot ≥80, warm 50–79 and cold <50. Draft a 120-word personalized email for hot leads using an actual company fact, tag warm leads and record cold reasons. Test boundaries, prohibit fabricated familiarity and never send messages. |

## Approval, measurement and delivery

| Mini-project | Build brief |
|---|---|
| **06 — Concurrent Lead Processing and Cost Accounting** | Process bounded batches of five with per-lead iteration limits, isolated error handling and stable state IDs. Record actual token usage/cost, run time and failures; demonstrate 50-fixture batch without losing results. |
| **07 — Human Review and Feedback-Driven Rewrite** | Use the supported CrewAI feedback mechanism or a clearly labeled terminal/Streamlit review adapter. Pause selected top leads, capture approve/edit/revise decisions, apply requested safe edits to only that draft and bound rewrite attempts; approval records review, not sending. |
| **08 — Lead Scoring Agreement Evaluation** | Compare model scores against 30 hand-labeled leads using mean absolute score difference, tier agreement and Spearman correlation. Diagnose largest discrepancies and re-run a justified rubric/prompt correction once; compare both measured runs. |
| **09 — Draft Email Quality Evaluation** | Rate ten drafts for relevance, specificity and tone on a 1–5 rubric; check claims against CompanyProfile evidence and count fabricated personal references (target zero). Save representative revised drafts and remaining limitations. |
| **10 — CrewAI Lead Flow (Day 12 Integration)** | Combine YAML crews, typed routing, bounded concurrency, human review and exports (scored_leads.csv, emails/{lead}.md, run_report.md), plus a local review UI. Document the diagram, rubric, agreement, email quality, cost per lead and observed CrewAI versus LangGraph trade-offs; keep all messages as drafts. |
