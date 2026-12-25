import json
from http.server import BaseHTTPRequestHandler, HTTPServer
from threading import Thread

import pytest
import schema_link.context as linked
from chinook_gold.database import initialize
from prompt_controls.provider import Reply

from sql_draft.eval import evaluate
from sql_draft.fixtures import CASES, FixtureClient
from sql_draft.generator import generate
from sql_draft.prompt import build_messages
from sql_draft.provider import OllamaClient, ProviderError
from sql_draft.schema import SQLDraft, parse_draft


@pytest.fixture(scope="module")
def db(tmp_path_factory):
    path = tmp_path_factory.mktemp("chinook") / "chinook.db"
    initialize(path)
    return path


class Spy:
    mode = "TEST_REPLY"

    def __init__(self, raw):
        self.raw = raw
        self.calls = []

    def complete(self, messages):
        self.calls.append(messages)
        return Reply(self.raw, None)


@pytest.mark.parametrize("case_id", CASES)
def test_easy_cases(db, case_id):
    question, expected = CASES[case_id]
    result = generate(db, question, FixtureClient())
    assert result.mode == "SCRIPTED_FIXTURE" and result.attempts == 1
    assert result.status == "draft" and result.draft.sql == expected
    assert result.selected_tables and result.draft.clarifying_question is None


def test_evaluation_report(db):
    report = evaluate(db, FixtureClient())
    assert report["mode"] == "SCRIPTED_FIXTURE"
    assert report["total"] == report["accepted"] == 10
    assert report["executed"] == 0 and report["execution_accuracy"] is None
    assert [row["id"] for row in report["cases"]] == list(CASES)
    assert json.loads(json.dumps(report))["cases"][0]["draft"]["sql"] == CASES["Q01"][1]


def test_grounded_message(db):
    question = "Revenue by genre"
    ctx = linked.build_context(db, question)
    messages = build_messages(question, ctx)
    data = json.loads(messages[1]["content"])
    assert [m["role"] for m in messages] == ["developer", "user"]
    assert data["question"] == question and data["latest_date"] == "2025-12-22"
    assert [t["table"] for t in data["tables"]] == ["Genre", "InvoiceLine", "Track"]
    assert data["tables"] == ctx["tables"] and data["joins"] == ctx["joins"]
    assert json.dumps(data["glossary"]) == json.dumps(ctx["glossary"])
    assert {g["id"] for g in data["glossary"]} == {"revenue", "genre"}
    assert all(word not in messages[1]["content"] for word in ("Employee", "Email", "Composer"))
    assert all(rule in messages[0]["content"] for rule in ("SQLite", "explicit JOIN", "qualify", "Never SELECT *"))


@pytest.mark.parametrize("question", ["Sales by country", "Profit by country"])
def test_pause_before_model(db, question):
    spy = Spy("not-json")
    result = generate(db, question, spy)
    assert result.mode == "NO_MODEL" and result.attempts == 0
    assert result.draft.needs_clarification and result.draft.sql is None
    assert result.draft.clarifying_question and spy.calls == []


def test_restricted_and_invalid_selection(db):
    spy = Spy("not-json")
    with pytest.raises(ValueError, match="not authorized"):
        generate(db, "Revenue by customer email", spy)
    with pytest.raises(ValueError):
        generate(db, "Revenue by genre", spy, '{"tables":["Genre","InvoiceLine","Employee"]}')
    assert spy.calls == []


def raw(**updates):
    payload = {"sql": "SELECT Track.TrackId FROM Track", "reasoning": "Select track IDs.",
               "needs_clarification": False, "clarifying_question": None}
    return json.dumps({**payload, **updates})


@pytest.mark.parametrize("reply", [
    "not-json", '{"sql":"a","sql":"b"}', '{"sql":null}',
    raw(extra="unexpected"), raw(needs_clarification="true"),
    raw(needs_clarification=True), raw(sql=None), raw(reasoning=""),
    raw(clarifying_question="Which metric?"), raw(sql=42),
    raw(sql="SELECT * FROM Track"), raw(sql="SELECT DISTINCT * FROM Track"),
    raw(sql="SELECT Track.* FROM Track"), raw(sql="SELECT Track.TrackId, * FROM Track"),
    raw(sql="SELECT COUNT(*) FROM Track"), raw(sql="DELETE FROM Track"),
    raw(sql="SELECT Track.TrackId FROM Track; SELECT 1"),
    raw(sql="SELECT /*comment*/ * FROM Track"), "x" * 8193,
])
def test_invalid_reply(db, reply):
    spy = Spy(reply)
    with pytest.raises(ValueError):
        generate(db, "How many catalog tracks?", spy)
    assert len(spy.calls) == 1


def test_model_clarification(db):
    spy = Spy(raw(sql=None, needs_clarification=True, clarifying_question="Which year?"))
    result = generate(db, "What is total revenue?", spy)
    assert result.status == "clarification" and result.attempts == 1
    assert result.draft.sql is None and result.draft.clarifying_question == "Which year?"


def test_no_generated_sql_execution(db, monkeypatch):
    original = linked.open_readonly
    statements = []
    def traced(path):
        conn = original(path)
        conn.set_trace_callback(statements.append)
        return conn
    monkeypatch.setattr(linked, "open_readonly", traced)
    question = "How many catalog tracks?"
    before = db.read_bytes()
    linked.build_context(db, question)
    baseline = list(statements)
    statements.clear()
    result = generate(db, question, Spy(raw(sql="SELECT Track.TrackId FROM Track LIMIT 1")))
    assert result.draft.sql and statements == baseline
    assert db.read_bytes() == before


def test_schema_and_arithmetic():
    schema = SQLDraft.model_json_schema()
    assert set(schema["required"]) == {"sql", "reasoning", "needs_clarification", "clarifying_question"}
    assert schema["additionalProperties"] is False
    assert "UnitPrice * 100" in parse_draft(raw(sql=CASES["Q06"][1])).sql


def test_ollama_http_contract(db):
    seen = []
    class Handler(BaseHTTPRequestHandler):
        def do_POST(self):
            data = json.loads(self.rfile.read(int(self.headers["Content-Length"])))
            seen.append((self.path, data))
            body = json.dumps({"message": {"content": raw()}, "done": True}).encode()
            self.send_response(200)
            self.end_headers()
            self.wfile.write(body)
    server = HTTPServer(("127.0.0.1", 0), Handler)
    thread = Thread(target=server.serve_forever, daemon=True)
    thread.start()
    try:
        result = generate(db, "How many catalog tracks?", OllamaClient(server.server_port))
    finally:
        server.shutdown()
        server.server_close()
        thread.join()
    assert result.mode == "LIVE_LOCAL" and result.status == "draft"
    endpoint, data = seen[0]
    assert endpoint == "/api/chat" and data["stream"] is False
    assert [m["role"] for m in data["messages"]] == ["system", "user"]
    assert data["format"] == SQLDraft.model_json_schema()
    assert data["model"] == "llama3.1:8b"
    assert data["options"]["num_predict"] == 1024
    assert len(seen) == 1


def test_unavailable_model(db, monkeypatch):
    def unavailable(*args, **kwargs):
        raise OSError("private endpoint details")
    monkeypatch.setattr("sql_draft.provider.HTTPConnection.request", unavailable)
    with pytest.raises(ProviderError, match="check Ollama"):
        generate(db, "How many catalog tracks?", OllamaClient())
