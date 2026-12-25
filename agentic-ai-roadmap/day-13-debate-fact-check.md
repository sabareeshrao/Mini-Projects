# DAY 13 · Multi-Agent Debate Fact-Checker (Microsoft Agent Framework Group Chat)

> Source: [Day 13 · Debate Fact-Check](https://docs.google.com/spreadsheets/u/0/d/1c_cSw83P9VxskJicTn9qtjJ5INYW3bKd/htmlview) — `20_Agentic_AI_Projects_in_20_Days.xlsx`.
> Imported reference instructions only; project work, example metrics and checklist items are not marked complete.

Phase 3 · Multi-agent systems   ·   Difficulty: Advanced   ·   ~8 focused hours (blocks A–G)

Original calendar date formula: `=Calendar!B18` (dynamic in the workbook).

[← Overview](README.md) · [Calendar](https://docs.google.com/spreadsheets/u/0/d/1c_cSw83P9VxskJicTn9qtjJ5INYW3bKd/htmlview) · [← Day 12](day-12-crewai-lead-flow.md) · [Next →](day-14-mcp-server.md)

[Shared setup guide](setup-guide.md) · [All 20 projects](README.md)


## PROJECT CARD

### Topics covered
Multi-agent debate · group-chat orchestration · judge agents · self-consistency baseline · accuracy, macro-F1 and calibration · cost multipliers · when debate helps or hurts

### Tech stack
Microsoft Agent Framework (Python; orchestrations: GroupChatBuilder), OpenAI-compatible models, Tavily, pandas, scikit-learn (metrics)

### Why this gets interviews
Debate is a well-known idea for reducing hallucination: agents argue, a judge decides. But it multiplies cost, and evidence on when it helps is mixed. Building it, then honestly measuring it against cheaper baselines, shows scientific thinking, which is exactly what research-leaning and senior AI interviews look for.

### What you'll build
Input: a factual claim (“The Eiffel Tower was completed in 1899”). An Evidence agent gathers search results. A Proponent argues the claim is supported, a Skeptic argues it isn't, for 2–3 rounds and citing only the evidence. A Judge outputs {verdict: SUPPORTED | REFUTED | NOT ENOUGH INFO, confidence, rationale}. You compare it against (a) a single agent with the same evidence and (b) self-consistency (5 samples, majority vote) on a labeled set of 60 claims.

### Architecture (flow)
Claim → Evidence agent (search → top passages with URLs) → GroupChat (orchestrator/moderator agent selects speakers): Proponent ⇄ Skeptic (2–3 rounds, must cite evidence IDs) → Judge (structured verdict + confidence) ║ Baselines: Single agent (same evidence) · Self-consistency (5 samples → vote) → Metrics: accuracy, macro-F1, calibration, tokens, latency

### Base project (from the repo)
[Repo agent: 20-multi-agent-debate  ↗](https://github.com/ashishpatel26/500-AI-Agents-Projects/tree/main/agents/20-multi-agent-debate)

[AutoGen group chat notebook (archived framework)  ↗](https://github.com/microsoft/autogen/blob/0.2/notebook/agentchat_groupchat.ipynb)

### Current references
[Agent Framework orchestration samples (group chat, incl. a debate example)  ↗](https://github.com/microsoft/agent-framework/tree/main/python/samples/03-workflows/orchestrations)

[Microsoft Agent Framework  ↗](https://github.com/microsoft/agent-framework)


## 1 · SETUP (block B · 08:30–09:30)

**#** | **Step** | **Details** | **✓**

### 1. Install packages

Group chat orchestration ships with Agent Framework (the orchestrations README shows GroupChatBuilder).

**Command / config**

```text
uv add agent-framework tavily-python pandas scikit-learn matplotlib python-dotenv
```

### 2. Keys

—

**Command / config**

```text
OPENAI_API_KEY=...
OPENAI_MODEL=<model>
TAVILY_API_KEY=...
```

### 3. Build the labeled claim set

60 claims: 20 true (from Wikipedia facts), 20 subtly altered to false (change a date, number or name), 20 not verifiable from public sources. Record the gold label and a source. Public benchmarks like FEVER exist; mention them, but your own set keeps today's scope small.

**Command / config**

```text
evals/claims.csv  # claim, label, source
```

### 4. Run the repo baseline

Run 20-multi-agent-debate on 3 topics to see the plain debate + judge pattern.

**Command / config**

```text
cd 500-AI-Agents-Projects/agents/20-multi-agent-debate && pip install -r requirements.txt && python agent.py
```


## 2 · BUILD STEPS (your day plan, by time block)

A 08:00–08:30 Understand   B 08:30–09:30 Set up + run the repo baseline   C 09:30–12:30 Build the core   D 13:15–15:15 Production upgrades   E 15:15–16:15 Evaluate &amp; measure   F 16:15–17:15 Ship: README, demo, deploy   G 17:15–18:00 LinkedIn post + interview prep

**Block** | **Step** | **Exactly what to do** | **Done when…** | **✓**

### 1. Study the debate sample

**Block:** A · 08:00–08:30

**Exactly what to do:** Open group_chat_philosophical_debate.py in the orchestrations folder: note how participants are Agent objects, how an orchestrator agent selects speakers, and how a termination condition ends the chat. Your version replaces philosophy with evidence-bound fact-checking.

**Done when…:** Notes on GroupChatBuilder params.

### 2. Evidence agent

**Block:** C · 09:30–12:30

**Exactly what to do:** A search tool plus an Agent that returns 4–6 passages with IDs [E1]…[E6] and URLs. All debaters see the same evidence block; arguments must cite IDs. That ties the debate to sources instead of model memory.

**Done when…:** Evidence blocks for 5 claims.

### 3. Debaters

**Block:** C · 09:30–12:30

**Exactly what to do:** Proponent: build the strongest case that the evidence supports the claim. Skeptic: find contradictions, missing support, or alterations (dates, numbers, names). Both: cite evidence IDs; if the evidence is insufficient, say so. Keep turns short (≤120 words).

**Done when…:** Transcripts cite evidence IDs.

### 4. Group chat orchestration

**Block:** C · 09:30–12:30

**Exactly what to do:** Use GroupChatBuilder(participants=[proponent, skeptic], orchestrator_agent=moderator, termination_condition=...) where the moderator alternates speakers and ends after 2–3 rounds or when both agree. Stream the transcript.

**Done when…:** A full debate runs end to end.

### 5. Judge

**Block:** C · 09:30–12:30

**Exactly what to do:** Separate Agent (ideally a stronger model) reading claim + evidence + transcript. Output verdict, confidence 0–1, and a rationale citing evidence IDs. Tell the judge to decide on evidence, not on which debater sounded more confident.

**Done when…:** Structured verdicts for 10 claims.

### 6. Baselines

**Block:** C · 09:30–12:30

**Exactly what to do:** Single agent: same evidence, one call, same output schema. Self-consistency: 5 samples at temperature 0.7, majority vote, confidence = vote share.

**Done when…:** All 3 systems run on 10 claims.

### 7. Cost-aware hybrid

**Block:** D · 13:15–15:15

**Exactly what to do:** Use the cheap single agent first and trigger a debate only when its confidence is below a threshold. Measure accuracy and cost again; this is usually the most production-worthy setup.

**Done when…:** Hybrid row added to the table.

### 8. Small UI

**Block:** D · 13:15–15:15

**Exactly what to do:** Streamlit: enter a claim, watch evidence → debate → verdict with confidence.

**Done when…:** Demo recorded.

### 9. Full evaluation

**Block:** E · 15:15–16:15

**Exactly what to do:** Run all 60 claims × 3 systems. Compute accuracy, macro-F1 (scikit-learn), a per-class confusion matrix, tokens and latency per claim, and calibration: bucket confidence (0.5–0.6, …, 0.9–1.0) and compare with actual accuracy per bucket (reliability chart).

**Done when…:** Results table + reliability chart.

### 10. Error analysis

**Block:** E · 15:15–16:15

**Exactly what to do:** Where did debate beat the single agent? (Often altered numbers and dates, because the skeptic is told to hunt for them.) Where did it lose? (E.g., the judge swayed by confident arguments, or both agents converging on a wrong answer.) Quote 2 transcripts in the README.

**Done when…:** 2 annotated transcripts.

### 11. Ship it

**Block:** F · 16:15–17:15

**Exactly what to do:** README: setup, results table (accuracy, F1, cost multiple), reliability chart, error analysis, and a clear conclusion on when debate is worth it.

**Done when…:** Repo public + pinned.

### 12. Post + interview prep

**Block:** G · 17:15–18:00

**Done when…:** Post scheduled.


## 3 · MAKE IT STAND OUT (what recruiters and interviewers notice)

- ★ Honest comparison against two cheaper baselines, including self-consistency.

- ★ A calibration (reliability) chart. Rare in portfolios and very impressive.

- ★ A confidence-triggered hybrid that gets most of the accuracy at a fraction of the cost.

- ★ Debaters forced to cite shared evidence IDs, which grounds the debate.


## 4 · METRICS TO MEASURE (these feed your resume bullets and post)

| # | Metric | How to measure it |
| --- | --- | --- |
| 1 | Accuracy / macro-F1 | Over 60 labeled claims, 3 classes. |
| 2 | Calibration | Accuracy per confidence bucket; optional Brier score. |
| 3 | Cost multiple | Tokens per claim relative to the single agent. |
| 4 | Hybrid efficiency | Accuracy retained vs. % of claims that needed a debate. |

## 5 · COMMON PITFALLS AND FIXES

| # | Pitfall | Fix |
| --- | --- | --- |
| 1 | Judge rewards confident rhetoric | Instruct it to decide on evidence IDs; check its rationales. |
| 2 | Debaters agree too fast (sycophancy) | Give the skeptic an explicit adversarial mandate and checklist (dates, numbers, names). |
| 3 | NOT ENOUGH INFO class collapses | Include it in prompts and metrics; report per-class F1. |
| 4 | Costs explode | Short turns, 2–3 rounds, and the hybrid trigger. |

## 6 · WHAT YOU'LL LEARN

- • Group-chat orchestration in Microsoft Agent Framework.

- • Debate, judge and self-consistency as reliability techniques, and their costs.

- • Classification metrics beyond accuracy: macro-F1, confusion matrices, calibration.

- • Designing cost-aware hybrids (escalate to expensive methods only when needed).

- • Writing up negative or mixed results honestly.


## 7 · RESUME BULLETS: Google XYZ formula (“Accomplished [X] as measured by [Y], by doing [Z]”)

Numbers in [brackets] are targets/examples. Replace each with your measured value from block E before using it. The impact column is the business reason the number matters; use it when you talk about the bullet.

**#** | **Resume bullet** | **Impact once implemented**

### 1

Improved fact-check macro-F1 from [0.71] to [0.80] on [60] labeled claims by building a Microsoft Agent Framework group chat in which evidence-bound proponent and skeptic agents debate before a judge agent rules.

**Impact once implemented:** More reliable automated fact-checking for content, compliance and research teams.

### 2

Retained [95]% of debate accuracy at [35]% of its cost by triggering debates only when a single-agent verdict's confidence fell below [0.7].

**Impact once implemented:** Shows you can turn an expensive research technique into a production-viable design.

### 3

Quantified calibration (reliability chart, Brier [0.1x]) and per-class errors, showing debate mainly fixed altered numbers and dates while adding [5]× tokens per claim.

**Impact once implemented:** Evidence-based reporting on when a technique is worth it is what senior teams need.


## 8 · INTERVIEW QUESTIONS YOU'LL LIKELY GET, AND HOW TO SHINE

**#** | **Question** | **Strong answer (rewrite in your own words, with your numbers)** | **How to shine**

### 1. Does multi-agent debate actually improve accuracy?

**Strong answer (rewrite in your own words, with your numbers):** In my experiment, modestly, and not everywhere. Macro-F1 went from [0.71] (single agent) to [0.80] (debate), with most gains on subtly altered claims, where the skeptic's checklist for dates and numbers caught changes the single agent missed. Self-consistency reached [0.76] at about half the debate's cost. Debate cost about [5]× the tokens. So it's worth it for high-stakes checks or low-confidence cases, which is why my final design is a hybrid.

**How to shine:** Nuanced and numeric beats enthusiastic.

### 2. What is calibration, and why did you measure it?

**Strong answer (rewrite in your own words, with your numbers):** A calibrated system's confidence matches its accuracy: of the verdicts it gives at 80% confidence, about 80% should be right. That matters because downstream decisions use confidence, like when to escalate to a human. I bucketed confidences and plotted accuracy per bucket. The single agent was overconfident at the top end; debate was [better/similar]. That's also what made the confidence-triggered hybrid possible.

**How to shine:** Explaining calibration simply is a strong signal.

### 3. What failure modes did you see in debate?

**Strong answer (rewrite in your own words, with your numbers):** Three. The judge sometimes favored the more confident-sounding debater, so I told it to rule on evidence IDs and checked its rationales. Debaters sometimes converged on the same wrong reading (sycophancy), so I gave the skeptic an explicit adversarial checklist. And “not enough info” claims were hard: agents tended to force a yes/no, so I tracked per-class F1 to keep that visible.

**How to shine:** Specific failure modes show you actually read transcripts.

### 4. How does group chat work in Agent Framework compared with AutoGen?

**Strong answer (rewrite in your own words, with your numbers):** Conceptually similar: participants are agents, an orchestrator decides who speaks next, and a termination condition ends the conversation. In Agent Framework it's built with GroupChatBuilder as part of its workflow and orchestration layer, alongside sequential, concurrent, handoff and Magentic patterns. I chose it because AutoGen is archived and Agent Framework is the maintained successor.

**How to shine:** Mentioning the other orchestration types shows breadth.

### 5. How would you productionize fact-checking?

**Strong answer (rewrite in your own words, with your numbers):** A cheap first pass on every claim, debate only for low-confidence or high-impact ones, and human review for the final “refuted” verdicts that will be published. I'd cache evidence per claim, log every transcript for audit, and keep growing the labeled set from human reviews to re-measure accuracy and calibration over time.

**How to shine:** Tiered pipeline + human review + continuous evaluation.


## 9 · LINKEDIN POST (copy, then replace every [bracket] with your real numbers and links)

```text
Can two AI agents arguing make a third AI agent more accurate? I tested it on [60] fact-checks. ⚖️

Setup (Microsoft Agent Framework group chat):
🔎 An Evidence agent gathers sources
🗣️ A Proponent and a Skeptic debate, and both must cite the evidence
👩‍⚖️ A Judge rules: Supported / Refuted / Not enough info, with a confidence score

Compared against two cheaper baselines:
• Single agent: macro-F1 [0.71]
• Self-consistency (5 samples + vote): [0.76]
• Debate: [0.80], but at ~[5]× the tokens

Where debate shined: claims with a quietly changed date or number. The Skeptic caught them.
Where it struggled: the Judge sometimes trusted the more confident-sounding agent.

My final design is a hybrid: a cheap single check first, debate only when confidence is low.
→ [95]% of the accuracy at [35]% of the cost.

I also plotted a calibration chart (does 80% confidence mean 80% correct?). Highly recommend it for any AI system that outputs a confidence.

Code + results: [GitHub link]

#MultiAgent #LLMEvaluation #AgenticAI #MicrosoftAgentFramework #AIEngineering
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
