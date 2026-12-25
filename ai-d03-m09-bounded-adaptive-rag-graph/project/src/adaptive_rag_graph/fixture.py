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
        if not isinstance(row, dict) or set(row) != {"id","question","replies"}:
            raise ValueError("invalid_fixture")
        if not isinstance(row["id"], str) or not row["id"].strip() or row["id"] in cases:
            raise ValueError("invalid_fixture")
        if not isinstance(row["question"], str) or not row["question"].strip():
            raise ValueError("invalid_fixture")
        if not isinstance(row["replies"], dict) or not all(isinstance(v,list) for v in row["replies"].values()):
            raise ValueError("invalid_fixture")
        if set(row["replies"]) - {"route","grade","rewrite","draft","grounding","direct","direct_judge","usefulness"}:
            raise ValueError("invalid_fixture")
        cases[row["id"]] = row
    if not cases:
        raise ValueError("invalid_fixture")
    return cases

class ScenarioClient:
    def __init__(self, case):
        self.replies = {k:list(v) for k,v in case["replies"].items()}
        self.requests = []

    def invoke(self, messages):
        text = messages[-1][1]
        if "\nREWRITE_JSON\n" in text:
            kind, data = "rewrite", json.loads(text.split("\nREWRITE_JSON\n",1)[1])
        elif "\nTASK_JSON\n" in text:
            data = json.loads(text.split("\nTASK_JSON\n",1)[1])
            kind = data["kind"]
        else:
            data = json.loads(text.split("\nINPUT_JSON\n",1)[1])
            kind = "grade" if "documents" in data else "route"
        self.requests.append({"kind":kind, **data})
        queue = self.replies.get(kind, [])
        if not queue:
            raise RuntimeError("unexpected_fixture_call")
        reply = queue.pop(0)
        if kind == "grade" and isinstance(reply,list):
            reply = {"grades":[{"id":d["id"],"relevant":d["id"] in reply} for d in data["documents"]]}
        return AIMessage(content=reply if isinstance(reply,str) else json.dumps(reply))

def fixture_adapter(case) -> Adapter:
    return Adapter(load_settings(), ScenarioClient(case), "fixture")
