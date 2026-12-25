import argparse
import json
from pathlib import Path
from .frames import read_sales, read_lookup
from .report import analyze
from .sql_source import load_sql


def main() -> int:
    parser = argparse.ArgumentParser(description="Explore local CSV or guarded SQL fixture rows.")
    inputs = parser.add_mutually_exclusive_group(required=True)
    inputs.add_argument("--csv", type=Path)
    inputs.add_argument("--db", type=Path)
    parser.add_argument("--lookup", type=Path, required=True)
    parser.add_argument("--minimum", type=int, default=0)
    parser.add_argument("--chart", type=Path)
    args = parser.parse_args()
    try:
        frame = read_sales(args.csv) if args.csv else load_sql(args.db)
        lookup = read_lookup(args.lookup)
        unit, source = ("units", "fixture_csv") if args.csv else ("customers", "chinook_brazil_canada")
        result = analyze(frame, lookup, unit=unit, source=source,
                         minimum=args.minimum, chart_path=args.chart)
    except (OSError, ValueError, TypeError) as exc:
        code = str(exc) if isinstance(exc, ValueError) and str(exc).replace("_", "").isalnum() else "invalid_input_or_output"
        print(json.dumps({"status": "error", "code": code}, indent=2))
        return 1
    print(json.dumps({"status": "ok", **result}, indent=2, allow_nan=False))
    return 0
