import json
from dataclasses import dataclass
from pathlib import Path


class RetrievalError(Exception):
    def __init__(self, code: str, message: str):
        super().__init__(message)
        self.code = code


@dataclass(frozen=True)
class Chunk:
    id: str
    file: str
    page: int
    text: str


def parse_chunks(raw: object) -> tuple[Chunk, ...]:
    if not isinstance(raw, list) or not raw:
        raise RetrievalError("invalid_corpus", "Expected a nonempty JSON array.")
    chunks = []
    seen = set()
    for item in raw:
        if not isinstance(item, dict) or set(item) != {"id", "file", "page", "text"}:
            raise RetrievalError("invalid_corpus", "Chunk fields must be id, file, page and text.")
        if any(not isinstance(item[k], str) or not item[k].strip() for k in ("id", "file", "text")):
            raise RetrievalError("invalid_corpus", "Chunk id, file and text must be nonempty.")
        if type(item["page"]) is not int or item["page"] < 1:
            raise RetrievalError("invalid_corpus", "Page must be a positive integer.")
        if item["id"] != item["id"].strip() or item["id"] in seen:
            raise RetrievalError("invalid_corpus", "Chunk IDs must be unique and trimmed.")
        seen.add(item["id"])
        chunks.append(Chunk(**item))
    return tuple(sorted(chunks, key=lambda chunk: chunk.id))


def load_chunks(path: Path) -> tuple[Chunk, ...]:
    try:
        with path.open(encoding="utf-8") as handle:
            raw = json.load(handle)
    except (OSError, ValueError):
        raise RetrievalError("invalid_corpus", "Cannot read the corpus JSON.") from None
    return parse_chunks(raw)
