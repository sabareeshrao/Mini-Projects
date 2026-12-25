import argparse
import json
import sqlite3
import sys
from pathlib import Path

import yaml
from .lookup import lookup_database


def main() -> int:
    parser = argparse.ArgumentParser(description="Retrieve approved business glossary context.")
    parser.add_argument("db", type=Path)
    parser.add_argument("question")
    args = parser.parse_args()
    try:
        result = lookup_database(args.db, args.question)
        print(json.dumps(result, ensure_ascii=False))
    except (OSError, ValueError, sqlite3.Error, yaml.YAMLError) as error:
        print(f"Error: {error}", file=sys.stderr)
        return 1
    return 0
