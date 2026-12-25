import argparse
import json
import sys
from dataclasses import asdict
from pathlib import Path

from local_retrieval.records import RetrievalError, load_chunks
from switchable_llm.adapter import get_llm
from switchable_llm.config import BackendError, load_settings

from .fixture import fixture_adapter
from .router import route_query


def main() -> int:
    parser = argparse.ArgumentParser(description="Choose a bounded retrieval route.")
    parser.add_argument("question")
    parser.add_argument("--corpus", required=True, type=Path)
    mode = parser.add_mutually_exclusive_group(required=True)
    mode.add_argument("--fixture-labels", type=Path)
    mode.add_argument("--live", action="store_true")
    parser.add_argument("--allow-web", action="store_true")
    parser.add_argument("--allow-api", action="store_true")
    args = parser.parse_args()
    try:
        chunks = load_chunks(args.corpus)
        settings = load_settings()
        if args.live and settings.backend == "api" and not args.allow_api:
            raise ValueError("Live external API requires --allow-api.")
        adapter = get_llm() if args.live else fixture_adapter(args.fixture_labels)
        state = route_query(adapter, args.question, chunks, allow_web=args.allow_web)
    except (ValueError, OSError, RetrievalError, BackendError):
        print("Error: invalid input, configuration or unauthorized live API.", file=sys.stderr)
        return 1
    payload = asdict(state)
    payload["route"] = state.route.model_dump()
    print(json.dumps(payload, ensure_ascii=False, indent=2))
    return 0
