import math
from dataclasses import dataclass

from llama_index.core.vector_stores.types import VectorStoreQuery
from local_text_embedding.pipeline import Encoder
from local_text_embedding.records import Embedding
from qdrant_document_index.index import DocumentIndex, Hit

MAX_K = 50


def validate_k(k: int) -> None:
    if type(k) is not int or not 1 <= k <= MAX_K:
        raise ValueError(f"k must be an integer from 1 to {MAX_K}.")


@dataclass(frozen=True)
class RankedHit(Hit):
    rank: int


@dataclass(frozen=True)
class SearchResponse:
    question: str
    collection: str
    model_id: str
    k: int
    hits: tuple[RankedHit, ...]


class DenseRetriever:
    def __init__(self, index: DocumentIndex, encoder: Encoder):
        self.index = index
        self.encoder = encoder
        if encoder.model_id != index.contract.model_id:
            raise ValueError("Query encoder model identity mismatch.")

    def search(self, question: str, k: int = 3) -> SearchResponse:
        validate_k(k)
        if not isinstance(question, str) or not question.strip():
            raise ValueError("Question must not be empty.")
        question = question.strip()
        vector = self.encoder.encode(question, query=True)
        hits = self.search_vector(vector, k)
        return SearchResponse(question, self.index.name,
                              self.index.contract.model_id, k, hits)

    def search_vector(self, vector: Embedding, k: int) -> tuple[RankedHit, ...]:
        validate_k(k)
        self.index.check_contract()
        normalized = self.index.contract.vector(vector)
        result = self.index.store.query(VectorStoreQuery(
            query_embedding=normalized, similarity_top_k=k))
        nodes, scores, ids = result.nodes, result.similarities, result.ids
        if nodes is None or scores is None or ids is None:
            raise ValueError("Incomplete vector store response.")
        if not len(nodes) == len(scores) == len(ids) <= k or len(set(ids)) != len(ids):
            raise ValueError("Invalid vector store result cardinality.")

        matches = []
        for node, score, identifier in zip(nodes, scores, ids, strict=True):
            if identifier != node.node_id:
                raise ValueError("Returned point identity mismatch.")
            m = node.metadata
            self.index.check_payload(identifier, m)
            if (not isinstance(m.get("file"), str) or not m["file"].strip()
                    or type(m.get("page")) is not int or m["page"] < 1
                    or not isinstance(m.get("page_label"), str)):
                raise ValueError("Invalid stored source reference.")
            text = node.text
            if (type(m.get("start")) is not int or type(m.get("end")) is not int
                    or m["start"] < 0 or m["end"] - m["start"] != len(text)
                    or not text.strip()):
                raise ValueError("Invalid stored source span.")
            if not math.isfinite(score) or not -1.000001 <= score <= 1.000001:
                raise ValueError("Invalid cosine similarity.")
            matches.append(Hit(identifier, m["node_id"], m["file"], m["page"],
                               m["page_label"], m["start"], m["end"], text, float(score)))

        matches.sort(key=lambda hit: (-hit.score, hit.point_id))
        return tuple(RankedHit(**vars(hit), rank=i)
                     for i, hit in enumerate(matches, 1))
