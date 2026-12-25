import argparse
import json
import os
import sys
from dataclasses import asdict
from pathlib import Path
from adaptive_router.fixture import fixture_adapter as router_fixture
from corrective_retrieval.fixture import fixture_adapter as correction_fixture
from corrective_retrieval.pipeline import corrective_retrieve
from local_retrieval.embeddings import get_embeddings
from local_retrieval.records import RetrievalError, load_chunks
from local_retrieval.retrieval import build_index
from switchable_llm.adapter import get_llm
from switchable_llm.config import BackendError, load_settings
from web_fallback.cli import open_provider
from web_fallback.policy import parse_allow_web
from .fixture import fixture_adapter, load_cases
from .runner import run_pipeline

def main() -> int:
    parser = argparse.ArgumentParser(description="Answer usefulness grader")
    parser.add_argument("question")
    parser.add_argument("--corpus", type=Path, required=True)
    mode = parser.add_mutually_exclusive_group(required=True)
    mode.add_argument("--case")
    mode.add_argument("--live", action="store_true")
    parser.add_argument("--fixtures", type=Path, default=Path("fixtures/cases.jsonl"))
    parser.add_argument("--route-labels", type=Path, default=Path("fixtures/routes.jsonl"))
    parser.add_argument("--correction-cases", type=Path, default=Path("fixtures/corrections.jsonl"))
    parser.add_argument("--fixture-embeddings", action="store_true")
    parser.add_argument("--allow-api", action="store_true")
    parser.add_argument("--provider", choices=("fake", "tavily"), default="fake")
    args = parser.parse_args()
    try:
        allow_web = parse_allow_web(os.getenv("ALLOW_WEB"))
        settings = load_settings()
        if args.live and settings.backend == "api" and not args.allow_api:
            raise ValueError("external_chat_denied")
        scenario = None if args.live else load_cases(args.fixtures).get(args.case)
        if not args.live and (scenario is None or scenario["question"] != args.question):
            raise ValueError("invalid_case")
        chunks = load_chunks(args.corpus)
        router = get_llm() if args.live else router_fixture(args.route_labels)
        judge = router if args.live else fixture_adapter(scenario)
        def correct(question):
            embedder = get_embeddings(fixture=not args.live or args.fixture_embeddings)
            index = build_index(chunks, embedder)
            grader = router if args.live else correction_fixture(args.correction_cases)
            return corrective_retrieve(grader, question, index, embedder)
        draft, result, previous = run_pipeline(args.question, chunks, router, judge, correct,
                                              lambda: open_provider(args.provider, "ok"), allow_web=allow_web)
    except (ValueError, OSError, RetrievalError, BackendError):
        print("Error: invalid input, fixture or configuration.", file=sys.stderr)
        return 1
    payload = asdict(result)
    payload["verdict"] = result.verdict.model_dump() if result.verdict is not None else None
    payload["upstream_candidate"] = draft.answer
    payload["upstream_supported"] = draft.status == "grounded"
    payload["upstream_model_calls"] = draft.model_calls
    payload["previous_rewrite_attempts"] = previous
    print(json.dumps(payload, ensure_ascii=False, indent=2))
    return 0
