import json

import httpx
import pytest
from http_json_client.client import ClientError

from web_search_tool.cli import main
from web_search_tool.providers import HttpSearchProvider, fake_client, tavily_client
from web_search_tool.search import SearchHit, search, validate_url


def run_case(case="ok", query="vector index", limit=5):
    with fake_client(case) as client:
        return search(query, HttpSearchProvider(client), limit)


def test_normalized_hits():
    hits, trace = run_case(query=" vector index ")
    assert hits == [
        SearchHit("Vector index overview", "https://docs.example/vector-index",
                  "Fixture: an index organizes vectors for similarity search."),
        SearchHit("Nearest neighbors", "https://research.example/nearest-neighbors",
                  "Fixture: nearest-neighbor search retrieves similar vectors."),
    ]
    assert [(a.method, a.status, a.outcome) for a in trace] == [("POST", 200, "success")]


@pytest.mark.parametrize("query", ["", "  ", "x" * 401, None])
def test_invalid_query(query):
    with pytest.raises(ClientError) as error:
        search(query, None)
    assert error.value.category == "invalid_query" and not error.value.trace


@pytest.mark.parametrize("limit", [0, 6, True, 2.5])
def test_invalid_limit(limit):
    with pytest.raises(ClientError) as error:
        search("vector index", None, limit)
    assert error.value.category == "invalid_limit" and not error.value.trace


def test_empty():
    assert run_case("empty")[0] == []
    assert run_case(query="unknown")[0] == []


def test_cap():
    assert len(run_case("many")[0]) == 5
    assert len(run_case("many", limit=2)[0]) == 2


@pytest.mark.parametrize("case,category,status", [
    ("failure", "transient_http", 503), ("invalid-url", "invalid_url", 200),
    ("malformed", "invalid_results", 200),
])
def test_classified_errors(case, category, status):
    with pytest.raises(ClientError) as error:
        run_case(case)
    assert error.value.category == category
    assert [a.status for a in error.value.trace] == [status]


@pytest.mark.parametrize("url", ["file:///x", "/relative", "https://",
                                  "https://user:password@example.com", "https://a.com:xyz",
                                  "https://a.com/a b", "https://a.com\\b"])
def test_invalid_urls(url):
    with pytest.raises(ValueError, match="invalid_url"):
        validate_url(url)


def test_provider_request_contract():
    def handler(request):
        assert str(request.url) == "https://api.tavily.com/search"
        assert request.method == "POST"
        assert request.headers["Authorization"] == "Bearer test-key"
        assert request.headers["Accept"] == "application/json"
        assert json.loads(request.content) == {
            "query": "vector index", "max_results": 2, "search_depth": "basic"}
        return httpx.Response(200, json={"results": [
            {"title": " A ", "url": "https://example.com/a", "content": " B "}]})
    with tavily_client("test-key", transport=httpx.MockTransport(handler)) as client:
        hits, trace = search("vector index", HttpSearchProvider(client), 2)
    assert hits == [SearchHit("A", "https://example.com/a", "B")]
    assert trace[0].status == 200


def test_no_retry_or_fallback():
    calls = []
    def handler(request):
        calls.append(request)
        return httpx.Response(503, json={"error": "test-key"})
    with tavily_client("test-key", transport=httpx.MockTransport(handler)) as client:
        with pytest.raises(ClientError) as error:
            search("vector index", HttpSearchProvider(client))
    assert len(calls) == 1 and error.value.category == "transient_http"
    assert "test-key" not in str(error.value)


def test_missing_key_and_fake_default(monkeypatch, capsys):
    monkeypatch.delenv("TAVILY_API_KEY", raising=False)
    assert main(["--provider", "tavily"]) == 1
    assert json.loads(capsys.readouterr().err)["error"] == "missing_or_invalid_key"
    monkeypatch.setenv("TAVILY_API_KEY", "test-key")
    assert main([]) == 0
    output = capsys.readouterr().out
    assert json.loads(output)["provider"] == "fake" and "test-key" not in output
