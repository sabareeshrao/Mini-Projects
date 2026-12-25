# D03-M07 — Grounded Draft and Hallucination Grader

**Status:** Implemented, verified against independently scripted draft and judgment outcomes and actual earlier packages. 32 pytest checks passed. Live trained-model quality and two missing prerequisite integrations remain pending. [GradStudio replay](https://sabareeshrao.github.io/Mini-Projects/ai-d03-m07-grounded-draft-hallucination-grader/#step=0).

## Contract and architecture

`generate_and_grade(adapter, question, source: FallbackState) -> DraftResult` consumes the actual D03-M06 evidence interface. The caller must pass the original question associated with the upstream state (the prior state has no question field). The CLI passes the same question to both stages. Local evidence preserves exact file/page/text; permitted web evidence preserves exact provider-returned URL and snippet. Refusal, absent or unauthorized web evidence results in abstention without new model requests; invalid evidence is rejected. No additional search or retrieval occurs in this function.

1. Select bounded, permitted evidence from the upstream state. Check unique source identities, provenance and input size.
2. Request a strict structured draft of zero to five claims, each with exact citation IDs. Empty claims explicitly abstain.
3. Reject fabricated, missing or duplicate citations and disallowed formatting before requesting a support verdict. Render citations from structured data, never model-invented markup.
4. Ask a separate semantic support judge to assess each factual claim against its **own cited snippets**, preserving the original question. Validate a strict Boolean and a consistent array of unique one-based unsupported claim indexes.
5. Publish the accepted answer only on a consistent positive judgment. Negative/malformed verdicts retain separate candidate/diagnostic fields but no accepted answer. Inspect `status` and `answer`; never display `draft` as approved.
6. For a validated direct route, request direct text only. Uppercase/lowercase use exact deterministic comparison with the original text; summarization/rewrite use a separate structured judgment against the original task text and operation, not an empty retrieval corpus.

`model_calls` counts only attempted draft/judge requests in this stage, not upstream routing, relevance or rewriting calls. The CLI rounds citation scores for display only. Semantic judging is fallible, including prompt injection, partial evidence and false-positive verdicts; support against a snippet is not proof of real-world truth. Usefulness is not assessed here (D03-M08). D01-M14 (semantic citation checker) and D02-M11 (citation-grounded generator) were absent at implementation; the local draft/judge interfaces are provisional compatibility contracts, not completed integrations or substitutes for those separate lessons.

## Installation and offline verification

Python 3.12, uv 0.13.15. From a repository clone:

```bash
cd ai-d03-m07-grounded-draft-hallucination-grader/project
uv sync --locked --python 3.12
CORPUS=../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json
CORRECTIONS=../../ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl
unset ALLOW_WEB MODEL_BACKEND API_MODEL OPENAI_API_KEY TAVILY_API_KEY
run_case() {
  uv run --locked grounded-draft --corpus "$CORPUS" --fixtures fixtures/cases.jsonl --route-labels fixtures/routes.jsonl --correction-cases "$CORRECTIONS" --case "$1" "$2"
}
run_case G01 'How does an index map keys and narrow the query?'
run_case G02 'How does an index map keys and narrow the query?'
run_case G03 'How does an index map keys and narrow the query?'
run_case G05 'Which backup protects data from power outages?'
run_case G06 'Uppercase this text: "local retrieval"'
ALLOW_WEB=true run_case G08 'vector index'
uv run --locked pytest -q
```

| Case | Independent scenario | Status | Draft-stage model calls |
|---|---|---|---:|
| G01 | Multi-passage supported claims E2, E8 | grounded | 2 |
| G02 | Fabricated E999 | invalid | 1 |
| G03 | Unsupported encryption claim | invalid | 2 |
| G04 | Malformed Boolean judgment | invalid | 2 |
| G05 | Weak retrieval, denied web | insufficient_evidence | 0 |
| G06 | Exact uppercase | direct_valid | 1 |
| G07 | Uppercase with appended claim | direct_invalid | 1 |
| G08 | Permitted fake web source W1 | grounded | 2 |
| G09 | Faithful direct summary | direct_valid | 2 |
| G10 | Summary adds unsupported duration | direct_invalid | 2 |
| G11 | Exact lowercase | direct_valid | 1 |
| G12 | Empty draft claims | insufficient_evidence | 1 |

G01 accepted answer:

```text
Index maps keys to fast lookup. [E2]
Index lookup narrows the query to relevant records. [E8]
```

G03 retains the unsupported candidate text and verdict but has no accepted answer. G08 with permission unset instead abstains with zero new requests. All cases use actual earlier router, retrieval/correction and evidence resolver with deterministic labels/embeddings and default fake provider. Web example URLs are fictional. The suite verifies fabricated IDs, malformed verdicts/drafts, original question, per-claim excerpts, unauthorized/malformed evidence, direct-task mismatch and actual LangChain Ollama SDK serialization through intercepted HTTP. Mock judgments do not measure real hallucination-detection accuracy.

## Optional live inference

Configure the earlier D03-M01 local Ollama backend and models before running:

```bash
uv run --locked grounded-draft --live --fixture-embeddings --corpus "$CORPUS" 'How does an index map keys and narrow the query?'
```

Remove `--fixture-embeddings` for actual embedding inference. This was not executed in the verification environment. External chat requires explicit `--allow-api` in live API mode; it can send the original question and selected local/private snippets to the model provider. `ALLOW_WEB=true` controls the earlier search gate separately; using `--provider tavily` requires an authorized public query, a configured key and prior review of transmitted terms. Live external chat/search were not exercised. Never include secrets in code or Git. The earlier privacy sanitizer is limited; judge prompts are not security isolation.
