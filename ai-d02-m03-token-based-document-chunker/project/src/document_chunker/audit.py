import argparse
import json
from collections import defaultdict
from pathlib import Path

from corpus_benchmark.validate import load_corpus, validate_dataset
from corpus_benchmark.validate import normalize as gold_text
from page_ingest.pipeline import ingest_corpus, verify_gold_preserved

from .chunk import ChunkConfig, SIZES, chunk_pages, normalize


def audit(root: Path) -> None:
    readers = load_corpus(root / "data/corpus.json", root / "data/pdfs", False)
    qa = root / "evals/qa.jsonl"
    validate_dataset(qa, readers, False)
    pages = ingest_corpus(readers)
    gold_count = verify_gold_preserved(pages, qa)
    evidence = [item for line in qa.read_text(encoding="utf-8").splitlines()
                for item in json.loads(line)["gold"]]
    print(f"Verified physical pages: {len(pages)}; gold references: {gold_count}")
    for size in SIZES:
        chunks = chunk_pages(pages, ChunkConfig(size))
        if len({c.node_id for c in chunks}) != len(chunks):
            raise ValueError("Duplicate node IDs.")
        by_page = defaultdict(list)
        for chunk in chunks:
            by_page[chunk.file, chunk.page].append(chunk)
        for page in pages:
            text = normalize(page.cleaned_text or "")
            covered = 0
            for chunk in by_page[page.file, page.page]:
                if text[chunk.start:chunk.end] != chunk.text or text[covered:chunk.start].strip():
                    raise ValueError("Chunk span mismatch.")
                covered = chunk.end
            if text[covered:].strip():
                raise ValueError("Uncovered source text.")
        single = sum(any(gold_text(e["anchor"]) in gold_text(c.text)
                         for c in by_page[e["file"], e["page"]]) for e in evidence)
        largest = max(c.tokens for c in chunks)
        print(f"{size}: {len(chunks)} chunks; max={largest}; single-chunk gold={single}/{gold_count}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("corpus_project", type=Path)
    audit(parser.parse_args().corpus_project)
