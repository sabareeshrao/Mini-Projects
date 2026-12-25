import math
import os
from pathlib import Path

import pytest

from local_text_embedding.bge import BgeEncoder, DIMENSIONS, MODEL_ID
from local_text_embedding.fixture import QUERY, sample_chunks
from local_text_embedding.pipeline import search


@pytest.fixture(scope="module")
def encoder():
    return BgeEncoder(Path(os.environ["BGE_MODEL_DIR"]))


def test_real_vectors_and_semantic_ranking(encoder):
    query, hits = search(QUERY, sample_chunks(), encoder)
    assert query.model_id == MODEL_ID
    assert query.dimensions == DIMENSIONS == 384
    assert math.hypot(*query.values) == pytest.approx(1)
    assert [hit.item.chunk.page for hit in hits] == [1, 2, 3]
    assert hits[0].score > hits[1].score > hits[2].score
    assert all(hit.item.embedding.dimensions == 384 for hit in hits)


def test_repeatability(encoder):
    assert encoder.encode(QUERY, query=True) == encoder.encode(QUERY, query=True)


def test_no_silent_truncation(encoder):
    with pytest.raises(ValueError, match="512-token limit"):
        encoder.encode("database " * 600)


def test_blank_text(encoder):
    with pytest.raises(ValueError, match="empty"):
        encoder.encode(" ")
