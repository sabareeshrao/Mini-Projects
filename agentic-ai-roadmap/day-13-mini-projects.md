# Day 13 — Multi-Agent Debate Fact-Checker: mini-project build briefs

Source: [original Day 13 workbook instructions](day-13-debate-fact-check.md). Read the [shared implementation contract](IMPLEMENTATION_CONTRACT.md), [AGENTS.md](../AGENTS.md) and [PROJECT_CREATION_GUIDE.md](../PROJECT_CREATION_GUIDE.md) before any future implementation.

**Scope:** 10 mini-project specifications; 0 completed, 10 required pending. Documentation only. No minimum or maximum count. Build only a separately requested project. Follow the learning-order index and direct dependencies; IDs are stable identifiers, not sorting keys. Newly identified prerequisites may appear before lower-numbered established IDs. Reuse earlier tested interfaces and do not rebuild unrelated components. Acceptance checks are future requirements, not claims that pending code or evaluations exist.

**Just-in-time tool readiness:** Supported Microsoft Agent Framework orchestration/group-chat APIs, frozen evidence and classification metric helper; local fixture judges by default. Check needed tools at the relevant project, not all at once. A static replay or fixture is not verified operation of a real service.

## Learning-order index

| Order | Stable ID | Mini-project | Status |
|---:|---|---|---|
| 1 | [D13-M01](#d13-m01) | Labeled Fact-Checking Benchmark | Required pending |
| 2 | [D13-M02](#d13-m02) | Shared Evidence Gathering Agent | Required pending |
| 3 | [D13-M03](#d13-m03) | Evidence-Bound Proponent and Skeptic | Required pending |
| 4 | [D13-M04](#d13-m04) | Bounded Group Chat Moderator | Required pending |
| 5 | [D13-M05](#d13-m05) | Independent Verdict Judge | Required pending |
| 6 | [D13-M06](#d13-m06) | Single-Agent and Self-Consistency Baselines | Required pending |
| 7 | [D13-M07](#d13-m07) | Confidence-Gated Debate Router | Required pending |
| 8 | [D13-M08](#d13-m08) | Classification and Calibration Benchmark | Required pending |
| 9 | [D13-M09](#d13-m09) | Debate Error Analysis | Required pending |
| 10 | [D13-M10](#d13-m10) | Multi-Agent Debate Fact-Checker (Day 13 Integration) | Required pending |

## Evidence and debate

<a name="d13-m01"></a>
### D13-M01 — Labeled Fact-Checking Benchmark

- **Status:** Required pending.
- **Learning objective:** Prepare a balanced labeled claim evaluation dataset.
- **Prerequisites and reuse:** [D01-M18](day-01-mini-projects.md#d01-m18) — Research Baseline and Evaluation Harness; [D06-M08](day-06-mini-projects.md#d06-m08) — Independent Judge and Human Calibration.
- **Build brief:** Create 60 factual claims with manually checked supporting/refuting evidence and three gold labels: SUPPORTED, REFUTED and NOT ENOUGH INFO. Include altered dates/numbers and ambiguous examples; reserve evidence snapshots and label unknowns honestly.
- **Example input:** 60 claims including altered dates/values and insufficient evidence cases.
- **Expected output:** Gold supported/refuted/NEI labels and frozen source snapshots.
- **Acceptance criteria:** Each label justified; no answer leakage to simulated debaters.

<a name="d13-m02"></a>
### D13-M02 — Shared Evidence Gathering Agent

- **Status:** Required pending.
- **Learning objective:** Freeze common evidence for all verdict architectures.
- **Prerequisites and reuse:** [D01-M06](day-01-mini-projects.md#d01-m06) — Search Evidence Store and Stable Source Registry; [D01-M07](day-01-mini-projects.md#d01-m07) — Grounded Claim Extraction; [D13-M01](day-13-mini-projects.md#d13-m01) — Labeled Fact-Checking Benchmark.
- **Build brief:** Produce four to six relevant passages with IDs E1–E6, source URLs and dates; use the same frozen evidence for every compared architecture. Verify IDs and snippets, deduplicate and return insufficient evidence when search fails.
- **Example input:** Claim plus fixture search results including duplicates.
- **Expected output:** 4–6 evidence passages IDs E1–E6, URLs/dates or explicit insufficiency.
- **Acceptance criteria:** Verify exact snippets/ID; same snapshot across models.

<a name="d13-m03"></a>
### D13-M03 — Evidence-Bound Proponent and Skeptic

- **Status:** Required pending.
- **Learning objective:** Construct complementary evidence-bound debate roles.
- **Prerequisites and reuse:** [D13-M02](day-13-mini-projects.md#d13-m02) — Shared Evidence Gathering Agent; [D01-M14](day-01-mini-projects.md#d01-m14) — Semantic Citation Support Checker; [D08-M04](day-08-mini-projects.md#d08-m04) — Microsoft Agent Framework Tool Adapter; [D08-M12](day-08-mini-projects.md#d08-m12) — Microsoft Agent Framework Single-Agent Foundations.
- **Build brief:** Implement two separately testable Agent Framework participants: one builds strongest supported case, the other identifies contradictions or gaps. Limit turns to 120 words, require valid evidence IDs and allow agreement/insufficiency rather than forcing a false claim.
- **Example input:** Claim with contradictory and supporting passages.
- **Expected output:** Proponent and Skeptic arguments ≤120 words with E IDs.
- **Acceptance criteria:** No fabricated IDs; permit agreement/insufficient evidence; each role tested alone.

<a name="d13-m04"></a>
### D13-M04 — Bounded Group Chat Moderator

- **Status:** Required pending.
- **Learning objective:** Orchestrate bounded alternating debate turns.
- **Prerequisites and reuse:** [D13-M03](day-13-mini-projects.md#d13-m03) — Evidence-Bound Proponent and Skeptic; [D03-M09](day-03-mini-projects.md#d03-m09) — Bounded Adaptive RAG Graph and Path Tracing.
- **Build brief:** Use the framework's current group chat orchestration pattern to alternate participants, terminate after two to three rounds or justified agreement, stream a transcript and track remaining budget. Validate message provenance and prevent debate text becoming higher-priority instructions.
- **Example input:** Scripted proponent/skeptic turns with early agreement.
- **Expected output:** Streamed ordered transcript and terminal reason.
- **Acceptance criteria:** 2–3 round max; no untrusted turn overrides; validate stop.

<a name="d13-m05"></a>
### D13-M05 — Independent Verdict Judge

- **Status:** Required pending.
- **Learning objective:** Decide verdict based on evidence rather than rhetoric.
- **Prerequisites and reuse:** [D06-M08](day-06-mini-projects.md#d06-m08) — Independent Judge and Human Calibration; [D13-M02](day-13-mini-projects.md#d13-m02) — Shared Evidence Gathering Agent; [D13-M04](day-13-mini-projects.md#d13-m04) — Bounded Group Chat Moderator.
- **Build brief:** Use a separate judge reading claim, shared evidence and transcript to output a validated verdict, confidence 0–1 and cited rationale. Judge evidence rather than rhetorical confidence, check cited IDs and allow NOT ENOUGH INFO; test contradicting and insufficient cases.
- **Example input:** Claim, passages and transcript including confident false argument.
- **Expected output:** SUPPORTED/REFUTED/NOT ENOUGH INFO, confidence 0–1 and cited rationale.
- **Acceptance criteria:** Valid label and IDs; judge separate; contradictory/insufficient fixtures correct.

## Comparison and deployment

<a name="d13-m06"></a>
### D13-M06 — Single-Agent and Self-Consistency Baselines

- **Status:** Required pending.
- **Learning objective:** Implement fair single-agent and voting baselines.
- **Prerequisites and reuse:** [D13-M02](day-13-mini-projects.md#d13-m02) — Shared Evidence Gathering Agent; [D13-M05](day-13-mini-projects.md#d13-m05) — Independent Verdict Judge.
- **Build brief:** Generate verdicts from the same evidence using one model call and five independent samples at temperature 0.7 with deterministic majority vote/tie behavior and vote-share confidence. Store predictions and usage in a comparable format.
- **Example input:** Same evidence; one prediction and five simulated samples.
- **Expected output:** Single result and majority vote with share/tie policy.
- **Acceptance criteria:** No additional sources; deterministic tie handling; fixed temp settings recorded.

<a name="d13-m07"></a>
### D13-M07 — Confidence-Gated Debate Router

- **Status:** Required pending.
- **Learning objective:** Trigger costly debate only for uncertain cases.
- **Prerequisites and reuse:** [D13-M04](day-13-mini-projects.md#d13-m04) — Bounded Group Chat Moderator; [D13-M05](day-13-mini-projects.md#d13-m05) — Independent Verdict Judge; [D13-M06](day-13-mini-projects.md#d13-m06) — Single-Agent and Self-Consistency Baselines.
- **Build brief:** Run single-agent baseline first and trigger bounded debate only when its confidence is below a documented threshold. Tune using separate development cases, record trigger rates and compare actual accuracy/cost against unconditional debate.
- **Example input:** Baseline confidence .45 and .95; dev threshold .6.
- **Expected output:** Low route debates; high route keeps baseline.
- **Acceptance criteria:** Threshold from dev not heldout; trigger/cost logged; invalid confidence handled.

<a name="d13-m08"></a>
### D13-M08 — Classification and Calibration Benchmark

- **Status:** Required pending.
- **Learning objective:** Measure classification, calibration and cost across methods.
- **Prerequisites and reuse:** [D13-M01](day-13-mini-projects.md#d13-m01) — Labeled Fact-Checking Benchmark; [D13-M05](day-13-mini-projects.md#d13-m05) — Independent Verdict Judge; [D13-M06](day-13-mini-projects.md#d13-m06) — Single-Agent and Self-Consistency Baselines; [D13-M07](day-13-mini-projects.md#d13-m07) — Confidence-Gated Debate Router; [D01-M25](day-01-mini-projects.md#d01-m25) — Evaluation Dataset and Metrics Calculator.
- **Build brief:** Evaluate the three core systems on all 60 claims and the gated variant under the same evidence. Calculate accuracy, macro-F1, confusion matrix, tokens, latency and per-confidence-bin reliability chart with sample counts; distinguish model confidence from calibrated probabilities.
- **Example input:** 60 frozen claims × core systems and gated variant.
- **Expected output:** Accuracy, macro-F1, confusion matrix, reliability bins, usage.
- **Acceptance criteria:** Report bin sample counts and exact denominator; no calibration guarantee; same evidence.

<a name="d13-m09"></a>
### D13-M09 — Debate Error Analysis

- **Status:** Required pending.
- **Learning objective:** Diagnose observed debate errors and regression opportunities.
- **Prerequisites and reuse:** [D13-M08](day-13-mini-projects.md#d13-m08) — Classification and Calibration Benchmark.
- **Build brief:** Inspect where debate helps or hurts, including altered values, missing evidence and persuasive-but-unfounded arguments; save two controlled transcripts and turn failures into labeled test cases. Compare accuracy/cost tradeoffs rather than assuming debate wins.
- **Example input:** Single wins, debate wins and both-fail transcript fixtures.
- **Expected output:** Error taxonomy, two controlled excerpts and new tests.
- **Acceptance criteria:** Evidence/root cause checked; actual tradeoffs documented.

<a name="d13-m10"></a>
### D13-M10 — Multi-Agent Debate Fact-Checker (Day 13 Integration)

- **Status:** Required pending.
- **Learning objective:** Integrate evidence-to-verdict explorer.
- **Prerequisites and reuse:** [D01-M19](day-01-mini-projects.md#d01-m19) — Streaming Research Dashboard; [D13-M07](day-13-mini-projects.md#d13-m07) — Confidence-Gated Debate Router; [D13-M08](day-13-mini-projects.md#d13-m08) — Classification and Calibration Benchmark; [D13-M09](day-13-mini-projects.md#d13-m09) — Debate Error Analysis.
- **Build brief:** Deliver evidence → moderated debate → independent cited verdict and optional confidence-gated route in a Streamlit explorer. Show confidence, citation links and transcript, benchmark table, reliability chart, cost multiples and limitations in README.
- **Example input:** Claim altered date, missing evidence and gated run.
- **Expected output:** Evidence, debate trace, confidence/verdict and benchmark reports.
- **Acceptance criteria:** Check citations/stop/NEI and cost threshold; reuse client pattern; no false certainty.
