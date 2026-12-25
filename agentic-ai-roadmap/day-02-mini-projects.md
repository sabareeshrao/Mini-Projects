# Day 02 — Production-Grade Document Q&A: mini-project build briefs

Source: [original Day 02 workbook instructions](day-02-production-rag.md). Prerequisites: [Day 01 mini-project build briefs](day-01-mini-projects.md), especially basic LLM requests, structured outputs, evidence handling, citations and evaluation.

**Scope:** All 22 Day 02 mini-projects below are pending; this document contains descriptions only. Build them in order, reusing earlier concepts. The minimum is ten mini-projects per major project, with no upper limit: add an intermediate mini-project if a learner needs it rather than merging unrelated concepts to meet a count.

For future implementation, follow [AGENTS.md](../AGENTS.md) and [PROJECT_CREATION_GUIDE.md](../PROJECT_CREATION_GUIDE.md). Each brief defines an independently runnable Python learning project (or final integration). Use the existing GradStudio replay format, progressive source snapshots, real tests, and explicit input/output examples. Prefer deterministic offline fixtures or mocks; make live model and service execution optional where practical, label simulations accurately, and never fabricate benchmark results. The original workbook remains the authority for Day 02's final requirements.

## Foundations — corpus, evaluation and ingestion

| Mini-project | Build brief |
|---|---|
| **01 — Document Corpus and Gold-Standard Q&A Dataset** | Select 3–5 public PDFs totaling at least 300 pages, credit each source URL in `data/SOURCES.md`, and create `evals/qa.jsonl` before tuning retrieval. Include 20 single-passage, 5 multi-passage and 5 unanswerable questions with reference answers and gold file/page evidence (all supporting pages for multi-passage cases; no invented evidence for unanswerable cases). Validate counts and schema; demonstrate with a small synthetic PDF fixture. |
| **02 — Page-Aware PDF Reader** | Load each PDF page separately using pypdf/LlamaIndex and emit page records containing text, file name and page label. Demonstrate with a two-page fixture, preserve printed page labels when available and handle unreadable, empty or image-only pages explicitly rather than silently pretending they contain text. |
| **03 — PDF Header and Footer Cleaner** | Accept page records and remove recurring headers/footers detected across pages while preserving body text, page identity and an untouched original. Show before/after output for repetitive and nonrepetitive lines; test that meaningful repeated body text is not inadvertently stripped. |
| **04 — Token-Based Document Chunker** | Use LlamaIndex SentenceSplitter to convert page text into chunks with stable node IDs, original file/page metadata and configurable token size/overlap. Demonstrate 256, 512 and 1024 token settings with 10–15% overlap; test boundary coverage and preserved evidence references. |
| **05 — Local Text Embedding and Semantic Similarity** | Encode passages and a query using a local Hugging Face embedding model (e.g., BGE-small), compare cosine similarities and rank paraphrases against unrelated texts. Show vector dimensions and scores; use fixed mock vectors offline and explain why model/version consistency matters. |
| **06 — Single-PDF RAG Baseline** | Run or adapt the workbook's linked 03-pdf-qa-agent in its own isolated environment on one PDF and five questions; capture actual answers, retrieved evidence when available and timings. Use a clearly labeled fixture fallback if live execution is unavailable; retain the vector-only/default-chunking baseline for later experiments rather than fabricating results. |

## Retrieval — persistent vectors, sparse search and ranking

| Mini-project | Build brief |
|---|---|
| **07 — Persistent Qdrant Document Index** | Write embedded nodes through LlamaIndex QdrantVectorStore to a local Qdrant collection, save embedding model identity and persist file/page metadata. Inspect the point count and a sample node; verify search after restart and reject or rebuild an incompatible collection when model identity changes. |
| **08 — Dense Vector Document Retriever** | Accept a question, embed it with the index's model and retrieve the top-k similar chunks from Qdrant with scores and page references. Compare an exact wording query with a paraphrase; validate result limits, empty collections and embedding mismatch errors. |
| **09 — Chunk-Size Benchmark and Hit Rate@5** | Build separate indexes at 256, 512 and 1024 tokens with 10–15% overlap while holding corpus, model and search settings constant. For the 20 single-passage questions, compute whether a gold page appears among the top five results; save each hit rate and choose the winning chunk size from measured results. |
| **10 — BM25 Keyword Retriever** | Create a LlamaIndex BM25Retriever over the same nodes used by the vector index. Query exact product codes, names and acronyms, output ranked chunks with lexical scores and compare failures on paraphrases against dense retrieval. |
| **11 — Hybrid Retrieval with Reciprocal Rank Fusion** | Combine the dense and BM25 rankings using QueryFusionRetriever with reciprocal rerank mode, one query and top 20 retrieval. Demonstrate duplicate-node merging and the reciprocal rank formula on a hand-checkable fixture; remeasure hit rate@5 on the same questions and compare to dense-only results. |
| **12 — Cross-Encoder Reranker** | Use SentenceTransformerRerank with a local cross-encoder (e.g., MS MARCO MiniLM) to rescore the fused 20 query/passage pairs and keep the best five. Show before/after rank, relevance scores, hit rate@5 and additional latency; test score ordering and fewer-than-five candidates. |

## Grounded generation — evidence and refusal

| Mini-project | Build brief |
|---|---|
| **13 — Citation-Ready Context Builder** | Turn the five retrieved chunks into a bounded prompt context and a citation registry of file, page, source snippet and node ID. Retain exact evidence for claims, handle duplicate passages and ensure the rendered citation references resolve to real supplied chunks. |
| **14 — Document-Grounded Q&A Generator** | Reuse Day 01 model and structured-output skills to answer only from supplied context, citing `[file p.N]` after each claim. Reject references to nonexistent sources, preserve snippets for verification and return exactly `I couldn't find this in the documents.` when the answer lacks evidence; test single-page, combined-passage and unanswerable inputs. |
| **15 — Confidence Calibration and Refusal Gate** | Compare top reranker-score distributions for answerable and unanswerable cases; tune a threshold on development examples, documenting the choice and any overlap. Refuse without invoking the LLM on low score or missing evidence, measure correct and false refusals on the 30-question benchmark and report if the target of 5/5 unanswerable refusals is missed. Do not describe the threshold as a guaranteed probability of correctness. |

## Evaluation — retrieval quality, generation quality and costs

| Mini-project | Build brief |
|---|---|
| **16 — Side-by-Side RAG Evaluation Harness** | Run all 30 benchmark questions through vector-only default chunking, hybrid retrieval and hybrid plus reranking, preserving retrieved contexts, answers, citations and question type per configuration. Use version-compatible RAGAS faithfulness, answer relevancy, context precision and context recall; fix judge model and temperature 0 and report means of two runs plus refusal accuracy, with offline mock scores labeled separately. |
| **17 — RAG Failure Analysis Dashboard** | Inspect each wrong answer, missed gold page and incorrect refusal; classify the primary cause as retrieval miss, bad chunk boundary, table/figure content, ignored context or wrong refusal. Produce grouped failure counts, concrete question/evidence examples and prioritized next improvements; convert failures into regression cases. |
| **18 — RAG Latency and Cost Profiler** | Measure ingestion and query stages separately, especially retrieval, reranking and generation; calculate p50/p95 query latency and token-based estimated cost per 1,000 queries. Record model prices and assumptions with date when actual live pricing is used, show zero local embedding API charges separately from compute cost, and avoid reporting mock timings as production results. |

## Serving — API, client and final integration

| Mini-project | Build brief |
|---|---|
| **19 — FastAPI Document Q&A Service** | Expose POST `/ask` accepting a validated question and returning answer, citations containing file/page/snippet, and latency_ms; expose GET `/health` with dependency readiness. Test successful requests, empty questions, unavailable index and standard refusal responses with a deterministic injected RAG pipeline. |
| **20 — Streamlit Document Q&A Explorer** | Build a small interface that calls the API, shows the answer and expandable source snippets linked to its page citations, plus latency and a clear refusal/error state. Demonstrate answerable and unanswerable questions against fixtures; keep model credentials out of the browser. |
| **21 — Dockerized RAG Stack** | Package the API and UI with Docker and configure docker-compose to start Qdrant, API and UI with persistent index storage, health checks and environment-based settings. Verify startup, indexing, a sample query and index reuse across restart; document optional real model credentials and use a local fixture mode for reproducible demonstration. |
| **22 — Production-Grade Document Q&A (Day 02 Integration)** | Combine page-aware cleaned ingestion, measured chunking, local embeddings and persistent Qdrant, hybrid top-20 fusion, cross-encoder top-five reranking, confidence refusal, grounded page-cited answers, FastAPI and Streamlit over the full corpus. Run the original 30-question benchmark, report three configurations, chunking results, refusal accuracy, p50/p95, cost per 1,000 and failure counts in reproducible results/README; include architecture, demo, one-command Docker startup and limitations for scanned PDFs/OCR and tables. Treat a table-aware parser comparison as an optional stretch only. |
