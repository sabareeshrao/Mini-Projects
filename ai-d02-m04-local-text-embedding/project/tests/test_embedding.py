import math
from dataclasses import replace

import pytest

from local_text_embedding.bge import verify_model
from local_text_embedding.fixture import FixtureEncoder, QUERY, sample_chunks
from local_text_embedding.pipeline import embed_chunks, search
from local_text_embedding.records import Embedding, EmbeddedChunk
from local_text_embedding.similarity import cosine, rank, unit


def vector(*values, model="geometry"):
    return Embedding(model, values)


def test_unit_and_hand_calculable_cosine():
    assert unit((3, 4, 0)) == (0.6, 0.8, 0.0)
    assert cosine(vector(3, 4, 0), vector(6, 8, 0)) == pytest.approx(1)
    assert cosine(vector(3, 4, 0), vector(0, 5, 0)) == pytest.approx(0.8)
    assert cosine(vector(3, 4, 0), vector(0, 0, 1)) == 0


def test_opposite_direction():
    assert cosine(vector(1, 0), vector(-2, 0)) == -1


@pytest.mark.parametrize("values", [(), (math.nan,), (math.inf,), (True,)])
def test_invalid_vector_values(values):
    with pytest.raises(ValueError):
        Embedding("geometry", values)


def test_empty_model_identity():
    with pytest.raises(ValueError, match="identity"):
        Embedding(" ", (1.0,))


def test_zero_norm():
    with pytest.raises(ValueError, match="nonzero"):
        cosine(vector(0, 0), vector(1, 0))


def test_dimension_mismatch():
    with pytest.raises(ValueError, match="dimension"):
        cosine(vector(1, 0), vector(1, 0, 0))


def test_model_mismatch():
    with pytest.raises(ValueError, match="identity"):
        cosine(vector(1, 0), vector(1, 0, model="different"))


def test_fixture_end_to_end():
    chunks = sample_chunks()
    query, hits = search(QUERY, chunks, FixtureEncoder())
    assert query.dimensions == 3
    assert [hit.item.chunk.page for hit in hits] == [1, 2, 3]
    assert [hit.score for hit in hits] == pytest.approx([1, 0.8, 0])
    assert all(hit.item.chunk == chunks[i] for i, hit in enumerate(hits))
    assert all(hit.item.embedding.model_id == query.model_id for hit in hits)


def test_unknown_fixture_text():
    with pytest.raises(ValueError, match="known sample"):
        FixtureEncoder().encode("unknown")


def test_blank_query():
    with pytest.raises(ValueError, match="empty"):
        search(" ", sample_chunks(), FixtureEncoder())


def test_empty_passages():
    with pytest.raises(ValueError, match="passage"):
        rank(vector(1, 0), [])


def test_duplicate_chunk():
    item = embed_chunks(sample_chunks(), FixtureEncoder())[0]
    with pytest.raises(ValueError, match="Duplicate"):
        rank(FixtureEncoder().encode(QUERY, query=True), [item, item])


def test_tie_breaks_by_node_id():
    chunks = sample_chunks()
    items = [EmbeddedChunk(chunk, vector(1, 0)) for chunk in chunks]
    hits = rank(vector(1, 0), list(reversed(items)))
    assert [hit.item.chunk.node_id for hit in hits] == sorted(c.node_id for c in chunks)


def test_encoder_identity_guard():
    class WrongEncoder(FixtureEncoder):
        def encode(self, text, *, query=False):
            return replace(super().encode(text, query=query), model_id="wrong")

    with pytest.raises(ValueError, match="Query encoder"):
        search(QUERY, sample_chunks(), WrongEncoder())
    with pytest.raises(ValueError, match="Passage encoder"):
        embed_chunks(sample_chunks(), WrongEncoder())


def test_model_artifact_hash_guard(tmp_path):
    (tmp_path / "tokenizer.json").write_text("tampered")
    with pytest.raises(ValueError, match="checksum"):
        verify_model(tmp_path)
