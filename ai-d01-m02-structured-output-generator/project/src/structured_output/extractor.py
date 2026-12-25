import json

from pydantic import ValidationError
from prompt_controls.messages import Message, fixture_units, input_units
from prompt_controls.settings import Settings, request_payload

from .schema import LanguageFact, fact_schema, parse_fact


def build_request(statement: str, settings: Settings) -> dict:
    if not isinstance(statement, str) or not statement.strip():
        raise ValueError("Supply a nonempty statement.")
    guidance = "Extract a fact as JSON matching this schema: " + json.dumps(fact_schema())
    user_text = "Extract the language and creator from this statement: " + statement
    messages: list[Message] = [
        {"role": "developer", "content": guidance},
        {"role": "user", "content": user_text},
    ]
    payload = request_payload(settings, messages)
    if input_units(messages) + settings.max_output_tokens > settings.context_budget:
        raise ValueError("Request exceeds the fixture context budget.")
    return payload


def extract_fact(client, statement: str, settings: Settings, max_attempts: int = 1) -> tuple[LanguageFact, int]:
    if type(max_attempts) is not int or max_attempts not in (1, 2):
        raise ValueError("Choose one or two attempts.")
    payload = build_request(statement, settings)
    for attempt in range(1, max_attempts + 1):
        reply = client.responses.create(**payload)
        text = reply.output_text
        if not isinstance(text, str) or fixture_units(text) > settings.max_output_tokens:
            raise ValueError("Invalid or oversized fixture response.")
        try:
            return parse_fact(text), attempt
        except ValidationError as error:
            if attempt == max_attempts:
                codes = ", ".join(item["type"] for item in error.errors())
                raise ValueError(f"Invalid structured output after {attempt} attempt(s): {codes}.") from None
    raise AssertionError("Attempt loop exhausted unexpectedly.")
