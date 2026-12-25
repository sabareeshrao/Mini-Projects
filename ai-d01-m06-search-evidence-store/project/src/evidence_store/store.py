from dataclasses import asdict, dataclass
from urllib.parse import urlsplit, urlunsplit

from source_catalog.records import SourceRecord
from web_search_tool.search import SearchHit, validate_url


MIN_SNIPPET = 20
MAX_PER_DOMAIN = 2


@dataclass(frozen=True)
class Evidence:
    id: str
    source_id: int
    title: str
    url: str
    snippet: str


def canonical_url(url: str) -> tuple[str, str]:
    validate_url(url)
    parts = urlsplit(url)
    host = parts.hostname.lower().rstrip(".")
    if not host:
        raise ValueError("invalid_url")
    netloc = f"[{host}]" if ":" in host else host
    if parts.port is not None and (parts.scheme, parts.port) not in (
        ("http", 80), ("https", 443)
    ):
        netloc += f":{parts.port}"
    return urlunsplit((parts.scheme, netloc, parts.path or "/", parts.query, "")), host


class EvidenceStore:
    def __init__(self) -> None:
        self._evidence: dict[str, Evidence] = {}
        self._sources: dict[int, SourceRecord] = {}
        self._urls: dict[str, str] = {}
        self._domains: dict[str, int] = {}
        self._claims: dict[str, str] = {}

    def ingest(self, hits: list[object]) -> dict[str, int]:
        counts = dict(accepted=0, malformed=0, short=0, duplicate=0, domain_cap=0)
        for hit in hits:
            if not isinstance(hit, SearchHit) or not all(
                isinstance(value, str) for value in (hit.title, hit.url, hit.snippet)
            ) or not hit.title.strip():
                counts["malformed"] += 1
                continue
            if len(hit.snippet.strip()) < MIN_SNIPPET:
                counts["short"] += 1
                continue
            try:
                key, host = canonical_url(hit.url)
            except ValueError:
                counts["malformed"] += 1
                continue
            if key in self._urls:
                counts["duplicate"] += 1
                continue
            if self._domains.get(host, 0) >= MAX_PER_DOMAIN:
                counts["domain_cap"] += 1
                continue
            number = len(self._sources) + 1
            evidence_id = f"E{number}"
            self._sources[number] = SourceRecord(str(number), hit.title, (), hit.url)
            self._evidence[evidence_id] = Evidence(
                evidence_id, number, hit.title, hit.url, hit.snippet
            )
            self._urls[key] = evidence_id
            self._domains[host] = self._domains.get(host, 0) + 1
            counts["accepted"] += 1
        return counts

    def link_claim(self, claim_id: str, evidence_id: str) -> int:
        if not isinstance(claim_id, str) or not claim_id.strip():
            raise ValueError("invalid_claim_id")
        if not isinstance(evidence_id, str) or evidence_id not in self._evidence:
            raise ValueError("unknown_evidence_id")
        if claim_id in self._claims and self._claims[claim_id] != evidence_id:
            raise ValueError("conflicting_claim_mapping")
        self._claims[claim_id] = evidence_id
        return self._evidence[evidence_id].source_id

    def snapshot(self) -> dict:
        return {
            "evidence": [asdict(item) for item in self._evidence.values()],
            "sources": {number: {"title": item.title, "url": item.url}
                        for number, item in self._sources.items()},
            "claim_to_source": {claim: self._evidence[eid].source_id
                                for claim, eid in self._claims.items()},
        }
