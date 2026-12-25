import argparse
import json
from pathlib import Path
from sql_draft.provider import OllamaClient
from .fixture import SCRIPTS, ScriptedProvider
from .graph import run


def main() -> int:
    parser = argparse.ArgumentParser(description="Run bounded guarded SQL self-correction.")
    parser.add_argument("database", type=Path)
    parser.add_argument("question")
    parser.add_argument("--choice")
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--case", choices=[*SCRIPTS, "resolved"], default="clean")
    mode.add_argument("--live", action="store_true")
    parser.add_argument("--attempt-limit", type=int, default=3)
    parser.add_argument("--recursion-limit", type=int, default=16)
    parser.add_argument("--timeout", type=float, default=5.0)
    args = parser.parse_args()
    provider = OllamaClient() if args.live else ScriptedProvider(args.case)
    try:
        report = run(args.database, args.question, provider, choice=args.choice,
                     attempt_limit=args.attempt_limit, recursion_limit=args.recursion_limit, timeout=args.timeout)
    except ValueError as exc:
        parser.error(str(exc))
    print(json.dumps({"mode": provider.mode, **report}, indent=2, allow_nan=False))
    return {"ok": 0, "clarification": 2, "failed": 1}[report["status"]]
