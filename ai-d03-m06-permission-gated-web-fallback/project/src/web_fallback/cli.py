import argparse
import json
import os
import sys
from contextlib import contextmanager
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
from web_search_tool.providers import CASES, HttpSearchProvider, fake_client, tavily_client
from .policy import parse_allow_web
from .pipeline import resolve_evidence


@contextmanager
def open_provider(provider: str, case: str):
    client = fake_client(case) if provider == "fake" else tavily_client(os.getenv("TAVILY_API_KEY"))
    with client:
        yield HttpSearchProvider(client)

def main() -> int:
    parser = argparse.ArgumentParser(description="Permission-gated web fallback")
    parser.add_argument("question")
    parser.add_argument("--corpus", type=Path, required=True)
    mode = parser.add_mutually_exclusive_group(required=True)
    mode.add_argument("--route-labels", type=Path)
    mode.add_argument("--live", action="store_true")
    parser.add_argument("--correction-cases", type=Path)
    parser.add_argument("--fixture-embeddings", action="store_true")
    parser.add_argument("--allow-api", action="store_true")
    parser.add_argument("--provider", choices=("fake", "tavily"), default="fake")
    parser.add_argument("--case", choices=CASES, default="ok")
    args = parser.parse_args()
    try:
        allow_web = parse_allow_web(os.getenv("ALLOW_WEB"))
        settings = load_settings()
        if (not args.live and args.correction_cases is None) or (args.live and args.correction_cases is not None):
            raise ValueError("Choose matching model mode.")
        if args.live and settings.backend == "api" and not args.allow_api:
            raise ValueError("Live external chat requires --allow-api.")
        chunks = load_chunks(args.corpus)
        adapter = get_llm() if args.live else router_fixture(args.route_labels)
        def correct(question):
            embedder = get_embeddings(fixture=not args.live or args.fixture_embeddings)
            index = build_index(chunks, embedder)
            grader = adapter if args.live else correction_fixture(args.correction_cases)
            return corrective_retrieve(grader, question, index, embedder)
        state = resolve_evidence(args.question, chunks, adapter, correct,
                                 lambda: open_provider(args.provider, args.case), allow_web=allow_web)
    except (ValueError, OSError, RetrievalError, BackendError):
        print("Error: invalid input, fixture or configuration.", file=sys.stderr)
        return 1
    payload = asdict(state)
    for item in payload["local_evidence"]:
        item["score"] = round(item["score"], 6)
    print(json.dumps(payload, ensure_ascii=False, indent=2))
    return 0
