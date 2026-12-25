import argparse
import json
import sys
from dataclasses import asdict
from pathlib import Path

from .extract import extract
from .fixtures import generate


def main() -> int:
    parser = argparse.ArgumentParser(description="Extract local resume evidence.")
    commands = parser.add_subparsers(dest="command", required=True)
    fixtures = commands.add_parser("generate")
    fixtures.add_argument("profiles", type=Path)
    fixtures.add_argument("folder", type=Path)
    inspect = commands.add_parser("inspect")
    inspect.add_argument("file", type=Path)
    args = parser.parse_args()
    try:
        if args.command == "generate":
            count = generate(args.profiles, args.folder)
            print(f"Generated {count} synthetic resumes and 5 edge cases.")
            return 0
        result = extract(args.file)
        print(json.dumps(asdict(result), ensure_ascii=False, indent=2))
        return 1 if result.status == "invalid" else 0
    except (OSError, ValueError):
        print("Error: Cannot generate local fixtures.", file=sys.stderr)
        return 1
