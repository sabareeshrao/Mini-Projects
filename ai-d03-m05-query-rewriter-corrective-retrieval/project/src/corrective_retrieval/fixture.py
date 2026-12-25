import json
from pathlib import Path

from langchain_core.messages import AIMessage
from document_grader.schema import GradeBatch, GradeDoc
from document_grader.validation import unique_keys
from switchable_llm.adapter import Adapter
from switchable_llm.config import load_settings

from .schema import RewriteQuery


def load_cases(path: Path) -> dict[str, dict]:
    result, seen = {}, set()
    for line in path.read_text(encoding="utf-8").splitlines():
        row = json.loads(line, object_pairs_hook=unique_keys)
        if not isinstance(row, dict) or set(row) != {"id", "question", "rewrite", "relevant_ids"}:
            raise ValueError("Invalid correction fixture row.")
        id, question, rewrite, ids = row["id"], row["question"], row["rewrite"], row["relevant_ids"]
        if not isinstance(id, str) or not id.strip() or id in seen or not isinstance(question, str) or not question.strip() or question in result:
            raise ValueError("Invalid or duplicate fixture case.")
        if rewrite is not None:
            RewriteQuery.model_validate({"query": rewrite})
        if not isinstance(ids, list) or any(not isinstance(x, str) or not x or x != x.strip() for x in ids) or len(set(ids)) != len(ids):
            raise ValueError("Invalid or duplicate fixture evidence IDs.")
        seen.add(id)
        result[question] = row
    if not result:
        raise ValueError("Expected labeled correction cases.")
    return result


class CorrectionFixtureClient:
    def __init__(self, cases: dict[str, dict]):
        self.cases = cases

    def invoke(self, messages: list[tuple[str, str]]) -> AIMessage:
        prompt = messages[-1][1]
        if "\nREWRITE_JSON\n" in prompt:
            data = json.loads(prompt.split("\nREWRITE_JSON\n", 1)[1])
            case = self.cases.get(data["original_question"])
            if case is None or case["rewrite"] is None:
                return AIMessage(content="no scripted rewrite")
            return AIMessage(content=RewriteQuery(query=case["rewrite"]).model_dump_json())
        data = json.loads(prompt.split("\nINPUT_JSON\n", 1)[1])
        case = self.cases.get(data["question"])
        if case is None:
            return AIMessage(content="unlabeled fixture batch")
        grades = [GradeDoc(id=d["id"], relevant=d["id"] in case["relevant_ids"]) for d in data["documents"]]
        return AIMessage(content=GradeBatch(grades=grades).model_dump_json())


def fixture_adapter(path: Path) -> Adapter:
    return Adapter(load_settings(), CorrectionFixtureClient(load_cases(path)), "fixture")
