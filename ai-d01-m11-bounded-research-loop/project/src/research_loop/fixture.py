import asyncio
import json

from http_json_client.client import Attempt, ClientError
from parallel_research.fixture import fixture_extractor, fixture_search
from research_planner.fixtures import FixtureModel, SAMPLES
from web_search_tool.search import search

from .reflection import Reflection


QUESTION = SAMPLES["traffic"][0]
GAP = SAMPLES["traffic"][1][1][1]
CASES = ("early", "recover", "persistent", "malformed")


class FixtureReflector:
    def __init__(self, case: str):
        self.case = case
        self.requests = []

    def with_structured_output(self, schema, *, method: str):
        if schema is not Reflection or method != "function_calling":
            raise ValueError("unexpected_reflection_contract")
        return self

    def invoke(self, messages):
        data = json.loads(messages[-1][1])
        self.requests.append(data)
        if data["question"] != QUESTION:
            raise ValueError("unexpected_fixture_question")
        answered = any(item["sub_question"] == GAP for item in data["findings"])
        if self.case == "malformed":
            return {"gaps": [GAP], "done": True}
        if self.case == "persistent" or not answered:
            return {"gaps": [GAP], "done": False}
        return {"gaps": [], "done": True}


class GapProvider:
    def __init__(self, round_number: int):
        self.round = round_number

    def fetch(self, query: str, limit: int):
        if query != GAP:
            raise ValueError("unexpected_gap")
        snippets = [
            "Transit fixture considers dedicated bus lanes to improve reliability.",
            "Transit fixture considers route frequency and shorter waiting times.",
        ]
        return {"results": [{"title": f"Transit gap fixture {i}", "content": text,
                             "url": f"https://round-{self.round}.example/transit-{i}"}
                            for i, text in enumerate(snippets, 1)][:limit]}, (
            Attempt("POST", 200, 0.0, "success"),)


def search_factory(case: str):
    def for_round(round_number: int):
        if round_number == 0:
            return fixture_search("all-success" if case == "early" else "partial")

        async def targeted(job, attempt):
            await asyncio.sleep(0.01)
            if case == "persistent":
                raise ClientError("client_http", [])
            hits, _ = search(job["sub_question"], GapProvider(round_number))
            return hits

        return targeted

    return for_round


def fixture_components(case: str):
    return FixtureModel(), FixtureReflector(case), search_factory(case), fixture_extractor("all-success")
