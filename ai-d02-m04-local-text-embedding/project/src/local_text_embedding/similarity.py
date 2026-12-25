import math

from .records import Embedding, EmbeddedChunk, Hit


def unit(values: tuple[float, ...]) -> tuple[float, ...]:
    norm = math.hypot(*values)
    if not math.isfinite(norm) or norm == 0:
        raise ValueError("Vector norm must be finite and nonzero.")
    return tuple(value / norm for value in values)


def cosine(left: Embedding, right: Embedding) -> float:
    if left.model_id != right.model_id:
        raise ValueError("Embedding model identity mismatch.")
    if left.dimensions != right.dimensions:
        raise ValueError("Embedding dimension mismatch.")
    a, b = unit(left.values), unit(right.values)
    score = math.fsum(x * y for x, y in zip(a, b, strict=True))
    return min(1.0, max(-1.0, score))


def rank(query: Embedding, items: list[EmbeddedChunk]) -> list[Hit]:
    if not items:
        raise ValueError("At least one passage is required.")
    ids = [item.chunk.node_id for item in items]
    if len(set(ids)) != len(ids):
        raise ValueError("Duplicate chunk node ID.")
    hits = [Hit(item, cosine(query, item.embedding)) for item in items]
    return sorted(hits, key=lambda hit: (-hit.score, hit.item.chunk.node_id))
