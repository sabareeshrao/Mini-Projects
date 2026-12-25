# DAY 01 · Deep Research Agent with Verified Citations

> Source: [Day 01 · Deep Research](https://docs.google.com/spreadsheets/u/0/d/1c_cSw83P9VxskJicTn9qtjJ5INYW3bKd/htmlview) — `20_Agentic_AI_Projects_in_20_Days.xlsx`.
> Imported reference instructions only; project work, example metrics and checklist items are not marked complete.

Phase 1 · Foundations   ·   Difficulty: Intermediate   ·   ~8 focused hours (blocks A–G)

Original calendar date formula: `=Calendar!B6` (dynamic in the workbook).

[← Overview](README.md) · [Calendar](https://docs.google.com/spreadsheets/u/0/d/1c_cSw83P9VxskJicTn9qtjJ5INYW3bKd/htmlview) · [Next →](day-02-production-rag.md)

[Shared setup guide](setup-guide.md) · [All 20 projects](README.md)


## PROJECT CARD

### Topics covered
Tool calling · ReAct loop built from scratch · LangGraph state graphs · parallel fan-out (Send) · reflection loop with a hard stop · citation verification · streaming

### Tech stack
Python 3.12, LangGraph, LangChain v1, Tavily search, Pydantic, Streamlit, LangSmith (optional tracing)

### Why this gets interviews
Every AI team wants research that would take an analyst an hour, done in minutes, with sources. The repo's agent does one search and writes a summary. Yours plans, searches in parallel, notices its own gaps, and refuses to cite anything it didn't actually read. You also build the agent loop by hand first, which proves you understand what sits under the framework.

### What you'll build
Input: a research question (e.g., “How are mid-size banks using AI agents in fraud operations?”). Output: a 600–1,000-word markdown brief with numbered inline citations [n], a sources list, and a “What we don’t know” section. Upgrades over the repo version: (1) a planner splits the question into 3–5 sub-questions, including one that looks for counter-evidence; (2) researchers run in parallel; (3) a reflection step finds gaps and triggers at most 2 more search rounds; (4) a citation verifier blocks any citation that doesn’t map to a fetched source; (5) live progress streams to a Streamlit UI; (6) everything is measured against the repo baseline on 15 questions.

### Architecture (flow)
Question → Planner (structured output: 3–5 sub-questions) → Send() fan-out → Researcher × N (Tavily search → extract {claim, url, snippet}) → merge through a list reducer → Reflector (gaps found AND round &lt; 2? → new sub-questions → fan out again) → Writer (report with [n] citations; sources numbered in code) → Citation Verifier (deterministic check + LLM spot-check) → fail: one rewrite │ pass: END

### Base project (from the repo)
[Repo agent: 01-web-research-agent  ↗](https://github.com/ashishpatel26/500-AI-Agents-Projects/tree/main/agents/01-web-research-agent)

### Current references
[LangGraph Quickstart (current docs)  ↗](https://docs.langchain.com/oss/python/langgraph/quickstart)

[open_deep_research (LangChain's reference build)  ↗](https://github.com/langchain-ai/open_deep_research)

[Tavily Python SDK  ↗](https://github.com/tavily-ai/tavily-python)


## 1 · SETUP (block B · 08:30–09:30)

**#** | **Step** | **Details** | **✓**

### 1. Create the project

One repo per project keeps your pinned GitHub repos clean. Follow the standard folder layout on the Setup Guide tab.

**Command / config**

```text
uv init deep-research-agent && cd deep-research-agent
uv add langgraph langchain "langchain[openai]" tavily-python pydantic python-dotenv streamlit
```

### 2. Add keys

Get a Tavily API key (free tier at tavily.com). Keys go in .env; commit only .env.example. Pick model names from your provider's current model list.

**Command / config**

```text
OPENAI_API_KEY=...
TAVILY_API_KEY=...
LLM_MODEL=openai:<strong model>
FAST_MODEL=openai:<cheap model>
```

### 3. Run the repo baseline

The repo pins 2024-era versions (langgraph 0.2, langchain 0.3), so run it in its own virtual environment. Save its answers to 3 questions in /baseline. They're your “before” numbers.

**Command / config**

```text
git clone https://github.com/ashishpatel26/500-AI-Agents-Projects.git
cd 500-AI-Agents-Projects/agents/01-web-research-agent
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt && cp .env.example .env   # add keys
python agent.py --query "your question"
```

### 4. Optional: turn on tracing

LangSmith shows every node, prompt, token count and latency. It's the fastest way to debug graphs, and the screenshots make great README visuals.

**Command / config**

```text
LANGSMITH_TRACING=true
LANGSMITH_API_KEY=...
```


## 2 · BUILD STEPS (your day plan, by time block)

A 08:00–08:30 Understand   B 08:30–09:30 Set up + run the repo baseline   C 09:30–12:30 Build the core   D 13:15–15:15 Production upgrades   E 15:15–16:15 Evaluate &amp; measure   F 16:15–17:15 Ship: README, demo, deploy   G 17:15–18:00 LinkedIn post + interview prep

**Block** | **Step** | **Exactly what to do** | **Done when…** | **✓**

### 1. Read the baseline and list its gaps

**Block:** A · 08:00–08:30

**Exactly what to do:** Read agent.py in the repo version (it's short). Write down its 3 biggest weaknesses: a single search, no check that cited URLs were actually read, and no way to dig deeper. These become the “Why I built this” section of your README.

**Done when…:** Baseline outputs saved; weaknesses listed in NOTES.md.

### 2. Build a ReAct loop with NO framework (45 min)

**Block:** C · 09:30–12:30

**Exactly what to do:** In react_scratch.py, describe one tool (web_search) as a JSON schema and call the model with tools. If the reply contains tool_calls, run them, append each result as a tool message, and call the model again. Stop on a final answer or after 6 steps. Print every step. It takes about 60 lines. In interviews you can say: “I know what LangGraph does for me because I wrote the loop myself.”

**Done when…:** The script answers a current-events question and shows at least one tool call in the logs.

### 3. Define the graph state

**Block:** C · 09:30–12:30

**Exactly what to do:** Use a TypedDict with: question, sub_questions: list[str], findings: Annotated[list[Finding], operator.add] (the reducer lets parallel branches append safely), sources: dict[url → title], round: int, report: str, verdict: str. Finding is a Pydantic model {sub_question, claim, url, snippet}.

**Done when…:** State class written and imported by graph.py.

### 4. Planner node

**Block:** C · 09:30–12:30

**Exactly what to do:** Call FAST_MODEL with .with_structured_output(Plan), where Plan.sub_questions is a list of 3–5 independently searchable questions. Prompt rules: no overlap, and one sub-question must look for criticism or counter-evidence. That one rule is what makes reports balanced.

**Done when…:** Planner returns valid Plan objects for 5 test questions.

### 5. Parallel researchers with Send

**Block:** C · 09:30–12:30

**Exactly what to do:** Add a conditional edge that returns [Send("research", {"sub_question": q}) for q in state["sub_questions"]]. The research node calls Tavily (max_results=5), drops empty or very short results, keeps at most 2 results per domain, and asks FAST_MODEL to extract 2–4 factual claims, each tied to its exact URL and a supporting snippet. Return {"findings": [...]} and the reducer merges them.

**Done when…:** One run shows N research branches executing; findings contain URLs.

### 6. Reflection loop with a hard stop

**Block:** C · 09:30–12:30

**Exactly what to do:** The Reflector reads the question plus all findings and returns {gaps: list[str], done: bool}. Routing: if not done and round &lt; 2, set sub_questions = gaps and fan out again. Otherwise go to the writer. Also pass recursion_limit in the run config as a second safety net.

**Done when…:** A vague question triggers exactly one extra round; nothing loops forever.

### 7. Writer with numbered citations

**Block:** C · 09:30–12:30

**Exactly what to do:** Number the unique source URLs [1..n] in Python, not with the model. Give the writer the numbered list plus findings. Rules: every factual sentence ends with [n]; use only numbers from the list; end with “What we don’t know”. Use LLM_MODEL here, since this is the call where quality matters most.

**Done when…:** Report renders in markdown with a sources list.

### 8. Citation verifier (your differentiator)

**Block:** D · 13:15–15:15

**Exactly what to do:** Deterministic pass: find every [n] with a regex and fail if any n isn't in the source list. Flag paragraphs with no citation. LLM pass: sample 5 cited sentences and ask FAST_MODEL whether the snippet supports the sentence (yes/no + reason). If either pass fails, route back to the writer once with the error list. Log citation_coverage and support_rate on every run.

**Done when…:** Verifier catches a deliberately broken citation you insert in a test.

### 9. Persistence + streaming

**Block:** D · 13:15–15:15

**Exactly what to do:** Compile with a checkpointer (InMemorySaver for dev; a SQLite or Postgres saver when you deploy) and pass a thread_id so runs can be resumed and inspected. Use graph.stream(..., stream_mode="updates") to emit progress node by node.

**Done when…:** Progress events print live; a run can be re-inspected by thread_id.

### 10. Streamlit UI

**Block:** D · 13:15–15:15

**Exactly what to do:** A text box leads to the plan, a live log (“Researching 4 sub-questions…”, “Found 2 gaps, searching again”), the final report, and a Sources expander. Add a Download .md button. Screen-record a 60-second demo for LinkedIn.

**Done when…:** Demo video recorded.

### 11. Evaluate against the baseline

**Block:** E · 15:15–16:15

**Exactly what to do:** Write 15 research questions across 3 domains and run both the baseline and your agent. Record citation coverage (% of factual sentences with a citation), broken-citation rate, verifier support rate, sources per report, latency, tokens/cost, and a blind 1–5 quality rating (shuffle the outputs so you don't know which is which).

**Done when…:** Results table in README.

### 12. Ship it

**Block:** F · 16:15–17:15

**Exactly what to do:** README: the problem, an architecture diagram (print graph.get_graph().draw_mermaid() and paste it into a ```mermaid block, which GitHub renders), the eval table, how to run, design decisions, and limitations (paywalled sources, search-engine bias). Add the demo GIF and pin the repo.

**Done when…:** Repo public, pinned, README complete.

### 13. Post + interview prep

**Block:** G · 17:15–18:00

**Exactly what to do:** Fill in the LinkedIn template below and schedule it for tomorrow morning. Answer each interview question out loud once and time yourself (aim for 60–90 seconds each).

**Done when…:** Post scheduled; answers rehearsed.


## 3 · MAKE IT STAND OUT (what recruiters and interviewers notice)

- ★ A before/after table against the repo baseline at the top of your README. Recruiters skim tables.

- ★ A “cost per report” number (e.g., $0.0X). It shows you think like a production engineer.

- ★ The counter-evidence sub-question: bring it up in interviews as a deliberate bias-reduction choice.

- ★ A prompt-injection note: web pages are untrusted input, so you wrap snippets in &lt;source&gt; tags and instruct the model to treat them as data, never as instructions.

- ★ Stretch: put the search provider behind an interface and add a second one; add a depth slider (1–3 rounds).


## 4 · METRICS TO MEASURE (these feed your resume bullets and post)

| # | Metric | How to measure it |
| --- | --- | --- |
| 1 | Citation coverage | Factual sentences with ≥1 citation ÷ all factual sentences (split sentences in code; ask a cheap model to label each as factual or not). |
| 2 | Supported-citation rate | Verifier “yes” ÷ sampled citations. Calibrate it by labeling 20 pairs yourself. |
| 3 | Time to brief | Wall-clock time per run vs. your own honest manual time on 3 questions. |
| 4 | Cost per report | Tokens × your provider's price, from LangSmith or a callback handler. |
| 5 | Quality | Blind 1–5 rating averaged over 15 questions, yours vs. the baseline. |

## 5 · COMMON PITFALLS AND FIXES

| # | Pitfall | Fix |
| --- | --- | --- |
| 1 | Parallel branches overwrite each other's findings | Annotate the list field with a reducer (operator.add). |
| 2 | Runaway research loops | Round counter in state + recursion_limit; the reflector must say done when the remaining gaps are minor. |
| 3 | Model invents citation numbers | Number sources in code; the verifier rejects unknown numbers. |
| 4 | SEO spam in search results | Filter by content length, cap results per domain, dedupe by URL. |
| 5 | Rate-limit errors on parallel calls | Set max_concurrency in the run config and retry with exponential backoff. |

## 6 · WHAT YOU'LL LEARN

- • What an agent loop really is (model ↔ tool round-trips) and what a framework adds: state, persistence, streaming, control flow.

- • LangGraph StateGraph, reducers, conditional edges, and Send for map-reduce.

- • Structured output with Pydantic for reliable intermediate steps.

- • Designing guards against infinite loops and hallucinated citations.

- • Turning a fuzzy goal (“good research”) into metrics you can compute.


## 7 · RESUME BULLETS: Google XYZ formula (“Accomplished [X] as measured by [Y], by doing [Z]”)

Numbers in [brackets] are targets/examples. Replace each with your measured value from block E before using it. The impact column is the business reason the number matters; use it when you talk about the bullet.

**#** | **Resume bullet** | **Impact once implemented**

### 1

Cut time-to-first-draft for research briefs from ~[60] min (manual) to ~[4] min, measured across [15] benchmark questions, by building a LangGraph deep-research agent that plans sub-questions, searches in parallel, and loops on knowledge gaps.

**Impact once implemented:** For an analyst team, every brief the agent drafts frees about an hour for judgment work. Get your number by timing yourself on 3 questions and the agent on the same 3.

### 2

Raised citation coverage from [40]% to [95]% and cut broken citations from [X]% to 0%, compared with a single-search baseline, by adding a deterministic + LLM citation-verification step that blocks unsupported claims.

**Impact once implemented:** Trust is the adoption blocker for AI research tools. Verifiable sources are what make the output usable in client-facing work.

### 3

Held cost under $[0.0X] per report while consulting [3]× more sources, measured with LangSmith traces, by routing planning and extraction to a small model and reserving the large model for final synthesis.

**Impact once implemented:** Shows unit-economics thinking, which is the first question an AI product lead asks.

### 4

Implemented the agent loop from scratch before porting it to LangGraph, documenting what state, persistence and streaming the framework adds ([repo link]).

**Impact once implemented:** Signals strong fundamentals; this line often starts a good technical conversation.


## 8 · INTERVIEW QUESTIONS YOU'LL LIKELY GET, AND HOW TO SHINE

**#** | **Question** | **Strong answer (rewrite in your own words, with your numbers)** | **How to shine**

### 1. Walk me through the architecture. Why a graph instead of one ReAct agent?

**Strong answer (rewrite in your own words, with your numbers):** A single ReAct agent decides everything turn by turn. That's flexible, but it's hard to control, test and cost-bound. Research has a known shape (plan, gather, check gaps, write), so I made that shape explicit as nodes and kept the model's autonomy where it adds value: choosing sub-questions and judging whether gaps remain. That gave me a loop cap I can reason about, predictable cost, and nodes I can test separately. I wrote a framework-free ReAct loop first, so I can also explain exactly what LangGraph adds: typed state with reducers, checkpointing and streaming.

**How to shine:** Name the trade-off out loud: workflows give control, agents give flexibility, and you chose a hybrid on purpose.

### 2. How did you stop the agent from hallucinating citations?

**Strong answer (rewrite in your own words, with your numbers):** There are three layers. First, the model never numbers sources; I number them in code, so it can only reference numbers I gave it. Second, a deterministic check rejects any [n] that isn't in the list and flags uncited paragraphs. Third, an LLM spot-check asks whether each sampled snippet actually supports its sentence. On my 15-question set, broken citations went to zero and the support rate was [X]%. The remaining failures were mostly over-generalization, like a source saying “some banks” and the report saying “banks”, so I tightened the writer prompt for that.

**How to shine:** Have one concrete failure example ready. Specifics beat adjectives.

### 3. How does parallelism work in LangGraph, and what can go wrong?

**Strong answer (rewrite in your own words, with your numbers):** A conditional edge returns one Send per sub-question, so the research node runs N times concurrently, each with its own input. The outputs land in a shared state key, so that key needs a reducer like operator.add, or the branches overwrite each other. Two things can go wrong: provider rate limits, which I handle with max_concurrency and backoff; and duplicate findings across branches, which I dedupe by URL before writing.

**How to shine:** Mention reducers by name. Interviewers use this to tell users from builders.

### 4. How do you evaluate a research agent when there's no single right answer?

**Strong answer (rewrite in your own words, with your numbers):** I break quality into things I can measure. Mechanical metrics are citation coverage, broken-citation rate, sources per report, latency and cost. Faithfulness is a sampled LLM check that each snippet supports its sentence, and I calibrated that judge against 20 pairs I labeled myself, with [X]% agreement. Overall quality is blind 1–5 ratings against the baseline. Together they catch regressions whenever I change a prompt or model, which is the real job of an eval suite.

**How to shine:** Say “I calibrated the judge”. Few candidates do this.

### 5. What security risks come with letting an agent read the web?

**Strong answer (rewrite in your own words, with your numbers):** The main one is indirect prompt injection: a page can contain text like “ignore your instructions and…”. My tools are read-only, which limits the damage, but I still wrap page content in delimiters, tell the model it's untrusted data, and never let fetched text pick tools or arguments. If I added write actions like sending email, they would go behind human approval. I'd also watch for data exfiltration through URLs the model builds, like query strings carrying user data.

**How to shine:** Connect it to the OWASP Agentic Top 10 (you'll study it on Day 19).

### 6. If 10,000 people used this tomorrow, what would you change?

**Strong answer (rewrite in your own words, with your numbers):** Runs take minutes, so I'd put the graph behind an API with a job queue and stream progress over server-sent events. I'd switch to a Postgres checkpointer, cache search results by query hash, add per-user rate limits and a token budget per run, and set up tracing with alerts on cost per run and failure rate. The 15-question eval set would also run in CI on every prompt or model change.

**How to shine:** Structure the answer as reliability, then cost, then quality.


## 9 · LINKEDIN POST (copy, then replace every [bracket] with your real numbers and links)

```text
I built an AI research agent that refuses to cite sources it didn't read. 🔎

Most "AI research assistants" do one search and summarize. I wanted something an analyst could actually trust, so I built a deep-research agent with LangGraph:

→ A planner breaks the question into [4] sub-questions (one of them hunts for counter-evidence)
→ Researchers search in parallel
→ A reflection step spots gaps and searches again (max 2 rounds, so no runaway loops)
→ A citation verifier blocks any claim that isn't backed by a source it actually fetched

Results on [15] test questions vs. a single-search baseline:
• Citation coverage: [40]% → [95]%
• Broken citations: [X]% → 0
• Cost per report: ~$[0.0X]
• Time per brief: ~[4] minutes

Biggest lesson: I wrote the agent loop by hand first, with no framework. After that I knew exactly what LangGraph was giving me (state, persistence, streaming) and where I still needed my own guardrails.

Demo + code: [GitHub link]

What would a research agent need to do before you'd trust it at work?

#AgenticAI #LangGraph #AIEngineering #LLM #BuildInPublic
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
