import json
import sqlite3

from sql_validator.policy import MAX_LIMIT
from .budget import Budget
from .contract import Failure, SqlValue
from .guard import MAX_COLUMNS


MAX_RESULT_BYTES = 512_000


def encoded_size(values: tuple[SqlValue, ...]) -> int:
    if any(type(value) not in (str, int, float, type(None)) for value in values):
        raise Failure("RESULT_SIZE")
    try:
        return len(json.dumps(values, ensure_ascii=True, allow_nan=False, separators=(",", ":")))
    except (TypeError, ValueError):
        raise Failure("RESULT_SIZE") from None


def collect(cursor: sqlite3.Cursor, limit: int, budget: Budget) -> tuple[tuple[str, ...], tuple]:
    if cursor.description is None:
        raise Failure("DATABASE")
    columns = tuple(item[0] for item in cursor.description)
    if not 0 < len(columns) <= MAX_COLUMNS:
        raise Failure("RESULT_SIZE")
    size = encoded_size(columns) + 2
    rows: list[tuple[SqlValue, ...]] = []
    while True:
        budget.ensure()
        row = cursor.fetchone()
        budget.ensure()
        if row is None:
            return columns, tuple(rows)
        if len(rows) >= min(limit, MAX_LIMIT):
            raise Failure("RESULT_LIMIT")
        size += encoded_size(row) + (1 if rows else 0)
        if size > MAX_RESULT_BYTES:
            raise Failure("RESULT_SIZE")
        rows.append(row)
