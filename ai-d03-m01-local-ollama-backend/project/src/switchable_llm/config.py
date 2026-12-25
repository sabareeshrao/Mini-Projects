import os
from dataclasses import dataclass, field
from typing import Literal


class BackendError(Exception):
    def __init__(self, code: str, message: str):
        super().__init__(message)
        self.code = code


@dataclass(frozen=True)
class Settings:
    backend: Literal["local", "api"]
    model: str
    api_key: str | None = field(default=None, repr=False)


def load_settings() -> Settings:
    backend = os.getenv("MODEL_BACKEND", "local").strip().lower()
    if backend == "local":
        return Settings("local", "llama3.1:8b")
    if backend != "api":
        raise BackendError("invalid_backend", "Choose local or api.")
    key = os.getenv("OPENAI_API_KEY", "").strip()
    model = os.getenv("API_MODEL", "").strip()
    if not key or not model:
        raise BackendError("missing_config", "Set OPENAI_API_KEY and API_MODEL.")
    return Settings("api", model, key)
