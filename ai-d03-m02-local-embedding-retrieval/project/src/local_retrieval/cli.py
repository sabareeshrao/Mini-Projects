import argparse
import json
import sys
from dataclasses import asdict
from pathlib import Path

from switchable_llm.config import BackendError, load_settings

from .embeddings import get_embeddings
from .records import RetrievalError, load_chunks
from .retrieval import build_index, retrieve


def main() -> int:
    parser = argparse.ArgumentParser(description="Retrieve page-linked chunks with local embeddings.")
    parser.add_argument("query")
    parser.add_argument("--corpus", type=Path, required=True)
    parser.add_argument("--fixture", action="store_true")
    args = parser.parse_args()
    try:
        chat = load_settings()
        chunks = load_chunks(args.corpus)
        embeddings = get_embeddings(fixture=args.fixture)
        index = build_index(chunks, embeddings)
        reply = retrieve(index, args.query, embeddings, chat)
    except (RetrievalError, BackendError) as error:
        print(f"Error [{error.code}]: {error}", file=sys.stderr)
        return 1
    payload = asdict(reply)
    for hit in payload["hits"]:
        hit["score"] = round(hit["score"], 6)
    print(json.dumps(payload, ensure_ascii=False, indent=2))
    return 0
