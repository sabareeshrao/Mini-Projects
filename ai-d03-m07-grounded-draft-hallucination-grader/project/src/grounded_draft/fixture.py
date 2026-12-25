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
        if not isinstance(row, dict) or set(row) != {"id", "question", "draft", "verdict"}:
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
        payload = json.loads(messages[-1][1].split("\nTASK_JSON\n", 1)[1])
        self.requests.append(payload)
        key = "draft" if payload["kind"] in {"draft", "direct"} else "verdict"
        raw = self.case[key]
        return AIMessage(content=raw if isinstance(raw, str) else json.dumps(raw))


def fixture_adapter(case: dict) -> Adapter:
    return Adapter(load_settings(), FixtureClient(case), "fixture")
