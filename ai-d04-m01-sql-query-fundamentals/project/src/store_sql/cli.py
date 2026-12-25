import argparse
import json
import sqlite3
import sys
from dataclasses import asdict
from pathlib import Path

from .database import initialize, run_query
from .queries import QUERIES


def main() -> int:
    parser = argparse.ArgumentParser(description="Explore a tiny SQLite store.")
    actions = parser.add_subparsers(dest="action", required=True)
    init = actions.add_parser("init")
    init.add_argument("db", type=Path)
    query = actions.add_parser("query")
    query.add_argument("db", type=Path)
    query.add_argument("name", choices=QUERIES)
    query.add_argument("params", nargs="*")
    args = parser.parse_args()
    try:
        if args.action == "init":
            initialize(args.db)
            print("Created synthetic store database.")
        else:
            result = run_query(args.db, args.name, tuple(args.params))
            print(json.dumps(asdict(result)))
    except (OSError, ValueError, sqlite3.Error) as error:
        print(f"Error: {error}", file=sys.stderr)
        return 1
    return 0
