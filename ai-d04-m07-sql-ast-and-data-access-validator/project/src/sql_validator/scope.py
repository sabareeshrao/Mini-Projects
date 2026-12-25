from sqlglot import exp
from sqlglot.optimizer.scope import Scope, traverse_scope

from .policy import ALLOWED, Denied


def check_ctes(tree: exp.Select) -> None:
    names: set[str] = set()
    physical = {table.lower() for table in ALLOWED}
    for cte in tree.find_all(exp.CTE):
        name = cte.alias
        if not name or name in names or name in physical:
            raise Denied("CTE", "Use distinct CTE names that do not shadow approved tables.")
        names.add(name)


def output_names(scope: Scope) -> frozenset[str]:
    names = []
    for item in scope.expression.expressions:
        name = item.alias if type(item) is exp.Alias else item.name if type(item) is exp.Column else ""
        if not name or name in names:
            raise Denied("CTE", "Give each derived SELECT output a distinct explicit name.")
        names.append(name)
    return frozenset(names)


def source_columns(scope: Scope, schema: dict, outputs: dict, seen_tables: set, physical: set) -> dict:
    sources = {}
    for alias, (node, source) in scope.selected_sources.items():
        if not alias or alias in sources:
            raise Denied("ACCESS", "Use distinct explicit names for query sources.")
        if type(node) is exp.Table:
            seen_tables.add(id(node))
        if type(source) is exp.Table:
            name = source.name
            if name not in schema:
                raise Denied("TABLE", "Use only tables authorized for this request.")
            sources[alias] = schema[name]
            physical.add(name)
        elif isinstance(source, Scope) and id(source) in outputs:
            sources[alias] = outputs[id(source)]
        else:
            raise Denied("ACCESS", "Use resolvable named SELECT sources.")
    return sources


def order_alias(column: exp.Column, scope: Scope) -> bool:
    parent = column.parent
    if type(parent) is not exp.Ordered or parent.parent is not scope.expression.args.get("order"):
        return False
    names = [item.alias_or_name for item in scope.expression.expressions]
    explicit = [item.alias for item in scope.expression.expressions if type(item) is exp.Alias]
    return not column.table and column.name in explicit and names.count(column.name) == 1


def authorize_column(column: exp.Column, scope: Scope, sources: dict) -> None:
    if column.table:
        if column.table not in sources or column.name not in sources[column.table]:
            raise Denied("COLUMN", "Use a known source alias and an authorized column.")
        return
    if order_alias(column, scope):
        return
    matches = [alias for alias, columns in sources.items() if column.name in columns]
    if len(matches) != 1:
        raise Denied("COLUMN", "Name an authorized column with an unambiguous source qualifier.")
    column.set("table", exp.to_identifier(matches[0], quoted=True))


def authorize_tree(tree: exp.Select, schema: dict) -> tuple[str, ...]:
    check_ctes(tree)
    scopes = list(traverse_scope(tree))
    if {id(s.expression) for s in scopes} != {id(n) for n in tree.find_all(exp.Select)}:
        raise Denied("ACCESS", "Use only independently resolvable SELECT scopes.")
    outputs: dict = {}
    seen_tables: set = set()
    seen_columns: set = set()
    physical: set[str] = set()
    for scope in scopes:
        sources = source_columns(scope, schema, outputs, seen_tables, physical)
        for column in scope.find_all(exp.Column):
            authorize_column(column, scope, sources)
            seen_columns.add(id(column))
        if scope.is_cte or scope.is_derived_table:
            outputs[id(scope)] = output_names(scope)
    if seen_tables != {id(n) for n in tree.find_all(exp.Table)}:
        raise Denied("ACCESS", "Every table reference must resolve to an approved source.")
    if seen_columns != {id(n) for n in tree.find_all(exp.Column)}:
        raise Denied("ACCESS", "Every column reference must resolve in its SELECT scope.")
    return tuple(sorted(physical))
