from contextlib import closing
from dataclasses import asdict
from pathlib import Path

from chinook_gold.database import latest_date
from store_sql.database import open_readonly
from .catalog import Catalog, Definition, Ambiguity, tokens, load_catalog, validate_schema


def phrase_index(catalog: Catalog) -> dict[tuple[str, ...], Definition | Ambiguity]:
    return {tokens(alias): entry
            for entry in (*catalog.definitions, *catalog.ambiguities)
            for alias in entry.aliases}


def match_phrases(catalog: Catalog, question: str) -> list[Definition | Ambiguity]:
    words = tokens(question)
    index = phrase_index(catalog)
    max_width = max(map(len, index), default=0)
    matches, seen = [], set()
    position = 0
    while position < len(words):
        for width in range(min(max_width, len(words) - position), 0, -1):
            entry = index.get(words[position:position + width])
            if entry is not None:
                if entry.id not in seen:
                    matches.append(entry)
                    seen.add(entry.id)
                position += width
                break
        else:
            position += 1
    return matches


def lookup(catalog: Catalog, question: str, anchor: str) -> dict:
    if not question.strip():
        raise ValueError("Question must be nonempty.")
    entries = match_phrases(catalog, question)
    definitions = [entry for entry in entries if isinstance(entry, Definition)]
    ambiguities = [entry for entry in entries if isinstance(entry, Ambiguity)]
    if ambiguities:
        status = "clarify"
        message = "Resolve the listed ambiguities before selecting a metric."
    elif not any(entry.kind == "metric" for entry in definitions):
        status = "unknown"
        message = "No supported metric phrase recognized; specify a defined metric."
    else:
        status = "matched"
        message = "Recognized glossary context only; remaining intent is not validated."
    return {"schema_version": catalog.schema_version, "question": question,
            "status": status, "latest_date": anchor, "message": message,
            "matches": [asdict(item) for item in definitions],
            "clarifications": [asdict(item) for item in ambiguities]}


def lookup_database(db: Path, question: str) -> dict:
    catalog = load_catalog()
    validate_schema(catalog, db)
    with closing(open_readonly(db)) as conn:
        anchor = latest_date(conn)
    return lookup(catalog, question, anchor)
