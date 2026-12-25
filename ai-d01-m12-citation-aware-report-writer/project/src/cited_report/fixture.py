import json

from research_loop.fixture import QUESTION, fixture_components
from research_loop.graph import run_loop

from .contracts import Draft


CASES = ("early", "recover", "persistent", "empty", "forged")


class FixtureWriter:
    def __init__(self, forged: bool = False):
        self.forged = forged
        self.calls = 0

    def with_structured_output(self, schema, *, method: str):
        if schema is not Draft or method != "function_calling":
            raise ValueError("unexpected_writer_contract")
        return self

    def invoke(self, messages):
        self.calls += 1
        data = json.loads(messages[-1][1])
        sections = {}
        for item in data["evidence"]:
            sections.setdefault(item["topic"], []).append(
                {"text": item["text"], "source_ids": item["source_ids"]})
        result = {"sections": [{"topic": topic, "sentences": sentences}
                               for topic, sentences in sections.items()]}
        if self.forged:
            result["sections"][0]["sentences"][0]["source_ids"] = [999]
        return result


async def research_fixture(case: str) -> dict:
    if case == "empty":
        return {"question": QUESTION, "findings": [], "sources": {},
                "gaps": [QUESTION], "done": False}
    actual = "early" if case == "forged" else case
    return await run_loop(QUESTION, *fixture_components(actual))
