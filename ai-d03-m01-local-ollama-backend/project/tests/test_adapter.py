import json

import httpx
import pytest
from langchain_core.messages import AIMessage

from switchable_llm import adapter
from switchable_llm.config import BackendError, load_settings


@pytest.fixture(autouse=True)
def clean_environment(monkeypatch):
    for key in ("MODEL_BACKEND", "API_MODEL", "OPENAI_API_KEY"):
        monkeypatch.delenv(key, raising=False)


def test_default_local():
    assert load_settings().backend == "local"
    assert load_settings().model == "llama3.1:8b"


def test_invalid_backend(monkeypatch):
    monkeypatch.setenv("MODEL_BACKEND", "other")
    with pytest.raises(BackendError, match="Choose local or api"):
        load_settings()


def test_missing_api_credentials(monkeypatch):
    monkeypatch.setenv("MODEL_BACKEND", "api")
    with pytest.raises(BackendError) as caught:
        adapter.get_llm()
    assert caught.value.code == "missing_config"


def test_fixture_text():
    reply = adapter.get_llm(fixture=True).ask("What is Ollama?")
    assert reply.backend == "local" and reply.mode == "fixture"
    assert reply.text == "Ollama runs models on your machine."
    assert reply.usage is None and reply.elapsed_ms >= 0
    assert reply.call_id


def test_structured_fixture():
    reply = adapter.get_llm(fixture=True).ask("What is Ollama?", True)
    assert isinstance(reply.data, adapter.Topic)
    assert reply.data.model_dump() == {"topic": "Ollama", "local": True}


@pytest.mark.parametrize("prompt,structured,code", [
    ("unavailable", False, "request_failed"), ("malformed", True, "invalid_output"),
    ("empty", False, "empty_output"), (" ", False, "empty_prompt"),
])
def test_controlled_failures(prompt, structured, code):
    with pytest.raises(BackendError) as caught:
        adapter.get_llm(fixture=True).ask(prompt, structured)
    assert caught.value.code == code


def test_strict_schema(monkeypatch):
    llm = adapter.get_llm(fixture=True)
    monkeypatch.setattr(llm.client, "invoke", lambda _: AIMessage(content='{"topic":"Ollama","local":"true"}'))
    with pytest.raises(BackendError) as caught:
        llm.ask("classify", True)
    assert caught.value.code == "invalid_output"


def test_blank_prompt_no_call(monkeypatch):
    llm = adapter.get_llm(fixture=True)
    monkeypatch.setattr(llm.client, "invoke", lambda _: pytest.fail("Unexpected call"))
    with pytest.raises(BackendError, match="Prompt cannot be empty"):
        llm.ask("   ")


def test_api_fixture(monkeypatch):
    monkeypatch.setenv("MODEL_BACKEND", "api")
    monkeypatch.setenv("API_MODEL", "fixture-model")
    monkeypatch.setenv("OPENAI_API_KEY", "fixture-only")
    monkeypatch.setattr(adapter, "ChatOpenAI", lambda **_: pytest.fail("Unexpected API client"))
    reply = adapter.get_llm(fixture=True).ask("What is Ollama?")
    assert (reply.backend, reply.model, reply.mode) == ("api", "fixture-model", "fixture")


def test_ollama_sdk_wire(monkeypatch):
    original = adapter.ChatOllama
    def handler(request):
        assert str(request.url) == "http://127.0.0.1:11434/api/chat"
        payload = json.loads(request.content)
        assert payload["model"] == "llama3.1:8b"
        assert payload["options"]["temperature"] == 0
        assert payload["options"]["num_predict"] == 150
        assert payload["messages"][-1]["content"] == "wire check"
        return httpx.Response(200, json={
            "model": "llama3.1:8b", "message": {"role": "assistant", "content": "Wire fixture"},
            "done": True, "prompt_eval_count": 4, "eval_count": 2,
        })
    def factory(**kwargs):
        kwargs["client_kwargs"]["transport"] = httpx.MockTransport(handler)
        return original(**kwargs)
    monkeypatch.setattr(adapter, "ChatOllama", factory)
    monkeypatch.setattr(adapter, "ChatOpenAI", lambda **_: pytest.fail("Unexpected API"))
    reply = adapter.get_llm().ask("wire check")
    assert reply.text == "Wire fixture" and reply.mode == "live"
    assert reply.usage == {"input_tokens": 4, "output_tokens": 2}


def test_ollama_connection_failure(monkeypatch):
    original = adapter.ChatOllama
    def fail(request):
        raise httpx.ConnectError("fixture connection refused", request=request)
    def factory(**kwargs):
        kwargs["client_kwargs"]["transport"] = httpx.MockTransport(fail)
        return original(**kwargs)
    monkeypatch.setattr(adapter, "ChatOllama", factory)
    monkeypatch.setattr(adapter, "ChatOpenAI", lambda **_: pytest.fail("Unexpected API"))
    with pytest.raises(BackendError) as caught:
        adapter.get_llm().ask("wire check")
    assert caught.value.code == "request_failed"


def test_openai_sdk_wire(monkeypatch):
    monkeypatch.setenv("MODEL_BACKEND", "api")
    monkeypatch.setenv("API_MODEL", "fixture-model")
    monkeypatch.setenv("OPENAI_API_KEY", "fixture-only")
    original = adapter.ChatOpenAI
    def handler(request):
        assert str(request.url) == "https://api.openai.com/v1/chat/completions"
        payload = json.loads(request.content)
        assert payload["model"] == "fixture-model"
        assert payload["max_completion_tokens"] == 150
        assert payload["messages"][-1]["content"] == "wire check"
        return httpx.Response(200, json={
            "id": "fixture", "object": "chat.completion", "created": 0, "model": "fixture-model",
            "choices": [{"index": 0, "message": {"role": "assistant", "content": "API wire fixture"}, "finish_reason": "stop"}],
            "usage": {"prompt_tokens": 4, "completion_tokens": 2, "total_tokens": 6},
        })
    def factory(**kwargs):
        kwargs["http_client"] = httpx.Client(transport=httpx.MockTransport(handler))
        return original(**kwargs)
    monkeypatch.setattr(adapter, "ChatOpenAI", factory)
    reply = adapter.get_llm().ask("wire check")
    assert reply.backend == "api" and reply.text == "API wire fixture"
    assert reply.usage == {"input_tokens": 4, "output_tokens": 2}
