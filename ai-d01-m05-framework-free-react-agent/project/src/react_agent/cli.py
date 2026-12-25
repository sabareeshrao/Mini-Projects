import argparse
import json

from web_search_tool.providers import HttpSearchProvider, fake_client

from .agent import MAX_STEPS, run_agent
from .fixture import CASES, SAMPLE, ReActFixture


def print_step(event: dict) -> None:
    print(json.dumps(event, ensure_ascii=False), flush=True)


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Bounded offline ReAct loop")
    parser.add_argument("--case", choices=CASES, default="two-searches")
    parser.add_argument("--prompt", default=SAMPLE)
    parser.add_argument("--max-steps", type=int, choices=range(1, MAX_STEPS + 1), default=MAX_STEPS)
    args = parser.parse_args(argv)
    search_case = "failure" if args.case == "service-error" else "ok"
    with fake_client(search_case) as client:
        report = run_agent(ReActFixture(args.case), HttpSearchProvider(client), args.prompt,
                           args.max_steps, on_step=print_step)
    summary = {key: value for key, value in report.items() if key not in ("trace", "messages")}
    print(json.dumps({"summary": summary}, ensure_ascii=False), flush=True)
    return 0 if report["status"] == "answered" else 1
