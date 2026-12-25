import json

from sqlglot import exp, parse_one
from schema_link.policy import ALLOWED
from sql_draft.prompt import MAX_MESSAGE_BYTES, build_messages
from sql_validator.contract import Validation

HINTS = {
    "COLUMN": "Use only listed columns; qualify each with its source.",
    "TABLE": "Use only the selected tables and listed joins.",
    "SYNTAX": "Use a simpler supported SQLite SELECT.",
    "JOIN": "Use explicit approved JOIN keys and ON conditions.",
    "DRAFT_INVALID": "Return a complete JSON object matching the supplied draft schema.",
    "DATABASE": "Simplify expressions and use supported SQLite aggregate semantics.",
    "TIMEOUT": "Reduce costly joins and intermediate work; preserve the metric.",
    "RESULT_SIZE": "Return smaller explicit projections without changing the metric.",
    "RESULT_LIMIT": "Use a supported bounded result.",
    "VALIDATION": "Use a single supported SELECT with approved columns and functions.",
}

OTHER_VALIDATION = frozenset({
    "ACCESS", "COMMENT", "COMPLEXITY", "CTE", "IDENTIFIER",
    "INPUT", "LIMIT", "REWRITE", "STATEMENT", "UNSUPPORTED", "WILDCARD",
})


def validation_feedback(code: str) -> str | None:
    return code if code in HINTS else "VALIDATION" if code in OTHER_VALIDATION else None


def messages_for(question: str, context: dict, feedback: str | None):
    messages = build_messages(question, context)
    if feedback is not None:
        data = json.loads(messages[-1]["content"])
        data["repair"] = {"code": feedback, "hint": HINTS[feedback]}
        messages[-1]["content"] = json.dumps(data, ensure_ascii=True)
        messages[0]["content"] += " Repair using the hint; preserve the question and selected schema."
    if len(json.dumps(messages).encode("utf-8")) > MAX_MESSAGE_BYTES:
        raise ValueError("Prompt exceeds the byte bound.")
    return messages


KNOWN_NAMES = {name.lower() for name in ALLOWED}
KNOWN_NAMES.update(col.lower() for cols in ALLOWED.values() for col in cols)


def safe_preview(approval: Validation) -> str:
    if not approval.allowed or not approval.sql:
        raise ValueError("Preview requires approval.")
    aliases = {}
    tree = parse_one(approval.sql, read="sqlite")
    for node in tree.walk():
        if isinstance(node, exp.Literal):
            node.replace(exp.Placeholder())
        elif isinstance(node, exp.Identifier) and node.name.lower() not in KNOWN_NAMES:
            node.set("this", aliases.setdefault(node.name, f"alias_{len(aliases) + 1}"))
    return tree.sql(dialect="sqlite")
