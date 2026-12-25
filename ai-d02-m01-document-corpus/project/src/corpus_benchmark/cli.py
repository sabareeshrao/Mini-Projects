import argparse
import sys
from pathlib import Path

from pypdf.errors import PdfReadError

from .validate import load_corpus, validate_dataset


def main() -> int:
    parser = argparse.ArgumentParser(description="Validate a frozen document benchmark.")
    parser.add_argument("--root", type=Path, default=Path("."))
    parser.add_argument("--fixture", action="store_true")
    args = parser.parse_args()
    root = args.root
    if args.fixture:
        manifest, folder, dataset = root / "fixtures/corpus.json", root / "fixtures", root / "fixtures/qa.jsonl"
    else:
        manifest, folder, dataset = root / "data/corpus.json", root / "data/pdfs", root / "evals/qa.jsonl"
    try:
        readers = load_corpus(manifest, folder, args.fixture)
        counts = validate_dataset(dataset, readers, args.fixture)
    except (OSError, ValueError, PdfReadError) as exc:
        print(f"Error: {exc}", file=sys.stderr)
        return 1
    mode = "FIXTURE" if args.fixture else "FULL CORPUS"
    print(f"{mode}: {len(readers)} PDFs, {sum(len(r.pages) for r in readers.values())} pages")
    print(f"Questions: {counts.total()} (single={counts['single']}, multi={counts['multi']}, unanswerable={counts['unanswerable']})")
    print("PASS: schema, counts, PDF checksums, page bounds and anchors")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
