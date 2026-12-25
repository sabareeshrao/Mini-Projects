import argparse
import sys
from pathlib import Path

from .config import load_model
from .formatter import format_record


def main() -> int:
    parser = argparse.ArgumentParser(description="Format local prompt records.")
    parser.add_argument("--input", required=True, type=Path)
    parser.add_argument("--config", required=True, type=Path)
    args = parser.parse_args()
    try:
        model = load_model(args.config)
        records = args.input.read_text(encoding="utf-8").splitlines()
    except (OSError, ValueError) as error:
        print(f"Error: {error}", file=sys.stderr)
        return 1
    status = 0
    for number, prompt in enumerate(records, start=1):
        try:
            print(format_record(prompt, model))
        except ValueError as error:
            print(f"Record {number}: {error}", file=sys.stderr)
            status = 1
    return status
