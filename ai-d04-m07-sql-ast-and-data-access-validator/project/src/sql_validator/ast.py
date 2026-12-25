import re

import sqlglot
from sqlglot import exp, ErrorLevel, TokenType
from sqlglot.errors import SqlglotError
from sqlglot.dialects.sqlite import SQLite

from .policy import Denied, MAX_SQL_BYTES, MAX_NODES, MAX_DEPTH, MAX_OFFSET


class StrictParser(SQLite.Parser):
    def _warn_unsupported(self) -> None:
        raise Denied("UNSUPPORTED", "Use one supported SQLite SELECT statement.")


def parse_one(sql: str) -> exp.Select:
    if not isinstance(sql, str) or not sql.strip():
        raise Denied("INPUT", "Provide one nonempty SQLite SELECT statement.")
    if len(sql.encode("utf-8")) > MAX_SQL_BYTES or "\x00" in sql:
        raise Denied("INPUT", "Use a smaller SQL statement without NUL characters.")
    try:
        tokens = sqlglot.tokenize(sql, read="sqlite")
        if any(token.comments for token in tokens):
            raise Denied("COMMENT", "Remove SQL comments before validation.")
        separators = [i for i, token in enumerate(tokens) if token.token_type == TokenType.SEMICOLON]
        if separators and separators != [len(tokens) - 1]:
            raise Denied("STATEMENT", "Submit exactly one SELECT statement.")
        statements = StrictParser(dialect=SQLite(), error_level=ErrorLevel.RAISE).parse(tokens, sql)
    except (SqlglotError, RecursionError, ValueError) as exc:
        if isinstance(exc, Denied):
            raise
        raise Denied("SYNTAX", "Provide valid, supported SQLite SELECT syntax.") from None
    if len(statements) != 1 or type(statements[0]) is not exp.Select:
        raise Denied("STATEMENT", "Only one SELECT or WITH SELECT is permitted.")
    return statements[0]


NODE_ARGS = {
    "Select": "expressions from_ joins where group having order distinct limit offset with_",
    "Table": "this alias", "Column": "this table", "TableAlias": "this",
    "From": "this", "Join": "this on kind side", "Alias": "this alias",
    "With": "expressions", "CTE": "this alias", "Subquery": "this alias",
    "Identifier": "this quoted", "Literal": "this is_string", "Star": "",
    "Where": "this", "Group": "expressions", "Having": "this",
    "Order": "expressions", "Ordered": "this desc nulls_first",
    "Limit": "expression", "Offset": "expression", "Distinct": "expressions",
    "And": "this expression", "Or": "this expression", "Not": "this",
    "EQ": "this expression", "NEQ": "this expression", "GT": "this expression",
    "GTE": "this expression", "LT": "this expression", "LTE": "this expression",
    "Add": "this expression", "Sub": "this expression", "Mul": "this expression",
    "Div": "this expression typed safe", "Mod": "this expression", "Neg": "this",
    "Paren": "this", "Null": "", "Boolean": "this",
    "Is": "this expression", "Like": "this expression",
    "Between": "this low high", "In": "this expressions query", "Exists": "this",
    "Case": "this ifs default", "If": "this true false",
    "Count": "this expressions big_int", "Sum": "this", "Avg": "this",
    "Min": "this expressions", "Max": "this expressions", "Round": "this decimals",
    "Cast": "this to", "DataType": "this", "Nullif": "this expression",
    "Coalesce": "this expressions", "Abs": "this",
    "Lower": "this", "Upper": "this", "Length": "this",
    "Substring": "this start length",
    "Date": "this zone expressions", "Datetime": "this expression expressions",
}
NODE_ARGS = {name: frozenset(fields.split()) for name, fields in NODE_ARGS.items()}


def populated(value) -> bool:
    return value is not None and value is not False and value != []


def identifier(node: exp.Identifier) -> None:
    if not re.fullmatch(r"[A-Za-z_][A-Za-z0-9_]{0,63}", node.name):
        raise Denied("IDENTIFIER", "Use simple ASCII table, column and alias names.")
    node.set("this", node.name.lower())
    node.set("quoted", True)


def integer_bound(node: exp.Expression) -> int:
    value = node.args.get("expression")
    if type(value) is not exp.Literal or value.is_string:
        raise Denied("LIMIT", "Use a nonnegative integer literal for LIMIT or OFFSET.")
    if not re.fullmatch(r"[0-9]{1,19}", value.this):
        raise Denied("LIMIT", "Use a nonnegative SQLite integer within range.")
    number = int(value.this)
    if number > 2**63 - 1:
        raise Denied("LIMIT", "Use a nonnegative SQLite integer within range.")
    if type(node) is exp.Offset and number > MAX_OFFSET:
        raise Denied("LIMIT", "Use an offset of at most 10000.")
    return number


def guard_node(node: exp.Expression) -> None:
    fields = NODE_ARGS.get(type(node).__name__)
    if fields is None:
        raise Denied("UNSUPPORTED", "Use only approved SELECT clauses, operators and functions.")
    if any(populated(value) and key not in fields for key, value in node.args.items()):
        raise Denied("UNSUPPORTED", "Remove unsupported SQL modifiers or qualified database names.")
    if node.comments:
        raise Denied("COMMENT", "Remove SQL comments before validation.")
    if type(node) is exp.Identifier:
        identifier(node)
    if type(node) in (exp.Table, exp.Column) and type(node.this) is not exp.Identifier:
        raise Denied("ACCESS", "Use named tables and explicit columns.")
    if type(node) is exp.Star and not (type(node.parent) is exp.Count and node.parent.this is node):
        raise Denied("WILDCARD", "Name approved columns explicitly; only COUNT(*) may use a star.")
    if type(node) is exp.From and type(node.this) not in (exp.Table, exp.Subquery):
        raise Denied("ACCESS", "Use named tables or SELECT subqueries.")
    if type(node) is exp.Join:
        if type(node.this) not in (exp.Table, exp.Subquery) or node.args.get("on") is None:
            raise Denied("JOIN", "Use an explicit JOIN ON condition and named SELECT sources.")
        if not any(node.args["on"].find_all(exp.Column)):
            raise Denied("JOIN", "Use JOIN ON with explicit source column references.")
        if node.args.get("kind") not in (None, "INNER") or node.args.get("side") not in (None, "LEFT"):
            raise Denied("JOIN", "Use INNER JOIN or LEFT JOIN with ON.")
    if type(node) in (exp.CTE, exp.Subquery) and type(node.this) is not exp.Select:
        raise Denied("STATEMENT", "Use SELECT bodies in CTEs and subqueries.")
    if type(node) is exp.DataType and node.this not in {exp.DataType.Type.INT, exp.DataType.Type.FLOAT, exp.DataType.Type.DOUBLE, exp.DataType.Type.TEXT}:
        raise Denied("UNSUPPORTED", "Use INTEGER, REAL or TEXT casts.")
    if type(node) in (exp.Limit, exp.Offset):
        integer_bound(node)


def guard_tree(tree: exp.Select) -> None:
    pending = [(tree, 1)]
    count = 0
    while pending:
        node, depth = pending.pop()
        count += 1
        if count > MAX_NODES or depth > MAX_DEPTH:
            raise Denied("COMPLEXITY", "Simplify the SQL statement before validation.")
        guard_node(node)
        pending.extend((child, depth + 1) for child in node.iter_expressions())
