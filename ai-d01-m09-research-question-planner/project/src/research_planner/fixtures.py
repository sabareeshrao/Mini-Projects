from copy import deepcopy
import json

from .schema import Plan


SAMPLES = {
    "vector-indexes": (
        "How do vector indexes trade speed and accuracy?",
        [("graph connectivity", "How does HNSW vector index connectivity affect retrieval recall?"),
         ("probe latency", "How does IVF vector index probe count affect query latency?"),
         ("memory footprint", "How much memory do compressed vector indexes require?"),
         ("failure conditions", "Under what workloads do vector indexes fail to maintain accurate retrieval?")]),
    "traffic": (
        "How can cities reduce traffic congestion?",
        [("pricing", "How does congestion pricing affect traffic volumes in cities?"),
         ("public transport", "How does expanding public transport in cities reduce traffic congestion?"),
         ("distributional risks", "What negative effects can traffic restrictions have on low-income residents of cities?")]),
    "cloud-backups": (
        "What trade-offs arise when organizations use cloud backups?",
        [("recovery time", "How do cloud backups affect recovery time after data loss?"),
         ("cost", "What costs do organizations incur from cloud backup storage and retrieval?"),
         ("access control", "How can organizations restrict unauthorized access to cloud backups?"),
         ("retention", "How do cloud backup retention policies support compliance requirements?"),
         ("failure conditions", "What failures or limitations affect restoration from cloud backups?")]),
    "libraries": (
        "How do library programs improve digital literacy?",
        [("instruction", "How do library digital literacy workshops teach beginners online skills?"),
         ("participation", "Which library programs increase participation among digitally excluded adults?"),
         ("assessment", "How do libraries measure digital literacy learning outcomes?"),
         ("limitations", "What limitations prevent digital literacy programs from reaching library users?")]),
    "food-waste": (
        "How can restaurants reduce food waste?",
        [("forecasting", "How can restaurants forecast demand to prevent food waste?"),
         ("redistribution", "How can restaurants safely redistribute surplus food to donation partners?"),
         ("drawbacks", "What drawbacks limit food waste reduction strategies in restaurants?")]),
}
CASES = ("valid", "too-few", "too-many", "duplicate", "overlap", "no-counter",
         "mislabelled-counter", "multiple-counter", "off-topic", "unsearchable",
         "wrong-question", "malformed", "provider-error")


def fixture_payload(sample: str) -> dict:
    question, parts = SAMPLES[sample]
    return {"question": question, "sub_questions": [
        {"facet": facet, "question": text, "purpose": "counter_evidence" if i == len(parts) - 1 else "research"}
        for i, (facet, text) in enumerate(parts)]}


class FixtureModel:
    def __init__(self, case: str = "valid"):
        self.case = case

    def with_structured_output(self, schema, *, method: str):
        if schema is not Plan or method != "function_calling":
            raise ValueError("unexpected_schema")
        return self

    def invoke(self, messages: list[tuple[str, str]]):
        question = json.loads(messages[-1][1])["question"]
        sample = next(key for key, value in SAMPLES.items() if value[0] == question)
        raw = fixture_payload(sample)
        parts = raw["sub_questions"]
        if self.case == "too-few":
            raw["sub_questions"] = parts[:2]
        elif self.case == "too-many":
            raw["sub_questions"] = parts * 2
        elif self.case == "duplicate":
            parts[1] = deepcopy(parts[0])
        elif self.case == "overlap":
            parts[1]["question"] = parts[0]["question"]
        elif self.case == "no-counter":
            parts[-1]["purpose"] = "research"
        elif self.case == "mislabelled-counter":
            parts[-1]["purpose"] = "research"
            parts[0]["purpose"] = "counter_evidence"
        elif self.case == "multiple-counter":
            parts[0]["purpose"] = "counter_evidence"
            parts[0]["question"] = "What limitations and risks affect " + parts[0]["question"].rstrip("?") + "?"
        elif self.case == "off-topic":
            parts[0]["question"] = "How do ocean tides influence coastal ecosystems?"
        elif self.case == "unsearchable":
            parts[0]["question"] = "How does this work?"
        elif self.case == "wrong-question":
            raw["question"] = question + " Please explain."
        elif self.case == "malformed":
            return "not a plan"
        elif self.case == "provider-error":
            raise ConnectionError("fixture failure")
        return raw
