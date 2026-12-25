import argparse
import sys
from pathlib import Path

from .catalog import dump_catalog, filter_by_tag, index_by_id, load_catalog, write_catalog


def main() -> int:
    parser = argparse.ArgumentParser(description="Inspect local source records.")
    parser.add_argument("input", type=Path)
    parser.add_argument("--output", type=Path)
    selectors = parser.add_mutually_exclusive_group()
    selectors.add_argument("--tag")
    selectors.add_argument("--id")
    args = parser.parse_args()
    try:
        records = load_catalog(args.input)
        if args.tag is not None:
            records = filter_by_tag(records, args.tag)
        elif args.id is not None:
            record = index_by_id(records).get(args.id)
            records = [] if record is None else [record]
        text = dump_catalog(records)
        if args.output is not None:
            write_catalog(args.output, text)
        print(text)
        return 0
    except (OSError, ValueError) as error:
        print(f"Error: {error}", file=sys.stderr)
        return 1
