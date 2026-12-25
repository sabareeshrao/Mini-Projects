import argparse
import asyncio
import json

from research_graph.graph import json_ready

from .fixture import CASES, QUESTION, fixture_components
from .graph import DEFAULT_RECURSION_LIMIT, run_loop


def main() -> int:
    parser = argparse.ArgumentParser(description="Run a bounded local research reflection loop.")
    parser.add_argument("--case", choices=CASES, default="recover")
    parser.add_argument("--limit", type=int, default=2)
    parser.add_argument("--recursion-limit", type=int, default=DEFAULT_RECURSION_LIMIT)
    args = parser.parse_args()
    try:
        result = asyncio.run(run_loop(QUESTION, *fixture_components(args.case),
                                      limit=args.limit, recursion_limit=args.recursion_limit))
    except ValueError as exc:
        parser.error(str(exc))
    print(json.dumps({"mode": "OFFLINE FIXTURE", **json_ready(result)}))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
