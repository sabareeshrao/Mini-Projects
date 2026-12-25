# Day 01 — Deep Research Agent: mini-project build briefs

Source: [original Day 01 workbook instructions](day-01-deep-research.md). Completed prerequisite: [01 — Basic LLM Application](../basic-llm-application/).

**Scope:** Descriptions and implementation status of Day 01 mini-projects. Project 01 is complete; projects 02–23 remain pending. Build the pending projects in the order listed. The minimum is ten mini-projects per major project (including the completed prerequisite), with no upper limit: add more if a learner needs an intermediate prerequisite. Do not compress multiple unfamiliar concepts just to hit a count. Reuse learned components instead of reteaching them.

For implementation, follow [AGENTS.md](../AGENTS.md) and [PROJECT_CREATION_GUIDE.md](../PROJECT_CREATION_GUIDE.md). Each brief describes one independently runnable Python mini-project (or the final integration). Use the existing GradStudio replay format, progressive source snapshots, real tests and explicit input/output examples. Prefer deterministic offline fixtures or mocks; make authenticated model/search calls optional and explain any cost. Keep secrets out of source and test results honest. The original workbook, not this decomposition, remains the authority for Day 01's final feature requirements.

## Foundations — model output, tools and agent fundamentals

| Mini-project | Build brief |
|---|---|
| **01 — [Basic LLM Application](../basic-llm-application/) (Completed)** | Build a framework-free Python 3.12 command-line application that validates a text prompt, sends it to the OpenAI Responses API in optional live mode, extracts and prints response text, and handles missing settings, empty output and request errors. A clearly labeled offline demonstration works without credentials or paid calls; six automated tests cover input validation, local replies and the mocked API contract. Learn the prompt → model request → response flow before adding structured output or tools. [Runnable source and instructions](../basic-llm-application/project/README.md) · [Simulator](https://sabareeshrao.github.io/Mini-Projects/basic-llm-application/#step=0). |
| **02 — Structured Output Generator** | Turn an unstructured text prompt into validated JSON using a Pydantic model and its schema. For example, extract a programming language and its creator; demonstrate a valid result, missing/incorrect fields, and controlled validation failure or retry. Teach typed outputs before introducing agents. |
| **03 — Web Search Tool** | Create a read-only search function accepting a query and returning normalized title, URL and snippet records. Provide a deterministic fake search provider and optional Tavily integration using environment configuration; limit results to five, handle empty results and service errors. |
| **04 — Tool-Calling LLM Application** | Expose the search function to a model through a tool name, description and JSON argument schema. Demonstrate the distinction between a plain model response and a tool request; validate the tool name/arguments, dispatch exactly one approved call, return its result to the model with the matching call ID, and display the answer. |
| **05 — Framework-Free ReAct Agent** | Extend the single tool call into a repeatable observe–act loop without LangChain or LangGraph. Maintain message history, append tool results, print each step and stop when a final answer arrives or a six-step budget is reached; test both outcomes with scripted model responses. |
| **06 — Single-Search Research Baseline** | Build a small benchmark adapter for the workbook's original single-search agent, keeping its older dependencies isolated. Accept a research question, capture a baseline brief with timing and evidence, and store results for three sample questions; use clearly labeled fixture mode when live access is unavailable. Document actual observed limitations rather than inventing baseline scores. |

## Research data and workflow orchestration

| Mini-project | Build brief |
|---|---|
| **07 — Search Result Cleaner and Evidence Store** | Take raw search results and filter empty/very short snippets, remove duplicate URLs and cap results at two per domain. Preserve source titles and exact supporting text, assign stable evidence identifiers, and treat fetched page text as untrusted data rather than instructions. |
| **08 — Grounded Claim Extraction** | Use structured output to extract two to four factual claims per sub-question from search evidence. Define a `Finding` with sub-question, claim, URL and supporting snippet; validate that URLs and snippets come from supplied evidence and reject fabricated references or unsupported empty outputs. |
| **09 — LangGraph State and Reducer Basics** | Build a tiny runnable StateGraph with named nodes, a start/end path and typed research state. Introduce the workbook fields for question, sub-questions, findings, sources, round, report and verdict; demonstrate why a list reducer such as `operator.add` merges independent updates without losing findings. |
| **10 — Research Question Planner** | Convert one broad research question into a validated plan of three to five independently searchable, non-overlapping sub-questions, including one explicitly seeking counter-evidence. Use Pydantic and the selected fast model through structured output; validate the count and constraints on five sample questions. |
| **11 — Parallel Researchers with LangGraph Send** | Fan out a plan into independent search/extraction branches using LangGraph `Send`, then merge findings through the reducer. Reuse the search cleaner and extractor; constrain concurrency, handle rate limits with bounded backoff, and prove every branch's findings survive without overwrite. |
| **12 — Reflection and Bounded Research Loop** | Feed the question and findings into a reflector that returns structured gaps and a done flag. Route missing topics back into research, increment the round counter, stop after at most two additional research rounds (or sooner when done), and configure a graph recursion limit as a second safeguard. Demonstrate both an early finish and a forced stop. |

## Verified report generation

| Mini-project | Build brief |
|---|---|
| **13 — Deterministic Source Registry** | Build a registry that deduplicates retrieved URLs and assigns stable numeric citation IDs in Python rather than asking the model to number sources. Convert findings into a numbered evidence context and a source list, and maintain the exact mapping between claims, snippets and citation IDs. |
| **14 — Citation-Aware Report Writer** | Accept a question, findings and numbered registry; generate a Markdown research brief using the selected stronger model. Require numbered references after factual sentences, a sources list and a “What we don't know” section; demonstrate an evidence-grounded report and explicitly handle insufficient evidence. |
| **15 — Deterministic Citation Validator** | Parse citation markers using regex, verify every referenced ID exists in the registry, flag uncited factual paragraphs or sentences through a documented coverage rule, and produce an error list plus citation coverage and broken-citation rate. Test unknown IDs, malformed references and missing citations. |
| **16 — Semantic Citation Support Checker** | Given a cited sentence and the exact associated snippet, request a structured supported/unsupported verdict with a short reason. Sample up to five cited claims per report, calculate support rate, and calibrate the judge against twenty manually labeled claim–snippet pairs; report agreement honestly without making a judge equivalent to proof. |
| **17 — Verification and Controlled Rewrite Gate** | Connect the writer to both citation checks and implement a conditional verification route. If verification fails, send the concrete errors to the writer for one bounded rewrite and recheck; if it still fails, return a clearly marked failed/unverified report rather than presenting it as verified. Test first-pass success, repaired success and unrepaired failure. |

## Run management, measurement and user experience

| Mini-project | Build brief |
|---|---|
| **18 — Research Checkpoint and Resume** | Add an in-memory LangGraph checkpointer and use a thread ID to isolate and inspect research runs. Demonstrate safe interruption, inspection and resumption of saved state in an actual Python run; explain separately how a durable SQLite or Postgres saver would support process restarts. |
| **19 — Streaming Research Progress** | Use graph update streaming to emit node-by-node progress for planning, research branches, gap detection, writing and verification. Turn events into a clear live terminal log while retaining the final result; test event handling without claiming that the static simulator executes live code. |
| **20 — Research Run Metrics and Cost Tracking** | Record per-stage and end-to-end latency, model token usage, estimated cost, search counts, rounds and error events. Support optional LangSmith tracing with real credentials only; use fixture usage for offline tests and label estimates, missing usage and real measurements distinctly. |
| **21 — Research Agent Evaluation Harness** | Create a reproducible dataset of fifteen questions across three domains and compare the baseline adapter with the verified pipeline. Compute citation coverage, broken references, support rate, sources per report, latency and token cost; include blinded 1–5 human quality ratings, judge calibration and export a results table. Fixture comparisons must be labeled as such, and missing live measurements must remain missing. |
| **22 — Streamlit Research Dashboard** | Build a small Streamlit interface over the research service with question entry, structured plan, streamed progress, report preview, sources expander, verification status and Markdown download. Include distinct errors and safe offline mode; test representative UI/service behavior and do not store API keys in browser code. |

## Final integration

| Mini-project | Build brief |
|---|---|
| **23 — Deep Research Agent with Verified Citations** | Assemble the preceding components into the complete Day 01 project: planner → parallel Tavily researchers → bounded reflection → numbered-source writer → deterministic and semantic verification → at most one rewrite → verified report or explicit failure. Deliver a 600–1,000-word Markdown brief with citations, source list and gaps section, progress streaming, checkpointing and a Streamlit UI. Run reproducible offline tests and document optional live evaluation of fifteen questions versus the original baseline, architecture, measured results, cost, setup, limitations and demo. Do not claim evaluation or publication milestones that have not happened. |

**Next implementation:** 02 — Structured Output Generator. All subsequent briefs remain pending.
