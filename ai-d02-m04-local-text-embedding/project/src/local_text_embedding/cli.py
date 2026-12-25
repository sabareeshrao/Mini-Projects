import argparse
import json
import sys
from pathlib import Path

from document_chunker.chunk import Chunk

from .bge import BgeEncoder
from .fixture import FixtureEncoder, QUERY, sample_chunks
from .pipeline import search


def main() -> int:
    parser = argparse.ArgumentParser(description="Rank text chunks by local cosine similarity.")
    mode = parser.add_mutually_exclusive_group(required=True)
    mode.add_argument("--fixture", action="store_true")
    mode.add_argument("--model-dir", type=Path)
    parser.add_argument("--chunks", type=Path)
    parser.add_argument("--query", default=QUERY)
    args = parser.parse_args()
    try:
        if args.chunks and args.fixture:
            raise ValueError("Custom chunks require the real model.")
        if args.chunks:
            chunks = [Chunk(**json.loads(line)) for line in
                      args.chunks.read_text(encoding="utf-8").splitlines()]
        else:
            chunks = sample_chunks()
        encoder = FixtureEncoder() if args.fixture else BgeEncoder(args.model_dir)
        query, hits = search(args.query, chunks, encoder)
    except (ValueError, TypeError, OSError) as exc:
        print(f"Error: {exc}", file=sys.stderr)
        return 1
    print(f"Model: {query.model_id}")
    print(f"Dimensions: {query.dimensions}")
    print(f"Query: {args.query}")
    for number, hit in enumerate(hits, 1):
        chunk = hit.item.chunk
        print(f"{number}. {hit.score:.4f} {chunk.file} p.{chunk.page} | {chunk.text}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
