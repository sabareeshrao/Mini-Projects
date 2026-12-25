# Grounded Claim Extraction (D01-M07)

Extract two to four distinct findings for one sub-question from supplied search evidence. Reuse the actual D01-M02 strict Pydantic configuration and response-shaped interface, and D01-M06's evidence registry and numeric claim-to-source mapping. The earlier LanguageFact is domain-specific, so this lesson defines a new Finding and Extraction schema, copying the strict policy with whitespace stripping disabled to preserve exact text.

## Run

```bash
uv sync --locked --python 3.12
uv run --locked grounded-claims --case valid
uv run --locked grounded-claims --case empty
uv run --locked grounded-claims --case forged-url
uv run --locked pytest -q
```

The valid fixture answers "What does RAG retrieve?" by returning two verbatim sentences from two invented passages, each with the exact original URL, full snippet, stable claim hash and numeric source ID. The empty and one-passage fixtures return explicit insufficiency. Forged URL, swapped snippet, wrong question, unsupported claim, false insufficiency and empty findings are rejected (exit 1) without committing any mappings. See `--help` for all cases.

## Contract

- `extract(client, question, store)` accepts an injected Responses-shaped client and an actual D01-M06 EvidenceStore; it builds a question/evidence payload as untrusted user data separate from developer guidance and generated JSON Schema.
- The model-shaped fixture request uses a 4096 input and 1024 output **fixture-unit** budget (earlier lexical counter, not a model tokenizer). The earlier single-language fixture's 64-unit output cap is intentionally not used for this larger schema. No live model or provider endpoint is configured.
- Only strict JSON, an exact echoed question, a matched URL/full-snippet pair, and 2–4 distinct complete verbatim sentences from those passages are accepted. The simple punctuation-based sentence splitter is intentionally conservative and is not a linguistic parser. No paraphrases or partial sentences accepted. An explicit insufficiency is valid only when fewer than two distinct complete sentences exist in the accepted evidence. This structural test does not decide relevance or semantic entailment and can reject reports of irrelevant evidence rather than guess.
- Validate the entire response and preflight existing mapping conflicts before applying any new citation. Claim IDs are SHA-256 of the structured finding; the prior registry assigns the source number. Repeated identical extraction preserves IDs. This is a synchronous in-memory registry, not a concurrent transactional store.
- Verbatim matching proves textual provenance, not factual truth, relevance, source quality, or real-world accuracy. All demo passages and Responses-shaped replies are offline fixtures, never live LLM-generated claims.

25 pytest tests cover both accepted finding-count boundaries, stable IDs, explicit insufficiency, malformed output, forged pairs, unsupported text, duplicate claims, exact whitespace, role separation, budgets, and atomic rejection.
