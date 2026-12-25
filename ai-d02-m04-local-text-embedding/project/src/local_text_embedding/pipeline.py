from typing import Protocol

from document_chunker.chunk import Chunk

from .records import EmbeddedChunk, Embedding, Hit
from .similarity import rank


class Encoder(Protocol):
    model_id: str

    def encode(self, text: str, *, query: bool = False) -> Embedding: ...


def embed_chunks(chunks: list[Chunk], encoder: Encoder) -> list[EmbeddedChunk]:
    records = []
    for chunk in chunks:
        embedding = encoder.encode(chunk.text)
        if embedding.model_id != encoder.model_id:
            raise ValueError("Passage encoder returned a different identity.")
        records.append(EmbeddedChunk(chunk, embedding))
    return records


def search(query: str, chunks: list[Chunk], encoder: Encoder) -> tuple[Embedding, list[Hit]]:
    if not query.strip():
        raise ValueError("Query must not be empty.")
    vector = encoder.encode(query, query=True)
    if vector.model_id != encoder.model_id:
        raise ValueError("Query encoder returned a different identity.")
    return vector, rank(vector, embed_chunks(chunks, encoder))
