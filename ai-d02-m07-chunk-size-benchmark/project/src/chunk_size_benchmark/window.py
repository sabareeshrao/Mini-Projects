import math
from functools import lru_cache

from local_text_embedding.bge import BgeEncoder, MAX_TOKENS
from local_text_embedding.records import Embedding
from local_text_embedding.similarity import unit

WINDOW_CONTENT = 480
POLICY = "nonoverlap-window480-unit-mean-v1"


def windows(text: str, tokenizer) -> list[str]:
    if not text.strip():
        raise ValueError("Passage must not be empty.")
    parts = []
    remaining = text
    while len(tokenizer.encode(remaining).ids) > MAX_TOKENS:
        content = tokenizer.encode(remaining, add_special_tokens=False)
        cut = content.offsets[WINDOW_CONTENT][0] if len(content.ids) > WINDOW_CONTENT else len(remaining) // 2
        if not 0 < cut < len(remaining):
            cut = len(remaining) // 2
        while cut > 0 and len(tokenizer.encode(remaining[:cut]).ids) > MAX_TOKENS:
            cut //= 2
        if cut <= 0 or not remaining[:cut].strip():
            raise ValueError("Cannot split a passage into safe model windows.")
        parts.append(remaining[:cut])
        remaining = remaining[cut:]
    if remaining.strip():
        parts.append(remaining)
    elif remaining and parts:
        parts[-1] += remaining
    if "".join(parts) != text:
        raise ValueError("Model windows lost original passage characters.")
    if any(len(tokenizer.encode(part).ids) > MAX_TOKENS for part in parts):
        raise ValueError("Model window exceeds the token limit.")
    return parts


class WindowEncoder:
    def __init__(self, base: BgeEncoder):
        self.base = base
        self.model_id = base.model_id + ":" + POLICY
        self.window_counts = {}

    @lru_cache(maxsize=4096)
    def encode(self, text: str, *, query: bool = False) -> Embedding:
        if query:
            vector = self.base.encode(text, query=True)
            return Embedding(self.model_id, vector.values)
        parts = windows(text, self.base.tokenizer)
        vectors = [self.base.encode(part) for part in parts]
        self.window_counts[text] = len(vectors)
        if any(v.model_id != self.base.model_id for v in vectors):
            raise ValueError("Window encoder model identity mismatch.")
        merged = tuple(math.fsum(column) / len(vectors)
                       for column in zip(*(v.values for v in vectors), strict=True))
        return Embedding(self.model_id, unit(merged))
