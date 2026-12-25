import hashlib
import sqlite3
from contextlib import closing
from importlib.resources import files
from pathlib import Path

from store_sql.database import QueryResult, open_readonly


DATASET_VERSION = "Chinook v1.4.5"
SOURCE_SHA256 = "fdcb271b3e9c840216b09168752bddca973ed3917b40e49b603b15831114aea1"


def initialize(path: Path) -> None:
    raw = files("chinook_gold").joinpath("vendor/Chinook_Sqlite.sql").read_bytes()
    if hashlib.sha256(raw).hexdigest() != SOURCE_SHA256:
        raise ValueError("Unexpected Chinook source checksum.")
    with path.open("xb"):
        pass
    try:
        with closing(sqlite3.connect(path)) as conn:
            conn.executescript(raw.decode("utf-8-sig"))
            if conn.execute("PRAGMA foreign_key_check").fetchone():
                raise ValueError("Chinook foreign key check failed.")
    except (OSError, sqlite3.Error, ValueError):
        path.unlink(missing_ok=True)
        raise


def list_tables(path: Path) -> list[str]:
    with closing(open_readonly(path)) as conn:
        sql = "SELECT name FROM sqlite_master WHERE type = 'table' ORDER BY name"
        return [row[0] for row in conn.execute(sql)]


def describe_table(path: Path, table: str) -> QueryResult:
    if table not in list_tables(path):
        raise ValueError("Unknown table.")
    with closing(open_readonly(path)) as conn:
        sql = "SELECT name, type, pk FROM pragma_table_info(?) ORDER BY cid"
        return fetch_result(conn, sql, (table,))


def latest_date(conn: sqlite3.Connection) -> str:
    value = conn.execute("SELECT MAX(date(InvoiceDate)) FROM Invoice").fetchone()[0]
    if value is None:
        raise ValueError("Invoice dates are missing.")
    return value


def fetch_result(conn: sqlite3.Connection, sql: str, params=()) -> QueryResult:
    cursor = conn.execute(sql, params)
    columns = tuple(item[0] for item in cursor.description)
    return QueryResult(columns, cursor.fetchall())
