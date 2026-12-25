from dataclasses import dataclass
from typing import TypedDict


class SourceJSON(TypedDict):
    id: str
    title: str
    tags: list[str]
    url: str | None


@dataclass(frozen=True)
class SourceRecord:
    id: str
    title: str
    tags: tuple[str, ...]
    url: str | None = None


def require_text(value: object, field: str) -> str:
    if not isinstance(value, str) or not value.strip():
        raise ValueError(f"{field} must be nonempty text.")
    return value.strip()


def parse_record(raw: object) -> SourceRecord:
    if not isinstance(raw, dict):
        raise ValueError("Record must be a JSON object.")
    missing = {"id", "title", "tags"} - set(raw)
    if missing:
        raise ValueError(f"Missing required fields: {', '.join(sorted(missing))}.")
    unknown = set(raw) - {"id", "title", "tags", "url"}
    if unknown:
        raise ValueError(f"Unknown fields: {', '.join(sorted(unknown))}.")
    record_id = require_text(raw["id"], "id")
    if record_id != raw["id"]:
        raise ValueError("id must not have surrounding whitespace.")
    title = require_text(raw["title"], "title")
    raw_tags = raw["tags"]
    if not isinstance(raw_tags, list):
        raise ValueError("tags must be a JSON array.")
    seen: set[str] = set()
    tags: list[str] = []
    for value in raw_tags:
        tag = require_text(value, "tag")
        if tag not in seen:
            seen.add(tag)
            tags.append(tag)
    url = raw.get("url")
    if url is not None:
        url = require_text(url, "url")
    return SourceRecord(record_id, title, tuple(tags), url)


def to_json(record: SourceRecord) -> SourceJSON:
    return {
        "id": record.id,
        "title": record.title,
        "tags": list(record.tags),
        "url": record.url,
    }
