# D01-M03 — Web Search Tool

Build a read-only search interface that returns an ordered list of typed title, URL and snippet records. This is Day 01 learning-order project 7; it uses the actual D01-M23 HTTP client package and the model/request-boundary concepts from D01-M01. No LLM or live search is required.

## Run from the repository checkout

Requirements: Python 3.12, uv 0.13.15. Keep the sibling D01-M23 and D01-M22 projects beside this project; uv installs their actual local packages.

```bash
cd ai-d01-m03-web-search-tool/project
uv sync --locked --python 3.12
uv run --locked web-search --query "vector index"
uv run --locked web-search --case empty
uv run --locked web-search --case many --limit 5
uv run --locked web-search --case failure
uv run --locked pytest -q
```

Search validates a nonblank query of at most 400 characters and an integer result limit of 1–5. The injected provider fetches JSON using the existing `request_json` contract; the normalizer validates the selected results and maps provider `content` to `snippet`. URLs must be absolute HTTP(S) URLs with hosts and no credentials, invalid ports, whitespace or backslashes. Syntax validation does not establish trust, accessibility, factual accuracy or SSRF safety; results are never fetched or executed here.

The default fake provider uses HTTPX MockTransport, known sample query `vector index` and invented .example addresses. Other queries return an empty list. Cases demonstrate empty, excess, unavailable, invalid URL and invalid result shape. Empty results are successful, service failures are classified and preserve the existing attempt trace. POST is used because the provider search endpoint expects JSON, even though search is read-only with respect to the indexed data; there is no automatic retry, provider fallback or live search activation. The output identifies the provider, and timing values vary.

## Optional live provider

With an authorized Tavily account and `TAVILY_API_KEY` securely supplied in the environment, choose live search explicitly:

```bash
uv run --locked web-search --provider tavily --query "vector index" --limit 2
```

This contacts the [Tavily Search API](https://docs.tavily.com/documentation/api-reference/endpoint/search) and may consume account credits. Do not put your key in source, command history or screenshots. The request contract is verified with a test transport and test key; no live call has been performed. Missing credentials or provider errors do not switch to fake or another provider. A 10-second HTTPX network-operation timeout is configured. Snippets are untrusted external text, not model instructions or verified evidence.

## Learning simulator

The GitHub Pages workbench replays the authored source, captured CLI fixtures and test results, not a live Python interpreter. All source and tests are runnable locally. The confidence checklist is a self-assessment.
