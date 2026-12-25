# DAY 02 · Production-Grade Document Q&amp;A: Hybrid Search, Reranking, and RAG Evals

> Source: [Day 02 · Production RAG](https://docs.google.com/spreadsheets/u/0/d/1c_cSw83P9VxskJicTn9qtjJ5INYW3bKd/htmlview) — `20_Agentic_AI_Projects_in_20_Days.xlsx`.
> Imported reference instructions only; project work, example metrics and checklist items are not marked complete.

Phase 1 · Foundations   ·   Difficulty: Intermediate   ·   ~8 focused hours (blocks A–G)

Original calendar date formula: `=Calendar!B7` (dynamic in the workbook).

[← Overview](README.md) · [Calendar](https://docs.google.com/spreadsheets/u/0/d/1c_cSw83P9VxskJicTn9qtjJ5INYW3bKd/htmlview) · [← Day 01](day-01-deep-research.md) · [Next →](day-03-self-correcting-rag.md)

[Shared setup guide](setup-guide.md) · [All 20 projects](README.md)


## PROJECT CARD

### Topics covered
Ingestion &amp; chunking · embeddings · vector database (Qdrant) · hybrid BM25 + vector retrieval · reciprocal rank fusion · cross-encoder reranking · grounded answers with page citations · refusal when the answer isn't there · RAGAS evaluation · FastAPI

### Tech stack
LlamaIndex, Qdrant (Docker), BM25 retriever, sentence-transformers cross-encoder, local Hugging Face embeddings, RAGAS, FastAPI, Streamlit

### Why this gets interviews
RAG is the most common thing companies ship with LLMs, and most portfolio RAG apps stop at “upload a PDF, ask a question”. Interviewers probe what those skip: chunking choices, hybrid search, reranking, refusing when the answer isn't in the documents, and proving quality with numbers. This project answers each of those with an experiment you ran yourself.

### What you'll build
A Q&amp;A service over a real document set of 300+ pages. Pick one: 3–5 public company annual reports, a university's policy handbooks, or a product's documentation. Every answer cites document and page, and when retrieval confidence is low it says it doesn't know. Upgrades over the repo's single-PDF, in-memory version: a persistent vector DB, page metadata, a chunking experiment, hybrid retrieval, reranking, a 30-question eval set scored with RAGAS, and an API.

### Architecture (flow)
PDFs → loader (page-level metadata: file, page) → strip repeated headers/footers → chunker (test 256 / 512 / 1024 tokens, 10–15% overlap) → local embeddings → Qdrant collection ║ Query → [BM25 retriever ∥ vector retriever] → reciprocal rank fusion (top 20) → cross-encoder rerank (top 5) → score threshold check → answer with [file p.N] citations OR “I couldn't find this in the documents” → FastAPI /ask + Streamlit UI

### Base project (from the repo)
[Repo agent: 03-pdf-qa-agent  ↗](https://github.com/ashishpatel26/500-AI-Agents-Projects/tree/main/agents/03-pdf-qa-agent)

### Current references
[LlamaIndex  ↗](https://github.com/run-llama/llama_index)

[Qdrant Python client  ↗](https://github.com/qdrant/qdrant-client)

[RAGAS (RAG evaluation)  ↗](https://github.com/explodinggradients/ragas)


## 1 · SETUP (block B · 08:30–09:30)

**#** | **Step** | **Details** | **✓**

### 1. Start Qdrant

Runs locally in Docker with data persisted to a folder.

**Command / config**

```text
docker run -p 6333:6333 -v $(pwd)/qdrant_data:/qdrant/storage qdrant/qdrant
```

### 2. Install packages

Local embeddings mean re-indexing costs nothing.

**Command / config**

```text
uv add llama-index llama-index-vector-stores-qdrant llama-index-retrievers-bm25 \
  llama-index-embeddings-huggingface sentence-transformers qdrant-client \
  ragas fastapi uvicorn streamlit pypdf python-dotenv
```

### 3. Collect documents

Put 3–5 PDFs in data/. Record each one's source URL in data/SOURCES.md so you can credit them in the README.

**Command / config**

```text
mkdir -p data evals
```

### 4. Run the repo baseline

Run 03-pdf-qa-agent (in its own venv, with its pinned requirements) on one of your PDFs with 5 questions. Save the answers.

**Command / config**

```text
cd 500-AI-Agents-Projects/agents/03-pdf-qa-agent && pip install -r requirements.txt && python agent.py
```


## 2 · BUILD STEPS (your day plan, by time block)

A 08:00–08:30 Understand   B 08:30–09:30 Set up + run the repo baseline   C 09:30–12:30 Build the core   D 13:15–15:15 Production upgrades   E 15:15–16:15 Evaluate &amp; measure   F 16:15–17:15 Ship: README, demo, deploy   G 17:15–18:00 LinkedIn post + interview prep

**Block** | **Step** | **Exactly what to do** | **Done when…** | **✓**

### 1. Write the eval set FIRST

**Block:** A · 08:00–08:30

**Exactly what to do:** Before building anything, write 30 questions with reference answers and the page each answer lives on: 20 answerable, 5 that need two passages combined, and 5 that the documents can't answer. Writing evals first keeps you honest, and it's a strong interview line.

**Done when…:** evals/qa.jsonl has 30 rows {question, answer, file, page, type}.

### 2. Ingestion with metadata

**Block:** C · 09:30–12:30

**Exactly what to do:** Load PDFs page by page so every chunk carries {file_name, page_label}. Remove headers and footers that repeat on every page, because they pollute retrieval. Store everything in Qdrant through QdrantVectorStore. Use a small local embedding model (e.g., a BGE-small model via HuggingFaceEmbedding) and save its name in the collection metadata.

**Done when…:** Collection shows the expected node count; metadata is visible on a sample node.

### 3. Chunking experiment

**Block:** C · 09:30–12:30

**Exactly what to do:** Build 3 indexes with SentenceSplitter: chunk_size 256, 512 and 1024, overlap about 10–15%. For each, measure hit rate@5 on your 20 answerable questions (is the gold page in the top 5?). Keep the winner, and keep the table.

**Done when…:** Chunking results table saved to README.

### 4. Hybrid retrieval

**Block:** C · 09:30–12:30

**Exactly what to do:** Vector search misses exact terms like product codes, acronyms and names, while BM25 misses paraphrases. Build a BM25Retriever over the same nodes and combine it with the vector retriever via QueryFusionRetriever(mode="reciprocal_rerank", similarity_top_k=20, num_queries=1). Re-measure hit rate@5.

**Done when…:** Hybrid hit rate recorded.

### 5. Reranking

**Block:** C · 09:30–12:30

**Exactly what to do:** Add SentenceTransformerRerank with a cross-encoder (e.g., an ms-marco MiniLM model) to cut the fused top-20 down to the top 5. Measure again. The usual pattern is that hybrid search lifts recall and reranking lifts the precision of what the LLM actually sees.

**Done when…:** Rerank hit rate + added latency recorded.

### 6. Grounded answers + refusal

**Block:** C · 09:30–12:30

**Exactly what to do:** Prompt: answer only from the context, cite [file p.N] after each claim, and if the context doesn't contain the answer, reply exactly “I couldn't find this in the documents.” Add a code-level guard too: if the top rerank score falls below a threshold, refuse without calling the LLM. Choose the threshold by comparing score distributions for answerable and unanswerable eval questions.

**Done when…:** All 5 unanswerable questions refused; threshold documented.

### 7. API + UI + Docker

**Block:** D · 13:15–15:15

**Exactly what to do:** FastAPI POST /ask {question} returns {answer, citations:[{file, page, snippet}], latency_ms}, plus GET /health. Build a Streamlit front end with expandable source snippets, a Dockerfile, and a docker-compose.yml that starts Qdrant + API + UI.

**Done when…:** docker compose up brings up the full stack.

### 8. RAGAS evaluation across 3 configs

**Block:** E · 15:15–16:15

**Exactly what to do:** Run all 30 questions through (a) vector-only with default chunking (the repo's approach), (b) hybrid, and (c) hybrid + rerank. Score with RAGAS faithfulness, answer relevancy, context precision and context recall (follow the current RAGAS quickstart, since its API changes between versions). Use a fixed judge model at temperature 0 and report the mean of 2 runs. Add your own refusal accuracy.

**Done when…:** 3-row comparison table in README.

### 9. Error analysis

**Block:** E · 15:15–16:15

**Exactly what to do:** Read every failure and tag it: retrieval miss, bad chunk boundary, table/figure content, model ignored the context, or wrong refusal. The biggest category tells you the next improvement. Write it under “Next steps”.

**Done when…:** Failure categories with counts in README.

### 10. Ship it

**Block:** F · 16:15–17:15

**Exactly what to do:** README: architecture, chunking table, config comparison table, p50/p95 latency, cost per 1,000 queries, and limitations (scanned PDFs need OCR; tables lose structure). Add the demo GIF.

**Done when…:** Repo public + pinned.

### 11. Post + interview prep

**Block:** G · 17:15–18:00

**Exactly what to do:** Fill in the post template and rehearse the questions below.

**Done when…:** Post scheduled.


## 3 · MAKE IT STAND OUT (what recruiters and interviewers notice)

- ★ A chunking-experiment table plus a config-comparison table. They show you decide from data, not defaults.

- ★ Refusal on unanswerable questions measured separately. Most RAG demos never test it.

- ★ Local embeddings make re-indexing free; mention it as a cost decision.

- ★ docker compose up runs the whole stack, so a reviewer can try it in one command.

- ★ Stretch: add a table-aware PDF parser and show before/after accuracy on table questions.


## 4 · METRICS TO MEASURE (these feed your resume bullets and post)

| # | Metric | How to measure it |
| --- | --- | --- |
| 1 | Hit rate@5 | Share of answerable questions where the gold page is in the top 5 retrieved chunks. |
| 2 | Faithfulness / context precision (RAGAS) | Mean over the 30 questions; same judge model across configs. |
| 3 | Refusal accuracy | Correct refusals on the 5 unanswerable questions + wrong refusals on the 25 answerable ones. |
| 4 | Latency p50 / p95 | Timed in the API; rerank adds latency, so report it. |
| 5 | Cost per 1,000 queries | Tokens per query × price × 1,000 (embedding cost = $0 locally). |

## 5 · COMMON PITFALLS AND FIXES

| # | Pitfall | Fix |
| --- | --- | --- |
| 1 | Repeated headers/footers dominate retrieval | Strip them during ingestion (detect lines that repeat on most pages). |
| 2 | Tables come out as word soup | List it as a limitation; stretch goal is a table-aware parser. |
| 3 | RAGAS scores swing between runs | Fixed judge model, temperature 0, 2 runs, report the mean. |
| 4 | Embedding model changed but index didn't | Store the model name in collection metadata and rebuild when it changes. |
| 5 | Refusal threshold picked by gut feel | Pick it from score distributions of answerable vs. unanswerable eval questions. |

## 6 · WHAT YOU'LL LEARN

- • Chunk size and overlap trade-offs, measured rather than guessed.

- • Dense vs. sparse retrieval and why reciprocal rank fusion works without score normalization.

- • Bi-encoders vs. cross-encoders: speed vs. accuracy, and where each belongs in a pipeline.

- • How to evaluate retrieval and generation separately (hit rate, context precision, faithfulness).

- • Designing refusal behavior, plus serving RAG behind an API in Docker.


## 7 · RESUME BULLETS: Google XYZ formula (“Accomplished [X] as measured by [Y], by doing [Z]”)

Numbers in [brackets] are targets/examples. Replace each with your measured value from block E before using it. The impact column is the business reason the number matters; use it when you talk about the bullet.

**#** | **Resume bullet** | **Impact once implemented**

### 1

Improved retrieval hit rate@5 from [62]% to [91]% on a [30]-question benchmark by adding hybrid BM25 + vector search with reciprocal rank fusion and cross-encoder reranking to a LlamaIndex RAG pipeline over [400] pages.

**Impact once implemented:** Fewer “the bot couldn't find it” moments, which directly reduces escalations in internal-knowledge and support tools.

### 2

Raised answer faithfulness (RAGAS) from [0.7x] to [0.9x] and correctly refused [5/5] unanswerable questions by enforcing citation-grounded prompts and a rerank-score refusal threshold.

**Impact once implemented:** Hallucination risk is what blocks RAG in legal, finance and HR. Measured refusal behavior is what gets sign-off.

### 3

Cut re-indexing cost to $0 and kept p95 latency under [X] s by using local embeddings, a persistent Qdrant store, and a Dockerized FastAPI service.

**Impact once implemented:** Shows you can run RAG cheaply and reliably, not just in a notebook.

### 4

Chose chunk size from a controlled 3-way experiment (256/512/1024 tokens) instead of framework defaults, improving hit rate by [X] points; documented the trade-offs in the repo.

**Impact once implemented:** Evidence-based engineering decisions are exactly what senior interviewers listen for.


## 8 · INTERVIEW QUESTIONS YOU'LL LIKELY GET, AND HOW TO SHINE

**#** | **Question** | **Strong answer (rewrite in your own words, with your numbers)** | **How to shine**

### 1. How did you choose your chunk size?

**Strong answer (rewrite in your own words, with your numbers):** I didn't guess; I ran an experiment. I built three indexes at 256, 512 and 1024 tokens with about 12% overlap and measured hit rate@5 on 20 questions where I knew the gold page. Small chunks were precise but lost surrounding context, and large chunks pulled in noise and cost more tokens per answer. [512] won by [X] points on my documents. I'd re-run this for a new corpus, because policy manuals and code docs behave differently.

**How to shine:** Show the table on your screen if it's a video interview.

### 2. Why hybrid search? When does BM25 beat embeddings?

**Strong answer (rewrite in your own words, with your numbers):** Embeddings are great at paraphrase but weak on exact tokens: product codes, error IDs, acronyms, rare names. BM25 is the opposite. I fuse them with reciprocal rank fusion, which combines rankings instead of raw scores, so I don't have to normalize two incompatible score scales. On my set, hybrid lifted hit rate@5 from [X] to [Y], mostly on questions with specific terms.

**How to shine:** Give one concrete query from your eval set where BM25 saved the day.

### 3. Bi-encoder vs. cross-encoder: why rerank?

**Strong answer (rewrite in your own words, with your numbers):** A bi-encoder embeds the query and passages separately, so retrieval is fast and works at scale, but it's approximate. A cross-encoder reads the query and passage together and scores relevance much more accurately, but it costs one model pass per pair. So I use the bi-encoder (plus BM25) to get 20 candidates cheaply and the cross-encoder to pick the best 5. It added about [X] ms and raised precision of what the LLM sees by [Y].

**How to shine:** Always state the latency cost you paid; it shows judgment.

### 4. How do you evaluate a RAG system?

**Strong answer (rewrite in your own words, with your numbers):** I evaluate retrieval and generation separately, because they fail differently. For retrieval: hit rate@k and context precision/recall against gold pages. For generation: faithfulness (are claims supported by the retrieved context?) and answer relevancy, using RAGAS with a fixed judge model, plus refusal accuracy on unanswerable questions. I also read every failure and categorize it, and that categorization drives the next change.

**How to shine:** “I read every failure” is a strong signal.

### 5. Your RAG system answers confidently but wrong. How do you debug it?

**Strong answer (rewrite in your own words, with your numbers):** I trace one example end to end. Was the gold chunk retrieved at all? If not, it's a retrieval problem: chunking, missing terms (add BM25), or wrong metadata filters. If it was retrieved but ranked low, I adjust the reranker or top-k. If it was in the context and the model ignored it, it's a prompt or model issue, or ordering, since models can underuse the middle of long contexts. Then I add that question to the eval set so it can never silently regress.

**How to shine:** Use the phrase “turn every bug into an eval case”.

### 6. Some users shouldn't see some documents. How do you handle permissions?

**Strong answer (rewrite in your own words, with your numbers):** Permissions go in the retrieval layer, never in the prompt. Each chunk carries ACL metadata (allowed groups), and the vector-DB query applies a filter for the user's groups before similarity search, so restricted text never reaches the model. I'd re-index or update metadata when permissions change, log which chunks were served to whom, and test it with a user who should see nothing.

**How to shine:** Say “pre-filter, not post-filter”.


## 9 · LINKEDIN POST (copy, then replace every [bracket] with your real numbers and links)

```text
Most RAG demos never test the most important answer: "I don't know." 📚

So I built a document Q&A system and measured everything:

1️⃣ Chunking: tested 256 / 512 / 1024 tokens → [512] won by [X] pts
2️⃣ Hybrid search (BM25 + vectors, reciprocal rank fusion) → hit rate@5 [62]% → [84]%
3️⃣ Cross-encoder reranking → [91]%
4️⃣ A refusal threshold → it correctly refused [5/5] questions the documents couldn't answer

RAGAS faithfulness went from [0.7x] to [0.9x] across a [30]-question eval set I wrote before writing any code.

Stack: LlamaIndex · Qdrant · local embeddings ($0 re-indexing) · FastAPI · Docker

The lesson: RAG quality is mostly a retrieval problem. Measure retrieval separately, or you'll keep tuning prompts to fix a search issue.

Code + eval tables: [GitHub link]

How do you test RAG at your company?

#RAG #LLM #AIEngineering #LlamaIndex #GenAI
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
