import argparse
import asyncio
import os
import sys

from langchain_openai import ChatOpenAI

from .fixture import CASES, FixtureWriter, research_fixture
from .writer import report_from_state


def select_writer(args):
    if args.live:
        if not args.strong_model or not os.environ.get("OPENAI_API_KEY") or args.case in ("empty", "forged"):
            raise ValueError("live_requires_strong_model_key_and_research_case")
        try:
            return ChatOpenAI(model=args.strong_model, max_retries=0, timeout=30, max_tokens=8000)
        except Exception:
            raise ValueError("model_configuration_failed") from None
    if args.strong_model:
        raise ValueError("use_live_for_model_selection")
    return FixtureWriter(forged=args.case == "forged")


def main(argv=None) -> int:
    parser = argparse.ArgumentParser(description="Write a citation-aware research brief from local evidence.")
    parser.add_argument("--case", choices=CASES, default="recover")
    parser.add_argument("--live", action="store_true", help="Send supplied fixture findings to OpenAI for drafting.")
    parser.add_argument("--strong-model", help="Explicitly selected OpenAI writer model; only with --live.")
    args = parser.parse_args(argv)
    try:
        model = select_writer(args)
        state = asyncio.run(research_fixture(args.case))
        result = report_from_state(model, state)
    except ValueError as error:
        print("ERROR: " + str(error), file=sys.stderr)
        return 1
    print("LIVE WRITER / OFFLINE RESEARCH" if args.live else "OFFLINE FIXTURE")
    print(result["markdown"], end="")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
