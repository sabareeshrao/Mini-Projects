import sqlite3
from pathlib import Path

from sql_validator.policy import MAX_SQL_BYTES
from .budget import Budget, PROGRESS_STEPS
from .contract import Failure


MAX_COLUMNS = 64
MAX_VALUE_BYTES = 256_000


def open_readonly(path: Path) -> sqlite3.Connection:
    if not isinstance(path, Path):
        raise Failure("ARGUMENT")
    target = path.resolve(strict=True)
    if not target.is_file():
        raise Failure("DATABASE")
    return sqlite3.connect(target.as_uri() + "?mode=ro", uri=True, timeout=0, cached_statements=0)


FLAGS = {
    "SQLITE_DBCONFIG_ENABLE_LOAD_EXTENSION": False,
    "SQLITE_DBCONFIG_TRUSTED_SCHEMA": False,
    "SQLITE_DBCONFIG_DEFENSIVE": True,
    "SQLITE_DBCONFIG_DQS_DML": False,
    "SQLITE_DBCONFIG_ENABLE_VIEW": False,
    "SQLITE_DBCONFIG_ENABLE_TRIGGER": False,
}


def configure(conn: sqlite3.Connection) -> None:
    try:
        for name, enabled in FLAGS.items():
            flag = getattr(sqlite3, name)
            conn.setconfig(flag, enabled)
            if conn.getconfig(flag) != enabled:
                raise Failure("CONFIG")
        if hasattr(conn, "enable_load_extension"):
            conn.enable_load_extension(False)
        conn.setlimit(sqlite3.SQLITE_LIMIT_ATTACHED, 0)
        conn.setlimit(sqlite3.SQLITE_LIMIT_SQL_LENGTH, MAX_SQL_BYTES)
        conn.setlimit(sqlite3.SQLITE_LIMIT_COLUMN, MAX_COLUMNS)
        conn.setlimit(sqlite3.SQLITE_LIMIT_LENGTH, MAX_VALUE_BYTES)
        conn.execute("PRAGMA query_only=ON")
        conn.execute("PRAGMA temp_store=MEMORY")
        if conn.execute("PRAGMA query_only").fetchone() != (1,):
            raise Failure("CONFIG")
    except (AttributeError, sqlite3.Error):
        raise Failure("CONFIG") from None


def verify_schema(conn: sqlite3.Connection, schema: dict, budget: Budget) -> None:
    if not schema:
        return
    ordinary = set()
    for row in conn.execute("PRAGMA main.table_list"):
        budget.ensure()
        if row[0] == "main" and row[2] == "table":
            ordinary.add(row[1].lower())
    if not schema.keys() <= ordinary:
        raise Failure("SCHEMA")
    for table, allowed in schema.items():
        budget.ensure()
        rows = conn.execute("SELECT name, hidden FROM pragma_table_xinfo(?, 'main')", (table,))
        normal = {name.lower() for name, hidden in rows if hidden == 0}
        if not allowed <= normal:
            raise Failure("SCHEMA")


FUNCTIONS = frozenset({
    "count", "sum", "avg", "min", "max", "round", "nullif", "coalesce",
    "abs", "lower", "upper", "length", "substr", "substring",
    "date", "datetime", "like", "iif",
})


class AccessPolicy:
    def __init__(self, schema: dict[str, frozenset[str]]):
        self.schema = schema
        self.denied = False

    def deny(self) -> int:
        self.denied = True
        return sqlite3.SQLITE_DENY

    def read_allowed(self, table: str | None, column: str | None, database: str | None) -> bool:
        name = (table or "").lower()
        if name not in self.schema:
            return False
        if column == "":
            return database in (None, "main")
        return database == "main" and column is not None and column.lower() in self.schema[name]

    def __call__(self, action, first, second, database, source) -> int:
        if action == sqlite3.SQLITE_SELECT:
            return sqlite3.SQLITE_OK
        if action == sqlite3.SQLITE_READ and self.read_allowed(first, second, database):
            return sqlite3.SQLITE_OK
        if action == sqlite3.SQLITE_FUNCTION and (second or "").lower() in FUNCTIONS:
            return sqlite3.SQLITE_OK
        return self.deny()


def install_guards(conn: sqlite3.Connection, access: AccessPolicy, budget: Budget) -> None:
    configure(conn)
    conn.set_progress_handler(budget.progress, PROGRESS_STEPS)
    budget.ensure()
    conn.execute("BEGIN")
    verify_schema(conn, access.schema, budget)
    budget.ensure()
    conn.set_authorizer(access)
