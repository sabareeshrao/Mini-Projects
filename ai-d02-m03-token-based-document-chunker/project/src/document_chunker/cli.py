import argparse
import json
import sys
from dataclasses import asdict
from pathlib import Path

from page_ingest.records import PageRecord, RemovedEdge

from .chunk import ChunkConfig, SIZES, chunk_pages
from .fixture import fixture


def load_pages(path: Path) -> list[PageRecord]:
    pages = []
    for line in path.read_text(encoding="utf-8").splitlines():
        row = json.loads(line)
        row["removed_edges"] = tuple(RemovedEdge(**edge) for edge in row["removed_edges"])
        pages.append(PageRecord(**row))
    return pages


def main() -> int:
    parser = argparse.ArgumentParser(description="Split verified cleaned page records.")
    inputs = parser.add_mutually_exclusive_group(required=True)
    inputs.add_argument("--fixture", action="store_true")
    inputs.add_argument("--pages", type=Path)
    parser.add_argument("--size", type=int, choices=SIZES, required=True)
    parser.add_argument("--output", type=Path, required=True)
    args = parser.parse_args()
    try:
        pages = fixture() if args.fixture else load_pages(args.pages)
        config = ChunkConfig(args.size)
        chunks = chunk_pages(pages, config)
        with args.output.open("x", encoding="utf-8") as handle:
            for chunk in chunks:
                handle.write(json.dumps(asdict(chunk), ensure_ascii=False) + "\n")
    except (OSError, ValueError, TypeError, KeyError) as exc:
        print(f"Error: {exc}", file=sys.stderr)
        return 1
    print(f"Pages: {len(pages)}; chunks: {len(chunks)}")
    print(f"Token budget: {config.size}; target overlap: {config.overlap} (12.5%)")
    print(f"Largest chunk: {max((c.tokens for c in chunks), default=0)} tokens")
    print(f"Output: {args.output}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
