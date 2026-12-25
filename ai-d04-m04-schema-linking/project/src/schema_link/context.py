import json
from contextlib import closing
from dataclasses import asdict
from pathlib import Path

from business_glossary.catalog import load_catalog, tokens
from business_glossary.lookup import lookup
from chinook_gold.database import latest_date
from store_sql.database import open_readonly

from .policy import MAX_QUESTION_BYTES, MAX_CONTEXT_BYTES
from .schema import discover_tables, discover_joins, table_context
from .selection import required_tables, parse_selection, plan


RESTRICTED_WORDS = {"email", "emails", "phone", "phones", "fax", "address", "addresses",
                    "postalcode", "firstname", "lastname", "company", "companies",
                    "city", "state", "employee", "employees", "composer", "supportrepid",
                    "billingaddress", "billingcity", "billingstate", "billingpostalcode"}
RESTRICTED_PHRASES = ("first name", "last name", "customer name", "postal code", "support rep")


def asks_restricted(question: str) -> bool:
    words = tokens(question)
    text = " " + " ".join(words) + " "
    return bool(set(words) & RESTRICTED_WORDS or any(f" {phrase} " in text for phrase in RESTRICTED_PHRASES))


def bounded(payload: dict) -> dict:
    if len(json.dumps(payload, ensure_ascii=True).encode("utf-8")) > MAX_CONTEXT_BYTES:
        raise ValueError("Schema context exceeds its byte limit.")
    return payload


def discover(conn) -> tuple[list[str], list, str]:
    available = discover_tables(conn)
    if "Invoice" not in available:
        raise ValueError("Required date-anchor table is missing.")
    return available, discover_joins(conn, available), latest_date(conn)


def discover_database(path: Path) -> dict:
    with closing(open_readonly(path)) as conn:
        conn.execute("BEGIN")
        available, joins, anchor = discover(conn)
        return bounded({"available_tables": available, "latest_date": anchor,
                        "joins": [asdict(join) for join in joins]})


def empty_context(status: str, message: str, anchor=None, matches=None, clarifications=None) -> dict:
    return {"status": status, "message": message, "latest_date": anchor, "selection_mode": None,
            "proposed_tables": [], "required_tables": [], "selected_tables": [], "added_bridges": [],
            "joins": [], "tables": [], "glossary": matches or [], "clarifications": clarifications or []}


def project_definitions(matches: list[dict], selected: set[str]) -> list[dict]:
    return [{**item, "dependencies": [name for name in item["dependencies"]
                                      if name.split(".", 1)[0] in selected]}
            for item in matches]


def build_context(path: Path, question: str, selection_json: str | None = None) -> dict:
    if not isinstance(question, str) or not question.strip() or len(question.encode("utf-8")) > MAX_QUESTION_BYTES:
        raise ValueError("Question must be nonempty and within the byte limit.")
    if asks_restricted(question):
        return bounded(empty_context("restricted", "Requested context is not authorized."))
    with closing(open_readonly(path)) as conn:
        conn.execute("BEGIN")
        available, joins, anchor = discover(conn)
        glossary = lookup(load_catalog(), question, anchor)
        if glossary["status"] != "matched":
            if selection_json is not None:
                raise ValueError("Cannot select tables until a metric is matched.")
            return bounded(empty_context(glossary["status"], glossary["message"], anchor,
                                         [], glossary["clarifications"]))
        matches = glossary["matches"]
        required = required_tables(matches, question)
        mode = "provided_json" if selection_json is not None else "deterministic"
        raw = selection_json if selection_json is not None else json.dumps({"tables": sorted(required)})
        selection = parse_selection(raw)
        chosen = plan(selection, required, available, joins)
        selected = set(chosen["selected_tables"])
        selected_joins = [join for join in joins if join.table in selected and join.target in selected]
        tables = [table_context(conn, table, available, selected_joins) for table in sorted(selected)]
        return bounded({"status": "linked", "message": "Authorized context only; SQL not generated.",
                        "latest_date": anchor, "selection_mode": mode, **chosen,
                        "joins": [asdict(join) for join in selected_joins], "tables": tables,
                        "glossary": project_definitions(matches, selected), "clarifications": []})
