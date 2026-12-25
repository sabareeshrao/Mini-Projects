import hashlib
import json
from pathlib import Path
from tempfile import TemporaryDirectory

from corpus_benchmark.validate import load_corpus, validate_dataset
from document_chunker.chunk import ChunkConfig, SIZES, chunk_pages
from local_text_embedding.pipeline import embed_chunks
from page_ingest.pipeline import ingest_corpus, verify_gold_preserved
from qdrant_client import QdrantClient
from qdrant_document_index.index import Contract, DocumentIndex
from dense_vector_retriever.retriever import DenseRetriever

from .metrics import GoldQuestion, hit_at_k, hit_rate, winners

K = 5


def freeze_corpus(root: Path):
    manifest = root / "data/corpus.json"
    labels = root / "evals/qa.jsonl"
    readers = load_corpus(manifest, root / "data/pdfs", False)
    validate_dataset(labels, readers, False)
    pages = ingest_corpus(readers)
    verify_gold_preserved(pages, labels)
    rows = [json.loads(line) for line in labels.read_text(encoding="utf-8").splitlines()]
    questions = tuple(GoldQuestion(r["id"], r["question"], r["gold"][0]["file"],
                                   r["gold"][0]["page"]) for r in rows if r["kind"] == "single")
    fingerprint = {name: hashlib.sha256(path.read_bytes()).hexdigest()
                   for name, path in [("manifest_sha256", manifest), ("labels_sha256", labels)]}
    if len(questions) != 20 or len({q.id for q in questions}) != 20:
        raise ValueError("Expected the twenty frozen single-page questions.")
    return pages, questions, fingerprint


def evaluate(index: DocumentIndex, encoder, questions, vectors) -> list[dict]:
    retriever = DenseRetriever(index, encoder)
    rows = []
    for question, vector in zip(questions, vectors, strict=True):
        hits = retriever.search_vector(vector, K)
        ranked = [(hit.file, hit.page) for hit in hits]
        gold = (question.file, question.page)
        rows.append({"id": question.id, "gold": {"file": question.file, "page": question.page},
                     "hit": hit_at_k(gold, ranked, K),
                     "retrieved": [{"rank": h.rank, "file": h.file, "page": h.page,
                                    "node_id": h.node_id, "score": h.score} for h in hits]})
    return rows


def run_benchmark(pages, questions, fingerprint, encoder, progress=lambda _: None) -> dict:
    expected = {q.id for q in questions}
    if not expected or len(expected) != len(questions):
        raise ValueError("Question IDs must be nonempty and unique.")
    vectors = [encoder.encode(q.question, query=True) for q in questions]
    contract = Contract(encoder.model_id, vectors[0].dimensions)
    configs = []
    for size in SIZES:
        config = ChunkConfig(size)
        chunks = chunk_pages(pages, config)
        progress(f"Size {size}: embedding {len(chunks)} chunks")
        embedded = embed_chunks(chunks, encoder)
        long_count = sum(encoder.window_counts[c.text] > 1 for c in chunks)
        with TemporaryDirectory(prefix=f"chunk-{size}-") as folder:
            client = QdrantClient(path=folder)
            try:
                index = DocumentIndex(client, f"chunks_{size}", contract, create=True)
                index.add(embedded)
                count = index.count()
                if count != len(chunks):
                    raise ValueError("Stored point count differs from input chunks.")
                rows = evaluate(index, encoder, questions, vectors)
            finally:
                client.close()
        outcomes = {row["id"]: row["hit"] for row in rows}
        rate = hit_rate(expected, outcomes)
        configs.append({"chunk_size": size, "target_overlap": config.overlap,
                        "point_count": count, "multi_window_chunks": long_count,
                        "hit_count": sum(outcomes.values()), "question_count": len(expected),
                        "hit_rate_at_5": rate, "questions": rows})
        progress(f"Size {size}: {sum(outcomes.values())}/{len(expected)} gold page hits")
    best = winners({c["chunk_size"]: c["hit_count"] for c in configs})
    return {"schema": "d02-m07-v1", "fingerprint": fingerprint,
            "page_count": len(pages), "query_ids": [q.id for q in questions],
            "model_id": encoder.model_id, "dimensions": contract.dimensions,
            "k": K, "configs": configs, "winning_sizes": best}
