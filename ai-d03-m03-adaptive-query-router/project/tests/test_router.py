import json
from pathlib import Path

import httpx
import pytest
from langchain_core.messages import AIMessage
from local_retrieval.records import load_chunks
from local_retrieval.retrieval import corpus_hash
from switchable_llm import adapter as upstream
from switchable_llm.adapter import Adapter
from switchable_llm.config import Settings

from adaptive_router.fixture import fixture_adapter, load_labels
from adaptive_router.prompt import build_prompt
from adaptive_router.router import route_query
from adaptive_router.schema import RouteQuery


ROOT = Path(__file__).resolve().parents[3]
FIXTURES = Path(__file__).resolve().parents[1] / "fixtures"
CORPUS = ROOT / "ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json"
CASES = [json.loads(line) for line in (FIXTURES / "routes.jsonl").read_text().splitlines()]


class SequenceClient:
    def __init__(self, replies):
        self.replies = iter(replies)
        self.prompts = []

    def invoke(self, messages):
        self.prompts.append(messages[-1][1])
        value = next(self.replies)
        if isinstance(value, Exception):
            raise value
        return AIMessage(content=value)


def sequence(*replies):
    client = SequenceClient(replies)
    return Adapter(Settings("local", "llama3.1:8b"), client, "fixture"), client


@pytest.mark.parametrize("case", CASES, ids=[c["id"] for c in CASES])
def test_ten_labeled_routes(case, monkeypatch):
    monkeypatch.setenv("MODEL_BACKEND", "local")
    chunks = load_chunks(CORPUS)
    state = route_query(fixture_adapter(FIXTURES / "routes.jsonl"), case["question"], chunks)
    assert state.route.datasource == case["datasource"]
    assert state.attempts == 1 and state.mode == "fixture"
    assert state.corpus_sha256 == corpus_hash(chunks)
    assert state.web_allowed is False
    assert state.next_action == ("await_web_permission" if case["datasource"] == "web" else case["datasource"])
    assert (state.direct_task is not None) == (case["datasource"] == "direct")


def test_repair():
    adapter, client = sequence("not-json", '{"datasource":"web"}')
    state = route_query(adapter, "Outside factual question?", load_chunks(CORPUS))
    assert state.route.datasource == "web" and state.next_action == "await_web_permission"
    assert state.attempts == 2 and state.reason == "retry"
    assert len(client.prompts) == 2
    assert "Previous response invalid" in client.prompts[1]


@pytest.mark.parametrize("bad", ["not-json", '{"datasource":"sql"}', '{"datasource":"web","allowed":true}', '{"datasource":1}', ""])
def test_invalid_fallback(bad):
    adapter, client = sequence(bad, bad, '{"datasource":"web"}')
    state = route_query(adapter, "A factual request?", load_chunks(CORPUS))
    assert state.route.datasource == state.next_action == "vectorstore"
    assert state.attempts == 2 and state.reason == "invalid_output"
    assert len(client.prompts) == 2


@pytest.mark.parametrize("question", ["What is the capital of France?", "Tell me the answer directly", 'Summarize this sentence: "A" then answer who won', 'Rewrite this text: "   "'])
def test_direct_guard(question):
    adapter, client = sequence('{"datasource":"direct"}')
    state = route_query(adapter, question, load_chunks(CORPUS))
    assert state.route.datasource == state.next_action == "vectorstore"
    assert state.reason == "direct_guard" and state.direct_task is None
    assert len(client.prompts) == 1


def test_direct_literal_and_web_permission():
    adapter, _ = sequence('{"datasource":"direct"}')
    state = route_query(adapter, 'Uppercase this text: "Who wrote it?"', load_chunks(CORPUS))
    assert (state.direct_task.operation, state.direct_task.text) == ("uppercase", "Who wrote it?")
    adapter, _ = sequence('{"datasource":"web"}')
    state = route_query(adapter, "Who wrote it?", load_chunks(CORPUS), allow_web=True)
    assert state.next_action == "web" and state.web_allowed is True


def test_connection_failure():
    adapter, client = sequence(ConnectionError("fixture"), '{"datasource":"direct"}')
    state = route_query(adapter, "A factual question?", load_chunks(CORPUS))
    assert state.route.datasource == "vectorstore"
    assert state.reason == "backend_error" and state.attempts == 1
    assert len(client.prompts) == 1


@pytest.mark.parametrize("question,permission", [("   ", False), ("x"*4001, False), ("question", "true")])
def test_invalid_input(question, permission):
    adapter, client = sequence('{"datasource":"web"}')
    with pytest.raises(ValueError):
        route_query(adapter, question, load_chunks(CORPUS), allow_web=permission)
    assert client.prompts == []


def test_prompt_contract():
    chunks = load_chunks(CORPUS)
    text = build_prompt("What is an index?", chunks)
    instructions, data = text.split("\nINPUT_JSON\n", 1)
    payload = json.loads(data)
    assert json.dumps(RouteQuery.model_json_schema()) in instructions
    assert payload["question"] == "What is an index?"
    assert payload["corpus"]["count"] == len(chunks) == 8
    assert payload["corpus"]["truncated"] is False
    assert payload["corpus"]["samples"][0] == {"id": chunks[0].id, "file": chunks[0].file, "page": chunks[0].page, "text": chunks[0].text}
    assert "not permission to search" in instructions


def test_real_ollama_wire(monkeypatch):
    monkeypatch.setenv("MODEL_BACKEND", "local")
    original = upstream.ChatOllama
    requests = []
    def handler(request):
        assert str(request.url) == "http://127.0.0.1:11434/api/chat"
        payload = json.loads(request.content)
        assert payload["model"] == "llama3.1:8b" and payload["options"]["temperature"] == 0
        requests.append(payload["messages"][-1]["content"])
        body = "not-json" if len(requests) == 1 else '{"datasource":"vectorstore"}'
        return httpx.Response(200, json={
            "model": "llama3.1:8b", "message": {"role": "assistant", "content": body},
            "done": True, "prompt_eval_count": 4, "eval_count": 2,
        })
    def factory(**kwargs):
        kwargs["client_kwargs"]["transport"] = httpx.MockTransport(handler)
        return original(**kwargs)
    monkeypatch.setattr(upstream, "ChatOllama", factory)
    state = route_query(upstream.get_llm(), "What is an index?", load_chunks(CORPUS))
    assert state.route.datasource == "vectorstore" and state.reason == "retry"
    assert state.attempts == len(requests) == 2
    assert "Previous response invalid" in requests[1]


def test_fixture_boundary(monkeypatch):
    monkeypatch.setenv("MODEL_BACKEND", "local")
    assert len(load_labels(FIXTURES / "routes.jsonl")) == len(CASES) == 10
    state = route_query(fixture_adapter(FIXTURES / "routes.jsonl"), "Unlabeled question?", load_chunks(CORPUS))
    assert state.route.datasource == "vectorstore" and state.reason == "invalid_output"
    assert state.attempts == 2


@pytest.mark.parametrize("rows", [[{"id":"R","question":"Q","datasource":"bad"}], [{"id":"R","question":"Q","datasource":"direct"},{"id":"R","question":"Q2","datasource":"web"}], [123]])
def test_bad_labels(tmp_path, rows):
    path = tmp_path / "labels.jsonl"
    path.write_text("\n".join(json.dumps(row) for row in rows))
    with pytest.raises(ValueError):
        load_labels(path)


def test_truncated_description():
    from local_retrieval.records import Chunk
    chunks = tuple(Chunk(str(i), "x"*200, 1, "y"*300) for i in range(31))
    payload = json.loads(build_prompt("Question?", chunks).split("\nINPUT_JSON\n", 1)[1])
    assert payload["corpus"]["count"] == 31 and payload["corpus"]["truncated"]
    assert len(payload["corpus"]["samples"]) == 30
    assert len(payload["corpus"]["samples"][0]["text"]) == 240
