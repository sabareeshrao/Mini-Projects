import math
from dataclasses import asdict, dataclass

from dense_vector_retriever.retriever import RankedHit, validate_k
from document_chunker.chunk import Chunk
from llama_index.core.schema import TextNode
from llama_index.retrievers.bm25 import BM25Retriever
from qdrant_document_index.index import point_id

TOKEN_PATTERN = r"(?u)\b\w+(?:[-.]\w+)*\b"
POLICY = "en-stopwords-lower-no-stem-compound-v1"


def lexical_node(chunk: Chunk) -> TextNode:
    if not chunk.file or chunk.page < 1 or not chunk.text.strip():
        raise ValueError("Invalid source chunk provenance.")
    if chunk.start < 0 or chunk.end - chunk.start != len(chunk.text):
        raise ValueError("Invalid source chunk offsets.")
    metadata = asdict(chunk)
    text = metadata.pop("text")
    return TextNode(id_=point_id(chunk.node_id), text=text, metadata=metadata,
                    excluded_embed_metadata_keys=list(metadata))


@dataclass(frozen=True)
class KeywordResponse:
    question: str
    k: int
    hits: tuple[RankedHit, ...]


class KeywordRetriever:
    def __init__(self, chunks: list[Chunk]):
        self.nodes = [lexical_node(chunk) for chunk in chunks]
        self.by_id = {node.node_id: node for node in self.nodes}
        if len(self.by_id) != len(self.nodes):
            raise ValueError("Duplicate chunk node ID.")
        self.engine = BM25Retriever.from_defaults(
            nodes=self.nodes, similarity_top_k=len(self.nodes), language="en",
            skip_stemming=True, token_pattern=TOKEN_PATTERN,
        ) if self.nodes else None

    def search(self, question: str, k: int = 3) -> KeywordResponse:
        validate_k(k)
        if not isinstance(question, str) or not question.strip():
            raise ValueError("Question must not be empty.")
        question = question.strip()
        if self.engine is None:
            return KeywordResponse(question, k, ())
        matches = []
        for scored in self.engine.retrieve(question):
            if scored.score is None or not math.isfinite(scored.score):
                raise ValueError("Invalid lexical score.")
            if scored.score <= 0:
                continue
            node = self.by_id[scored.node.node_id]
            if scored.node.text != node.text or scored.node.metadata != node.metadata:
                raise ValueError("Returned chunk provenance mismatch.")
            m = node.metadata
            matches.append((float(scored.score), node.node_id, m, node.text))
        matches.sort(key=lambda row: (-row[0], row[1]))
        hits = tuple(RankedHit(identifier, m["node_id"], m["file"], m["page"],
                               m["page_label"], m["start"], m["end"], text, score, rank)
                     for rank, (score, identifier, m, text) in enumerate(matches[:k], 1))
        return KeywordResponse(question, k, hits)
