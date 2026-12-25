# DAY 07 · Plan-and-Execute Equity Research Analyst

> Source: [Day 07 · Plan-and-Execute](https://docs.google.com/spreadsheets/u/0/d/1c_cSw83P9VxskJicTn9qtjJ5INYW3bKd/htmlview) — `20_Agentic_AI_Projects_in_20_Days.xlsx`.
> Imported reference instructions only; project work, example metrics and checklist items are not marked complete.

Phase 2 · Reasoning patterns   ·   Difficulty: Intermediate–Advanced   ·   ~8 focused hours (blocks A–G)

Original calendar date formula: `=Calendar!B12` (dynamic in the workbook).

[← Overview](README.md) · [Calendar](https://docs.google.com/spreadsheets/u/0/d/1c_cSw83P9VxskJicTn9qtjJ5INYW3bKd/htmlview) · [← Day 06](day-06-reflexion-writer.md) · [Next →](day-08-code-sandbox.md)

[Shared setup guide](setup-guide.md) · [All 20 projects](README.md)


## PROJECT CARD

### Topics covered
Planning agents · plan-and-execute vs. ReAct · replanning · financial data tools · numeric provenance (every number traced to a tool call) · report generation with tables &amp; charts · comparing agent architectures

### Tech stack
LangGraph, LangChain v1, yfinance, pandas, matplotlib, Tavily (news), Jinja2/Markdown → PDF (optional); Agno for a comparison build (stretch)

### Why this gets interviews
Long multi-step tasks are where single ReAct agents wander, repeat themselves, and lose the plot. Plan-and-execute is the standard fix, and finance is a domain where every number must be right and traceable. A report where each figure links back to the exact tool call that produced it is the kind of thing that impresses fintech and consulting interviewers.

### What you'll build
Input: a ticker (e.g., a large public company). Output: a 2–3 page initiation-style note covering business summary, 5-year revenue and margin trends, valuation multiples vs. 3 peers, recent news and catalysts, key risks, plus charts and a Data Provenance table mapping every number to its source call. A Planner writes the step list, an Executor carries out each step with tools, and a Replanner revises the plan after every step. You also build a plain ReAct version and compare the two head to head. This is educational analysis, not investment advice, and the report says so.

### Architecture (flow)
Ticker → Planner (structured: ordered steps with expected outputs) → Executor (ReAct sub-agent with tools: get_financials, get_price_history, get_peers_metrics, search_news, python_calc) runs step i → result + provenance records saved to state → Replanner (continue / modify remaining steps / finish) → … → Report writer (uses ONLY state data; numbers inserted from state, not typed by the model) → charts → markdown/PDF

### Base project (from the repo)
[LangGraph Plan-and-Execute notebook (archived example)  ↗](https://github.com/langchain-ai/langgraph/blob/main/examples/plan-and-execute/plan-and-execute.ipynb)

[Repo agent: 11-stock-research-agent  ↗](https://github.com/ashishpatel26/500-AI-Agents-Projects/tree/main/agents/11-stock-research-agent)

[Agno finance reasoning agent (current location; the repo's Agno links are broken)  ↗](https://github.com/agno-agi/agno/blob/main/cookbook/10_reasoning/agents/finance_agent.py)

### Current references
[yfinance  ↗](https://github.com/ranaroussi/yfinance)

[ReWOO notebook (another planning pattern, archived)  ↗](https://github.com/langchain-ai/langgraph/blob/main/examples/rewoo/rewoo.ipynb)

[LLMCompiler notebook (parallel planning, archived)  ↗](https://github.com/langchain-ai/langgraph/blob/main/examples/llm-compiler/LLMCompiler.ipynb)


## 1 · SETUP (block B · 08:30–09:30)

**#** | **Step** | **Details** | **✓**

### 1. Install packages

yfinance is an unofficial Yahoo Finance wrapper: great for portfolios, not for production trading. Cache responses to avoid rate limits.

**Command / config**

```text
uv add langgraph langchain "langchain[openai]" yfinance pandas matplotlib tavily-python jinja2 python-dotenv streamlit
```

### 2. Cache layer

Wrap every yfinance call with a disk cache (e.g., joblib.Memory or a simple JSON cache keyed by function+args+date) so re-runs are fast and reproducible.

**Command / config**

```text
uv add joblib
```

### 3. Run the repo baseline

Run 11-stock-research-agent on 2 tickers and save the output to compare depth and accuracy.

**Command / config**

```text
cd 500-AI-Agents-Projects/agents/11-stock-research-agent && pip install -r requirements.txt && python agent.py
```


## 2 · BUILD STEPS (your day plan, by time block)

A 08:00–08:30 Understand   B 08:30–09:30 Set up + run the repo baseline   C 09:30–12:30 Build the core   D 13:15–15:15 Production upgrades   E 15:15–16:15 Evaluate &amp; measure   F 16:15–17:15 Ship: README, demo, deploy   G 17:15–18:00 LinkedIn post + interview prep

**Block** | **Step** | **Exactly what to do** | **Done when…** | **✓**

### 1. Study three planning patterns

**Block:** A · 08:00–08:30

**Exactly what to do:** Skim Plan-and-Execute (plan → execute → replan), ReWOO (plan with variable placeholders, then execute without re-asking the LLM each step), and LLMCompiler (plan a DAG and run independent steps in parallel). You'll build Plan-and-Execute and be able to explain when the others are better.

**Done when…:** 3-line comparison in NOTES.md.

### 2. Tools with provenance

**Block:** C · 09:30–12:30

**Exactly what to do:** Each tool returns {data, provenance: {tool, args, timestamp, source: "yfinance" | url}}. Tools: get_financials(ticker) (income statement items for 5 years), get_price_history(ticker, period), get_peers_metrics(tickers) (P/E, EV/EBITDA, margins where available), search_news(query, days=30), python_calc(expression) for ratios. Handle missing fields explicitly (None plus a note), never guess.

**Done when…:** Each tool unit-tested on 2 tickers.

### 3. Planner

**Block:** C · 09:30–12:30

**Exactly what to do:** Plan(steps: list[Step{id, goal, tool_hint, expected_output}]). Prompt with the report outline so the plan covers every section. Ask for 6–10 steps.

**Done when…:** Plans look sensible for 3 tickers.

### 4. Executor (ReAct sub-agent)

**Block:** C · 09:30–12:30

**Exactly what to do:** Build it with create_agent from LangChain v1, the tools above, and a max of 6 tool calls per step. It receives only the current step plus relevant prior results (not the whole history), which is good context hygiene.

**Done when…:** Each step's result + provenance stored in state["results"].

### 5. Replanner

**Block:** C · 09:30–12:30

**Exactly what to do:** After each step, decide: continue, modify the remaining steps (e.g., add “check why gross margin dropped in year 3”), or finish. Cap total steps at 12.

**Done when…:** Logs show at least one plan modification.

### 6. Report writer that can't invent numbers

**Block:** D · 13:15–15:15

**Exactly what to do:** Write the report from a template. Numbers come from state through template variables such as {{revenue_cagr_5y}}; the LLM writes the narrative around them. Add a Data Provenance appendix listing each figure, the tool call and the timestamp. Add charts (revenue/margin trend, price vs. index, peer multiples bar chart).

**Done when…:** Every number in the report appears in the provenance table.

### 7. Numeric verification pass

**Block:** D · 13:15–15:15

**Exactly what to do:** Use a regex to find every number in the narrative and check that it matches a state value within rounding tolerance. Flag any mismatch and send it back to the writer once.

**Done when…:** Verifier catches a planted wrong number.

### 8. Baseline: plain ReAct agent

**Block:** D · 13:15–15:15

**Exactly what to do:** Same tools, one ReAct agent, same task prompt. This is your comparison.

**Done when…:** Baseline reports for the same 5 tickers.

### 9. Streamlit app + PDF export

**Block:** D · 13:15–15:15

**Exactly what to do:** Enter a ticker, watch the plan and steps tick off, download the PDF. Add a visible disclaimer: educational, not investment advice.

**Done when…:** PDF for 1 ticker in /samples.

### 10. Compare architectures

**Block:** E · 15:15–16:15

**Exactly what to do:** 5 tickers × 2 architectures. Measure: section completeness (checklist of 8 sections), numeric accuracy (check 10 numbers per report against the source), tool calls, tokens/cost, latency, and how often the agent repeats a tool call. Expect plan-and-execute to be more complete and less repetitive; report honestly if not.

**Done when…:** Comparison table in README.

### 11. Ship it

**Block:** F · 16:15–17:15

**Exactly what to do:** README: architecture, comparison table, sample report, provenance design, limitations (data gaps, unofficial API, no forward estimates).

**Done when…:** Repo public + pinned.

### 12. Post + interview prep

**Block:** G · 17:15–18:00

**Done when…:** Post scheduled.


## 3 · MAKE IT STAND OUT (what recruiters and interviewers notice)

- ★ The Data Provenance table: every number traceable to a tool call and timestamp.

- ★ Numbers injected through a template, so the LLM writes the prose but can't type numbers.

- ★ A fair head-to-head against plain ReAct, reported honestly.

- ★ Stretch: rebuild the executor in Agno and write a short DX comparison (lines of code, debugging, tracing).


## 4 · METRICS TO MEASURE (these feed your resume bullets and post)

| # | Metric | How to measure it |
| --- | --- | --- |
| 1 | Numeric accuracy | 10 spot-checked numbers per report vs. the source. |
| 2 | Section completeness | Checklist of 8 required sections. |
| 3 | Repeated tool calls | Same tool + same args within a run, which reveals wandering. |
| 4 | Tokens / cost / latency per report | Per architecture. |

## 5 · COMMON PITFALLS AND FIXES

| # | Pitfall | Fix |
| --- | --- | --- |
| 1 | yfinance fields missing or renamed | Defensive parsing; explicit None + a note; cache good responses. |
| 2 | LLM recomputes or rounds numbers differently | Compute in python_calc; inject numbers through the template; verify with a regex. |
| 3 | Replanner keeps adding steps | Hard cap on total steps and a finish rule. |
| 4 | Executor context bloats | Pass only the current step + relevant prior results. |
| 5 | Report reads like advice | Neutral language + disclaimer; no buy/sell calls. |

## 6 · WHAT YOU'LL LEARN

- • Plan-and-execute, ReWOO and LLMCompiler, and when planning beats ReAct.

- • Replanning as a control mechanism.

- • Data provenance and numeric integrity in LLM-generated reports.

- • Comparing agent architectures with fair, multi-metric experiments.

- • Working with real-world financial data quirks.


## 7 · RESUME BULLETS: Google XYZ formula (“Accomplished [X] as measured by [Y], by doing [Z]”)

Numbers in [brackets] are targets/examples. Replace each with your measured value from block E before using it. The impact column is the business reason the number matters; use it when you talk about the bullet.

**#** | **Resume bullet** | **Impact once implemented**

### 1

Produced analyst-style initiation notes in ~[3] min per company (vs. ~[2] hours manually) by building a LangGraph plan-and-execute agent with a replanner and 5 financial-data tools.

**Impact once implemented:** Analysts spend their time on judgment instead of data gathering.

### 2

Achieved [100]% numeric accuracy on [50] spot-checked figures by injecting tool outputs through templates and adding a regex-based numeric verification pass, so every number is traceable to its source call.

**Impact once implemented:** In finance, one wrong number destroys trust. Provenance makes AI output auditable.

### 3

Improved report completeness from [6.2] to [7.8] of 8 sections and cut repeated tool calls by [X]% versus a single ReAct agent, measured on [5] companies.

**Impact once implemented:** Evidence-based architecture selection is a senior-engineer skill.


## 8 · INTERVIEW QUESTIONS YOU'LL LIKELY GET, AND HOW TO SHINE

**#** | **Question** | **Strong answer (rewrite in your own words, with your numbers)** | **How to shine**

### 1. When is plan-and-execute better than ReAct?

**Strong answer (rewrite in your own words, with your numbers):** When a task is long and its overall shape can be known up front. ReAct decides one step at a time and can wander or repeat itself; on my 5-company test it repeated tool calls [X]% more often and missed sections. Plan-and-execute writes the full plan first, so coverage is explicit, and the executor's context stays small because it only sees one step. The cost is rigidity, which is why the replanner matters: it lets the plan adapt when a step reveals something unexpected, like a margin drop that needs investigating.

**How to shine:** Use your comparison numbers.

### 2. How did you make sure the numbers in the report were right?

**Strong answer (rewrite in your own words, with your numbers):** The model never types numbers. Tools return data with provenance (tool, arguments, timestamp), calculations run in a Python tool, and the report template inserts values from state; the model only writes the narrative around them. Then a verifier extracts every number in the text and checks it against state within rounding tolerance. On 50 spot-checked figures, accuracy was [100]%. Remaining risk sits in the data source itself, which is why the provenance table shows exactly where each number came from.

**How to shine:** “The model never types numbers” is a great line.

### 3. What's the difference between Plan-and-Execute, ReWOO and LLMCompiler?

**Strong answer (rewrite in your own words, with your numbers):** All three separate planning from execution. Plan-and-Execute replans after each step, which is adaptive but means more LLM calls. ReWOO writes the full plan with placeholders for tool outputs and executes without going back to the LLM between steps, so it's cheaper but less adaptive. LLMCompiler plans a dependency graph and runs independent steps in parallel, which is fastest when steps are independent. For a report where findings change what to investigate, replanning was worth the extra calls.

**How to shine:** This question tests breadth; a crisp 3-way comparison wins.

### 4. How do you keep an executor agent's context from blowing up?

**Strong answer (rewrite in your own words, with your numbers):** Context hygiene: each executor call gets only the current step goal, the tools, and summaries of the prior results it needs, not the whole transcript. Raw tool outputs go to state; the LLM sees trimmed versions. That cut tokens per step by about [X]% compared with passing the full history, and it reduced confusion between steps.

**How to shine:** “Context engineering” is a hot term. Use it.

### 5. What compliance concerns come with an AI that writes stock research?

**Strong answer (rewrite in your own words, with your numbers):** It must not present itself as investment advice. My reports use neutral language, carry a clear disclaimer, and make no buy/sell calls. In a regulated firm there'd be more: human review before anything is published, audit trails (my provenance table helps), data licensing (Yahoo data via yfinance isn't licensed for commercial redistribution), and model risk management documentation.

**How to shine:** Mentioning data licensing shows real-world awareness.


## 9 · LINKEDIN POST (copy, then replace every [bracket] with your real numbers and links)

```text
I built an AI equity research analyst where the AI isn't allowed to type a single number. 📊

How it works (LangGraph plan-and-execute):
🗺️ A Planner writes the research plan (financials, margins, peers, news, risks)
🛠️ An Executor runs each step with finance tools
🔄 A Replanner adapts the plan when something interesting shows up
📄 The report template inserts every number from tool outputs; the LLM only writes the narrative
🔍 A verifier checks every number in the text against the data

Every figure in the final report has a provenance row: which tool, which call, when.

Plan-and-execute vs. a plain ReAct agent on [5] companies:
• Sections covered: [7.8]/8 vs [6.2]/8
• Repeated tool calls: [X]% fewer
• Numeric accuracy (50 spot-checks): [100]%

(Educational project, not investment advice.)

Code + sample report: [GitHub link]

#AgenticAI #FinTech #LangGraph #LLM #AIEngineering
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
