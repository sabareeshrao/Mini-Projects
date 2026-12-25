# D03-M08 — Answer Usefulness Grader

**Status:** Implemented and verified with actual prior packages, 22 automated tests and independent scripted model outcomes. [GradStudio replay](https://sabareeshrao.github.io/Mini-Projects/ai-d03-m08-answer-usefulness-grader/#step=0).

## Contract

`grade_usefulness(adapter, result: DraftResult, *, rewrite_credit: int) -> UsefulnessResult` consumes a trusted actual D03-M07 result. The caller must supply the real remaining retrieval rewrite credit (exact integer 0 or 1) and keep the original question associated with the result. The runner captures this credit from actual D03-M05 correction; it does not reset credit between retrieval and usefulness. This is a bounded teaching component, not a sandbox or a guarantee of semantic truth.

- Ineligible upstream results, inconsistent accepted text, missing or negative prior verdicts and rejected claims stop before any usefulness/rewrite call. Factual results retain consistent citation references; validated direct transformations are checked separately without an empty evidence corpus.
- One new structured judgment receives the exact original question, unchanged prior accepted answer and upstream status. It answers whether the candidate directly and adequately fulfills the task, not whether claims are supported. Strict `{"useful": bool, "reason": str}`; reject malformed JSON, extra/duplicate fields, non-Boolean values and blank/oversized reasons. No automatic retry.
- A valid positive judgment yields `useful` and the unchanged approved answer. A valid negative judgment on a direct task refuses without query rewriting. A negative factual judgment with remaining credit calls the **actual** D03-M05 `rewrite_once(adapter, result.question, local_hints(result))`. Only cited local records with actual finite score and file/page metadata are adapted to Hit records; web-only results send no local hints. The original question is never replaced with the judgment reason or search proposal.
- A valid changed proposal yields `rewrite_ready` and `rewritten_query`, **not an accepted answer**. The attempt consumes credit even for unchanged, invalid or unavailable output. Exhausted credit refuses. D03-M09 owns the subsequent retrieval, global correction budget and graph; this project does not execute a second retrieval after the usefulness handoff.

The CLI wires together actual router, bounded corrective retrieval, permission gate, grounding and this grader. `upstream_candidate` is diagnostic, not the final answer. Show only `answer` when `status == "useful"`. `usefulness_calls` and `rewrite_attempts` count attempted requests in this stage; `upstream_model_calls` counts draft/grounding calls only, and `previous_rewrite_attempts` records earlier retrieval rewriting. No total model-call claim is made.

## Install and run

From the repository clone with Python 3.12 and uv 0.13.15:

```bash
cd ai-d03-m08-answer-usefulness-grader/project
uv sync --locked --python 3.12
CORPUS=../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json
unset MODEL_BACKEND API_MODEL OPENAI_API_KEY ALLOW_WEB TAVILY_API_KEY
Q='How does an index map keys and narrow the query?'
uv run --locked answer-usefulness --corpus "$CORPUS" --case U01 "$Q"
uv run --locked answer-usefulness --corpus "$CORPUS" --case U02 "$Q"
uv run --locked answer-usefulness --corpus "$CORPUS" --case U03 "$Q"
uv run --locked answer-usefulness --corpus "$CORPUS" --case U05 'How does the query lookup work, not the cache, vector, model or backup?'
uv run --locked answer-usefulness --corpus "$CORPUS" --case U06 'Uppercase this text: "local retrieval"'
ALLOW_WEB=true uv run --locked answer-usefulness --corpus "$CORPUS" --case U11 'vector index'
uv run --locked pytest -q
```

Fixture paths default to the three checked-in JSONL files under `fixtures/`; supply explicit absolute paths with `--fixtures`, `--route-labels`, `--correction-cases` when running from another directory. The focused retrieval relevance fixture deliberately overselects E1 (cache), E2 and E8. E1 is an exact true corpus fact but does not answer the index question. Separate grounding and usefulness replies are independent scripted labels. The noisy query uses actual previous correction, consuming its credit before the usefulness judge.

| Case | Scenario | Upstream status | Final status | Usefulness / new rewrite calls | Earlier rewrite attempts |
|---|---|---|---|---|---:|
| U01 | Both parts supported and useful | grounded | useful | 1 / 0 | 0 |
| U02 | Exact E1 cache fact, off topic | grounded | rewrite_ready | 1 / 1 | 0 |
| U03 | String Boolean | grounded | refused | 1 / 0 | 0 |
| U04 | Unsupported encryption claim | invalid | refused | 0 / 0 | 0 |
| U05 | Incomplete after prior correction | grounded | refused | 1 / 0 | 1 |
| U06 | Exact uppercase | direct_valid | useful | 1 / 0 | 0 |
| U07 | Scripted negative direct verdict | direct_valid | refused | 1 / 0 | 0 |
| U08 | Weak retrieval, denied web | insufficient_evidence | refused | 0 / 0 | 1 |
| U09 | Unchanged rewrite | grounded | refused | 1 / 1 | 0 |
| U10 | Malformed rewrite | grounded | refused | 1 / 1 | 0 |
| U11 | Useful permitted fake web source | grounded | useful | 1 / 0 | 0 |

U02 produces `answer: null`, `verdict.useful: false`, `upstream_supported: true`, `rewritten_query: "index key mapping fast lookup narrow query relevant records"`, and remaining credit 0. The original question remains unchanged. The 22 tests verify negative cases, exact request content, no repeated credit, actual local ranking and actual LangChain Ollama SDK serialization via HTTPX mock transport. U07 intentionally scripts a negative judgment for a valid transformation to exercise control flow; it is not evidence that the task is actually unhelpful. U11 uses the real previous fake provider, not live research.

## Optional actual inference

Using the prior local Ollama setup (not executed here):

```bash
uv run --locked answer-usefulness --live --fixture-embeddings --corpus "$CORPUS" "$Q"
```

Remove `--fixture-embeddings` to use actual local embeddings. API mode additionally requires explicit `--allow-api`; hosted models can receive the question and local excerpts, so do not send private material. `ALLOW_WEB=true` and `--provider tavily` independently enable the actual earlier web gate for approved public queries; configure keys securely and review public search terms. Real inference/search, judge accuracy and rewrite quality have not been evaluated. A model judge can give false positives or negatives. D03-M07's two pending upstream integrations (D01-M14 and D02-M11) remain pending; this lesson uses the actual implemented D03-M07 contract. No broader graph or unbounded retry is claimed.
