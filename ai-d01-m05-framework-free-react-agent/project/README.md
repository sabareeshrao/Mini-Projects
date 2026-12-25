# D01-M05 — Framework-Free ReAct Agent

Day 01 learning-order project 9. Extend D01-M04's single authorized search into a repeatable **observe → act → observe** loop, without LangChain or LangGraph. A step means one attempted model request and, if authorized, at most one search invocation. One final answer ends the loop; at most six steps are possible, including the final step. No seventh request is sent. If the sixth reply requests a valid function, its result is recorded and the run stops explicitly without inventing an answer.

## Run locally

Python 3.12, uv 0.13.15. Keep the sibling prerequisite project directories in the repository checkout.

```bash
cd ai-d01-m05-framework-free-react-agent/project
uv sync --locked --python 3.12
uv run --locked react-agent --case two-searches
uv run --locked react-agent --case never
uv run --locked react-agent --case never --max-steps 2
uv run --locked react-agent --case plain
uv run --locked react-agent --case duplicate-id
uv run --locked react-agent --case service-error
uv run --locked react-agent --case unknown
uv run --locked pytest -q
```

The command prints one JSON record per completed model step as it happens, followed by a JSON summary. Exit 0 means answered; exit 1 means rejected or budget exhausted (argument parser misuse exits 2). The Python entry point `run_agent(client, provider, prompt, max_steps=6, on_step=None)` also returns full ordered trace and message history. The optional callback receives a copy of each event. The loop copies history into each model request, appends one validated function call and its corresponding output, and appends a final assistant message only when actual text is returned. Duplicate call IDs within a run, malformed or mixed/multiple replies, unknown tools and invalid arguments stop before another tool is dispatched. Repeating a query under a new valid ID is allowed but bounded by the turn cap.

## Reuse and fixture behavior

- D01-M04: import the real `build_request`, `classify`, `validate_call`, `dispatch`, response record and text fixture helper. Do not modify the original single-call application; this project adds the loop separately.
- D01-M03: import the actual prior provider and search implementation through the prior dispatcher. The existing search fixture recognizes `vector index`; its records are invented .example addresses, not real evidence.
- `two-searches`: first requests `nearest neighbors` (empty in the known fixture), then observes that result and requests `vector index` (two hits), then derives a final labeled answer from the actual second output.
- `never`: repeats the search with a new identifier on every turn; exactly six requests and six searches occur by default, then an explicit budget stop. Smaller integer caps from one to six are accepted.
- Search service failure returns the correlated classified error to the model, whose fixture explicitly reports no evidence; no silent fallback. Rejected model proposals and model fixture errors end the loop with a classified error.
- No private chain-of-thought is logged or generated; the trace displays externally observable actions, results and final answers. Initial text controls and validation come from D01-M04. This is not complete model context/token/cost accounting.
- The documented prompt is the only supported fixture prompt. The model is a deterministic script, not an LLM. The original workbook also describes a live current-events demo; this lesson's specified scripted acceptance is verified offline, and live current-events/model quality is not tested. No external requests, real model or credentials are required.
- The static GitHub Pages simulator replays authored source and captured CLI output. It does not run Python in the browser. The final checklist is self-assessment.
