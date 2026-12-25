# DAY 03 · Self-Correcting RAG Agent (Corrective + Adaptive RAG) That Runs 100% Locally

> Source: [Day 03 · Self-Correcting RAG](https://docs.google.com/spreadsheets/u/0/d/1c_cSw83P9VxskJicTn9qtjJ5INYW3bKd/htmlview) — `20_Agentic_AI_Projects_in_20_Days.xlsx`.
> Imported reference instructions only; project work, example metrics and checklist items are not marked complete.

Phase 1 · Foundations   ·   Difficulty: Intermediate–Advanced   ·   ~8 focused hours (blocks A–G)

Original calendar date formula: `=Calendar!B8` (dynamic in the workbook).

[← Overview](README.md) · [Calendar](https://docs.google.com/spreadsheets/u/0/d/1c_cSw83P9VxskJicTn9qtjJ5INYW3bKd/htmlview) · [← Day 02](day-02-production-rag.md) · [Next →](day-04-text-to-sql.md)

[Shared setup guide](setup-guide.md) · [All 20 projects](README.md)


## PROJECT CARD

### Topics covered
Agentic RAG · query routing · retrieval grading · query rewriting · web-search fallback · hallucination &amp; answer grading · open-weight local models (Ollama) · quality / latency / cost trade-offs

### Tech stack
LangGraph, LangChain v1, Ollama (local 8B chat model + local embedding model), Tavily (optional fallback), your Day 2 documents and eval set

### Why this gets interviews
Day 2 retrieves once and hopes for the best. This system checks its own work (are these documents relevant? is the answer grounded? did it answer the question?) and fixes itself. Running fully on your own machine shows you can deliver on privacy and cost, which matters to banks, hospitals and public-sector teams that can't send data to an outside API.

### What you'll build
Same corpus and eval set as Day 2. A LangGraph agent routes each question (documents, web, or answer directly), grades retrieved chunks, rewrites the query when retrieval is weak, falls back to web search only when allowed, and checks its draft for hallucination and usefulness before answering. It runs on a local model through Ollama, with a config switch to an API model for comparison. Note: the repo links to these notebooks are broken; the working copies above sit in LangGraph's archived examples folder, so use the current docs page for today's APIs.

### Architecture (flow)
Question → Router (structured: vectorstore | web | direct) → Retrieve (top 6) → Grade each chunk (relevant yes/no) → ≥2 relevant? → Generate ║ else → Rewrite query → Retrieve again (once) → still weak AND ALLOW_WEB → Web search → Generate → Hallucination grader (grounded?) → no → regenerate (max 2) → Answer grader (answers the question?) → no → rewrite &amp; retry → Final answer + path taken

### Base project (from the repo)
[LangGraph Corrective RAG notebook (archived example)  ↗](https://github.com/langchain-ai/langgraph/blob/main/examples/rag/langgraph_crag.ipynb)

[LangGraph Adaptive RAG, local models (archived example)  ↗](https://github.com/langchain-ai/langgraph/blob/main/examples/rag/langgraph_adaptive_rag_local.ipynb)

[LangGraph Self-RAG notebook (archived example)  ↗](https://github.com/langchain-ai/langgraph/blob/main/examples/rag/langgraph_self_rag.ipynb)

### Current references
[Build a custom RAG agent with LangGraph (current docs)  ↗](https://docs.langchain.com/oss/python/langgraph/agentic-rag)

[Ollama  ↗](https://github.com/ollama/ollama)


## 1 · SETUP (block B · 08:30–09:30)

**#** | **Step** | **Details** | **✓**

### 1. Install Ollama + pull models

Download Ollama from ollama.com. An 8B model runs on most laptops with 16 GB RAM; it's slower on CPU-only machines.

**Command / config**

```text
ollama pull llama3.1:8b
ollama pull nomic-embed-text
ollama run llama3.1:8b "Reply with OK"
```

### 2. Install packages

—

**Command / config**

```text
uv add langgraph langchain langchain-ollama langchain-openai langchain-community \
  langchain-text-splitters tavily-python pypdf python-dotenv streamlit
```

### 3. Reuse Day 2 assets

Copy data/ and evals/qa.jsonl from Day 2 so the comparison is apples to apples.

**Command / config**

```text
cp -r ../production-rag/data ../production-rag/evals .
```

### 4. Config flags

These switches drive the whole comparison.

**Command / config**

```text
MODEL_BACKEND=local   # or api
ALLOW_WEB=false       # privacy mode
MAX_RETRIES=2
```


## 2 · BUILD STEPS (your day plan, by time block)

A 08:00–08:30 Understand   B 08:30–09:30 Set up + run the repo baseline   C 09:30–12:30 Build the core   D 13:15–15:15 Production upgrades   E 15:15–16:15 Evaluate &amp; measure   F 16:15–17:15 Ship: README, demo, deploy   G 17:15–18:00 LinkedIn post + interview prep

**Block** | **Step** | **Exactly what to do** | **Done when…** | **✓**

### 1. Map the pattern before coding

**Block:** A · 08:00–08:30

**Exactly what to do:** Skim the CRAG and Adaptive RAG notebooks, then read the current agentic-RAG docs page. Draw the graph on paper and mark which steps are LLM calls (router, graders, rewriter, generator) and which are plain code.

**Done when…:** Hand-drawn graph photo in /docs.

### 2. Local models + vector store

**Block:** C · 09:30–12:30

**Exactly what to do:** Use ChatOllama(model="llama3.1:8b", temperature=0) and OllamaEmbeddings(model="nomic-embed-text"). Index the Day 2 chunks in InMemoryVectorStore (from langchain_core) for speed, or reuse Qdrant. Wrap model creation in get_llm() so MODEL_BACKEND swaps local and API with one flag.

**Done when…:** Retrieval works with both backends.

### 3. Router with structured output

**Block:** C · 09:30–12:30

**Exactly what to do:** RouteQuery(datasource: Literal["vectorstore","web","direct"]). The prompt describes what the documents cover. Local models are weaker at structured output, so keep the schema tiny, use temperature 0, and add a fallback that defaults to "vectorstore" if parsing fails.

**Done when…:** Router picks correctly on 10 hand-made questions.

### 4. Document grader

**Block:** C · 09:30–12:30

**Exactly what to do:** For each retrieved chunk return GradeDoc(relevant: bool). Grade chunks in a batch call, not one by one. Keep the relevant ones and store the count in state.

**Done when…:** Grader output is logged per chunk.

### 5. Query rewriter + web fallback

**Block:** C · 09:30–12:30

**Exactly what to do:** If fewer than 2 chunks are relevant, rewrite the question for retrieval (expand acronyms, add likely terms) and retrieve once more. If it's still weak and ALLOW_WEB=true, call Tavily and add results as documents tagged source="web". With ALLOW_WEB=false, return a polite refusal instead, which is your privacy mode.

**Done when…:** A deliberately vague question shows rewrite → retrieve in the trace.

### 6. Generate + two graders + loop caps

**Block:** C · 09:30–12:30

**Exactly what to do:** Generate from relevant chunks with citations. Hallucination grader: “Is every claim supported by these documents? yes/no + unsupported claims.” Answer grader: “Does this answer the question? yes/no.” Routing: not grounded → regenerate (max 2); grounded but unhelpful → rewrite → retrieve. Keep retry counters in state and pass recursion_limit too.

**Done when…:** No question ever exceeds the caps.

### 7. Path tracing for explainability

**Block:** D · 13:15–15:15

**Exactly what to do:** Add a state field path: list[str] that each node appends to, e.g. route:vectorstore → grade:1/6 → rewrite → grade:3/6 → generate → grounded:yes. Return it with every answer. It's your debugging tool and it looks great in a demo.

**Done when…:** UI shows the path under each answer.

### 8. Simple UI + Studio view

**Block:** D · 13:15–15:15

**Exactly what to do:** A Streamlit page shows the answer, path, latency and backend. Optional: run `langgraph dev` to open the graph in LangGraph Studio and screenshot it for the README.

**Done when…:** Screenshot of the graph saved.

### 9. Head-to-head evaluation

**Block:** E · 15:15–16:15

**Exactly what to do:** Run Day 2's 30 questions through three setups: the Day 2 pipeline, this agent on the local model, and this agent on an API model. Record accuracy (LLM judge vs. reference answer, checked by you on 10), correct refusals, % of questions where correction kicked in, average LLM calls per question, p50/p95 latency, and API cost (local = $0, but note your hardware).

**Done when…:** 3-column comparison table in README.

### 10. Check the graders themselves

**Block:** E · 15:15–16:15

**Exactly what to do:** Label 40 (question, chunk) pairs as relevant or not. Compare with the local grader's precision and recall. If the 8B grader is weak, try another local model or a hybrid (local generator, API grader) and document the trade-off.

**Done when…:** Grader accuracy reported.

### 11. Ship it

**Block:** F · 16:15–17:15

**Exactly what to do:** README: graph diagram, comparison table, privacy-mode explanation, hardware used, limitations.

**Done when…:** Repo public + pinned.

### 12. Post + interview prep

**Block:** G · 17:15–18:00

**Exactly what to do:** Post template + rehearse.

**Done when…:** Post scheduled.


## 3 · MAKE IT STAND OUT (what recruiters and interviewers notice)

- ★ A 3-way comparison (naive RAG vs. local self-correcting vs. API self-correcting) that reasons about quality, latency and cost together.

- ★ Measured grader accuracy. Most people trust their LLM graders blindly.

- ★ Privacy mode (ALLOW_WEB=false, fully offline): talk about regulated industries.

- ★ The path trace returned with every answer, which makes the system explainable.


## 4 · METRICS TO MEASURE (these feed your resume bullets and post)

| # | Metric | How to measure it |
| --- | --- | --- |
| 1 | Accuracy | LLM judge vs. reference answers on 30 questions; spot-check 10 by hand. |
| 2 | Correction trigger rate | % of questions where a rewrite, web fallback or regeneration happened. |
| 3 | LLM calls per question | Average and max; this is what drives latency and cost. |
| 4 | Grader precision / recall | Against your 40 hand-labeled pairs. |
| 5 | Latency p50 / p95 and API cost | Per backend. |

## 5 · COMMON PITFALLS AND FIXES

| # | Pitfall | Fix |
| --- | --- | --- |
| 1 | Local model returns malformed JSON | Tiny schemas, temperature 0, retry once, then a safe default route. |
| 2 | Grader too strict, so it rewrites forever | Cap the loops; tune the prompt against your labeled pairs. |
| 3 | Latency explodes because graders run per chunk | Batch the grading, grade only the top 4, or use a smaller grader model. |
| 4 | Web fallback sends a sensitive question to the internet | ALLOW_WEB flag; redact before searching; default off. |
| 5 | Notebook code uses older APIs | It's archived reference; follow the current docs page and pin versions in pyproject.toml. |

## 6 · WHAT YOU'LL LEARN

- • Agentic RAG patterns (Corrective RAG, Self-RAG, Adaptive RAG) and when each helps.

- • Using LLMs as graders and checking whether the graders are any good.

- • Control-flow loops with caps, so self-correction never becomes self-destruction.

- • Running open-weight models locally and what you trade for privacy and $0 API cost.

- • Writing a trade-off analysis an engineering manager can act on.


## 7 · RESUME BULLETS: Google XYZ formula (“Accomplished [X] as measured by [Y], by doing [Z]”)

Numbers in [brackets] are targets/examples. Replace each with your measured value from block E before using it. The impact column is the business reason the number matters; use it when you talk about the bullet.

**#** | **Resume bullet** | **Impact once implemented**

### 1

Increased answer accuracy from [70]% to [86]% on a [30]-question benchmark by building a LangGraph self-correcting RAG agent that grades retrieved chunks, rewrites weak queries and checks answers for grounding before responding.

**Impact once implemented:** Each corrected answer is a wrong decision or support ticket avoided.

### 2

Reduced unsupported claims by [X]% while running 100% on-device (Ollama, 8B model, $0 API spend) by adding hallucination and answer-relevance graders with capped retry loops.

**Impact once implemented:** Makes RAG possible for privacy-restricted teams that cannot send data to external APIs.

### 3

Validated LLM graders against [40] hand-labeled pairs ([X]% agreement) and published a quality/latency/cost comparison of local vs. API backends to guide model selection.

**Impact once implemented:** Shows evidence-based model selection instead of defaulting to the biggest model.

### 4

Kept average cost low by triggering correction on only [X]% of questions (adaptive routing), adding just [Y] LLM calls per question on average.

**Impact once implemented:** Shows you know agentic patterns cost more and you designed to pay that cost only when needed.


## 8 · INTERVIEW QUESTIONS YOU'LL LIKELY GET, AND HOW TO SHINE

**#** | **Question** | **Strong answer (rewrite in your own words, with your numbers)** | **How to shine**

### 1. Explain Corrective RAG, Self-RAG and Adaptive RAG. How do they differ?

**Strong answer (rewrite in your own words, with your numbers):** They all add self-checks to RAG, at different points. Corrective RAG checks retrieval: it grades retrieved documents and, if they're weak, rewrites the query or falls back to another source like web search. Self-RAG checks generation: it reflects on whether the answer is supported by the documents and useful, and retries if not. Adaptive RAG checks the question first and routes it (no retrieval, single retrieval, or a heavier iterative path) based on complexity. I combined all three: a router up front, a document grader, and hallucination plus answer graders at the end, each with a retry cap.

**How to shine:** Draw it if there's a whiteboard. Three checkpoints: before, middle, after.

### 2. What are the risks of using an LLM as a grader, and how did you handle them?

**Strong answer (rewrite in your own words, with your numbers):** Graders can be inconsistent, biased toward longer or more confident text, and they add latency and cost. I kept them binary with tiny schemas at temperature 0, which makes them more stable. Then I measured them: I labeled 40 question-chunk pairs and computed precision and recall, which was [X]/[Y] for the local model. That told me where the grader was too strict, so I adjusted the prompt and re-measured. You can't trust a grader you haven't graded.

**How to shine:** End with that last line. It sticks.

### 3. Why run locally? What did you give up?

**Strong answer (rewrite in your own words, with your numbers):** Privacy and cost: no data leaves the machine and API spend is zero, which is the deciding factor for some regulated teams. I gave up quality and speed. On my set the local version scored [X] vs. [Y] for the API model, structured output was less reliable, and latency was [Z]. A middle ground I tested is local generation with an API grader, or the reverse, depending on which data is sensitive.

**How to shine:** Numbers make this answer. Have them memorized.

### 4. How do you stop self-correcting systems from looping?

**Strong answer (rewrite in your own words, with your numbers):** Every loop has a counter in state and a maximum, such as 2 regenerations and 1 rewrite, and I also set the graph's recursion limit as a backstop. When the caps are hit, the system doesn't crash; it returns its best answer with an explicit uncertainty note, or refuses. I log the path, so I can see how often caps are reached; if that rate climbs, the grader is probably too strict.

**How to shine:** Mention graceful degradation: an answer with a caveat beats an error.

### 5. When would you NOT use agentic RAG?

**Strong answer (rewrite in your own words, with your numbers):** When latency or cost matters more than the last few points of accuracy, as in autocomplete, high-volume FAQ bots, or simple lookups. Agentic RAG can multiply LLM calls by 2–4×. In my design, correction triggered on only [X]% of questions, so average cost stayed close to naive RAG while hard questions got the extra effort. That adaptive part is what makes it production-viable.

**How to shine:** Showing you know when not to use a technique signals seniority.

### 6. How would you serve local models in production?

**Strong answer (rewrite in your own words, with your numbers):** For production I'd use a dedicated inference server such as vLLM or TGI on a GPU, with batching and quantization chosen by measuring the quality drop, plus autoscaling, health checks and a fallback model. I'd keep the same OpenAI-compatible interface so the app code doesn't change. Ollama is great for development and small internal tools, but I'd load-test before promising throughput.

**How to shine:** Name the serving trade-offs: batching, quantization, GPU memory.


## 9 · LINKEDIN POST (copy, then replace every [bracket] with your real numbers and links)

```text
What if your RAG system could notice it was about to be wrong, and fix itself? 🔁

Today I built a self-correcting RAG agent with LangGraph that:
✅ Routes each question (documents / web / answer directly)
✅ Grades every retrieved chunk for relevance
✅ Rewrites the query when retrieval is weak
✅ Checks its own answer for hallucinations before replying

And it runs 100% locally on an 8B model through Ollama. No data leaves the machine, $0 in API spend.

On the same [30]-question benchmark as my last project:
• Naive RAG: [70]% accurate
• Self-correcting (local): [8X]%
• Self-correcting (API model): [8X]%
• Correction only triggered on [X]% of questions, so average cost barely moved

Bonus lesson: I hand-labeled [40] examples to test my LLM graders. You can't trust a grader you haven't graded.

Code: [GitHub link]

#RAG #LocalLLM #Ollama #LangGraph #AgenticAI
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
