import json
from pathlib import Path

from langchain_core.messages import AIMessage
from switchable_llm.adapter import Adapter
from switchable_llm.config import load_settings

from .schema import RouteQuery


def load_labels(path: Path) -> dict[str, str]:
    labels = {}
    seen_ids = set()
    for line in path.read_text(encoding="utf-8").splitlines():
        row = json.loads(line)
        if not isinstance(row, dict) or set(row) != {"id", "question", "datasource"} or not isinstance(row["question"], str) or not row["question"].strip() or row["question"] in labels:
            raise ValueError("Invalid or duplicate fixture question.")
        labels[row["question"]] = RouteQuery(datasource=row["datasource"]).datasource
        if not isinstance(row["id"], str) or not row["id"].strip() or row["id"] in seen_ids:
            raise ValueError("Invalid or duplicate fixture ID.")
        seen_ids.add(row["id"])
    if not labels:
        raise ValueError("Fixture labels cannot be empty.")
    return labels


class FixtureRouteClient:
    def __init__(self, labels: dict[str, str]):
        self.labels = labels.copy()

    def invoke(self, messages: list[tuple[str, str]]) -> AIMessage:
        payload = json.loads(messages[-1][1].split("\nINPUT_JSON\n", 1)[1])
        choice = self.labels.get(payload["question"])
        if choice is None:
            return AIMessage(content="unlabeled fixture question")
        return AIMessage(content=RouteQuery(datasource=choice).model_dump_json())


def fixture_adapter(path: Path) -> Adapter:
    return Adapter(load_settings(), FixtureRouteClient(load_labels(path)), "fixture")
