import argparse
import json
import sys
from dataclasses import asdict

import httpx
from source_catalog.records import parse_record, to_json

from .client import ClientError, echo_item, get_items
from .fixture import CASES, ITEMS, make_transport


def main() -> int:
    parser = argparse.ArgumentParser(description="Exercise a local HTTP transport fixture.")
    parser.add_argument("--case", choices=sorted(CASES), default="ok")
    parser.add_argument("--query", default="rag")
    parser.add_argument("--post", action="store_true")
    args = parser.parse_args()
    try:
        with httpx.Client(base_url="https://fixture.invalid", transport=make_transport(args.case),
                          timeout=0.25, trust_env=False) as client:
            if args.post:
                item, trace = echo_item(client, parse_record(ITEMS[0]))
                data = to_json(item)
            else:
                records, trace = get_items(client, args.query)
                data = [to_json(item) for item in records]
    except ClientError as error:
        print(json.dumps({"mode": "LOCAL HTTP FIXTURE", "error": error.category,
                          "trace": [asdict(entry) for entry in error.trace]}, indent=2), file=sys.stderr)
        return 1
    print(json.dumps({"mode": "LOCAL HTTP FIXTURE", "data": data,
                      "trace": [asdict(entry) for entry in trace]}, indent=2))
    return 0
