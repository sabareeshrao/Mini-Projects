import hashlib
import json
from collections import Counter
from pathlib import Path
from dataclasses import dataclass
from local_retrieval.records import Chunk
from document_grader.validation import unique_keys
from corpus_benchmark.validate import load_corpus, validate_dataset
from page_ingest.pipeline import ingest_corpus, verify_gold_preserved
from document_chunker.chunk import chunk_pages, ChunkConfig

LABELS_SHA = "c3b5debc479df87a3673e9ca83b965aa4dfe5939c6ff3513779194fed9c55077"
MANIFEST_SHA = "ce01811938302f6ee4c4e096443dbd9c69bbe0f219db101902a545b4b3db253f"
IDS = tuple(f"Q{i:02d}" for i in range(1,31))
DEFAULT_ROOT = Path("../../ai-d02-m01-document-corpus/project")
@dataclass(frozen=True)
class Case:
    id: str
    kind: str
    question: str
    reference: str | None

def digest(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()
def load_cases(root: Path) -> list[Case]:
    path = root / "evals/qa.jsonl"
    if digest(path) != LABELS_SHA or digest(root/"data/corpus.json") != MANIFEST_SHA:
        raise ValueError("Frozen Day 02 inputs do not match.")
    rows = [json.loads(line, object_pairs_hook=unique_keys) for line in path.read_text().splitlines()]
    if tuple(r["id"] for r in rows) != IDS or Counter(r["kind"] for r in rows) != {"single":20,"multi":5,"unanswerable":5}:
        raise ValueError("Expected original thirty question IDs and categories.")
    return [Case(r["id"],r["kind"],r["question"],r["reference_answer"]) for r in rows]
def live_chunks(root: Path) -> tuple[Chunk, ...]:
    readers = load_corpus(root/"data/corpus.json", root/"data/pdfs", False)
    validate_dataset(root/"evals/qa.jsonl", readers, False)
    pages = ingest_corpus(readers)
    verify_gold_preserved(pages, root/"evals/qa.jsonl")
    chunks = chunk_pages(pages, ChunkConfig(256))
    if not chunks: raise ValueError("No validated corpus chunks.")
    return tuple(Chunk(c.node_id,c.file,c.page,c.text) for c in chunks)
