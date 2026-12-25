import json

import pytest
from web_search_tool.providers import HttpSearchProvider, fake_client

from tool_calling.app import ModelReply, run
from tool_calling.contracts import tool_schema
from tool_calling.fixture import FixtureModel, SAMPLE, SEARCH_CASES, scripted_call, text_reply


class CountingProvider(HttpSearchProvider):
    def __init__(self, client):
        super().__init__(client)
        self.calls = []

    def fetch(self, query, limit):
        self.calls.append((query, limit))
        return super().fetch(query, limit)


def execute(case="search", model=None, prompt=SAMPLE):
    model = model if model is not None else FixtureModel(case)
    with fake_client(SEARCH_CASES.get(case, "ok")) as client:
        provider = CountingProvider(client)
        report = run(model, provider, prompt)
    assert report["tool_calls"] == len(provider.calls)
    return report, model.requests, provider.calls


def test_schema():
    schema = tool_schema()
    assert schema["type"] == "function" and schema["name"] == "web_search"
    assert schema["strict"] is True and schema["description"]
    params = schema["parameters"]
    assert params["required"] == ["query"] and params["additionalProperties"] is False
    assert params["properties"]["query"]["type"] == "string"


def test_actual_search_and_call_id():
    report, requests, calls = execute()
    assert report["status"] == "answered" and calls == [("vector index", 5)]
    assert report["model_requests"] == len(requests) == 2
    first, followup = requests
    assert first["tools"] == [tool_schema()] and first["tool_choice"] == "auto"
    assert first["parallel_tool_calls"] is False and first["store"] is False
    assert followup["input"][:2] == first["input"] and followup["tool_choice"] == "none"
    call, result = followup["input"][2:]
    assert call == report["tool_request"] and result == report["tool_result"]
    assert result["type"] == "function_call_output" and result["call_id"] == call["call_id"] == "call-1"
    data = json.loads(result["output"])
    assert data["ok"] and len(data["results"]) == 2
    assert report["answer"] == "Fixture: found 2 hits; first title: Vector index overview."


def test_plain():
    report, requests, calls = execute("plain")
    assert report["status"] == "answered" and report["model_requests"] == len(requests) == 1
    assert not calls and "tool_result" not in report


@pytest.mark.parametrize("case,error,attempts,model_requests", [
    ("unknown", "unknown_tool", 0, 1), ("invalid", "invalid_arguments", 0, 1),
    ("multiple", "multiple_or_mixed_calls", 0, 1), ("bad-id", "invalid_call_id", 0, 1),
    ("second", "second_call_forbidden", 1, 2),
])
def test_rejections(case, error, attempts, model_requests):
    report, requests, calls = execute(case)
    assert report["status"] == "rejected" and report["error"] == error
    assert len(calls) == attempts and len(requests) == model_requests


@pytest.mark.parametrize("case,expected", [("empty", {"ok": True, "results": []}),
                                           ("failure", {"ok": False, "error": "transient_http"})])
def test_tool_result_errors(case, expected):
    report, requests, calls = execute(case)
    assert report["status"] == "answered" and len(calls) == 1 and len(requests) == 2
    assert json.loads(report["tool_result"]["output"]) == expected
    assert report["tool_result"]["call_id"] == "call-1"


class OneReply(FixtureModel):
    def __init__(self, reply):
        super().__init__("search")
        self.reply = reply

    def first(self):
        return self.reply


@pytest.mark.parametrize("arguments", [
    "{}", '{"query":""}', '{"query":" "}', '{"query":42}', '{"query":true}',
    '{"query":"vector index","limit":10}', '{"query":"a","query":"b"}',
    '{"query":', '[]', '{"query":"' + "x" * 401 + '"}', " " * 2049, None,
])
def test_argument_validation(arguments):
    model = OneReply(ModelReply([{**scripted_call(), "arguments": arguments}]))
    report, requests, calls = execute(model=model)
    assert report["error"] == "invalid_arguments" and not calls and len(requests) == 1


@pytest.mark.parametrize("reply,category", [
    (ModelReply([]), "invalid_reply"),
    (ModelReply([42]), "invalid_reply"),
    (ModelReply([scripted_call()], "mixed text"), "multiple_or_mixed_calls"),
    (ModelReply([scripted_call(), *text_reply("mixed").output]), "multiple_or_mixed_calls"),
])
def test_bad_reply(reply, category):
    report, _, calls = execute(model=OneReply(reply))
    assert report["error"] == category and not calls


@pytest.mark.parametrize("prompt", ["", " ", "x" * 401, None])
def test_invalid_prompt(prompt):
    report, requests, calls = execute(prompt=prompt)
    assert report["error"] == "invalid_prompt" and not requests and not calls


def test_unsupported_prompt():
    report, requests, calls = execute(prompt="Search for a different topic")
    assert report["error"] == "model_error" and len(requests) == 1 and not calls


def test_prompt_budget():
    report, requests, calls = execute(prompt="!" * 300)
    assert report["error"] == "prompt_budget" and not requests and not calls


def test_preserve_original_call():
    call = {**scripted_call(), "call_id": "call-custom",
            "arguments": '{ "query": " vector index " }'}

    class CustomModel(OneReply):
        def finish(self, messages):
            assert messages[2] == call
            assert messages[3]["call_id"] == call["call_id"]
            return text_reply("Fixture: accepted the correlated result.")

    model = CustomModel(ModelReply([call]))
    report, requests, calls = execute(model=model)
    assert report["status"] == "answered" and calls == [("vector index", 5)]
    assert report["tool_request"] == call and len(requests) == 2
