import argparse
import json
import sys
from pathlib import Path

from .messages import load_history
from .provider import FixtureClient, run_prompt
from .settings import Settings


def main() -> int:
    parser = argparse.ArgumentParser(description="Compare local fixture prompts.")
    parser.add_argument("--topic", required=True)
    parser.add_argument("--history", type=Path, required=True)
    parser.add_argument("--template", choices=["beginner", "brief", "both"], default="both")
    parser.add_argument("--model", required=True)
    parser.add_argument("--max-output-tokens", type=int, default=24)
    parser.add_argument("--context-budget", type=int, default=80)
    parser.add_argument("--temperature", type=float)
    args = parser.parse_args()
    settings = Settings(args.model, args.max_output_tokens, args.context_budget, args.temperature)
    try:
        history = load_history(args.history)
        names = ["beginner", "brief"] if args.template == "both" else [args.template]
        client = FixtureClient()
        results = [run_prompt(client, settings, name, args.topic, history) for name in names]
        print(json.dumps(results, ensure_ascii=False, indent=2))
        return 0
    except (OSError, ValueError) as error:
        print(f"Error: {error}", file=sys.stderr)
        return 1
