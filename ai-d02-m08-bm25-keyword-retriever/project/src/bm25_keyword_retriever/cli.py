import argparse
import json
import sys
from dataclasses import asdict
from pathlib import Path

from .experiment import compare_corpus, compare_fixture, fixture_chunks
from .retriever import KeywordRetriever


def main() -> int:
    parser = argparse.ArgumentParser(description="Lexical BM25 retrieval and comparison.")
    sub = parser.add_subparsers(dest="mode", required=True)
    search = sub.add_parser("fixture", help="Search the four teaching chunks.")
    search.add_argument("question")
    search.add_argument("--k", type=int, default=3)
    compare = sub.add_parser("compare-fixture", help="Compare actual BM25 and BGE/Qdrant.")
    compare.add_argument("--model-dir", type=Path, required=True)
    corpus = sub.add_parser("compare-corpus", help="Compare lexical ranks with the M07 dense report.")
    corpus.add_argument("--corpus-project", type=Path, required=True)
    corpus.add_argument("--dense-report", type=Path, required=True)
    corpus.add_argument("--output", type=Path, required=True)
    args = parser.parse_args()
    try:
        if args.mode == "fixture":
            result = asdict(KeywordRetriever(fixture_chunks()).search(args.question, args.k))
        elif args.mode == "compare-fixture":
            result = compare_fixture(args.model_dir)
        else:
            if args.output.exists():
                raise ValueError("Output already exists; choose a new report path.")
            result = compare_corpus(args.corpus_project, args.dense_report)
            with args.output.open("x", encoding="utf-8") as handle:
                json.dump(result, handle, indent=2, ensure_ascii=False)
                handle.write("\n")
            result = {k: v for k, v in result.items() if k != "questions"}
        print(json.dumps(result, indent=2, ensure_ascii=False))
    except (ValueError, OSError, KeyError, TypeError, StopIteration) as error:
        print(f"Error: {error}", file=sys.stderr)
        return 1
    return 0
