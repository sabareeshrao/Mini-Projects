import argparse
import asyncio
import json

from research_graph.graph import json_ready
from research_graph.state import initial_state
from research_planner.fixtures import FixtureModel, SAMPLES

from .fixture import CASES, fixture_extractor, fixture_search
from .graph import run_parallel


def main() -> int:
    parser = argparse.ArgumentParser(description="Run LangGraph Send with local fixture researchers.")
    parser.add_argument("--case", choices=CASES, default="partial")
    parser.add_argument("--sample", choices=tuple(SAMPLES), default="traffic")
    parser.add_argument("--limit", type=int, default=2)
    args = parser.parse_args()
    state = initial_state(SAMPLES[args.sample][0])
    try:
        result = asyncio.run(run_parallel(state, FixtureModel(), fixture_search(args.case),
                                          fixture_extractor(args.case), limit=args.limit))
    except ValueError as exc:
        parser.error(str(exc))
    print(json.dumps({"mode": "OFFLINE FIXTURE", **json_ready(result)}))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
