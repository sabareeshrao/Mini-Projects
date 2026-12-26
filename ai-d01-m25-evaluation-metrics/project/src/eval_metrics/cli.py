"""CLI for versioned JSONL evaluation reports."""
import argparse
import json
import sys
from pathlib import Path
from .dataset import frozen_gold, predictions
from .metrics import evaluate


def main() -> int:
    parser = argparse.ArgumentParser(description="Evaluate one frozen labeled split")
    parser.add_argument("--gold", type=Path, required=True)
    parser.add_argument("--manifest", type=Path, required=True)
    parser.add_argument("--predictions", type=Path, required=True)
    parser.add_argument("--split", choices=("dev", "holdout"), required=True)
    parser.add_argument("--k", type=int, default=2)
    args = parser.parse_args()
    try:
        version, gold = frozen_gold(args.gold, args.manifest)
        predicted = predictions(args.predictions, version)
        report = evaluate(gold, predicted, args.split, args.k)
    except (ValueError, OSError, KeyError) as error:
        print(f"ERROR: {error}", file=sys.stderr)
        return 1
    print(json.dumps({"dataset_version": version, **report}, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
