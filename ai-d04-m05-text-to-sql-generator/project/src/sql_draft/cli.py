import argparse
import json
import sqlite3
import sys
from pathlib import Path

from .eval import evaluate
from .fixtures import FixtureClient
from .generator import generate
from .provider import OllamaClient


def main() -> int:
    parser = argparse.ArgumentParser(description="Draft grounded SQL without executing it.")
    sub = parser.add_subparsers(dest="command", required=True)
    one = sub.add_parser("generate")
    one.add_argument("database", type=Path)
    one.add_argument("question")
    one.add_argument("--selection")
    one.add_argument("--live", action="store_true")
    many = sub.add_parser("evaluate")
    many.add_argument("database", type=Path)
    many.add_argument("--live", action="store_true")
    args = parser.parse_args()
    provider = OllamaClient() if args.live else FixtureClient()
    try:
        if args.command == "generate":
            output = generate(args.database, args.question, provider, args.selection).to_dict()
        else:
            output = evaluate(args.database, provider)
    except (OSError, sqlite3.Error, ValueError):
        print("Error: Generation rejected; check question, schema, reply or local model readiness.", file=sys.stderr)
        return 1
    print(json.dumps(output, indent=2))
    return int(args.command == "evaluate" and output["accepted"] != output["total"])
