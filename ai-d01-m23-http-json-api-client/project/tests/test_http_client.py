import json
from dataclasses import asdict
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from threading import Event, Thread

import httpx
import pytest
from source_catalog.records import parse_record, to_json

from http_json_client.client import ClientError, echo_item, get_items, request_json
from http_json_client.fixture import ITEMS, make_transport


def fixture_client(case="ok", **kwargs):
    return httpx.Client(base_url="https://fixture.invalid", transport=make_transport(case),
                        timeout=0.25, trust_env=False, **kwargs)


def test_get_records():
    with fixture_client() as client:
        records, trace = get_items(client, "rag")
    assert [to_json(item) for item in records] == ITEMS
    assert trace[0].method == "GET" and trace[0].status == 200
    assert trace[0].elapsed_ms >= 0


def test_method_query_and_header():
    def handle(request):
        assert request.method == "GET"
        assert request.url.path == "/items"
        assert request.url.params["q"] == "rag & tools"
        assert request.headers["accept"] == "application/json"
        assert request.content == b""
        return httpx.Response(200, json=[])
    with httpx.Client(base_url="https://fixture.invalid", transport=httpx.MockTransport(handle)) as client:
        assert get_items(client, "rag & tools")[0] == []


def test_post_body_and_status():
    def handle(request):
        assert request.method == "POST" and request.url.path == "/echo"
        assert request.headers["content-type"] == "application/json"
        assert json.loads(request.content) == ITEMS[0]
        return httpx.Response(201, json=ITEMS[0])
    with httpx.Client(base_url="https://fixture.invalid", transport=httpx.MockTransport(handle)) as client:
        item, trace = echo_item(client, parse_record(ITEMS[0]))
    assert to_json(item) == ITEMS[0] and trace[0].status == 201


@pytest.mark.parametrize("case,status", [("rate", 429), ("transient", 503)])
def test_safe_read_retry(case, status):
    with fixture_client(case) as client:
        records, trace = get_items(client, "rag")
    assert len(records) == 2 and [entry.status for entry in trace] == [status, 200]


@pytest.mark.parametrize("case,category,statuses", [
    ("not-found", "client_http", [404]),
    ("exhausted", "transient_http", [503, 503]),
    ("timeout", "timeout", [None, None]),
    ("transport", "transport_error", [None]),
    ("malformed", "malformed_json", [200]),
    ("invalid-records", "invalid_records", [200]),
    ("wrong-content", "invalid_content_type", [200]),
])
def test_classified_failures(case, category, statuses):
    with fixture_client(case) as client, pytest.raises(ClientError) as captured:
        get_items(client, "rag")
    assert captured.value.category == category
    assert [entry.status for entry in captured.value.trace] == statuses


def test_post_never_retries():
    with fixture_client("transient") as client, pytest.raises(ClientError) as captured:
        echo_item(client, parse_record(ITEMS[0]))
    assert len(captured.value.trace) == 1
    assert captured.value.trace[0].method == "POST"


@pytest.mark.parametrize("attempts", [0, 3, True])
def test_bad_attempt_count(attempts):
    with fixture_client() as client, pytest.raises(ClientError) as captured:
        get_items(client, "rag", attempts)
    assert captured.value.category == "invalid_retry_policy" and not captured.value.trace


def test_post_retry_rejected_before_request():
    with fixture_client() as client, pytest.raises(ClientError) as captured:
        request_json(client, "POST", "/echo", max_attempts=2)
    assert not captured.value.trace


def test_blank_query():
    with fixture_client() as client, pytest.raises(ClientError, match="invalid_query"):
        get_items(client, " ")


def test_no_secret_logging():
    secret = "DEMO-SECRET"
    def handle(request):
        raise httpx.ConnectError("Do not expose " + secret, request=request)
    with httpx.Client(base_url="https://fixture.invalid", transport=httpx.MockTransport(handle),
                      headers={"Authorization": "Bearer " + secret}) as client:
        with pytest.raises(ClientError) as captured:
            get_items(client, "rag")
    report = json.dumps([asdict(item) for item in captured.value.trace])
    assert secret not in report and secret not in str(captured.value)


def test_redirect_not_followed():
    def handle(request):
        return httpx.Response(302, headers={"Location": "https://other.invalid"})
    with httpx.Client(base_url="https://fixture.invalid", transport=httpx.MockTransport(handle)) as client:
        with pytest.raises(ClientError) as error:
            get_items(client, "rag")
    assert error.value.category == "unexpected_http" and len(error.value.trace) == 1


def test_real_loopback_http():
    class Handler(BaseHTTPRequestHandler):
        def do_GET(self):
            assert self.path == "/items?q=rag"
            assert self.headers["Accept"] == "application/json"
            body = json.dumps(ITEMS).encode()
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)

        def log_message(self, *_args):
            pass

    with ThreadingHTTPServer(("127.0.0.1", 0), Handler) as server:
        thread = Thread(target=server.serve_forever, daemon=True)
        thread.start()
        try:
            with httpx.Client(base_url=f"http://127.0.0.1:{server.server_port}", timeout=2, trust_env=False) as client:
                records, trace = get_items(client, "rag")
            assert [to_json(item) for item in records] == ITEMS and trace[0].status == 200
        finally:
            server.shutdown()
            thread.join()

def test_real_loopback_timeout():
    release = Event()

    class SlowHandler(BaseHTTPRequestHandler):
        def do_GET(self):
            release.wait(timeout=2)

    with ThreadingHTTPServer(("127.0.0.1", 0), SlowHandler) as server:
        thread = Thread(target=server.serve_forever, daemon=True)
        thread.start()
        try:
            with httpx.Client(base_url=f"http://127.0.0.1:{server.server_port}", timeout=0.05, trust_env=False) as client:
                with pytest.raises(ClientError) as error:
                    get_items(client, "rag", max_attempts=1)
            assert error.value.category == "timeout"
            assert len(error.value.trace) == 1 and error.value.trace[0].status is None
        finally:
            release.set()
            server.shutdown()
            thread.join()
