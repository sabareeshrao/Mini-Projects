import json

from evidence_store.store import EvidenceStore
from prompt_controls.provider import Reply
from web_search_tool.search import SearchHit

from .extract import INSUFFICIENT


QUESTION = "What does RAG retrieve?"
HITS = [
    SearchHit("Retrieval", "https://docs.example/rag", "RAG retrieves relevant documents."),
    SearchHit("Context", "https://research.example/context", "RAG retrieves passages from a knowledge base."),
]
CASES = ("valid", "empty", "one", "forged-url", "forged-snippet",
         "unsupported-claim", "empty-findings", "false-insufficient", "wrong-question")


def fixture_store(case: str) -> EvidenceStore:
    store = EvidenceStore()
    store.ingest([] if case == "empty" else HITS[:1] if case == "one" else HITS)
    return store


class FixtureClient:
    def __init__(self, case: str):
        self.case = case
        self.responses = self

    def create(self, **payload) -> Reply:
        request = json.loads(payload["input"][-1]["content"])
        if request["sub_question"] != QUESTION:
            raise ValueError("fixture_question")
        if self.case in ("empty", "one", "false-insufficient"):
            result = {"status": "insufficient", "findings": [], "reason": INSUFFICIENT}
        else:
            findings = [{"sub_question": QUESTION, "claim": hit.snippet,
                         "url": hit.url, "supporting_snippet": hit.snippet} for hit in HITS]
            result = {"status": "findings", "findings": findings, "reason": None}
            if self.case == "forged-url":
                findings[1]["url"] = "https://fabricated.example/source"
            elif self.case == "forged-snippet":
                findings[1]["supporting_snippet"] = HITS[0].snippet
            elif self.case == "unsupported-claim":
                findings[1]["claim"] = "RAG retrieves all private files."
            elif self.case == "empty-findings":
                result["findings"] = []
            elif self.case == "wrong-question":
                findings[1]["sub_question"] = "A different question?"
        return Reply(json.dumps(result), None)
