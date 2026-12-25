import json
from pathlib import Path

import httpx
import pytest

from switchable_llm.config import Settings, load_settings

from local_retrieval import embeddings as module
from local_retrieval.embeddings import CheckedEmbeddings, KeywordFixture, get_embeddings
from local_retrieval.records import RetrievalError, load_chunks, parse_chunks
from local_retrieval.retrieval import build_index, retrieve

FIXTURES = Path(__file__).resolve().parents[1] / "fixtures"
LOCAL = Settings("local", "llama3.1:8b")


@pytest.fixture
def indexed():
    chunks = load_chunks(FIXTURES / "chunks.json")
    embedder = get_embeddings(fixture=True)
    return build_index(chunks, embedder), embedder


def test_top_six(indexed):
    index, embedder = indexed
    reply = retrieve(index, "index query", embedder, LOCAL)
    assert [hit.id for hit in reply.hits] == ["E8", "E2", "E1", "E5", "E3", "E4"]
    assert reply.hits[0].score == pytest.approx(1.0)
    assert (reply.hits[0].file, reply.hits[0].page) == ("fixture-search.pdf", 8)
    assert reply.hits[0].text == "Index lookup narrows the query to relevant records."


def test_chat_backend_independence(indexed, monkeypatch):
    index, embedder = indexed
    monkeypatch.setenv("MODEL_BACKEND", "local")
    local = retrieve(index, "index query", embedder, load_settings())
    monkeypatch.setenv("MODEL_BACKEND", "api")
    monkeypatch.setenv("API_MODEL", "fixture-model")
    monkeypatch.setenv("OPENAI_API_KEY", "fixture-only")
    api = retrieve(index, "index query", embedder, load_settings())
    assert (local.chat_backend, api.chat_backend) == ("local", "api")
    assert local.hits == api.hits
    assert local.corpus_sha256 == api.corpus_sha256 == index.corpus_sha256
    assert local.embedding_id == api.embedding_id == index.embedding_id


@pytest.mark.parametrize("identity", ["fixture:keywords-v1", "fixture:other-v1"])
def test_incompatible_provider(indexed, identity):
    index, _ = indexed
    other = CheckedEmbeddings(identity, KeywordFixture())
    other.dimension = index.dimension
    with pytest.raises(RetrievalError) as caught:
        retrieve(index, "index query", other, LOCAL)
    assert caught.value.code == "embedding_mismatch"


@pytest.mark.parametrize("vector", [[1.0], [0.0]*8, [float("nan")]*8, ["x"]*8, [True]*8])
def test_invalid_query_vectors(indexed, monkeypatch, vector):
    index, embedder = indexed
    monkeypatch.setattr(embedder.raw, "embed_query", lambda _: vector)
    with pytest.raises(RetrievalError) as caught:
        retrieve(index, "index query", embedder, LOCAL)
    assert caught.value.code in {"embedding_mismatch", "invalid_vector"}


def test_blank_query_does_not_embed(indexed, monkeypatch):
    index, embedder = indexed
    monkeypatch.setattr(embedder.raw, "embed_query", lambda _: pytest.fail("Unexpected embedding"))
    with pytest.raises(RetrievalError, match="Query cannot be empty"):
        retrieve(index, "   ", embedder, LOCAL)


@pytest.mark.parametrize("raw", [[], [{"id":"E1","file":"x","page":True,"text":"index"}],
    [{"id":"E1","file":"x","page":1,"text":"index"}]*2])
def test_invalid_corpus(raw):
    with pytest.raises(RetrievalError) as caught:
        parse_chunks(raw)
    assert caught.value.code == "invalid_corpus"


def test_synthetic_question_set():
    ids = {c.id for c in load_chunks(FIXTURES / "chunks.json")}
    rows = [json.loads(line) for line in (FIXTURES / "qa.jsonl").read_text().splitlines()]
    assert len(rows) == len({row["id"] for row in rows}) == 30
    assert [sum(r["kind"] == kind for r in rows) for kind in ("single","multi","unanswerable")] == [20,5,5]
    assert all(set(r["gold_ids"]) <= ids for r in rows)
    assert all(bool(r["gold_ids"]) == bool(r["reference_answer"]) for r in rows)


def test_ollama_sdk_wire(monkeypatch):
    original = module.OllamaEmbeddings
    calls = []
    def handler(request):
        assert str(request.url) == "http://127.0.0.1:11434/api/embed"
        payload = json.loads(request.content)
        assert payload["model"] == "nomic-embed-text"
        calls.append(payload["input"])
        vectors = KeywordFixture().embed_documents(payload["input"])
        return httpx.Response(200, json={"model": "nomic-embed-text", "embeddings": vectors})
    def factory(**kwargs):
        assert kwargs["client_kwargs"]["trust_env"] is False
        kwargs["client_kwargs"]["transport"] = httpx.MockTransport(handler)
        return original(**kwargs)
    monkeypatch.setattr(module, "OllamaEmbeddings", factory)
    embedder = get_embeddings()
    chunks = load_chunks(FIXTURES / "chunks.json")
    index = build_index(chunks, embedder)
    reply = retrieve(index, "index query", embedder, LOCAL)
    assert reply.embedding_id == "ollama:nomic-embed-text"
    assert reply.hits[0].id == "E8" and len(calls) == 2
    assert calls == [[c.text for c in chunks], ["index query"]]


def test_ollama_connection_failure(monkeypatch):
    original = module.OllamaEmbeddings
    def handler(request):
        raise httpx.ConnectError("fixture refused", request=request)
    def factory(**kwargs):
        kwargs["client_kwargs"]["transport"] = httpx.MockTransport(handler)
        return original(**kwargs)
    monkeypatch.setattr(module, "OllamaEmbeddings", factory)
    with pytest.raises(RetrievalError) as caught:
        build_index(load_chunks(FIXTURES / "chunks.json"), get_embeddings())
    assert caught.value.code == "embedding_failed"
