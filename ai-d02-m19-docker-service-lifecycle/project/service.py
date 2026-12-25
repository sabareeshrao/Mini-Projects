"""One-record local HTTP fixture; no database, dependency or secret."""
import json
import os
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path


class FixtureServer(HTTPServer):
    def __init__(self, host, port, data_dir, ready=True):
        self.record = Path(data_dir) / "record.json"
        self.ready = ready
        super().__init__((host, port), Handler)


class Handler(BaseHTTPRequestHandler):
    def respond(self, status, payload):
        body = json.dumps(payload, separators=(",", ":")).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        if self.path == "/health":
            ready = self.server.ready
            return self.respond(200 if ready else 503, {"status": "ok" if ready else "unavailable"})
        if self.path != "/record":
            return self.respond(404, {"error": "unknown route"})
        try:
            record = json.loads(self.server.record.read_text(encoding="utf-8"))
        except FileNotFoundError:
            return self.respond(404, {"error": "record not found"})
        except (OSError, ValueError):
            return self.respond(500, {"error": "record unreadable"})
        self.respond(200, record)

    def do_POST(self):
        if self.path != "/record":
            return self.respond(404, {"error": "unknown route"})
        if self.headers.get_content_type() != "application/json":
            return self.respond(415, {"error": "expected application/json"})
        try:
            length = int(self.headers.get("Content-Length", "0"))
            if not 1 <= length <= 4096:
                raise ValueError("invalid length")
            payload = json.loads(self.rfile.read(length))
            if not isinstance(payload, dict) or set(payload) != {"text"}:
                raise ValueError("invalid keys")
            text = payload["text"]
            if not isinstance(text, str) or not 1 <= len(text.strip()) <= 120:
                raise ValueError("invalid text")
        except (ValueError, UnicodeError):
            return self.respond(400, {"error": "expected nonblank text, maximum 120 characters"})
        record = {"text": text.strip()}
        target = self.server.record
        temporary = target.with_suffix(".tmp")
        try:
            temporary.write_text(json.dumps(record, separators=(",", ":")), encoding="utf-8")
            temporary.replace(target)
        except OSError:
            return self.respond(500, {"error": "record unwritable"})
        self.respond(201, record)


def main():
    data_dir = Path(os.environ.get("DATA_DIR", "./data"))
    data_dir.mkdir(parents=True, exist_ok=True)
    host = os.environ.get("HOST", "127.0.0.1")
    port = int(os.environ.get("PORT", "8080"))
    ready = os.environ.get("FIXTURE_READY", "1") == "1"
    with FixtureServer(host, port, data_dir, ready) as server:
        print(f"Fixture listening on {host}:{server.server_port}", flush=True)
        server.serve_forever()


if __name__ == "__main__":
    main()
