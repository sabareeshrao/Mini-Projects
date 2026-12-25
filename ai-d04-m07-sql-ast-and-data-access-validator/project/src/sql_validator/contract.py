from dataclasses import dataclass, asdict


@dataclass(frozen=True)
class Validation:
    allowed: bool
    code: str
    message: str
    sql: str | None
    tables: tuple[str, ...] = ()
    limit: int | None = None

    def to_dict(self) -> dict:
        return asdict(self)
