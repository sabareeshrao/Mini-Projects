import json

import pytest
from web_search_tool.providers import HttpSearchProvider, fake_client

from react_agent.agent import MAX_STEPS, run_agent
from react_agent.cli import main
from react_agent.fixture import ReActFixture, SAMPLE, observe


class CountingProvider(HttpSearchProvider):
    def __init__(self, client):
        super().__init__(client)
        self.calls = []

    def fetch(self, query, limit):
        self.calls.append((query, limit))
        return super().fetch(query, limit)


def execute(case="two-searches", budget=MAX_STEPS, prompt=SAMPLE):
    model = ReActFixture(case)
    emitted = []
    with fake_client("failure" if case == "service-error" else "ok") as client:
        provider = CountingProvider(client)
        report = run_agent(model, provider, prompt, budget, emitted.append)
    assert report["steps"] == len(model.requests) == len(report["trace"])
    assert report["tool_calls"] == len(provider.calls)
    assert emitted == report["trace"]
    return report, model.requests, provider.calls


def test_two_searches_then_answer():
    report, requests, calls = execute()
    assert report["status"] == "answered"
    assert calls == [("nearest neighbors", 5), ("vector index", 5)]
    assert report["steps"] == 3
    assert [event["event"] for event in report["trace"]] == ["tool", "tool", "answer"]
    assert report["answer"] == "Fixture: found 2 hits; first title: Vector index overview."
    messages = report["messages"]
    assert messages[-1] == {"role": "assistant", "content": report["answer"]}
    assert [len(request["input"]) for request in requests] == [2, 4, 6]
    for i, request in enumerate(requests):
        assert request["input"] == messages[:2 + 2 * i]
        assert request["tool_choice"] == "auto" and request["parallel_tool_calls"] is False
    for i, event in enumerate(report["trace"][:2]):
        call, result = event["tool_request"], event["tool_result"]
        assert result["call_id"] == call["call_id"] == f"call-{i + 1}"
        assert messages[2 + 2 * i:4 + 2 * i] == [call, result]
    assert json.loads(messages[3]["output"]) == {"ok": True, "results": []}
    assert len(json.loads(messages[5]["output"])["results"]) == 2


def test_never_stops_exactly_at_six():
    report, requests, calls = execute("never")
    assert report["status"] == "budget_exhausted" and report["error"] == "step_budget"
    assert report["steps"] == len(calls) == MAX_STEPS == 6
    assert len(requests) == 6 and len(report["messages"]) == 14
    assert "answer" not in report
    assert [event["tool_request"]["call_id"] for event in report["trace"]] == [
        f"call-{i}" for i in range(1, MAX_STEPS + 1)]


@pytest.mark.parametrize("budget", [1, 2, 5])
def test_smaller_budget(budget):
    report, requests, calls = execute("never", budget)
    assert report["status"] == "budget_exhausted" and len(requests) == len(calls) == budget


@pytest.mark.parametrize("budget", [0, 7, True, 2.5, "6", None])
def test_invalid_budget(budget):
    report, requests, calls = execute(budget=budget)
    assert report["error"] == "invalid_step_budget" and not requests and not calls


def test_plain_without_search():
    report, requests, calls = execute("plain")
    assert report["status"] == "answered" and len(requests) == 1 and not calls
    assert report["trace"][0]["event"] == "answer"


@pytest.mark.parametrize("case,error,requests_count,calls_count", [
    ("duplicate-id", "duplicate_call_id", 2, 1),
    ("unknown", "unknown_tool", 1, 0), ("invalid", "invalid_arguments", 1, 0),
    ("multiple", "multiple_or_mixed_calls", 1, 0), ("malformed", "invalid_reply", 1, 0),
    ("model-error", "model_error", 2, 1),
])
def test_rejected_calls(case, error, requests_count, calls_count):
    report, requests, calls = execute(case)
    assert report["status"] == "rejected" and report["error"] == error
    assert len(requests) == requests_count and len(calls) == calls_count
    assert len(report["messages"]) == 2 + 2 * calls_count
    assert report["trace"][-1]["event"] == "rejected"


def test_search_failure_is_observed():
    report, requests, calls = execute("service-error")
    assert report["status"] == "answered" and len(calls) == 1 and len(requests) == 2
    result = requests[1]["input"][-1]
    assert result["call_id"] == "call-1"
    assert json.loads(result["output"]) == {"ok": False, "error": "transient_http"}
    assert report["answer"] == "Fixture: search failed; no evidence was retrieved."


@pytest.mark.parametrize("prompt", ["", None, "x" * 401])
def test_invalid_prompt(prompt):
    report, requests, calls = execute(prompt=prompt)
    assert report["error"] == "invalid_prompt" and not requests and not calls


def test_observation_rejects_mismatched_pair():
    report, _, _ = execute()
    messages = report["messages"][:4]
    messages[-1] = {**messages[-1], "call_id": "wrong"}
    with pytest.raises(ValueError, match="Unmatched"):
        observe(messages, 2)


def test_cli_prints_step_lines_and_summary(capsys):
    assert main(["--case", "two-searches"]) == 0
    lines = [json.loads(line) for line in capsys.readouterr().out.splitlines()]
    assert [line["step"] for line in lines[:-1]] == [1, 2, 3]
    assert lines[-1]["summary"]["status"] == "answered"
    assert main(["--case", "never"]) == 1
    lines = [json.loads(line) for line in capsys.readouterr().out.splitlines()]
    assert len(lines) == 7 and lines[-1]["summary"]["status"] == "budget_exhausted"


def test_answer_on_sixth_step_is_accepted():
    from tool_calling.fixture import text_reply

    class LastTurnModel(ReActFixture):
        def create(self, **payload):
            reply = super().create(**payload)
            return text_reply("Fixture: final answer at the limit.") if len(self.requests) == 6 else reply

    model = LastTurnModel("never")
    with fake_client("ok") as client:
        provider = CountingProvider(client)
        report = run_agent(model, provider, SAMPLE)
    assert report["status"] == "answered" and report["steps"] == 6
    assert len(provider.calls) == report["tool_calls"] == 5
