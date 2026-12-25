# Day 03 — Self-Correcting RAG Agent (Corrective + Adaptive RAG): mini-project build briefs

Source: [original Day 03 workbook instructions](day-03-self-correcting-rag.md). Prerequisites: [Day 01 mini-project build briefs](day-01-mini-projects.md) and [Day 02 mini-project build briefs](day-02-mini-projects.md), especially structured outputs, LangGraph state and routing, evidence handling, document retrieval, citations, refusal and RAG evaluation.

**Scope:** All 15 Day 03 mini-projects are pending; descriptions only. Build them in order, reusing the earlier implementations and corpus. Day 03 is capped at 15 mini-projects while retaining the original workbook's major requirements. The default final configuration runs locally without web or external model calls.

For future implementation, follow [AGENTS.md](../AGENTS.md) and [PROJECT_CREATION_GUIDE.md](../PROJECT_CREATION_GUIDE.md). Each brief is an independently runnable Python learning project (or final integration). Use the existing GradStudio replay format, progressive source snapshots, real tests and explicit input/output examples. Prefer deterministic fixtures for reproducible tests; distinguish real Ollama execution from mock mode. Make external services opt-in, do not leak secrets or document contents, and report only measured benchmarks. Treat the original workbook as the authority for final Day 03 functionality.

## Local RAG foundations and adaptive routing

| Mini-project | Build brief |
|---|---|
| **01 — Local Ollama LLM with Switchable Backend** | Reuse Day 01's LLM application to build a `get_llm()` adapter using ChatOllama (`llama3.1:8b`, temperature 0) by default and an explicitly selected API model as an alternative. Run a simple prompt and tiny structured-output example, show the selected backend and handle Ollama-not-running, malformed output and missing API credentials; use deterministic fixture responses for tests. |
| **02 — Local Embedding and Retrieval Baseline** | Reuse Day 02's corpus, page-aware chunks and 30-question evaluation set. Embed the chunks with `OllamaEmbeddings` (`nomic-embed-text`), index them in LangChain InMemoryVectorStore or a compatible Qdrant collection, and retrieve the top six with file/page metadata. Verify the same retrieval interface works for both chat backends without mixing incompatible embeddings; preserve Day 02 results as the comparison baseline. |
| **03 — Adaptive Query Router** | Create a small Pydantic `RouteQuery` schema with datasource choices `vectorstore`, `web` and `direct`. Describe the corpus in the router prompt and test ten questions covering domain questions, outside knowledge, and simple tasks needing no external facts. Retry parsing once and default safely to vectorstore if output is malformed; make route selection distinct from permission to perform web searches. |
| **04 — Batch Document Relevance Grader** | Given a question and six retrieved chunks, use one structured LLM call to produce a `GradeDoc` relevance boolean per identified chunk. Preserve relevant evidence, store the relevant count and log individual grades; validate IDs, handle missing grades conservatively and test cases with zero, one and at least two relevant chunks. |

## Corrective retrieval and answer verification

| Mini-project | Build brief |
|---|---|
| **05 — Query Rewriter and Corrective Retrieval** | When fewer than two documents are relevant, rewrite the question for retrieval by expanding acronyms or supplying useful search terms while preserving the original intent. Retrieve and grade again once; demonstrate improvement for a deliberately vague query, preserve both questions and return an explicit weak-evidence result if correction fails. |
| **06 — Permission-Gated Web Search Fallback** | Reuse Day 01's search tool to handle requests routed to web or still weak after corrective retrieval. Default `ALLOW_WEB=false`, gate every web path before calling Tavily, redact sensitive query content before optional search, tag evidence as web with real source URLs and refuse when no permitted evidence is available. Prove with tests that the disabled mode makes zero external search requests. |
| **07 — Grounded Answer Generator** | Generate a draft from only the relevant local or permitted web evidence using Day 02's citation registry; cite local file/page and web URL as appropriate, never invent sources, and clearly distinguish direct-route responses that require no evidence. Test a multi-passage answer, irrelevant context and an insufficient-evidence refusal; preserve the original user question for later verification. |
| **08 — Hallucination and Evidence Support Grader** | Use a tiny structured grader to inspect the draft against its actual supplied evidence, returning a grounded boolean and unsupported claims. Test a grounded answer, fabricated citation and unsupported assertion; use citation validation from previous days alongside semantic judgments, and return conservative failure on invalid grader output. |
| **09 — Answer Usefulness Grader** | Judge separately whether a grounded draft actually answers the original question using a structured yes/no result with a short reason. Demonstrate an evidence-supported but off-topic answer versus a useful answer; feed an unsuccessful judgment into query rewriting rather than treating grounding alone as success. |

## Bounded agent workflow and explainability

| Mini-project | Build brief |
|---|---|
| **10 — Bounded Corrective and Adaptive LangGraph Workflow** | Combine the router, retrieval, grading, rewrite, web permission gate, draft and both answer graders in typed LangGraph state. Route fewer than two relevant chunks through one corrective retrieval; regenerate ungrounded drafts at most twice and send grounded-but-unhelpful drafts through the bounded rewrite/retrieval path. Track per-path and global retry limits (`MAX_RETRIES=2`), set `recursion_limit`, and terminate with a clear refusal on exhausted budgets; test every success/failure edge and privacy-mode path with scripted inputs. |
| **11 — Agent Path Tracer and Call Metrics** | Append structured node outcomes to state (e.g., `route:vectorstore → grade:1/6 → rewrite → grade:3/6 → generate → grounded:yes`). Return path, backend, latency, LLM call counts and correction trigger with each answer; test normal, corrected, refused and capped runs without exposing private prompts or sensitive document content in logs. |

## Evaluation and delivery

| Mini-project | Build brief |
|---|---|
| **12 — Document Grader Precision and Recall Benchmark** | Hand-label 40 question/chunk pairs as relevant or irrelevant and compare the local grader's predictions against the labels. Report confusion counts, precision and recall, review errors and test a different local grader or an optional API grader if weak; explicitly mark any API-enabled experiment as non-private. |
| **13 — Three-Way Self-Correcting RAG Evaluation** | Run the same 30 Day 02 questions through the Day 02 pipeline, the local agent and the optional API agent under matching web permissions. Compare answer accuracy using a fixed judge against reference answers (manually verify ten), correct/false refusals, correction trigger rate, average/max LLM calls, p50/p95 latency and actual API usage/cost estimates. Record hardware and distinguish zero API charges from local compute costs; label mock or unavailable runs rather than inventing scores. |
| **14 — Streamlit Self-Correcting RAG Explorer** | Build a local Streamlit demo showing an answer, citations, correction path, latency and backend, with clear privacy-mode status and error/refusal results. Demonstrate an ordinary retrieval and a deliberately corrected query. Optionally inspect the workflow in LangGraph Studio and save a graph screenshot; no browser-side secrets. |
| **15 — Self-Correcting RAG Agent (Day 03 Integration)** | Integrate all prior mini-projects into one LangGraph corrective/adaptive RAG application reusing Day 02 assets. Default to fully local Ollama chat, embeddings and local retrieval, web off and no API judge; verify no external calls during privacy-mode queries after local dependencies are installed. Include graph diagram, reproducible comparison and grader results, source citations, bounded correction/refusal examples, hardware and limitations in README; optional explicit web/API modes must be labeled separately. |
