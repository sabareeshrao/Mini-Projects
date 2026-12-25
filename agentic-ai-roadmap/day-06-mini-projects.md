# Day 06 — Self-Critiquing Technical Writer (Reflection + Reflexion): mini-project build briefs

Source: [original Day 06 workbook instructions](day-06-reflexion-writer.md). Read the [shared implementation contract](IMPLEMENTATION_CONTRACT.md), [AGENTS.md](../AGENTS.md) and [PROJECT_CREATION_GUIDE.md](../PROJECT_CREATION_GUIDE.md) before any future implementation.

**Scope:** 11 mini-project specifications; 0 completed, 11 required pending. Documentation only. No minimum or maximum count. Build only a separately requested project. Follow the learning-order index and direct dependencies; IDs are stable identifiers, not sorting keys. Newly identified prerequisites may appear before lower-numbered established IDs. Reuse earlier tested interfaces and do not rebuild unrelated components. Acceptance checks are future requirements, not claims that pending code or evaluations exist.

**Just-in-time tool readiness:** Previously tested search/structured output, LangGraph and local JSON/vector lesson store; optional authorized model/search and plotting packages. Check needed tools at the relevant project, not all at once. A static replay or fixture is not verified operation of a real service.

## Learning-order index

| Order | Stable ID | Mini-project | Status |
|---:|---|---|---|
| 1 | [D06-M01](#d06-m01) | Technical Writing Task and Rubric Dataset | Required pending |
| 2 | [D06-M02](#d06-m02) | Evidence-Grounded Technical Writer (Actor) | Required pending |
| 3 | [D06-M03](#d06-m03) | Structured Rubric Critic | Required pending |
| 4 | [D06-M04](#d06-m04) | Critic-Directed Research and Evidence-Grounded Revisor | Required pending |
| 5 | [D06-M05](#d06-m05) | Bounded Reflection Loop in LangGraph | Required pending |
| 6 | [D06-M06](#d06-m06) | Generalizable Lesson Extractor | Required pending |
| 7 | [D06-M07](#d06-m07) | Persistent Deduplicated Lesson Memory and Retrieval | Required pending |
| 8 | [D06-M08](#d06-m08) | Independent Judge and Human Calibration | Required pending |
| 9 | [D06-M09](#d06-m09) | Within-Task Quality and Cost Experiment | Required pending |
| 10 | [D06-M10](#d06-m10) | Cross-Task Lesson Transfer Experiment | Required pending |
| 11 | [D06-M11](#d06-m11) | Self-Critiquing Technical Writer (Day 06 Integration) | Required pending |

## Reflection

<a name="d06-m01"></a>
### D06-M01 — Technical Writing Task and Rubric Dataset

- **Status:** Required pending.
- **Learning objective:** Define an observable technical writing quality standard.
- **Prerequisites and reuse:** [D01-M18](day-01-mini-projects.md#d01-m18) — Research Baseline and Evaluation Harness.
- **Build brief:** Prepare `evals/tasks.jsonl` with 20 developer-oriented technical questions, a specified audience and required coverage items per task. Define five rubric criteria scored 1–10 (correctness, completeness, audience clarity, evidence/citations and concision), with explicit anchors at 3, 6 and 9; validate examples and document how Reflection differs from Reflexion before tuning.
- **Example input:** 20 technical tasks with audience/must-cover lists.
- **Expected output:** tasks.jsonl and five 1–10 rubric criteria with anchors.
- **Acceptance criteria:** Validate dataset and anchors 3/6/9; freeze before evaluation.

<a name="d06-m02"></a>
### D06-M02 — Evidence-Grounded Technical Writer (Actor)

- **Status:** Required pending.
- **Learning objective:** Generate an audience-specific cited initial draft.
- **Prerequisites and reuse:** [D01-M12](day-01-mini-projects.md#d01-m12) — Citation-Aware Report Writer; [D06-M01](day-06-mini-projects.md#d06-m01) — Technical Writing Task and Rubric Dataset; [D01-M26](day-01-mini-projects.md#d01-m26) — Model Messages, Prompt Templates and Response Controls.
- **Build brief:** Reuse Day 01's search and citation handling to create an Actor accepting task, audience, must-cover items and optional relevant lessons. Allow at most three searches per draft, write concise Markdown with citations grounded in retrieved evidence and explain trade-offs at the specified audience level. Produce three initial drafts with saved context; test offline evidence, length and missing sources.
- **Example input:** Task 'Explain HNSW vs IVF to a backend engineer'; 3 search fixtures.
- **Expected output:** Markdown draft with evidence citations and coverage.
- **Acceptance criteria:** ≤3 initial searches; cite supplied evidence and flag gaps; three sample drafts.

<a name="d06-m03"></a>
### D06-M03 — Structured Rubric Critic

- **Status:** Required pending.
- **Learning objective:** Critique a draft with structured quoted issues.
- **Prerequisites and reuse:** [D06-M01](day-06-mini-projects.md#d06-m01) — Technical Writing Task and Rubric Dataset; [D06-M02](day-06-mini-projects.md#d06-m02) — Evidence-Grounded Technical Writer (Actor); [D01-M14](day-01-mini-projects.md#d01-m14) — Semantic Citation Support Checker.
- **Build brief:** Build a separate Critic prompt or model returning a validated `Critique` containing a 1–10 score for each of the five criteria, concrete issues quoting exact draft sentences, suggested search queries and overall score. Compute or validate the overall mean in code, check quotes against the draft, and flag omissions relative to required coverage even when no offending sentence exists. Test an excellent draft, an unsupported claim and a vague critique.
- **Example input:** Draft containing unsupported claim and omitted comparison.
- **Expected output:** Critique with five scores, overall, issues and queries.
- **Acceptance criteria:** Score ranges and mean verified; quote matches draft; omission explicitly labeled.

<a name="d06-m04"></a>
### D06-M04 — Critic-Directed Research and Evidence-Grounded Revisor

- **Status:** Required pending.
- **Learning objective:** Use critique-driven retrieval to revise specific defects.
- **Prerequisites and reuse:** [D01-M03](day-01-mini-projects.md#d01-m03) — Web Search Tool; [D06-M03](day-06-mini-projects.md#d06-m03) — Structured Rubric Critic.
- **Build brief:** Run bounded deduplicated critic queries with Day 01 search, associate validated snippets/URLs with each issue and keep unresolved evidence gaps. Rewrite the prior draft addressing the specific issues while preserving accurate content, verify citations and length, and return a `Fixed: …` changelog only for actual corrections. Demonstrate one confirmed repair, one unresolved issue and search failure.
- **Example input:** Issue 'training requirement omitted', evidence fixture.
- **Expected output:** Revised draft and issue-linked changelog.
- **Acceptance criteria:** New source valid, unsupported claim fixed or flagged; length bound; no false fixed claim.

<a name="d06-m05"></a>
### D06-M05 — Bounded Reflection Loop in LangGraph

- **Status:** Required pending.
- **Learning objective:** Stop reflection based on quality, marginal gain or budget.
- **Prerequisites and reuse:** [D03-M09](day-03-mini-projects.md#d03-m09) — Bounded Adaptive RAG Graph and Path Tracing; [D06-M02](day-06-mini-projects.md#d06-m02) — Evidence-Grounded Technical Writer (Actor); [D06-M03](day-06-mini-projects.md#d06-m03) — Structured Rubric Critic; [D06-M04](day-06-mini-projects.md#d06-m04) — Critic-Directed Research and Evidence-Grounded Revisor.
- **Build brief:** Combine Actor, Critic, research and Revisor in typed state with draft history, per-round scores and token usage. Stop on overall score at least 8, improvement below 0.3 or at most three revision rounds after draft 0; ensure no extra search/revision occurs after stop and save a clear stopping reason. Test threshold, diminishing returns, regression and hard cap via scripted model outputs.
- **Example input:** Score trajectories [7,8.2], [6,6.2], long low score.
- **Expected output:** Round history and score/diminishing-return/cap reason.
- **Acceptance criteria:** Stop ≥8, improvement <0.3 or three revisions; no extra execution after stopping.

## Cross-task Reflexion

<a name="d06-m06"></a>
### D06-M06 — Generalizable Lesson Extractor

- **Status:** Required pending.
- **Learning objective:** Generalize recurring critique into transferable rules.
- **Prerequisites and reuse:** [D06-M05](day-06-mini-projects.md#d06-m05) — Bounded Reflection Loop in LangGraph.
- **Build brief:** Convert recurring quoted critic issues from task history into short reusable lessons rather than copying task-specific content. Save lesson wording, topic and supporting issue references; validate that the advice is actionable and not an unsupported factual claim. Test repeated issues versus one-off details and avoid retaining sensitive text.
- **Example input:** Repeated complaint about missing training-data caveat.
- **Expected output:** Concise lesson with supporting issue IDs/topic.
- **Acceptance criteria:** No duplication of task facts; only grounded actionable advice.

<a name="d06-m07"></a>
### D06-M07 — Persistent Deduplicated Lesson Memory and Retrieval

- **Status:** Required pending.
- **Learning objective:** Persist and retrieve deduplicated relevant lessons.
- **Prerequisites and reuse:** [D02-M04](day-02-mini-projects.md#d02-m04) — Local Text Embedding and Semantic Similarity; [D06-M06](day-06-mini-projects.md#d06-m06) — Generalizable Lesson Extractor.
- **Build brief:** Save short generalized lessons with stable IDs/topic/support and timestamps in JSON-plus-embeddings or LangGraph store; dedupe semantic near-duplicates, preserve distinct rules, and test restart/mismatched embeddings. Retrieve top five relevant lessons per task, inject concise rules into Actor only when memory enabled and test transfer, empty and irrelevant store cases. Aim for 10–20 useful lessons after ten tasks only if evidence warrants them, not artificial entries.
- **Example input:** Duplicate paraphrases; new related task; memory off.
- **Expected output:** Stable lesson records and top-five relevant context or none.
- **Acceptance criteria:** Survives restart; duplicates merged; toggle no injection; irrelevant and incompatible vectors handled.

## Measurement and delivery

<a name="d06-m08"></a>
### D06-M08 — Independent Judge and Human Calibration

- **Status:** Required pending.
- **Learning objective:** Calibrate a judge independent of the in-loop critic.
- **Prerequisites and reuse:** [D01-M14](day-01-mini-projects.md#d01-m14) — Semantic Citation Support Checker; [D06-M01](day-06-mini-projects.md#d06-m01) — Technical Writing Task and Rubric Dataset; [D01-M25](day-01-mini-projects.md#d01-m25) — Evaluation Dataset and Metrics Calculator.
- **Build brief:** Build an evaluation judge distinct from the in-loop Critic, ideally a separate stronger model, using the same five rubric anchors and fixed settings. Hand-score ten drafts, compare per-criterion and overall agreement, inspect discrepancies and report calibration limits. Preserve the judge as an evaluator rather than feeding it into the reflection loop.
- **Example input:** 10 human-scored drafts.
- **Expected output:** Per-criterion agreement and disagreements.
- **Acceptance criteria:** Judge prompt/model distinct; fixed settings; report exact actual agreement.

<a name="d06-m09"></a>
### D06-M09 — Within-Task Quality and Cost Experiment

- **Status:** Required pending.
- **Learning objective:** Measure marginal quality improvement versus resource cost.
- **Prerequisites and reuse:** [D06-M05](day-06-mini-projects.md#d06-m05) — Bounded Reflection Loop in LangGraph; [D06-M08](day-06-mini-projects.md#d06-m08) — Independent Judge and Human Calibration; [D01-M17](day-01-mini-projects.md#d01-m17) — Research Run Metrics and Cost Tracking; [D01-M25](day-01-mini-projects.md#d01-m25) — Evaluation Dataset and Metrics Calculator.
- **Build brief:** Run the 20 tasks, capture independent judge scores for rounds 0–3 where produced plus token usage, timings and stop reasons. Plot mean quality and cost by round, show sample counts for early-stopped runs rather than inventing later drafts, and report cost per answer meeting score 8; compare first-draft and revised quality honestly.
- **Example input:** 20 tasks with scores/usage each produced round.
- **Expected output:** Score and cost by round chart/table, accepted-answer cost.
- **Acceptance criteria:** Report actual sample counts/early stops; no fabricated later rounds; reproduce totals.

<a name="d06-m10"></a>
### D06-M10 — Cross-Task Lesson Transfer Experiment

- **Status:** Required pending.
- **Learning objective:** Measure transfer to held-out writing tasks.
- **Prerequisites and reuse:** [D06-M07](day-06-mini-projects.md#d06-m07) — Persistent Deduplicated Lesson Memory and Retrieval; [D06-M08](day-06-mini-projects.md#d06-m08) — Independent Judge and Human Calibration; [D01-M25](day-01-mini-projects.md#d01-m25) — Evaluation Dataset and Metrics Calculator.
- **Build brief:** Learn lessons on tasks 1–10 and preserve a frozen memory snapshot. Evaluate first drafts for tasks 11–20 twice under identical prompts/model settings, with the frozen lessons on versus off; prevent held-out tasks contaminating either run. Compare first-draft rubric scores, quality lift and cases where memory harms or does not help; report actual results.
- **Example input:** Lessons from 1–10; identical tasks 11–20 with memory off/on.
- **Expected output:** Paired first-draft scores and memory lift/failures.
- **Acceptance criteria:** Freeze memory; same model/settings; prevent heldout feedback contamination.

<a name="d06-m11"></a>
### D06-M11 — Self-Critiquing Technical Writer (Day 06 Integration)

- **Status:** Required pending.
- **Learning objective:** Integrate evidence-driven self-improving technical writing.
- **Prerequisites and reuse:** [D01-M19](day-01-mini-projects.md#d01-m19) — Streaming Research Dashboard; [D06-M05](day-06-mini-projects.md#d06-m05) — Bounded Reflection Loop in LangGraph; [D06-M07](day-06-mini-projects.md#d06-m07) — Persistent Deduplicated Lesson Memory and Retrieval; [D06-M09](day-06-mini-projects.md#d06-m09) — Within-Task Quality and Cost Experiment; [D06-M10](day-06-mini-projects.md#d06-m10) — Cross-Task Lesson Transfer Experiment.
- **Build brief:** Combine Actor, structured Critic, search-guided Revisor, bounded Reflection and persistent lesson retrieval plus independent evaluation. Streamlit shows draft, quoted critique, revision side-by-side difflib changes, per-round rubric scores, search citations, memory toggle and stop reason. Demonstrate corrections, include graph, calibrated judge, score/cost chart, memory on/off comparison and measured cost per accepted answer; explain when reflection is not worth the cost.
- **Example input:** Technical task triggering critic and later related task.
- **Expected output:** Draft/critique/revision diff, retrieved lessons, score/path and eval.
- **Acceptance criteria:** Verify bounded loop and memory toggle; use prior UI; measured charts and limitations.
