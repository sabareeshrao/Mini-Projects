# D03-M10 — Document Grader Precision and Recall Benchmark

Measure the **actual D03-M04 batch document relevance grader** independently of retrieval.
The benchmark feeds ten questions with four fixed passages each into its existing prompt,
adapter and fail-closed parser. It never sends the reference labels or reasons.
This is a relevance-classification benchmark, not end-to-end RAG accuracy or retrieval recall.

## Setup

From the repository root:

```sh
cd ai-d03-m10-document-grader-precision-recall-benchmark/project
uv sync --locked --python 3.12
uv run --locked benchmark-grader --mode fixture
uv run --locked benchmark-grader --mode lexical --threshold 0.4
uv run --locked benchmark-grader --mode lexical --threshold 0.65
uv run --locked pytest -q
```

Python 3.12 and uv 0.13.15 are tested. The actual D03-M04 grader and D03-M01 adapter are
installed from sibling paths; their transitive local packages are required. D01-M25 has
not yet been implemented, so the required binary metric contract is implemented and
tested here without claiming that prerequisite is available.

## Data integrity and provenance

- `fixtures/gold.jsonl`: 40 synthetic independently authored question/passage judgments
  (20 relevant, 20 irrelevant; 10 questions), including reasons, topic-matched distractors
  and relevant paraphrases. **Assistant-authored provisional labels; not human verified.**
  Ask an independent human reviewer to confirm or adjudicate each judgment before a model
  quality claim, then rerun all configurations on the revised frozen dataset.
- `fixtures/predictions.jsonl`: independent, intentionally imperfect scripted decisions,
  used only for arithmetic and plumbing checks. Never interpret these scores as inference.
- Exact IDs, strict booleans, unique JSON keys, group sizes and reference alignment are
  validated. The input hash identifies the question/passage population, excluding labels.
  Four fixed synthetic hits per batch deliberately bypass embedding and retrieval.
- Model requests contain only question, document ID and document text; labels and
  reasons are joined after inference. No live external API was called.

## Measured results (same 40 provisional pairs)

| Mode | TP | FP | FN | TN | Precision | Recall | F1 | Accuracy | Valid decisions |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Scripted fixture | 15 | 3 | 5 | 17 | 83.33% | 75.00% | 78.95% | 80.00% | 40/40 |
| Actual local lexical, threshold 0.4 | 6 | 5 | 14 | 15 | 54.55% | 30.00% | 38.71% | 52.50% | 40/40 |
| Actual local lexical, threshold 0.65 | 2 | 0 | 18 | 20 | 100.00% | 10.00% | 18.18% | 55.00% | 40/40 |
| Genuine local trained LLM | — | — | — | — | — | — | — | — | Not run |
| Optional hosted LLM | — | — | — | — | — | — | — | — | Not run; non-private |

The actual lexical scorer divides exact informative query terms found in a passage by
the number of informative query terms. It is an algorithmic baseline, **not** a trained
language model. It loses paraphrases (e.g. a recently requested value retained for faster
subsequent reads) and may retain topic-related distractors (e.g. vector-search persistence on disk).
The stricter threshold avoids all false positives but retains only two of twenty relevant
passages. These two exploratory thresholds are not tuned on separate development data;
do not claim generalization. Compare a stronger installed local model next.

Precision = TP/(TP+FP); recall = TP/(TP+FN); F1 = 2TP/(2TP+FP+FN); accuracy =
(TP+TN)/all pairs. Undefined ratios are JSON null, not zero. All forty decisions and every
wrong example (original question, passage, expected label, predicted label, rationale)
are emitted in the full report. Missing, duplicate, malformed and provider-failed
grades are operationally false under the prior parser. They can inflate TN, so
`valid_predictions`, `decision_coverage`, `validation_issues` and `complete` are reported;
never interpret incomplete reports as model accuracy. Nonzero exit signals incomplete
decisions, validation issues or invalid input.

## Genuine model comparison (requires installed local inference)

Ollama was unavailable in the build environment (localhost connection refused).
Once the named models are installed locally and Ollama is running:

```sh
MODEL_BACKEND=local uv run --locked benchmark-grader --mode live --local-model llama3.1:8b
MODEL_BACKEND=local uv run --locked benchmark-grader --mode live --local-model qwen2.5:7b
```

Inspect both reports, compare recall and precision on the same frozen human-reviewed
data, and investigate false positives and negatives. The endpoint is fixed to
`http://127.0.0.1:11434`, proxy environment disabled. The actual SDK wire is tested
through an HTTPX intercepted transport, not a trained model. Use an independently
reviewed development set for choosing models or tuning decision thresholds.

To optionally compare an explicitly authorized hosted model, set
`MODEL_BACKEND=api`, `API_MODEL` and `OPENAI_API_KEY` securely in your own environment,
then run `uv run --locked benchmark-grader --mode live --allow-api`.
**Non-private**: this sends the reference question and passage text (not labels or
rationales) to the hosted API, may incur cost, and marks the report `non_private_api`.
Never use confidential passages without permission. API credentials are not printed.
Default fixture and lexical modes never construct hosted clients even if API settings exist.

## Verification

21 actual pytest checks, including the independent confusion matrix, input isolation,
zero denominators, strict identifiers, lexical scoring at two thresholds, operational
fallback coverage, API permission and marker, and actual local SDK mock-wire contract.
The GradStudio simulator presents the actual source, 94 guided steps, observed CLI
reports and independent learning checklist. It is a static guided replay, not a live
model endpoint.

[Open the simulator](https://sabareeshrao.github.io/Mini-Projects/ai-d03-m10-document-grader-precision-recall-benchmark/#step=0).
