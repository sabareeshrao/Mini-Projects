# D01-M04 — Tool-Calling LLM Application

Day 01 learning-order project 8. Build a single authorized function-call exchange: a model-style response may be plain text, or request the named read-only web search tool with JSON arguments. The application (not the model) validates the request and call ID, invokes the earlier search tool once, supplies a matching function-call output, then asks for one final text response with tools disabled. No agent loop yet.

## Run

Python 3.12 and uv 0.13.15. Retain the sibling project folders in the repository checkout.

```bash
cd ai-d01-m04-tool-calling-llm/project
uv sync --locked --python 3.12
uv run --locked tool-call --case search
uv run --locked tool-call --case plain
uv run --locked tool-call --case empty
uv run --locked tool-call --case failure
uv run --locked tool-call --case unknown
uv run --locked tool-call --case invalid
uv run --locked tool-call --case multiple
uv run --locked tool-call --case second
uv run --locked pytest -q
```

The deterministic fixture only supports the documented prompt "Find information about vector indexes." It emits a Responses-style `function_call` item with `call_id=call-1`, or a plain message. The only accepted function is `web_search`; its strict Pydantic argument model generates a JSON schema containing a required nonblank query and forbids extra keys. Malformed JSON, duplicate keys, oversize values, invalid IDs, unknown names, multiple/mixed calls and later calls are rejected. The application validates before calling the search interface, does not execute model-provided code, and never looks up arbitrary functions by name. The `function_call_output` item's `call_id` exactly matches the approved request; the original valid arguments are preserved, and the normalized query is used for search. The tool may return an empty list or a classified service error; both are explicit in the matched output and the fixture's final answer. After the first dispatch the budget is exhausted, and a second tool request is refused even if the fixture violates the disabled-tool choice.

## Reuse and scope

- D01-M02: apply its strict Pydantic JSON validation pattern to tool arguments (not the unrelated language-fact schema).
- D01-M26: import the actual `Settings`, message type, initial text fixture budget and `request_payload` implementation.
- D01-M03: import and invoke its actual provider-independent search, typed search records and local HTTPX fixture; D01-M23 and D01-M22 remain transitive local dependencies. The tool result uses the previous classified error contract.
- Initial prompt size and fixture-message budget are checked; the previous request builder also supplies the fixture profile, output limit and store:false setting. This is not a full context/token accounting implementation for the expanded tool conversation.
- The tool definition and call/result items follow the [OpenAI Responses API function-calling guide](https://developers.openai.com/api/docs/guides/function-calling). This is an offline teaching adapter, not an SDK integration or live model: no LLM, external search, key or paid request was used. It recognizes only the documented fixture exchange and supports no arbitrary model output format. Search results use invented .example domains and fixture text, not factual evidence. Treat result content as untrusted data. No external URL is executed or opened.
- GitHub Pages replays source, captured CLI outputs and verification; it is not a running Python terminal. The final confidence checklist is learner self-assessment.
