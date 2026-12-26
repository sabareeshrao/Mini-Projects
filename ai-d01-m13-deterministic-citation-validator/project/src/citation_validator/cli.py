"""Demonstrate real upstream packages using offline fixtures."""
import argparse
import asyncio
import json
from dataclasses import asdict
from cited_report.contracts import numbered_registry
from cited_report.fixture import FixtureWriter, research_fixture
from cited_report.writer import report_from_state
from evidence_store.store import EvidenceStore
from web_search_tool.search import SearchHit
from .validator import registry_from_store, validate


def demo():
    store = EvidenceStore()
    store.ingest([SearchHit("Local fixture", "https://fixture.example/one",
                            "This synthetic snippet contains one example claim.")])
    return "Claim [1]. Unsupported sentence. Another [99].", registry_from_store(store)


async def upstream(case: str):
    state = await research_fixture("empty" if case == "empty" else "early")
    result = report_from_state(FixtureWriter(), state)
    markdown = result["markdown"]
    if case == "tampered":
        markdown = markdown.replace("[1]", "[99]", 1)
    return markdown, numbered_registry(state["sources"])


def main() -> int:
    parser = argparse.ArgumentParser(description="Validate citation mechanics")
    parser.add_argument("--case", choices=("demo", "writer", "tampered", "empty"),
                        default="demo")
    args = parser.parse_args()
    if args.case == "demo":
        markdown, registry = demo()
        mode = "plain"
    else:
        markdown, registry = asyncio.run(upstream(args.case))
        mode = "writer"
    result = validate(markdown, registry, mode=mode)
    print(json.dumps({"valid": result.valid, **asdict(result)}, indent=2))
    return 0 if result.valid else 1


if __name__ == "__main__":
    raise SystemExit(main())
