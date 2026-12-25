import math
import re

from langchain_core.embeddings import Embeddings
from langchain_ollama import OllamaEmbeddings
from langsmith import tracing_context

from .records import RetrievalError


VOCABULARY = ("cache", "index", "query", "embedding", "page", "vector", "model", "backup")


class KeywordFixture(Embeddings):
    def embed_query(self, text: str) -> list[float]:
        words = re.findall(r"[a-z]+", text.lower())
        return [float(words.count(word)) for word in VOCABULARY]
    def embed_documents(self, texts: list[str]) -> list[list[float]]:
        return [self.embed_query(text) for text in texts]


class CheckedEmbeddings(Embeddings):
    def __init__(self, identity: str, raw: Embeddings):
        self.identity = identity
        self.raw = raw
        self.dimension: int | None = None

    def _validate(self, vectors: object, count: int) -> list[list[float]]:
        if not isinstance(vectors, list) or len(vectors) != count:
            raise RetrievalError("invalid_vector", "Unexpected embedding count.")
        output = []
        dimension = self.dimension
        for vector in vectors:
            if not isinstance(vector, list) or not vector:
                raise RetrievalError("invalid_vector", "Embedding must be a nonempty vector.")
            if any(type(n) not in (float, int) or not math.isfinite(n) for n in vector):
                raise RetrievalError("invalid_vector", "Embedding values must be finite numbers.")
            if not math.isfinite(math.hypot(*vector)) or math.hypot(*vector) == 0:
                raise RetrievalError("invalid_vector", "Embedding norm must be finite and nonzero.")
            if dimension is None:
                dimension = len(vector)
            if len(vector) != dimension:
                raise RetrievalError("embedding_mismatch", "Embedding dimensions changed.")
            output.append([float(n) for n in vector])
        self.dimension = dimension
        return output

    def embed_documents(self, texts: list[str]) -> list[list[float]]:
        try:
            with tracing_context(enabled=False):
                vectors = self.raw.embed_documents(texts)
        except Exception:
            raise RetrievalError("embedding_failed", "Local embedding request failed.") from None
        return self._validate(vectors, len(texts))

    def embed_query(self, text: str) -> list[float]:
        try:
            with tracing_context(enabled=False):
                vector = self.raw.embed_query(text)
        except Exception:
            raise RetrievalError("embedding_failed", "Local embedding request failed.") from None
        return self._validate([vector], 1)[0]


def get_embeddings(*, fixture: bool = False) -> CheckedEmbeddings:
    if fixture:
        return CheckedEmbeddings("fixture:keywords-v1", KeywordFixture())
    raw = OllamaEmbeddings(
        model="nomic-embed-text", base_url="http://127.0.0.1:11434",
        client_kwargs={"timeout": 30, "trust_env": False},
    )
    return CheckedEmbeddings("ollama:nomic-embed-text", raw)
