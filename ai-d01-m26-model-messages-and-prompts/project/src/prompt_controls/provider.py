from dataclasses import asdict, dataclass

from .messages import fixture_units, input_units, render_prompt
from .settings import Settings, prepare_messages, request_payload


@dataclass(frozen=True)
class Usage:
    input_tokens: int
    output_tokens: int


@dataclass(frozen=True)
class Reply:
    output_text: str
    usage: Usage | None


SCRIPTS = {
    "beginner": "A vector describes a direction and magnitude. Think of an arrow showing where to move and how far to go.",
    "brief": "A vector is a quantity with magnitude and direction.",
}


class FixtureClient:
    def __init__(self):
        self.responses = self

    def create(self, **payload) -> Reply:
        messages = payload["input"]
        user = messages[-1]
        for template, text in SCRIPTS.items():
            if user == render_prompt(template, "vectors"):
                output = fixture_units(text)
                if output > payload["max_output_tokens"]:
                    raise ValueError("Scripted response exceeds the output budget.")
                usage = Usage(input_units(messages), output) if template == "beginner" else None
                return Reply(text, usage)
        raise ValueError("No scripted response for this prompt; use topic vectors.")


def run_prompt(client: FixtureClient, settings: Settings, template: str, topic: str, history: list) -> dict:
    messages, dropped = prepare_messages(settings, template, topic, history)
    payload = request_payload(settings, messages)
    reply = client.responses.create(**payload)
    if not isinstance(reply.output_text, str) or not reply.output_text.strip():
        raise ValueError("The provider returned no text.")
    if fixture_units(reply.output_text) > settings.max_output_tokens:
        raise ValueError("Returned text exceeds the fixture output budget.")
    usage = reply.usage
    if usage is not None:
        if any(type(n) is not int or n < 0 for n in (usage.input_tokens, usage.output_tokens)):
            raise ValueError("Invalid provider usage.")
        if usage.output_tokens > settings.max_output_tokens or usage.input_tokens + usage.output_tokens > settings.context_budget:
            raise ValueError("Reported usage exceeds the configured budget.")
    return {
        "mode": "FIXTURE (not an LLM)", "template": template,
        "request": payload,
        "budget": {"unit": "fixture units", "input": input_units(messages), "context_limit": settings.context_budget, "dropped_messages": dropped},
        "output_text": reply.output_text,
        "usage": asdict(usage) if usage is not None else None,
    }
