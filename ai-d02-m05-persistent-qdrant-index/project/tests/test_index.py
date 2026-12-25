from contextlib import closing
from dataclasses import replace

import pytest
from qdrant_client import QdrantClient, models

from local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks
from local_text_embedding.pipeline import embed_chunks
from local_text_embedding.records import Embedding
from qdrant_document_index.cli import make_client
from qdrant_document_index.index import Contract, DENSE, DocumentIndex, point_id, to_node

CONTRACT = Contract(FIXTURE_ID, 3)


@pytest.fixture
def items():
    return embed_chunks(sample_chunks(), FixtureEncoder())


@pytest.fixture
def client(tmp_path):
    connection = QdrantClient(path=str(tmp_path / "db"))
    yield connection
    connection.close()


@pytest.fixture
def index(client):
    return DocumentIndex(client, "docs", CONTRACT, create=True)


def test_node_keeps_original_identity_and_provenance(items):
    original = items[0].chunk
    node = to_node(items[0], CONTRACT)
    assert node.node_id == point_id(original.node_id)
    assert node.metadata["node_id"] == original.node_id
    assert node.metadata["file"] == original.file
    assert node.metadata["page"] == original.page
    assert node.metadata["start"] == original.start and node.metadata["end"] == original.end
    assert node.text == original.text
    assert node.embedding == pytest.approx([0.6, 0.8, 0.0])


def test_count_inspect_and_lookup(index, items):
    ids = index.add(items)
    assert len(ids) == index.count() == 3
    snapshot = index.inspect()
    assert snapshot["model_id"] == FIXTURE_ID
    assert snapshot["sample"]["node_id"] in {item.chunk.node_id for item in items}
    hit = index.lookup(FixtureEncoder().encode(QUERY, query=True))
    assert hit.file == "demo.pdf" and hit.page == 1
    assert hit.node_id == items[0].chunk.node_id
    assert hit.text == items[0].chunk.text and hit.score == pytest.approx(1.0)


def test_idempotent_upsert(index, items):
    first = index.add(items)
    assert index.add(items) == first
    assert index.count() == 3


def test_persists_after_client_reopen(tmp_path, items):
    path = str(tmp_path / "persistent")
    with closing(QdrantClient(path=path)) as client:
        index = DocumentIndex(client, "docs", CONTRACT, create=True)
        index.add(items)
        before = index.inspect()
    with closing(QdrantClient(path=path)) as client:
        index = DocumentIndex(client, "docs", CONTRACT)
        assert index.inspect() == before
        assert index.lookup(FixtureEncoder().encode(QUERY, query=True)).page == 1


def test_reject_same_dimension_different_model(client, index, items):
    index.add(items)
    with pytest.raises(ValueError, match="identity mismatch"):
        DocumentIndex(client, "docs", Contract("other-model", 3), create=True)
    assert index.count() == 3


def test_reject_different_dimension(client, index):
    with pytest.raises(ValueError, match="identity mismatch"):
        DocumentIndex(client, "docs", Contract(FIXTURE_ID, 384))


def test_reject_unowned_collection(client):
    client.create_collection("legacy", vectors_config=models.VectorParams(size=3, distance=models.Distance.COSINE))
    with pytest.raises(ValueError, match="identity mismatch"):
        DocumentIndex(client, "legacy", CONTRACT, create=True)


def test_reject_wrong_vector_layout(client):
    client.create_collection("wrong", vectors_config={"wrong": models.VectorParams(size=3, distance=models.Distance.COSINE)},
                             metadata=CONTRACT.metadata())
    with pytest.raises(ValueError, match="layout mismatch"):
        DocumentIndex(client, "wrong", CONTRACT)


def test_reject_wrong_distance(client):
    client.create_collection("wrong", vectors_config={DENSE: models.VectorParams(size=3, distance=models.Distance.DOT)},
                             metadata=CONTRACT.metadata())
    with pytest.raises(ValueError, match="distance mismatch"):
        DocumentIndex(client, "wrong", CONTRACT)


def test_validate_whole_batch_before_write(index, items):
    bad = replace(items[1], embedding=Embedding("wrong", (1.0, 0.0, 0.0)))
    with pytest.raises(ValueError, match="identity mismatch"):
        index.add([items[0], bad])
    assert index.count() == 0


def test_reject_duplicate_ids(index, items):
    with pytest.raises(ValueError, match="Duplicate"):
        index.add([items[0], items[0]])
    assert index.count() == 0


def test_reject_zero_vector(index, items):
    bad = replace(items[0], embedding=Embedding(FIXTURE_ID, (0.0, 0.0, 0.0)))
    with pytest.raises(ValueError, match="nonzero"):
        index.add([bad])
    assert index.count() == 0


def test_empty_collection(index):
    assert index.inspect()["sample"] is None
    assert index.lookup(FixtureEncoder().encode(QUERY, query=True)) is None
    with pytest.raises(ValueError, match="At least one"):
        index.add([])


def test_reject_incompatible_query(index, items):
    index.add(items)
    with pytest.raises(ValueError, match="identity mismatch"):
        index.lookup(Embedding("wrong", (1.0, 0.0, 0.0)))
    with pytest.raises(ValueError, match="dimension mismatch"):
        index.lookup(Embedding(FIXTURE_ID, (1.0, 0.0)))


def test_reject_invalid_provenance(index, items):
    for chunk in (replace(items[0].chunk, page=0), replace(items[0].chunk, end=1),
                  replace(items[0].chunk, node_id="not-a-hash")):
        with pytest.raises(ValueError):
            index.add([replace(items[0], chunk=chunk)])
    assert index.count() == 0


def test_reject_nonlocal_url(tmp_path):
    for url in ("https://example.org", "http://0.0.0.0:6333", "http://user@127.0.0.1:6333"):
        with pytest.raises(ValueError, match="explicit local URL"):
            make_client(tmp_path, url)


def test_reject_tampered_point_payload(client, index, items):
    ids = index.add(items)
    client.set_payload("docs", payload={"model_id": "wrong"}, points=[ids[0]], wait=True)
    with pytest.raises(ValueError, match="Stored point model identity"):
        index.inspect()
