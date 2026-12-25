# Day 01 — Deep Research Agent: mini-project build briefs

Source: [original Day 01 workbook instructions](day-01-deep-research.md). Read the [shared implementation contract](IMPLEMENTATION_CONTRACT.md), [AGENTS.md](../AGENTS.md) and [PROJECT_CREATION_GUIDE.md](../PROJECT_CREATION_GUIDE.md) before any future implementation.

**Scope:** 20 mini-project specifications; 1 completed, 19 required pending. Documentation only. No minimum or maximum count. Build only a separately requested project. Follow the explicit dependencies; reuse earlier tested interfaces and do not rebuild unrelated components. Acceptance checks are future requirements, not claims that pending code or evaluations exist.

## Project index

| ID | Mini-project | Status |
|---|---|---|
| [D01-M01](#d01-m01) | Basic LLM Application | Completed |
| [D01-M02](#d01-m02) | Structured Output Generator | Required pending |
| [D01-M03](#d01-m03) | Web Search Tool | Required pending |
| [D01-M04](#d01-m04) | Tool-Calling LLM Application | Required pending |
| [D01-M05](#d01-m05) | Framework-Free ReAct Agent | Required pending |
| [D01-M06](#d01-m06) | Search Evidence Store and Stable Source Registry | Required pending |
| [D01-M07](#d01-m07) | Grounded Claim Extraction | Required pending |
| [D01-M08](#d01-m08) | LangGraph State and Reducer Basics | Required pending |
| [D01-M09](#d01-m09) | Research Question Planner | Required pending |
| [D01-M10](#d01-m10) | Parallel Researchers with LangGraph Send | Required pending |
| [D01-M11](#d01-m11) | Reflection and Bounded Research Loop | Required pending |
| [D01-M12](#d01-m12) | Citation-Aware Report Writer | Required pending |
| [D01-M13](#d01-m13) | Deterministic Citation Validator | Required pending |
| [D01-M14](#d01-m14) | Semantic Citation Support Checker | Required pending |
| [D01-M15](#d01-m15) | Verification and Controlled Rewrite Gate | Required pending |
| [D01-M16](#d01-m16) | Research Checkpoint and Resume | Required pending |
| [D01-M17](#d01-m17) | Research Run Metrics and Cost Tracking | Required pending |
| [D01-M18](#d01-m18) | Research Baseline and Evaluation Harness | Required pending |
| [D01-M19](#d01-m19) | Streaming Research Dashboard | Required pending |
| [D01-M20](#d01-m20) | Deep Research Agent with Verified Citations | Required pending |

## Model, tool and agent foundations

<a name="d01-m01"></a>
### D01-M01 — [Basic LLM Application](../basic-llm-application/) (Completed)

- **Status:** Completed — preserve existing verified implementation.
- **Learning objective:** Understand the prompt → request → text-response cycle.
- **Prerequisites and reuse:** None beyond the shared setup and stated language/tool fundamentals.
- **Build brief:** Build a framework-free Python 3.12 command-line application that validates a text prompt, sends it to the OpenAI Responses API in optional live mode, extracts and prints response text, and handles missing settings, empty output and request errors. A clearly labeled offline demonstration works without credentials or paid calls; six automated tests cover input validation, local replies and the mocked API contract. Learn the prompt → model request → response flow before adding structured output or tools. [Runnable source and instructions](../basic-llm-application/project/README.md) · [Simulator](https://sabareeshrao.github.io/Mini-Projects/basic-llm-application/#step=0).
- **Example input:** Offline: prompt 'Explain a list in one sentence.'; empty input; optional configured live model.
- **Expected output:** A clearly labeled offline reply or real model text; controlled validation/request error.
- **Acceptance criteria:** Preserve the existing completed source/replay and six recorded tests; do not rebuild or change it.

<a name="d01-m02"></a>
### D01-M02 — Structured Output Generator

- **Status:** Required pending.
- **Learning objective:** Validate model output against a typed schema.
- **Prerequisites and reuse:** [D01-M01](day-01-mini-projects.md#d01-m01) — Basic LLM Application.
- **Build brief:** Turn an unstructured text prompt into validated JSON using a Pydantic model and its schema. For example, extract a programming language and its creator; demonstrate a valid result, missing/incorrect fields, and controlled validation failure or retry. Teach typed outputs before introducing agents.
- **Example input:** Prompt 'Python was created by Guido van Rossum'; mock missing/wrong fields.
- **Expected output:** Validated LanguageFact JSON with language and creator fields, or validation error.
- **Acceptance criteria:** Reject malformed JSON and wrong field types; bounded retry or explicit failure; deterministic fixture test.

<a name="d01-m03"></a>
### D01-M03 — Web Search Tool

- **Status:** Required pending.
- **Learning objective:** Expose a read-only search interface with provider independence.
- **Prerequisites and reuse:** [D01-M01](day-01-mini-projects.md#d01-m01) — Basic LLM Application.
- **Build brief:** Create a read-only search function accepting a query and returning normalized title, URL and snippet records. Provide a deterministic fake search provider and optional Tavily integration using environment configuration; limit results to five, handle empty results and service errors.
- **Example input:** query='vector index'; fixture with two search hits; empty query/provider failure.
- **Expected output:** List of title/url/snippet results, at most five, or structured error.
- **Acceptance criteria:** Validate input and URL; fake provider requires no key; cap results; handle empty and service failure.

<a name="d01-m04"></a>
### D01-M04 — Tool-Calling LLM Application

- **Status:** Required pending.
- **Learning objective:** Translate a model's typed tool request into a single authorized function call.
- **Prerequisites and reuse:** [D01-M02](day-01-mini-projects.md#d01-m02) — Structured Output Generator; [D01-M03](day-01-mini-projects.md#d01-m03) — Web Search Tool.
- **Build brief:** Expose the search function to a model through a tool name, description and JSON argument schema. Demonstrate the distinction between a plain model response and a tool request; validate the tool name/arguments, dispatch exactly one approved call, return its result to the model with the matching call ID, and display the answer.
- **Example input:** Scripted tool-call ID call-1 with web_search query; unknown tool call.
- **Expected output:** Matching tool-result message and final response, or rejected call.
- **Acceptance criteria:** One permitted invocation; preserve call ID; reject unknown tools/invalid args without execution.

<a name="d01-m05"></a>
### D01-M05 — Framework-Free ReAct Agent

- **Status:** Required pending.
- **Learning objective:** Implement the observe–act loop yourself before using a framework.
- **Prerequisites and reuse:** [D01-M04](day-01-mini-projects.md#d01-m04) — Tool-Calling LLM Application.
- **Build brief:** Extend the single tool call into a repeatable observe–act loop without LangChain or LangGraph. Maintain message history, append tool results, print each step and stop when a final answer arrives or a six-step budget is reached; test both outcomes with scripted model responses.
- **Example input:** Scripted model requests two searches then final; script that never finishes.
- **Expected output:** Ordered trace and answer or explicit step-budget stop.
- **Acceptance criteria:** Maintain message history/tool IDs; at most six steps; test final, repeated and error cases.

## Research evidence and orchestration

<a name="d01-m06"></a>
### D01-M06 — Search Evidence Store and Stable Source Registry

- **Status:** Required pending.
- **Learning objective:** Create a stable deduplicated evidence and citation registry.
- **Prerequisites and reuse:** [D01-M03](day-01-mini-projects.md#d01-m03) — Web Search Tool.
- **Build brief:** Normalize and clean raw search results: remove empty/very short snippets, duplicate URLs and more than two results per domain. Assign stable evidence IDs and deduplicated numeric source IDs in Python, storing titles, URLs and exact snippets plus claim-to-source mappings for later numbered context. Treat retrieved text as untrusted data; verify that duplicates and malformed results never create invalid citation IDs.
- **Example input:** Seven hits including repeated URL, very short snippet and three same-domain hits.
- **Expected output:** Filtered evidence records with stable IDs and source map.
- **Acceptance criteria:** At most two/domain; stable IDs on repeat; no empty snippets or dangling IDs.

<a name="d01-m07"></a>
### D01-M07 — Grounded Claim Extraction

- **Status:** Required pending.
- **Learning objective:** Extract factual claims tied to exact supplied snippets.
- **Prerequisites and reuse:** [D01-M02](day-01-mini-projects.md#d01-m02) — Structured Output Generator; [D01-M06](day-01-mini-projects.md#d01-m06) — Search Evidence Store and Stable Source Registry.
- **Build brief:** Use structured output to extract two to four factual claims per sub-question from search evidence. Define a `Finding` with sub-question, claim, URL and supporting snippet; validate that URLs and snippets come from supplied evidence and reject fabricated references or unsupported empty outputs.
- **Example input:** Question 'What does RAG retrieve?' and two source passages.
- **Expected output:** 2–4 structured Finding records with question, claim, URL and snippet or explicit insufficiency.
- **Acceptance criteria:** Reject forged URL/snippet and unsupported empty results; test claim-to-source mapping.

<a name="d01-m08"></a>
### D01-M08 — LangGraph State and Reducer Basics

- **Status:** Required pending.
- **Learning objective:** Understand typed graph state and reducer semantics.
- **Prerequisites and reuse:** [D01-M05](day-01-mini-projects.md#d01-m05) — Framework-Free ReAct Agent; [D01-M07](day-01-mini-projects.md#d01-m07) — Grounded Claim Extraction.
- **Build brief:** Build a tiny runnable StateGraph with named nodes, a start/end path and typed research state. Introduce the workbook fields for question, sub-questions, findings, sources, round, report and verdict; demonstrate why a list reducer such as `operator.add` merges independent updates without losing findings. Read the original single-search baseline and define the three known limitations before designing the graph; freeze the eventual 15-question evaluation set before modifying prompts.
- **Example input:** Two graph branches return Finding lists; fixture question.
- **Expected output:** Named graph events with merged state containing both lists.
- **Acceptance criteria:** Show reducer prevents overwritten branch data; freeze baseline question set before tuning; graph terminates.

<a name="d01-m09"></a>
### D01-M09 — Research Question Planner

- **Status:** Required pending.
- **Learning objective:** Convert a broad question into independently searchable subtasks.
- **Prerequisites and reuse:** [D01-M02](day-01-mini-projects.md#d01-m02) — Structured Output Generator; [D01-M08](day-01-mini-projects.md#d01-m08) — LangGraph State and Reducer Basics.
- **Build brief:** Convert one broad research question into a validated plan of three to five independently searchable, non-overlapping sub-questions, including one explicitly seeking counter-evidence. Use Pydantic and the selected fast model through structured output; validate the count and constraints on five sample questions.
- **Example input:** Question 'How do vector indexes trade speed and accuracy?'
- **Expected output:** 3–5 validated questions including one counter-evidence question.
- **Acceptance criteria:** Verify count, nonoverlap and explicit counter-evidence on five fixtures; invalid plan handled.

<a name="d01-m10"></a>
### D01-M10 — Parallel Researchers with LangGraph Send

- **Status:** Required pending.
- **Learning objective:** Fan out bounded research and merge all grounded findings.
- **Prerequisites and reuse:** [D01-M06](day-01-mini-projects.md#d01-m06) — Search Evidence Store and Stable Source Registry; [D01-M07](day-01-mini-projects.md#d01-m07) — Grounded Claim Extraction; [D01-M08](day-01-mini-projects.md#d01-m08) — LangGraph State and Reducer Basics; [D01-M09](day-01-mini-projects.md#d01-m09) — Research Question Planner.
- **Build brief:** Fan out a plan into independent search/extraction branches using LangGraph `Send`, then merge findings through the reducer. Reuse the search cleaner and extractor; constrain concurrency, handle rate limits with bounded backoff, and prove every branch's findings survive without overwrite.
- **Example input:** Plan of three subquestions with scripted search and extraction; one branch error.
- **Expected output:** Per-branch evidence and merged findings, error status for failed branch.
- **Acceptance criteria:** Use Send and reducer; no overwritten findings; bounded retries and concurrency.

<a name="d01-m11"></a>
### D01-M11 — Reflection and Bounded Research Loop

- **Status:** Required pending.
- **Learning objective:** Use structured gap detection to trigger a bounded second search.
- **Prerequisites and reuse:** [D01-M10](day-01-mini-projects.md#d01-m10) — Parallel Researchers with LangGraph Send.
- **Build brief:** Feed the question and findings into a reflector that returns structured gaps and a done flag. Route missing topics back into research, increment the round counter, stop after at most two additional research rounds (or sooner when done), and configure a graph recursion limit as a second safeguard. Demonstrate both an early finish and a forced stop.
- **Example input:** Findings with one unanswered subquestion; fixture that always reports gaps.
- **Expected output:** Additional research plan, round trace and terminal reason.
- **Acceptance criteria:** At most two extra rounds and recursion cap; demonstrate done and forced stop.

## Verified report generation

<a name="d01-m12"></a>
### D01-M12 — Citation-Aware Report Writer

- **Status:** Required pending.
- **Learning objective:** Write a balanced cited report from verified evidence.
- **Prerequisites and reuse:** [D01-M07](day-01-mini-projects.md#d01-m07) — Grounded Claim Extraction; [D01-M11](day-01-mini-projects.md#d01-m11) — Reflection and Bounded Research Loop.
- **Build brief:** Accept a question, findings and numbered registry; generate a Markdown research brief using the selected stronger model. Require numbered references after factual sentences, a sources list and a “What we don't know” section; demonstrate an evidence-grounded report and explicitly handle insufficient evidence.
- **Example input:** Question, findings and source IDs 1–3.
- **Expected output:** Markdown brief with inline citations, sources and unknowns section.
- **Acceptance criteria:** All factual references use registered IDs; explicit gaps; no sources invented.

<a name="d01-m13"></a>
### D01-M13 — Deterministic Citation Validator

- **Status:** Required pending.
- **Learning objective:** Check citation IDs and coverage in deterministic code.
- **Prerequisites and reuse:** [D01-M06](day-01-mini-projects.md#d01-m06) — Search Evidence Store and Stable Source Registry; [D01-M12](day-01-mini-projects.md#d01-m12) — Citation-Aware Report Writer.
- **Build brief:** Parse citation markers using regex, verify every referenced ID exists in the registry, flag uncited factual paragraphs or sentences through a documented coverage rule, and produce an error list plus citation coverage and broken-citation rate. Test unknown IDs, malformed references and missing citations.
- **Example input:** Draft 'Claim [1]. Unsupported sentence. Another [99].' and registry {1}.
- **Expected output:** Coverage/broken-reference counts and error records.
- **Acceptance criteria:** Unknown 99 and uncited assertion flagged; malformed marker and valid report tests.

<a name="d01-m14"></a>
### D01-M14 — Semantic Citation Support Checker

- **Status:** Required pending.
- **Learning objective:** Judge whether an exact source snippet supports a cited claim.
- **Prerequisites and reuse:** [D01-M07](day-01-mini-projects.md#d01-m07) — Grounded Claim Extraction; [D01-M13](day-01-mini-projects.md#d01-m13) — Deterministic Citation Validator.
- **Build brief:** Given a cited sentence and the exact associated snippet, request a structured supported/unsupported verdict with a short reason. Sample up to five cited claims per report, calculate support rate, and calibrate the judge against twenty manually labeled claim–snippet pairs; report agreement honestly without making a judge equivalent to proof.
- **Example input:** 20 labeled claim/snippet pairs including contradiction.
- **Expected output:** Structured support verdict/reason and calibrated agreement/support rate.
- **Acceptance criteria:** Sample at most five per report; compare manual pairs; unsupported or invalid judgment fails check.

<a name="d01-m15"></a>
### D01-M15 — Verification and Controlled Rewrite Gate

- **Status:** Required pending.
- **Learning objective:** Enforce a bounded repair gate instead of trusting a draft.
- **Prerequisites and reuse:** [D01-M12](day-01-mini-projects.md#d01-m12) — Citation-Aware Report Writer; [D01-M13](day-01-mini-projects.md#d01-m13) — Deterministic Citation Validator; [D01-M14](day-01-mini-projects.md#d01-m14) — Semantic Citation Support Checker.
- **Build brief:** Connect the writer to both citation checks and implement a conditional verification route. If verification fails, send the concrete errors to the writer for one bounded rewrite and recheck; if it still fails, return a clearly marked failed/unverified report rather than presenting it as verified. Test first-pass success, repaired success and unrepaired failure.
- **Example input:** Valid draft; wrong citation that repairs; persistent invalid draft.
- **Expected output:** Verified report or explicitly unverified failure plus trace.
- **Acceptance criteria:** Both validators run; at most one rewrite; never label unresolved report verified.

## Run management, evaluation and delivery

<a name="d01-m16"></a>
### D01-M16 — Research Checkpoint and Resume

- **Status:** Required pending.
- **Learning objective:** Checkpoint graph state and resume the correct thread.
- **Prerequisites and reuse:** [D01-M08](day-01-mini-projects.md#d01-m08) — LangGraph State and Reducer Basics; [D01-M15](day-01-mini-projects.md#d01-m15) — Verification and Controlled Rewrite Gate.
- **Build brief:** Add an in-memory LangGraph checkpointer and use a thread ID to isolate and inspect research runs. Demonstrate safe interruption, inspection and resumption of saved state in an actual Python run; explain separately how a durable SQLite or Postgres saver would support process restarts.
- **Example input:** Two thread IDs; interrupted research fixture.
- **Expected output:** Saved state and resumed final result for same thread.
- **Acceptance criteria:** State persists in supported saver; thread isolation; no claims of disk persistence from in-memory saver.

<a name="d01-m17"></a>
### D01-M17 — Research Run Metrics and Cost Tracking

- **Status:** Required pending.
- **Learning objective:** Measure actual stage usage and runtime independently from judgment.
- **Prerequisites and reuse:** [D01-M10](day-01-mini-projects.md#d01-m10) — Parallel Researchers with LangGraph Send; [D01-M15](day-01-mini-projects.md#d01-m15) — Verification and Controlled Rewrite Gate.
- **Build brief:** Record per-stage and end-to-end latency, model token usage, estimated cost, search counts, rounds and error events. Support optional LangSmith tracing with real credentials only; use fixture usage for offline tests and label estimates, missing usage and real measurements distinctly.
- **Example input:** Scripted runs with usage 120 input/30 output tokens; missing usage.
- **Expected output:** Run metrics with timing, tokens/cost, searches, rounds, errors.
- **Acceptance criteria:** Compute known fixture arithmetic; label absent usage and estimates; redact secrets; optional tracing.

<a name="d01-m18"></a>
### D01-M18 — Research Baseline and Evaluation Harness

- **Status:** Required pending.
- **Learning objective:** Compare research architectures on a frozen dataset.
- **Prerequisites and reuse:** [D01-M15](day-01-mini-projects.md#d01-m15) — Verification and Controlled Rewrite Gate; [D01-M17](day-01-mini-projects.md#d01-m17) — Research Run Metrics and Cost Tracking.
- **Build brief:** Build an isolated adapter for the workbook's single-search baseline and save three example answers/timings. Create a 15-question dataset across three domains and compare that baseline with the verified workflow: citation coverage, broken references, sampled semantic support, sources per report, latency and real/estimated token cost; include blinded 1–5 human ratings and judge calibration. Label fixture comparisons and unavailable live measurements honestly.
- **Example input:** 15 queries across three domains plus baseline results and human labels.
- **Expected output:** Reproducible comparative metrics table and failure examples.
- **Acceptance criteria:** Freeze data before tuning; actual baseline and pipeline runs or explicitly labeled mocks; calculate all specified metrics.

<a name="d01-m19"></a>
### D01-M19 — Streaming Research Dashboard

- **Status:** Required pending.
- **Learning objective:** Expose streamed graph progress and report verification in a client.
- **Prerequisites and reuse:** [D01-M15](day-01-mini-projects.md#d01-m15) — Verification and Controlled Rewrite Gate; [D01-M16](day-01-mini-projects.md#d01-m16) — Research Checkpoint and Resume; [D01-M17](day-01-mini-projects.md#d01-m17) — Research Run Metrics and Cost Tracking.
- **Build brief:** Stream graph node updates for planning, parallel searches, gap detection, writing and verification into a live terminal log and Streamlit dashboard with question entry, structured plan, progress, report preview, sources, verification state and Markdown download. Test ordered progress events and errors with fixtures, keep secrets server-side and distinguish the static replay from actual Python execution.
- **Example input:** Fixture query with plan, progress, report and a verification failure event.
- **Expected output:** Progress log, report/markdown download, source and verification sections.
- **Acceptance criteria:** Events render in order; error/refusal states visible; no secrets in browser; actual local run separately from static replay.

<a name="d01-m20"></a>
### D01-M20 — Deep Research Agent with Verified Citations

- **Status:** Required pending.
- **Learning objective:** Integrate the verified deep-research pipeline.
- **Prerequisites and reuse:** [D01-M18](day-01-mini-projects.md#d01-m18) — Research Baseline and Evaluation Harness; [D01-M19](day-01-mini-projects.md#d01-m19) — Streaming Research Dashboard.
- **Build brief:** Assemble the preceding components into the complete Day 01 project: planner → parallel Tavily researchers → bounded reflection → numbered-source writer → deterministic and semantic verification → at most one rewrite → verified report or explicit failure. Deliver a 600–1,000-word Markdown brief with citations, source list and gaps section, progress streaming, checkpointing and a Streamlit UI. Run reproducible offline tests and document optional live evaluation of fifteen questions versus the original baseline, architecture, measured results, cost, setup, limitations and demo. Do not claim evaluation or publication milestones that have not happened.
- **Example input:** One synthetic research question with three source passages; one insufficient-evidence run.
- **Expected output:** 600–1,000-word if sufficient sourced Markdown brief, sources/gaps; explicit refusal or failure when insufficient.
- **Acceptance criteria:** End-to-end tests cover bounded research, verified/failed citations, checkpoint, streaming and comparison; don't fabricate benchmark results.

**Next implementation:** [D01-M02 — Structured Output Generator](#d01-m02), only when requested.
