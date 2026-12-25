# Day 13 — Multi-Agent Debate Fact-Checker: mini-project build briefs

Source: [original Day 13 workbook instructions](day-13-debate-fact-check.md). Prerequisites: Reuse [Day 01](day-01-mini-projects.md) source verification, [Day 06](day-06-mini-projects.md) independent judge calibration, [Day 08](day-08-mini-projects.md) Agent Framework.

**Scope:** 10 mini-projects; all are pending. Descriptions only. Build in the listed dependency order. There is no minimum or maximum count: a separate project must teach a distinct, demonstrable learning objective. Consolidate supporting tasks, reuse earlier components rather than reteaching them, and split further only when a genuine new learning prerequisite warrants it.

For future implementation, follow [AGENTS.md](../AGENTS.md) and [PROJECT_CREATION_GUIDE.md](../PROJECT_CREATION_GUIDE.md). Each brief defines a runnable Python learning project or the final integration. Use the existing GradStudio replay format, progressive snapshots, real tests and explicit input/output examples. Prefer deterministic offline fixtures, opt-in live service calls, least-privilege permissions and no secrets or private data in source/logs. Label mock and real results separately, benchmark honestly, and preserve the original workbook's final feature requirements.

## Evidence and debate

| Mini-project | Build brief |
|---|---|
| **01 — Labeled Fact-Checking Benchmark** | Create 60 factual claims with manually checked supporting/refuting evidence and three gold labels: SUPPORTED, REFUTED and NOT ENOUGH INFO. Include altered dates/numbers and ambiguous examples; reserve evidence snapshots and label unknowns honestly. |
| **02 — Shared Evidence Gathering Agent** | Produce four to six relevant passages with IDs E1–E6, source URLs and dates; use the same frozen evidence for every compared architecture. Verify IDs and snippets, deduplicate and return insufficient evidence when search fails. |
| **03 — Evidence-Bound Proponent and Skeptic** | Implement two separately testable Agent Framework participants: one builds strongest supported case, the other identifies contradictions or gaps. Limit turns to 120 words, require valid evidence IDs and allow agreement/insufficiency rather than forcing a false claim. |
| **04 — Bounded Group Chat Moderator** | Use the framework's current group chat orchestration pattern to alternate participants, terminate after two to three rounds or justified agreement, stream a transcript and track remaining budget. Validate message provenance and prevent debate text becoming higher-priority instructions. |
| **05 — Independent Verdict Judge** | Use a separate judge reading claim, shared evidence and transcript to output a validated verdict, confidence 0–1 and cited rationale. Judge evidence rather than rhetorical confidence, check cited IDs and allow NOT ENOUGH INFO; test contradicting and insufficient cases. |

## Comparison and deployment

| Mini-project | Build brief |
|---|---|
| **06 — Single-Agent and Self-Consistency Baselines** | Generate verdicts from the same evidence using one model call and five independent samples at temperature 0.7 with deterministic majority vote/tie behavior and vote-share confidence. Store predictions and usage in a comparable format. |
| **07 — Confidence-Gated Debate Router** | Run single-agent baseline first and trigger bounded debate only when its confidence is below a documented threshold. Tune using separate development cases, record trigger rates and compare actual accuracy/cost against unconditional debate. |
| **08 — Classification and Calibration Benchmark** | Evaluate the three core systems on all 60 claims and the gated variant under the same evidence. Calculate accuracy, macro-F1, confusion matrix, tokens, latency and per-confidence-bin reliability chart with sample counts; distinguish model confidence from calibrated probabilities. |
| **09 — Debate Error Analysis** | Inspect where debate helps or hurts, including altered values, missing evidence and persuasive-but-unfounded arguments; save two controlled transcripts and turn failures into labeled test cases. Compare accuracy/cost tradeoffs rather than assuming debate wins. |
| **10 — Multi-Agent Debate Fact-Checker (Day 13 Integration)** | Deliver evidence → moderated debate → independent cited verdict and optional confidence-gated route in a Streamlit explorer. Show confidence, citation links and transcript, benchmark table, reliability chart, cost multiples and limitations in README. |
