import argparse
import json
import sys
from collections import Counter
from dataclasses import asdict
from pathlib import Path

from corpus_benchmark.validate import load_corpus, validate_dataset
from pypdf.errors import PdfReadError

from .pipeline import ingest_corpus, verify_gold_preserved, write_records


def main() -> int:
    parser = argparse.ArgumentParser(description="Extract page records with preserved evidence.")
    parser.add_argument("--fixture", type=Path, metavar="FOLDER")
    parser.add_argument("--corpus-project", type=Path)
    parser.add_argument("--output", type=Path, required=True)
    parser.add_argument("--preview", action="store_true")
    args = parser.parse_args()
    if (args.fixture is None) == (args.corpus_project is None):
        parser.error("Select exactly one of --fixture or --corpus-project.")
    try:
        if args.fixture is not None:
            readers = load_corpus(args.fixture / "corpus.json", args.fixture, True)
            qa_path = None
        else:
            root = args.corpus_project
            readers = load_corpus(root / "data/corpus.json", root / "data/pdfs", False)
            qa_path = root / "evals/qa.jsonl"
            validate_dataset(qa_path, readers, False)
        records = ingest_corpus(readers)
        gold_count = verify_gold_preserved(records, qa_path) if qa_path else 0
        write_records(records, args.output)
    except (OSError, ValueError, PdfReadError) as exc:
        print(f"Error: {exc}", file=sys.stderr)
        return 1
    statuses = Counter(record.status for record in records)
    print(f"Pages: {len(records)} across {len(readers)} PDFs")
    print(f"Extraction: text={statuses['text']}, no_text={statuses['no_text']}, image_only={statuses['image_only']}, unreadable={statuses['unreadable']}")
    print(f"Removed edge lines: {sum(len(record.removed_edges) for record in records)}")
    if qa_path:
        print(f"Gold anchors preserved in raw and cleaned pages: {gold_count}")
    if args.preview:
        print(json.dumps(asdict(records[0]), ensure_ascii=False, indent=2))
    print(f"Output: {args.output}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
