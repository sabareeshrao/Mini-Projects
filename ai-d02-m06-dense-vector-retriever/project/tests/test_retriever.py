from contextlib import closing
from dataclasses import replace

import pytest
from qdrant_client import QdrantClient
from qdrant_document_index.index import Contract, DocumentIndex
from local_text_embedding.fixture import FIXTURE_ID, QUERY, FixtureEncoder, sample_chunks
from local_text_embedding.pipeline import embed_chunks
from local_text_embedding.records import Embedding

from dense_vector_retriever.retriever import DenseRetriever


@pytest.fixture
def index(tmp_path):
    with closing(QdrantClient(path=str(tmp_path / "vectors"))) as client:
        yield DocumentIndex(client, "documents", Contract(FIXTURE_ID, 3), create=True)


@pytest.fixture
def seeded(index):
    index.add(embed_chunks(sample_chunks(), FixtureEncoder()))
    return index


def test_top_two_gold_page_and_scores(seeded):
    response = DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 2)
    assert response.k == 2 and response.model_id == FIXTURE_ID
    assert [hit.rank for hit in response.hits] == [1, 2]
    assert [(hit.file, hit.page) for hit in response.hits] == [("demo.pdf", 1), ("demo.pdf", 2)]
    assert [hit.score for hit in response.hits] == pytest.approx([1.0, 0.8])
    assert response.hits[0].text == sample_chunks()[0].text
    assert response.hits[0].node_id == sample_chunks()[0].node_id


def test_limit_one(seeded):
    hits = DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 1).hits
    assert len(hits) == 1 and hits[0].page == 1


def test_k_larger_than_collection(seeded):
    hits = DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 50).hits
    assert len(hits) == 3 and [h.page for h in hits] == [1, 2, 3]


@pytest.mark.parametrize("k", [0, -1, 51, True, 1.5, "2"])
def test_reject_invalid_k(seeded, k):
    with pytest.raises(ValueError, match="k must be"):
        DenseRetriever(seeded, FixtureEncoder()).search(QUERY, k)


def test_empty_collection(index):
    assert DenseRetriever(index, FixtureEncoder()).search(QUERY, 3).hits == ()
    assert index.count() == 0


def test_blank_question(seeded):
    with pytest.raises(ValueError, match="Question must not be empty"):
        DenseRetriever(seeded, FixtureEncoder()).search("   ", 2)


def test_strips_outer_whitespace(seeded):
    response = DenseRetriever(seeded, FixtureEncoder()).search("  " + QUERY + " ", 2)
    assert response.question == QUERY


def test_wrong_model_same_dimensions(seeded):
    retriever = DenseRetriever(seeded, FixtureEncoder())
    with pytest.raises(ValueError, match="Embedding model identity mismatch"):
        retriever.search_vector(Embedding("other:model", (3, 4, 0)), 2)


def test_wrong_dimensions(seeded):
    retriever = DenseRetriever(seeded, FixtureEncoder())
    with pytest.raises(ValueError, match="Embedding dimension mismatch"):
        retriever.search_vector(Embedding(FIXTURE_ID, (3, 4)), 2)


def test_zero_query(seeded):
    with pytest.raises(ValueError, match="nonzero"):
        DenseRetriever(seeded, FixtureEncoder()).search_vector(Embedding(FIXTURE_ID, (0, 0, 0)), 2)


def test_wrong_encoder(seeded):
    encoder = FixtureEncoder()
    encoder.model_id = "other:model"
    with pytest.raises(ValueError, match="Query encoder model identity mismatch"):
        DenseRetriever(seeded, encoder)


def test_reopen_without_writing(tmp_path):
    folder = str(tmp_path / "persisted")
    contract = Contract(FIXTURE_ID, 3)
    with closing(QdrantClient(path=folder)) as client:
        original = DocumentIndex(client, "docs", contract, create=True)
        original.add(embed_chunks(sample_chunks(), FixtureEncoder()))
        before = DenseRetriever(original, FixtureEncoder()).search(QUERY, 3)
    with closing(QdrantClient(path=folder)) as client:
        reopened = DocumentIndex(client, "docs", contract)
        after = DenseRetriever(reopened, FixtureEncoder()).search(QUERY, 3)
        assert [replace(h, score=0) for h in after.hits] == [replace(h, score=0) for h in before.hits]
        assert [h.score for h in after.hits] == pytest.approx([h.score for h in before.hits])
        assert reopened.count() == 3


def test_missing_collection_is_not_created(tmp_path):
    with closing(QdrantClient(path=str(tmp_path / "missing"))) as client:
        with pytest.raises(ValueError, match="Collection not found"):
            DocumentIndex(client, "absent", Contract(FIXTURE_ID, 3))
        assert not client.collection_exists("absent")


def test_tied_scores_order_within_returned_set(index):
    items = embed_chunks(sample_chunks(), FixtureEncoder())
    items = [replace(item, embedding=items[0].embedding) for item in items]
    index.add(items)
    hits = DenseRetriever(index, FixtureEncoder()).search(QUERY, 3).hits
    assert [hit.point_id for hit in hits] == sorted(hit.point_id for hit in hits)
    assert [hit.score for hit in hits] == pytest.approx([1, 1, 1])


def test_reject_incomplete_adapter_results(seeded, monkeypatch):
    from llama_index.core.vector_stores.types import VectorStoreQueryResult
    monkeypatch.setattr(type(seeded.store), "query", lambda *_: VectorStoreQueryResult())
    with pytest.raises(ValueError, match="Incomplete vector store response"):
        DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 2)


def test_reject_misaligned_adapter_results(seeded, monkeypatch):
    from llama_index.core.vector_stores.types import VectorStoreQueryResult
    bad = VectorStoreQueryResult(nodes=[], similarities=[0.9], ids=[])
    monkeypatch.setattr(type(seeded.store), "query", lambda *_: bad)
    with pytest.raises(ValueError, match="result cardinality"):
        DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 2)


def test_reject_malformed_source_reference(seeded, monkeypatch):
    from llama_index.core.vector_stores.types import VectorStoreQuery
    real = seeded.store.query(VectorStoreQuery(query_embedding=[0.6, 0.8, 0], similarity_top_k=1))
    real.nodes[0].metadata["page"] = 0
    monkeypatch.setattr(type(seeded.store), "query", lambda *_: real)
    with pytest.raises(ValueError, match="Invalid stored source reference"):
        DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 1)


def test_reject_nonfinite_score(seeded, monkeypatch):
    from llama_index.core.vector_stores.types import VectorStoreQuery
    real = seeded.store.query(VectorStoreQuery(query_embedding=[0.6, 0.8, 0], similarity_top_k=1))
    real.similarities[0] = float("nan")
    monkeypatch.setattr(type(seeded.store), "query", lambda *_: real)
    with pytest.raises(ValueError, match="Invalid cosine similarity"):
        DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 1)
