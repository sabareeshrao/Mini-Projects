from pathlib import Path

from .fixtures import CASES
from .generator import generate
from .provider import Provider


def evaluate(path: Path, provider: Provider) -> dict:
    rows = []
    for case_id, (question, _) in CASES.items():
        try:
            result = generate(path, question, provider)
            rows.append({"id": case_id, "question": question, **result.to_dict(),
                         "accepted": result.status == "draft"})
        except ValueError:
            rows.append({"id": case_id, "question": question, "accepted": False,
                         "status": "error", "message": "Generation rejected."})
    return {"mode": provider.mode, "total": len(rows),
            "accepted": sum(row["accepted"] for row in rows),
            "executed": 0, "execution_accuracy": None, "cases": rows}
