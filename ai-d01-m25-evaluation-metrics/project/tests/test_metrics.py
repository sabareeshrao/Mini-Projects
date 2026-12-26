import json
from pathlib import Path
import pytest
from eval_metrics.dataset import Gold, Prediction, frozen_gold, predictions
from eval_metrics.metrics import evaluate, nearest_rank, ratio

FIX = Path(__file__).resolve().parents[1] / "fixtures"


def load():
    return frozen_gold(FIX / "gold.jsonl", FIX / "manifest.json")


def test_hand_calculated():
    version, gold = load()
    p = predictions(FIX / "dev-predictions.jsonl", version)
    r = evaluate(gold, p, "dev", 2)
    assert [r[key] for key in ("tp", "fp", "fn", "tn")] == [1, 1, 1, 1]
    assert all(r[key] == .5 for key in ("accuracy", "precision", "recall", "f1"))
    assert r["coverage"] == 1
    assert (r["hits"], r["ranking_samples"], r["hit_rate_at_k"]) == (2, 3, 2/3)
    assert (r["latency_samples"], r["p50_ms"], r["p95_ms"]) == (4, 20, 40)


def test_holdout_abstention():
    version, gold = load()
    r = evaluate(gold, predictions(FIX / "holdout-predictions.jsonl", version),
                 "holdout", 2)
    assert r["samples"] == 2 and r["answered"] == 1
    assert r["coverage"] == .5 and r["accuracy"] == 1
    assert r["precision"] is None and r["recall"] is None and r["f1"] is None
    assert r["hit_rate_at_k"] == 0 and r["latency_samples"] == 1


def test_empty_metrics():
    r = evaluate({}, {}, "dev", 1)
    assert all(r[key] is None for key in ("accuracy", "precision", "recall", "f1",
                                          "coverage", "hit_rate_at_k", "p50_ms", "p95_ms"))
    assert ratio(0, 3) == 0 and ratio(0, 0) is None


def test_misses_and_k():
    v, g = load()
    p = predictions(FIX / "dev-predictions.jsonl", v)
    assert evaluate(g, p, "dev", 1)["hits"] == 1
    assert evaluate(g, p, "dev", 3)["hits"] == 3


@pytest.mark.parametrize("k", [0, -1, True, 2.5])
def test_invalid_k(k):
    with pytest.raises(ValueError, match="positive integer"):
        evaluate({}, {}, "dev", k)


def test_split_and_missing_ids():
    v, g = load()
    p = predictions(FIX / "dev-predictions.jsonl", v)
    with pytest.raises(ValueError, match="unexpected"):
        evaluate(g, p, "holdout", 1)
    p.pop("d1")
    with pytest.raises(ValueError, match="missing=.*d1"):
        evaluate(g, p, "dev", 1)


def test_duplicate_prediction(tmp_path):
    source = FIX / "dev-predictions.jsonl"
    path = tmp_path / "p.jsonl"
    path.write_text(source.read_text() + source.read_text())
    with pytest.raises(ValueError, match="duplicate sample ID"):
        predictions(path, "fixture-v1")


def test_bad_version():
    with pytest.raises(ValueError, match="version mismatch"):
        predictions(FIX / "dev-predictions.jsonl", "wrong")


def test_frozen_hash(tmp_path):
    gold = tmp_path / "gold.jsonl"
    gold.write_bytes((FIX / "gold.jsonl").read_bytes() + b"\n")
    with pytest.raises(ValueError, match="hash mismatch"):
        frozen_gold(gold, FIX / "manifest.json")


def test_duplicate_gold_across_splits(tmp_path):
    import hashlib
    gold = tmp_path / "gold.jsonl"
    data = (FIX / "gold.jsonl").read_text().replace('"h1"', '"d1"')
    gold.write_text(data)
    manifest = tmp_path / "manifest.json"
    manifest.write_text(json.dumps({"version": "v2", "sha256":
                                    hashlib.sha256(gold.read_bytes()).hexdigest()}))
    with pytest.raises(ValueError, match="duplicate sample ID"):
        frozen_gold(gold, manifest)


@pytest.mark.parametrize("field,value", [
    ("label", True), ("label", 2), ("ranked_ids", ["a", "a"]),
    ("latency_ms", -1), ("latency_ms", float("nan")), ("sample_id", ""),
])
def test_invalid_prediction_fields(tmp_path, field, value):
    row = json.loads((FIX / "dev-predictions.jsonl").read_text().splitlines()[0])
    row[field] = value
    path = tmp_path / "p.jsonl"
    path.write_text(json.dumps(row) + "\n")
    with pytest.raises(ValueError):
        predictions(path, "fixture-v1")


def test_nearest_rank():
    assert nearest_rank([40, 20, 10, 30], 50) == 20
    assert nearest_rank([40, 20, 10, 30], 95) == 40
    assert nearest_rank([], 95) is None
    with pytest.raises(ValueError):
        nearest_rank([1], 0)
