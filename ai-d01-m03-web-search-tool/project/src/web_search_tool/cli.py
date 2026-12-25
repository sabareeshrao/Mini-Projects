import argparse
import json
import os
import sys
from dataclasses import asdict

from http_json_client.client import ClientError

from .providers import CASES, FIXTURE_QUERY, HttpSearchProvider, fake_client, tavily_client
from .search import search


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Read-only search tool")
    parser.add_argument("--query", default=FIXTURE_QUERY)
    parser.add_argument("--limit", type=int, default=5)
    parser.add_argument("--provider", choices=("fake", "tavily"), default="fake")
    parser.add_argument("--case", choices=CASES)
    args = parser.parse_args(argv)
    if args.provider == "tavily" and args.case is not None:
        parser.error("--case is available only for the fake provider")
    try:
        client = (fake_client(args.case or "ok") if args.provider == "fake"
                  else tavily_client(os.getenv("TAVILY_API_KEY")))
        with client:
            hits, trace = search(args.query, HttpSearchProvider(client), args.limit)
    except ClientError as exc:
        print(json.dumps({"provider": args.provider, "error": exc.category,
                          "trace": [asdict(attempt) for attempt in exc.trace]}, indent=2), file=sys.stderr)
        return 1
    print(json.dumps({"provider": args.provider, "results": [asdict(hit) for hit in hits],
                      "trace": [asdict(attempt) for attempt in trace]}, indent=2))
    return 0
