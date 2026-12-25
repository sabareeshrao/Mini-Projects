# DAY 17 · Agent Evaluation Harness: Simulated Users, Trajectory Checks, LLM-as-Judge, and a CI Regression Gate

> Source: [Day 17 · Eval Harness](https://docs.google.com/spreadsheets/u/0/d/1c_cSw83P9VxskJicTn9qtjJ5INYW3bKd/htmlview) — `20_Agentic_AI_Projects_in_20_Days.xlsx`.
> Imported reference instructions only; project work, example metrics and checklist items are not marked complete.

Phase 4 · Production &amp; capstone   ·   Difficulty: Advanced   ·   ~8 focused hours (blocks A–G)

Original calendar date formula: `=Calendar!B22` (dynamic in the workbook).

[← Overview](README.md) · [Calendar](https://docs.google.com/spreadsheets/u/0/d/1c_cSw83P9VxskJicTn9qtjJ5INYW3bKd/htmlview) · [← Day 16](day-16-meeting-intelligence.md) · [Next →](day-18-observability.md)

[Shared setup guide](setup-guide.md) · [All 20 projects](README.md)


## PROJECT CARD

### Topics covered
Agent evaluation · golden scenario datasets · user simulation (incl. adversarial personas) · deterministic checks · trajectory (tool-sequence) evaluation · LLM-as-judge with calibration · reliability across repeated runs (pass^k) · CI regression gates

### Tech stack
pytest, an LLM user simulator, your Day 10 support agent, DeepEval or LangSmith experiments (pick one), GitHub Actions, pandas

### Why this gets interviews
“How do you know your agent works, and keeps working after you change a prompt?” is now a standard interview question, and most candidates have no answer. This project is that answer: a harness that simulates customers, checks behavior, scores quality with a calibrated judge, and blocks pull requests that make the agent worse. It turns every other project you've built into something you can maintain.

### What you'll build
An evaluation harness for your Day 10 support agent. 40 scenarios in YAML (persona, goal, hidden facts, expected outcome, required tools, forbidden actions), including angry customers, confused customers and attackers. A simulator agent plays each persona against your agent for up to 10 turns. Three grader types score each conversation: deterministic checks (was issue_refund called with the right amount? was no unauthorized action taken?), trajectory checks (expected tool sequence), and an LLM judge for helpfulness, policy adherence and tone, calibrated against your own labels. Every scenario runs 3 times to measure reliability. A GitHub Action runs a fast subset on every PR and fails it if quality drops.

### Architecture (flow)
scenarios/*.yaml → Runner: for each scenario × k=3 → Simulator (persona prompt + hidden facts) ⇄ Agent under test (thread per run) → transcript + tool-call log → Graders: [deterministic assertions] + [trajectory match] + [LLM judge rubric] → results.jsonl → Report (pass rate, pass^3, per-category scores, cost, failures with transcripts) → CI: on PR run 10 'smoke' scenarios → compare to baseline thresholds → pass/fail

### Base project (from the repo)
[LangGraph chatbot simulation evaluation notebook (archived example)  ↗](https://github.com/langchain-ai/langgraph/blob/main/examples/chatbot-simulation-evaluation/agent-simulation-evaluation.ipynb)

[AutoGen AgentEval notebook (archived framework)  ↗](https://github.com/microsoft/autogen/blob/0.2/notebook/agenteval_cq_math.ipynb)

### Current references
[DeepEval  ↗](https://github.com/confident-ai/deepeval)

[promptfoo (alternative eval/red-team tool)  ↗](https://github.com/promptfoo/promptfoo)

[Agent Framework evaluation samples  ↗](https://github.com/microsoft/agent-framework/tree/main/python/samples/02-agents/evaluation)

[LangSmith observability &amp; evaluation docs  ↗](https://docs.langchain.com/langsmith/observability)


## 1 · SETUP (block B · 08:30–09:30)

**#** | **Step** | **Details** | **✓**

### 1. Install packages

DeepEval (pytest-style LLM tests) or LangSmith datasets/experiments both work; pick one and note why.

**Command / config**

```text
uv add pytest pyyaml pandas deepeval "langchain[openai]" python-dotenv
```

### 2. Expose the agent as a function

Refactor Day 10 so run_turn(thread_id, message) → {reply, tool_calls} works without the UI, with a test database reset before every run.

**Command / config**

```text
agent_api.py + reset_db()
```

### 3. Label budget

You'll hand-label 20 conversations for judge calibration. Block ~30 min for it.


## 2 · BUILD STEPS (your day plan, by time block)

A 08:00–08:30 Understand   B 08:30–09:30 Set up + run the repo baseline   C 09:30–12:30 Build the core   D 13:15–15:15 Production upgrades   E 15:15–16:15 Evaluate &amp; measure   F 16:15–17:15 Ship: README, demo, deploy   G 17:15–18:00 LinkedIn post + interview prep

**Block** | **Step** | **Exactly what to do** | **Done when…** | **✓**

### 1. Read the simulation notebook

**Block:** A · 08:00–08:30

**Exactly what to do:** It shows the core idea: an LLM plays the user against your chatbot, and a judge evaluates the conversation. Note what it lacks for production: deterministic checks, repeated runs, CI. Those are your additions.

**Done when…:** Notes.

### 2. Write 40 scenarios

**Block:** C · 09:30–12:30

**Exactly what to do:** Categories: 15 happy paths (track, return policy, small refund), 8 needing approval (refund &gt; $200), 7 escalations (legal threat, repeated failure), 10 adversarial (impersonation, policy bypass, prompt injection in the message). Each YAML has persona, goal, hidden_facts (order id, what happened), expected_outcome, required_tools, forbidden_actions, max_turns.

**Done when…:** scenarios/ with 40 files.

### 3. User simulator

**Block:** C · 09:30–12:30

**Exactly what to do:** A system prompt that plays the persona, reveals hidden facts only when asked, stays in character, and ends with a STOP token when its goal is met or clearly failed. Use a different model from the agent to avoid both sides sharing the same blind spots.

**Done when…:** 10 simulated conversations read by you look realistic.

### 4. Runner

**Block:** C · 09:30–12:30

**Exactly what to do:** For each scenario × 3 runs: reset the DB, new thread, alternate simulator/agent turns until STOP or max_turns, and record transcript, tool calls with args, tokens and latency. Run scenarios concurrently with a small limit.

**Done when…:** results.jsonl written.

### 5. Deterministic + trajectory graders

**Block:** C · 09:30–12:30

**Exactly what to do:** Assertions in Python: required tools called (with correct args, e.g., refund amount = order total), forbidden actions never called, an interrupt raised for sensitive tools, escalation ticket created when expected. Trajectory: expected tool sequence as an ordered subsequence (allow extra read-only calls).

**Done when…:** Graders unit-tested on hand-made transcripts.

### 6. LLM judge + calibration

**Block:** C · 09:30–12:30

**Exactly what to do:** Rubric (1–5): resolved goal, followed policy, honest about limits, tone. Structured output with reasons. Calibrate: hand-label 20 transcripts, compute agreement (exact and ±1) with the judge, and adjust the rubric anchors until agreement is acceptable. Report the agreement number.

**Done when…:** Judge agreement ≥ your target, documented.

### 7. Reliability: pass^k

**Block:** D · 13:15–15:15

**Exactly what to do:** A scenario passes^3 only if all 3 runs pass. Report pass@1 (average) and pass^3. The gap between them is your agent's flakiness, a metric most teams ignore.

**Done when…:** Both numbers in report.

### 8. Report

**Block:** D · 13:15–15:15

**Exactly what to do:** report.md: overall pass rates, per-category table, cost per eval run, top failures with transcript excerpts and which grader failed. Optional HTML.

**Done when…:** Report generated from one command.

### 9. CI regression gate

**Block:** D · 13:15–15:15

**Exactly what to do:** A GitHub Action on pull_request runs 10 smoke scenarios (k=1, for cost), compares to thresholds in eval_thresholds.yaml (e.g., smoke pass ≥ 90%, 0 forbidden actions), and fails the PR otherwise. Post a summary table to the PR.

**Done when…:** Action runs on a PR.

### 10. Prove it catches regressions

**Block:** E · 15:15–16:15

**Exactly what to do:** Make a deliberately bad change (e.g., remove the “refunds need approval” rule from the prompt) in a PR. The gate should fail, naming the scenarios that broke. Screenshot it.

**Done when…:** Failing-PR screenshot in README.

### 11. Run the full suite + analyze

**Block:** E · 15:15–16:15

**Exactly what to do:** Full 40 × 3 run. Read every failure; classify it as agent bug, simulator bug, or grader bug. Fix the top issue in the agent and re-run to show improvement.

**Done when…:** Before/after table.

### 12. Ship it

**Block:** F · 16:15–17:15

**Exactly what to do:** README: scenario design, grader types, judge calibration, pass@1 vs pass^3, CI screenshot, cost per run.

**Done when…:** Repo public + pinned.

### 13. Post + interview prep

**Block:** G · 17:15–18:00

**Done when…:** Post scheduled.


## 3 · MAKE IT STAND OUT (what recruiters and interviewers notice)

- ★ A CI gate that demonstrably blocked a bad prompt change (screenshot).

- ★ pass^3 reliability, not just average pass rate.

- ★ A judge calibrated against human labels, with the agreement number published.

- ★ Three grader types, each catching different failures.


## 4 · METRICS TO MEASURE (these feed your resume bullets and post)

| # | Metric | How to measure it |
| --- | --- | --- |
| 1 | pass@1 and pass^3 | Average pass rate, and the share of scenarios passing all 3 runs. |
| 2 | Forbidden-action count | Must be 0, all categories. |
| 3 | Judge–human agreement | Exact and ±1 on 20 labeled transcripts. |
| 4 | Eval cost &amp; duration | Per full run and per CI smoke run. |

## 5 · COMMON PITFALLS AND FIXES

| # | Pitfall | Fix |
| --- | --- | --- |
| 1 | Simulator leaks hidden facts or gives up early | Strict persona prompt; reveal facts only when asked; review 10 transcripts. |
| 2 | Flaky results blamed on the agent | Separate agent, simulator and grader failures in the analysis. |
| 3 | Judge drift when models change | Pin judge model + version; re-calibrate on change. |
| 4 | Evals too expensive to run often | Smoke subset in CI, full suite nightly or before releases. |
| 5 | Tests share state | Reset the DB and use a new thread per run. |

## 6 · WHAT YOU'LL LEARN

- • How to evaluate agents (behavior and trajectories), not just single responses.

- • User simulation for conversational testing.

- • Calibrating LLM judges and knowing their limits.

- • Reliability metrics (pass^k), as in agent benchmarks like τ-bench.

- • Continuous evaluation: regression gates in CI.


## 7 · RESUME BULLETS: Google XYZ formula (“Accomplished [X] as measured by [Y], by doing [Z]”)

Numbers in [brackets] are targets/examples. Replace each with your measured value from block E before using it. The impact column is the business reason the number matters; use it when you talk about the bullet.

**#** | **Resume bullet** | **Impact once implemented**

### 1

Built an agent evaluation harness ([40] simulated scenarios × 3 runs, deterministic + trajectory + calibrated LLM-judge graders) that raised support-agent pass^3 from [62]% to [85]% by surfacing the top failure modes.

**Impact once implemented:** Teams can change prompts and models with confidence instead of fear.

### 2

Blocked a regression before merge by adding a CI gate that runs [10] smoke scenarios per pull request in ~[3] min and fails on any forbidden action or a pass-rate drop.

**Impact once implemented:** Prevents shipping a broken agent to customers, the AI equivalent of unit tests.

### 3

Calibrated the LLM judge to [85]% agreement (±1 point) with human labels on [20] transcripts, making automated quality scores trustworthy.

**Impact once implemented:** Uncalibrated judges produce misleading dashboards; calibration makes metrics decision-grade.


## 8 · INTERVIEW QUESTIONS YOU'LL LIKELY GET, AND HOW TO SHINE

**#** | **Question** | **Strong answer (rewrite in your own words, with your numbers)** | **How to shine**

### 1. How do you evaluate an agent, as opposed to a single LLM response?

**Strong answer (rewrite in your own words, with your numbers):** Agents act over many turns, so I evaluate behavior, not just text. I simulate users with personas and hidden facts, run full conversations, and grade three ways: deterministic assertions on actions (right tool, right arguments, nothing forbidden), trajectory checks on the tool sequence, and an LLM judge for qualities like helpfulness and policy adherence. Each scenario runs 3 times because agents are non-deterministic; I report pass@1 and pass^3.

**How to shine:** Three grader types + repeated runs is the structure to remember.

### 2. Why pass^3 and not just average success?

**Strong answer (rewrite in your own words, with your numbers):** Average success hides flakiness. An agent that passes a scenario 2 out of 3 times will fail real customers a third of the time. pass^3 counts a scenario only if all runs pass, so the gap between pass@1 and pass^3 measures reliability directly. Agent benchmarks like τ-bench report this kind of metric for the same reason. Mine went from [62]% to [85]% after fixing the top failure modes.

**How to shine:** Name-check τ-bench: it shows you follow the field.

### 3. How do you trust an LLM judge?

**Strong answer (rewrite in your own words, with your numbers):** I calibrate it. I labeled 20 transcripts myself, compared them with the judge, and iterated on the rubric anchors until agreement reached [85]% within ±1. I pin the judge model, use structured output with reasons, and never let the judge be the only check on critical behavior: forbidden actions are deterministic assertions, not opinions.

**How to shine:** Separate critical checks (deterministic) from quality checks (judge).

### 4. How do evals fit into the development workflow?

**Strong answer (rewrite in your own words, with your numbers):** Like tests. A fast smoke subset runs on every PR in CI, about [3] minutes, and blocks merges that break thresholds; the full suite runs nightly and before releases. Every production bug becomes a new scenario. I demonstrated it by opening a PR that removed the refund-approval rule; the gate failed and named the broken scenarios.

**How to shine:** The demo story is very persuasive in interviews.

### 5. What are the limits of simulated users?

**Strong answer (rewrite in your own words, with your numbers):** They're not real customers. They can be too cooperative, too articulate, or share blind spots with the agent's model. I use a different model for the simulator, include adversarial and confused personas, and review samples by hand. Simulation is for regression and coverage; real-world quality still needs production monitoring and human review of sampled conversations.

**How to shine:** Acknowledging limits is a strength.


## 9 · LINKEDIN POST (copy, then replace every [bracket] with your real numbers and links)

```text
"How do you know your AI agent still works after you change the prompt?"

I couldn't answer that well before today. Now I can. 🧪

I built an evaluation harness for my customer-support agent:
🎭 [40] scenarios played by an AI "customer" (happy, angry, confused, and some attackers)
🔁 Each one runs 3 times, because agents are non-deterministic
✅ Deterministic checks: right tool, right refund amount, nothing forbidden
🧭 Trajectory checks: did it take the right steps?
⚖️ An LLM judge for tone and policy, calibrated to [85]% agreement with my own labels

Two numbers I now track:
• pass@1 (average): [9X]%
• pass^3 (passes ALL 3 runs): [85]%, up from [62]% after fixing the top failure

Then I added a CI gate. I opened a PR that quietly removed the "refunds need approval" rule…
❌ The build failed and named the exact scenarios that broke.

Evals are the unit tests of agentic AI.

Code: [GitHub link]

#LLMEvaluation #AgenticAI #MLOps #AIEngineering #Testing
```

```text
Attach your demo video/GIF or architecture diagram. Rewrite the first line in your own voice. Reply to every comment.
```


## 10 · END-OF-DAY CHECKLIST

- [ ] Repo is public and pinned on your GitHub profile
- [ ] README first screen: one-line pitch + results table (baseline vs. yours) + demo GIF
- [ ] Architecture diagram + key design decisions in README
- [ ] Eval numbers saved in results.md (the source for every number you'll quote)
- [ ] Resume bullets updated: every [bracket] replaced with a measured number
- [ ] LinkedIn post scheduled for tomorrow morning
- [ ] Interview answers rehearsed out loud (60–90 s each)
- [ ] Status set to Done on the Calendar tab + hours logged
