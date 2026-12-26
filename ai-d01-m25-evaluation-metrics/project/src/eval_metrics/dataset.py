"""Load frozen labels separately from predictions."""
import hashlib
import json
import math
from dataclasses import dataclass
from pathlib import Path


@dataclass(frozen=True)
class Gold:
    sample_id: str
    split: str
    label: int
    relevant_ids: tuple[str, ...]


@dataclass(frozen=True)
class Prediction:
    sample_id: str
    label: int | None
    ranked_ids: tuple[str, ...]
    latency_ms: float | None


def read_jsonl(path: Path) -> list[dict]:
    rows = []
    for number, line in enumerate(path.read_text().splitlines(), 1):
        row = json.loads(line)
        if not isinstance(row, dict):
            raise ValueError(f"{path.name}:{number}: object required")
        rows.append(row)
    return rows


def text_id(value: object) -> str:
    if not isinstance(value, str) or not value.strip() or value != value.strip():
        raise ValueError("nonblank, trimmed ID required")
    return value


def ids(value: object) -> tuple[str, ...]:
    if not isinstance(value, list):
        raise ValueError("ID list required")
    result = tuple(text_id(item) for item in value)
    if len(set(result)) != len(result):
        raise ValueError("duplicate ranked or relevant ID")
    return result


def binary(value: object) -> int:
    if type(value) is not int or value not in (0, 1):
        raise ValueError("label must be integer 0 or 1")
    return value


def latency(value: object) -> float | None:
    if value is None:
        return None
    if type(value) not in (int, float) or not math.isfinite(value) or value < 0:
        raise ValueError("latency must be finite nonnegative milliseconds")
    return float(value)


def keyed(records):
    result = {}
    for record in records:
        if record.sample_id in result:
            raise ValueError(f"duplicate sample ID: {record.sample_id}")
        result[record.sample_id] = record
    return result


def frozen_gold(path: Path, manifest_path: Path) -> tuple[str, dict[str, Gold]]:
    manifest = json.loads(manifest_path.read_text())
    if not isinstance(manifest, dict):
        raise ValueError("manifest must be an object")
    version = text_id(manifest["version"])
    digest = hashlib.sha256(path.read_bytes()).hexdigest()
    if digest != manifest["sha256"]:
        raise ValueError("gold dataset hash mismatch")
    records = []
    for row in read_jsonl(path):
        split = row["split"]
        if split not in ("dev", "holdout"):
            raise ValueError("split must be dev or holdout")
        records.append(Gold(text_id(row["sample_id"]), split,
                            binary(row["label"]), ids(row["relevant_ids"])))
    gold = keyed(records)
    if {item.split for item in gold.values()} != {"dev", "holdout"}:
        raise ValueError("both disjoint splits must be nonempty")
    return version, gold


def predictions(path: Path, version: str) -> dict[str, Prediction]:
    records = []
    for row in read_jsonl(path):
        if row["dataset_version"] != version:
            raise ValueError("prediction dataset version mismatch")
        label = row["label"]
        records.append(Prediction(text_id(row["sample_id"]),
                                  None if label is None else binary(label),
                                  ids(row["ranked_ids"]), latency(row["latency_ms"])))
    return keyed(records)
