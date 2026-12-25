import argparse
import json
import sys

from prompt_controls.settings import Settings

from .extractor import extract_fact
from .fixture import FixtureClient, SAMPLE, SCRIPTS


def main() -> int:
    parser = argparse.ArgumentParser(description="Validate a local scripted structured reply.")
    parser.add_argument("--statement", default=SAMPLE)
    parser.add_argument("--case", choices=SCRIPTS, default="valid")
    parser.add_argument("--retry", action="store_true")
    args = parser.parse_args()
    try:
        settings = Settings("fixture-fixed", 64, 256)
        fact, attempts = extract_fact(FixtureClient(args.case), args.statement, settings, 2 if args.retry else 1)
    except ValueError as error:
        print(f"Error: {error}", file=sys.stderr)
        return 1
    print(json.dumps({"mode": "FIXTURE (not an LLM)", "attempts": attempts, "fact": fact.model_dump()}, indent=2))
    return 0
