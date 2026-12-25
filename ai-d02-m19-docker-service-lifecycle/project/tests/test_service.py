import json
import tempfile
import threading
import unittest
from pathlib import Path
from urllib.error import HTTPError
from urllib.request import Request, urlopen

from service import FixtureServer


class ServiceTests(unittest.TestCase):
    def setUp(self):
        self.folder = tempfile.TemporaryDirectory()
        self.addCleanup(self.folder.cleanup)
        self.data = Path(self.folder.name)
        self.start()

    def start(self, ready=True):
        self.server = FixtureServer("127.0.0.1", 0, self.data, ready)
        self.thread = threading.Thread(target=self.server.serve_forever, daemon=True)
        self.thread.start()
        self.base = f"http://127.0.0.1:{self.server.server_port}"

    def stop(self):
        self.server.shutdown()
        self.server.server_close()
        self.thread.join(timeout=3)

    def tearDown(self):
        self.stop()

    def request(self, route, payload=None, content_type="application/json"):
        headers = {"Content-Type": content_type}
        request = Request(self.base + route, data=payload, headers=headers)
        try:
            response = urlopen(request, timeout=3)
        except HTTPError as error:
            response = error
        with response:
            return response.status, json.load(response)

    def test_health(self):
        self.assertEqual(self.request("/health"), (200, {"status": "ok"}))

    def test_unhealthy(self):
        self.stop()
        self.start(ready=False)
        self.assertEqual(self.request("/health"), (503, {"status": "unavailable"}))

    def test_empty_record(self):
        self.assertEqual(self.request("/record")[0], 404)

    def test_create_and_read(self):
        sample = {"text": "vector index ready"}
        self.assertEqual(self.request("/record", json.dumps(sample).encode()), (201, sample))
        self.assertEqual(self.request("/record"), (200, sample))

    def test_reopen_same_directory(self):
        sample = {"text": "vector index ready"}
        self.request("/record", json.dumps(sample).encode())
        self.stop()
        self.start()
        self.assertEqual(self.request("/record"), (200, sample))

    def test_reject_invalid_json_and_blank(self):
        for invalid in (b"broken-json", b'{"text":" "}', b'{"text":3}', b"[]", b'{"extra":1}', json.dumps({"text":"x"*121}).encode()):
            with self.subTest(payload=invalid):
                self.assertEqual(self.request("/record", invalid)[0], 400)
        self.assertEqual(self.request("/record")[0], 404)

    def test_reject_wrong_media_type(self):
        self.assertEqual(self.request("/record", b"hello", "text/plain")[0], 415)

    def test_unknown_route(self):
        self.assertEqual(self.request("/unknown")[0], 404)

    def test_invalid_write_preserves_record(self):
        self.request("/record", b'{"text":"keep me"}')
        self.assertEqual(self.request("/record", b'{"text":""}')[0], 400)
        self.assertEqual(self.request("/record"), (200, {"text": "keep me"}))

    def test_corrupt_record(self):
        (self.data / "record.json").write_text("not-json")
        self.assertEqual(self.request("/record")[0], 500)


if __name__ == "__main__":
    unittest.main()
