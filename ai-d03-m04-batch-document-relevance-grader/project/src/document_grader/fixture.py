import json
from pathlib import Path

from langchain_core.messages import AIMessage
from switchable_llm.adapter import Adapter
from switchable_llm.config import load_settings

from .schema import GradeBatch, GradeDoc


def load_labels(path: Path) -> dict[str, tuple[str, ...]]:
    labels, seen_ids = {}, set()
    for line in path.read_text(encoding="utf-8").splitlines():
        row = json.loads(line)
        if not isinstance(row, dict) or set(row) != {"id", "question", "relevant_ids"}:
            raise ValueError("Invalid fixture record.")
        id, question, ids = row["id"], row["question"], row["relevant_ids"]
        if not isinstance(id, str) or not id.strip() or id in seen_ids or not isinstance(question, str) or not question.strip() or question in labels:
            raise ValueError("Invalid or duplicate fixture case.")
        if not isinstance(ids, list) or any(not isinstance(x, str) or not x or x != x.strip() for x in ids) or len(set(ids)) != len(ids):
            raise ValueError("Invalid or duplicate evidence labels.")
        seen_ids.add(id)
        labels[question] = tuple(ids)
    if not labels:
        raise ValueError("Fixture must contain labeled questions.")
    return labels


class FixtureGradeClient:
    def __init__(self, labels: dict[str, tuple[str, ...]]):
        self.labels = labels.copy()
    def invoke(self, messages: list[tuple[str, str]]) -> AIMessage:
        data = json.loads(messages[-1][1].split("\nINPUT_JSON\n", 1)[1])
        ids = [doc["id"] for doc in data["documents"]]
        gold = self.labels.get(data["question"])
        if gold is None or not set(gold).issubset(ids):
            return AIMessage(content="unlabeled fixture batch")
        batch = GradeBatch(grades=[GradeDoc(id=id, relevant=id in gold) for id in ids])
        return AIMessage(content=batch.model_dump_json())


def fixture_adapter(path: Path) -> Adapter:
    return Adapter(load_settings(), FixtureGradeClient(load_labels(path)), "fixture")
