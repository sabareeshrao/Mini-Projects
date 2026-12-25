import re
from dataclasses import dataclass
from importlib.resources import files
from pathlib import Path

import yaml
from chinook_gold.database import list_tables, describe_table


@dataclass(frozen=True)
class Definition:
    id: str
    kind: str
    aliases: tuple[str, ...]
    description: str
    formula: str
    dependencies: tuple[str, ...]
    date_rule: str


@dataclass(frozen=True)
class Ambiguity:
    id: str
    aliases: tuple[str, ...]
    options: tuple[str, ...]
    question: str


@dataclass(frozen=True)
class Catalog:
    schema_version: int
    definitions: tuple[Definition, ...]
    ambiguities: tuple[Ambiguity, ...]


def tokens(text: str) -> tuple[str, ...]:
    return tuple(re.findall(r"[a-z0-9]+", text.casefold()))


def require_fields(value, fields: set[str]) -> dict:
    if not isinstance(value, dict) or set(value) != fields:
        raise ValueError("Invalid glossary record fields.")
    return value


def require_text(value) -> str:
    if not isinstance(value, str) or not value.strip():
        raise ValueError("Glossary text must be nonempty.")
    return value.strip()


def require_strings(value) -> tuple[str, ...]:
    if not isinstance(value, list) or not value:
        raise ValueError("Glossary lists must be nonempty.")
    return tuple(require_text(item) for item in value)


def read_definition(raw) -> Definition:
    item = require_fields(raw, {"id", "kind", "aliases", "description",
                               "formula", "dependencies", "date_rule"})
    name = require_text(item["id"])
    kind = require_text(item["kind"])
    if not re.fullmatch(r"[a-z][a-z0-9_]*", name) or kind not in {"metric", "dimension"}:
        raise ValueError("Invalid definition ID or kind.")
    dependencies = require_strings(item["dependencies"])
    if any(not re.fullmatch(r"[A-Za-z_][A-Za-z0-9_]*\.[A-Za-z_][A-Za-z0-9_]*", d)
           for d in dependencies):
        raise ValueError("Dependencies must be Table.Column names.")
    return Definition(name, kind, require_strings(item["aliases"]),
                      require_text(item["description"]), require_text(item["formula"]),
                      dependencies, require_text(item["date_rule"]))


def read_ambiguity(raw) -> Ambiguity:
    item = require_fields(raw, {"id", "aliases", "options", "question"})
    name = require_text(item["id"])
    if not re.fullmatch(r"[a-z][a-z0-9_]*", name):
        raise ValueError("Invalid ambiguity ID.")
    return Ambiguity(name, require_strings(item["aliases"]),
                     require_strings(item["options"]), require_text(item["question"]))


def validate_catalog(catalog: Catalog) -> None:
    entries = (*catalog.definitions, *catalog.ambiguities)
    if len({entry.id for entry in entries}) != len(entries):
        raise ValueError("Duplicate glossary ID.")
    metrics = {item.id for item in catalog.definitions if item.kind == "metric"}
    for ambiguity in catalog.ambiguities:
        if len(set(ambiguity.options)) < 2 or not set(ambiguity.options) <= metrics:
            raise ValueError("Invalid ambiguity options.")
    seen = set()
    for entry in entries:
        for alias in entry.aliases:
            phrase = tokens(alias)
            if not phrase or phrase in seen:
                raise ValueError("Empty or duplicate normalized alias.")
            seen.add(phrase)


def parse_catalog(text: str) -> Catalog:
    raw = require_fields(yaml.safe_load(text),
                         {"schema_version", "definitions", "ambiguities"})
    if type(raw["schema_version"]) is not int or raw["schema_version"] != 1:
        raise ValueError("Unsupported glossary schema version.")
    if not isinstance(raw["definitions"], list) or not raw["definitions"]:
        raise ValueError("Definitions must be a nonempty list.")
    if not isinstance(raw["ambiguities"], list):
        raise ValueError("Ambiguities must be a list.")
    catalog = Catalog(1, tuple(map(read_definition, raw["definitions"])),
                      tuple(map(read_ambiguity, raw["ambiguities"])))
    validate_catalog(catalog)
    return catalog


def load_catalog() -> Catalog:
    source = files("business_glossary").joinpath("glossary.yaml")
    return parse_catalog(source.read_text(encoding="utf-8"))


def validate_schema(catalog: Catalog, db: Path) -> None:
    known = set()
    for table in list_tables(db):
        for name, _type, _pk in describe_table(db, table).rows:
            known.add(f"{table}.{name}")
    for definition in catalog.definitions:
        missing = set(definition.dependencies) - known
        if missing:
            raise ValueError(f"Unknown schema dependencies: {', '.join(sorted(missing))}")
