import argparse
import json
import sqlite3
import sys
from contextlib import closing
from dataclasses import asdict
from pathlib import Path

from store_sql.database import open_readonly
from .database import initialize, list_tables, describe_table, latest_date
from .gold import preview_case, write_gold


def main() -> int:
    parser = argparse.ArgumentParser(description="Explore Chinook and execute authored gold cases.")
    actions = parser.add_subparsers(dest="action", required=True)
    for action in ("init", "explore", "schema", "case", "build-gold"):
        sub = actions.add_parser(action)
        sub.add_argument("db", type=Path)
        if action == "schema":
            sub.add_argument("table")
        if action == "case":
            sub.add_argument("case_id")
        if action == "build-gold":
            sub.add_argument("output", type=Path)
    args = parser.parse_args()
    try:
        if args.action == "init":
            initialize(args.db)
            result = {"created": True, "tables": len(list_tables(args.db))}
        elif args.action == "explore":
            with closing(open_readonly(args.db)) as conn:
                result = {"tables": list_tables(args.db), "latest_date": latest_date(conn)}
        elif args.action == "schema":
            result = asdict(describe_table(args.db, args.table))
        elif args.action == "case":
            result = preview_case(args.db, args.case_id)
        else:
            result = write_gold(args.db, args.output)
        print(json.dumps(result, ensure_ascii=False))
    except (OSError, ValueError, sqlite3.Error) as error:
        print(f"Error: {error}", file=sys.stderr)
        return 1
    return 0
