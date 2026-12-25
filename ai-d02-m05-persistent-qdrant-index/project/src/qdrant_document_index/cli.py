import argparse
import json
import sys
from dataclasses import asdict
from pathlib import Path
from urllib.parse import urlsplit

from document_chunker.chunk import Chunk
from local_text_embedding.bge import BgeEncoder, DIMENSIONS, MODEL_ID
from local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks
from local_text_embedding.pipeline import embed_chunks
from qdrant_client import QdrantClient
from qdrant_client.http.exceptions import ResponseHandlingException, UnexpectedResponse

from .index import Contract, DocumentIndex


def make_client(path: Path, url: str | None) -> QdrantClient:
    if url is None:
        return QdrantClient(path=str(path))
    parsed = urlsplit(url)
    if (parsed.scheme != "http" or parsed.hostname != "127.0.0.1" or not parsed.port
            or parsed.netloc != f"127.0.0.1:{parsed.port}" or parsed.path not in ("", "/")
            or parsed.query or parsed.fragment):
        raise ValueError("Use an explicit local URL: http://127.0.0.1:PORT")
    return QdrantClient(url=url, timeout=10)


def main() -> int:
    parser = argparse.ArgumentParser(description="Persistent, model-checked Qdrant document index.")
    parser.add_argument("action", choices=("seed", "inspect", "lookup"))
    storage = parser.add_mutually_exclusive_group()
    storage.add_argument("--path", type=Path, default=Path(".qdrant-index"))
    storage.add_argument("--url")
    parser.add_argument("--collection", default="documents")
    mode = parser.add_mutually_exclusive_group(required=True)
    mode.add_argument("--fixture", action="store_true")
    mode.add_argument("--model-dir", type=Path)
    parser.add_argument("--chunks", type=Path)
    parser.add_argument("--query", default=QUERY)
    args = parser.parse_args()
    client = None
    try:
        if args.chunks and (args.fixture or args.action != "seed"):
            raise ValueError("Custom chunk JSONL requires real-model seed mode.")
        contract = Contract(FIXTURE_ID, 3) if args.fixture else Contract(MODEL_ID, DIMENSIONS)
        client = make_client(args.path, args.url)
        index = DocumentIndex(client, args.collection, contract, create=args.action == "seed")
        if args.action == "inspect":
            print(json.dumps(index.inspect(), indent=2, ensure_ascii=False))
        else:
            encoder = FixtureEncoder() if args.fixture else BgeEncoder(args.model_dir)
            if args.action == "seed":
                chunks = ([Chunk(**json.loads(line)) for line in
                           args.chunks.read_text(encoding="utf-8").splitlines()]
                          if args.chunks else sample_chunks())
                ids = index.add(embed_chunks(chunks, encoder))
                print(json.dumps({"upserted": len(ids), **index.inspect()}, indent=2, ensure_ascii=False))
            else:
                hit = index.lookup(encoder.encode(args.query, query=True))
                print(json.dumps(asdict(hit) if hit else None, indent=2, ensure_ascii=False))
    except (ValueError, TypeError, OSError, RuntimeError, KeyError,
            ResponseHandlingException, UnexpectedResponse) as exc:
        print(f"Error: {exc}", file=sys.stderr)
        return 1
    finally:
        if client is not None:
            client.close()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
