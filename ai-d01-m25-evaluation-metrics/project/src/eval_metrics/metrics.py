"""Explicit, reusable metric formulas; undefined rates return None."""
import math
from collections.abc import Sequence
from .dataset import Gold, Prediction


def ratio(numerator: int, denominator: int) -> float | None:
    return numerator / denominator if denominator else None


def nearest_rank(values: Sequence[float], percentile: int) -> float | None:
    """Nearest-rank percentile, without interpolation."""
    if type(percentile) is not int or not 1 <= percentile <= 100:
        raise ValueError("percentile must be integer 1..100")
    if any(type(value) not in (int, float) or not math.isfinite(value)
           or value < 0 for value in values):
        raise ValueError("latencies must be finite nonnegative numbers")
    if not values:
        return None
    ordered = sorted(values)
    return ordered[math.ceil(percentile * len(ordered) / 100) - 1]


def evaluate(gold: dict[str, Gold], predicted: dict[str, Prediction],
             split: str, k: int) -> dict:
    """Score one fixed split; every selected sample needs one prediction."""
    if split not in ("dev", "holdout"):
        raise ValueError("unknown split")
    if type(k) is not int or k < 1:
        raise ValueError("k must be a positive integer")
    selected = {key: item for key, item in gold.items() if item.split == split}
    missing = selected.keys() - predicted.keys()
    unexpected = predicted.keys() - selected.keys()
    if missing or unexpected:
        raise ValueError(f"prediction ID mismatch: missing={sorted(missing)}, "
                         f"unexpected={sorted(unexpected)}")

    tp = fp = fn = tn = answered = hits = rank_cases = 0
    durations = []
    for key, item in selected.items():
        guess = predicted[key]
        if guess.label is not None:
            answered += 1
            if item.label == 1 and guess.label == 1:
                tp += 1
            elif item.label == 0 and guess.label == 1:
                fp += 1
            elif item.label == 1:
                fn += 1
            else:
                tn += 1
        if item.relevant_ids:
            rank_cases += 1
            hits += bool(set(item.relevant_ids) & set(guess.ranked_ids[:k]))
        if guess.latency_ms is not None:
            durations.append(guess.latency_ms)

    return {
        "split": split, "samples": len(selected), "answered": answered,
        "abstained": len(selected) - answered,
        "tp": tp, "fp": fp, "fn": fn, "tn": tn,
        "accuracy": ratio(tp + tn, answered),
        "precision": ratio(tp, tp + fp),
        "recall": ratio(tp, tp + fn),
        "f1": ratio(2 * tp, 2 * tp + fp + fn),
        "coverage": ratio(answered, len(selected)),
        "k": k, "hits": hits, "ranking_samples": rank_cases,
        "hit_rate_at_k": ratio(hits, rank_cases),
        "latency_samples": len(durations),
        "p50_ms": nearest_rank(durations, 50),
        "p95_ms": nearest_rank(durations, 95),
    }
