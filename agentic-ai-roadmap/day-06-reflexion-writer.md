# DAY 06 · Self-Critiquing Technical Writer (Reflection + Reflexion with Lesson Memory)

> Source: [Day 06 · Reflexion Writer](https://docs.google.com/spreadsheets/u/0/d/1c_cSw83P9VxskJicTn9qtjJ5INYW3bKd/htmlview) — `20_Agentic_AI_Projects_in_20_Days.xlsx`.
> Imported reference instructions only; project work, example metrics and checklist items are not marked complete.

Phase 2 · Reasoning patterns   ·   Difficulty: Intermediate   ·   ~8 focused hours (blocks A–G)

Original calendar date formula: `=Calendar!B11` (dynamic in the workbook).

[← Overview](README.md) · [Calendar](https://docs.google.com/spreadsheets/u/0/d/1c_cSw83P9VxskJicTn9qtjJ5INYW3bKd/htmlview) · [← Day 05](day-05-resume-matcher.md) · [Next →](day-07-plan-and-execute.md)

[Shared setup guide](setup-guide.md) · [All 20 projects](README.md)


## PROJECT CARD

### Topics covered
Reflection &amp; Reflexion · actor / critic / revisor roles · rubric-based critique · tool-grounded revision · stopping criteria · episodic “lessons learned” memory · measuring quality lift per iteration

### Tech stack
LangGraph, LangChain v1, Tavily search, Pydantic, a JSON or vector store for lesson memory, matplotlib

### Why this gets interviews
“Can the model check its own work?” comes up in almost every agent interview. Most candidates can describe reflection; very few can show a chart of how much it actually helped, where it stopped helping, and what it cost. You'll have that chart, plus the real Reflexion idea that most tutorials skip: lessons that carry over to future tasks.

### What you'll build
A writer that produces developer-docs-style answers (e.g., “Explain HNSW vs. IVF indexes to a backend engineer, with trade-offs”). An Actor drafts with search, a Critic scores it against a rubric and lists specific problems plus search queries to fix them, and a Revisor rewrites with new evidence. The loop stops when the score passes a threshold or after 3 rounds. After each task, the Critic's recurring complaints are saved as “lessons” and injected into future drafts, so the writer improves across tasks, not just within one.

### Architecture (flow)
Task → load top-k lessons from memory → Actor (draft + citations, may search) → Critic (structured: rubric scores 1–10 × 5 criteria, issues[], search_queries[]) → score ≥ 8 OR round = 3 → END │ else → run search_queries → Revisor (rewrite using new evidence + issue list) → Critic … → after END: Lesson extractor (generalizable lessons, deduped) → save to memory

### Base project (from the repo)
[LangGraph Reflexion notebook (archived example)  ↗](https://github.com/langchain-ai/langgraph/blob/main/examples/reflexion/reflexion.ipynb)

[LangGraph Reflection notebook (archived example)  ↗](https://github.com/langchain-ai/langgraph/blob/main/examples/reflection/reflection.ipynb)

### Current references
[Long-term memory (current LangChain docs)  ↗](https://docs.langchain.com/oss/python/langchain/long-term-memory)

[Tavily Python SDK  ↗](https://github.com/tavily-ai/tavily-python)


## 1 · SETUP (block B · 08:30–09:30)

**#** | **Step** | **Details** | **✓**

### 1. Install packages

—

**Command / config**

```text
uv add langgraph langchain "langchain[openai]" tavily-python pydantic matplotlib python-dotenv streamlit
```

### 2. Pick 20 writing tasks

Technical explainers in an area you know (databases, cloud, ML). You need to know the subject well enough to judge quality yourself.

**Command / config**

```text
evals/tasks.jsonl  # {task, audience, must_cover[]}
```

### 3. Decide your rubric

5 criteria scored 1–10: correctness, completeness (covers must_cover items), clarity for the audience, evidence/citations, concision. Write a one-line description of what 3, 6 and 9 look like for each.

**Command / config**

```text
rubric.md
```


## 2 · BUILD STEPS (your day plan, by time block)

A 08:00–08:30 Understand   B 08:30–09:30 Set up + run the repo baseline   C 09:30–12:30 Build the core   D 13:15–15:15 Production upgrades   E 15:15–16:15 Evaluate &amp; measure   F 16:15–17:15 Ship: README, demo, deploy   G 17:15–18:00 LinkedIn post + interview prep

**Block** | **Step** | **Exactly what to do** | **Done when…** | **✓**

### 1. Read both notebooks

**Block:** A · 08:00–08:30

**Exactly what to do:** Reflection is “critique and rewrite”. Reflexion adds grounding (the critic proposes searches) and memory of lessons across attempts. Note how the archived Reflexion notebook makes the critique structured. Then check the current long-term-memory docs for the store API you'll use.

**Done when…:** 1-paragraph summary of the difference in NOTES.md.

### 2. Actor node

**Block:** C · 09:30–12:30

**Exactly what to do:** Inputs: task, audience, retrieved lessons. Output: draft markdown with citations from at most 3 searches. Use a mid-size model here so improvement from critique is visible; a top model may ace round 1.

**Done when…:** Drafts for 3 tasks.

### 3. Critic node (structured)

**Block:** C · 09:30–12:30

**Exactly what to do:** Critique(scores: dict[criterion, int], issues: list[str], search_queries: list[str], overall: float). The prompt includes the rubric anchors. Make it specific: every issue must quote the sentence it refers to. Use a different model, or at least a different system prompt, than the Actor, since self-grading with an identical setup tends to be lenient.

**Done when…:** Critiques quote the draft.

### 4. Revisor node

**Block:** C · 09:30–12:30

**Exactly what to do:** Run the critic's search_queries, then rewrite the draft addressing each issue explicitly. Keep a changelog field (“Fixed: …”) for transparency; it's great in demos.

**Done when…:** Revisions reference specific fixes.

### 5. Stopping rule + loop guard

**Block:** C · 09:30–12:30

**Exactly what to do:** Stop when overall ≥ 8, when the score improves by less than 0.3 (diminishing returns), or at round 3. Store per-round scores in state.

**Done when…:** No run exceeds 3 rounds.

### 6. Lesson memory (the actual Reflexion part)

**Block:** D · 13:15–15:15

**Exactly what to do:** After each task, a Lesson-extractor turns repeated critic issues into general rules (“Always state when an index type needs training data”). Dedupe them by embedding similarity and save to a store (LangGraph store, or a JSON file plus embeddings). Before the next task, retrieve the top 5 relevant lessons into the Actor prompt.

**Done when…:** After 10 tasks you have 10–20 lessons, not 100 duplicates.

### 7. Independent judge for evaluation

**Block:** D · 13:15–15:15

**Exactly what to do:** Don't evaluate with the same Critic that drives the loop. Create a separate Judge prompt (ideally a different, stronger model) using the same rubric. Calibrate it: score 10 drafts yourself and check agreement.

**Done when…:** Judge agreement with you reported.

### 8. Small UI

**Block:** D · 13:15–15:15

**Exactly what to do:** Streamlit: enter a task and watch draft → critique → revision rounds side by side with a diff view (difflib) and scores.

**Done when…:** Demo recorded.

### 9. Experiment 1: within-task improvement

**Block:** E · 15:15–16:15

**Exactly what to do:** For 20 tasks, record judge scores at round 0, 1, 2 and 3, plus tokens per round. Plot mean score vs. round and cost vs. round in one chart. Expect most of the gain in round 1, which is a strong discussion point.

**Done when…:** Chart saved: score &amp; cost by round.

### 10. Experiment 2: cross-task learning

**Block:** E · 15:15–16:15

**Exactly what to do:** Run tasks 11–20 twice: with lessons memory off and on. Compare first-draft scores. This tests whether Reflexion's memory actually transfers.

**Done when…:** Memory on/off table.

### 11. Ship it

**Block:** F · 16:15–17:15

**Exactly what to do:** README: the two charts, rubric, judge calibration, cost per accepted answer, and when reflection isn't worth it.

**Done when…:** Repo public + pinned.

### 12. Post + interview prep

**Block:** G · 17:15–18:00

**Done when…:** Post scheduled.


## 3 · MAKE IT STAND OUT (what recruiters and interviewers notice)

- ★ A score-and-cost-per-round chart. It shows reflection has diminishing returns and you know where to stop.

- ★ An independent, calibrated judge, separate from the in-loop critic.

- ★ Cross-task lesson memory measured with an on/off experiment.

- ★ A changelog per revision, so improvements are visible and auditable.


## 4 · METRICS TO MEASURE (these feed your resume bullets and post)

| # | Metric | How to measure it |
| --- | --- | --- |
| 1 | Judge score by round | Mean rubric score at rounds 0–3 over 20 tasks. |
| 2 | Cost per round / per accepted answer | Tokens × price; cost to reach score ≥ 8. |
| 3 | First-draft lift from lessons | First-draft score with memory on minus memory off. |
| 4 | Judge–human agreement | On 10 drafts you scored. |

## 5 · COMMON PITFALLS AND FIXES

| # | Pitfall | Fix |
| --- | --- | --- |
| 1 | Critic is too nice (self-grading bias) | Different model or prompt for the critic; require quoted evidence for each issue. |
| 2 | Revisions get longer, not better | Concision is a rubric criterion; cap length. |
| 3 | Lesson memory fills with near-duplicates | Dedupe by similarity; keep it short; review weekly. |
| 4 | Evaluating with the in-loop critic | Use a separate judge, calibrated to your labels. |

## 6 · WHAT YOU'LL LEARN

- • Reflection vs. Reflexion, and when tool-grounded critique beats self-critique.

- • Designing rubrics and anchors that make LLM grading consistent.

- • Stopping criteria and the economics of iterative refinement.

- • Episodic memory: extracting, deduping and retrieving lessons.

- • Running clean experiments (ablations) on agent behaviors.


## 7 · RESUME BULLETS: Google XYZ formula (“Accomplished [X] as measured by [Y], by doing [Z]”)

Numbers in [brackets] are targets/examples. Replace each with your measured value from block E before using it. The impact column is the business reason the number matters; use it when you talk about the bullet.

**#** | **Resume bullet** | **Impact once implemented**

### 1

Raised average answer quality from [6.1] to [8.3]/10 (independent LLM judge, [85]% agreement with human scores) across [20] technical-writing tasks by building a LangGraph actor–critic–revisor loop with search-grounded revisions.

**Impact once implemented:** Fewer review cycles for docs and support teams; drafts arrive closer to publishable.

### 2

Identified that [80]% of the quality gain came in the first revision, and cut cost per accepted answer by [X]% by adding a diminishing-returns stopping rule.

**Impact once implemented:** Shows you optimize for value per dollar, not maximum iterations.

### 3

Improved first-draft scores by [+0.X] points through a Reflexion-style lesson memory that extracts, dedupes and retrieves lessons from past critiques, validated with a memory on/off ablation.

**Impact once implemented:** Agents that get better over time without retraining are what enterprise teams want.


## 8 · INTERVIEW QUESTIONS YOU'LL LIKELY GET, AND HOW TO SHINE

**#** | **Question** | **Strong answer (rewrite in your own words, with your numbers)** | **How to shine**

### 1. What's the difference between Reflection and Reflexion?

**Strong answer (rewrite in your own words, with your numbers):** Reflection is a loop within one task: generate, critique, revise. Reflexion adds two things: grounding, where the critique leads to actions like new searches or tests instead of opinions, and memory, where the lessons from critiques are stored and reused on future tasks. My project does both. The in-task loop raised scores from [6.1] to [8.3], and the lesson memory added [+0.X] to first drafts on new tasks, which I verified with an on/off experiment.

**How to shine:** Lead with the definition, then prove it with your numbers.

### 2. Isn't the model just grading its own homework?

**Strong answer (rewrite in your own words, with your numbers):** That's the main risk, and I addressed it three ways. The in-loop critic uses a different prompt and must quote the exact sentence behind each issue. For evaluation I used a separate judge, a different and stronger model, so the metric isn't the same thing the loop optimizes. And I calibrated that judge against my own scores on 10 drafts ([X]% agreement). Without that last step, a rising score could just mean a lenient grader.

**How to shine:** Bring up Goodhart's law if the interviewer is research-minded.

### 3. When does reflection stop being worth it?

**Strong answer (rewrite in your own words, with your numbers):** My chart showed most of the gain in round 1, a smaller gain in round 2, and almost nothing in round 3, while cost grew roughly linearly. So I stop at a quality threshold, when improvement drops below 0.3 points, or at 3 rounds. For latency-sensitive features I'd skip reflection entirely or run it offline, for example to improve templates or prompts rather than every response.

**How to shine:** Showing the chart on screen is very effective here.

### 4. How do you keep long-term memory from becoming junk?

**Strong answer (rewrite in your own words, with your numbers):** Write less, and curate. Lessons must be general rules, not task details; they're deduped by embedding similarity before saving; and retrieval only takes the top 5 relevant ones. I'd add usage tracking, removing lessons that never correlate with better drafts, and a periodic human review. Memory is also an attack surface, since poisoned lessons persist, which is why on Day 19 I add a memory guard.

**How to shine:** Linking to security shows systems thinking.

### 5. How would you apply this pattern in production?

**Strong answer (rewrite in your own words, with your numbers):** Anywhere drafts get reviewed before going out: support macros, docs, sales emails, code review comments. I'd run the critic against a company style guide plus factual checks, keep the human reviewer in the loop, and log critic issues. Those logs are themselves valuable: they show what the base model consistently gets wrong, which tells you what to fix in prompts or fine-tuning data.

**How to shine:** Critic logs as product insight is a strong, non-obvious point.


## 9 · LINKEDIN POST (copy, then replace every [bracket] with your real numbers and links)

```text
Does making an AI critique its own work actually help? I measured it. 📈

I built a self-critiquing technical writer (LangGraph):
✍️ Actor writes a draft (with search)
🧐 Critic scores it on a 5-part rubric and must quote every problem it finds
🔁 Revisor fixes the issues using new evidence
🧠 Lessons from critiques get saved and reused on future tasks (the "Reflexion" part)

Across [20] tasks, scored by a separate judge model I calibrated against my own ratings:
• Round 0: [6.1]/10
• Round 1: [7.8]
• Round 2: [8.2]
• Round 3: [8.3] ← barely better, still costs more

So ~[80]% of the gain came from ONE revision. My stopping rule cut cost per accepted answer by [X]%.
And the lesson memory improved first drafts on brand-new tasks by [+0.X].

Takeaway: reflection works, but it has diminishing returns. Measure where to stop.

Chart + code: [GitHub link]

#AgenticAI #LLM #LangGraph #AIEngineering #Evaluation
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
