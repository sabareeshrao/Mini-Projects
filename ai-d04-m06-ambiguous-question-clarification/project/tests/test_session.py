import json
from pathlib import Path

import pytest
import schema_link.context as linked
from chinook_gold.database import initialize
from prompt_controls.provider import Reply

from sql_clarify.fixture import ResolvedFixture
from sql_clarify.rules import RULES, find_rule
from sql_clarify.session import start, resume
from sql_clarify.state import dump_session, load_session, MAX_TURNS


GOLD_PATH = Path(__file__).resolve().parents[3] / "ai-d04-m02-chinook-gold-dataset/project/evals/sql_eval.jsonl"
GOLD = [row for line in GOLD_PATH.read_text(encoding="utf-8").splitlines()
        if (row := json.loads(line))["type"] == "ambiguous"]
ANSWERS = {"A01": "top_revenue", "A02": "genre_units", "A03": "revenue_30"}


@pytest.fixture(scope="module")
def db(tmp_path_factory):
    path = tmp_path_factory.mktemp("chinook") / "chinook.db"
    initialize(path)
    return path


class Spy:
    mode = "TEST_REPLY"

    def __init__(self, raw=None):
        self.raw = raw
        self.calls = []

    def complete(self, messages):
        self.calls.append(messages)
        return Reply(self.raw, None) if self.raw is not None else ResolvedFixture().complete(messages)


def test_actual_gold_cases():
    assert [row["id"] for row in GOLD] == ["A01", "A02", "A03"]
    assert all(row["gold_sql"] is None and row["resolved_gold_sql"] for row in GOLD)


@pytest.mark.parametrize("case", GOLD, ids=[row["id"] for row in GOLD])
def test_gold_pause(tmp_path, case):
    spy = Spy()
    state = start(tmp_path / "missing.db", case["question"], spy)
    assert state.status == "pending" and state.generation is None
    assert state.clarification.question == case["expected_clarification"]
    assert state.model_calls == 0 and spy.calls == [] and len(state.clarification.options) >= 2


@pytest.mark.parametrize("case", GOLD, ids=[row["id"] for row in GOLD])
def test_gold_resume(db, case):
    spy = Spy()
    pending = start(db, case["question"], spy)
    state = resume(db, load_session(dump_session(pending)), ANSWERS[case["id"]], spy)
    assert state.status == "draft" and state.model_calls == 1 and len(spy.calls) == 1
    assert state.original_question == case["question"] and pending.history == []
    turn = state.history[0]
    assert turn.asked == case["expected_clarification"] and turn.answer == ANSWERS[case["id"]]
    data = json.loads(spy.calls[0][-1]["content"])
    assert data["question"] == state.effective_question == turn.resolved_question
    assert state.generation.draft.sql and state.clarification is None
    assert load_session(dump_session(state)) == state
    sql = state.generation.draft.sql
    if case["id"] == "A01":
        assert "GROUP BY Invoice.CustomerId" in sql and "revenue_cents DESC" in sql and "LIMIT 5" in sql
    elif case["id"] == "A02":
        assert "SUM(InvoiceLine.Quantity)" in sql and "units_sold DESC" in sql and "LIMIT 5" in sql
    else:
        assert "'-30 days'" in sql and data["latest_date"] in sql and "revenue_cents" in sql


@pytest.mark.parametrize("rule,option", [(r, o) for r in RULES for o in r.options], ids=[o.id for r in RULES for o in r.options])
def test_every_choice(db, rule, option):
    pending = start(db, rule.examples[0], ResolvedFixture())
    state = resume(db, pending, option.id, ResolvedFixture())
    assert state.status == "draft" and state.generation.mode == "SCRIPTED_CLARIFICATION"
    assert state.effective_question == option.resolved_question and state.model_calls == 1
    expected = {"top_revenue": ["Invoice", "InvoiceLine"], "top_invoices": ["Invoice"],
                "genre_catalog": ["Genre", "Track"], "genre_units": ["Genre", "InvoiceLine", "Track"]}
    tables = expected.get(option.id, ["Invoice"] if option.id.startswith("count_") else ["Invoice", "InvoiceLine"])
    assert list(state.generation.selected_tables) == tables
    assert "SELECT *" not in state.generation.draft.sql
    if option.id.startswith("compare_"):
        assert "start of " + option.id.split("_")[1] in state.generation.draft.sql


@pytest.mark.parametrize("answer", ["", "TOP_REVENUE", "revenue", "genre_units", "any SQL"])
def test_invalid_choice(db, answer):
    spy = Spy()
    pending = start(db, "Best customers?", spy)
    with pytest.raises(ValueError, match="not an offered option"):
        resume(db, pending, answer, spy)
    assert spy.calls == [] and pending.generation is None


def test_tampered_rule(db):
    spy = Spy()
    payload = json.loads(dump_session(start(db, "Best customers?", spy)))
    payload["clarification"]["options"][0]["label"] = "Send contact information"
    tampered = load_session(json.dumps(payload))
    with pytest.raises(ValueError, match="current offered"):
        resume(db, tampered, "top_revenue", spy)
    assert spy.calls == []


def test_wrong_mode_and_completed(db):
    spy = Spy()
    pending = start(db, "Best customers?", spy)
    with pytest.raises(ValueError, match="current offered"):
        resume(db, pending, "Revenue by genre", spy, restated=True)
    completed = resume(db, pending, "top_revenue", spy)
    with pytest.raises(ValueError, match="Only a pending"):
        resume(db, completed, "top_invoices", spy)


def test_glossary_restatement(db):
    spy = Spy()
    pending = start(db, "Sales by country", spy)
    assert pending.clarification.kind == "restatement" and spy.calls == []
    state = resume(db, pending, "Revenue by customer country", spy, restated=True)
    assert state.status == "draft" and state.original_question == "Sales by country"
    assert state.history[0].answer == "Revenue by customer country" and len(spy.calls) == 1


def test_longer_question_pause(db):
    spy = Spy()
    recent = start(db, "Recent revenue by genre", spy)
    assert recent.clarification.kind == "restatement" and "Which period" in recent.clarification.question
    filtered = start(db, "Best customers in Canada", spy)
    assert filtered.clarification.kind == "restatement"
    assert find_rule(filtered.original_question) is None and spy.calls == []


def test_model_clarification(db):
    raw = json.dumps({"sql": None, "reasoning": "Period is unclear.", "needs_clarification": True, "clarifying_question": "Which year?"})
    spy = Spy(raw)
    pending = start(db, "Revenue by genre", spy)
    assert pending.status == "pending" and pending.generation is None and pending.model_calls == 1
    assert pending.clarification.question == "Which year?"
    completed = resume(db, pending, "Invoice count in the latest year", ResolvedFixture(), restated=True)
    assert completed.status == "draft" and completed.model_calls == 2
    assert completed.history[0].asked == "Which year?" and completed.original_question == "Revenue by genre"


def test_repeated_ambiguity_limit(db):
    spy = Spy()
    pending = start(db, "Profit by country", spy)
    for question in ["Profit by genre", "Margin by genre", "Profit by country"]:
        pending = resume(db, pending, question, spy, restated=True)
        assert pending.status == "pending" and pending.generation is None
    assert len(pending.history) == MAX_TURNS and spy.calls == []
    with pytest.raises(ValueError, match="limit reached"):
        resume(db, pending, "Revenue by genre", spy, restated=True)
    assert pending.generation is None and spy.calls == []


def test_restricted_questions(db):
    spy = Spy()
    with pytest.raises(ValueError, match="not authorized"):
        start(db, "Best customers by email", spy)
    pending = start(db, "Profit by country", spy)
    with pytest.raises(ValueError, match="not authorized"):
        resume(db, pending, "Revenue by customer email", spy, restated=True)
    assert spy.calls == []


@pytest.mark.parametrize("raw", ["not-json", '{"version":1,"version":2}', "{}", "x" * 16001])
def test_invalid_json(raw):
    with pytest.raises(ValueError):
        load_session(raw)


@pytest.mark.parametrize("updates", [{"version": 2}, {"status": "draft"}, {"unexpected": True}, {"model_calls": True}, {"model_calls": 3}, {"effective_question": "Revenue by genre"}])
def test_invalid_state_fields(db, updates):
    payload = json.loads(dump_session(start(db, "Best customers?", ResolvedFixture())))
    with pytest.raises(ValueError):
        load_session(json.dumps({**payload, **updates}))


def test_invalid_resumed_reply(db):
    spy = Spy("not-json")
    pending = start(db, "Best customers?", spy)
    with pytest.raises(ValueError):
        resume(db, pending, "top_revenue", spy)
    assert len(spy.calls) == 1 and pending.generation is None


@pytest.mark.parametrize("case", GOLD, ids=[row["id"] for row in GOLD])
def test_no_generated_sql(db, case, monkeypatch):
    original = linked.open_readonly
    trace = []
    def traced(path):
        conn = original(path)
        conn.set_trace_callback(trace.append)
        return conn
    monkeypatch.setattr(linked, "open_readonly", traced)
    before = db.read_bytes()
    spy = Spy()
    pending = start(db, case["question"], spy)
    assert trace == [] and spy.calls == []
    rule = find_rule(case["question"])
    current = next(o.resolved_question for o in rule.options if o.id == ANSWERS[case["id"]])
    linked.build_context(db, current)
    baseline = list(trace)
    trace.clear()
    state = resume(db, pending, ANSWERS[case["id"]], spy)
    assert state.generation.draft.sql and trace == baseline
    assert len(spy.calls) == 1 and db.read_bytes() == before
