from dataclasses import asdict, dataclass
from time import monotonic


SqlValue = int | float | str | None


@dataclass(frozen=True)
class Execution:
    status: str
    code: str
    message: str
    elapsed_ms: float
    columns: tuple[str, ...] = ()
    rows: tuple[tuple[SqlValue, ...], ...] = ()
    @property
    def row_count(self) -> int:
        return len(self.rows)

    def to_dict(self) -> dict:
        return {**asdict(self), "row_count": self.row_count}


ERRORS = {
    "ARGUMENT": ("denied", "Use a local database Path, a timeout above zero and at most five seconds, and an optional Event."),
    "VALIDATION_REQUIRED": ("denied", "Submit a successfully validated SQL draft."),
    "VALIDATION_CHANGED": ("denied", "Revalidate the exact SQL under the trusted table selection."),
    "ACCESS": ("denied", "The database denied an unapproved operation or data reference."),
    "SCHEMA": ("denied", "Use the expected ordinary tables and approved columns of the trusted fixture."),
    "RESULT_LIMIT": ("error", "The result exceeded its permitted row bound."),
    "RESULT_SIZE": ("error", "The result exceeded its supported size or value types."),
    "CONFIG": ("error", "Use a SQLite build supporting the required read-only connection guards."),
    "DATABASE": ("error", "SQLite could not complete the authorized query; check the fixture and SQL."),
    "DATABASE_BUSY": ("error", "The database is busy; try again after the other operation finishes."),
    "TIMEOUT": ("timeout", "The query exceeded its execution time budget."),
    "CANCELLED": ("cancelled", "The query was cancelled."),
}


class Failure(Exception):
    def __init__(self, code: str):
        super().__init__(code)
        self.code = code


def elapsed(started: float) -> float:
    return round(max(0.0, monotonic() - started) * 1000, 3)


def failure(code: str, started: float) -> Execution:
    status, message = ERRORS[code]
    return Execution(status, code, message, elapsed(started))
