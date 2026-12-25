import argparse
import json
from pathlib import Path
from switchable_llm.adapter import Adapter
from switchable_llm.config import Settings, BackendError
from .schema import load_gold, load_predictions
from .clients import FixtureClient, LexicalClient, live_adapter
from .benchmark import evaluate

def main(argv=None) -> int:
    parser = argparse.ArgumentParser(description="Evaluate the actual batch relevance grader.")
    parser.add_argument("--gold", type=Path, default=Path("fixtures/gold.jsonl"))
    parser.add_argument("--predictions", type=Path, default=Path("fixtures/predictions.jsonl"))
    parser.add_argument("--mode", choices=["fixture", "lexical", "live"], default="fixture")
    parser.add_argument("--threshold", type=float, default=0.4)
    parser.add_argument("--local-model")
    parser.add_argument("--allow-api", action="store_true")
    args = parser.parse_args(argv)
    if not 0 < args.threshold <= 1:
        parser.error("Threshold must lie in (0, 1].")
    if args.mode != "live" and (args.allow_api or args.local_model):
        parser.error("API permission and local model selection require live mode.")
    try:
        rows = load_gold(args.gold)
        if args.mode == "fixture":
            client = FixtureClient(load_predictions(args.predictions, {r.id for r in rows}))
            adapter = Adapter(Settings("local", "scripted-fixture"), client, "fixture")
        elif args.mode == "lexical":
            client = LexicalClient(args.threshold)
            adapter = Adapter(Settings("local", f"lexical-overlap:{args.threshold:g}"), client, "lexical")
        else:
            adapter = live_adapter(args.allow_api, args.local_model)
        report = evaluate(rows, adapter)
    except (ValueError, OSError, BackendError) as exc:
        parser.error(str(exc))
    print(json.dumps(report, indent=2, ensure_ascii=False))
    return 0 if report["complete"] and not report["validation_issues"] else 2

if __name__ == "__main__":
    raise SystemExit(main())
