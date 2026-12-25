import argparse
import json
import sys
from dataclasses import asdict
from pathlib import Path

from local_text_embedding.bge import BgeEncoder, DIMENSIONS, MODEL_ID
from local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID
from qdrant_client.http.exceptions import ResponseHandlingException, UnexpectedResponse
from qdrant_document_index.cli import make_client
from qdrant_document_index.index import Contract, DocumentIndex

from .retriever import DenseRetriever, validate_k


def main() -> int:
    parser = argparse.ArgumentParser(description="Rank existing Qdrant document chunks.")
    parser.add_argument("question")
    parser.add_argument("--k", type=int, default=3)
    storage = parser.add_mutually_exclusive_group()
    storage.add_argument("--path", type=Path, default=Path(".qdrant-index"))
    storage.add_argument("--url")
    parser.add_argument("--collection", default="documents")
    mode = parser.add_mutually_exclusive_group(required=True)
    mode.add_argument("--fixture", action="store_true")
    mode.add_argument("--model-dir", type=Path)
    args = parser.parse_args()
    client = None
    try:
        validate_k(args.k)
        if not args.question.strip():
            raise ValueError("Question must not be empty.")
        contract = Contract(FIXTURE_ID, 3) if args.fixture else Contract(MODEL_ID, DIMENSIONS)
        client = make_client(args.path, args.url)
        index = DocumentIndex(client, args.collection, contract)
        encoder = FixtureEncoder() if args.fixture else BgeEncoder(args.model_dir)
        response = DenseRetriever(index, encoder).search(args.question, args.k)
        print(json.dumps(asdict(response), indent=2, ensure_ascii=False))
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
