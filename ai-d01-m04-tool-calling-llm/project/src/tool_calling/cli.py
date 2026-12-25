import argparse
import json
import sys

from web_search_tool.providers import HttpSearchProvider, fake_client

from .app import run
from .fixture import CASES, SAMPLE, SEARCH_CASES, FixtureModel


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Offline single-call tool application")
    parser.add_argument("--case", choices=CASES, default="search")
    parser.add_argument("--prompt", default=SAMPLE)
    args = parser.parse_args(argv)
    with fake_client(SEARCH_CASES.get(args.case, "ok")) as client:
        report = run(FixtureModel(args.case), HttpSearchProvider(client), args.prompt)
    ok = report["status"] == "answered"
    print(json.dumps(report, indent=2), file=sys.stdout if ok else sys.stderr)
    return 0 if ok else 1
