import argparse
import json
import os

from langchain_openai import ChatOpenAI

from .fixtures import CASES, SAMPLES, FixtureModel
from .planner import plan_question


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Validated research question planner")
    parser.add_argument("--sample", choices=tuple(SAMPLES), default="vector-indexes")
    parser.add_argument("--case", choices=CASES, default="valid")
    parser.add_argument("--live", action="store_true")
    parser.add_argument("--fast-model")
    parser.add_argument("--question")
    args = parser.parse_args(argv)
    mode = "LIVE (opt-in)" if args.live else "OFFLINE FIXTURE"
    question = args.question if args.question is not None else SAMPLES[args.sample][0]
    try:
        if args.live:
            if not args.fast_model or not os.environ.get("OPENAI_API_KEY") or args.case != "valid":
                raise ValueError("live_requires_fast_model_and_key")
            try:
                model = ChatOpenAI(model=args.fast_model, max_retries=0, timeout=30, max_tokens=1200)
            except Exception:
                raise ValueError("model_configuration_failed") from None
        else:
            if args.question is not None or args.fast_model:
                raise ValueError("use_live_for_custom_question_or_model")
            model = FixtureModel(args.case)
        plan = plan_question(model, question)
    except ValueError as error:
        print(json.dumps({"mode": mode, "status": "rejected", "error": str(error)}))
        return 1
    print(json.dumps({"mode": mode, "status": "planned", **plan.model_dump()}, indent=2))
    return 0
