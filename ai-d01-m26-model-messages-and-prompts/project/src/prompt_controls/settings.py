from dataclasses import dataclass

from .messages import DEVELOPER_GUIDANCE, Message, input_units, parse_history, render_prompt


MODEL_PROFILES = {"fixture-sampling": True, "fixture-fixed": False}


@dataclass(frozen=True)
class Settings:
    model: str
    max_output_tokens: int
    context_budget: int
    temperature: float | None = None


def validate_settings(settings: Settings) -> None:
    if settings.model not in MODEL_PROFILES:
        raise ValueError("Choose a known fixture model.")
    if type(settings.max_output_tokens) is not int or not 16 <= settings.max_output_tokens <= 64:
        raise ValueError("max_output_tokens must be an integer from 16 to 64.")
    if type(settings.context_budget) is not int or not settings.max_output_tokens < settings.context_budget <= 256:
        raise ValueError("context_budget must exceed output budget and be at most 256.")
    if settings.temperature is not None:
        if not MODEL_PROFILES[settings.model]:
            raise ValueError("This fixture model does not support explicit temperature.")
        if type(settings.temperature) not in (int, float) or not 0 <= settings.temperature <= 2:
            raise ValueError("temperature must be a number from 0 to 2.")


def prepare_messages(settings: Settings, template: str, topic: str, history: list[Message]) -> tuple[list[Message], int]:
    validate_settings(settings)
    history = parse_history(history)
    first: Message = {"role": "developer", "content": DEVELOPER_GUIDANCE}
    latest = render_prompt(template, topic)
    available = settings.context_budget - settings.max_output_tokens
    if input_units([first, latest]) > available:
        raise ValueError("Mandatory messages exceed the input budget.")
    kept = list(history)
    while input_units([first, *kept, latest]) > available:
        kept = kept[2:]
    return [first, *kept, latest], len(history) - len(kept)


def request_payload(settings: Settings, messages: list[Message]) -> dict:
    validate_settings(settings)
    payload = {"model": settings.model, "input": messages, "max_output_tokens": settings.max_output_tokens, "store": False}
    if settings.temperature is not None:
        payload["temperature"] = settings.temperature
    return payload
