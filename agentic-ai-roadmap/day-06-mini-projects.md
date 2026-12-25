# Day 06 — Self-Critiquing Technical Writer (Reflection + Reflexion): mini-project build briefs

Source: [original Day 06 workbook instructions](day-06-reflexion-writer.md). Prerequisites: [Day 01](day-01-mini-projects.md) search and citations, [Day 03](day-03-mini-projects.md) corrective graph and grading, [Day 05](day-05-mini-projects.md) validation.

**Scope:** 11 mini-projects; all are pending. Descriptions only. Build in the listed dependency order. There is no minimum or maximum count: a separate project must teach a distinct, demonstrable learning objective. Consolidate supporting tasks, reuse earlier components rather than reteaching them, and split further only when a genuine new learning prerequisite warrants it.

For future implementation, follow [AGENTS.md](../AGENTS.md) and [PROJECT_CREATION_GUIDE.md](../PROJECT_CREATION_GUIDE.md). Each brief defines a runnable Python learning project or the final integration. Use the existing GradStudio replay format, progressive snapshots, real tests and explicit input/output examples. Prefer deterministic offline fixtures, opt-in live service calls, least-privilege permissions and no secrets or private data in source/logs. Label mock and real results separately, benchmark honestly, and preserve the original workbook's final feature requirements.

## Reflection

| Mini-project | Build brief |
|---|---|
| **01 — Technical Writing Task and Rubric Dataset** | Prepare `evals/tasks.jsonl` with 20 developer-oriented technical questions, a specified audience and required coverage items per task. Define five rubric criteria scored 1–10 (correctness, completeness, audience clarity, evidence/citations and concision), with explicit anchors at 3, 6 and 9; validate examples and document how Reflection differs from Reflexion before tuning. |
| **02 — Evidence-Grounded Technical Writer (Actor)** | Reuse Day 01's search and citation handling to create an Actor accepting task, audience, must-cover items and optional relevant lessons. Allow at most three searches per draft, write concise Markdown with citations grounded in retrieved evidence and explain trade-offs at the specified audience level. Produce three initial drafts with saved context; test offline evidence, length and missing sources. |
| **03 — Structured Rubric Critic** | Build a separate Critic prompt or model returning a validated `Critique` containing a 1–10 score for each of the five criteria, concrete issues quoting exact draft sentences, suggested search queries and overall score. Compute or validate the overall mean in code, check quotes against the draft, and flag omissions relative to required coverage even when no offending sentence exists. Test an excellent draft, an unsupported claim and a vague critique. |
| **04 — Critic-Directed Research and Evidence-Grounded Revisor** | Run bounded deduplicated critic queries with Day 01 search, associate validated snippets/URLs with each issue and keep unresolved evidence gaps. Rewrite the prior draft addressing the specific issues while preserving accurate content, verify citations and length, and return a `Fixed: …` changelog only for actual corrections. Demonstrate one confirmed repair, one unresolved issue and search failure. |
| **05 — Bounded Reflection Loop in LangGraph** | Combine Actor, Critic, research and Revisor in typed state with draft history, per-round scores and token usage. Stop on overall score at least 8, improvement below 0.3 or at most three revision rounds after draft 0; ensure no extra search/revision occurs after stop and save a clear stopping reason. Test threshold, diminishing returns, regression and hard cap via scripted model outputs. |

## Cross-task Reflexion

| Mini-project | Build brief |
|---|---|
| **06 — Generalizable Lesson Extractor** | Convert recurring quoted critic issues from task history into short reusable lessons rather than copying task-specific content. Save lesson wording, topic and supporting issue references; validate that the advice is actionable and not an unsupported factual claim. Test repeated issues versus one-off details and avoid retaining sensitive text. |
| **07 — Persistent Deduplicated Lesson Memory and Retrieval** | Save short generalized lessons with stable IDs/topic/support and timestamps in JSON-plus-embeddings or LangGraph store; dedupe semantic near-duplicates, preserve distinct rules, and test restart/mismatched embeddings. Retrieve top five relevant lessons per task, inject concise rules into Actor only when memory enabled and test transfer, empty and irrelevant store cases. Aim for 10–20 useful lessons after ten tasks only if evidence warrants them, not artificial entries. |

## Measurement and delivery

| Mini-project | Build brief |
|---|---|
| **08 — Independent Judge and Human Calibration** | Build an evaluation judge distinct from the in-loop Critic, ideally a separate stronger model, using the same five rubric anchors and fixed settings. Hand-score ten drafts, compare per-criterion and overall agreement, inspect discrepancies and report calibration limits. Preserve the judge as an evaluator rather than feeding it into the reflection loop. |
| **09 — Within-Task Quality and Cost Experiment** | Run the 20 tasks, capture independent judge scores for rounds 0–3 where produced plus token usage, timings and stop reasons. Plot mean quality and cost by round, show sample counts for early-stopped runs rather than inventing later drafts, and report cost per answer meeting score 8; compare first-draft and revised quality honestly. |
| **10 — Cross-Task Lesson Transfer Experiment** | Learn lessons on tasks 1–10 and preserve a frozen memory snapshot. Evaluate first drafts for tasks 11–20 twice under identical prompts/model settings, with the frozen lessons on versus off; prevent held-out tasks contaminating either run. Compare first-draft rubric scores, quality lift and cases where memory harms or does not help; report actual results. |
| **11 — Self-Critiquing Technical Writer (Day 06 Integration)** | Combine Actor, structured Critic, search-guided Revisor, bounded Reflection and persistent lesson retrieval plus independent evaluation. Streamlit shows draft, quoted critique, revision side-by-side difflib changes, per-round rubric scores, search citations, memory toggle and stop reason. Demonstrate corrections, include graph, calibrated judge, score/cost chart, memory on/off comparison and measured cost per accepted answer; explain when reflection is not worth the cost. |
