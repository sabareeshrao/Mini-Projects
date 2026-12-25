import math
from dataclasses import dataclass

from document_chunker.chunk import Chunk


@dataclass(frozen=True)
class Embedding:
    model_id: str
    values: tuple[float, ...]

    def __post_init__(self):
        if not isinstance(self.model_id, str) or not self.model_id.strip():
            raise ValueError("Model identity must not be empty.")
        if not isinstance(self.values, tuple) or not self.values:
            raise ValueError("Vector must be a nonempty tuple.")
        if any(type(value) not in (int, float) or not math.isfinite(value)
               for value in self.values):
            raise ValueError("Vector values must be finite.")

    @property
    def dimensions(self) -> int:
        return len(self.values)


@dataclass(frozen=True)
class EmbeddedChunk:
    chunk: Chunk
    embedding: Embedding


@dataclass(frozen=True)
class Hit:
    item: EmbeddedChunk
    score: float
