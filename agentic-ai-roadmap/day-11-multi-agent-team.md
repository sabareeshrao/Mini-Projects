# DAY 11 · Supervisor Multi-Agent Competitive-Intelligence Team

> Source: [Day 11 · Multi-Agent Team](https://docs.google.com/spreadsheets/u/0/d/1c_cSw83P9VxskJicTn9qtjJ5INYW3bKd/htmlview) — `20_Agentic_AI_Projects_in_20_Days.xlsx`.
> Imported reference instructions only; project work, example metrics and checklist items are not marked complete.

Phase 3 · Multi-agent systems   ·   Difficulty: Advanced   ·   ~8 focused hours (blocks A–G)

Original calendar date formula: `=Calendar!B16` (dynamic in the workbook).

[← Overview](README.md) · [Calendar](https://docs.google.com/spreadsheets/u/0/d/1c_cSw83P9VxskJicTn9qtjJ5INYW3bKd/htmlview) · [← Day 10](day-10-support-agent-hitl.md) · [Next →](day-12-crewai-lead-flow.md)

[Shared setup guide](setup-guide.md) · [All 20 projects](README.md)


## PROJECT CARD

### Topics covered
Multi-agent architectures (supervisor, subagents-as-tools, handoffs, hierarchical) · context engineering between agents · parallel delegation · token budgets · single-agent vs. multi-agent comparison

### Tech stack
LangChain v1 create_agent + LangGraph, Tavily, Pydantic, Streamlit, LangSmith (traces)

### Why this gets interviews
“Multi-agent” is on every agentic AI job description, but interviewers are tired of demos where five agents chat aimlessly. They want to know when multiple agents actually beat one, how agents share context without drowning, and what it costs. You'll answer with a controlled comparison: same task, single agent vs. team. (The repo's supervisor link is broken; the current recommended pattern is a supervisor that calls subagents as tools.)

### What you'll build
Input: your company + 3 competitors (e.g., three project-management SaaS tools). Output: a sales battlecard covering a positioning summary, a feature/pricing comparison table, what customers praise and complain about, recent news and funding, “how to win against X” talking points, and sources. A Supervisor plans the work and delegates to 4 specialist subagents exposed as tools (Web Researcher, Product &amp; Pricing Analyst, Voice-of-Customer Analyst, News Analyst); a Writer assembles the battlecard. Each subagent returns a compact structured summary, not its full transcript.

### Architecture (flow)
Request → Supervisor (create_agent; tools = subagents) → parallel tool calls: research_company(x) ∥ analyze_pricing(x) ∥ customer_voice(x) ∥ recent_news(x) → each subagent = its own create_agent with its own tools + prompt → returns structured summary (≤300 words + sources) → Supervisor checks coverage → follow-up delegations if gaps (max 2) → Writer → Battlecard (markdown + table) ║ budget guard: max tool calls / tokens per run

### Base project (from the repo)
[Repo agent: 19-competitive-analysis-agent  ↗](https://github.com/ashishpatel26/500-AI-Agents-Projects/tree/main/agents/19-competitive-analysis-agent)

[LangGraph hierarchical agent teams notebook (archived example)  ↗](https://github.com/langchain-ai/langgraph/blob/main/examples/multi_agent/hierarchical_agent_teams.ipynb)

### Current references
[Supervisor with subagents tutorial (current docs)  ↗](https://docs.langchain.com/oss/python/langchain/supervisor)

[Multi-agent patterns overview (current docs)  ↗](https://docs.langchain.com/oss/python/langchain/multi-agent/index)

[langgraph-supervisor library (README now recommends the tool-calling pattern)  ↗](https://github.com/langchain-ai/langgraph-supervisor-py)


## 1 · SETUP (block B · 08:30–09:30)

**#** | **Step** | **Details** | **✓**

### 1. Install packages

—

**Command / config**

```text
uv add langchain "langchain[openai]" langgraph tavily-python pydantic streamlit python-dotenv
```

### 2. Tracing on

Multi-agent systems are hard to debug without traces; you'll also use these traces for the token comparison.

**Command / config**

```text
LANGSMITH_TRACING=true
LANGSMITH_API_KEY=...
```

### 3. Run the repo baseline

Run 19-competitive-analysis-agent for your chosen market; save the output as the “before”.

**Command / config**

```text
cd 500-AI-Agents-Projects/agents/19-competitive-analysis-agent && pip install -r requirements.txt && python agent.py
```


## 2 · BUILD STEPS (your day plan, by time block)

A 08:00–08:30 Understand   B 08:30–09:30 Set up + run the repo baseline   C 09:30–12:30 Build the core   D 13:15–15:15 Production upgrades   E 15:15–16:15 Evaluate &amp; measure   F 16:15–17:15 Ship: README, demo, deploy   G 17:15–18:00 LinkedIn post + interview prep

**Block** | **Step** | **Exactly what to do** | **Done when…** | **✓**

### 1. Learn the patterns, then choose

**Block:** A · 08:00–08:30

**Exactly what to do:** Read the multi-agent overview: subagents (supervisor calls agents as tools), handoffs (agents transfer control), router, and hierarchical teams. Write 3 sentences on why subagents-as-tools fits a report-building task: the supervisor keeps control and each specialist gets a clean context.

**Done when…:** Decision recorded in README.

### 2. Define output schemas first

**Block:** C · 09:30–12:30

**Exactly what to do:** CompanyResearch, PricingAnalysis (plans, prices, key features as a table), CustomerVoice (top praises/complaints with sources), NewsDigest. These summaries are the only things that flow back to the supervisor. This is context engineering.

**Done when…:** schemas.py.

### 3. Build 4 specialist subagents

**Block:** C · 09:30–12:30

**Exactly what to do:** Each is its own create_agent with a focused prompt, only the tools it needs (search/fetch), and response_format set to its schema. Give each a tool-call limit. Test each one alone first: a subagent that fails alone will fail worse in a team.

**Done when…:** Each subagent passes 2 solo tests.

### 4. Wrap subagents as tools

**Block:** C · 09:30–12:30

**Exactly what to do:** Use @tool functions like analyze_pricing(company: str) -&gt; str that invoke the subagent and return its structured summary as compact JSON or markdown. Docstrings matter: the supervisor chooses tools by their descriptions.

**Done when…:** Supervisor can call each tool.

### 5. Supervisor

**Block:** C · 09:30–12:30

**Exactly what to do:** create_agent with the 4 subagent tools. Prompt: plan coverage for every competitor × dimension, delegate in parallel where independent, check what's missing, delegate follow-ups (max 2 rounds), then hand everything to the writer. Track a coverage matrix in its scratchpad.

**Done when…:** One run covers all 3 competitors × 4 dimensions.

### 6. Writer

**Block:** C · 09:30–12:30

**Exactly what to do:** A final call (or subagent) turns the summaries into the battlecard template, with every claim keeping its source link.

**Done when…:** Battlecard markdown in /samples.

### 7. Budget guard

**Block:** D · 13:15–15:15

**Exactly what to do:** Count tool calls and tokens per run (callbacks or middleware). Stop delegating and write with what you have if the budget is hit, noting the gaps. Make max_tool_calls and max_tokens config values.

**Done when…:** A low budget produces a partial but honest battlecard.

### 8. Single-agent baseline

**Block:** D · 13:15–15:15

**Exactly what to do:** One agent with all the raw tools (search, fetch) and the same final instructions. Same 5 test markets.

**Done when…:** Baseline outputs saved.

### 9. Streamlit UI

**Block:** D · 13:15–15:15

**Exactly what to do:** Inputs: your product + competitors. Shows supervisor decisions live (“delegating pricing analysis for X”), then the battlecard with download.

**Done when…:** Demo recorded.

### 10. Controlled comparison

**Block:** E · 15:15–16:15

**Exactly what to do:** 5 markets × 2 architectures. Measure coverage (checklist of 12 cells: 3 competitors × 4 dimensions), factual accuracy (spot-check 10 claims per report against sources), total tokens, cost, latency, and max context length seen by any single call (from traces). Expect the team to win on coverage and max context, and lose on total tokens; say so honestly.

**Done when…:** Comparison table + 1 trace screenshot in README.

### 11. Ship it

**Block:** F · 16:15–17:15

**Exactly what to do:** README: pattern choice and why, architecture diagram, comparison table, budget guard, failure cases (e.g., pricing hidden behind “contact sales”).

**Done when…:** Repo public + pinned.

### 12. Post + interview prep

**Block:** G · 17:15–18:00

**Done when…:** Post scheduled.


## 3 · MAKE IT STAND OUT (what recruiters and interviewers notice)

- ★ A fair single-agent vs. multi-agent comparison with honest trade-offs (coverage up, tokens up).

- ★ Context engineering: structured summaries between agents, and a metric for max context per call.

- ★ A budget guard that degrades gracefully.

- ★ A clear explanation of why you chose subagents-as-tools over handoffs or swarm.


## 4 · METRICS TO MEASURE (these feed your resume bullets and post)

| # | Metric | How to measure it |
| --- | --- | --- |
| 1 | Coverage | Filled cells out of 12 (3 competitors × 4 dimensions). |
| 2 | Factual accuracy | 10 spot-checked claims per report vs. sources. |
| 3 | Total tokens / cost / latency | From traces, per architecture. |
| 4 | Max context per LLM call | The largest single prompt in the run: lower means less “lost in the middle” risk. |

## 5 · COMMON PITFALLS AND FIXES

| # | Pitfall | Fix |
| --- | --- | --- |
| 1 | Subagents return huge transcripts | Force structured, length-capped summaries. |
| 2 | Supervisor delegates in circles | Coverage matrix + max 2 follow-up rounds + budget guard. |
| 3 | Tool descriptions are vague, so wrong delegation | Specific docstrings with when-to-use and when-not-to-use. |
| 4 | Pricing pages hide prices | Report “not public” instead of guessing; it's a valid finding. |
| 5 | Using the archived notebook APIs | Follow the current supervisor tutorial (create_agent + tools). |

## 6 · WHAT YOU'LL LEARN

- • The main multi-agent patterns and when each fits.

- • Context engineering: what flows between agents and in what shape.

- • Parallel delegation and budget control.

- • How to run a fair architecture comparison.

- • Debugging multi-agent systems with traces.


## 7 · RESUME BULLETS: Google XYZ formula (“Accomplished [X] as measured by [Y], by doing [Z]”)

Numbers in [brackets] are targets/examples. Replace each with your measured value from block E before using it. The impact column is the business reason the number matters; use it when you talk about the bullet.

**#** | **Resume bullet** | **Impact once implemented**

### 1

Raised battlecard coverage from [7] to [12] of 12 required cells across [5] markets by building a supervisor-led multi-agent system (4 specialist subagents as tools) that delegates research in parallel.

**Impact once implemented:** Sales teams get complete, sourced competitive intel in minutes instead of days.

### 2

Cut the largest single-call context by [60]% compared with a single-agent baseline by passing length-capped structured summaries between agents instead of full transcripts.

**Impact once implemented:** Smaller contexts mean more reliable reasoning and lower risk of the model missing information.

### 3

Kept runs under a configurable budget ([X] tool calls / [Y]k tokens) with graceful degradation, measured with LangSmith traces; documented a [1.Z]× token overhead for multi-agent vs. single agent.

**Impact once implemented:** Shows you weigh quality gains against real cost.


## 8 · INTERVIEW QUESTIONS YOU'LL LIKELY GET, AND HOW TO SHINE

**#** | **Question** | **Strong answer (rewrite in your own words, with your numbers)** | **How to shine**

### 1. When should you use multiple agents instead of one?

**Strong answer (rewrite in your own words, with your numbers):** When the task splits into specialties that need different tools or instructions, when the single agent's context gets too large, or when parts can run in parallel. Not when the task is short and sequential, because multi-agent adds tokens, latency and coordination failures. In my comparison the team covered [12/12] cells vs. [7/12] and kept max context [60]% smaller, but used [1.Z]× the total tokens. For a high-value sales artifact that trade is worth it; for a quick lookup it isn't.

**How to shine:** Always mention the cost side. It shows maturity.

### 2. Supervisor vs. handoffs vs. swarm: how do you choose?

**Strong answer (rewrite in your own words, with your numbers):** With a supervisor (subagents as tools), one agent stays in control, calls specialists and gets results back, so it's good when you need a single coherent output and central planning. With handoffs, control transfers to another agent that talks to the user directly, which is good for customer-facing flows like routing to a billing specialist. Swarm or peer-to-peer is the most flexible and the hardest to debug. For a report built from several research tracks, the supervisor pattern was the natural fit.

**How to shine:** A clean comparison like this signals real understanding.

### 3. What is context engineering, and how did you apply it?

**Strong answer (rewrite in your own words, with your numbers):** It's deciding exactly what information each model call sees. Here, subagents get only their task, not the supervisor's history, and they return length-capped structured summaries with sources, not their full transcripts. Raw tool outputs stay inside the subagent. That kept every call focused and measurably smaller, and it made failures easier to localize: when a pricing table was wrong, I knew which subagent produced it.

**How to shine:** Context engineering is a hot topic. Have a crisp definition.

### 4. How do you debug a multi-agent system?

**Strong answer (rewrite in your own words, with your numbers):** Tracing first: every supervisor decision, subagent call, tool call and token count is in LangSmith, so I can see which agent produced a bad claim. I test subagents in isolation before integrating, keep structured outputs between agents so I can validate them, and log a coverage matrix so I can see where the supervisor's planning failed.

**How to shine:** “Test agents alone before testing the team” is good advice to quote.

### 5. How do you control cost in multi-agent systems?

**Strong answer (rewrite in your own words, with your numbers):** Budgets and model tiering. Every run has max tool calls and tokens, enforced in code, with graceful degradation that writes with what we have and lists the gaps. Subagents that mostly summarize use a cheaper model; the supervisor and writer use a stronger one. I'd also cache search results across runs, since competitor pages don't change hourly.

**How to shine:** Model tiering by role is a practical, valued answer.


## 9 · LINKEDIN POST (copy, then replace every [bracket] with your real numbers and links)

```text
Do you really need 5 AI agents? I tested it. 🤖🤖🤖

Today's build: a competitive-intelligence team where a Supervisor agent delegates to 4 specialists (research, pricing, customer voice, news) and turns their findings into a sales battlecard.

Then I ran the same task with ONE agent and the same tools.

Across [5] markets:
📋 Coverage: team [12/12] vs single [7/12]
🧠 Largest single prompt: [60]% smaller with the team (specialists return short summaries, not transcripts)
💸 Total tokens: team used [1.Z]× more

So multi-agent won on quality and focus, and lost on cost. That's the honest trade-off.

What made it work:
• Subagents exposed as tools (supervisor stays in control)
• Structured, length-capped summaries between agents (context engineering!)
• A budget guard that writes with what it has instead of looping

Code + comparison: [GitHub link]

When do you think multi-agent is worth the overhead?

#MultiAgent #AgenticAI #LangGraph #ContextEngineering #AIEngineering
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
