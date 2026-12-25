# Day 03 — Self-Correcting RAG Agent (Corrective + Adaptive RAG): mini-project build briefs

Source: [original Day 03 workbook instructions](day-03-self-correcting-rag.md). Read the [shared implementation contract](IMPLEMENTATION_CONTRACT.md), [AGENTS.md](../AGENTS.md) and [PROJECT_CREATION_GUIDE.md](../PROJECT_CREATION_GUIDE.md) before any future implementation.

**Scope:** 12 mini-project specifications; 0 fully completed, 12 required pending (11 implemented and fixture/SDK or HTTP-wire contract verified; 1 not started). No minimum or maximum count. Build only a separately requested project. Follow the learning-order index and direct dependencies; IDs are stable identifiers, not sorting keys. Newly identified prerequisites may appear before lower-numbered established IDs. Reuse earlier tested interfaces and do not rebuild unrelated components. Acceptance checks are future requirements, not claims that pending code or evaluations exist.

**Just-in-time tool readiness:** Ollama chat/embedding models installed locally, supported local vector store and LangGraph. Test local path with external services disabled; optional API/Tavily only with permission. Check needed tools at the relevant project, not all at once. A static replay or fixture is not verified operation of a real service.

## Learning-order index

| Order | Stable ID | Mini-project | Status |
|---:|---|---|---|
| 1 | [D03-M01](#d03-m01) | Local Ollama LLM with Switchable Backend | Implemented; fixture/SDK verified; live model and upstream integration pending |
| 2 | [D03-M02](#d03-m02) | Local Embedding and Retrieval Baseline | Implemented; fixture/SDK verified; real corpus and model pending |
| 3 | [D03-M03](#d03-m03) | Adaptive Query Router | Implemented; 10 labeled fixture routes and SDK verified; live classification pending |
| 4 | [D03-M04](#d03-m04) | Batch Document Relevance Grader | Implemented; 0/1/2 relevant fixtures and SDK verified; live grading pending |
| 5 | [D03-M05](#d03-m05) | Query Rewriter and Corrective Retrieval | Implemented; fixture rank improvement 1 → 2 and bounded SDK verified; real model pending |
| 6 | [D03-M06](#d03-m06) | Permission-Gated Web Search Fallback | Implemented; both denied routes zero requests, sanitized HTTP fixture verified; live search pending |
| 7 | [D03-M07](#d03-m07) | Grounded Draft and Hallucination Grader | Implemented; strict citation and separate direct-validation fixture/SDK verified; D01-M14/D02-M11 and live accuracy pending |
| 8 | [D03-M08](#d03-m08) | Answer Usefulness Grader | Implemented; strict separate usefulness, actual rewrite handoff and shared credit fixture/SDK verified; live accuracy pending |
| 9 | [D03-M09](#d03-m09) | Bounded Adaptive RAG Graph and Path Tracing | Implemented; real LangGraph, 22 fixture paths, independent caps and privacy-safe trace verified; live inference pending |
| 10 | [D03-M10](#d03-m10) | Document Grader Precision and Recall Benchmark | Implemented; 40 provisional pairs, known fixture matrix, measured lexical baseline, actual SDK wire; live trained model and human review pending |
| 11 | [D03-M11](#d03-m11) | Three-Way Self-Correcting RAG Evaluation | Implemented; original 30 Day 02 IDs, 90 controlled fixture paths, measured fixture latency and explicit unavailable live report; genuine comparison and human audit pending |
| 12 | [D03-M12](#d03-m12) | Self-Correcting RAG Agent (Day 03 Integration) | Required pending |

## Local foundations and adaptive routing

<a name="d03-m01"></a>
### D03-M01 — [Local Ollama LLM with Switchable Backend](../ai-d03-m01-local-ollama-backend/)

- **Status:** Implemented with fixture and actual SDK wire-contract verification (15 pytest checks; installed CLI and replay verified). Successful real Ollama inference and integration with fixture-only D01-M26 and pending D01-M02 remain unverified, so not counted as fully completed. [Runnable source](../ai-d03-m01-local-ollama-backend/project/README.md) · [Simulator](https://sabareeshrao.github.io/Mini-Projects/ai-d03-m01-local-ollama-backend/#step=0).
- **Learning objective:** Swap configured local/API chat backends behind a single interface.
- **Prerequisites and reuse:** [D01-M01](day-01-mini-projects.md#d01-m01) — Basic LLM Application; [D01-M02](day-01-mini-projects.md#d01-m02) — Structured Output Generator; [D01-M21](day-01-mini-projects.md#d01-m21) — Modular Python Project and Reproducible Test Environment; [D01-M26](day-01-mini-projects.md#d01-m26) — Model Messages, Prompt Templates and Response Controls.
- **Build brief:** Reuse Day 01's LLM application to build a `get_llm()` adapter using ChatOllama (`llama3.1:8b`, temperature 0) by default and an explicitly selected API model as an alternative. Run a simple prompt and tiny structured-output example, show the selected backend and handle Ollama-not-running, malformed output and missing API credentials; use deterministic fixture responses for tests.
- **Example input:** MODEL_BACKEND=local; Ollama fixture; missing API key.
- **Expected output:** get_llm adapter, selected backend, typed reply/error.
- **Acceptance criteria:** Default local; no external call unless explicitly configured; malformed output/connection failures tested.

<a name="d03-m02"></a>
### D03-M02 — [Local Embedding and Retrieval Baseline](../ai-d03-m02-local-embedding-retrieval/)

- **Status:** Implemented with real LangChain memory store, synthetic corpus and actual Ollama SDK mock HTTP tests (16 pytest checks, installed CLI and replay verified). Reuses D03-M01 settings. Actual local embedding inference and Day 02 source corpus/evaluation comparison remain pending; not counted as fully completed. [Runnable source](../ai-d03-m02-local-embedding-retrieval/project/README.md) · [Simulator](https://sabareeshrao.github.io/Mini-Projects/ai-d03-m02-local-embedding-retrieval/#step=0).
- **Learning objective:** Reuse the existing corpus with local embeddings and compatible search.
- **Prerequisites and reuse:** [D02-M03](day-02-mini-projects.md#d02-m03) — Token-Based Document Chunker; [D02-M04](day-02-mini-projects.md#d02-m04) — Local Text Embedding and Semantic Similarity; [D02-M05](day-02-mini-projects.md#d02-m05) — Persistent Qdrant Document Index; [D03-M01](day-03-mini-projects.md#d03-m01) — Local Ollama LLM with Switchable Backend.
- **Build brief:** Reuse Day 02's corpus, page-aware chunks and 30-question evaluation set. Embed the chunks with `OllamaEmbeddings` (`nomic-embed-text`), index them in LangChain InMemoryVectorStore or a compatible Qdrant collection, and retrieve the top six with file/page metadata. Verify the same retrieval interface works for both chat backends without mixing incompatible embeddings; preserve Day 02 results as the comparison baseline.
- **Example input:** Day 2 chunks; local embedding fixture; query.
- **Expected output:** Top six page-linked chunks via local store.
- **Acceptance criteria:** Preserve metadata, no incompatible vectors; use identical corpus for comparison.

<a name="d03-m03"></a>
### D03-M03 — [Adaptive Query Router](../ai-d03-m03-adaptive-query-router/)

- **Status:** Implemented with actual D01-M02 strict schema configuration, D03-M01 adapter and D03-M02 corpus records/fingerprint (32 pytest checks, ten labeled fixture routes, actual mocked SDK repair, installed CLI and replay verified). Live local model classification on all ten questions and upstream original-corpus integration remain pending; not counted as fully completed. [Runnable source](../ai-d03-m03-adaptive-query-router/project/README.md) · [Simulator](https://sabareeshrao.github.io/Mini-Projects/ai-d03-m03-adaptive-query-router/#step=0).
- **Learning objective:** Route evidence-seeking vs simple direct tasks.
- **Prerequisites and reuse:** [D01-M02](day-01-mini-projects.md#d01-m02) — Structured Output Generator; [D03-M01](day-03-mini-projects.md#d03-m01) — Local Ollama LLM with Switchable Backend; [D03-M02](day-03-mini-projects.md#d03-m02) — Local Embedding and Retrieval Baseline.
- **Build brief:** Create a small Pydantic `RouteQuery` schema with datasource choices `vectorstore`, `web` and `direct`. Describe the corpus in the router prompt and test ten questions covering domain questions, outside knowledge, and simple tasks needing no external facts. Retry parsing once and default safely to vectorstore if output is malformed; make route selection distinct from permission to perform web searches. The direct route is limited to simple text transformations or non-factual tasks that need no sources; factual knowledge questions must use vectorstore or permitted web. Represent the chosen route explicitly in state.
- **Example input:** 'Summarize this sentence', in-corpus query, outside factual query.
- **Expected output:** RouteQuery with direct/vectorstore/web, plus safe fallback.
- **Acceptance criteria:** Ten labeled routes; malformed schema defaults to vectorstore; direct never bypasses evidence for factual questions.

<a name="d03-m04"></a>
### D03-M04 — [Batch Document Relevance Grader](../ai-d03-m04-batch-document-relevance-grader/)

- **Status:** Implemented with actual strict schema configuration, D03-M01 adapter, D03-M02 original ranked retrieval and one-call grading (24 pytest checks; zero, one and two relevant fixture cases; conservative ID/count validation; actual SDK mock wire; installed CLI and replay verified). Actual local model relevance, original corpus comparison and D03-M10 quality benchmark remain pending; not counted as fully completed. [Runnable source](../ai-d03-m04-batch-document-relevance-grader/project/README.md) · [Simulator](https://sabareeshrao.github.io/Mini-Projects/ai-d03-m04-batch-document-relevance-grader/#step=0).
- **Learning objective:** Grade retrieved documents in one batched model call.
- **Prerequisites and reuse:** [D01-M02](day-01-mini-projects.md#d01-m02) — Structured Output Generator; [D03-M02](day-03-mini-projects.md#d03-m02) — Local Embedding and Retrieval Baseline.
- **Build brief:** Given a question and six retrieved chunks, use one structured LLM call to produce a `GradeDoc` relevance boolean per identified chunk. Preserve relevant evidence, store the relevant count and log individual grades; validate IDs, handle missing grades conservatively and test cases with zero, one and at least two relevant chunks.
- **Example input:** Six chunks: two relevant, four irrelevant.
- **Expected output:** GradeDoc per chunk and relevant count=2.
- **Acceptance criteria:** Validate IDs/count; missing/invalid grades conservative; zero/one/two cases.

## Corrective retrieval and self-verification

<a name="d03-m05"></a>
### D03-M05 — [Query Rewriter and Corrective Retrieval](../ai-d03-m05-query-rewriter-corrective-retrieval/)

- **Status:** Implemented using actual D03-M01/02/04 packages: 21 pytest checks; actual synthetic vector-store ranking improves from one to two independently labeled relevant passages after a scripted rewrite; original question preserved in both grade requests; one correction credit, explicit weak result, earlier evidence preserved on failure; real SDK mock-wire sequence, installed CLI and replay verified. Actual model rewriting/grading and original Day 02 comparison remain pending; not counted as fully completed. [Runnable source](../ai-d03-m05-query-rewriter-corrective-retrieval/project/README.md) · [Simulator](https://sabareeshrao.github.io/Mini-Projects/ai-d03-m05-query-rewriter-corrective-retrieval/#step=0).
- **Learning objective:** Correct vague retrieval without losing original intent.
- **Prerequisites and reuse:** [D03-M04](day-03-mini-projects.md#d03-m04) — Batch Document Relevance Grader.
- **Build brief:** When fewer than two documents are relevant, rewrite the question for retrieval by expanding acronyms or supplying useful search terms while preserving the original intent. Retrieve and grade again once; demonstrate improvement for a deliberately vague query, preserve both questions and return an explicit weak-evidence result if correction fails.
- **Example input:** Question 'How does it work?' plus one relevant chunk.
- **Expected output:** Rewritten query and second retrieval/grade trace.
- **Acceptance criteria:** One rewrite/retrieval credit; preserve original; weak results explicit.

<a name="d03-m06"></a>
### D03-M06 — [Permission-Gated Web Search Fallback](../ai-d03-m06-permission-gated-web-fallback/)

- **Status:** Implemented using actual D01-M03 and D03-M03/05 packages: 37 pytest checks independently spy on provider opens and HTTP requests (zero on both denied paths); actual mock Tavily POST serialization on both allowed paths; formatted identifier redaction, explicit unsafe refusal, preserved source tags and provider URLs, no unnecessary search for sufficient local or direct routes, nine observed CLI outcomes and replay verified. Limited sanitizer is not comprehensive privacy protection; actual live Tavily/model inference and original Day 02 comparison pending; not counted as fully completed. [Runnable source](../ai-d03-m06-permission-gated-web-fallback/project/README.md) · [Simulator](https://sabareeshrao.github.io/Mini-Projects/ai-d03-m06-permission-gated-web-fallback/#step=0).
- **Learning objective:** Gate every possible external research path.
- **Prerequisites and reuse:** [D01-M03](day-01-mini-projects.md#d01-m03) — Web Search Tool; [D03-M03](day-03-mini-projects.md#d03-m03) — Adaptive Query Router; [D03-M05](day-03-mini-projects.md#d03-m05) — Query Rewriter and Corrective Retrieval.
- **Build brief:** Reuse Day 01's search tool to handle requests routed to web or still weak after corrective retrieval. Default `ALLOW_WEB=false`, gate every web path before calling Tavily, redact sensitive query content before optional search, tag evidence as web with real source URLs and refuse when no permitted evidence is available. Prove with tests that the disabled mode makes zero external search requests.
- **Example input:** ALLOW_WEB=false; scripted web route and poor local match.
- **Expected output:** Refusal with zero web calls; optional permitted tagged web evidence.
- **Acceptance criteria:** Deny before search; sanitize query; tests spy on zero calls and allowed fixture results.

<a name="d03-m07"></a>
### D03-M07 — [Grounded Draft and Hallucination Grader](../ai-d03-m07-grounded-draft-hallucination-grader/)

- **Status:** Implemented using actual D03-M06 evidence and D03-M03/05 packages: 32 pytest checks, 12 observed CLI scenarios, exact source IDs, independent per-claim cited-context support, explicit abstention, separate exact and semantic direct validators, actual SDK mock-wire contract and guided replay. D01-M14 and D02-M11 are unimplemented; this project uses provisional compatible contracts, not completed upstream integrations. Actual model accuracy and usefulness remain pending; not counted as fully completed. [Runnable source](../ai-d03-m07-grounded-draft-hallucination-grader/project/README.md) · [Simulator](https://sabareeshrao.github.io/Mini-Projects/ai-d03-m07-grounded-draft-hallucination-grader/#step=0).
- **Learning objective:** Separate grounded draft verification from direct-task validation.
- **Prerequisites and reuse:** [D02-M11](day-02-mini-projects.md#d02-m11) — Citation-Grounded Document Q&A Generator; [D01-M14](day-01-mini-projects.md#d01-m14) — Semantic Citation Support Checker; [D03-M03](day-03-mini-projects.md#d03-m03) — Adaptive Query Router; [D03-M06](day-03-mini-projects.md#d03-m06) — Permission-Gated Web Search Fallback.
- **Build brief:** Reuse Day 02's citation-grounded generator to draft from relevant local or permitted web evidence, preserving source IDs and original question, including direct-route responses needing no sources. Implement a structured grounding judge with boolean verdict and unsupported claims; validate citations in code too and treat invalid grader results as failure. Test multi-passage, fabricated reference, unsupported claim and insufficient evidence. Use separate validation for the direct route: verify it answers the requested non-factual transformation without introducing factual assertions; do not compare a source-free result with an empty evidence set.
- **Example input:** Evidence with known fact; unsupported draft; direct text reformat.
- **Expected output:** Draft and grounded/invalid verdict; direct validation outcome.
- **Acceptance criteria:** Check citation IDs/support; no factual claim introduced on direct route; direct isn't judged against empty context.

<a name="d03-m08"></a>
### D03-M08 — [Answer Usefulness Grader](../ai-d03-m08-answer-usefulness-grader/)

- **Status:** Implemented using actual D03-M07 and D03-M05 interfaces: 22 pytest checks, 11 captured CLI outcomes, exact original-question payload, independent usefulness yes/no and short reason, supported but off-topic E1 claim rejected, actual validated rewrite handoff only with remaining credit, prior correction credit captured, malformed judgment refusal, direct route without retrieval rewrite, and actual SDK mock-wire contract. Subsequent retrieval/global graph belongs to D03-M09; real semantic model accuracy and upstream D03-M07 pending integrations remain pending. Not counted as fully completed. [Runnable source](../ai-d03-m08-answer-usefulness-grader/project/README.md) · [Simulator](https://sabareeshrao.github.io/Mini-Projects/ai-d03-m08-answer-usefulness-grader/#step=0).
- **Learning objective:** Distinguish task usefulness from factual support.
- **Prerequisites and reuse:** [D03-M07](day-03-mini-projects.md#d03-m07) — Grounded Draft and Hallucination Grader.
- **Build brief:** Judge separately whether a grounded draft actually answers the original question using a structured yes/no result with a short reason. Demonstrate an evidence-supported but off-topic answer versus a useful answer; feed an unsuccessful judgment into query rewriting rather than treating grounding alone as success.
- **Example input:** Grounded off-topic draft and relevant answer.
- **Expected output:** Structured yes/no usefulness + reason.
- **Acceptance criteria:** Off-topic grounded answer fails; original task used; malformed judgment handled.

## Bounded workflow, evaluation and delivery

<a name="d03-m09"></a>
### D03-M09 — [Bounded Adaptive RAG Graph and Path Tracing](../ai-d03-m09-bounded-adaptive-rag-graph/)

- **Status:** Implemented using actual D03-M01–M08 packages and compatible LangGraph 0.6.11 (existing LangChain core 0.3.86 pin precludes 1.0.5): 33 pytest checks, 22 independent actual graph paths, 13 captured CLI reports, one search rewrite / two draft regenerations / two total corrections, max two retrievals / one web gate / 14 chat attempts / recursion limit 24, true lower-cap guard interruptions, preserved original question, direct-task separation, actual SDK mock-wire, content-free trace and explicit terminal reasons. One dependency pending-deprecation warning. Live trained models, real search and D03-M07 upstream integrations remain pending; not counted as fully completed. [Runnable source](../ai-d03-m09-bounded-adaptive-rag-graph/project/README.md) · [Simulator](https://sabareeshrao.github.io/Mini-Projects/ai-d03-m09-bounded-adaptive-rag-graph/#step=0).
- **Learning objective:** Enforce bounded corrective/adaptive graph transitions and trace.
- **Prerequisites and reuse:** [D03-M04](day-03-mini-projects.md#d03-m04) — Batch Document Relevance Grader; [D03-M05](day-03-mini-projects.md#d03-m05) — Query Rewriter and Corrective Retrieval; [D03-M06](day-03-mini-projects.md#d03-m06) — Permission-Gated Web Search Fallback; [D03-M07](day-03-mini-projects.md#d03-m07) — Grounded Draft and Hallucination Grader; [D03-M08](day-03-mini-projects.md#d03-m08) — Answer Usefulness Grader.
- **Build brief:** Combine router, six-chunk retrieval, batch grader, corrective query rewrite, web permission gate, draft and both graders in typed LangGraph state. If fewer than two relevant chunks, rewrite/retrieve once; regenerate ungrounded drafts at most twice and route grounded-but-unhelpful drafts to a bounded rewrite path. Enforce MAX_RETRIES=2, recursion_limit and global caps, otherwise refuse. Return node trace (route, counts, rewrite/grounding), backend, latency, calls and correction flag without sensitive content; test all edges. Use separate counters for search rewrite (one per run) and draft regeneration (two per run), with a global correction budget of two and explicit terminal reason. An unhelpful answer may reuse the remaining rewrite credit only; if none remains it must refuse. The direct route uses direct-task validation and usefulness but no evidence-only grounding check.
- **Example input:** Weak→rewrite→good; ungrounded draft; exhausted and direct fixtures.
- **Expected output:** Verified answer or refusal, ordered node path and counters.
- **Acceptance criteria:** One rewrite, two regeneration ceiling, global two corrective actions, recursion cap; no exhausted or disallowed path loops.

<a name="d03-m10"></a>
### D03-M10 — [Document Grader Precision and Recall Benchmark](../ai-d03-m10-document-grader-precision-recall-benchmark/)

- **Status:** Implemented using actual D03-M04 and D03-M01 packages; 40 assistant-authored provisional judgments (human review pending), independent fixture confusion TP=15 FP=3 FN=5 TN=17 (83.33% precision, 75% recall), actual local lexical threshold 0.4 54.55% precision / 30% recall and 0.65 100% / 10%; all 40 pair decisions, full errors and invalid coverage, 21 pytest checks, actual SDK mock-wire and explicit non-private API consent. Live trained inference unavailable (Ollama connection refused); D01-M25 prerequisite unimplemented, binary metrics implemented locally. Human review and real model quality pending; not counted as fully completed. [Runnable source](../ai-d03-m10-document-grader-precision-recall-benchmark/project/README.md) · [Simulator](https://sabareeshrao.github.io/Mini-Projects/ai-d03-m10-document-grader-precision-recall-benchmark/#step=0).
- **Learning objective:** Assess the relevance grader independently.
- **Prerequisites and reuse:** [D03-M04](day-03-mini-projects.md#d03-m04) — Batch Document Relevance Grader; [D01-M25](day-01-mini-projects.md#d01-m25) — Evaluation Dataset and Metrics Calculator.
- **Build brief:** Hand-label 40 question/chunk pairs as relevant or irrelevant and compare the local grader's predictions against the labels. Report confusion counts, precision and recall, review errors and test a different local grader or an optional API grader if weak; explicitly mark any API-enabled experiment as non-private.
- **Example input:** 40 human-labeled question/chunk pairs.
- **Expected output:** Confusion counts, precision, recall and error examples.
- **Acceptance criteria:** Match fixture confusion matrix; report actual local model performance; optional API experiments non-private.

<a name="d03-m11"></a>
### D03-M11 — [Three-Way Self-Correcting RAG Evaluation](../ai-d03-m11-three-way-self-correcting-rag-evaluation/)

- **Status:** Implemented using actual D03-M09 graph, D03-M10 ratio helper and D02-M01–M03 validated ingestion/chunking for live mode; exact 30 original Day 02 IDs and frozen input hashes; 90 actual oracle-controlled fixture executions with matching denied web permission, 15/22/24 correct answerable judgments, correct/false refusals and false accepts, 0/13/14 correction cases, actual attempted calls and measured fixture p50/p95, independent judge and token coverage. Ten assistant-authored provisional audit questions checked across all three; not human verification. 11 pytest checks and actual observed CLI reports. No live Ollama or pinned PDFs here; live attempt exit 2 and all metrics null, zero hosted API calls, local compute unmeasured. D02-M13 and D01-M25 unimplemented; adapted fixed top-six retrieval/grounded-once baseline, not the full Day 02 pipeline. Genuine comparison and human live audit pending; not counted as fully completed. [Runnable source](../ai-d03-m11-three-way-self-correcting-rag-evaluation/project/README.md) · [Simulator](https://sabareeshrao.github.io/Mini-Projects/ai-d03-m11-three-way-self-correcting-rag-evaluation/#step=0).
- **Learning objective:** Quantify local correction versus fixed retrieval and API variant.
- **Prerequisites and reuse:** [D02-M13](day-02-mini-projects.md#d02-m13) — Baseline and Comparative RAG Evaluation; [D03-M09](day-03-mini-projects.md#d03-m09) — Bounded Adaptive RAG Graph and Path Tracing; [D03-M10](day-03-mini-projects.md#d03-m10) — Document Grader Precision and Recall Benchmark; [D01-M25](day-01-mini-projects.md#d01-m25) — Evaluation Dataset and Metrics Calculator.
- **Build brief:** Run the same 30 Day 02 questions through the Day 02 pipeline, the local agent and the optional API agent under matching web permissions. Compare answer accuracy using a fixed judge against reference answers (manually verify ten), correct/false refusals, correction trigger rate, average/max LLM calls, p50/p95 latency and actual API usage/cost estimates. Record hardware and distinguish zero API charges from local compute costs; label mock or unavailable runs rather than inventing scores.
- **Example input:** Same 30 questions, three configurations, 10 manual judge checks.
- **Expected output:** Accuracy/refusal/correction/calls/cost/latency table.
- **Acceptance criteria:** Use same web permissions and data; report hardware; mock versus real clearly distinct.

<a name="d03-m12"></a>
### D03-M12 — Self-Correcting RAG Agent (Day 03 Integration)

- **Status:** Required pending.
- **Learning objective:** Integrate adaptive RAG and highlight correction traces rather than rebuild UI.
- **Prerequisites and reuse:** [D03-M09](day-03-mini-projects.md#d03-m09) — Bounded Adaptive RAG Graph and Path Tracing; [D03-M11](day-03-mini-projects.md#d03-m11) — Three-Way Self-Correcting RAG Evaluation; [D02-M16](day-02-mini-projects.md#d02-m16) — Streamlit Document Q&A Explorer.
- **Build brief:** Integrate all prior mini-projects into one LangGraph corrective/adaptive RAG application reusing Day 02 assets. Default to fully local Ollama chat, embeddings and local retrieval, web off and no API judge; verify no external calls during privacy-mode queries after local dependencies are installed. Include graph diagram, reproducible comparison and grader results, source citations, bounded correction/refusal examples, hardware and limitations in README; optional explicit web/API modes must be labeled separately. Build a local Streamlit demo showing an answer, citations, correction path, latency and backend, with clear privacy-mode status and error/refusal results. Demonstrate an ordinary retrieval and a deliberately corrected query. Optionally inspect the workflow in LangGraph Studio and save a graph screenshot; no browser-side secrets. Reuse Day 01/02 UI and service components; the new learning objective is showing the correction path, refusal/backend and privacy flag, not relearning general Streamlit layout.
- **Example input:** Fixture query triggering rewrite and privacy-mode unanswerable question.
- **Expected output:** Local agent with result, citation/path/latency/backend, README graphs and eval.
- **Acceptance criteria:** Default local after dependencies installed; verify no external calls; run cap/refusal and benchmark tests; reuse UI.
