# D01-M25 — Evaluation Dataset and Metrics Calculator

Learning order 18, Day 01. Prerequisites: D01-M21 (modular Python, uv and pytest)
and D01-M22 (typed records and JSON). This offline package reuses those concepts
without rebuilding their example applications. Public interface version 0.1.0.

## Goal

Match independently authored labels and predictions using stable sample IDs.
Freeze the label dataset and splits before evaluating. Measure classification,
coverage, top-k ranking and latency from separate inputs. This tiny dataset is
a teaching fixture, not a production evaluation or benchmark of an LLM.

## Install and run (Bash)

From this `project/` directory with Python 3.12 and uv 0.13.15:

```bash
uv sync --locked --python 3.12
uv run --locked eval-metrics --gold fixtures/gold.jsonl --manifest fixtures/manifest.json --predictions fixtures/dev-predictions.jsonl --split dev --k 2
uv run --locked eval-metrics --gold fixtures/gold.jsonl --manifest fixtures/manifest.json --predictions fixtures/holdout-predictions.jsonl --split holdout --k 2
uv run --locked pytest -q
```

The development example has four labels [1,1,0,0] and predictions [1,0,1,0].
TP=FP=FN=TN=1, accuracy=precision=recall=F1=0.5, coverage=1,
Hit Rate@2=2/3, p50=20 ms and p95=40 ms (four scripted example timings).
The two-case holdout example has one abstention and one correct negative:
accuracy=1 on answered cases, coverage=0.5, precision/recall/F1 undefined.
These numbers are calculated from fixed synthetic records; the latency values
are inputs, NOT runtime measurements. Both examples are for learning, not tuning.
A wrong split, missing prediction or changed frozen gold fails with exit 1 and
an error on stderr, with no report on stdout.

## Versioned contracts

Gold JSONL: one object per line with unique trimmed `sample_id`,
`split` (dev/holdout), integer `label` (0 or 1), and `relevant_ids` (unique IDs).
Prediction JSONL: one object per selected sample with matching `dataset_version`,
`sample_id`, `label` (integer 0/1 or null for abstention),
`ranked_ids` (unique ranked IDs), and `latency_ms` (nonnegative finite number
or null if unrecorded). Reject missing, duplicate, unexpected and cross-split IDs.
Gold IDs are globally unique, so development and holdout cannot overlap.
A matching version string does not attest to actual model inference.

The committed manifest contains the dataset version and SHA-256 of the exact
gold file bytes. Create a new version before changing the labels; do not
regenerate the manifest to disguise an edit. The manifest detects accidental
changes against the frozen digest, not malicious alteration of both files.
In a real benchmark, keep holdout labels unavailable during tuning and lock
the evaluation configuration before a final holdout run. This tool enforces
split/ID boundaries, not human tuning discipline.

Use `eval_metrics.dataset.frozen_gold(path, manifest_path)` and
`predictions(path, version)` to load validated records, then
`eval_metrics.metrics.evaluate(gold, predicted, split, k)` to return a report
dictionary. `ratio(numerator, denominator)` and `nearest_rank(values, percentile)`
can be reused directly. APIs assume typed validated records from the loaders.
No packages beyond the standard library are required at runtime.
Install editable or via the locked uv environment; do not copy the code into later lessons.

## Formulas and denominators

| Metric | Definition |
|---|---|
| TP / FP / FN / TN | True positives / false positives / false negatives / true negatives, answered cases only |
| Accuracy | (TP + TN) / answered |
| Precision | TP / (TP + FP) |
| Recall | TP / (TP + FN) |
| F1 | 2 × TP / (2 × TP + FP + FN) |
| Coverage | answered / selected samples |
| Hit Rate@k | samples with at least one relevant result in first k / samples with nonempty relevant IDs |
| p50 / p95 | Sort supplied observed latencies; select 1-based ceil(p × n / 100) rank, no interpolation |

Undefined ratios/percentiles are `None` (JSON null); defined zero rates are 0.
Abstentions stay in coverage, but not the classification confusion matrix.
Retrieval is separately scored for all cases with known relevant IDs, regardless
of classification abstention; empty gold relevance sets are excluded.
Latency sample count includes all supplied measurements regardless of label.
Always read accuracy together with coverage. No ranking-agreement or judge
calibration metrics are included; those are later projects.

## Verification

20 pytest cases cover hand arithmetic, abstention, empty denominators, top-k,
invalid k, missing and cross-split predictions, duplicated gold/prediction IDs,
wrong version, changed labels, malformed fields and nearest-rank percentiles.
No keys, network calls, LLMs or paid services are used. The webpage is a static
source replay; actual Python execution is local and separate.
