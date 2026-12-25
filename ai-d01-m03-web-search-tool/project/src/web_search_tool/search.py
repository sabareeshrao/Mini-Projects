from dataclasses import dataclass
from typing import Protocol
from urllib.parse import urlsplit

from http_json_client.client import Attempt, ClientError


@dataclass(frozen=True)
class SearchHit:
    title: str
    url: str
    snippet: str


class SearchProvider(Protocol):
    def fetch(self, query: str, limit: int) -> tuple[object, tuple[Attempt, ...]]: ...


def validate_url(value: str) -> None:
    try:
        parts = urlsplit(value)
        port = parts.port
    except ValueError:
        raise ValueError("invalid_url") from None
    if (parts.scheme not in ("http", "https") or not parts.hostname
            or parts.username is not None or parts.password is not None
            or any(c.isspace() or ord(c) < 32 or c == "\\" for c in value)
            or port == 0):
        raise ValueError("invalid_url")


def normalize(raw: object, limit: int) -> list[SearchHit]:
    if not isinstance(raw, dict) or not isinstance(raw.get("results"), list):
        raise ValueError("invalid_results")
    hits = []
    for item in raw["results"][:limit]:
        if not isinstance(item, dict):
            raise ValueError("invalid_results")
        fields = [item.get(key) for key in ("title", "url", "content")]
        if not all(isinstance(value, str) and value.strip() for value in fields):
            raise ValueError("invalid_results")
        title, url, snippet = (value.strip() for value in fields)
        validate_url(url)
        hits.append(SearchHit(title, url, snippet))
    return hits


def search(query: str, provider: SearchProvider, limit: int = 5):
    if not isinstance(query, str) or not query.strip() or len(query.strip()) > 400:
        raise ClientError("invalid_query", [])
    if type(limit) is not int or not 1 <= limit <= 5:
        raise ClientError("invalid_limit", [])
    raw, trace = provider.fetch(query.strip(), limit)
    try:
        return normalize(raw, limit), trace
    except ValueError as exc:
        raise ClientError(str(exc), list(trace)) from None
