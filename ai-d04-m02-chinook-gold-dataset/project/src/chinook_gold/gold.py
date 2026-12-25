import json
from contextlib import closing
from pathlib import Path

from store_sql.database import open_readonly
from .cases import CASES, Case
from .database import DATASET_VERSION, SOURCE_SHA256, fetch_result, latest_date


def case_by_id(case_id: str) -> Case:
    for case in CASES:
        if case.id == case_id:
            return case
    raise ValueError("Unknown case ID.")


def parameters(sql: str, anchor: str) -> dict[str, str]:
    return {"latest_date": anchor} if ":latest_date" in sql else {}


def execute_reference(conn, sql: str, anchor: str) -> dict:
    params = parameters(sql, anchor)
    result = fetch_result(conn, sql, params)
    return {"gold_sql": sql, "params": params,
            "expected_columns": result.columns, "expected_rows": result.rows}


def record_for_case(conn, case: Case, anchor: str, *, resolve: bool = False) -> dict:
    record = {"id": case.id, "type": case.category, "question": case.question,
              "order_sensitive": case.order_sensitive, "dataset_version": DATASET_VERSION,
              "source_sha256": SOURCE_SHA256, "latest_date": anchor}
    if case.gold_sql is not None:
        record.update(execute_reference(conn, case.gold_sql, anchor))
        return record
    record.update({"gold_sql": None, "params": None,
                   "expected_columns": None, "expected_rows": None,
                   "expected_clarification": case.clarification,
                   "clarified_question": case.clarified_question,
                   "resolved_gold_sql": case.resolved_gold_sql,
                   "resolved_params": parameters(case.resolved_gold_sql, anchor)})
    if resolve:
        resolved = execute_reference(conn, case.resolved_gold_sql, anchor)
        record["resolved_expected_columns"] = resolved["expected_columns"]
        record["resolved_expected_rows"] = resolved["expected_rows"]
    return record


def preview_case(path: Path, case_id: str) -> dict:
    case = case_by_id(case_id)
    with closing(open_readonly(path)) as conn:
        return record_for_case(conn, case, latest_date(conn))


def build_records(path: Path) -> list[dict]:
    with closing(open_readonly(path)) as conn:
        conn.execute("BEGIN")
        anchor = latest_date(conn)
        return [record_for_case(conn, case, anchor, resolve=True) for case in CASES]


def write_gold(path: Path, output: Path) -> dict:
    records = build_records(path)
    with output.open("x", encoding="utf-8") as handle:
        for record in records:
            handle.write(json.dumps(record, ensure_ascii=False) + "\n")
    counts = {category: sum(r["type"] == category for r in records)
              for category in ("single_table", "join_aggregation", "time_comparison", "ambiguous")}
    return {"total": len(records),
            "answerable": sum(r["gold_sql"] is not None for r in records),
            "categories": counts, "latest_date": records[0]["latest_date"]}
