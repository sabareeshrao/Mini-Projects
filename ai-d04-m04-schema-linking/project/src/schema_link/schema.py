import math
import re
import sqlite3
from dataclasses import dataclass, asdict
from datetime import date

from .policy import ALLOWED, MAX_SAMPLES, quote, placeholders


@dataclass(frozen=True)
class Column:
    name: str
    type: str
    not_null: bool
    pk: int


@dataclass(frozen=True)
class Join:
    table: str
    column: str
    target: str
    target_column: str


def discover_tables(conn: sqlite3.Connection) -> list[str]:
    allowed = tuple(ALLOWED)
    sql = f"SELECT name FROM sqlite_schema WHERE type = 'table' AND name IN ({placeholders(allowed)}) ORDER BY name"
    return [row[0] for row in conn.execute(sql, allowed)]


def read_columns(conn: sqlite3.Connection, table: str, available: list[str]) -> list[Column]:
    if table not in available or table not in ALLOWED:
        raise ValueError("Missing or unauthorized table.")
    allowed = ALLOWED[table]
    sql = (f'SELECT name, type, "notnull", pk FROM pragma_table_info(?) '
           f'WHERE name IN ({placeholders(allowed)}) ORDER BY cid')
    rows = conn.execute(sql, (table, *allowed)).fetchall()
    if {row[0] for row in rows} != set(allowed):
        raise ValueError("Authorized schema columns are missing.")
    type_pattern = r"(?:INTEGER|DATETIME|NVARCHAR\([1-9][0-9]{0,2}\)|NUMERIC\([1-9][0-9]?,[0-9]\))"
    if any(not re.fullmatch(type_pattern, row[1]) for row in rows):
        raise ValueError("Unsupported authorized column type.")
    return [Column(name, sql_type, bool(not_null), pk)
            for name, sql_type, not_null, pk in rows]


def discover_joins(conn: sqlite3.Connection, available: list[str]) -> list[Join]:
    joins = []
    tables = tuple(available)
    for table in available:
        columns = ALLOWED[table]
        sql = (f'SELECT "from", "table", "to" FROM pragma_foreign_key_list(?) '
               f'WHERE "table" IN ({placeholders(tables)}) '
               f'AND "from" IN ({placeholders(columns)}) ')
        sql += ('AND id IN (SELECT id FROM pragma_foreign_key_list(?) '
                'GROUP BY id HAVING COUNT(*) = 1) ORDER BY id')
        for column, target, target_column in conn.execute(sql, (table, *tables, *columns, table)):
            if target_column in ALLOWED[target]:
                joins.append(Join(table, column, target, target_column))
    return joins


def projected_ddl(table: str, columns: list[Column], joins: list[Join]) -> str:
    parts = [f"{quote(c.name)} {c.type}" + (" NOT NULL" if c.not_null else "")
             for c in columns]
    primary = sorted((c for c in columns if c.pk), key=lambda c: c.pk)
    if primary:
        parts.append("PRIMARY KEY (" + ", ".join(quote(c.name) for c in primary) + ")")
    for j in joins:
        if j.table == table:
            parts.append(f"FOREIGN KEY ({quote(j.column)}) REFERENCES {quote(j.target)} ({quote(j.target_column)})")
    return f"CREATE TABLE {quote(table)} (\n  " + ",\n  ".join(parts) + "\n)"


def sanitize(value, column: Column):
    if value is None:
        return None
    if column.type.startswith(("INTEGER", "NUMERIC")) and type(value) in (int, float):
        return value if math.isfinite(value) else "<redacted>"
    if column.type == "DATETIME" and isinstance(value, str):
        if re.fullmatch(r"\d{4}-\d{2}-\d{2}(?:[ T]\d{2}:\d{2}:\d{2})?", value):
            try:
                return date.fromisoformat(value[:10]).isoformat()
            except ValueError:
                pass
    return "<redacted>"


def sample_rows(conn: sqlite3.Connection, table: str, columns: list[Column]) -> list[list]:
    if table not in ALLOWED or {c.name for c in columns} != set(ALLOWED[table]):
        raise ValueError("Unauthorized sample projection.")
    primary = sorted((c for c in columns if c.pk), key=lambda c: c.pk)
    if not primary:
        raise ValueError("Sample requires a primary key.")
    projection = ", ".join(quote(c.name) for c in columns)
    ordering = ", ".join(quote(c.name) for c in primary)
    sql = f"SELECT {projection} FROM {quote(table)} ORDER BY {ordering} LIMIT ?"
    rows = conn.execute(sql, (MAX_SAMPLES,)).fetchall()
    return [[sanitize(value, column) for value, column in zip(row, columns)]
            for row in rows]


def table_context(conn, table: str, available: list[str], joins: list[Join]) -> dict:
    columns = read_columns(conn, table, available)
    return {"table": table, "create_table": projected_ddl(table, columns, joins),
            "columns": [asdict(column) for column in columns],
            "sample_rows": sample_rows(conn, table, columns)}
