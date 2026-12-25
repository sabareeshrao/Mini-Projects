# D01-M23 — HTTP and JSON API Client Fundamentals

Day 01 learning-order position 6. Learn how HTTP request methods, a URL, URL query
parameters, JSON request bodies, headers, statuses, timeouts and bounded retries
fit together. Return actual validated source records or classified failures, with
a measured request trace. The CLI uses HTTPX MockTransport, not an external API.

## Prerequisites and reuse

- D01-M21: modular src layout, uv, Python 3.12 and pinned pytest environment.
- D01-M22: actual `source-catalog==0.1.0` from commit
  `89cbce51049676eb3322e0249b1065c264fd4ca2`. The new package imports
  its `SourceRecord`, `parse_record`, `parse_catalog` and `to_json`
  interfaces instead of duplicating record validation or serialization.

Keep the repository checkout or the documented relative path
`../../ai-d01-m22-python-typed-records/project` when installing. HTTPX 0.28.1
is pinned. No credentials are needed and no public network service is contacted
by the application. Initial package setup may require registry access.

## Run from this project directory (Bash/Git Bash)

```bash
uv sync --locked --python 3.12
uv run --locked http-json --query rag
uv run --locked http-json --post
uv run --locked http-json --case rate
uv run --locked http-json --case transient
uv run --locked http-json --case not-found
uv run --locked http-json --case exhausted
uv run --locked http-json --case timeout
uv run --locked http-json --case malformed
uv run --locked http-json --case invalid-records
uv run --locked pytest -q
```

| Case | Method | Status sequence | Result |
|---|---|---|---|
| Query rag | GET /items?q=rag | 200 | Two validated records |
| POST echo | POST /echo | 201 | Validated echo, no storage |
| Rate limit | GET | 429, 200 | One retry succeeds |
| Unavailable | GET | 503, 200 | One retry succeeds |
| Not found | GET | 404 | client_http |
| Exhausted | GET | 503, 503 | transient_http |
| Timeout | GET | null, null | timeout |
| Malformed | GET | 200 | malformed_json |
| Invalid records | GET | 200 | invalid_records |
| Wrong content | GET | 200 | invalid_content_type |
| Transport | GET | null | transport_error |

The GET returns source records with fields id, title, tags and nullable url. All
requests use Accept: application/json; JSON POST also sends Content-Type:
application/json. HTTPX encodes query values correctly. Error reports are JSON
on stderr with exit 1 and no partial data. Success reports go to stdout with
exit 0. Every attempt has method, actual status (null when unavailable),
measured elapsed_ms, and controlled outcome. Timings vary. The trace's
success outcome denotes successful HTTP and JSON decoding; the separate
final error category invalid_records denotes typed validation failure.

The local fixture injects synthetic timeout/connection failures. Tests additionally
start an actual standard-library HTTP server bound only to 127.0.0.1 with an
OS-selected port, exercise real GET and a real network timeout, then shut down
the server. Verified Python 3.12.16 and uv 0.13.15: 22 pytest cases passed.
The browser is a static guided lesson, not a real Python/HTTP runtime.

## Public contract v0.1.0

- `Attempt`: immutable method, status (integer or None), elapsed_ms (ms), outcome.
- `ClientError`: controlled category and immutable attempt trace; never includes
  body, query, URL, raw exception text or credentials.
- `request_json(client, method, path, *, params=None, body=None, max_attempts=1)`:
  a caller-supplied HTTPX client with a trusted base URL and finite timeout.
  Relative routes only; GET or POST; return decoded JSON and immutable trace.
  Request execution does not follow redirects. Only GET can make two attempts:
  retry 429, 503 or timeout once. All other errors stop immediately. POST is
  single-attempt. The adapter does not implement live rate-limit delays; any
  later external integration must enforce authorized destinations, suitable
  timeouts, backoff/Retry-After, bounded response sizes and safe credential handling.
- `get_items(client, query, max_attempts=2)`: nonempty query; typed records and trace.
- `echo_item(client, item)`: serialize validated SourceRecord, POST once, return
  typed echoed record and trace.
- `make_transport(case)`: returns an in-process deterministic transport, no
  hostname lookup or external network call. The CLI uses the reserved
  `fixture.invalid` host only with this transport.

Run `node tests/verify-http-json-client.cjs` from repository root to verify
source/replay fidelity, installed CLI results (measured durations may differ),
actual loopback tests, mentors, terminal and playback behavior.
