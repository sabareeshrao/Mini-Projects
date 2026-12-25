import json
from pathlib import Path
from langchain_core.messages import AIMessage
from document_grader.validation import unique_keys
from switchable_llm.adapter import Adapter
from switchable_llm.config import load_settings


def load_cases(path: Path) -> dict:
    cases = {}
    for line in path.read_text(encoding="utf-8").splitlines():
        row = json.loads(line, object_pairs_hook=unique_keys)
        if not isinstance(row, dict) or set(row) != {"id", "question", "draft", "verdict", "usefulness", "rewrite"}:
            raise ValueError("invalid_fixture")
        if not isinstance(row["id"], str) or not row["id"].strip() or row["id"] in cases:
            raise ValueError("invalid_fixture")
        if not isinstance(row["question"], str) or not row["question"].strip():
            raise ValueError("invalid_fixture")
        cases[row["id"]] = row
    if not cases:
        raise ValueError("invalid_fixture")
    return cases


class FixtureClient:
    def __init__(self, case: dict):
        self.case, self.requests = case, []

    def invoke(self, messages):
        text = messages[-1][1]
        if "\nREWRITE_JSON\n" in text:
            data = {"kind": "rewrite", **json.loads(text.split("\nREWRITE_JSON\n", 1)[1])}
        else:
            data = json.loads(text.split("\nTASK_JSON\n", 1)[1])
        self.requests.append(data)
        key = {"draft": "draft", "grounding": "verdict", "direct": "draft",
               "direct_judge": "verdict", "usefulness": "usefulness", "rewrite": "rewrite"}[data["kind"]]
        response = self.case[key]
        return AIMessage(content=response if isinstance(response, str) else json.dumps(response))


def fixture_adapter(case: dict) -> Adapter:
    return Adapter(load_settings(), FixtureClient(case), "fixture")
