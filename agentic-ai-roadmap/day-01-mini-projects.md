# Day 01 — Deep Research Agent: mini-project build briefs

Source: [original Day 01 workbook instructions](day-01-deep-research.md). Read the [shared implementation contract](IMPLEMENTATION_CONTRACT.md), [AGENTS.md](../AGENTS.md) and [PROJECT_CREATION_GUIDE.md](../PROJECT_CREATION_GUIDE.md) before any future implementation.

**Scope:** 26 mini-project specifications; 19 completed, 7 required pending. No minimum or maximum count. Build only a separately requested project. Follow the learning-order index and direct dependencies; IDs are stable identifiers, not sorting keys. Newly identified prerequisites may appear before lower-numbered established IDs. Reuse earlier tested interfaces and do not rebuild unrelated components. Acceptance checks are future requirements, not claims that pending code or evaluations exist.

**Just-in-time tool readiness:** Local Python 3.12, Bash, uv/pytest, Pydantic, LangGraph and a local HTTP fixture; optional authorized model/search credentials only after offline tests. Introduce framework tools incrementally. Check needed tools at the relevant project, not all at once. A static replay or fixture is not verified operation of a real service.

## Learning-order index

| Order | Stable ID | Mini-project | Status |
|---:|---|---|---|
| 1 | [D01-M01](#d01-m01) | Basic LLM Application | Completed |
| 2 | [D01-M21](#d01-m21) | Modular Python Project and Reproducible Test Environment | Completed |
| 3 | [D01-M22](#d01-m22) | Python Typed Records and JSON Serialization | Completed |
| 4 | [D01-M26](#d01-m26) | Model Messages, Prompt Templates and Response Controls | Completed |
| 5 | [D01-M02](#d01-m02) | Structured Output Generator | Completed |
| 6 | [D01-M23](#d01-m23) | HTTP and JSON API Client Fundamentals | Completed |
| 7 | [D01-M03](#d01-m03) | Web Search Tool | Completed |
| 8 | [D01-M04](#d01-m04) | Tool-Calling LLM Application | Completed |
| 9 | [D01-M05](#d01-m05) | Framework-Free ReAct Agent | Completed |
| 10 | [D01-M06](#d01-m06) | Search Evidence Store and Stable Source Registry | Completed |
| 11 | [D01-M07](#d01-m07) | Grounded Claim Extraction | Completed |
| 12 | [D01-M08](#d01-m08) | LangGraph State and Reducer Basics | Completed |
| 13 | [D01-M09](#d01-m09) | Research Question Planner | Completed |
| 14 | [D01-M24](#d01-m24) | Asynchronous I/O and Bounded Task Concurrency | Completed |
| 15 | [D01-M10](#d01-m10) | Parallel Researchers with LangGraph Send | Completed |
| 16 | [D01-M11](#d01-m11) | Reflection and Bounded Research Loop | Completed |
| 17 | [D01-M12](#d01-m12) | Citation-Aware Report Writer | Completed |
| 18 | [D01-M25](#d01-m25) | [Evaluation Dataset and Metrics Calculator](../ai-d01-m25-evaluation-metrics/) | Completed |
| 19 | [D01-M13](#d01-m13) | [Deterministic Citation Validator](../ai-d01-m13-deterministic-citation-validator/) | Completed |
| 20 | [D01-M14](#d01-m14) | Semantic Citation Support Checker | Required pending |
| 21 | [D01-M15](#d01-m15) | Verification and Controlled Rewrite Gate | Required pending |
| 22 | [D01-M16](#d01-m16) | Research Checkpoint and Resume | Required pending |
| 23 | [D01-M17](#d01-m17) | Research Run Metrics and Cost Tracking | Required pending |
| 24 | [D01-M18](#d01-m18) | Research Baseline and Evaluation Harness | Required pending |
| 25 | [D01-M19](#d01-m19) | Streaming Research Dashboard | Required pending |
| 26 | [D01-M20](#d01-m20) | Deep Research Agent with Verified Citations | Required pending |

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

<a name="d01-m21"></a>
### D01-M21 — [Modular Python Project and Reproducible Test Environment](../ai-d01-m21-modular-python-project/) (Completed)

- **Status:** Completed — clean uv sync, installed CLI, seven pytest checks from a separate directory, and replay verified.
- **Learning objective:** Move from a single CLI file to a reproducible, importable Python project with focused automated tests.
- **Prerequisites and reuse:** [D01-M01](day-01-mini-projects.md#d01-m01) — Basic LLM Application.
- **Build brief:** Create a tiny local prompt-record formatter package with src layout, entry point, pyproject.toml, isolated Python 3.12 environment, pinned dependencies using uv and a pytest fixture. Teach import resolution, environment variables versus config files, .env.example without secrets, version checks, relative paths, and pytest execution from a clean directory. Reuse the completed LLM application's command-line and mocked-test concepts instead of rebuilding its LLM request; no live API. [Runnable source and instructions](../ai-d01-m21-modular-python-project/project/README.md) · [Simulator](https://sabareeshrao.github.io/Mini-Projects/ai-d01-m21-modular-python-project/#step=0).
- **Example input:** Two local prompt records including a blank record; .env.example with a fake model name; isolated fixture configuration.
- **Expected output:** Importable package and CLI; formatted valid record and controlled invalid-input result; clean pytest run.
- **Acceptance criteria:** Clean environment sync and package import work; at least one success and invalid-input pytest case; configuration missing/override tested; no keys in repo or tests.

<a name="d01-m22"></a>
### D01-M22 — [Python Typed Records and JSON Serialization](../ai-d01-m22-python-typed-records/) (Completed)

- **Status:** Completed — installed CLI, deterministic typed normalization, real JSON round trips, 17 pytest cases and replay verified.
- **Learning objective:** Understand the Python containers and type shapes used by Pydantic and graph state before introducing framework schemas.
- **Prerequisites and reuse:** [D01-M21](day-01-mini-projects.md#d01-m21) — Modular Python Project and Reproducible Test Environment.
- **Build brief:** Build a local JSON record inspector for a tiny source catalog. Teach list/dict/set/tuple, iteration, filtering, dictionary lookup, type hints, list/dict generics, optional values, a dataclass and TypedDict, serialization/deserialization, and explicit validation errors. Demonstrate why a type hint alone does not enforce runtime input, why stable IDs and distinct values matter, and how to preserve unknown fields or reject malformed data; keep Pydantic for the next project. Include safe local file I/O using context managers and pathlib, and exception handling when decoding/reading fixtures, since later document/data projects rely on these basics. [Runnable source and instructions](../ai-d01-m22-python-typed-records/project/README.md) · [Simulator](https://sabareeshrao.github.io/Mini-Projects/ai-d01-m22-python-typed-records/#step=0).
- **Example input:** Two JSON records {id:'E1',title:'Intro',tags:['AI','AI']} and a record missing required id.
- **Expected output:** Normalized typed records, distinct tags, serialized JSON, and a clear validation failure for the invalid item.
- **Acceptance criteria:** Load/dump round trip preserves IDs and null values; deterministic deduplication; invalid/missing fields and malformed JSON handled; no LLM.

<a name="d01-m26"></a>
### D01-M26 — [Model Messages, Prompt Templates and Response Controls](../ai-d01-m26-model-messages-and-prompts/) (Completed)

- **Status:** Completed — verified local fixture client, ordered role payloads, two templates, explicit model capabilities, budget checks and 20 pytest cases. No live model request was made.
- **Learning objective:** Understand message roles, reusable prompt templates, model/output settings and token/context budgets between a plain LLM request and structured/tool outputs.
- **Prerequisites and reuse:** [D01-M01](day-01-mini-projects.md#d01-m01) — Basic LLM Application; [D01-M21](day-01-mini-projects.md#d01-m21) — Modular Python Project and Reproducible Test Environment; [D01-M22](day-01-mini-projects.md#d01-m22) — Python Typed Records and JSON Serialization.
- **Build brief:** Extend the concepts of the completed Basic LLM Application in a new, separate fixture-first project; teach system/developer instructions versus user input and the boundary between instructions and untrusted content, multi-message conversations and history trimming, template variables (treat user text as data), requested output length and token/context budgets, provider-supported randomness/model settings and usage metadata. Use the existing request adapter or injected fake provider, compare two templates on identical fixture inputs, preserve actual/unknown usage and keep any live call explicitly optional. No model training, tools or structured schema yet; check supported settings against the provider's documentation at implementation time rather than assuming a universal API. [Runnable source and instructions](../ai-d01-m26-model-messages-and-prompts/project/README.md) · [Simulator](https://sabareeshrao.github.io/Mini-Projects/ai-d01-m26-model-messages-and-prompts/#step=0).
- **Example input:** Template 'Explain {topic} for a beginner'; topic='vectors'; two short prior messages, small output budget and scripted response with input/output usage; excessive history fixture.
- **Expected output:** Ordered role/message payload, rendered template preserving user data, chosen supported model/output settings, bounded history, response text with measured or unknown usage and explicit fixture label.
- **Acceptance criteria:** Check message order and template rendering, no user variable becomes a higher-priority instruction, enforce configured output/history budget, invalid/missing settings fail safely and fixture has no network calls; distinguish deterministic mock from actual model variability.

<a name="d01-m02"></a>
### D01-M02 — [Structured Output Generator](../ai-d01-m02-structured-output-generator/) (Completed)

- **Status:** Completed — installed and reused the actual D01-M26 package, strict Pydantic validation, role separation, fixture budgets, bounded retry, 22 pytest cases, CLI and replay verified. No live model call. [Runnable source and instructions](../ai-d01-m02-structured-output-generator/project/README.md) · [Simulator](https://sabareeshrao.github.io/Mini-Projects/ai-d01-m02-structured-output-generator/#step=0).
- **Learning objective:** Validate model output against a typed schema.
- **Prerequisites and reuse:** [D01-M01](day-01-mini-projects.md#d01-m01) — Basic LLM Application; [D01-M21](day-01-mini-projects.md#d01-m21) — Modular Python Project and Reproducible Test Environment; [D01-M22](day-01-mini-projects.md#d01-m22) — Python Typed Records and JSON Serialization; [D01-M26](day-01-mini-projects.md#d01-m26) — Model Messages, Prompt Templates and Response Controls.
- **Build brief:** Turn an unstructured text prompt into validated JSON using a Pydantic model and its schema. For example, extract a programming language and its creator; demonstrate a valid result, missing/incorrect fields, and controlled validation failure or retry. Teach typed outputs before introducing agents. Before invoking Pydantic, reuse D01-M22's typed records and contrast runtime validation with plain Python type hints. Use D01-M21's pinned, isolated package/test layout. Reuse the message/template and output budget adapter from D01-M26 while introducing typed structured output.
- **Example input:** Prompt 'Python was created by Guido van Rossum'; mock missing/wrong fields.
- **Expected output:** Validated LanguageFact JSON with language and creator fields, or validation error.
- **Acceptance criteria:** Reject malformed JSON and wrong field types; bounded retry or explicit failure; deterministic fixture test.

<a name="d01-m23"></a>
### D01-M23 — [HTTP and JSON API Client Fundamentals](../ai-d01-m23-http-json-api-client/) (Completed)

- **Status:** Completed — installed and reused the actual D01-M22 typed source catalog, HTTPX GET/POST contract, classified errors, sanitized measured trace, bounded safe-read retry, real localhost HTTP and timeout, 22 pytest checks, installed CLI and replay verified. CLI uses local fixtures only. [Runnable source and instructions](../ai-d01-m23-http-json-api-client/project/README.md) · [Simulator](https://sabareeshrao.github.io/Mini-Projects/ai-d01-m23-http-json-api-client/#step=0).
- **Learning objective:** Understand the request/response protocol that SDKs and later API tools encapsulate.
- **Prerequisites and reuse:** [D01-M21](day-01-mini-projects.md#d01-m21) — Modular Python Project and Reproducible Test Environment; [D01-M22](day-01-mini-projects.md#d01-m22) — Python Typed Records and JSON Serialization.
- **Build brief:** Implement a tiny local API-client demonstration using an in-process mock HTTP transport or localhost fixture service; teach URL, GET/POST, query parameters, JSON body, headers, HTTP status codes, timeout and explicit bounded retry for safe read operations. Validate returned data with simple typed records and handle malformed JSON/errors; show the boundary between SDK mock and real client behavior. No external network or real credentials.
- **Example input:** Local GET /items?q=rag returns 200 and two JSON records; fixture 429/503, timeout, malformed body; POST echo fixture.
- **Expected output:** Typed success records or classified errors, with actual method/status/elapsed time and bounded retry trace.
- **Acceptance criteria:** Method, query and body match fixture; valid response parsed; invalid 4xx not blindly retried; bounded transient failure retry, timeout, malformed body and no secret logging tested.

<a name="d01-m03"></a>
### D01-M03 — [Web Search Tool](../ai-d01-m03-web-search-tool/) (Completed)

- **Status:** Completed — actual D01-M23 HTTP client reused; offline fake, normalized typed hits, validated query and URL syntax, cap, empty and classified service failure, explicit optional Tavily client with mock request-contract verification, 24 pytest cases and replay verified. No live provider call performed. [Runnable source and instructions](../ai-d01-m03-web-search-tool/project/README.md) · [Simulator](https://sabareeshrao.github.io/Mini-Projects/ai-d01-m03-web-search-tool/#step=0).
- **Learning objective:** Expose a read-only search interface with provider independence.
- **Prerequisites and reuse:** [D01-M01](day-01-mini-projects.md#d01-m01) — Basic LLM Application; [D01-M23](day-01-mini-projects.md#d01-m23) — HTTP and JSON API Client Fundamentals.
- **Build brief:** Create a read-only search function accepting a query and returning normalized title, URL and snippet records. Provide a deterministic fake search provider and optional Tavily integration using environment configuration; limit results to five, handle empty results and service errors. Reuse the HTTP client's response/error contract; do not repeat transport basics or silently switch to live search.
- **Example input:** query='vector index'; fixture with two search hits; empty query/provider failure.
- **Expected output:** List of title/url/snippet results, at most five, or structured error.
- **Acceptance criteria:** Validate input and URL; fake provider requires no key; cap results; handle empty and service failure.

<a name="d01-m04"></a>
### D01-M04 — [Tool-Calling LLM Application](../ai-d01-m04-tool-calling-llm/) (Completed)

- **Status:** Completed — actual earlier prompt controls and web search reused; strict named tool and JSON argument validation, zero or one authorized invocation, matching call ID and result, direct answer and rejected subsequent call, empty/service failure handling, 33 pytest cases and replay verified. Offline model/search fixtures only; no SDK or live model request. [Runnable source and instructions](../ai-d01-m04-tool-calling-llm/project/README.md) · [Simulator](https://sabareeshrao.github.io/Mini-Projects/ai-d01-m04-tool-calling-llm/#step=0).
- **Learning objective:** Translate a model's typed tool request into a single authorized function call.
- **Prerequisites and reuse:** [D01-M02](day-01-mini-projects.md#d01-m02) — Structured Output Generator; [D01-M03](day-01-mini-projects.md#d01-m03) — Web Search Tool; [D01-M22](day-01-mini-projects.md#d01-m22) — Python Typed Records and JSON Serialization; [D01-M23](day-01-mini-projects.md#d01-m23) — HTTP and JSON API Client Fundamentals; [D01-M26](day-01-mini-projects.md#d01-m26) — Model Messages, Prompt Templates and Response Controls.
- **Build brief:** Expose the search function to a model through a tool name, description and JSON argument schema. Demonstrate the distinction between a plain model response and a tool request; validate the tool name/arguments, dispatch exactly one approved call, return its result to the model with the matching call ID, and display the answer.
- **Example input:** Scripted tool-call ID call-1 with web_search query; unknown tool call.
- **Expected output:** Matching tool-result message and final response, or rejected call.
- **Acceptance criteria:** One permitted invocation; preserve call ID; reject unknown tools/invalid args without execution.

<a name="d01-m05"></a>
### D01-M05 — [Framework-Free ReAct Agent](../ai-d01-m05-framework-free-react-agent/) (Completed)

- **Status:** Completed — actual earlier tool-call validation, request and dispatch reused; ordered observed action/result trace and growing matched message history, two-search final answer, exact six-step cap with smaller limits, duplicate ID and rejected calls, service and model failure, 25 pytest cases and replay verified. Scripted offline acceptance verified; live model/current-events workbook demonstration not performed. [Runnable source and instructions](../ai-d01-m05-framework-free-react-agent/project/README.md) · [Simulator](https://sabareeshrao.github.io/Mini-Projects/ai-d01-m05-framework-free-react-agent/#step=0).
- **Learning objective:** Implement the observe–act loop yourself before using a framework.
- **Prerequisites and reuse:** [D01-M04](day-01-mini-projects.md#d01-m04) — Tool-Calling LLM Application.
- **Build brief:** Extend the single tool call into a repeatable observe–act loop without LangChain or LangGraph. Maintain message history, append tool results, print each step and stop when a final answer arrives or a six-step budget is reached; test both outcomes with scripted model responses.
- **Example input:** Scripted model requests two searches then final; script that never finishes.
- **Expected output:** Ordered trace and answer or explicit step-budget stop.
- **Acceptance criteria:** Maintain message history/tool IDs; at most six steps; test final, repeated and error cases.

## Research evidence and orchestration

<a name="d01-m06"></a>
### D01-M06 — [Search Evidence Store and Stable Source Registry](../ai-d01-m06-search-evidence-store/) (Completed)

- **Status:** Completed — seven-hit fixture retains three accepted evidence records and numeric source IDs; duplicate canonical URLs, short snippets, malformed URLs and third same-host result rejected; repeat no new IDs; exact snippets and guarded claim-to-source mapping preserved. Actual earlier search integration, empty context, 21 pytest cases and replay verified. Offline fixtures; stable IDs within the in-memory registry and same ordered input, reference integrity not factual verification. [Runnable source and instructions](../ai-d01-m06-search-evidence-store/project/README.md) · [Simulator](https://sabareeshrao.github.io/Mini-Projects/ai-d01-m06-search-evidence-store/#step=0).
- **Learning objective:** Create a stable deduplicated evidence and citation registry.
- **Prerequisites and reuse:** [D01-M03](day-01-mini-projects.md#d01-m03) — Web Search Tool.
- **Build brief:** Normalize and clean raw search results: remove empty/very short snippets, duplicate URLs and more than two results per domain. Assign stable evidence IDs and deduplicated numeric source IDs in Python, storing titles, URLs and exact snippets plus claim-to-source mappings for later numbered context. Treat retrieved text as untrusted data; verify that duplicates and malformed results never create invalid citation IDs.
- **Example input:** Seven hits including repeated URL, very short snippet and three same-domain hits.
- **Expected output:** Filtered evidence records with stable IDs and source map.
- **Acceptance criteria:** At most two/domain; stable IDs on repeat; no empty snippets or dangling IDs.

<a name="d01-m07"></a>
### D01-M07 — [Grounded Claim Extraction](../ai-d01-m07-grounded-claim-extraction/) (Completed)

- **Status:** Completed — actual preceding strict model policy and EvidenceStore reused; two to four distinct complete verbatim claims, exact question/URL/full snippet validation, explicit structural insufficiency, unsupported or fabricated reference rejection, stable claim hashes and existing numeric source mappings with conflict preflight. 25 pytest cases and replay verified. Offline scripted model and invented passages; exact textual provenance, not truth or semantic entailment. [Runnable source and instructions](../ai-d01-m07-grounded-claim-extraction/project/README.md) · [Simulator](https://sabareeshrao.github.io/Mini-Projects/ai-d01-m07-grounded-claim-extraction/#step=0).
- **Learning objective:** Extract factual claims tied to exact supplied snippets.
- **Prerequisites and reuse:** [D01-M02](day-01-mini-projects.md#d01-m02) — Structured Output Generator; [D01-M06](day-01-mini-projects.md#d01-m06) — Search Evidence Store and Stable Source Registry.
- **Build brief:** Use structured output to extract two to four factual claims per sub-question from search evidence. Define a `Finding` with sub-question, claim, URL and supporting snippet; validate that URLs and snippets come from supplied evidence and reject fabricated references or unsupported empty outputs.
- **Example input:** Question 'What does RAG retrieve?' and two source passages.
- **Expected output:** 2–4 structured Finding records with question, claim, URL and snippet or explicit insufficiency.
- **Acceptance criteria:** Reject forged URL/snippet and unsupported empty results; test claim-to-source mapping.

<a name="d01-m08"></a>
### D01-M08 — [LangGraph State and Reducer Basics](../ai-d01-m08-langgraph-state-reducers/) (Completed)

- **Status:** Completed — original single-search agent inspected at pinned revision; three gaps documented and 15 questions across three domains frozen before graph implementation in [freeze commit](https://github.com/sabareeshrao/Mini-Projects/commit/4aeb2a60289cfc989748abc0ab5caf1f562cc12e). Actual LangGraph 1.0.5 StateGraph with seven typed workbook fields, prior Finding and SourceRecord models, two independent branch lists merged with operator.add, real concurrent ordinary-channel rejection and serial replacement, named streamed updates, join and termination. 12 pytest cases and replay verified; one upstream pending-deprecation warning. Offline fixtures only, original baseline execution and comparative metrics pending. [Runnable source and instructions](../ai-d01-m08-langgraph-state-reducers/project/README.md) · [Simulator](https://sabareeshrao.github.io/Mini-Projects/ai-d01-m08-langgraph-state-reducers/#step=0).
- **Learning objective:** Understand typed graph state and reducer semantics.
- **Prerequisites and reuse:** [D01-M05](day-01-mini-projects.md#d01-m05) — Framework-Free ReAct Agent; [D01-M07](day-01-mini-projects.md#d01-m07) — Grounded Claim Extraction; [D01-M22](day-01-mini-projects.md#d01-m22) — Python Typed Records and JSON Serialization; [D01-M21](day-01-mini-projects.md#d01-m21) — Modular Python Project and Reproducible Test Environment.
- **Build brief:** Build a tiny runnable StateGraph with named nodes, a start/end path and typed research state. Introduce the workbook fields for question, sub-questions, findings, sources, round, report and verdict; demonstrate why a list reducer such as `operator.add` merges independent updates without losing findings. Read the original single-search baseline and define the three known limitations before designing the graph; freeze the eventual 15-question evaluation set before modifying prompts. Reuse the TypedDict/typed record lesson and introduce graph state and reducers, not Python type syntax from scratch.
- **Example input:** Two graph branches return Finding lists; fixture question.
- **Expected output:** Named graph events with merged state containing both lists.
- **Acceptance criteria:** Show reducer prevents overwritten branch data; freeze baseline question set before tuning; graph terminates.

<a name="d01-m09"></a>
### D01-M09 — [Research Question Planner](../ai-d01-m09-research-question-planner/) (Completed)

- **Status:** Completed — actual prior strict Pydantic policy, role/budget helper and ResearchState reused; 3–5 distinct topical subtasks, unique normalized facets, pairwise lexical overlap under 0.65, exactly one explicit counter-evidence question, validated partial graph update preserving existing fields. Five practice samples verified; actual ChatOpenAI structured tool adapter tested with valid and invalid mock HTTP replies. 32 pytest cases and replay verified; one upstream pending-deprecation warning. Optional live model requires explicit selection and key; no real model request made. Lexical checks do not prove semantic non-overlap. Frozen benchmark unchanged. [Runnable source and instructions](../ai-d01-m09-research-question-planner/project/README.md) · [Simulator](https://sabareeshrao.github.io/Mini-Projects/ai-d01-m09-research-question-planner/#step=0).
- **Learning objective:** Convert a broad question into independently searchable subtasks.
- **Prerequisites and reuse:** [D01-M02](day-01-mini-projects.md#d01-m02) — Structured Output Generator; [D01-M08](day-01-mini-projects.md#d01-m08) — LangGraph State and Reducer Basics; [D01-M26](day-01-mini-projects.md#d01-m26) — Model Messages, Prompt Templates and Response Controls.
- **Build brief:** Convert one broad research question into a validated plan of three to five independently searchable, non-overlapping sub-questions, including one explicitly seeking counter-evidence. Use Pydantic and the selected fast model through structured output; validate the count and constraints on five sample questions.
- **Example input:** Question 'How do vector indexes trade speed and accuracy?'
- **Expected output:** 3–5 validated questions including one counter-evidence question.
- **Acceptance criteria:** Verify count, nonoverlap and explicit counter-evidence on five fixtures; invalid plan handled.

<a name="d01-m24"></a>
### D01-M24 — [Asynchronous I/O and Bounded Task Concurrency](../ai-d01-m24-bounded-async-concurrency/) (Completed)

- **Status:** Completed — real local asyncio execution and 25 pytest cases passed; simulated I/O only. [Runnable source and instructions](../ai-d01-m24-bounded-async-concurrency/project/README.md) · [Simulator](https://sabareeshrao.github.io/Mini-Projects/ai-d01-m24-bounded-async-concurrency/#step=0).
- **Learning objective:** Learn why independent asynchronous tasks can overlap while respecting limits and preserving identity.
- **Prerequisites and reuse:** [D01-M21](day-01-mini-projects.md#d01-m21) — Modular Python Project and Reproducible Test Environment; [D01-M22](day-01-mini-projects.md#d01-m22) — Python Typed Records and JSON Serialization; [D01-M23](day-01-mini-projects.md#d01-m23) — HTTP and JSON API Client Fundamentals.
- **Build brief:** Build a local batch lookup over simulated I/O (no real network). Teach async def, await, event loop, gather/task groups, semaphore-controlled concurrency, ordered versus completion-order results, per-task timeout, cancellation and isolated task errors. Return results keyed to input IDs rather than by arrival order; record peak active tasks and bounded retries. Use these tested helpers in later graph fan-out and batch projects.
- **Example input:** Five fixture lookups with different delays, one failure and one timeout; concurrency limit two.
- **Expected output:** Five ID-keyed success/error records, peak active tasks ≤2, bounded timeout and cancellation behavior.
- **Acceptance criteria:** Every input accounted for despite completion order; measured peak ≤2; failed/slow task does not erase successful results; no hanging task or real service.
- **Verified implementation:** Five ID-keyed results; 3 successes (including one recovered transient failure), 1 permanent error, 1 timeout. Actual independent peak measurements at limits 1, 2 and 3; event-controlled different completion order; cancellation and timeout cleanup, bounded attempts and stable source identity. All 25 tests passed. Deadline covers admitted work and backoff, not queue time; cooperative local tasks only.

<a name="d01-m10"></a>
### D01-M10 — [Parallel Researchers with LangGraph Send](../ai-d01-m10-parallel-researchers/) (Completed)

- **Status:** Completed — actual LangGraph Send, reducer, prior component integration and 24 pytest cases passed; local scripted search and model outputs only. [Runnable source and instructions](../ai-d01-m10-parallel-researchers/project/README.md) · [Simulator](https://sabareeshrao.github.io/Mini-Projects/ai-d01-m10-parallel-researchers/#step=0).
- **Learning objective:** Fan out bounded research and merge all grounded findings.
- **Prerequisites and reuse:** [D01-M06](day-01-mini-projects.md#d01-m06) — Search Evidence Store and Stable Source Registry; [D01-M07](day-01-mini-projects.md#d01-m07) — Grounded Claim Extraction; [D01-M08](day-01-mini-projects.md#d01-m08) — LangGraph State and Reducer Basics; [D01-M09](day-01-mini-projects.md#d01-m09) — Research Question Planner; [D01-M24](day-01-mini-projects.md#d01-m24) — Asynchronous I/O and Bounded Task Concurrency.
- **Build brief:** Fan out a plan into independent search/extraction branches using LangGraph `Send`, then merge findings through the reducer. Reuse the search cleaner and extractor; constrain concurrency, handle rate limits with bounded backoff, and prove every branch's findings survive without overwrite. Reuse the bounded async/task-correlation concepts from D01-M24; implement framework-specific Send/reducer and verify limits without assuming output order.
- **Example input:** Plan of three subquestions with scripted search and extraction; one branch error.
- **Expected output:** Per-branch evidence and merged findings, error status for failed branch.
- **Acceptance criteria:** Use Send and reducer; no overwritten findings; bounded retries and concurrency.
- **Verified implementation:** Three Send branches with one permanent error preserve four grounded fixture findings; five successful branches merge ten. Measured active capacity 1/2/3, bounded retry/backoff for scripted 429, rejection of forged references, timeout and insufficient evidence, all branches accounted for, earlier state preserved. Local evidence IDs remain branch scoped; merged source registry uses exact URL keys. No live service or empirical claims.

<a name="d01-m11"></a>
### D01-M11 — [Reflection and Bounded Research Loop](../ai-d01-m11-bounded-research-loop/) (Completed)

- **Status:** Completed — actual bounded LangGraph reflection, targeted Send, inherited reducers and 24 pytest cases passed; scripted offline providers only. [Runnable source and instructions](../ai-d01-m11-bounded-research-loop/project/README.md) · [Simulator](https://sabareeshrao.github.io/Mini-Projects/ai-d01-m11-bounded-research-loop/#step=0).
- **Learning objective:** Use structured gap detection to trigger a bounded second search.
- **Prerequisites and reuse:** [D01-M10](day-01-mini-projects.md#d01-m10) — Parallel Researchers with LangGraph Send.
- **Build brief:** Feed the question and findings into a reflector that returns structured gaps and a done flag. Route missing topics back into research, increment the round counter, stop after at most two additional research rounds (or sooner when done), and configure a graph recursion limit as a second safeguard. Demonstrate both an early finish and a forced stop.
- **Example input:** Findings with one unanswered subquestion; fixture that always reports gaps.
- **Expected output:** Additional research plan, round trace and terminal reason.
- **Acceptance criteria:** At most two extra rounds and recursion cap; demonstrate done and forced stop.
- **Verified implementation:** Early completion in initial round zero (six findings), exact missing-question recovery in round one (six total findings), persistent gap capped at round two (four retained findings), malformed reflection and actual GraphRecursionError safe stops. Strict response shape and topical lexical guard; actual prior researcher reused via pinned builder node adapter, with no prior source changes. Local fixture responses only; no live semantic sufficiency guarantee.

## Verified report generation

<a name="d01-m12"></a>
### D01-M12 — [Citation-Aware Report Writer](../ai-d01-m12-citation-aware-report-writer/) (Completed)

- **Status:** Completed — actual D01-M11 integration, strict cited draft, deterministic Markdown and 34 pytest cases passed. Offline fixtures verified; optional explicitly selected live writer SDK configuration verified with fake constructor only. [Runnable source and instructions](../ai-d01-m12-citation-aware-report-writer/project/README.md) · [Simulator](https://sabareeshrao.github.io/Mini-Projects/ai-d01-m12-citation-aware-report-writer/#step=0).
- **Learning objective:** Write a balanced cited report from verified evidence.
- **Prerequisites and reuse:** [D01-M07](day-01-mini-projects.md#d01-m07) — Grounded Claim Extraction; [D01-M11](day-01-mini-projects.md#d01-m11) — Reflection and Bounded Research Loop.
- **Build brief:** Accept a question, findings and numbered registry; generate a Markdown research brief using the selected stronger model. Require numbered references after factual sentences, a sources list and a “What we don't know” section; demonstrate an evidence-grounded report and explicitly handle insufficient evidence.
- **Example input:** Question, findings and source IDs 1–3.
- **Expected output:** Markdown brief with inline citations, sources and unknowns section.
- **Acceptance criteria:** All factual references use registered IDs; explicit gaps; no sources invented.
- **Verified implementation:** Number exact registered URLs deterministically for a finalized snapshot, organize verbatim findings by original topic (including distributional risks), enforce exact per-sentence IDs and complete distinct evidence coverage, render only cited registry entries and actual unknowns. Six findings in initial/recovered cases, four in persistent partial case, no model invocation for empty evidence, forged reference rejected before rendering. Extractive organization only; no live writer call or independent truth/semantic support validation.

<a name="d01-m25"></a>
### D01-M25 — [Evaluation Dataset and Metrics Calculator](../ai-d01-m25-evaluation-metrics/) (Completed)

- **Status:** Completed — versioned SHA-256-frozen gold dataset, disjoint dev/holdout IDs, strict prediction matching, hand-checked confusion rates, coverage, Hit Rate@k, nearest-rank latency and 20 actual pytest cases; 86-step replay verified. Timings are scripted fixture inputs, not runtime measurements. [Runnable source](../ai-d01-m25-evaluation-metrics/project/README.md) · [Simulator](https://sabareeshrao.github.io/Mini-Projects/ai-d01-m25-evaluation-metrics/#step=0).
- **Learning objective:** Separate gold labels, predictions and observed measurements; implement foundational metrics in deterministic code.
- **Prerequisites and reuse:** [D01-M21](day-01-mini-projects.md#d01-m21) — Modular Python Project and Reproducible Test Environment; [D01-M22](day-01-mini-projects.md#d01-m22) — Python Typed Records and JSON Serialization.
- **Build brief:** Build a tiny generic offline evaluation utility with JSONL labeled cases, stable sample IDs, development/holdout partition and prediction matching. Compute accuracy, precision, recall, F1, coverage, hit rate@k, false-positive count and p50/p95 using explicit formulas and documented denominator/empty-class behavior. Include separate ranking agreement and judge/calibration extensions in their later domain projects rather than adding every metric here. Freeze labels and dataset version before tuning and reject missing/duplicate prediction IDs.
- **Example input:** Four binary labels [1,1,0,0], predictions [1,0,1,0]; ranking fixture with gold item inside/outside top-k and recorded latency values.
- **Expected output:** TP=1, FP=1, FN=1, TN=1, accuracy/precision/recall/F1=.5; hit rate and latency report with sample counts.
- **Acceptance criteria:** Hand-check metric arithmetic and denominator/empty cases; reject duplicate/missing IDs; dev/test split disjoint; no fabricated measurements or tuning on held-out results.

<a name="d01-m13"></a>
### D01-M13 — [Deterministic Citation Validator](../ai-d01-m13-deterministic-citation-validator/) (Completed)

- **Status:** Completed — actual M06 evidence registry, M12 writer and M25 ratio helper reused. Requested draft: 3 candidate claims, 2 numeric-cited, 1 registered-cited, 1 unknown ID, 1 uncited assertion, 50% broken-reference rate. Actual six-finding writer passes; altered citation and inconsistent source list rejected; insufficient report has undefined rates. 24 pytest cases passed with one upstream warning and 90-step replay verified. Mechanical restricted grammar, not semantic support or full Markdown. [Runnable source](../ai-d01-m13-deterministic-citation-validator/project/README.md) · [Simulator](https://sabareeshrao.github.io/Mini-Projects/ai-d01-m13-deterministic-citation-validator/#step=0).
- **Learning objective:** Check citation IDs and coverage in deterministic code.
- **Prerequisites and reuse:** [D01-M06](day-01-mini-projects.md#d01-m06) — Search Evidence Store and Stable Source Registry; [D01-M12](day-01-mini-projects.md#d01-m12) — Citation-Aware Report Writer; [D01-M25](day-01-mini-projects.md#d01-m25) — Evaluation Dataset and Metrics Calculator.
- **Build brief:** Parse citation markers using regex, verify every referenced ID exists in the registry, flag uncited factual paragraphs or sentences through a documented coverage rule, and produce an error list plus citation coverage and broken-citation rate. Test unknown IDs, malformed references and missing citations. Reuse the evaluation-metrics utility for coverage counts and broken-reference denominators; the new objective is parsing and validating citation references.
- **Example input:** Draft 'Claim [1]. Unsupported sentence. Another [99].' and registry {1}.
- **Expected output:** Coverage/broken-reference counts and error records.
- **Acceptance criteria:** Unknown 99 and uncited assertion flagged; malformed marker and valid report tests.

<a name="d01-m14"></a>
### D01-M14 — Semantic Citation Support Checker

- **Status:** Required pending.
- **Learning objective:** Judge whether an exact source snippet supports a cited claim.
- **Prerequisites and reuse:** [D01-M07](day-01-mini-projects.md#d01-m07) — Grounded Claim Extraction; [D01-M13](day-01-mini-projects.md#d01-m13) — Deterministic Citation Validator; [D01-M25](day-01-mini-projects.md#d01-m25) — Evaluation Dataset and Metrics Calculator.
- **Build brief:** Given a cited sentence and the exact associated snippet, request a structured supported/unsupported verdict with a short reason. Sample up to five cited claims per report, calculate support rate, and calibrate the judge against twenty manually labeled claim–snippet pairs; report agreement honestly without making a judge equivalent to proof. Reuse the metric utility and frozen dataset protocol when reporting semantic support agreement.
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
- **Prerequisites and reuse:** [D01-M10](day-01-mini-projects.md#d01-m10) — Parallel Researchers with LangGraph Send; [D01-M15](day-01-mini-projects.md#d01-m15) — Verification and Controlled Rewrite Gate; [D01-M25](day-01-mini-projects.md#d01-m25) — Evaluation Dataset and Metrics Calculator.
- **Build brief:** Record per-stage and end-to-end latency, model token usage, estimated cost, search counts, rounds and error events. Support optional LangSmith tracing with real credentials only; use fixture usage for offline tests and label estimates, missing usage and real measurements distinctly. Use the shared percentile and denominator utilities, then specialize in actual token usage and run accounting.
- **Example input:** Scripted runs with usage 120 input/30 output tokens; missing usage.
- **Expected output:** Run metrics with timing, tokens/cost, searches, rounds, errors.
- **Acceptance criteria:** Compute known fixture arithmetic; label absent usage and estimates; redact secrets; optional tracing.

<a name="d01-m18"></a>
### D01-M18 — Research Baseline and Evaluation Harness

- **Status:** Required pending.
- **Learning objective:** Compare research architectures on a frozen dataset.
- **Prerequisites and reuse:** [D01-M15](day-01-mini-projects.md#d01-m15) — Verification and Controlled Rewrite Gate; [D01-M17](day-01-mini-projects.md#d01-m17) — Research Run Metrics and Cost Tracking; [D01-M25](day-01-mini-projects.md#d01-m25) — Evaluation Dataset and Metrics Calculator.
- **Build brief:** Build an isolated adapter for the workbook's single-search baseline and save three example answers/timings. Create a 15-question dataset across three domains and compare that baseline with the verified workflow: citation coverage, broken references, sampled semantic support, sources per report, latency and real/estimated token cost; include blinded 1–5 human ratings and judge calibration. Label fixture comparisons and unavailable live measurements honestly. Reuse the frozen development/holdout dataset and metric helpers, keeping any prompt or threshold tuning outside held-out quality measurement.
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

**Next implementation:** [D01-M25 — Evaluation Dataset and Metrics Calculator](#d01-m25), then the exact dependency order above, only when requested.
