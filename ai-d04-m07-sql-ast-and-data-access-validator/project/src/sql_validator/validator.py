from sqlglot import exp, ErrorLevel
from sqlglot.errors import SqlglotError
from sql_draft.generator import Generation
from sql_draft.schema import SQLDraft
from sql_clarify.state import Session

from .ast import parse_one, guard_tree, integer_bound
from .scope import authorize_tree
from .policy import ALLOWED, Denied, MAX_LIMIT, allowed_schema

from .contract import Validation


def rejected(code: str, message: str) -> Validation:
    return Validation(False, code, message, None)


def inspect(sql: str, schema: dict) -> tuple[exp.Select, tuple[str, ...]]:
    tree = parse_one(sql)
    guard_tree(tree)
    for select in tree.find_all(exp.Select):
        if not select.expressions or (select.args.get("joins") and not select.args.get("from_")):
            raise Denied("SYNTAX", "Provide a SELECT projection and named join sources.")
        if select.args.get("offset") is not None and select.args.get("limit") is None:
            raise Denied("LIMIT", "Use LIMIT with OFFSET.")
    tables = authorize_tree(tree, schema)
    return tree, tables


def cap_outer(tree: exp.Select) -> int:
    existing = tree.args.get("limit")
    limit = MAX_LIMIT if existing is None else min(MAX_LIMIT, integer_bound(existing))
    tree.set("limit", exp.Limit(expression=exp.Literal.number(limit)))
    return limit


def validate_sql(sql: str, selected_tables: tuple[str, ...] | None = None) -> Validation:
    try:
        schema = allowed_schema(selected_tables)
        tree, tables = inspect(sql, schema)
        limit = cap_outer(tree)
        rendered = tree.sql(dialect="sqlite", unsupported_level=ErrorLevel.RAISE)
        final_tree, final_tables = inspect(rendered, schema)
        final_limit = final_tree.args.get("limit")
        if final_limit is None or not 0 <= limit <= MAX_LIMIT or integer_bound(final_limit) != limit or final_tables != tables:
            raise Denied("REWRITE", "The bounded SQL could not be revalidated.")
        if final_tree.sql(dialect="sqlite", unsupported_level=ErrorLevel.RAISE) != rendered:
            raise Denied("REWRITE", "The bounded SQL did not round-trip safely.")
        canonical = {name.lower(): name for name in ALLOWED}
        return Validation(True, "OK", "Authorized bounded SELECT; not executed.", rendered,
                          tuple(sorted(canonical[t] for t in tables)), limit)
    except Denied as exc:
        return rejected(exc.code, str(exc))
    except (SqlglotError, ValueError, RecursionError, TypeError, AttributeError, KeyError, IndexError):
        return rejected("SYNTAX", "Simplify the SQL to supported, resolvable SQLite SELECT syntax.")


def validate_generation(generation: Generation, selected_tables: tuple[str, ...]) -> Validation:
    if type(generation) is not Generation or generation.status != "draft":
        return rejected("PENDING", "Resolve clarification before validating a completed draft.")
    if type(generation.draft) is not SQLDraft or generation.draft.needs_clarification or generation.draft.sql is None:
        return rejected("PENDING", "Resolve clarification before validating a completed draft.")
    try:
        expected = allowed_schema(selected_tables)
        if selected_tables is None or not isinstance(generation.selected_tables, tuple) or allowed_schema(generation.selected_tables) != expected:
            return rejected("POLICY", "Use the trusted schema selection for this draft.")
    except Denied as exc:
        return rejected(exc.code, str(exc))
    return validate_sql(generation.draft.sql, selected_tables)


def validate_session(session: Session, selected_tables: tuple[str, ...]) -> Validation:
    if type(session) is not Session or session.status != "draft" or session.generation is None:
        return rejected("PENDING", "Resolve the pending question before SQL validation.")
    return validate_generation(session.generation, selected_tables)
