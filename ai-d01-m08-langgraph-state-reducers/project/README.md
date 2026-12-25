# LangGraph State and Reducer Basics (D01-M08)

Run a real LangGraph 1.0.5 StateGraph with named nodes, explicit START/END edges and the seven workbook state fields. Learn why concurrent branch updates need an explicit reducer and why ordinary sequential updates replace earlier values.

## Baseline and pre-implementation benchmark

[NOTES.md](NOTES.md) records the original upstream single-search baseline at a fixed revision, with the three specific gaps. [Frozen 15-question dataset](evaluation/questions.json) (five questions each in technology, energy/environment, and education/work) and [SHA-256](evaluation/questions.sha256) were saved before graph implementation in [freeze commit 4aeb2a6](https://github.com/sabareeshrao/Mini-Projects/commit/4aeb2a60289cfc989748abc0ab5caf1f562cc12e). Preserve this exact dataset for the later baseline-versus-enhanced evaluation. The baseline was read, not executed; no comparative metrics are claimed.

## Run

```bash
uv sync --locked --python 3.12
uv run --locked research-graph --mode reducer
uv run --locked research-graph --mode parallel-plain
uv run --locked research-graph --mode serial-plain
uv run --locked pytest -q
```

| Real graph execution | Findings | Outcome |
|---|---:|---|
| Parallel with `Annotated[list[Finding], operator.add]` | 2 | Both branches retained; join executes and END reached |
| Parallel with ordinary list | Not committed | Actual `InvalidUpdateError`; CLI exit 1 |
| Serial with ordinary list | 1 | Last update replaces the first; END reached with incomplete verdict |

The branch updates are captured through LangGraph's actual stream, and the final state is taken from the values stream. Parallel branch event delivery order may vary; compare membership, not arrival order. The reducer appends lists; it does not deduplicate them, enforce factual accuracy, or provide a stable cross-branch order.

```mermaid
flowchart TD
    START --> prepare
    prepare --> research_documents
    prepare --> research_context
    research_documents --> summarize
    research_context --> summarize
    summarize --> END
```

- `ResearchState` uses a TypedDict with question, sub_questions, findings, sources, round, report and verdict. The findings type reuses the actual prior D01-M07 Pydantic `Finding`; the join reuses D01-M22 `SourceRecord`.
- Each fixture node returns a partial update, and the join writes the sources/round/report/verdict fields once both branches finish. Explicit per-node input schemas keep the two reducer variants separate; the graph uses a recursion cap of eight.
- This uses fixed, invented passages from D01-M07, not live Tavily or a model; it does not perform the prior extraction again. Dynamic Send, real planning, deeper research and final citation checking belong to later lessons.
- All 12 pytest cases passed. The pinned LangGraph dependency emits one upstream pending-deprecation warning about a future serializer default; no checkpointer is used here. The warning is not a test failure.
- [LangGraph Graph API documentation](https://docs.langchain.com/oss/python/langgraph/use-graph-api) is the reference for typed state, reducers and graph construction. The Pages simulator is a replay of actual source and captured local execution, not a browser-hosted graph runtime.
