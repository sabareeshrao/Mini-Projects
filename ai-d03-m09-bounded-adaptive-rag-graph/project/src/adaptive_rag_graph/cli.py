import argparse
import json
import os
import sys
from pathlib import Path
from local_retrieval.embeddings import get_embeddings
from local_retrieval.records import RetrievalError, load_chunks
from switchable_llm.adapter import get_llm
from switchable_llm.config import BackendError, load_settings
from web_fallback.cli import open_provider
from web_fallback.policy import parse_allow_web
from .fixture import fixture_adapter, load_cases
from .graph import run_graph
from .state import MAX_MODEL_CALLS, RECURSION_LIMIT


def main() -> int:
    parser = argparse.ArgumentParser(description="Bounded adaptive RAG graph")
    parser.add_argument("question")
    parser.add_argument("--corpus", type=Path, required=True)
    mode = parser.add_mutually_exclusive_group(required=True)
    mode.add_argument("--case")
    mode.add_argument("--live", action="store_true")
    parser.add_argument("--fixtures", type=Path, default=Path("fixtures/cases.jsonl"))
    parser.add_argument("--fixture-embeddings", action="store_true")
    parser.add_argument("--allow-api", action="store_true")
    parser.add_argument("--provider", choices=("fake","tavily"), default="fake")
    parser.add_argument("--recursion-limit", type=int, default=RECURSION_LIMIT)
    parser.add_argument("--model-limit", type=int, default=MAX_MODEL_CALLS)
    parser.add_argument("--trace-only", action="store_true")
    args = parser.parse_args()
    try:
        allow_web = parse_allow_web(os.getenv("ALLOW_WEB"))
        settings = load_settings()
        if args.live and settings.backend == "api" and not args.allow_api:
            raise ValueError("external_chat_denied")
        scenario = None if args.live else load_cases(args.fixtures).get(args.case)
        if not args.live and (scenario is None or scenario["question"] != args.question):
            raise ValueError("invalid_case")
        adapter = get_llm() if args.live else fixture_adapter(scenario)
        embeddings = get_embeddings(fixture=not args.live or args.fixture_embeddings)
        output = run_graph(args.question, load_chunks(args.corpus), adapter, embeddings,
                           lambda: open_provider(args.provider, "ok"), allow_web=allow_web,
                           recursion_limit=args.recursion_limit, model_limit=args.model_limit)
    except (ValueError, OSError, RetrievalError, BackendError):
        print("Error: invalid input, fixture or configuration.", file=sys.stderr)
        return 1
    if args.trace_only:
        output.pop("answer")
    print(json.dumps(output, ensure_ascii=False, indent=2))
    return 0
