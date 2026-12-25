import argparse
import json

from web_search_tool.providers import HttpSearchProvider, fake_client
from web_search_tool.search import SearchHit, search

from .store import EvidenceStore


def sample_hits() -> list[SearchHit]:
    return [
        SearchHit("Overview", "https://docs.example/index", "Fixture: indexes organize vectors for search."),
        SearchHit("Repeated", "https://DOCS.example:443/index#top", "Fixture: duplicate URL with a fragment."),
        SearchHit("Short", "https://other.example/short", "Tiny."),
        SearchHit("Methods", "https://docs.example/methods", "Fixture: similarity methods compare vector distances."),
        SearchHit("Third", "https://docs.example/third", "Fixture: third hit on the same domain."),
        SearchHit("Retrieval", "https://research.example/retrieval", "Fixture: retrieval selects matching records."),
        SearchHit("Malformed", "file:///private.txt", "Fixture: this URL must never become a source."),
    ]


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Offline search evidence registry")
    parser.add_argument("--case", choices=("seven", "search", "empty"), default="seven")
    args = parser.parse_args(argv)
    if args.case == "seven":
        hits = sample_hits()
    else:
        with fake_client("empty" if args.case == "empty" else "ok") as client:
            hits, _ = search("vector index", HttpSearchProvider(client))
    store = EvidenceStore()
    first = store.ingest(hits)
    repeat = store.ingest(hits)
    if first["accepted"]:
        store.link_claim("claim-1", "E1")
    print(json.dumps({"mode": "OFFLINE FIXTURE", "first": first, "repeat": repeat,
                      **store.snapshot()}, ensure_ascii=False, indent=2))
    return 0
