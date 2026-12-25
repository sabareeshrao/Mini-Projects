import json

import httpx
from source_catalog.records import parse_record


ITEMS = [
    {"id": "E1", "title": "Retrieval basics", "tags": ["rag"], "url": None},
    {"id": "E2", "title": "Grounded answers", "tags": ["rag"], "url": None},
]
CASES = {"ok", "rate", "transient", "exhausted", "not-found", "timeout",
         "malformed", "invalid-records", "wrong-content", "transport"}


def make_transport(case: str = "ok") -> httpx.MockTransport:
    if case not in CASES:
        raise ValueError("Unknown fixture case.")
    calls = 0

    def handle(request: httpx.Request) -> httpx.Response:
        nonlocal calls
        calls += 1
        if request.headers.get("accept") != "application/json":
            return httpx.Response(406, json={"error": "Accept JSON"})
        if case == "timeout":
            raise httpx.ReadTimeout("Synthetic timeout", request=request)
        if case == "transport":
            raise httpx.ConnectError("Synthetic connection failure", request=request)
        if case == "exhausted" or (case == "transient" and calls == 1):
            return httpx.Response(503, json={"error": "Unavailable"})
        if case == "rate" and calls == 1:
            return httpx.Response(429, json={"error": "Rate limited"})
        if case == "not-found":
            return httpx.Response(404, json={"error": "Not found"})
        if case == "malformed":
            return httpx.Response(200, text="{", headers={"content-type": "application/json"})
        if case == "wrong-content":
            return httpx.Response(200, text="not JSON")
        if case == "invalid-records":
            return httpx.Response(200, json=[{"id": "E1"}])
        if request.method == "GET" and request.url.path == "/items":
            return httpx.Response(200, json=ITEMS if request.url.params.get("q") == "rag" else [])
        if request.method == "POST" and request.url.path == "/echo":
            if request.headers.get("content-type") != "application/json":
                return httpx.Response(415, json={"error": "Expected JSON"})
            try:
                parse_record(json.loads(request.content))
            except ValueError:
                return httpx.Response(400, json={"error": "Invalid record"})
            return httpx.Response(201, json=json.loads(request.content))
        return httpx.Response(405, json={"error": "Unsupported method/path"})

    return httpx.MockTransport(handle)
