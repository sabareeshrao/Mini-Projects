import argparse
import json

from .extract import extract
from .fixture import CASES, QUESTION, FixtureClient, fixture_store


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Offline grounded claim extraction")
    parser.add_argument("--case", choices=CASES, default="valid")
    args = parser.parse_args(argv)
    store = fixture_store(args.case)
    try:
        result = extract(FixtureClient(args.case), QUESTION, store)
    except ValueError as error:
        print(json.dumps({"mode": "OFFLINE FIXTURE", "status": "rejected",
                          "error": str(error), "claim_to_source": store.snapshot()["claim_to_source"]}))
        return 1
    print(json.dumps({"mode": "OFFLINE FIXTURE", **result}, ensure_ascii=False, indent=2))
    return 0
