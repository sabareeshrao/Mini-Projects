# Day 12 — CrewAI Sales Lead-Scoring Flow with Human Review: mini-project build briefs

Source: [original Day 12 workbook instructions](day-12-crewai-lead-flow.md). Read the [shared implementation contract](IMPLEMENTATION_CONTRACT.md), [AGENTS.md](../AGENTS.md) and [PROJECT_CREATION_GUIDE.md](../PROJECT_CREATION_GUIDE.md) before any future implementation.

**Scope:** 11 mini-project specifications; 0 completed, 11 required pending. Documentation only. No minimum or maximum count. Build only a separately requested project. Follow the learning-order index and direct dependencies; IDs are stable identifiers, not sorting keys. Newly identified prerequisites may appear before lower-numbered established IDs. Reuse earlier tested interfaces and do not rebuild unrelated components. Acceptance checks are future requirements, not claims that pending code or evaluations exist.

**Just-in-time tool readiness:** Supported CrewAI version, YAML/Pydantic, reusable search and scorer interfaces, mock/injected model provider, fixture review UI; draft only. Check needed tools at the relevant project, not all at once. A static replay or fixture is not verified operation of a real service.

## Learning-order index

| Order | Stable ID | Mini-project | Status |
|---:|---|---|---|
| 1 | [D12-M01](#d12-m01) | Inbound Lead Dataset and ICP Rubric | Required pending |
| 2 | [D12-M11](#d12-m11) | CrewAI Agent, Task and Crew Fundamentals | Required prerequisite pending |
| 3 | [D12-M02](#d12-m02) | CrewAI Typed Flow State | Required pending |
| 4 | [D12-M03](#d12-m03) | Company Enrichment Crew | Required pending |
| 5 | [D12-M04](#d12-m04) | Evidence-Grounded Lead Scoring Crew | Required pending |
| 6 | [D12-M05](#d12-m05) | Deterministic Routing and Drafting Crew | Required pending |
| 7 | [D12-M06](#d12-m06) | Concurrent Lead Processing and Cost Accounting | Required pending |
| 8 | [D12-M07](#d12-m07) | Human Review and Feedback-Driven Rewrite | Required pending |
| 9 | [D12-M08](#d12-m08) | Lead Scoring Agreement Evaluation | Required pending |
| 10 | [D12-M09](#d12-m09) | Draft Email Quality Evaluation | Required pending |
| 11 | [D12-M10](#d12-m10) | CrewAI Lead Flow (Day 12 Integration) | Required pending |

## Typed business workflow

<a name="d12-m01"></a>
### D12-M01 — Inbound Lead Dataset and ICP Rubric

- **Status:** Required pending.
- **Learning objective:** Define transparent ICP scoring before automating routing.
- **Prerequisites and reuse:** [D05-M01](day-05-mini-projects.md#d05-m01) — Resume Dataset and PDF/DOCX Text Extractor; [D05-M07](day-05-mini-projects.md#d05-m07) — Verified Requirement Rubric and Fit Scorecard.
- **Build brief:** Prepare 50 synthetic/authorized inbound leads and author a 100-point Ideal Customer Profile rubric: industry 25, company size 20, role/buying-power signal 20, stated need 20, tech fit 15. Define full, half and zero anchors and hand-label 30 examples; avoid personal sensitive traits, guessed qualifications or scraped private contacts.
- **Example input:** 50 synthetic inbound leads, 30 hand-labeled rubric examples.
- **Expected output:** 100-point five-criterion rubric and gold labels.
- **Acceptance criteria:** 25+20+20+20+15=100; full/half/zero anchors; no sensitive personal trait inputs.

<a name="d12-m11"></a>
### D12-M11 — CrewAI Agent, Task and Crew Fundamentals

- **Status:** Required prerequisite pending — newly identified during the second audit.
- **Learning objective:** Learn a single CrewAI agent/task/crew and typed task output before event-driven Flows.
- **Prerequisites and reuse:** [D01-M02](day-01-mini-projects.md#d01-m02) — Structured Output Generator; [D01-M04](day-01-mini-projects.md#d01-m04) — Tool-Calling LLM Application; [D01-M21](day-01-mini-projects.md#d01-m21) — Modular Python Project and Reproducible Test Environment; [D11-M06](day-11-mini-projects.md#d11-m06) — Agents-as-Tools Delegation Adapter; [D01-M26](day-01-mini-projects.md#d01-m26) — Model Messages, Prompt Templates and Response Controls.
- **Build brief:** Use CrewAI's supported version-specific APIs to define one focused role, goal, backstory, task, expected output and minimal crew. Run a harmless offline fixture or injected fake model to demonstrate the agent/task/crew relationship, YAML configuration and output_pydantic contract; inspect task outcome/usage and handle invalid generation. Reuse earlier specialist schema/tool concepts; no live company research, routing or email in this foundation.
- **Example input:** Synthetic company description 'makes developer tools'; expected CompanyProfile industry field; malformed structured response.
- **Expected output:** Validated typed CompanyProfile from a one-agent one-task crew, or explicit validation failure.
- **Acceptance criteria:** Pinned framework loads; successful fixture and invalid-output fixture run; bounded iterations; no network or emails.

<a name="d12-m02"></a>
### D12-M02 — CrewAI Typed Flow State

- **Status:** Required pending.
- **Learning objective:** Model event-driven CrewAI state and typed transitions.
- **Prerequisites and reuse:** [D01-M08](day-01-mini-projects.md#d01-m08) — LangGraph State and Reducer Basics; [D12-M01](day-12-mini-projects.md#d12-m01) — Inbound Lead Dataset and ICP Rubric; [D12-M11](day-12-mini-projects.md#d12-m11) — CrewAI Agent, Task and Crew Fundamentals.
- **Build brief:** Create a Pydantic LeadState with validated leads, ID-keyed results and feedback. Build a minimal start/listen/router example using fixture leads, verify state transitions and demonstrate resumable outcomes without repeating completed work. Reuse D12-M11's minimal agent/task/crew contract; the new concept is typed event-driven state and routing.
- **Example input:** Three fixture leads, feedback and duplicate event.
- **Expected output:** LeadState and ID-keyed outcome through start/listen/router.
- **Acceptance criteria:** State validates, no duplicate completed work, errors resumable.

<a name="d12-m03"></a>
### D12-M03 — Company Enrichment Crew

- **Status:** Required pending.
- **Learning objective:** Build a scoped company enrichment crew with evidence.
- **Prerequisites and reuse:** [D11-M02](day-11-mini-projects.md#d11-m02) — Company Web Research Specialist; [D12-M02](day-12-mini-projects.md#d12-m02) — CrewAI Typed Flow State; [D12-M11](day-12-mini-projects.md#d12-m11) — CrewAI Agent, Task and Crew Fundamentals.
- **Build brief:** Define Researcher role/goal/task in YAML, use scoped read-only search and output_pydantic CompanyProfile with company-level, dated source evidence. Bound iterations, distinguish unknown company size or stack from guesses and avoid collecting irrelevant personal details. Extend the tested single-agent/task crew with evidence retrieval instead of teaching the base CrewAI API again.
- **Example input:** Company URL and two public/synthetic passages.
- **Expected output:** CompanyProfile with industry/size signals/news/stack/gaps.
- **Acceptance criteria:** YAML agent/task and output_pydantic; bounded calls; no guessed fields.

<a name="d12-m04"></a>
### D12-M04 — Evidence-Grounded Lead Scoring Crew

- **Status:** Required pending.
- **Learning objective:** Score each ICP criterion with evidence and deterministic total.
- **Prerequisites and reuse:** [D12-M01](day-12-mini-projects.md#d12-m01) — Inbound Lead Dataset and ICP Rubric; [D12-M03](day-12-mini-projects.md#d12-m03) — Company Enrichment Crew.
- **Build brief:** Define a structured LeadScore with criterion scores, tier, source-linked reasons and risks. Validate each criterion range and compute total/tier deterministically from the rubric; compare model rationale to provided profile facts and test missing evidence.
- **Example input:** Profile with fit scores 25/10/10/20/15.
- **Expected output:** Validated score 80, hot tier and cited reasons/risks.
- **Acceptance criteria:** Criterion range/total checked in code; missing evidence explicit.

<a name="d12-m05"></a>
### D12-M05 — Deterministic Routing and Drafting Crew

- **Status:** Required pending.
- **Learning objective:** Route leads and draft specific, truthful outreach.
- **Prerequisites and reuse:** [D12-M02](day-12-mini-projects.md#d12-m02) — CrewAI Typed Flow State; [D12-M04](day-12-mini-projects.md#d12-m04) — Evidence-Grounded Lead Scoring Crew.
- **Build brief:** Use Flow router/listener outcomes hot ≥80, warm 50–79 and cold <50. Draft a 120-word personalized email for hot leads using an actual company fact, tag warm leads and record cold reasons. Test boundaries, prohibit fabricated familiarity and never send messages.
- **Example input:** Scores 49,50,79,80 and profile fact.
- **Expected output:** Cold reason, warm tags, hot draft ≤120 words.
- **Acceptance criteria:** Exact boundaries, no invented familiarity; drafts only, no sending.

## Approval, measurement and delivery

<a name="d12-m06"></a>
### D12-M06 — Concurrent Lead Processing and Cost Accounting

- **Status:** Required pending.
- **Learning objective:** Bound lead-batch processing and attribute per-lead usage.
- **Prerequisites and reuse:** [D05-M10](day-05-mini-projects.md#d05-m10) — Concurrent Resume Batch Processor and Cost Tracker; [D12-M05](day-12-mini-projects.md#d12-m05) — Deterministic Routing and Drafting Crew; [D01-M24](day-01-mini-projects.md#d01-m24) — Asynchronous I/O and Bounded Task Concurrency.
- **Build brief:** Process bounded batches of five with per-lead iteration limits, isolated error handling and stable state IDs. Record actual token usage/cost, run time and failures; demonstrate 50-fixture batch without losing results.
- **Example input:** 50 fixtures, one enrichment failure.
- **Expected output:** Per-ID results/cost/time and error status.
- **Acceptance criteria:** ≤5 concurrent/bounded iterations; all IDs accounted; partial failures safe.

<a name="d12-m07"></a>
### D12-M07 — Human Review and Feedback-Driven Rewrite

- **Status:** Required pending.
- **Learning objective:** Apply scoped human feedback to selected drafts.
- **Prerequisites and reuse:** [D10-M07](day-10-mini-projects.md#d10-m07) — Approve, Edit and Reject Resumption; [D12-M05](day-12-mini-projects.md#d12-m05) — Deterministic Routing and Drafting Crew; [D12-M06](day-12-mini-projects.md#d12-m06) — Concurrent Lead Processing and Cost Accounting.
- **Build brief:** Use the supported CrewAI feedback mechanism or a clearly labeled terminal/Streamlit review adapter. Pause selected top leads, capture approve/edit/revise decisions, apply requested safe edits to only that draft and bound rewrite attempts; approval records review, not sending.
- **Example input:** Hot lead draft, approve/edit/revise choices.
- **Expected output:** Reviewed version or pending/rejected result.
- **Acceptance criteria:** No send; edit only target lead; bound rewrite attempts; preserve decision.

<a name="d12-m08"></a>
### D12-M08 — Lead Scoring Agreement Evaluation

- **Status:** Required pending.
- **Learning objective:** Assess ICP scoring agreement and improve rubric once.
- **Prerequisites and reuse:** [D12-M01](day-12-mini-projects.md#d12-m01) — Inbound Lead Dataset and ICP Rubric; [D12-M04](day-12-mini-projects.md#d12-m04) — Evidence-Grounded Lead Scoring Crew; [D12-M06](day-12-mini-projects.md#d12-m06) — Concurrent Lead Processing and Cost Accounting; [D01-M25](day-01-mini-projects.md#d01-m25) — Evaluation Dataset and Metrics Calculator.
- **Build brief:** Compare model scores against 30 hand-labeled leads using mean absolute score difference, tier agreement and Spearman correlation. Diagnose largest discrepancies and re-run a justified rubric/prompt correction once; compare both measured runs.
- **Example input:** 30 gold labels, initial and corrected scoring runs.
- **Expected output:** MAE, tier agreement, Spearman and disagreement cases.
- **Acceptance criteria:** Same labels/settings; justified one correction; both runs reported.

<a name="d12-m09"></a>
### D12-M09 — Draft Email Quality Evaluation

- **Status:** Required pending.
- **Learning objective:** Audit email wording against evidence and quality anchors.
- **Prerequisites and reuse:** [D12-M05](day-12-mini-projects.md#d12-m05) — Deterministic Routing and Drafting Crew; [D12-M07](day-12-mini-projects.md#d12-m07) — Human Review and Feedback-Driven Rewrite; [D01-M25](day-01-mini-projects.md#d01-m25) — Evaluation Dataset and Metrics Calculator.
- **Build brief:** Rate ten drafts for relevance, specificity and tone on a 1–5 rubric; check claims against CompanyProfile evidence and count fabricated personal references (target zero). Save representative revised drafts and remaining limitations.
- **Example input:** Ten draft emails and source profiles.
- **Expected output:** 1–5 relevance/specificity/tone ratings and fabricated-claim count.
- **Acceptance criteria:** Unsupported personalization flagged; target zero; actual findings.

<a name="d12-m10"></a>
### D12-M10 — CrewAI Lead Flow (Day 12 Integration)

- **Status:** Required pending.
- **Learning objective:** Integrate reviewable event-driven sales flow.
- **Prerequisites and reuse:** [D12-M06](day-12-mini-projects.md#d12-m06) — Concurrent Lead Processing and Cost Accounting; [D12-M07](day-12-mini-projects.md#d12-m07) — Human Review and Feedback-Driven Rewrite; [D12-M08](day-12-mini-projects.md#d12-m08) — Lead Scoring Agreement Evaluation; [D12-M09](day-12-mini-projects.md#d12-m09) — Draft Email Quality Evaluation; [D10-M11](day-10-mini-projects.md#d10-m11) — Customer Chat and Approval Console.
- **Build brief:** Combine YAML crews, typed routing, bounded concurrency, human review and exports (scored_leads.csv, emails/{lead}.md, run_report.md), plus a local review UI. Document the diagram, rubric, agreement, email quality, cost per lead and observed CrewAI versus LangGraph trade-offs; keep all messages as drafts.
- **Example input:** 50 synthetic leads across three tiers.
- **Expected output:** CSV, draft Markdown, run report and review pane.
- **Acceptance criteria:** Routes, no sending, bounded usage, review and measured comparisons; reuse prior UI.
