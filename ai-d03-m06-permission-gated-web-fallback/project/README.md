# D03-M06 — Permission-Gated Web Search Fallback

**Status:** Implemented and verified with actual prior routing, local retrieval/correction and search packages, independently recorded provider creation and mock HTTP wire requests. Actual trained models, live Tavily and original Day 02 corpus comparison remain pending. [GradStudio replay](https://sabareeshrao.github.io/Mini-Projects/ai-d03-m06-permission-gated-web-fallback/#step=0).

## Contract

`resolve_evidence(question, chunks, adapter, correct, open_search, *, allow_web=False) -> FallbackState` invokes actual D03-M03 routing. `correct` is a lazy callable using actual D03-M05 bounded corrective retrieval; `open_search` is a trusted lazy context-manager factory for the D01-M03 SearchProvider. The CLI installs both actual earlier packages and builds their real implementations. Route recommendation is not authorization. The direct route returns the original validated DirectTask; sufficient local evidence returns selected original file, page, score and text, with separate local source tags. Direct and sufficient local routes never open a search provider. Both explicit web recommendations and weak local correction converge on the same guarded search boundary. Check exact Booleans, default false, before query sanitization, provider construction, key reads or HTTP calls. Caller-provided code/factories must be trusted; this is not a Python sandbox.

Allowed search uses the exact original question after deterministic sanitization, not the corrective rewrite, local documents, or model-generated terms. Only one D01 search call (one POST maximum, five normalized candidates maximum). Keep exact provider-returned URLs, snippet and title; collapse exact duplicate URLs and assign W1… identifiers to web evidence. No URL fetching, answer generation, automatic retry or grounding claim. Empty/invalid/error results refuse explicitly. If a weak local result retains a passage, refusal retains that passage separately but does not treat it as sufficient. A stale/mismatched original question or corpus hash refuses before search.

### Privacy boundary

`ALLOW_WEB` is unset/false by default; accepted strings are true or false (case-insensitive, whitespace-trimmed). Other values fail. Selecting Tavily is independent of this permission, and selecting a live external chat model separately requires `--allow-api` (the chat model may receive original question and local corpus data). Default provider is the actual Day 01 fake transport. No key read until the guarded provider factory opens.

The limited ASCII sanitizer NFKC-normalizes, rejects non-ASCII/control characters and explicit sensitive markers (credential, medical, identity, financial and confidential-record terms), removes pasted URLs, formatted emails, North American phone numbers, IPv4-shaped strings and long numeric sequences, rejects ambiguous residual syntax/long token-like values, and requires usable public terms of at most 400 characters. Logs only sanitized query and redaction category names, not removed values. This deliberately overblocks some harmless queries and removes some meaningful numbers. It cannot detect all PII, secrets, names, contextual sensitive content or adversarial encodings. Before a real search, the caller must review/authorize the public query and destination, and never include sensitive data. Do not use this teaching filter as comprehensive DLP. The external provider may log transmitted terms and return untrusted snippets. Valid URL syntax does not establish trust, accuracy or relevance; no URL is dereferenced. All .example fixture URLs are fictional, not verified public sources.

## Install and run

Python 3.12 and uv 0.13.15; run from the cloned repository:
```bash
cd ai-d03-m06-permission-gated-web-fallback/project
uv sync --locked --python 3.12
CORPUS=../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json
CASES=../../ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl
env -u ALLOW_WEB -u TAVILY_API_KEY -u MODEL_BACKEND -u OPENAI_API_KEY uv run --locked web-fallback --corpus "$CORPUS" --route-labels fixtures/routes.jsonl --correction-cases "$CASES" --provider tavily 'vector index'
ALLOW_WEB=false uv run --locked web-fallback --corpus "$CORPUS" --route-labels fixtures/routes.jsonl --correction-cases "$CASES" --provider tavily 'Which backup protects data from power outages?'
ALLOW_WEB=true uv run --locked web-fallback --corpus "$CORPUS" --route-labels fixtures/routes.jsonl --correction-cases "$CASES" 'vector index'
ALLOW_WEB=true uv run --locked web-fallback --corpus "$CORPUS" --route-labels fixtures/routes.jsonl --correction-cases "$CASES" 'vector index alice@example.com +1 (512) 555-0100'
uv run --locked pytest -q
```

| Scenario | Permission | Actual search calls / HTTP attempts | Result |
|---|---|---|---|
| Web recommendation with Tavily selected, no key | unset | 0 / 0 | refused |
| Persistent weak correction (old backup question) | false | 0 / 0 | refused |
| Public vector index query (fake provider) | true | 1 / 1 | 2 tagged fixture candidates |
| Fictional email/phone pattern | true | 1 / 1 | only vector index reaches search |
| Credential-marked query | true | 0 / 0 | refused, unsafe_search_query |
| Corrected local evidence | true | 0 / 0 | E8, E2 local |
| Direct transformation | true | 0 / 0 | direct task |
| Weak local, empty fake-provider response | true | 1 / 1 | refused, no_web_evidence |
| Malformed ALLOW_WEB | yes | no pipeline client creation | exit 1 |

Actual D01 fake transport supports only vector index, so the weak backup query returns an empty fake response. The integrated test harness supplies an additional mocked Tavily response for that query and verifies the same real allowed gate, wire request and web tags. The 37 tests independently count provider openings and actual HTTP dispatch, verify exact sanitized wire payload and actual URLs, test malformed and failed provider responses and no extra search for sufficient local/direct routes. No real external network search was performed.

## Optional genuine providers

For explicit authorized public research after reviewing the public search terms, configure your Tavily key securely in the local environment, then run the above fake-provider command with `ALLOW_WEB=true --provider tavily` (place ALLOW_WEB before the command, and provider option after the command). Do not put real credentials in code, command history or Git. For genuine local route and correction inference, use `--live` instead of both fixture label flags, after setting up the actual earlier Ollama models. Use `--fixture-embeddings` with live mode to hold the synthetic retrieval representation fixed. External hosted chat requires separate authorization and `--allow-api`; web permission does not authorize external chat. Neither real inference nor live search was executed during verification.

Next: D03-M07 will draft and grade evidence-grounded answers and separately validate direct tasks.
