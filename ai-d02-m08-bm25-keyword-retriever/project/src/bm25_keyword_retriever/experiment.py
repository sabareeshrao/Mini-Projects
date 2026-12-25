import hashlib
import json
from pathlib import Path
from tempfile import TemporaryDirectory

from chunk_size_benchmark.benchmark import freeze_corpus
from chunk_size_benchmark.metrics import hit_at_k, hit_rate
from chunk_size_benchmark.window import WindowEncoder
from dense_vector_retriever.retriever import DenseRetriever
from document_chunker.chunk import ChunkConfig, chunk_pages
from local_text_embedding.bge import BgeEncoder
from local_text_embedding.pipeline import embed_chunks
from page_ingest.records import PageRecord
from qdrant_client import QdrantClient
from qdrant_document_index.index import Contract, DocumentIndex

from .retriever import KeywordRetriever, POLICY

SIZE, K = 256, 5
PASSAGES = (
    "Northstar Gateway reports ERR-42 when the TLS certificate expires.",
    "Northstar Gateway reports ERR-43 when a disk fills up.",
    "A database index lets a query locate matching records quickly without scanning each row.",
    "A green parrot feeds on berries in a tropical forest.",
)
QUERIES = ("ERR-42", "Northstar", "TLS", "speedy lookups")


def fixture_chunks():
    pages = [PageRecord("demo.pdf", i, str(i), "physical_index", "text", text, text)
             for i, text in enumerate(PASSAGES, 1)]
    return chunk_pages(pages, ChunkConfig(SIZE))


def references(hits):
    return [{"rank": h.rank, "node_id": h.node_id, "point_id": h.point_id,
             "file": h.file, "page": h.page, "score": h.score} for h in hits]


def compare_fixture(model_dir: Path) -> dict:
    chunks = fixture_chunks()
    sparse = KeywordRetriever(chunks)
    encoder = WindowEncoder(BgeEncoder(model_dir))
    embedded = embed_chunks(chunks, encoder)
    contract = Contract(encoder.model_id, embedded[0].embedding.dimensions)
    with TemporaryDirectory(prefix="bm25-fixture-") as folder:
        client = QdrantClient(path=folder)
        try:
            index = DocumentIndex(client, "keyword_demo", contract, create=True)
            point_ids = index.add(embedded)
            if set(point_ids) != set(sparse.by_id):
                raise ValueError("Dense and lexical point IDs differ.")
            dense = DenseRetriever(index, encoder)
            rows = [{"question": q, "lexical": references(sparse.search(q, 3).hits),
                     "dense": references(dense.search(q, 3).hits)} for q in QUERIES]
        finally:
            client.close()
    return {"model_id": encoder.model_id, "point_ids": sorted(point_ids), "queries": rows}


def compare_corpus(corpus_dir: Path, baseline_path: Path) -> dict:
    pages, questions, fingerprint = freeze_corpus(corpus_dir)
    raw = baseline_path.read_bytes()
    baseline = json.loads(raw)
    if (baseline["schema"] != "d02-m07-v1" or baseline["fingerprint"] != fingerprint
            or baseline["page_count"] != len(pages) or baseline["k"] != K
            or SIZE not in baseline["winning_sizes"]
            or baseline["query_ids"] != [q.id for q in questions]):
        raise ValueError("Dense baseline does not match the frozen experiment.")
    config = next(c for c in baseline["configs"] if c["chunk_size"] == SIZE)
    chunks = chunk_pages(pages, ChunkConfig(SIZE))
    by_id = {chunk.node_id: chunk for chunk in chunks}
    if len(by_id) != len(chunks) or len(chunks) != config["point_count"]:
        raise ValueError("Chunk population differs from the dense baseline.")
    sparse = KeywordRetriever(chunks)
    rows = []
    for q, dense in zip(questions, config["questions"], strict=True):
        gold = {"file": q.file, "page": q.page}
        if dense["id"] != q.id or dense["gold"] != gold:
            raise ValueError("Frozen question or gold reference changed.")
        ranked = dense["retrieved"]
        if (len(ranked) != K or len({h["node_id"] for h in ranked}) != K
                or any(h["rank"] != i or h["node_id"] not in by_id
                       or (h["file"], h["page"]) != (by_id[h["node_id"]].file, by_id[h["node_id"]].page)
                       for i, h in enumerate(ranked, 1))):
            raise ValueError("Dense ranking does not match the original chunk identities.")
        dense_hit = hit_at_k((q.file, q.page), [(h["file"], h["page"]) for h in ranked], K)
        if dense_hit != dense["hit"]:
            raise ValueError("Dense baseline hit label is inconsistent.")
        lexical = references(sparse.search(q.question, K).hits)
        lexical_hit = hit_at_k((q.file, q.page), [(h["file"], h["page"]) for h in lexical], K)
        rows.append({"id": q.id, "gold": gold, "lexical_hit": lexical_hit, "dense_hit": dense_hit,
                     "lexical": lexical, "dense": ranked})
    ids = {q.id for q in questions}
    rates = {kind: hit_rate(ids, {r["id"]: r[kind + "_hit"] for r in rows})
             for kind in ("lexical", "dense")}
    if rates["dense"] != config["hit_rate_at_5"]:
        raise ValueError("Dense baseline rate is inconsistent.")
    return {"schema": "d02-m08-v1", "policy": POLICY, "fingerprint": fingerprint,
            "baseline_sha256": hashlib.sha256(raw).hexdigest(), "model_id": baseline["model_id"],
            "page_count": len(pages), "chunk_size": SIZE, "target_overlap": SIZE // 8,
            "point_count": len(chunks), "ids_sha256": hashlib.sha256("\n".join(sorted(by_id)).encode()).hexdigest(),
            "k": K, "query_count": len(questions), "hit_rate_at_5": rates, "questions": rows}
