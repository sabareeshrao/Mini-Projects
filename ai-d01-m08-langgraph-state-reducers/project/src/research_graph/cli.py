import argparse
import json

from .graph import run_graph


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Offline LangGraph reducer demonstration")
    parser.add_argument("--mode", choices=("reducer", "parallel-plain", "serial-plain"),
                        default="reducer")
    args = parser.parse_args(argv)
    report = run_graph(args.mode)
    print(json.dumps({"mode": args.mode, "data": "OFFLINE FIXTURE", **report},
                     ensure_ascii=False, indent=2))
    return 0 if report["status"] == "completed" else 1
