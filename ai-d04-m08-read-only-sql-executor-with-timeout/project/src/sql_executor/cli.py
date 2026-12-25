import argparse
import json
from pathlib import Path

from .budget import MAX_SECONDS
from .executor import execute_sql


def main() -> int:
    parser = argparse.ArgumentParser(description="Validate and execute a bounded read-only SQLite SELECT.")
    parser.add_argument("database", type=Path)
    parser.add_argument("sql")
    parser.add_argument("--table", action="append")
    parser.add_argument("--timeout-seconds", type=float, default=MAX_SECONDS)
    args = parser.parse_args()
    selected = tuple(args.table) if args.table is not None else None
    result = execute_sql(args.database, args.sql, selected, timeout_seconds=args.timeout_seconds)
    print(json.dumps(result.to_dict(), indent=2, allow_nan=False))
    return 0 if result.status == "ok" else 1
