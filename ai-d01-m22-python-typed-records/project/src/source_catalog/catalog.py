import json
from pathlib import Path

from .records import SourceRecord, parse_record, to_json


def index_by_id(records: list[SourceRecord]) -> dict[str, SourceRecord]:
    index: dict[str, SourceRecord] = {}
    for record in records:
        if record.id in index:
            raise ValueError(f"Duplicate id: {record.id}.")
        index[record.id] = record
    return index


def parse_catalog(raw: object) -> list[SourceRecord]:
    if not isinstance(raw, list):
        raise ValueError("Catalog must be a JSON array.")
    records: list[SourceRecord] = []
    for number, item in enumerate(raw, start=1):
        try:
            records.append(parse_record(item))
        except ValueError as error:
            raise ValueError(f"Record {number}: {error}") from error
    index_by_id(records)
    return records


def load_catalog(path: Path) -> list[SourceRecord]:
    with path.open(encoding="utf-8") as handle:
        raw = json.load(handle)
    return parse_catalog(raw)


def filter_by_tag(records: list[SourceRecord], tag: str) -> list[SourceRecord]:
    return [record for record in records if tag in record.tags]


def dump_catalog(records: list[SourceRecord]) -> str:
    return json.dumps([to_json(record) for record in records], ensure_ascii=False, indent=2)


def write_catalog(path: Path, text: str) -> None:
    with path.open("x", encoding="utf-8") as handle:
        handle.write(text + "\n")
