import sqlite3
from contextlib import closing
from dataclasses import dataclass
from importlib.resources import files
from pathlib import Path

from .queries import QUERIES


SqlValue = int | str | None


@dataclass(frozen=True)
class QueryResult:
    columns: tuple[str, ...]
    rows: list[tuple[SqlValue, ...]]


def initialize(path: Path) -> None:
    with path.open("xb"):
        pass
    try:
        with closing(sqlite3.connect(path)) as conn:
            conn.execute("PRAGMA foreign_keys = ON")
            for name in ("schema.sql", "seed.sql"):
                script = files("store_sql").joinpath(name).read_text(encoding="utf-8")
                conn.executescript(script)
    except (OSError, sqlite3.Error):
        path.unlink(missing_ok=True)
        raise


def open_readonly(path: Path) -> sqlite3.Connection:
    uri = path.resolve().as_uri() + "?mode=ro"
    return sqlite3.connect(uri, uri=True)


def run_query(path: Path, name: str, params: tuple[str, ...] = ()) -> QueryResult:
    if name not in QUERIES:
        raise ValueError("Unknown query.")
    with closing(open_readonly(path)) as conn:
        cursor = conn.execute(QUERIES[name], params)
        columns = tuple(item[0] for item in cursor.description)
        rows = cursor.fetchall()
        return QueryResult(columns, rows)
