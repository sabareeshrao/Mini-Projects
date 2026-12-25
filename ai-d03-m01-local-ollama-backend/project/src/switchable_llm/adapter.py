from dataclasses import dataclass
from time import perf_counter
from typing import Protocol
from uuid import uuid4

from langchain_core.messages import AIMessage
from langchain_ollama import ChatOllama
from langchain_openai import ChatOpenAI
from langsmith import tracing_context
from pydantic import BaseModel, ConfigDict, Field, ValidationError

from .config import BackendError, Settings, load_settings


class ChatClient(Protocol):
    def invoke(self, messages: list[tuple[str, str]]) -> AIMessage: ...


class Topic(BaseModel):
    model_config = ConfigDict(extra="forbid", strict=True, str_strip_whitespace=True)
    topic: str = Field(min_length=1)
    local: bool


@dataclass(frozen=True)
class Reply:
    backend: str
    model: str
    mode: str
    call_id: str
    text: str
    data: Topic | None
    usage: dict[str, int] | None
    elapsed_ms: float


class FixtureClient:
    def invoke(self, messages: list[tuple[str, str]]) -> AIMessage:
        prompt = messages[-1][1]
        if prompt == "unavailable":
            raise ConnectionError("fixture server unavailable")
        if prompt == "malformed":
            return AIMessage(content="not-json")
        if prompt == "empty":
            return AIMessage(content=" ")
        if "JSON" in messages[0][1]:
            return AIMessage(content='{"topic":"Ollama","local":true}')
        return AIMessage(content="Ollama runs models on your machine.")


@dataclass
class Adapter:
    settings: Settings
    client: ChatClient
    mode: str

    def ask(self, prompt: str, structured: bool = False) -> Reply:
        prompt = prompt.strip()
        if not prompt:
            raise BackendError("empty_prompt", "Prompt cannot be empty.")
        instruction = "Answer briefly."
        if structured:
            instruction = "Return only JSON with topic (nonempty string) and local (boolean)."
        messages = [("system", instruction), ("human", prompt)]
        start = perf_counter()
        call_id = str(uuid4())
        try:
            with tracing_context(enabled=False):
                message = self.client.invoke(messages)
        except Exception:
            raise BackendError("request_failed", "Model request failed; check the selected backend.") from None
        if not isinstance(message.content, str) or not message.content.strip():
            raise BackendError("empty_output", "Model returned no usable text.")
        data = None
        if structured:
            try:
                data = Topic.model_validate_json(message.content)
            except ValidationError:
                raise BackendError("invalid_output", "Model output did not match Topic.") from None
        usage = message.usage_metadata
        counts = {k: usage[k] for k in ("input_tokens", "output_tokens")} if usage else None
        return Reply(
            self.settings.backend, self.settings.model, self.mode, call_id,
            message.content, data, counts, (perf_counter() - start) * 1000,
        )


def get_llm(*, fixture: bool = False) -> Adapter:
    settings = load_settings()
    if fixture:
        return Adapter(settings, FixtureClient(), "fixture")
    with tracing_context(enabled=False):
        if settings.backend == "local":
            client = ChatOllama(
                model=settings.model, temperature=0, num_predict=150,
                base_url="http://127.0.0.1:11434",
                client_kwargs={"timeout": 30, "trust_env": False},
            )
        else:
            client = ChatOpenAI(
                model=settings.model, api_key=settings.api_key,
                base_url="https://api.openai.com/v1", temperature=0,
                max_tokens=150, max_retries=0, timeout=30,
            )
    return Adapter(settings, client, "live")
