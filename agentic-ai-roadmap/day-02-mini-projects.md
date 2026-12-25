# Day 02 — Production-Grade Document Q&A: mini-project build briefs

Source: [original Day 02 workbook instructions](day-02-production-rag.md). Read the [shared implementation contract](IMPLEMENTATION_CONTRACT.md), [AGENTS.md](../AGENTS.md) and [PROJECT_CREATION_GUIDE.md](../PROJECT_CREATION_GUIDE.md) before any future implementation.

**Scope:** 19 mini-project specifications; 9 completed, 10 required pending. No minimum or maximum count. Build only a separately requested project. Follow the learning-order index and direct dependencies; IDs are stable identifiers, not sorting keys. Newly identified prerequisites may appear before lower-numbered established IDs. Reuse earlier tested interfaces and do not rebuild unrelated components. Acceptance checks are future requirements, not claims that pending code or evaluations exist.

**Just-in-time tool readiness:** pypdf/LlamaIndex, local embedding and cross-encoder models, Docker/Qdrant, BM25, RAGAS, FastAPI/Streamlit; verify Docker and index readiness before live integration. Fixture mode is not proof of service startup. Check needed tools at the relevant project, not all at once. A static replay or fixture is not verified operation of a real service.

## Learning-order index

| Order | Stable ID | Mini-project | Status |
|---:|---|---|---|
| 1 | [D02-M01](#d02-m01) | Document Corpus and Gold-Standard Q&A Dataset | Completed |
| 2 | [D02-M02](#d02-m02) | Page-Aware PDF Ingestion and Cleanup | Completed |
| 3 | [D02-M03](#d02-m03) | Token-Based Document Chunker | Completed |
| 4 | [D02-M04](#d02-m04) | Local Text Embedding and Semantic Similarity | Completed |
| 5 | [D02-M19](#d02-m19) | Local Docker Service Lifecycle and Persistent Volumes | Completed |
| 6 | [D02-M05](#d02-m05) | Persistent Qdrant Document Index | Completed |
| 7 | [D02-M06](#d02-m06) | Dense Vector Document Retriever | Completed |
| 8 | [D02-M07](#d02-m07) | Chunk-Size Benchmark and Hit Rate@5 | Completed |
| 9 | [D02-M08](#d02-m08) | BM25 Keyword Retriever | Completed |
| 10 | [D02-M09](#d02-m09) | Hybrid Retrieval with Reciprocal Rank Fusion | Required pending |
| 11 | [D02-M10](#d02-m10) | Cross-Encoder Reranker | Required pending |
| 12 | [D02-M11](#d02-m11) | Citation-Grounded Document Q&A Generator | Required pending |
| 13 | [D02-M12](#d02-m12) | Confidence Calibration and Refusal Gate | Required pending |
| 14 | [D02-M13](#d02-m13) | Baseline and Comparative RAG Evaluation | Required pending |
| 15 | [D02-M14](#d02-m14) | RAG Failure Analysis Dashboard | Required pending |
| 16 | [D02-M15](#d02-m15) | FastAPI Document Q&A Service | Required pending |
| 17 | [D02-M16](#d02-m16) | Streamlit Document Q&A Explorer | Required pending |
| 18 | [D02-M17](#d02-m17) | Dockerized RAG Stack | Required pending |
| 19 | [D02-M18](#d02-m18) | Production-Grade Document Q&A (Day 02 Integration) | Required pending |

## Corpus and ingestion

<a name="d02-m01"></a>
### D02-M01 — [Document Corpus and Gold-Standard Q&A Dataset](../ai-d02-m01-document-corpus/) (Completed)

- **Status:** Completed independently at the learner’s request; verified all three original public PDFs (366 physical pages), 30 labels and anchors, real fixture CLI, 17 pytest cases, and replay. D01-M18 knowledge prerequisite deferred; no integration or retrieval score claimed. [Runnable project](../ai-d02-m01-document-corpus/project/) · [Simulator](https://sabareeshrao.github.io/Mini-Projects/ai-d02-m01-document-corpus/#step=0).
- **Learning objective:** Design a retrieval/generation benchmark before tuning.
- **Prerequisites and reuse:** [D01-M18](day-01-mini-projects.md#d01-m18) — Research Baseline and Evaluation Harness.
- **Build brief:** Select 3–5 public PDFs totaling at least 300 pages, credit each source URL in `data/SOURCES.md`, and create `evals/qa.jsonl` before tuning retrieval. Include 20 single-passage, 5 multi-passage and 5 unanswerable questions with reference answers and gold file/page evidence (all supporting pages for multi-passage cases; no invented evidence for unanswerable cases). Validate counts and schema; demonstrate with a small synthetic PDF fixture.
- **Example input:** 3–5 approved PDFs (≥300 total pages); 30 labels including 20 single, 5 multi, 5 unanswerable.
- **Expected output:** data/SOURCES.md and evals/qa.jsonl with file/page gold evidence.
- **Acceptance criteria:** Validate counts and gold references; no evidence for unanswerable; tiny synthetic fixture works.

<a name="d02-m02"></a>
### D02-M02 — [Page-Aware PDF Ingestion and Cleanup](../ai-d02-m02-page-aware-pdf-ingestion/) (Completed)

- **Status:** Completed locally — actual prior corpus-benchmark package reused; 366 physical pages preserved, 362 recurring edge lines removed, all 30 gold references retained in original and cleaned text, 17 pytest checks and replay verified. Real synthetic PDF covers text, no-text and image-only pages; unreadable case tested with a controlled exception. [Runnable project](../ai-d02-m02-page-aware-pdf-ingestion/project/) · [Simulator](https://sabareeshrao.github.io/Mini-Projects/ai-d02-m02-page-aware-pdf-ingestion/#step=0).
- **Learning objective:** Preserve document provenance while cleaning repeated layout noise.
- **Prerequisites and reuse:** [D02-M01](day-02-mini-projects.md#d02-m01) — Document Corpus and Gold-Standard Q&A Dataset.
- **Build brief:** Read PDF pages separately with pypdf/LlamaIndex, preserving file name, page label and original text. Detect and remove recurring headers/footers while retaining meaningful repeated body text, and flag missing/image-only/unreadable text. Demonstrate before/after metadata and test preservation of original page evidence.
- **Example input:** Two-page fixture with repeated header, body and one blank page.
- **Expected output:** Page records, raw/cleaned text, page labels and extraction flags.
- **Acceptance criteria:** Repeated header removed; meaningful body preserved; blank/image-only flagged; metadata stable.

<a name="d02-m03"></a>
### D02-M03 — [Token-Based Document Chunker](../ai-d02-m03-token-based-document-chunker/) (Completed)

- **Status:** Completed locally — actual LlamaIndex SentenceSplitter and tiktoken; original D02-M02 package reused. 366 physical pages covered; 256/512/1024 token budgets with 32/64/128 target overlap produced 1,146/611/373 chunks; 30/30 original gold anchors contained within at least one chunk for each setting. 20 pytest cases and 79-step replay verified. Overlap is a target; no retrieval winner claimed. [Runnable project](../ai-d02-m03-token-based-document-chunker/project/) · [Simulator](https://sabareeshrao.github.io/Mini-Projects/ai-d02-m03-token-based-document-chunker/#step=0).
- **Learning objective:** Control token-boundaries and overlap without losing evidence.
- **Prerequisites and reuse:** [D02-M02](day-02-mini-projects.md#d02-m02) — Page-Aware PDF Ingestion and Cleanup.
- **Build brief:** Use LlamaIndex SentenceSplitter to convert page text into chunks with stable node IDs, original file/page metadata and configurable token size/overlap. Demonstrate 256, 512 and 1024 token settings with 10–15% overlap; test boundary coverage and preserved evidence references.
- **Example input:** Page fixture longer than 256 tokens with known sentence near boundary.
- **Expected output:** Chunk IDs/text and original page metadata at configured size and overlap.
- **Acceptance criteria:** Verify coverage, unique stable IDs, 256/512/1024 configurations and 10–15% overlap.

<a name="d02-m04"></a>
### D02-M04 — [Local Text Embedding and Semantic Similarity](../ai-d02-m04-local-text-embedding/) (Completed)

- **Status:** Completed locally — original D02-M03 library and actual chunk JSONL reused. Fixed 3-dimensional geometry scores 1.0/0.8/0.0; real pinned BGE-small v1.5 ONNX CPU inference produces 384-dimensional vectors and ranked the index paraphrase first (0.7857), ahead of backups (0.6031) and unrelated text (0.3662). Verified 18 deterministic and 4 real-model pytest cases, artifact hashes, 512-model-token limit, identity/dimension guards, provenance and 97-step replay. No vector index or retrieval-quality benchmark claimed. [Runnable project](../ai-d02-m04-local-text-embedding/project/) · [Simulator](https://sabareeshrao.github.io/Mini-Projects/ai-d02-m04-local-text-embedding/#step=0).
- **Learning objective:** Understand embeddings and semantic similarity in isolation.
- **Prerequisites and reuse:** [D02-M03](day-02-mini-projects.md#d02-m03) — Token-Based Document Chunker; [D01-M22](day-01-mini-projects.md#d01-m22) — Python Typed Records and JSON Serialization.
- **Build brief:** Encode passages and a query using a local Hugging Face embedding model (e.g., BGE-small), compare cosine similarities and rank paraphrases against unrelated texts. Show vector dimensions and scores; use fixed mock vectors offline and explain why model/version consistency matters. Explain dimensions, dot product, norm and zero-vector handling through a hand-computable fixture before using a local embedding model.
- **Example input:** Query 'fast database lookups'; matching paraphrase and unrelated passage; fixed vectors.
- **Expected output:** Vector dimensions, similarity scores and ranked passages.
- **Acceptance criteria:** Cosine fixture ordering exactly expected; same model for query/text; empty/mismatched inputs fail safely.

## Retrieval and ranking

<a name="d02-m19"></a>
### D02-M19 — [Local Docker Service Lifecycle and Persistent Volumes](../ai-d02-m19-docker-service-lifecycle/) (Completed)

- **Status:** Completed — real HTTP fixture; 10 native tests passed, pinned non-root image, loopback-only mapping and named volume. All 8 actual Docker lifecycle checkpoints passed on Docker 29.4.2 in [GitHub Actions](https://github.com/sabareeshrao/Mini-Projects/actions/runs/51708516387/job/159846744022): original record survived restart and container recreation; deliberately unhealthy instance returned HTTP 503; disposable resources removed. 104-step replay verified; manual commands show expected output and final script result is captured from CI. [Runnable project](../ai-d02-m19-docker-service-lifecycle/project/) · [Simulator](https://sabareeshrao.github.io/Mini-Projects/ai-d02-m19-docker-service-lifecycle/#step=0).
- **Learning objective:** Understand images, containers, isolated services, ports, logs, health checks and persistence before using Qdrant.
- **Prerequisites and reuse:** [D01-M21](day-01-mini-projects.md#d01-m21) — Modular Python Project and Reproducible Test Environment; [D01-M23](day-01-mini-projects.md#d01-m23) — HTTP and JSON API Client Fundamentals.
- **Build brief:** Run a tiny local fixture HTTP service in a non-privileged container with loopback-only port mapping and an explicitly named data volume. Teach image versus container, build/pull, run/stop/remove, inspect/logs/health, environment config and data survival across container recreation. Avoid host/credential mounts and explain actual Docker runtime versus static replay. Container image/runtime are real prerequisites for true service integration; use fixture transcript only when unavailable and label unverified.
- **Example input:** Local service storing one sample record; stop/remove and recreate container with the same disposable volume.
- **Expected output:** Health response, port/logs, sample record retained after recreation and cleanup transcript.
- **Acceptance criteria:** Verify actual local Docker when available, loopback-only service, persistent record after restart, explicit failed-health example and no privileged/host-secret mounts.

<a name="d02-m05"></a>
### D02-M05 — [Persistent Qdrant Document Index](../ai-d02-m05-persistent-qdrant-index/) (Completed)

- **Status:** Completed — actual D02-M03 chunks and D02-M04 embeddings written through LlamaIndex QdrantVectorStore; 17 local disk tests passed, actual 3 BGE points with 384 dimensions reopened and retrieved demo.pdf page 1 at cosine 0.7857. Exact model/schema metadata, deterministic UUIDs, idempotent upsert, original provenance and refusal verified. 111-step replay. All 7 actual Docker service checks passed in [GitHub Actions](https://github.com/sabareeshrao/Mini-Projects/actions/runs/51710074333/job/159851881369), including persisted 384-dimensional BGE point count and same source hit after restart and a new container with the same named volume. [Runnable project](../ai-d02-m05-persistent-qdrant-index/project/) · [Simulator](https://sabareeshrao.github.io/Mini-Projects/ai-d02-m05-persistent-qdrant-index/#step=0).
- **Learning objective:** Persist vectors and metadata in a real index.
- **Prerequisites and reuse:** [D02-M03](day-02-mini-projects.md#d02-m03) — Token-Based Document Chunker; [D02-M04](day-02-mini-projects.md#d02-m04) — Local Text Embedding and Semantic Similarity; [D02-M19](day-02-mini-projects.md#d02-m19) — Local Docker Service Lifecycle and Persistent Volumes.
- **Build brief:** Write embedded nodes through LlamaIndex QdrantVectorStore to a local Qdrant collection, save embedding model identity and persist file/page metadata. Inspect the point count and a sample node; verify search after restart and reject or rebuild an incompatible collection when model identity changes. Reuse D02-M19's actual container lifecycle, health/port and volume handling with local Qdrant; do not recopy the generic Docker lesson.
- **Example input:** Three embedded chunks with file/page; incompatible model ID.
- **Expected output:** Qdrant collection with inspectable metadata and restarted lookup.
- **Acceptance criteria:** Node count matches; index persists; incompatible model rejected/rebuilt explicitly; optional local service setup.

<a name="d02-m06"></a>
### D02-M06 — [Dense Vector Document Retriever](../ai-d02-m06-dense-vector-retriever/) (Completed)

- **Status:** Completed — typed top-k retrieval using actual M05 Qdrant store and pinned BGE encoder. 23 native regression tests passed. In actual local disk mode, both exact wording and paraphrase returned demo.pdf page 1 at rank 1 (cosine 0.8741 and 0.8071), k enforced, empty result and embedding mismatch verified. 76-step replay. New retrieval verified in local disk mode; M05 owns the already verified Docker lifecycle. [Runnable project](../ai-d02-m06-dense-vector-retriever/project/) · [Simulator](https://sabareeshrao.github.io/Mini-Projects/ai-d02-m06-dense-vector-retriever/#step=0).
- **Learning objective:** Retrieve nearest document chunks through a typed search interface.
- **Prerequisites and reuse:** [D02-M05](day-02-mini-projects.md#d02-m05) — Persistent Qdrant Document Index.
- **Build brief:** Accept a question, embed it with the index's model and retrieve the top-k similar chunks from Qdrant with scores and page references. Compare an exact wording query with a paraphrase; validate result limits, empty collections and embedding mismatch errors.
- **Example input:** Paraphrased question and indexed fixture.
- **Expected output:** Ranked top-k chunks with scores and page references.
- **Acceptance criteria:** Respect k; verify expected gold page; handle empty collection and mismatched embeddings.

<a name="d02-m07"></a>
### D02-M07 — [Chunk-Size Benchmark and Hit Rate@5](../ai-d02-m07-chunk-size-benchmark/) (Completed)

- **Status:** Completed — actual 366-page frozen corpus, 20 single-page questions, separate Qdrant disk indexes, same query vectors and BGE window-pooling policy with 12.5% target overlap. Measured Hit Rate@5: 256: 8/20 (40%); 512: 6/20 (30%); 1024: 6/20 (30%). Winning size(s): 256 under this exact policy and dataset. 17 regression cases passed, all 60 ranked outcomes saved and independently audited. D01-M25 still pending; local reusable hit-rate utility only, no claim of broader metrics implementation. [Runnable source and report](../ai-d02-m07-chunk-size-benchmark/project/) · [Simulator](https://sabareeshrao.github.io/Mini-Projects/ai-d02-m07-chunk-size-benchmark/#step=0).
- **Learning objective:** Choose chunk size with a controlled retrieval experiment.
- **Prerequisites and reuse:** [D02-M01](day-02-mini-projects.md#d02-m01) — Document Corpus and Gold-Standard Q&A Dataset; [D02-M03](day-02-mini-projects.md#d02-m03) — Token-Based Document Chunker; [D02-M06](day-02-mini-projects.md#d02-m06) — Dense Vector Document Retriever; [D01-M25](day-01-mini-projects.md#d01-m25) — Evaluation Dataset and Metrics Calculator.
- **Build brief:** Build separate indexes at 256, 512 and 1024 tokens with 10–15% overlap while holding corpus, model and search settings constant. For the 20 single-passage questions, compute whether a gold page appears among the top five results; save each hit rate and choose the winning chunk size from measured results. Use the shared hit-rate utility and freeze corpus/query IDs and expected gold pages per config.
- **Example input:** Three index configs and 20 single-passage questions.
- **Expected output:** Hit-rate@5 table and measured winning config.
- **Acceptance criteria:** Same corpus/model/settings; calculate hits against gold pages; report tie/limitations rather than assume winner.

<a name="d02-m08"></a>
### D02-M08 — [BM25 Keyword Retriever](../ai-d02-m08-bm25-keyword-retriever/) (Completed)

- **Status:** Completed — actual LlamaIndex BM25 0.9.0 over M03 chunks with shared M05 point IDs, exact ERR-42/name/TLS hits, no lexical match for "speedy lookups" while real pinned BGE and local Qdrant rank demo.pdf page 3 first; 23 native regression tests passed, 80-step replay verified. Actual BM25 on the unchanged 366-page/1,146-chunk, 20-question M07 winning configuration: 9/20 (45%) vs saved dense 8/20 (40%); input hashes, saved dense IDs and all paired page hits audited. Identifier-focused lowercase compound-token policy; no held-out accuracy claim. [Runnable source and reports](../ai-d02-m08-bm25-keyword-retriever/project/) · [Simulator](https://sabareeshrao.github.io/Mini-Projects/ai-d02-m08-bm25-keyword-retriever/#step=0).
- **Learning objective:** Implement lexical retrieval distinct from semantic retrieval.
- **Prerequisites and reuse:** [D02-M03](day-02-mini-projects.md#d02-m03) — Token-Based Document Chunker.
- **Build brief:** Create a LlamaIndex BM25Retriever over the same nodes used by the vector index. Query exact product codes, names and acronyms, output ranked chunks with lexical scores and compare failures on paraphrases against dense retrieval.
- **Example input:** Query 'ERR-42' against chunks containing code and paraphrases.
- **Expected output:** BM25 rankings and lexical scores.
- **Acceptance criteria:** Exact-code hit demonstrated; compare failure on paraphrase; preserve same node IDs as vector index.

<a name="d02-m09"></a>
### D02-M09 — Hybrid Retrieval with Reciprocal Rank Fusion

- **Status:** Required pending.
- **Learning objective:** Fuse different rankings without comparing incompatible raw scores.
- **Prerequisites and reuse:** [D02-M06](day-02-mini-projects.md#d02-m06) — Dense Vector Document Retriever; [D02-M08](day-02-mini-projects.md#d02-m08) — BM25 Keyword Retriever.
- **Build brief:** Combine the dense and BM25 rankings using QueryFusionRetriever with reciprocal rerank mode, one query and top 20 retrieval. Demonstrate duplicate-node merging and the reciprocal rank formula on a hand-checkable fixture; remeasure hit rate@5 on the same questions and compare to dense-only results.
- **Example input:** Dense rank [A,B,C], BM25 rank [B,D,A].
- **Expected output:** RRF merged ranking with distinct IDs and top 20 results.
- **Acceptance criteria:** Hand-check rank formula; deduplicate A/B; evaluation reports hit-rate@5 on frozen dataset.

<a name="d02-m10"></a>
### D02-M10 — Cross-Encoder Reranker

- **Status:** Required pending.
- **Learning objective:** Rescore candidate query/passage pairs with a cross-encoder.
- **Prerequisites and reuse:** [D02-M09](day-02-mini-projects.md#d02-m09) — Hybrid Retrieval with Reciprocal Rank Fusion.
- **Build brief:** Use SentenceTransformerRerank with a local cross-encoder (e.g., MS MARCO MiniLM) to rescore the fused 20 query/passage pairs and keep the best five. Show before/after rank, relevance scores, hit rate@5 and additional latency; test score ordering and fewer-than-five candidates.
- **Example input:** 20 candidate chunks with scripted relevance scores.
- **Expected output:** Top five reranked chunks and before/after scores/latency.
- **Acceptance criteria:** Sort scores correctly, handle <5 results; compare gold-page hits and real added latency.

## Grounded answers and refusal

<a name="d02-m11"></a>
### D02-M11 — Citation-Grounded Document Q&A Generator

- **Status:** Required pending.
- **Learning objective:** Construct page-cited answers from bounded retrieved context.
- **Prerequisites and reuse:** [D01-M12](day-01-mini-projects.md#d01-m12) — Citation-Aware Report Writer; [D01-M13](day-01-mini-projects.md#d01-m13) — Deterministic Citation Validator; [D02-M10](day-02-mini-projects.md#d02-m10) — Cross-Encoder Reranker.
- **Build brief:** Prepare bounded prompt context from the top five chunks with stable file/page/snippet records, removing duplicates. Reuse Day 01 structured output and citation checks to answer only from supplied context, cite `[file p.N]` after factual claims and reject unresolved references; return exactly `I couldn't find this in the documents.` when evidence is absent. Test single-page, multi-passage and unanswerable questions.
- **Example input:** Two passages on different pages plus one unanswerable question.
- **Expected output:** Answer with [file p.N], exact snippets and source records, or standard refusal.
- **Acceptance criteria:** Resolve every citation; reject nonexistent sources; combine required passages; refuse unsupported question.

<a name="d02-m12"></a>
### D02-M12 — Confidence Calibration and Refusal Gate

- **Status:** Required pending.
- **Learning objective:** Calibrate a deterministic pre-generation refusal threshold.
- **Prerequisites and reuse:** [D02-M01](day-02-mini-projects.md#d02-m01) — Document Corpus and Gold-Standard Q&A Dataset; [D02-M10](day-02-mini-projects.md#d02-m10) — Cross-Encoder Reranker; [D02-M11](day-02-mini-projects.md#d02-m11) — Citation-Grounded Document Q&A Generator.
- **Build brief:** Compare top reranker-score distributions for answerable and unanswerable cases; tune a threshold on development examples, documenting the choice and any overlap. Refuse without invoking the LLM on low score or missing evidence, measure correct and false refusals on the 30-question benchmark and report if the target of 5/5 unanswerable refusals is missed. Do not describe the threshold as a guaranteed probability of correctness. Seal the 30-question benchmark before tuning. Choose threshold using a separate labeled development set from the same corpus, not the final benchmark; report development and held-out metrics separately.
- **Example input:** Separate labeled dev scores high/low/conflicting plus frozen benchmark.
- **Expected output:** Chosen threshold, refusal reason and held-out correct/false refusal metrics.
- **Acceptance criteria:** Low/missing score avoids model call; separate dev/benchmark; report five unanswerable outcomes, not assumed success.

## Evaluation and serving

<a name="d02-m13"></a>
### D02-M13 — Baseline and Comparative RAG Evaluation

- **Status:** Required pending.
- **Learning objective:** Evaluate retrieval and answer generation fairly across configurations.
- **Prerequisites and reuse:** [D02-M07](day-02-mini-projects.md#d02-m07) — Chunk-Size Benchmark and Hit Rate@5; [D02-M09](day-02-mini-projects.md#d02-m09) — Hybrid Retrieval with Reciprocal Rank Fusion; [D02-M10](day-02-mini-projects.md#d02-m10) — Cross-Encoder Reranker; [D02-M12](day-02-mini-projects.md#d02-m12) — Confidence Calibration and Refusal Gate; [D01-M18](day-01-mini-projects.md#d01-m18) — Research Baseline and Evaluation Harness; [D01-M25](day-01-mini-projects.md#d01-m25) — Evaluation Dataset and Metrics Calculator.
- **Build brief:** Run or adapt the original single-PDF baseline in an isolated environment for five examples, then evaluate all 30 benchmark questions through vector-only default chunking, hybrid, and hybrid plus reranking. Preserve contexts, answers/citations and question types; report RAGAS faithfulness, answer relevancy, context precision/recall with a fixed judge temperature 0 (mean of two runs), refusal accuracy, p50/p95 latency, stage timing and token-estimated cost per 1,000 queries. Separate zero local embedding API fees from compute costs and label fixture outputs versus measured results. Reuse D01-M25's dataset validation, denominator and latency helpers; RAGAS-specific metrics remain this project's new evaluation skill.
- **Example input:** 30 frozen questions, vector-only/hybrid/rerank configs, baseline snapshots.
- **Expected output:** Three-config RAGAS, refusal, stage p50/p95 and cost table.
- **Acceptance criteria:** Same settings/data; fixed judge, two runs; preserve contexts and answers; real versus mock usage clearly labeled.

<a name="d02-m14"></a>
### D02-M14 — RAG Failure Analysis Dashboard

- **Status:** Required pending.
- **Learning objective:** Turn observed retrieval and generation failures into tests.
- **Prerequisites and reuse:** [D02-M13](day-02-mini-projects.md#d02-m13) — Baseline and Comparative RAG Evaluation.
- **Build brief:** Inspect each wrong answer, missed gold page and incorrect refusal; classify the primary cause as retrieval miss, bad chunk boundary, table/figure content, ignored context or wrong refusal. Produce grouped failure counts, concrete question/evidence examples and prioritized next improvements; convert failures into regression cases.
- **Example input:** Five examples spanning retrieval/chunking/ignored context/table/wrong refusal.
- **Expected output:** Categorized counts, evidence excerpts and regression cases.
- **Acceptance criteria:** Each failure assigned reviewable cause; top category prioritized; no fabricated failures.

<a name="d02-m15"></a>
### D02-M15 — FastAPI Document Q&A Service

- **Status:** Required pending.
- **Learning objective:** Serve the RAG pipeline by a stable API contract.
- **Prerequisites and reuse:** [D02-M12](day-02-mini-projects.md#d02-m12) — Confidence Calibration and Refusal Gate; [D01-M23](day-01-mini-projects.md#d01-m23) — HTTP and JSON API Client Fundamentals; [D01-M21](day-01-mini-projects.md#d01-m21) — Modular Python Project and Reproducible Test Environment.
- **Build brief:** Expose POST `/ask` accepting a validated question and returning answer, citations containing file/page/snippet, and latency_ms; expose GET `/health` with dependency readiness. Test successful requests, empty questions, unavailable index and standard refusal responses with a deterministic injected RAG pipeline. Reuse the HTTP request/status/error concepts from D01-M23; teach FastAPI route/schema implementation and how client contracts map to responses.
- **Example input:** POST /ask {'question':'What is X?'} plus empty question; dependency outage.
- **Expected output:** answer/citations/latency_ms and /health status; validation errors.
- **Acceptance criteria:** Test normal/refusal/invalid input and not-ready index; deterministic injected pipeline; no client credentials.

<a name="d02-m16"></a>
### D02-M16 — Streamlit Document Q&A Explorer

- **Status:** Required pending.
- **Learning objective:** Present document page evidence and API status clearly.
- **Prerequisites and reuse:** [D01-M19](day-01-mini-projects.md#d01-m19) — Streaming Research Dashboard; [D02-M15](day-02-mini-projects.md#d02-m15) — FastAPI Document Q&A Service.
- **Build brief:** Build a small interface that calls the API, shows the answer and expandable source snippets linked to its page citations, plus latency and a clear refusal/error state. Demonstrate answerable and unanswerable questions against fixtures; keep model credentials out of the browser.
- **Example input:** Fixture question/answer with two source snippets and refusal.
- **Expected output:** Streamlit answer, expandable file/page/snippets, latency and error/refusal state.
- **Acceptance criteria:** Answers and source links match API payload; empty and service errors shown; reuse existing UI conventions.

<a name="d02-m17"></a>
### D02-M17 — Dockerized RAG Stack

- **Status:** Required pending.
- **Learning objective:** Package local service dependencies reproducibly.
- **Prerequisites and reuse:** [D02-M05](day-02-mini-projects.md#d02-m05) — Persistent Qdrant Document Index; [D02-M15](day-02-mini-projects.md#d02-m15) — FastAPI Document Q&A Service; [D02-M16](day-02-mini-projects.md#d02-m16) — Streamlit Document Q&A Explorer; [D02-M19](day-02-mini-projects.md#d02-m19) — Local Docker Service Lifecycle and Persistent Volumes.
- **Build brief:** Package the API and UI with Docker and configure docker-compose to start Qdrant, API and UI with persistent index storage, health checks and environment-based settings. Verify startup, indexing, a sample query and index reuse across restart; document optional real model credentials and use a local fixture mode for reproducible demonstration. Reuse the container lifecycle lesson and teach multi-service Compose orchestration only; retain persistent data and readiness checks.
- **Example input:** Fresh local Docker Compose environment; sample fixture corpus.
- **Expected output:** Qdrant/API/UI health, persistent index and sample query.
- **Acceptance criteria:** Compose boots without secrets in fixture mode; restart retains index; document optional live setup and cleanup.

<a name="d02-m18"></a>
### D02-M18 — Production-Grade Document Q&A (Day 02 Integration)

- **Status:** Required pending.
- **Learning objective:** Integrate and document production-style RAG end to end.
- **Prerequisites and reuse:** [D02-M13](day-02-mini-projects.md#d02-m13) — Baseline and Comparative RAG Evaluation; [D02-M14](day-02-mini-projects.md#d02-m14) — RAG Failure Analysis Dashboard; [D02-M17](day-02-mini-projects.md#d02-m17) — Dockerized RAG Stack.
- **Build brief:** Combine page-aware cleaned ingestion, measured chunking, local embeddings and persistent Qdrant, hybrid top-20 fusion, cross-encoder top-five reranking, confidence refusal, grounded page-cited answers, FastAPI and Streamlit over the full corpus. Run the original 30-question benchmark, report three configurations, chunking results, refusal accuracy, p50/p95, cost per 1,000 and failure counts in reproducible results/README; include architecture, demo, one-command Docker startup and limitations for scanned PDFs/OCR and tables. Treat a table-aware parser comparison as an optional stretch only.
- **Example input:** Full corpus and frozen 30 questions; answerable/unanswerable demo.
- **Expected output:** Page-cited QA/API/UI, results and limitation docs.
- **Acceptance criteria:** Verify ingest→hybrid→rerank→refusal chain, restart, benchmark tables; don't claim actual production deployment.
