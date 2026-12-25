import json

from pydantic import ValidationError

from .schema import GradeDoc, GradeLog


def reject_all(ids: tuple[str, ...], status: str) -> tuple[GradeLog, ...]:
    return tuple(GradeLog(id, False, status) for id in ids)


def unique_keys(pairs: list[tuple[str, object]]) -> dict:
    result = {}
    for key, value in pairs:
        if key in result:
            raise ValueError("Duplicate JSON key.")
        result[key] = value
    return result


def parse_grades(text: str, ids: tuple[str, ...]) -> tuple[tuple[GradeLog, ...], tuple[str, ...], bool]:
    try:
        raw = json.loads(text, object_pairs_hook=unique_keys) if len(text) <= 12000 else None
    except (ValueError, RecursionError):
        raw = None
    if not isinstance(raw, dict) or set(raw) != {"grades"} or not isinstance(raw["grades"], list):
        return reject_all(ids, "batch_invalid"), ("invalid_envelope",), False
    rows = raw["grades"]
    if len(rows) > 12:
        return reject_all(ids, "batch_invalid"), ("too_many_rows",), False
    issues = ["count_mismatch"] if len(rows) != len(ids) else []
    known = set(ids)
    seen, duplicates = set(), set()
    valid: dict[str, bool] = {}
    for row in rows:
        if not isinstance(row, dict) or not isinstance(row.get("id"), str) or row["id"] not in known:
            issues.append("unknown_or_missing_id")
            continue
        id = row["id"]
        if id in seen:
            duplicates.add(id)
            issues.append("duplicate_id")
            continue
        seen.add(id)
        try:
            grade = GradeDoc.model_validate(row)
        except ValidationError:
            issues.append("invalid_grade")
            continue
        valid[id] = grade.relevant
    logs = []
    for id in ids:
        status = "duplicate" if id in duplicates else "accepted" if id in valid else "invalid" if id in seen else "missing"
        relevant = status == "accepted" and valid[id]
        logs.append(GradeLog(id, relevant, status))
        if status == "missing":
            issues.append("missing_grade")
    return tuple(logs), tuple(issues), True
