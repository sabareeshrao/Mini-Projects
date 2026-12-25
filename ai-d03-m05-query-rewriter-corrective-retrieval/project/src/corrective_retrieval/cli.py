import argparse
import json
import sys
from dataclasses import asdict
from pathlib import Path

from local_retrieval.records import RetrievalError, load_chunks
from local_retrieval.embeddings import get_embeddings
from local_retrieval.retrieval import build_index
from switchable_llm.adapter import get_llm
from switchable_llm.config import BackendError, load_settings

from .fixture import fixture_adapter
from .pipeline import corrective_retrieve


def main() -> int:
    parser = argparse.ArgumentParser(description="Correct weak retrieval at most once.")
    parser.add_argument("question")
    parser.add_argument("--corpus", type=Path, required=True)
    mode = parser.add_mutually_exclusive_group(required=True)
    mode.add_argument("--fixture-cases", type=Path)
    mode.add_argument("--live", action="store_true")
    parser.add_argument("--fixture-embeddings", action="store_true")
    parser.add_argument("--allow-api", action="store_true")
    args = parser.parse_args()
    try:
        settings = load_settings()
        if args.live and settings.backend == "api" and not args.allow_api:
            raise ValueError("External live correction requires --allow-api.")
        if not args.question.strip() or len(args.question) > 4000:
            raise ValueError("Invalid question.")
        chunks = load_chunks(args.corpus)
        embedder = get_embeddings(fixture=args.fixture_cases is not None or args.fixture_embeddings)
        index = build_index(chunks, embedder)
        adapter = get_llm() if args.live else fixture_adapter(args.fixture_cases)
        state = corrective_retrieve(adapter, args.question, index, embedder)
    except (ValueError, OSError, RetrievalError, BackendError):
        print("Error: invalid question, fixture, retrieval or configuration.", file=sys.stderr)
        return 1
    payload = asdict(state)
    for record in payload["rounds"]:
        for hit in (*record["search"]["hits"], *record["grading"]["relevant_hits"]):
            hit["score"] = round(hit["score"], 6)
    for hit in payload["relevant_hits"]:
        hit["score"] = round(hit["score"], 6)
    print(json.dumps(payload, ensure_ascii=False, indent=2))
    return 0
