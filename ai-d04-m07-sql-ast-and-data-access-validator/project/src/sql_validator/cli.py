import argparse
import json

from .validator import validate_sql


def main() -> int:
    parser = argparse.ArgumentParser(description="Validate one bounded SQLite SELECT without execution.")
    parser.add_argument("sql")
    parser.add_argument("--table", action="append", help="Narrow the trusted allowed table selection.")
    args = parser.parse_args()
    selected = tuple(args.table) if args.table is not None else None
    result = validate_sql(args.sql, selected)
    print(json.dumps(result.to_dict(), indent=2))
    return 0 if result.allowed else 1
