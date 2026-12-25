import json
from contextlib import contextmanager
from pathlib import Path
from dataclasses import replace
import httpx
import pytest
from adaptive_router.fixture import fixture_adapter as router_fixture
from corrective_retrieval.fixture import fixture_adapter as correction_fixture
from corrective_retrieval.pipeline import corrective_retrieve
from local_retrieval.embeddings import get_embeddings
from local_retrieval.records import load_chunks
from local_retrieval.retrieval import build_index
from web_search_tool.providers import HttpSearchProvider, tavily_client
from web_fallback.pipeline import resolve_evidence
from web_fallback.policy import parse_allow_web, sanitize_query
from web_fallback import cli
ROOT = Path(__file__).resolve().parents[3]
ROUTES = Path(__file__).resolve().parents[1] / "fixtures/routes.jsonl"
CORPUS = ROOT / "ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json"
CORRECTIONS = ROOT / "ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl"
QUESTIONS = [json.loads(line)["question"] for line in ROUTES.read_text().splitlines()]
class Harness:
    def __init__(self, response=None, status=200):
        self.chunks = load_chunks(CORPUS)
        self.local_calls, self.opens, self.requests = [], 0, []
        self.response = response if response is not None else {"results": [
            {"title": "Public fixture", "url": "https://docs.example/source", "content": "Fixture candidate evidence."}]}
        self.status = status
    def correct(self, question):
        self.local_calls.append(question)
        embedder = get_embeddings(fixture=True)
        index = build_index(self.chunks, embedder)
        return corrective_retrieve(correction_fixture(CORRECTIONS), question, index, embedder)

    def handler(self, request):
        self.requests.append(request)
        assert str(request.url) == "https://api.tavily.com/search"
        assert request.method == "POST"
        return httpx.Response(self.status, json=self.response)

    @contextmanager
    def provider(self):
        self.opens += 1
        with tavily_client("fixture-only", transport=httpx.MockTransport(self.handler)) as client:
            yield HttpSearchProvider(client)
    def run(self, question, allow_web=False):
        return resolve_evidence(question, self.chunks, router_fixture(ROUTES), self.correct,
                                self.provider, allow_web=allow_web)
@pytest.mark.parametrize("index", [0, 3, 7])
def test_deny_every_path(index):
    h = Harness()
    result = h.run(QUESTIONS[index])
    assert (result.status, result.reason) == ("refused", "web_permission_required")
    assert result.web_calls == h.opens == len(h.requests) == 0
    assert not result.http_attempts and result.search_query is None
    assert len(h.local_calls) == int(index in (3, 7))
@pytest.mark.parametrize("index,status", [(4, "local_evidence"), (5, "local_evidence"), (6, "direct")])
def test_no_unnecessary_web(index, status):
    h = Harness()
    state = h.run(QUESTIONS[index], True)
    assert state.status == status
    assert h.opens == len(h.requests) == state.web_calls == 0
    assert len(h.local_calls) == int(index != 6)
    assert len(state.local_evidence) == (0 if index == 6 else 2)
@pytest.mark.parametrize("index", [0, 3])
def test_allowed_paths(index):
    h = Harness()
    state = h.run(QUESTIONS[index], True)
    assert state.status == "web_evidence"
    assert h.opens == len(h.requests) == state.web_calls == len(state.http_attempts) == 1
    assert json.loads(h.requests[0].content)["query"] == QUESTIONS[index]
    assert state.search_query == QUESTIONS[index]
    evidence = state.web_evidence[0]
    assert (evidence.id, evidence.source_type, evidence.url) == ("W1", "web", "https://docs.example/source")
    assert evidence.text == "Fixture candidate evidence."
    assert (evidence.file, evidence.page, evidence.score) == (None, None, None)
    assert state.local_status == ("weak_evidence" if index == 3 else None)
def test_redaction_on_wire():
    h = Harness()
    state = h.run(QUESTIONS[1], True)
    payload = json.loads(h.requests[0].content)
    assert payload == {"query": "vector index", "max_results": 5, "search_depth": "basic"}
    assert state.search_query == "vector index" and state.redactions == ("email", "phone")
    assert "alice@example.com" not in repr(state) and "555-0100" not in repr(state)
@pytest.mark.parametrize("question", [
    "vector index password=example-secret", "alice@example.com", "https://example.com/private",
    "vector index /home/private", "café", "vector\nindex", "vector abcdefghijklmnopqrstuvwxyz",
    "vector account number 1234", "vector index @unknown", "1234-5678-9012-3456"])
def test_unsafe_sanitizer(question):
    with pytest.raises(ValueError):
        sanitize_query(question)
def test_unsafe_gate():
    h = Harness()
    state = h.run(QUESTIONS[2], True)
    assert (state.status, state.reason) == ("refused", "unsafe_search_query")
    assert h.opens == len(h.requests) == state.web_calls == 0
    with pytest.raises(ValueError):
        h.run(QUESTIONS[0], "false")
@pytest.mark.parametrize("raw,expected", [(None, False), ("false", False), ("TRUE", True), (" true ", True)])
def test_valid_permission(raw, expected):
    assert parse_allow_web(raw) is expected


@pytest.mark.parametrize("raw", ["", "yes", "1", "on"])
def test_invalid_permission(raw):
    with pytest.raises(ValueError): parse_allow_web(raw)
@pytest.mark.parametrize("response,http_status,reason", [
    ({"results": []}, 200, "no_web_evidence"),
    ({"results": [{"title": "x", "url": "file:///private", "content": "x"}]}, 200, "search_invalid_url"),
    ({"results": "bad"}, 200, "search_invalid_results"),
    ({"error": "unavailable"}, 503, "search_transient_http")])
def test_failed_search(response, http_status, reason):
    h = Harness(response, http_status)
    state = h.run(QUESTIONS[0], True)
    assert state.status == "refused" and state.reason == reason
    assert h.opens == len(h.requests) == state.web_calls == 1
    assert len(state.http_attempts) == 1 and not state.web_evidence


def test_duplicate_urls():
    item = {"title": "x", "url": "https://docs.example/x", "content": "x"}
    state = Harness({"results": [item, item]}).run(QUESTIONS[0], True)
    assert len(state.web_evidence) == 1
def test_preserve_weak_local():
    h = Harness()
    state = h.run(QUESTIONS[7], False)
    assert state.status == "refused" and state.local_status == "weak_evidence"
    assert [e.id for e in state.local_evidence] == ["E1"]
    assert state.local_evidence[0].source_type == "local"
    assert state.local_evidence[0].file == "fixture-cache.pdf"
    assert h.opens == len(h.requests) == 0
def test_mismatched_correction():
    h = Harness()
    def stale(question):
        return replace(h.correct(question), original_question="different")
    state = resolve_evidence(QUESTIONS[3], h.chunks, router_fixture(ROUTES), stale, h.provider, allow_web=True)
    assert state.reason == "local_state_mismatch" and state.status == "refused"
    assert h.opens == len(h.requests) == 0
@pytest.mark.parametrize("index", [0, 3])
def test_cli_tavily_denied(index, monkeypatch, capsys):
    monkeypatch.delenv("ALLOW_WEB", raising=False)
    monkeypatch.setattr(cli, "tavily_client", lambda key: pytest.fail("Tavily constructed"))
    monkeypatch.setattr("sys.argv", ["web-fallback", "--corpus", str(CORPUS), "--route-labels", str(ROUTES),
                                    "--correction-cases", str(CORRECTIONS), "--provider", "tavily", QUESTIONS[index]])
    assert cli.main() == 0
    assert json.loads(capsys.readouterr().out)["reason"] == "web_permission_required"
