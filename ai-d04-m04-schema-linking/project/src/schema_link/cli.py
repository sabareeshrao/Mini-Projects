import argparse
import json
import sqlite3
import sys
from pathlib import Path

import yaml
from .context import discover_database, build_context


def main() -> int:
    parser = argparse.ArgumentParser(description="Discover and link authorized Chinook schema context.")
    actions = parser.add_subparsers(dest="action", required=True)
    discover = actions.add_parser("discover")
    discover.add_argument("db", type=Path)
    link = actions.add_parser("link")
    link.add_argument("db", type=Path)
    link.add_argument("question")
    link.add_argument("--selection", help="Optional strict JSON table selection.")
    args = parser.parse_args()
    try:
        if args.action == "discover":
            result = discover_database(args.db)
        else:
            result = build_context(args.db, args.question, args.selection)
        print(json.dumps(result, ensure_ascii=True))
    except ValueError as error:
        print(f"Error: {error}", file=sys.stderr)
        return 1
    except (OSError, sqlite3.Error, yaml.YAMLError):
        print("Error: Schema context unavailable.", file=sys.stderr)
        return 1
    return 0
