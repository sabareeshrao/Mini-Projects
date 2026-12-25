import json
from copy import deepcopy
import pytest
from chinook_gold.database import initialize
from prompt_controls.provider import Reply
from sql_correction import nodes
from sql_correction.budget import Budget
from sql_correction.feedback import safe_preview
from sql_correction.fixture import GOOD, INVENTED, BAD_AGGREGATE, SCRIPTS, ScriptedProvider
from sql_correction.graph import run, build_graph, EDGES
from sql_executor.contract import Execution
from sql_validator.validator import validate_sql


QUESTION = "How many registered customers?"
BEST = "Who are our best customers?"


from sql_draft.fixtures import CASES, FixtureClient
from sql_clarify.rules import RULES
from sql_clarify.fixture import ResolvedFixture


@pytest.fixture(scope="module")
def db(tmp_path_factory):
    path = tmp_path_factory.mktemp("chinook") / "chinook.db"
    initialize(path)
    before = path.read_bytes()
    yield path
    assert path.read_bytes() == before


@pytest.mark.parametrize("case,status,attempts,executions", [
    ("clean", "ok", 1, 1), ("column_repair", "ok", 2, 1),
    ("database_repair", "ok", 2, 2), ("last_allowed", "ok", 3, 2),
    ("exhaust", "failed", 3, 0), ("unsafe", "failed", 3, 0),
    ("database_exhaust", "failed", 3, 3),
])
def test_real_scenario(db, monkeypatch, case, status, attempts, executions):
    seen = []
    execute = nodes.execute_validated
    def observe(path, approval, selected, **opts):
        assert approval.allowed and selected == ("Customer",)
        assert validate_sql(approval.sql, selected) == approval
        seen.append(approval)
        return execute(path, approval, selected, **opts)
    monkeypatch.setattr(nodes, "execute_validated", observe)
    provider = ScriptedProvider(case)
    result = run(db, QUESTION, provider)
    assert (result["status"], result["attempts"], provider.calls, len(seen)) == (status, attempts, attempts, executions)
    if status == "ok":
        assert result["result"]["rows"] == ((59,),)
    else:
        assert result["reason"] == "attempts_exhausted" and result["result"] is None
    trace = result["trace"]
    for index, event in enumerate(trace):
        if event["node"] == "execute":
            assert trace[index-1]["node"] == "validate" and trace[index-1]["outcome"] == "OK"
    assert trace[-1]["node"] == "finish"
    assert (result["last_safe_sql"] is not None) == bool(executions)
    assert "InventedColumn" not in json.dumps(result) and "Customer.Email" not in json.dumps(result)


@pytest.mark.parametrize("q,status", [(BEST, "clarification"), ("Recent invoice activity?", "clarification"),
    ("What is the weather?", "clarification"), ("Show customer email", "failed")])
def test_pending_never_executes(db, monkeypatch, q, status):
    monkeypatch.setattr(nodes, "execute_validated", lambda *a, **k: pytest.fail("pending executed"))
    provider = ScriptedProvider("clean")
    result = run(db, q, provider)
    assert result["status"] == status and result["attempts"] == provider.calls == 0
    assert result["last_safe_sql"] is None and result["result"] is None


def test_explicit_choice(db):
    provider = ScriptedProvider("resolved")
    pending = run(db, BEST, provider, choice="bad-option")
    assert pending["status"] == "clarification" and provider.calls == 0
    result = run(db, BEST, provider, choice="top_invoices")
    assert result["status"] == "ok" and provider.calls == result["attempts"] == 1
    assert result["selected_tables"] == ["Invoice"]
    assert result["result"]["row_count"] == 5


class RecordingProvider:
    mode = "TEST_FIXTURE"
    def __init__(self, replies):
        self.replies = iter(replies)
        self.messages = []
    def complete(self, messages):
        self.messages.append(deepcopy(messages))
        return Reply(next(self.replies), None)


def reply(sql, clarification=False):
    return json.dumps(dict(sql=sql, reasoning="private_reason", needs_clarification=clarification,
                           clarifying_question="private_question" if clarification else None))


def test_fixed_feedback_preserves_context(db):
    provider = RecordingProvider([reply(INVENTED), reply(BAD_AGGREGATE), reply(GOOD)])
    result = run(db, QUESTION, provider)
    data = [json.loads(messages[-1]["content"]) for messages in provider.messages]
    assert result["status"] == "ok" and len(data) == 3
    assert [entry.get("repair", {}).get("code") for entry in data] == [None, "COLUMN", "DATABASE"]
    assert all({k: v for k, v in entry.items() if k != "repair"} == data[0] for entry in data)
    combined = json.dumps([provider.messages, result])
    for forbidden in ("InventedColumn", "private_alias", "private_reason", "misuse of aggregate"):
        assert forbidden not in combined
    assert all(event["attempts"] <= 3 for event in result["trace"])


def test_malformed_and_mutation_repair(db):
    provider = RecordingProvider(["not json", reply("DELETE FROM Customer"), reply(GOOD)])
    result = run(db, QUESTION, provider)
    assert result["status"] == "ok" and result["attempts"] == 3
    assert [t["outcome"] for t in result["trace"] if t["node"] == "generate"] == ["DRAFT_INVALID", "DRAFT_INVALID", "draft"]
    assert len([t for t in result["trace"] if t["node"] == "execute"]) == 1


def test_model_clarification_during_retry(db):
    provider = RecordingProvider([reply(INVENTED), reply(None, True)])
    result = run(db, QUESTION, provider)
    assert result["status"] == "clarification" and result["attempts"] == 2
    assert result["reason"] == "model_clarification" and result["result"] is None
    assert not any(t["node"] == "execute" for t in result["trace"])
    assert "private_question" not in json.dumps(result)


def test_lower_limits(db):
    provider = ScriptedProvider("exhaust")
    result = run(db, QUESTION, provider, attempt_limit=2)
    assert result["reason"] == "attempts_exhausted" and provider.calls == result["attempts"] == 2
    provider = ScriptedProvider("clean")
    result = run(db, QUESTION, provider, recursion_limit=1)
    assert result["reason"] == "recursion_limit" and result["result"] is None
    assert result["attempts"] == provider.calls == 0 and result["trace"][-1]["node"] == "guard"


@pytest.mark.parametrize("options", [{"attempt_limit": 4}, {"attempt_limit": 0}, {"attempt_limit": True},
    {"recursion_limit": 17}, {"recursion_limit": 0}, {"recursion_limit": True},
    {"timeout": 0}, {"timeout": 5.1}, {"timeout": float("nan")}, {"timeout": True}])
def test_invalid_bounds(db, options):
    provider = ScriptedProvider("clean")
    with pytest.raises(ValueError):
        run(db, QUESTION, provider, **options)
    assert provider.calls == 0


def test_independent_dispatch_limit():
    provider = RecordingProvider([reply(GOOD)] * 4)
    budget = Budget(provider, 3)
    for _ in range(3):
        budget.complete([])
    with pytest.raises(RuntimeError):
        budget.complete([])
    assert len(provider.messages) == budget.calls == 3


def test_last_safe_preview(db):
    provider = ScriptedProvider("database_exhaust")
    result = run(db, QUESTION, provider)
    assert result["last_safe_attempt"] == 3 and result["last_feedback"] == "DATABASE"
    assert "SUM(SUM" in result["last_safe_sql"] and "private_alias" not in result["last_safe_sql"]
    approved = validate_sql("SELECT Customer.Country AS private_marker FROM Customer WHERE Customer.Country = 'private_value'", ("Customer",))
    assert approved.allowed
    assert "private_marker" not in safe_preview(approved) and "private_value" not in safe_preview(approved)


def test_runtime_denial_is_terminal(db, monkeypatch):
    monkeypatch.setattr(nodes, "execute_validated", lambda *a, **k: Execution("denied", "ACCESS", "private_db_error", 0))
    provider = ScriptedProvider("clean")
    result = run(db, QUESTION, provider)
    assert result["status"] == "failed" and result["reason"] == "ACCESS"
    assert provider.calls == 1 and result["result"] is None
    assert "private_db_error" not in json.dumps(result)


def test_compiled_graph(db):
    graph = build_graph(nodes.Nodes(db, Budget(ScriptedProvider("clean"), 3), None, 5.0))
    assert [node for node, targets in EDGES.items() if "execute" in targets] == ["validate"]
    assert {"clarify", "select", "generate", "validate", "execute", "finish"} <= set(graph.get_graph().nodes)


def test_provider_failure(db):
    class Broken:
        def complete(self, messages):
            raise RuntimeError("private_provider_error")
    result = run(db, QUESTION, Broken())
    assert (result["status"], result["reason"], result["attempts"]) == ("failed", "provider_error", 1)
    assert "private_provider_error" not in json.dumps(result) and result["result"] is None


def test_actual_timeout_repair(db):
    heavy = "SELECT COUNT(a.TrackId) FROM Track a JOIN Track b ON a.TrackId >= b.TrackId JOIN Track c ON c.TrackId >= b.TrackId"
    provider = RecordingProvider([reply(heavy), reply(CASES["Q02"][1])])
    result = run(db, CASES["Q02"][0], provider, timeout=0.2)
    assert result["status"] == "ok" and result["result"]["rows"] == ((3503,),)
    assert [t["outcome"] for t in result["trace"] if t["node"] == "execute"] == ["TIMEOUT", "OK"]
    assert json.loads(provider.messages[1][-1]["content"])["repair"]["code"] == "TIMEOUT"


def test_last_safe_retained_across_denials(db):
    provider = RecordingProvider([reply(BAD_AGGREGATE), reply(INVENTED), reply(INVENTED)])
    result = run(db, QUESTION, provider)
    assert result["status"] == "failed" and result["last_safe_attempt"] == 1
    assert result["last_feedback"] == "COLUMN" and "SUM(SUM" in result["last_safe_sql"]
    assert result["result"] is None and "InventedColumn" not in json.dumps(result)


@pytest.mark.parametrize("key", sorted(CASES))
def test_previous_generator(db, key):
    question = CASES[key][0]
    result = run(db, question, FixtureClient())
    assert result["status"] == "ok" and result["attempts"] == 1
    assert 0 < result["result"]["row_count"] <= 200


@pytest.mark.parametrize("rule,option", [(r, o) for r in RULES for o in r.options])
def test_previous_clarification(db, rule, option):
    result = run(db, rule.examples[0], ResolvedFixture(), choice=option.id)
    assert result["status"] == "ok" and result["attempts"] == 1
    assert result["trace"][0]["outcome"] == "resolved"
    assert 0 < result["result"]["row_count"] <= 200
