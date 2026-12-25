from dataclasses import asdict, dataclass
from uuid import NAMESPACE_URL, uuid5

from llama_index.core.schema import TextNode
from llama_index.core.vector_stores.types import VectorStoreQuery
from llama_index.vector_stores.qdrant import QdrantVectorStore
from qdrant_client import QdrantClient, models

from local_text_embedding.records import EmbeddedChunk, Embedding
from local_text_embedding.similarity import unit

DENSE = "text-dense"
SCHEMA = "d02-m05-v1"


@dataclass(frozen=True)
class Contract:
    model_id: str
    dimensions: int

    def __post_init__(self):
        if not isinstance(self.model_id, str) or not self.model_id.strip():
            raise ValueError("Model identity must not be empty.")
        if type(self.dimensions) is not int or self.dimensions < 1:
            raise ValueError("Dimensions must be a positive integer.")

    def metadata(self) -> dict:
        return {"schema": SCHEMA, "model_id": self.model_id, "dimensions": self.dimensions}

    def vector(self, embedding: Embedding) -> list[float]:
        if embedding.model_id != self.model_id:
            raise ValueError("Embedding model identity mismatch.")
        if embedding.dimensions != self.dimensions:
            raise ValueError("Embedding dimension mismatch.")
        return list(unit(embedding.values))


def point_id(node_id: str) -> str:
    if len(node_id) != 64 or any(c not in "0123456789abcdef" for c in node_id):
        raise ValueError("Expected a stable SHA-256 chunk ID.")
    return str(uuid5(NAMESPACE_URL, "gradstudio:d02-m05:" + node_id))


def to_node(item: EmbeddedChunk, contract: Contract) -> TextNode:
    chunk = item.chunk
    if not chunk.file or chunk.page < 1 or not chunk.text.strip():
        raise ValueError("Invalid source chunk provenance.")
    if chunk.start < 0 or chunk.end - chunk.start != len(chunk.text):
        raise ValueError("Invalid source chunk offsets.")
    metadata = asdict(chunk)
    text = metadata.pop("text")
    metadata["model_id"] = contract.model_id
    return TextNode(id_=point_id(chunk.node_id), text=text, metadata=metadata,
                    embedding=contract.vector(item.embedding))


@dataclass(frozen=True)
class Hit:
    point_id: str
    node_id: str
    file: str
    page: int
    page_label: str
    start: int
    end: int
    text: str
    score: float


class DocumentIndex:
    def __init__(self, client: QdrantClient, name: str, contract: Contract, *, create=False):
        self.client, self.name, self.contract = client, name, contract
        if not client.collection_exists(name):
            if not create:
                raise ValueError("Collection not found; seed it first.")
            client.create_collection(
                collection_name=name, vectors_config={DENSE: models.VectorParams(
                    size=contract.dimensions, distance=models.Distance.COSINE)},
                metadata=contract.metadata(),
            )
        self.check_contract()
        self.store = QdrantVectorStore(client=client, collection_name=name,
                                       dense_vector_name=DENSE, index_doc_id=False)

    def check_contract(self):
        config = self.client.get_collection(self.name).config
        if config.metadata != self.contract.metadata():
            raise ValueError("Collection model/schema identity mismatch; use a new collection.")
        vectors = config.params.vectors
        if not isinstance(vectors, dict) or set(vectors) != {DENSE}:
            raise ValueError("Collection vector layout mismatch.")
        spec = vectors[DENSE]
        if spec.size != self.contract.dimensions or spec.distance != models.Distance.COSINE:
            raise ValueError("Collection dimension/distance mismatch.")

    def add(self, items: list[EmbeddedChunk]) -> list[str]:
        if not items:
            raise ValueError("At least one embedded chunk is required.")
        self.check_contract()
        nodes = [to_node(item, self.contract) for item in items]
        ids = [node.node_id for node in nodes]
        if len(set(ids)) != len(ids):
            raise ValueError("Duplicate chunk node ID.")
        return self.store.add(nodes)

    def count(self) -> int:
        self.check_contract()
        return self.client.count(self.name, exact=True).count

    def check_payload(self, identifier: str, metadata: dict):
        if metadata.get("model_id") != self.contract.model_id:
            raise ValueError("Stored point model identity mismatch.")
        if identifier != point_id(metadata["node_id"]):
            raise ValueError("Stored point source identity mismatch.")

    def inspect(self) -> dict:
        self.check_contract()
        points, _ = self.client.scroll(self.name, limit=1, with_payload=True, with_vectors=False)
        sample = None
        if points:
            point = points[0]
            payload = point.payload or {}
            self.check_payload(str(point.id), payload)
            fields = ("node_id", "file", "page", "page_label", "start", "end", "model_id")
            sample = {"point_id": str(point.id), **{key: payload[key] for key in fields}}
        return {"collection": self.name, **self.contract.metadata(),
                "point_count": self.count(), "sample": sample}

    def lookup(self, query: Embedding) -> Hit | None:
        self.check_contract()
        result = self.store.query(VectorStoreQuery(
            query_embedding=self.contract.vector(query), similarity_top_k=1))
        if not result.nodes:
            return None
        node = result.nodes[0]
        self.check_payload(node.node_id, node.metadata)
        m = node.metadata
        return Hit(node.node_id, m["node_id"], m["file"], m["page"], m["page_label"],
                   m["start"], m["end"], node.text, float(result.similarities[0]))
