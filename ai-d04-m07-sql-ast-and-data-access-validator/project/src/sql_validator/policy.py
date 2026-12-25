from schema_link.policy import ALLOWED


MAX_SQL_BYTES = 8192
MAX_NODES = 600
MAX_DEPTH = 40
MAX_LIMIT = 200
MAX_OFFSET = 10_000


class Denied(ValueError):
    def __init__(self, code: str, message: str):
        super().__init__(message)
        self.code = code


def allowed_schema(selected: tuple[str, ...] | None) -> dict[str, frozenset[str]]:
    base = {table.lower(): frozenset(c.lower() for c in cols) for table, cols in ALLOWED.items()}
    if selected is None:
        return base
    if not isinstance(selected, tuple) or len(selected) > len(base) or not all(isinstance(t, str) for t in selected):
        raise Denied("POLICY", "Use trusted table names from schema linking.")
    names = tuple(name.lower() for name in selected)
    if len(set(names)) != len(names) or not set(names) <= base.keys():
        raise Denied("POLICY", "Select only distinct authorized tables.")
    return {name: base[name] for name in names}
