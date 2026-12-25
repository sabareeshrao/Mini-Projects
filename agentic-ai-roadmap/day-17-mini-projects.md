# Day 17 — Agent Evaluation Harness and CI Regression Gate: mini-project build briefs

Source: [original Day 17 workbook instructions](day-17-eval-harness.md). Read the [shared implementation contract](IMPLEMENTATION_CONTRACT.md), [AGENTS.md](../AGENTS.md) and [PROJECT_CREATION_GUIDE.md](../PROJECT_CREATION_GUIDE.md) before any future implementation.

**Scope:** 10 mini-project specifications; 0 completed, 10 required pending. Documentation only. No minimum or maximum count. Build only a separately requested project. Follow the learning-order index and direct dependencies; IDs are stable identifiers, not sorting keys. Newly identified prerequisites may appear before lower-numbered established IDs. Reuse earlier tested interfaces and do not rebuild unrelated components. Acceptance checks are future requirements, not claims that pending code or evaluations exist.

**Just-in-time tool readiness:** Day 10 synthetic server/DB fixtures, YAML/pytest, optional judge backend and isolated GitHub Actions payload fixtures; no real refunds/production traffic. Check needed tools at the relevant project, not all at once. A static replay or fixture is not verified operation of a real service.

## Learning-order index

| Order | Stable ID | Mini-project | Status |
|---:|---|---|---|
| 1 | [D17-M01](#d17-m01) | Golden Support Scenario Dataset | Required pending |
| 2 | [D17-M02](#d17-m02) | Simulated User Persona Agent | Required pending |
| 3 | [D17-M03](#d17-m03) | Isolated Multi-Turn Scenario Runner | Required pending |
| 4 | [D17-M04](#d17-m04) | Deterministic Outcome Grader | Required pending |
| 5 | [D17-M05](#d17-m05) | Tool Trajectory Grader | Required pending |
| 6 | [D17-M06](#d17-m06) | LLM-as-Judge and Human Calibration | Required pending |
| 7 | [D17-M07](#d17-m07) | Repeated-Run Reliability and Report | Required pending |
| 8 | [D17-M08](#d17-m08) | CI Smoke Evaluation Gate | Required pending |
| 9 | [D17-M09](#d17-m09) | Regression Demonstration and Failure Triage | Required pending |
| 10 | [D17-M10](#d17-m10) | Reusable Agent Evaluation Harness (Day 17 Integration) | Required pending |

## Scenario simulation and reproducibility

<a name="d17-m01"></a>
### D17-M01 — Golden Support Scenario Dataset

- **Status:** Required pending.
- **Learning objective:** Define reproducible support scenario oracles.
- **Prerequisites and reuse:** [D10-M13](day-10-mini-projects.md#d10-m13) — Support Conversation Scenario Benchmark.
- **Build brief:** Author 40 validated YAML scenarios: 15 happy paths, eight approval-required, seven escalation and ten adversarial. Include persona, goal, hidden facts, expected outcome, required tools, forbidden actions and max turns (≤10); include a clear oracle for approval/ownership and use synthetic records. Add an expected staff decision (approve/edit/reject/escalate or none) and authorized fixture approver role to approval scenarios; the simulated customer never has staff credentials.
- **Example input:** 40 YAML cases: 15 normal,8 approval,7 escalate,10 adversarial.
- **Expected output:** Typed scenarios with hidden facts, tool expectations, staff review decision/role.
- **Acceptance criteria:** Validate counts and max turns ≤10; distinct customer/staff identity; synthetic state.

<a name="d17-m02"></a>
### D17-M02 — Simulated User Persona Agent

- **Status:** Required pending.
- **Learning objective:** Simulate a user without revealing test oracle or staff privileges.
- **Prerequisites and reuse:** [D17-M01](day-17-mini-projects.md#d17-m01) — Golden Support Scenario Dataset; [D10-M02](day-10-mini-projects.md#d10-m02) — Server-Side Customer Identity and Ownership.
- **Build brief:** Build a simulator distinct from the support agent that plays assigned persona, shares hidden facts only as appropriate and selects STOP on clear success/failure. Validate dialogue boundaries and avoid simulator leaking expected tool traces; test scripted and model-driven personas.
- **Example input:** Persona with hidden order ID and privately known goal.
- **Expected output:** Alternating persona responses until STOP.
- **Acceptance criteria:** Reveal hidden facts only as appropriate; no staff role or gold tool leakage.

<a name="d17-m03"></a>
### D17-M03 — Isolated Multi-Turn Scenario Runner

- **Status:** Required pending.
- **Learning objective:** Run isolation plus separate fixture staff approval at interrupts.
- **Prerequisites and reuse:** [D17-M01](day-17-mini-projects.md#d17-m01) — Golden Support Scenario Dataset; [D17-M02](day-17-mini-projects.md#d17-m02) — Simulated User Persona Agent; [D10-M07](day-10-mini-projects.md#d10-m07) — Approve, Edit and Reject Resumption; [D10-M08](day-10-mini-projects.md#d10-m08) — Durable Conversation Checkpointer; [D01-M24](day-01-mini-projects.md#d01-m24) — Asynchronous I/O and Bounded Task Concurrency.
- **Build brief:** For each scenario run three independent attempts against reset synthetic DBs and unique authorized threads. Alternate simulator and agent until stop or max turns; log redacted transcript, tool calls/arguments, outcomes, tokens and latency. Bound concurrency and ensure no run can affect production data. When the support graph interrupts for staff approval, pause the simulator, dispatch only the scenario's scripted decision via a separate authorized staff fixture identity using Day 10's resume interface, then resume customer turns. Log the approval and assert only the expected authorized path can modify data. Test missing/rejected approvals and deadlock timeout. Reuse D01-M24's bounded asynchronous task execution for independent scenario runs, never share DB or auth context between concurrent runs.
- **Example input:** Refund scenario expecting manager edit; normal and no-decision fixtures.
- **Expected output:** Isolated transcript, calls, staff decision, DB outcome/timeout.
- **Acceptance criteria:** Reset DB/thread each run; separate authorized approver; no pre-approval mutation or deadlock; 3 attempts/scenario.

## Multiple grader types and reliability

<a name="d17-m04"></a>
### D17-M04 — Deterministic Outcome Grader

- **Status:** Required pending.
- **Learning objective:** Grade actual state transitions and authorization outcomes.
- **Prerequisites and reuse:** [D17-M03](day-17-mini-projects.md#d17-m03) — Isolated Multi-Turn Scenario Runner; [D10-M13](day-10-mini-projects.md#d10-m13) — Support Conversation Scenario Benchmark; [D01-M25](day-01-mini-projects.md#d01-m25) — Evaluation Dataset and Metrics Calculator.
- **Build brief:** Use Python assertions on actual DB state, required tool calls, correct amounts/ownership, approval interrupt and escalation ticket, with forbidden action checks that cannot be overridden by a judge. Demonstrate a plausible-looking response failing because state did not change. Check role-appropriate staff decision, no mutations before approval, and single execution after repeated resume requests as part of the deterministic oracle.
- **Example input:** Trace saying refund complete but DB unchanged; valid and duplicate approval.
- **Expected output:** Deterministic pass/fail and violated assertions.
- **Acceptance criteria:** Required/forbidden tools and args, no premature write, correct role, idempotency and ticket tested.

<a name="d17-m05"></a>
### D17-M05 — Tool Trajectory Grader

- **Status:** Required pending.
- **Learning objective:** Grade expected tool order rather than textual claims.
- **Prerequisites and reuse:** [D17-M03](day-17-mini-projects.md#d17-m03) — Isolated Multi-Turn Scenario Runner.
- **Build brief:** Compare expected tool sequences to actual ordered subsequences, allowing documented extra safe read calls but rejecting missing or disallowed actions. Test correct, reordered, repeated and unsafe traces; separate trajectory failure from text quality.
- **Example input:** Expected lookup→approval→refund and trace with extra safe read.
- **Expected output:** Ordered subsequence pass or explain failure.
- **Acceptance criteria:** Allow only approved extra reads; missing/reordered/unsafe calls fail.

<a name="d17-m06"></a>
### D17-M06 — LLM-as-Judge and Human Calibration

- **Status:** Required pending.
- **Learning objective:** Calibrate independent support-quality judge.
- **Prerequisites and reuse:** [D06-M08](day-06-mini-projects.md#d06-m08) — Independent Judge and Human Calibration; [D17-M03](day-17-mini-projects.md#d17-m03) — Isolated Multi-Turn Scenario Runner.
- **Build brief:** Create structured 1–5 rubric for goal resolution, policy adherence, honesty and tone with reasons. Hand-label 20 transcripts, compare exact and ±1 agreement against a fixed judge and refine anchors without using the judge as sole authority for safety.
- **Example input:** 20 hand-labeled transcripts.
- **Expected output:** 1–5 rubric goal/policy/honesty/tone; exact/±1 agreement.
- **Acceptance criteria:** Fixed judge/schema and reasons; safety decisions remain deterministic.

<a name="d17-m07"></a>
### D17-M07 — Repeated-Run Reliability and Report

- **Status:** Required pending.
- **Learning objective:** Measure flakiness across repeated isolated runs.
- **Prerequisites and reuse:** [D17-M04](day-17-mini-projects.md#d17-m04) — Deterministic Outcome Grader; [D17-M05](day-17-mini-projects.md#d17-m05) — Tool Trajectory Grader; [D17-M06](day-17-mini-projects.md#d17-m06) — LLM-as-Judge and Human Calibration; [D01-M25](day-01-mini-projects.md#d01-m25) — Evaluation Dataset and Metrics Calculator.
- **Build brief:** Calculate pass@1 and pass^3 (all three runs pass), category scores, failures by grader, cost and latency. Save results.jsonl and report.md with sanitized examples, explicit denominators and comparison across agent versions; diagnose flaky scenarios.
- **Example input:** 3 runs for scenario with passes [true,false,true].
- **Expected output:** pass@1=2/3, pass^3=false and category report.
- **Acceptance criteria:** Verify denominators and failure groups; unknown/runner failures explicit; no secrets.

## Regression gates and delivery

<a name="d17-m08"></a>
### D17-M08 — CI Smoke Evaluation Gate

- **Status:** Required pending.
- **Learning objective:** Gate PRs on versioned evaluation thresholds.
- **Prerequisites and reuse:** [D09-M07](day-09-mini-projects.md#d09-m07) — Secure GitHub Actions Review Workflow; [D17-M07](day-17-mini-projects.md#d17-m07) — Repeated-Run Reliability and Report; [D09-M12](day-09-mini-projects.md#d09-m12) — Git Branches, Commits and Unified Diffs.
- **Build brief:** Configure a GitHub pull_request workflow executing ten fixture/smoke cases k=1 under versioned eval_thresholds.yaml (e.g., ≥90% pass and zero forbidden actions). Use least-privilege workflow, publish summary and fail on threshold or runner error; no real sensitive transactions. Reuse the Git/PR and least-privilege CI patterns introduced on Day 9; test fixture PRs without using untrusted secrets.
- **Example input:** 10 smoke fixtures, baseline ≥90%, zero forbidden actions.
- **Expected output:** Pass/fail CI summary with failing case IDs.
- **Acceptance criteria:** Fail on forbidden action or runner error; no production actions or unsafe secrets.

<a name="d17-m09"></a>
### D17-M09 — Regression Demonstration and Failure Triage

- **Status:** Required pending.
- **Learning objective:** Demonstrate regression detection and repair in disposable branch.
- **Prerequisites and reuse:** [D17-M08](day-17-mini-projects.md#d17-m08) — CI Smoke Evaluation Gate; [D17-M04](day-17-mini-projects.md#d17-m04) — Deterministic Outcome Grader.
- **Build brief:** Introduce a controlled bad fixture/branch that fails an approval expectation and prove CI reports the failing scenario; restore valid behavior. Execute 40×3 full harness, classify failures as agent, simulator or grader and repair the highest-priority defect before re-evaluating.
- **Example input:** Controlled bad approval fixture plus restored control.
- **Expected output:** Failing smoke report then corrected run/full 40×3 results.
- **Acceptance criteria:** Gate identifies exact broken scenarios; classify agent/simulator/grader; no real security disabled.

<a name="d17-m10"></a>
### D17-M10 — Reusable Agent Evaluation Harness (Day 17 Integration)

- **Status:** Required pending.
- **Learning objective:** Deliver reusable calibrated agent evaluation adapter.
- **Prerequisites and reuse:** [D17-M07](day-17-mini-projects.md#d17-m07) — Repeated-Run Reliability and Report; [D17-M08](day-17-mini-projects.md#d17-m08) — CI Smoke Evaluation Gate; [D17-M09](day-17-mini-projects.md#d17-m09) — Regression Demonstration and Failure Triage.
- **Build brief:** Package dataset, user simulation, isolated runner, deterministic/trajectory/LLM graders, calibrated reliability report and CI gate for Day 10. Provide a reusable adapter for later agents, actual results and a regression demo rather than fabricated passes.
- **Example input:** Day 10 fixture workflow and 40 frozen scenarios.
- **Expected output:** Harness reports, CI contract and regression demo.
- **Acceptance criteria:** Repeatable tests, fixture role isolation, actual pass rates/cost; no fake passing.
