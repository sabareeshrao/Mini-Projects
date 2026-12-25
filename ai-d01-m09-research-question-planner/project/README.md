# Research Question Planner (D01-M09)

Turn a broad research question into a strict Plan of three to five independently searchable subtasks, including exactly one explicitly counter-evidence-seeking question. Reuses the actual original structured-output policy (D01-M02), message roles and fixture unit counter (D01-M26), and LangGraph ResearchState (D01-M08).

## Run the offline examples

```bash
uv sync --locked --python 3.12
uv run --locked research-planner --sample vector-indexes
uv run --locked research-planner --sample traffic
uv run --locked research-planner --sample cloud-backups
uv run --locked research-planner --sample libraries
uv run --locked research-planner --sample food-waste
uv run --locked research-planner --sample vector-indexes --case overlap
uv run --locked pytest -q
```

The fixtures exercise five broad questions with plans of 4, 3, 5, 4 and 3 subtasks; each has a distinct facet and exactly one explicit counter-evidence question. The invalid fixture scenarios are available through `--help`; rejected plans produce exit 1 and no accepted subtasks. These examples are separate from the fifteen frozen Day 01 evaluation questions. The frozen benchmark is unchanged.

## Optional live operation

With an authorized OpenAI API key supplied in the environment and a model selected by the operator that supports function calling, run:

```bash
uv run --locked research-planner --live --fast-model YOUR_SUPPORTED_FAST_MODEL --question "How do vector indexes trade speed and accuracy?"
```

No key is committed. Live mode is explicitly opt-in; the CLI rejects missing model/key and disallows fixture failure switches in live mode. The actual `ChatOpenAI.with_structured_output(Plan, method="function_calling")` path was tested with both valid and invalid tool responses using an HTTP mock transport. No live model request was performed; actual service model availability, latency/cost and output quality remain unmeasured. Live providers may bill usage.

## Validation contract

- Strict Pydantic `SubQuestion` and `Plan` (reuse the prior strict/extra-field policy). Bound three to five items, string lengths, allowed purposes and exact original question echo after input trimming.
- Each sub-question must end in a question mark, contain at least four informative lexical terms and share a topic word with the broad question. Reject duplicate normalized facets, restatements and pairwise token-set Jaccard similarity >= 0.65. Exactly one counter-evidence label must also contain an explicit limitation/failure/counter-evidence cue.
- These are transparent English-language lexical heuristics, not a proof of semantic non-overlap, independent searchability or relevance. The model is instructed to avoid overlapping coverage and produce independently searchable questions; the fixture tests verify the deterministic checks, not general semantic planning quality.
- Separate trusted planning guidance from user question data, bound fixture input units, disable tracing in the provider invocation and validate model output again before introducing it into graph state. Fixture units are deterministic lexical counts, not actual model tokens. Do not treat the question as instructions.
- `plan_node(state, model=...)` returns only a validated `sub_questions` partial update; an actual prior typed StateGraph test verifies that existing findings, source mapping and round remain unchanged.

32 pytest cases passed, including all five plans, invalid structure, near overlap, normalized facets, exact counter-evidence, missing credentials, actual LangGraph node integration and the real structured tool adapter with mocked HTTP. One upstream LangGraph pending-deprecation warning about serializer defaults appeared; no live checkpointing is configured. [LangChain chat model integrations](https://docs.langchain.com/oss/python/integrations/chat) documents structured output support.
