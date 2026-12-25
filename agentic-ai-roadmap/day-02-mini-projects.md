# Day 02 — Production-Grade Document Q&A: mini-project build briefs

Source: [original Day 02 workbook instructions](day-02-production-rag.md). Prerequisites: [Day 01](day-01-mini-projects.md) model calls, structured outputs, evidence, citation checks and evaluation.

**Scope:** 18 mini-projects; all are pending. Descriptions only. Build in the listed dependency order. There is no minimum or maximum count: a separate project must teach a distinct, demonstrable learning objective. Consolidate supporting tasks, reuse earlier components rather than reteaching them, and split further only when a genuine new learning prerequisite warrants it.

For future implementation, follow [AGENTS.md](../AGENTS.md) and [PROJECT_CREATION_GUIDE.md](../PROJECT_CREATION_GUIDE.md). Each brief defines a runnable Python learning project or the final integration. Use the existing GradStudio replay format, progressive snapshots, real tests and explicit input/output examples. Prefer deterministic offline fixtures, opt-in live service calls, least-privilege permissions and no secrets or private data in source/logs. Label mock and real results separately, benchmark honestly, and preserve the original workbook's final feature requirements.

## Corpus and ingestion

| Mini-project | Build brief |
|---|---|
| **01 — Document Corpus and Gold-Standard Q&A Dataset** | Select 3–5 public PDFs totaling at least 300 pages, credit each source URL in `data/SOURCES.md`, and create `evals/qa.jsonl` before tuning retrieval. Include 20 single-passage, 5 multi-passage and 5 unanswerable questions with reference answers and gold file/page evidence (all supporting pages for multi-passage cases; no invented evidence for unanswerable cases). Validate counts and schema; demonstrate with a small synthetic PDF fixture. |
| **02 — Page-Aware PDF Ingestion and Cleanup** | Read PDF pages separately with pypdf/LlamaIndex, preserving file name, page label and original text. Detect and remove recurring headers/footers while retaining meaningful repeated body text, and flag missing/image-only/unreadable text. Demonstrate before/after metadata and test preservation of original page evidence. |
| **03 — Token-Based Document Chunker** | Use LlamaIndex SentenceSplitter to convert page text into chunks with stable node IDs, original file/page metadata and configurable token size/overlap. Demonstrate 256, 512 and 1024 token settings with 10–15% overlap; test boundary coverage and preserved evidence references. |
| **04 — Local Text Embedding and Semantic Similarity** | Encode passages and a query using a local Hugging Face embedding model (e.g., BGE-small), compare cosine similarities and rank paraphrases against unrelated texts. Show vector dimensions and scores; use fixed mock vectors offline and explain why model/version consistency matters. |

## Retrieval and ranking

| Mini-project | Build brief |
|---|---|
| **05 — Persistent Qdrant Document Index** | Write embedded nodes through LlamaIndex QdrantVectorStore to a local Qdrant collection, save embedding model identity and persist file/page metadata. Inspect the point count and a sample node; verify search after restart and reject or rebuild an incompatible collection when model identity changes. |
| **06 — Dense Vector Document Retriever** | Accept a question, embed it with the index's model and retrieve the top-k similar chunks from Qdrant with scores and page references. Compare an exact wording query with a paraphrase; validate result limits, empty collections and embedding mismatch errors. |
| **07 — Chunk-Size Benchmark and Hit Rate@5** | Build separate indexes at 256, 512 and 1024 tokens with 10–15% overlap while holding corpus, model and search settings constant. For the 20 single-passage questions, compute whether a gold page appears among the top five results; save each hit rate and choose the winning chunk size from measured results. |
| **08 — BM25 Keyword Retriever** | Create a LlamaIndex BM25Retriever over the same nodes used by the vector index. Query exact product codes, names and acronyms, output ranked chunks with lexical scores and compare failures on paraphrases against dense retrieval. |
| **09 — Hybrid Retrieval with Reciprocal Rank Fusion** | Combine the dense and BM25 rankings using QueryFusionRetriever with reciprocal rerank mode, one query and top 20 retrieval. Demonstrate duplicate-node merging and the reciprocal rank formula on a hand-checkable fixture; remeasure hit rate@5 on the same questions and compare to dense-only results. |
| **10 — Cross-Encoder Reranker** | Use SentenceTransformerRerank with a local cross-encoder (e.g., MS MARCO MiniLM) to rescore the fused 20 query/passage pairs and keep the best five. Show before/after rank, relevance scores, hit rate@5 and additional latency; test score ordering and fewer-than-five candidates. |

## Grounded answers and refusal

| Mini-project | Build brief |
|---|---|
| **11 — Citation-Grounded Document Q&A Generator** | Prepare bounded prompt context from the top five chunks with stable file/page/snippet records, removing duplicates. Reuse Day 01 structured output and citation checks to answer only from supplied context, cite `[file p.N]` after factual claims and reject unresolved references; return exactly `I couldn't find this in the documents.` when evidence is absent. Test single-page, multi-passage and unanswerable questions. |
| **12 — Confidence Calibration and Refusal Gate** | Compare top reranker-score distributions for answerable and unanswerable cases; tune a threshold on development examples, documenting the choice and any overlap. Refuse without invoking the LLM on low score or missing evidence, measure correct and false refusals on the 30-question benchmark and report if the target of 5/5 unanswerable refusals is missed. Do not describe the threshold as a guaranteed probability of correctness. |

## Evaluation and serving

| Mini-project | Build brief |
|---|---|
| **13 — Baseline and Comparative RAG Evaluation** | Run or adapt the original single-PDF baseline in an isolated environment for five examples, then evaluate all 30 benchmark questions through vector-only default chunking, hybrid, and hybrid plus reranking. Preserve contexts, answers/citations and question types; report RAGAS faithfulness, answer relevancy, context precision/recall with a fixed judge temperature 0 (mean of two runs), refusal accuracy, p50/p95 latency, stage timing and token-estimated cost per 1,000 queries. Separate zero local embedding API fees from compute costs and label fixture outputs versus measured results. |
| **14 — RAG Failure Analysis Dashboard** | Inspect each wrong answer, missed gold page and incorrect refusal; classify the primary cause as retrieval miss, bad chunk boundary, table/figure content, ignored context or wrong refusal. Produce grouped failure counts, concrete question/evidence examples and prioritized next improvements; convert failures into regression cases. |
| **15 — FastAPI Document Q&A Service** | Expose POST `/ask` accepting a validated question and returning answer, citations containing file/page/snippet, and latency_ms; expose GET `/health` with dependency readiness. Test successful requests, empty questions, unavailable index and standard refusal responses with a deterministic injected RAG pipeline. |
| **16 — Streamlit Document Q&A Explorer** | Build a small interface that calls the API, shows the answer and expandable source snippets linked to its page citations, plus latency and a clear refusal/error state. Demonstrate answerable and unanswerable questions against fixtures; keep model credentials out of the browser. |
| **17 — Dockerized RAG Stack** | Package the API and UI with Docker and configure docker-compose to start Qdrant, API and UI with persistent index storage, health checks and environment-based settings. Verify startup, indexing, a sample query and index reuse across restart; document optional real model credentials and use a local fixture mode for reproducible demonstration. |
| **18 — Production-Grade Document Q&A (Day 02 Integration)** | Combine page-aware cleaned ingestion, measured chunking, local embeddings and persistent Qdrant, hybrid top-20 fusion, cross-encoder top-five reranking, confidence refusal, grounded page-cited answers, FastAPI and Streamlit over the full corpus. Run the original 30-question benchmark, report three configurations, chunking results, refusal accuracy, p50/p95, cost per 1,000 and failure counts in reproducible results/README; include architecture, demo, one-command Docker startup and limitations for scanned PDFs/OCR and tables. Treat a table-aware parser comparison as an optional stretch only. |
