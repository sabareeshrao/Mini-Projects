import json
from collections import Counter
from pathlib import Path
from pydantic import BaseModel, ConfigDict, Field
from document_grader.validation import unique_keys

class Pair(BaseModel):
    model_config = ConfigDict(strict=True, extra="forbid", frozen=True, str_strip_whitespace=True)
    id: str = Field(pattern=r"^P[0-9]{2}$")
    question: str = Field(min_length=1, max_length=4000)
    chunk: str = Field(min_length=1, max_length=4000)
    relevant: bool
    reason: str = Field(min_length=1)

class Prediction(BaseModel):
    model_config = ConfigDict(strict=True, extra="forbid", frozen=True)
    id: str = Field(pattern=r"^P[0-9]{2}$")
    predicted: bool

def read_rows(path: Path, schema):
    rows = [schema.model_validate(json.loads(line, object_pairs_hook=unique_keys))
            for line in path.read_text(encoding="utf-8").splitlines() if line.strip()]
    if len({row.id for row in rows}) != len(rows):
        raise ValueError("Duplicate pair ID.")
    return rows

def load_gold(path: Path) -> list[Pair]:
    rows = read_rows(path, Pair)
    groups = Counter(row.question for row in rows)
    if {row.id for row in rows} != {f"P{i:02d}" for i in range(1, 41)} or sorted(groups.values()) != [4]*10:
        raise ValueError("Expected forty unique pairs in ten four-passage questions.")
    if len({(r.question, r.chunk) for r in rows}) != 40 or sum(r.relevant for r in rows) != 20:
        raise ValueError("Expected unique passages and twenty positive labels.")
    return rows

def load_predictions(path: Path, ids: set[str]) -> dict[str, bool]:
    rows = read_rows(path, Prediction)
    result = {r.id: r.predicted for r in rows}
    if result.keys() != ids:
        raise ValueError("Prediction IDs must exactly match reference IDs.")
    return result
