from dataclasses import replace

import pytest
from llama_index.core.schema import MetadataMode

from bm25_keyword_retriever.experiment import fixture_chunks
from bm25_keyword_retriever.retriever import KeywordRetriever, lexical_node
from qdrant_document_index.index import point_id


@pytest.fixture(scope="module")
def retriever():
    return KeywordRetriever(fixture_chunks())


@pytest.mark.parametrize("query,page", [("ERR-42", 1), ("err-43", 2), ("TLS", 1)])
def test_exact_compound_and_acronym(retriever, query, page):
    hits = retriever.search(query, 3).hits
    assert len(hits) == 1 and hits[0].page == page
    assert hits[0].rank == 1 and hits[0].score > 0


def test_exact_name_and_k(retriever):
    both = retriever.search("Northstar", 5).hits
    assert {hit.page for hit in both} == {1, 2}
    assert both[0].score == both[1].score
    assert both[0].point_id < both[1].point_id
    assert retriever.search("Northstar", 1).hits == both[:1]


@pytest.mark.parametrize("query", ["speedy lookups", "unfindable", "the", "!!!", "demo.pdf"])
def test_no_positive_evidence(retriever, query):
    assert retriever.search(query, 5).hits == ()


@pytest.mark.parametrize("k", [0, -1, True, 51, 1.5])
def test_invalid_k(retriever, k):
    with pytest.raises(ValueError, match="k must be an integer"):
        retriever.search("TLS", k)


@pytest.mark.parametrize("query", ["", "   ", None])
def test_empty_question(retriever, query):
    with pytest.raises(ValueError, match="Question must not be empty"):
        retriever.search(query)


def test_empty_collection():
    assert KeywordRetriever([]).search("TLS", 5).hits == ()


def test_duplicate_chunk_rejected():
    chunks = fixture_chunks()
    with pytest.raises(ValueError, match="Duplicate chunk"):
        KeywordRetriever(chunks + chunks)


def test_preserve_identity_and_exclude_metadata(retriever):
    chunks = {chunk.node_id: chunk for chunk in fixture_chunks()}
    hit = retriever.search("ERR-42").hits[0]
    chunk = chunks[hit.node_id]
    assert hit.point_id == point_id(chunk.node_id)
    assert (hit.file, hit.page, hit.page_label, hit.text, hit.start, hit.end) == (
        chunk.file, chunk.page, chunk.page_label, chunk.text, chunk.start, chunk.end)
    node = lexical_node(chunk)
    assert node.get_content(metadata_mode=MetadataMode.EMBED) == chunk.text


@pytest.mark.parametrize("changes", [{"page": 0}, {"end": 10000}, {"node_id": "bad"}])
def test_bad_chunk_rejected(changes):
    chunk = replace(fixture_chunks()[0], **changes)
    with pytest.raises(ValueError):
        lexical_node(chunk)
