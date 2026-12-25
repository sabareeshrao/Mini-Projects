import re
from collections import deque

from pydantic import BaseModel, ConfigDict, Field, ValidationError
from structured_output.schema import LanguageFact
from business_glossary.catalog import tokens

from .policy import ALLOWED, MAX_TABLES, MAX_SELECTION_BYTES
from .schema import Join


class TableSelection(BaseModel):
    model_config = ConfigDict(**LanguageFact.model_config)
    tables: list[str] = Field(min_length=1, max_length=MAX_TABLES)


def parse_selection(raw: str) -> TableSelection:
    if not isinstance(raw, str) or len(raw.encode("utf-8")) > MAX_SELECTION_BYTES:
        raise ValueError("Table selection exceeds its byte limit.")
    try:
        selection = TableSelection.model_validate_json(raw)
    except ValidationError:
        raise ValueError("Invalid table selection JSON.") from None
    if len(set(selection.tables)) != len(selection.tables):
        raise ValueError("Duplicate table selection.")
    return selection


def qualified_refs(text: str) -> set[tuple[str, str]]:
    return set(re.findall(r"([A-Za-z_][A-Za-z0-9_]*)\.([A-Za-z_][A-Za-z0-9_]*)", text))


TIME_WORDS = {"year", "years", "month", "months", "week", "weeks", "day", "days",
              "quarter", "quarters", "recent", "recently", "today", "yesterday", "since", "date"}


def required_tables(matches: list[dict], question: str) -> set[str]:
    required = set()
    for item in matches:
        dependencies = {tuple(name.split(".")) for name in item["dependencies"]}
        refs = qualified_refs(item["formula"]) | qualified_refs(item["date_rule"])
        if not refs or not refs <= dependencies:
            raise ValueError("Glossary formula references are inconsistent.")
        if any(table not in ALLOWED or column not in ALLOWED[table] for table, column in dependencies):
            raise ValueError("Glossary references unauthorized columns.")
        required.update(table for table, _ in refs)
    words = set(tokens(question))
    if "InvoiceLine" in required and (words & TIME_WORDS or any(re.fullmatch(r"20[0-9]{2}", word) for word in words)):
        required.add("Invoice")
    return required


def neighbors(available: list[str], joins: list[Join]) -> dict[str, set[str]]:
    graph = {table: set() for table in available}
    for join in joins:
        graph[join.table].add(join.target)
        graph[join.target].add(join.table)
    return graph


def shortest_path(graph: dict[str, set[str]], starts: set[str], target: str) -> list[str]:
    queue = deque([table] for table in sorted(starts))
    visited = set(starts)
    while queue:
        path = queue.popleft()
        if path[-1] == target:
            return path
        for neighbor in sorted(graph[path[-1]] - visited):
            visited.add(neighbor)
            queue.append([*path, neighbor])
    raise ValueError("No authorized join path connects required tables.")


def connect_roots(required: set[str], available: list[str], joins: list[Join]) -> set[str]:
    if not required or not required <= set(available):
        raise ValueError("Required table is missing or unauthorized.")
    graph = neighbors(available, joins)
    connected = {min(required)}
    for target in sorted(required - connected):
        connected.update(shortest_path(graph, connected, target))
    return connected


def plan(selection: TableSelection, required: set[str], available: list[str], joins: list[Join]) -> dict:
    proposed = set(selection.tables)
    if not proposed <= set(available):
        raise ValueError("Selection contains a missing or unauthorized table.")
    if not required <= proposed:
        raise ValueError("Selection omits a required formula table.")
    selected = connect_roots(required, available, joins)
    if not proposed <= selected or len(selected) > MAX_TABLES:
        raise ValueError("Selection is irrelevant or exceeds the table limit.")
    return {"proposed_tables": sorted(proposed), "required_tables": sorted(required),
            "selected_tables": sorted(selected), "added_bridges": sorted(selected - proposed)}
