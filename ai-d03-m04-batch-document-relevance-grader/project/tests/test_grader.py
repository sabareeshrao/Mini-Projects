import json
from dataclasses import replace
from pathlib import Path

import httpx
import pytest
from langchain_core.messages import AIMessage
from local_retrieval.records import RetrievalError, load_chunks
from local_retrieval.embeddings import get_embeddings
from local_retrieval.retrieval import build_index, retrieve
from switchable_llm import adapter as upstream
from switchable_llm.adapter import Adapter
from switchable_llm.config import Settings

from document_grader.fixture import FixtureGradeClient, load_labels
from document_grader.grader import grade_documents


ROOT = Path(__file__).resolve().parents[3]
FIXTURES = Path(__file__).resolve().parents[1] / "fixtures"
CORPUS = ROOT / "ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json"
CASES = [json.loads(line) for line in (FIXTURES / "relevance.jsonl").read_text().splitlines()]
SETTINGS = Settings("local", "llama3.1:8b")


def search_for(question: str):
    chunks = load_chunks(CORPUS)
    embedder = get_embeddings(fixture=True)
    return retrieve(build_index(chunks, embedder), question, embedder, SETTINGS)


class CountingFixture(FixtureGradeClient):
    def __init__(self):
        super().__init__(load_labels(FIXTURES / "relevance.jsonl"))
        self.prompts = []

    def invoke(self, messages):
        self.prompts.append(messages[-1][1])
        return super().invoke(messages)


@pytest.mark.parametrize("case", CASES, ids=[c["id"] for c in CASES])
def test_labeled_batches(case):
    search = search_for(case["question"])
    client = CountingFixture()
    state = grade_documents(Adapter(SETTINGS, client, "fixture"), case["question"], search)
    assert len(search.hits) == len(state.grades) == 6
    assert state.model_calls == len(client.prompts) == 1
    assert state.relevant_count == len(case["relevant_ids"])
    expected = tuple(h for h in search.hits if h.id in case["relevant_ids"])
    assert state.relevant_hits == expected and all(a is b for a, b in zip(state.relevant_hits, expected))
    assert state.status == "ok" and not state.issues and state.mode == "fixture"
    assert state.corpus_sha256 == search.corpus_sha256 and state.embedding_id == search.embedding_id
    payload = json.loads(client.prompts[0].split("\nINPUT_JSON\n", 1)[1])
    assert payload == {"question": case["question"], "documents": [{"id": h.id, "text": h.text} for h in search.hits]}


class RawClient:
    def __init__(self, content):
        self.content = content
        self.calls = 0

    def invoke(self, messages):
        self.calls += 1
        if isinstance(self.content, Exception):
            raise self.content
        return AIMessage(content=self.content)


def raw_grade(search, content):
    client = RawClient(content)
    return grade_documents(Adapter(SETTINGS, client, "fixture"), CASES[2]["question"], search), client


def test_mixed_bad_rows():
    search = search_for(CASES[2]["question"])
    a, b, c, d, e, f = (h.id for h in search.hits)
    rows = [{"id": a, "relevant": True}, {"id": b, "relevant": True}, {"id": b, "relevant": False},
            {"id": c, "relevant": "true"}, {"id": "UNKNOWN", "relevant": True}, {"id": d, "relevant": False}]
    state, client = raw_grade(search, json.dumps({"grades": rows}))
    assert state.relevant_count == 1 and state.relevant_hits == (search.hits[0],)
    assert [g.id for g in state.grades] == [a, b, c, d, e, f]
    assert [g.status for g in state.grades] == ["accepted", "duplicate", "invalid", "accepted", "missing", "missing"]
    assert state.status == "partial" and state.model_calls == client.calls == 1
    assert set(state.issues) == {"duplicate_id", "invalid_grade", "unknown_or_missing_id", "missing_grade"}


def test_reverse_order():
    search = search_for(CASES[2]["question"])
    rows = [{"id": h.id, "relevant": h.id in {"E2", "E8"}} for h in reversed(search.hits)]
    state, client = raw_grade(search, json.dumps({"grades": rows}))
    assert tuple(g.id for g in state.grades) == tuple(h.id for h in search.hits)
    assert tuple(h.id for h in state.relevant_hits) == ("E8", "E2")
    assert state.status == "ok" and client.calls == 1


def test_count_mismatch():
    search = search_for(CASES[2]["question"])
    state, client = raw_grade(search, json.dumps({"grades": [{"id": search.hits[0].id, "relevant": True}]}))
    assert state.status == "partial" and state.relevant_count == 1
    assert "count_mismatch" in state.issues and state.issues.count("missing_grade") == 5
    assert all(g.status == "missing" and not g.relevant for g in state.grades[1:])
    assert client.calls == 1


@pytest.mark.parametrize("bad", ["not-json", " ", '{"grades":{} }', '{"grades":[],"extra":true}', json.dumps({"grades":[{}]*13}), '{"grades":[],"grades":[]}'])
def test_invalid_envelope(bad):
    search = search_for(CASES[2]["question"])
    state, client = raw_grade(search, bad)
    assert state.status == "batch_invalid" and state.relevant_count == 0
    assert all(not g.relevant and g.status == "batch_invalid" for g in state.grades)
    assert state.model_calls == client.calls == 1


@pytest.mark.parametrize("row", [{"relevant": 1}, {"relevant": True, "extra": 1}, {"id": " E8", "relevant": True}])
def test_bad_grade(row):
    search = search_for(CASES[2]["question"])
    state, _ = raw_grade(search, json.dumps({"grades": [{"id": search.hits[0].id} | row]}))
    assert state.relevant_count == 0 and state.status == "partial"
    assert not any(g.relevant for g in state.grades)


def test_failure_and_empty():
    search = search_for(CASES[2]["question"])
    state, client = raw_grade(search, ConnectionError("fixture"))
    assert state.status == "backend_error" and state.relevant_count == 0
    assert state.model_calls == client.calls == 1
    state, client = raw_grade(replace(search, hits=()), "unused")
    assert state.status == "empty" and state.grades == state.relevant_hits == ()
    assert state.relevant_count == state.model_calls == client.calls == 0


@pytest.mark.parametrize("kind", ["duplicate", "score", "page", "oversize"])
def test_invalid_hits(kind):
    search = search_for(CASES[2]["question"])
    h = search.hits[0]
    variants = {"duplicate": (h, h), "score": (replace(h, score=float("nan")),),
                "page": (replace(h, page=0),), "oversize": search.hits + (h,)}
    client = RawClient("unused")
    with pytest.raises((ValueError, RetrievalError)):
        grade_documents(Adapter(SETTINGS, client, "fixture"), CASES[2]["question"], replace(search, hits=variants[kind]))
    assert client.calls == 0


def test_real_ollama_wire(monkeypatch):
    monkeypatch.setenv("MODEL_BACKEND", "local")
    original = upstream.ChatOllama
    requests = []
    search = search_for(CASES[2]["question"])
    def handler(request):
        assert str(request.url) == "http://127.0.0.1:11434/api/chat"
        payload = json.loads(request.content)
        assert payload["model"] == "llama3.1:8b" and payload["options"]["temperature"] == 0
        data = json.loads(payload["messages"][-1]["content"].split("\nINPUT_JSON\n", 1)[1])
        requests.append(data)
        assert data["documents"] == [{"id": h.id, "text": h.text} for h in search.hits]
        body = json.dumps({"grades": [{"id": d["id"], "relevant": d["id"] in {"E2", "E8"}} for d in data["documents"]]})
        return httpx.Response(200, json={"model": "llama3.1:8b", "message": {"role": "assistant", "content": body},
                                        "done": True, "prompt_eval_count": 4, "eval_count": 2})
    def factory(**kwargs):
        kwargs["client_kwargs"]["transport"] = httpx.MockTransport(handler)
        return original(**kwargs)
    monkeypatch.setattr(upstream, "ChatOllama", factory)
    state = grade_documents(upstream.get_llm(), CASES[2]["question"], search)
    assert state.model_calls == len(requests) == 1
    assert state.relevant_count == 2 and state.status == "ok"
    assert tuple(h.id for h in state.relevant_hits) == ("E8", "E2")


@pytest.mark.parametrize("row", [{"id":"x","question":"q","relevant_ids":["E1","E1"]}, {"id":"x","question":"q","relevant_ids":[True]}, {"id":"x","question":"q"}])
def test_invalid_labels(tmp_path, row):
    path = tmp_path / "labels.jsonl"
    path.write_text(json.dumps(row))
    with pytest.raises(ValueError):
        load_labels(path)
