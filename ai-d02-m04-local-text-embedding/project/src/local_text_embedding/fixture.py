from document_chunker.chunk import Chunk, ChunkConfig, chunk_pages
from page_ingest.records import PageRecord

from .records import Embedding

QUERY = "fast database lookups"
PASSAGES = (
    "A database index lets a query locate matching records quickly without scanning each row.",
    "Database administrators schedule nightly backups and check storage capacity.",
    "A green parrot feeds on berries in a tropical forest.",
)
FIXTURE_ID = "fixture:geometry-v1"


def sample_chunks() -> list[Chunk]:
    pages = [PageRecord("demo.pdf", i, str(i), "physical_index", "text", text, text)
             for i, text in enumerate(PASSAGES, 1)]
    return chunk_pages(pages, ChunkConfig(256))


class FixtureEncoder:
    model_id = FIXTURE_ID

    def encode(self, text: str, *, query: bool = False) -> Embedding:
        mapping = {(QUERY, True): (3.0, 4.0, 0.0),
                   (PASSAGES[0], False): (6.0, 8.0, 0.0),
                   (PASSAGES[1], False): (0.0, 5.0, 0.0),
                   (PASSAGES[2], False): (0.0, 0.0, 1.0)}
        if (text, query) not in mapping:
            raise ValueError("Fixture supports only the known sample inputs.")
        return Embedding(self.model_id, mapping[text, query])
