import hashlib
import json
from collections import Counter
from pathlib import Path
from typing import get_type_hints

import pytest
from langgraph.errors import InvalidUpdateError
from grounded_claims.extract import Finding
from grounded_claims.fixture import HITS, QUESTION

from research_graph.graph import build_graph, run_graph, SUB_QUESTIONS
from research_graph.state import ResearchState, initial_state


def test_initial_state_contract():
    state = initial_state(QUESTION)
    assert set(state) == {"question", "sub_questions", "findings", "sources",
                          "round", "report", "verdict"}
    assert state["findings"] == [] and state["round"] == 0
    assert state["verdict"] == "pending"
    assert "Annotated" in str(get_type_hints(ResearchState, include_extras=True)["findings"])


def test_actual_langgraph_reducer():
    result = build_graph().invoke(initial_state(QUESTION), config={"recursion_limit": 8})
    assert len(result["findings"]) == 2
    assert all(isinstance(item, Finding) for item in result["findings"])
    assert {item.url for item in result["findings"]} == {hit.url for hit in HITS}
    assert result["verdict"] == "merged" and result["round"] == 1
    assert result["sources"] == {hit.url: hit.title for hit in HITS}


def test_actual_parallel_no_reducer_is_rejected():
    with pytest.raises(InvalidUpdateError):
        build_graph("parallel-plain").invoke(initial_state(QUESTION))
    assert run_graph("parallel-plain")["status"] == "concurrent_update_rejected"


def test_serial_no_reducer_overwrites():
    result = run_graph("serial-plain")
    assert result["status"] == "completed"
    assert [event["node"] for event in result["events"]] == [
        "prepare", "research_documents", "research_context", "summarize"]
    assert len(result["state"]["findings"]) == 1
    assert result["state"]["findings"][0]["url"] == HITS[1].url
    assert result["state"]["verdict"] == "incomplete"


def test_actual_stream_and_join():
    result = run_graph()
    nodes = [event["node"] for event in result["events"]]
    assert nodes[0] == "prepare" and nodes[-1] == "summarize"
    assert set(nodes[1:3]) == {"research_documents", "research_context"}
    assert len(nodes) == 4
    assert all(len(event["update"]["findings"]) == 1 for event in result["events"][1:3])
    assert len(result["state"]["findings"]) == 2
    assert result["state"]["sub_questions"] == list(SUB_QUESTIONS)
    assert result["state"]["report"] == "Fixture retained 2 findings."


def test_exact_prior_finding_contract_and_snippets():
    state = run_graph()["state"]
    by_url = {hit.url: hit for hit in HITS}
    for finding in state["findings"]:
        assert Finding.model_validate(finding).supporting_snippet == by_url[finding["url"]].snippet
        assert finding["claim"] == finding["supporting_snippet"]
    assert set(state["sources"]) == set(by_url)


@pytest.mark.parametrize("question", ["", " ", None])
def test_invalid_question(question):
    with pytest.raises(ValueError, match="invalid_question"):
        initial_state(question)


def test_fixture_only_question_and_invalid_mode():
    with pytest.raises(ValueError, match="unsupported_fixture_question"):
        run_graph(question="Unexpected question")
    with pytest.raises(ValueError, match="invalid_graph_mode"):
        build_graph("invalid")


def test_run_isolated_and_no_accidental_reuse():
    first = run_graph()
    first["state"]["findings"].clear()
    second = run_graph()
    assert len(second["state"]["findings"]) == 2
    assert second["state"]["round"] == 1


def test_frozen_evaluation_questions_and_digest():
    root = Path(__file__).resolve().parents[1] / "evaluation"
    data = (root / "questions.json").read_bytes()
    digest = hashlib.sha256(data).hexdigest()
    assert digest == (root / "questions.sha256").read_text().strip()
    assert digest == "706c470a72041b4dd9e4c9878f67671f7f64c89ea59a0c0a577b3673f9f1be4d"
    questions = json.loads(data)
    assert len(questions) == len({q["id"] for q in questions}) == 15
    assert len({q["question"] for q in questions}) == 15
    assert Counter(q["domain"] for q in questions) == {
        "technology": 5, "energy_environment": 5, "education_work": 5}
    assert all(q["question"].endswith("?") for q in questions)
