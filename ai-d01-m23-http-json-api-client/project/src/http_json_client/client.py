from dataclasses import dataclass
from time import perf_counter

import httpx
from source_catalog.catalog import parse_catalog
from source_catalog.records import SourceRecord, to_json


@dataclass(frozen=True)
class Attempt:
    method: str
    status: int | None
    elapsed_ms: float
    outcome: str


class ClientError(Exception):
    def __init__(self, category: str, trace: list[Attempt]):
        super().__init__(category)
        self.category = category
        self.trace = tuple(trace)


def elapsed_ms(start: float) -> float:
    return round((perf_counter() - start) * 1000, 3)


def request_json(client: httpx.Client, method: str, path: str, *,
                 params: dict | None = None, body: dict | None = None,
                 max_attempts: int = 1) -> tuple[object, tuple[Attempt, ...]]:
    if method not in ("GET", "POST") or not path.startswith("/") or path.startswith("//"):
        raise ClientError("invalid_request", [])
    if type(max_attempts) is not int or max_attempts not in (1, 2) or (method == "POST" and max_attempts != 1):
        raise ClientError("invalid_retry_policy", [])
    trace: list[Attempt] = []
    for number in range(1, max_attempts + 1):
        start = perf_counter()
        try:
            response = client.request(method, path, params=params, json=body,
                                      headers={"Accept": "application/json"}, follow_redirects=False)
        except httpx.TimeoutException:
            trace.append(Attempt(method, None, elapsed_ms(start), "timeout"))
            if method == "GET" and number < max_attempts:
                continue
            raise ClientError("timeout", trace) from None
        except httpx.RequestError:
            trace.append(Attempt(method, None, elapsed_ms(start), "transport_error"))
            raise ClientError("transport_error", trace) from None
        duration = elapsed_ms(start)
        status = response.status_code
        if status in (429, 503):
            trace.append(Attempt(method, status, duration, "transient_http"))
            if method == "GET" and number < max_attempts:
                continue
            raise ClientError("transient_http", trace)
        if not 200 <= status < 300:
            category = "client_http" if 400 <= status < 500 else "unexpected_http"
            trace.append(Attempt(method, status, duration, category))
            raise ClientError(category, trace)
        if response.headers.get("content-type", "").split(";")[0].strip().lower() != "application/json":
            trace.append(Attempt(method, status, duration, "invalid_content_type"))
            raise ClientError("invalid_content_type", trace)
        try:
            raw = response.json()
        except ValueError:
            trace.append(Attempt(method, status, duration, "malformed_json"))
            raise ClientError("malformed_json", trace) from None
        trace.append(Attempt(method, status, duration, "success"))
        return raw, tuple(trace)
    raise AssertionError("Unreachable retry loop.")


def parse_items(raw: object, trace: tuple[Attempt, ...]) -> list[SourceRecord]:
    try:
        return parse_catalog(raw)
    except ValueError:
        raise ClientError("invalid_records", list(trace)) from None


def get_items(client: httpx.Client, query: str, max_attempts: int = 2):
    if not isinstance(query, str) or not query.strip():
        raise ClientError("invalid_query", [])
    raw, trace = request_json(client, "GET", "/items", params={"q": query}, max_attempts=max_attempts)
    return parse_items(raw, trace), trace


def echo_item(client: httpx.Client, item: SourceRecord):
    raw, trace = request_json(client, "POST", "/echo", body=to_json(item))
    return parse_items([raw], trace)[0], trace
