import sqlite3
from contextlib import closing
from pathlib import Path
from threading import Event
from time import monotonic

from sql_validator.contract import Validation
from sql_validator.validator import validate_sql
from sql_validator.policy import MAX_LIMIT, allowed_schema
from .budget import Budget, MAX_SECONDS
from .contract import Execution, Failure, elapsed, failure
from .guard import AccessPolicy, open_readonly, install_guards
from .rows import collect


def recheck(decision: Validation, selected_tables: tuple[str, ...] | None) -> Validation:
    if type(decision) is not Validation or decision.allowed is not True or decision.code != "OK":
        raise Failure("VALIDATION_REQUIRED")
    if type(decision.sql) is not str or type(decision.limit) is not int or not 0 <= decision.limit <= MAX_LIMIT:
        raise Failure("VALIDATION_REQUIRED")
    fresh = validate_sql(decision.sql, selected_tables)
    if not fresh.allowed or fresh != decision:
        raise Failure("VALIDATION_CHANGED")
    return fresh


def classify(exc: sqlite3.Error, access: AccessPolicy | None, budget: Budget | None) -> str:
    if access is not None and access.denied:
        return "ACCESS"
    reason = budget.poll() if budget is not None else None
    if reason is not None:
        return reason
    code = (getattr(exc, "sqlite_errorcode", 0) or 0) & 255
    if code in (sqlite3.SQLITE_BUSY, sqlite3.SQLITE_LOCKED):
        return "DATABASE_BUSY"
    if code == sqlite3.SQLITE_TOOBIG:
        return "RESULT_SIZE"
    return "DATABASE"


def execute_validated(path: Path, decision: Validation, selected_tables: tuple[str, ...] | None = None,
                      *, timeout_seconds: float = MAX_SECONDS, cancel: Event | None = None) -> Execution:
    started = monotonic()
    access = None
    budget = None
    try:
        budget = Budget(started, timeout_seconds, cancel)
        budget.ensure()
        fresh = recheck(decision, selected_tables)
        budget.ensure()
        access = AccessPolicy(allowed_schema(fresh.tables))
        with closing(open_readonly(path)) as conn:
            install_guards(conn, access, budget)
            budget.ensure()
            cursor = conn.execute(fresh.sql)
            columns, rows = collect(cursor, fresh.limit, budget)
        budget.ensure()
        return Execution("ok", "OK", "Query completed.", elapsed(started), columns, rows)
    except Failure as exc:
        return failure(exc.code, started)
    except sqlite3.Error as exc:
        return failure(classify(exc, access, budget), started)
    except KeyboardInterrupt:
        return failure("CANCELLED", started)
    except (OSError, ValueError):
        return failure("DATABASE", started)


def execute_sql(path: Path, sql: str, selected_tables: tuple[str, ...] | None = None,
                *, timeout_seconds: float = MAX_SECONDS, cancel: Event | None = None) -> Execution:
    started = monotonic()
    decision = validate_sql(sql, selected_tables)
    if not decision.allowed:
        return Execution("denied", decision.code, decision.message, elapsed(started))
    return execute_validated(path, decision, selected_tables, timeout_seconds=timeout_seconds, cancel=cancel)
