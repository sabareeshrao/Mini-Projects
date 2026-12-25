import json

import httpx
from http_json_client.client import ClientError, request_json


FIXTURE_QUERY = "vector index"
CASES = ("ok", "empty", "many", "failure", "invalid-url", "malformed")


def make_fixture(case: str) -> httpx.MockTransport:
    def handle(request: httpx.Request) -> httpx.Response:
        if request.method != "POST" or request.url.path != "/search":
            return httpx.Response(405, json={})
        payload = json.loads(request.content)
        if case == "failure":
            return httpx.Response(503, json={"error": "fixture unavailable"})
        if payload["query"] != FIXTURE_QUERY or case == "empty":
            return httpx.Response(200, json={"results": []})
        if case == "malformed":
            return httpx.Response(200, json={"results": "not a list"})
        hits = [
            {"title": "Vector index overview", "url": "https://docs.example/vector-index",
             "content": "Fixture: an index organizes vectors for similarity search."},
            {"title": "Nearest neighbors", "url": "https://research.example/nearest-neighbors",
             "content": "Fixture: nearest-neighbor search retrieves similar vectors."},
        ]
        if case == "invalid-url":
            hits[0]["url"] = "file:///private.txt"
        if case == "many":
            hits.extend({"title": f"Fixture hit {i}", "url": f"https://docs.example/hit-{i}",
                         "content": "Fixture: additional result."} for i in range(3, 8))
        return httpx.Response(200, json={"results": hits})
    if case not in CASES:
        raise ClientError("invalid_fixture", [])
    return httpx.MockTransport(handle)


class HttpSearchProvider:
    def __init__(self, client: httpx.Client):
        self.client = client

    def fetch(self, query: str, limit: int):
        body = {"query": query, "max_results": limit, "search_depth": "basic"}
        return request_json(self.client, "POST", "/search", body=body)


def fake_client(case: str) -> httpx.Client:
    return httpx.Client(base_url="https://fixture.example", transport=make_fixture(case),
                        timeout=10, trust_env=False)


def tavily_client(key: str | None, *, transport=None) -> httpx.Client:
    if not key or not key.strip() or not key.isascii() or any(c.isspace() or not 33 <= ord(c) <= 126 for c in key):
        raise ClientError("missing_or_invalid_key", [])
    return httpx.Client(base_url="https://api.tavily.com", timeout=10, trust_env=False,
                        headers={"Authorization": f"Bearer {key}"}, transport=transport)
