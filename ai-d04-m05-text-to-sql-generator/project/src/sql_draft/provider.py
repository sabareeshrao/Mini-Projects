import json
from http.client import HTTPConnection, HTTPException
from typing import Protocol

from prompt_controls.messages import Message
from prompt_controls.provider import Reply
from .schema import SQLDraft


class ProviderError(ValueError):
    pass


class Provider(Protocol):
    mode: str
    def complete(self, messages: list[Message]) -> Reply: ...


class OllamaClient:
    mode = "LIVE_LOCAL"
    model = "llama3.1:8b"

    def __init__(self, port: int = 11434):
        self.port = port

    def complete(self, messages: list[Message]) -> Reply:
        chat = [{"role": "system" if m["role"] == "developer" else m["role"],
                 "content": m["content"]} for m in messages]
        payload = {"model": self.model, "messages": chat, "stream": False,
                   "format": SQLDraft.model_json_schema(),
                   "options": {"temperature": 0, "num_predict": 1024, "num_ctx": 8192}}
        conn = HTTPConnection("127.0.0.1", self.port, timeout=30)
        try:
            conn.request("POST", "/api/chat", json.dumps(payload),
                         {"Content-Type": "application/json"})
            response = conn.getresponse()
            body = response.read(65537)
            if response.status != 200 or len(body) > 65536:
                raise ProviderError("Local model returned an unsuccessful or oversized response.")
            data = json.loads(body)
            text = data["message"]["content"]
            if data.get("done") is not True or data.get("done_reason") == "length" or not isinstance(text, str):
                raise ProviderError("Local model did not return a complete text reply.")
        except (OSError, HTTPException, ValueError, KeyError, TypeError, AttributeError, RecursionError):
            raise ProviderError("Local model request failed; check Ollama and model readiness.") from None
        finally:
            conn.close()
        return Reply(text, None)
