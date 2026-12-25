import asyncio
import json

from grounded_claims.extract import INSUFFICIENT, sentences
from http_json_client.client import Attempt, ClientError
from prompt_controls.provider import Reply
from research_planner.fixtures import SAMPLES
from web_search_tool.search import search

from .graph import BranchInput


CASES = ("partial", "all-success", "retry", "exhausted", "insufficient", "forged", "timeout")
TRAFFIC = [
    ("Pricing example assumes fewer trips at congested times.",
     "Pricing example assumes some drivers change their travel time."),
    ("Transit example considers more frequent service on busy routes.",
     "Transit example considers shorter waiting times for riders."),
    ("Distribution example considers fees affecting low-income drivers.",
     "Distribution example considers exemptions for households with limited options."),
]


class FixtureProvider:
    def __init__(self, index: int, case: str, attempt: int, question: str):
        self.index, self.case, self.attempt = index, case, attempt
        self.question = question

    def fetch(self, query: str, limit: int):
        if query != self.question:
            raise ValueError("unexpected_fixture_query")
        if self.index == 2 and self.case == "partial":
            raise ClientError("client_http", [Attempt("POST", 400, 0.0, "client_http")])
        if self.index == 2 and (self.case == "exhausted" or
                                self.case == "retry" and self.attempt == 1):
            raise ClientError("transient_http", [Attempt("POST", 429, 0.0, "transient_http")])
        snippets = TRAFFIC[self.index - 1] if self.question in [q for _, q in SAMPLES["traffic"][1]] else (
            f"Fixture example A explores the issue: {query.rstrip('?')}.",
            f"Fixture example B examines the issue: {query.rstrip('?')}.")
        hits = [{"title": f"Local fixture {self.index}.{i}", "content": snippet,
                 "url": f"https://branch-{self.index}.example/source-{i}"}
                for i, snippet in enumerate(snippets, 1)]
        if self.index == 2 and self.case == "insufficient":
            hits = hits[:1]
        return {"results": hits[:limit]}, (Attempt("POST", 200, 0.0, "success"),)


def fixture_search(case: str):
    async def lookup(job: BranchInput, attempt: int):
        index = int(job["id"].rsplit("q", 1)[1])
        await asyncio.sleep(1.0 if case == "timeout" and index == 2 else
                            0.04 if index == 1 else 0.01)
        hits, _ = search(job["sub_question"], FixtureProvider(
            index, case, attempt, job["sub_question"]), limit=5)
        return hits

    return lookup


class FixtureExtractor:
    def __init__(self, forge: bool):
        self.forge = forge
        self.responses = self

    def create(self, **payload) -> Reply:
        data = json.loads(payload["input"][-1]["content"])
        claims, seen = [], set()
        for item in data["evidence"]:
            for claim in sorted(sentences(item["snippet"])):
                if claim not in seen:
                    seen.add(claim)
                    claims.append({"sub_question": data["sub_question"], "claim": claim,
                                   "url": item["url"], "supporting_snippet": item["snippet"]})
        if len(claims) < 2:
            raw = {"status": "insufficient", "reason": INSUFFICIENT, "findings": []}
        else:
            raw = {"status": "findings", "reason": None, "findings": claims[:4]}
            if self.forge:
                raw["findings"][0]["url"] = "https://invented.example/never-fetched"
        return Reply(json.dumps(raw), None)


def fixture_extractor(case: str):
    return lambda job: FixtureExtractor(case == "forged" and job["id"].endswith("-q2"))
