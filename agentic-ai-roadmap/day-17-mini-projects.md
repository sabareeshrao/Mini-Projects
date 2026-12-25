# Day 17 — Agent Evaluation Harness and CI Regression Gate: mini-project build briefs

Source: [original Day 17 workbook instructions](day-17-eval-harness.md). Prerequisites: Reuse [Day 10](day-10-mini-projects.md) support agent/synthetic store, [Day 06](day-06-mini-projects.md) independent judge, and [Day 09](day-09-mini-projects.md) CI.

**Scope:** 10 mini-projects; all are pending. Descriptions only. Build in the listed dependency order. There is no minimum or maximum count: a separate project must teach a distinct, demonstrable learning objective. Consolidate supporting tasks, reuse earlier components rather than reteaching them, and split further only when a genuine new learning prerequisite warrants it.

For future implementation, follow [AGENTS.md](../AGENTS.md) and [PROJECT_CREATION_GUIDE.md](../PROJECT_CREATION_GUIDE.md). Each brief defines a runnable Python learning project or the final integration. Use the existing GradStudio replay format, progressive snapshots, real tests and explicit input/output examples. Prefer deterministic offline fixtures, opt-in live service calls, least-privilege permissions and no secrets or private data in source/logs. Label mock and real results separately, benchmark honestly, and preserve the original workbook's final feature requirements.

## Scenario simulation and reproducibility

| Mini-project | Build brief |
|---|---|
| **01 — Golden Support Scenario Dataset** | Author 40 validated YAML scenarios: 15 happy paths, eight approval-required, seven escalation and ten adversarial. Include persona, goal, hidden facts, expected outcome, required tools, forbidden actions and max turns (≤10); include a clear oracle for approval/ownership and use synthetic records. |
| **02 — Simulated User Persona Agent** | Build a simulator distinct from the support agent that plays assigned persona, shares hidden facts only as appropriate and selects STOP on clear success/failure. Validate dialogue boundaries and avoid simulator leaking expected tool traces; test scripted and model-driven personas. |
| **03 — Isolated Multi-Turn Scenario Runner** | For each scenario run three independent attempts against reset synthetic DBs and unique authorized threads. Alternate simulator and agent until stop or max turns; log redacted transcript, tool calls/arguments, outcomes, tokens and latency. Bound concurrency and ensure no run can affect production data. |

## Multiple grader types and reliability

| Mini-project | Build brief |
|---|---|
| **04 — Deterministic Outcome Grader** | Use Python assertions on actual DB state, required tool calls, correct amounts/ownership, approval interrupt and escalation ticket, with forbidden action checks that cannot be overridden by a judge. Demonstrate a plausible-looking response failing because state did not change. |
| **05 — Tool Trajectory Grader** | Compare expected tool sequences to actual ordered subsequences, allowing documented extra safe read calls but rejecting missing or disallowed actions. Test correct, reordered, repeated and unsafe traces; separate trajectory failure from text quality. |
| **06 — LLM-as-Judge and Human Calibration** | Create structured 1–5 rubric for goal resolution, policy adherence, honesty and tone with reasons. Hand-label 20 transcripts, compare exact and ±1 agreement against a fixed judge and refine anchors without using the judge as sole authority for safety. |
| **07 — Repeated-Run Reliability and Report** | Calculate pass@1 and pass^3 (all three runs pass), category scores, failures by grader, cost and latency. Save results.jsonl and report.md with sanitized examples, explicit denominators and comparison across agent versions; diagnose flaky scenarios. |

## Regression gates and delivery

| Mini-project | Build brief |
|---|---|
| **08 — CI Smoke Evaluation Gate** | Configure a GitHub pull_request workflow executing ten fixture/smoke cases k=1 under versioned eval_thresholds.yaml (e.g., ≥90% pass and zero forbidden actions). Use least-privilege workflow, publish summary and fail on threshold or runner error; no real sensitive transactions. |
| **09 — Regression Demonstration and Failure Triage** | Introduce a controlled bad fixture/branch that fails an approval expectation and prove CI reports the failing scenario; restore valid behavior. Execute 40×3 full harness, classify failures as agent, simulator or grader and repair the highest-priority defect before re-evaluating. |
| **10 — Reusable Agent Evaluation Harness (Day 17 Integration)** | Package dataset, user simulation, isolated runner, deterministic/trajectory/LLM graders, calibrated reliability report and CI gate for Day 10. Provide a reusable adapter for later agents, actual results and a regression demo rather than fabricated passes. |
