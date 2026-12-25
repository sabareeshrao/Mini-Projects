import hashlib
import json
from dataclasses import asdict, dataclass

from langchain_core.documents import Document
from langchain_core.vectorstores import InMemoryVectorStore
from switchable_llm.config import Settings

from .embeddings import CheckedEmbeddings
from .records import Chunk, RetrievalError, parse_chunks


@dataclass(frozen=True)
class Index:
    store: InMemoryVectorStore
    embedder: CheckedEmbeddings
    embedding_id: str
    dimension: int
    corpus_sha256: str
    count: int


@dataclass(frozen=True)
class Hit:
    id: str
    file: str
    page: int
    text: str
    score: float


@dataclass(frozen=True)
class SearchReply:
    chat_backend: str
    embedding_id: str
    dimension: int
    corpus_sha256: str
    hits: tuple[Hit, ...]


def corpus_hash(chunks: tuple[Chunk, ...]) -> str:
    payload = json.dumps([asdict(c) for c in chunks], sort_keys=True, ensure_ascii=False)
    return hashlib.sha256(payload.encode("utf-8")).hexdigest()


def build_index(chunks: tuple[Chunk, ...], embedder: CheckedEmbeddings) -> Index:
    chunks = parse_chunks([asdict(chunk) for chunk in chunks])
    documents = [
        Document(id=c.id, page_content=c.text, metadata={"id": c.id, "file": c.file, "page": c.page})
        for c in chunks
    ]
    store = InMemoryVectorStore(embedder)
    store.add_documents(documents, ids=[c.id for c in chunks])
    if embedder.dimension is None:
        raise RetrievalError("invalid_vector", "No embedding dimension established.")
    return Index(store, embedder, embedder.identity, embedder.dimension, corpus_hash(chunks), len(chunks))


def retrieve(index: Index, query: str, embedder: CheckedEmbeddings, chat: Settings) -> SearchReply:
    if not query.strip():
        raise RetrievalError("empty_query", "Query cannot be empty.")
    if embedder is not index.embedder or embedder.identity != index.embedding_id or embedder.dimension != index.dimension:
        raise RetrievalError("embedding_mismatch", "Use the original index embedding provider.")
    vector = embedder.embed_query(query)
    scored = index.store.similarity_search_with_score_by_vector(vector, k=index.count)
    ranked = sorted(scored, key=lambda pair: (-float(pair[1]), pair[0].metadata["id"]))[:6]
    hits = tuple(
        Hit(doc.metadata["id"], doc.metadata["file"], doc.metadata["page"], doc.page_content, float(score))
        for doc, score in ranked
    )
    return SearchReply(chat.backend, index.embedding_id, index.dimension, index.corpus_sha256, hits)
