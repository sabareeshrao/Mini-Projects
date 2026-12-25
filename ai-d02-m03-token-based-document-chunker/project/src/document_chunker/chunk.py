import hashlib
import json
from dataclasses import dataclass
from functools import lru_cache

import tiktoken
from llama_index.core.node_parser import SentenceSplitter
from page_ingest.records import PageRecord

SIZES = (256, 512, 1024)
ENCODING = "cl100k_base"


@lru_cache(maxsize=1)
def tokenizer():
    return tiktoken.get_encoding(ENCODING)


def tokens(text: str) -> list[int]:
    return tokenizer().encode(text, disallowed_special=())


def normalize(text: str) -> str:
    return " ".join(text.split())


@dataclass(frozen=True)
class ChunkConfig:
    size: int

    def __post_init__(self):
        if self.size not in SIZES:
            raise ValueError("Size must be 256, 512 or 1024.")

    @property
    def overlap(self) -> int:
        return self.size // 8


@dataclass(frozen=True)
class Chunk:
    node_id: str
    file: str
    page: int
    page_label: str
    label_source: str
    ordinal: int
    start: int
    end: int
    text: str
    tokens: int
    overlap_chars: int
    size: int
    target_overlap: int
    encoding: str


def stable_id(page: PageRecord, config: ChunkConfig, start: int,
              end: int, text: str) -> str:
    identity = [page.file, page.page, ENCODING, config.size,
                config.overlap, start, end, text]
    payload = json.dumps(identity, ensure_ascii=False, separators=(",", ":"))
    return hashlib.sha256(payload.encode("utf-8")).hexdigest()


def aligned_spans(text: str, pieces: list[str]):
    previous_start, covered = -1, 0
    for piece in pieces:
        start = text.find(piece, previous_start + 1)
        while start != -1 and start + len(piece) <= covered:
            start = text.find(piece, start + 1)
        if start == -1 or (start > covered and text[covered:start].strip()):
            raise ValueError("Splitter text cannot be aligned without losing evidence.")
        end = start + len(piece)
        yield start, end, max(0, covered - start)
        previous_start, covered = start, end
    if text[covered:].strip():
        raise ValueError("Splitter did not cover the full page.")


def split_with_budget(text: str, config: ChunkConfig) -> list[str]:
    budget = config.size
    while budget > config.overlap:
        splitter = SentenceSplitter(
            chunk_size=budget, chunk_overlap=config.overlap, tokenizer=tokens,
        )
        pieces = splitter.split_text(text)
        largest = max((len(tokens(piece)) for piece in pieces), default=0)
        if largest <= config.size:
            return pieces
        budget -= max(1, largest - config.size)
    raise ValueError("Cannot satisfy the token budget with this overlap.")


def chunk_page(page: PageRecord, config: ChunkConfig) -> list[Chunk]:
    if page.status != "text":
        return []
    text = normalize(page.cleaned_text or "")
    if not text:
        return []
    pieces = split_with_budget(text, config)
    chunks = []
    for i, (piece, span) in enumerate(zip(pieces, aligned_spans(text, pieces), strict=True)):
        start, end, overlap = span
        count = len(tokens(piece))
        if not 0 < count <= config.size:
            raise ValueError("Chunk exceeds the configured token budget.")
        chunks.append(Chunk(
            stable_id(page, config, start, end, piece),
            page.file, page.page, page.page_label, page.label_source,
            i, start, end, piece, count, overlap,
            config.size, config.overlap, ENCODING,
        ))
    return chunks


def chunk_pages(pages: list[PageRecord], config: ChunkConfig) -> list[Chunk]:
    identities = [(page.file, page.page) for page in pages]
    if len(set(identities)) != len(pages):
        raise ValueError("Duplicate physical page identity.")
    return [chunk for page in pages for chunk in chunk_page(page, config)]
