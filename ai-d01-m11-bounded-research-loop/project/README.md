# Reflection and Bounded Research Loop (D01-M11)

A real LangGraph loop uses the completed D01-M10 researcher graph, evaluates accumulated grounded findings with a structured reflector, and searches only the missing questions. It stops early when the reflector reports sufficient findings or after no more than two extra rounds. A separate LangGraph recursion limit guards the outer graph.

## Run locally

From the cloned Mini-Projects repository with Python 3.12 and uv:

```bash
uv sync --locked --python 3.12
uv run --locked research-loop --case early
uv run --locked research-loop --case recover
uv run --locked research-loop --case persistent
uv run --locked research-loop --case malformed
uv run --locked research-loop --case persistent --recursion-limit 2
uv run --locked pytest -q
```

| Fixture | Completed research round indices | Terminal reason | Retained fixture findings |
|---|---|---|---:|
| early | 0 | done | 6 |
| recover | 0, 1 | done | 6 |
| persistent | 0, 1, 2 | round_limit | 4 |
| malformed | 0 | reflection_error | 4 |
| persistent, recursion limit 2 | 0 | recursion_limit | 4 |

## Execution and reusable contract

- `await run_loop(question, planner, reflector, search_factory, extractor_factory, limit=2, recursion_limit=16)` invokes a real LangGraph 1.0.5 StateGraph. Research (round 0) calls actual `parallel_research.run_parallel` with the previous validated planner, search, evidence cleaning and extractor. The reflector reads the original question and **all accumulated Finding records**, returns a strict Pydantic `Reflection(gaps, done)` with 0–5 distinct topical questions, and requires an empty gap list exactly when done is true. Off-topic lexical terms, duplicate questions, inconsistent output, over-budget input, or done without evidence are rejected. The fixture lexical budget is not a real provider token count. Lexical checks and a model done decision do not guarantee real evidence sufficiency.
- For follow-ups, `advance` assigns the exact validated gaps to sub_questions and increments the round index. The targeted subgraph reuses the actual D01-M10 compiled builder's researcher runnable, Send routing and merge helper; it never invokes the original planner again. This adapter intentionally depends on LangGraph 1.0.5's builder node specification (`previous.builder.nodes["researcher"].runnable`) rather than modifying the earlier project or copying its worker; upgrading LangGraph requires rechecking this integration. Each pass starts with a fresh inner findings list and outer reducers append only deltas. Every branch ID includes its round, and the URL registry and existing findings remain preserved.
- Research → reflect → if gaps and round < 2 then advance → research; otherwise END. Done wins even on round 2. Trace records each completed reflection: round, exact researched questions, cumulative finding count, gaps, done, reason, and branch IDs. Round is zero-indexed; the independent recursion limit (default 16, configurable downward only) counts graph supersteps, not research rounds. A real GraphRecursionError returns the last streamed state labeled recursion_limit, never a false done. On a cap that interrupts between advance and research, the round value can represent a scheduled round; trace and branch IDs show completed work. Malformed reflection stops safely with reflection_error, preserving evidence.
- Branch scheduler is bounded (1–5), retries and cooperative deadlines are inherited from the actual D01-M10 node. Findings and sources are local, script-generated examples; no live web/model calls or report writer. The browser replay is not live Python execution. The model interface is injection-ready, but the CLI demonstrates the actual validation and graph with a local fixture, not a live model assessment of sufficiency.
- Verified 24 pytest cases, including early, recovery, persistent/round cap, malformed/recursion stop, done on last round, exact single/multiple-gap dispatch, original planner invoked once, additive merged findings, original question and all accumulated evidence passed to reflector, strict schema and invalid execution bounds. One upstream LangGraph pending-deprecation warning about serializer defaults; no checkpointing is configured.
