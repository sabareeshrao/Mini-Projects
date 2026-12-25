import asyncio
from collections import Counter

import pytest
from grounded_claims.extract import Finding
from parallel_research.fixture import fixture_extractor
from research_planner.fixtures import FixtureModel
from web_search_tool.search import SearchHit

from research_loop.fixture import GAP, QUESTION, FixtureReflector, fixture_components, search_factory
from research_loop.graph import MAX_EXTRA_ROUNDS, run_loop
from research_loop.reflection import Reflection, reflect


def execute(case, **options):
    return asyncio.run(run_loop(QUESTION, *fixture_components(case), **options))


@pytest.mark.parametrize("case,reason,rounds,findings,branches", [
    ("early", "done", 0, 6, 3),
    ("recover", "done", 1, 6, 4),
    ("persistent", "round_limit", 2, 4, 5),
    ("malformed", "reflection_error", 0, 4, 3),
])
def test_real_loop(case, reason, rounds, findings, branches):
    result = execute(case)
    assert result["round"] == rounds <= MAX_EXTRA_ROUNDS
    assert result["terminal_reason"] == reason
    assert result["done"] == (reason == "done")
    assert len(result["findings"]) == findings
    assert len(result["branches"]) == branches
    assert [row["round"] for row in result["trace"]] == list(range(rounds + 1))
    assert result["trace"][-1]["reason"] == reason
    ids = [b["id"] for b in result["branches"]]
    assert len(ids) == len(set(ids))
    assert all(f.url in result["sources"] for f in result["findings"])
    assert Counter(f.model_dump_json() for f in result["findings"]) == Counter(
        Finding.model_validate({k: c[k] for k in Finding.model_fields}).model_dump_json()
        for b in result["branches"] for c in b["claims"])
    assert result["question"] == QUESTION and result["report"] == ""
    assert result["peak_active"] == 2
    for row in result["trace"][1:]:
        assert row["sub_questions"] == [GAP]
        assert row["branch_ids"] == [f"r{row['round']}-q1"]


def test_reflector_observes_all_accumulated_findings():
    planner, reflector, search, extractor = fixture_components("recover")
    result = asyncio.run(run_loop(QUESTION, planner, reflector, search, extractor))
    assert [len(request["findings"]) for request in reflector.requests] == [4, 6]
    assert all(request["question"] == QUESTION for request in reflector.requests)
    first, second = [{Finding.model_validate(x).model_dump_json() for x in r["findings"]}
                     for r in reflector.requests]
    assert first < second
    assert result["gaps"] == [] and result["done"]


def test_followup_only_gap_and_planner_runs_once():
    class CountingPlanner(FixtureModel):
        calls = 0

        def invoke(self, messages):
            self.calls += 1
            return super().invoke(messages)

    planner = CountingPlanner()
    calls = []
    original = search_factory("persistent")

    def observed(round_number):
        lookup = original(round_number)

        async def searcher(job, attempt):
            calls.append((round_number, job["sub_question"]))
            return await lookup(job, attempt)

        return searcher

    result = asyncio.run(run_loop(QUESTION, planner, FixtureReflector("persistent"),
                                  observed, fixture_extractor("all-success")))
    assert planner.calls == 1
    assert [number for number, _ in calls if number > 0] == [1, 2]
    assert [query for number, query in calls if number > 0] == [GAP, GAP]
    assert result["gaps"] == [GAP] and result["terminal_reason"] == "round_limit"


def test_done_on_last_allowed_round_beats_cap():
    def factory(number):
        return search_factory("recover" if number == 2 else "persistent")(number)

    result = asyncio.run(run_loop(QUESTION, FixtureModel(), FixtureReflector("recover"),
                                  factory, fixture_extractor("all-success")))
    assert result["round"] == 2 and result["done"]
    assert result["terminal_reason"] == "done"
    assert [r["findings_total"] for r in result["trace"]] == [4, 4, 6]


def test_recursion_cap_actual_graph_stops_and_retains_partial_state():
    result = execute("persistent", recursion_limit=2)
    assert result["terminal_reason"] == "recursion_limit" and not result["done"]
    assert result["round"] <= 2
    assert len(result["trace"]) == 1 and result["trace"][0]["reason"] == "continue"
    assert len(result["findings"]) == 4 and len(result["branches"]) == 3
    assert result["gaps"] == [GAP]


def test_two_distinct_gaps_sent_directly():
    second = "What traffic congestion barriers affect public transport users in cities?"

    class TwoGaps(FixtureReflector):
        def invoke(self, messages):
            response = super().invoke(messages)
            return {"gaps": [GAP, second], "done": False} if not response["done"] else response

    observed = []

    def factory(number):
        if not number:
            return search_factory("recover")(number)

        async def lookup(job, attempt):
            observed.append(job["sub_question"])
            return [SearchHit("Local fixture A", "https://target.example/a",
                              f"Fixture A considers {job['sub_question'].rstrip('?')}."),
                    SearchHit("Local fixture B", "https://target.example/b",
                              f"Fixture B discusses {job['sub_question'].rstrip('?')}.")]

        return lookup

    result = asyncio.run(run_loop(QUESTION, FixtureModel(), TwoGaps("recover"),
                                  factory, fixture_extractor("all-success")))
    assert set(observed) == {GAP, second} and len(observed) == 2
    assert result["trace"][1]["branch_ids"] == ["r1-q1", "r1-q2"]
    assert len(result["findings"]) == 8 and result["done"]


@pytest.mark.parametrize("raw", [
    {"gaps": [GAP], "done": True}, {"gaps": [], "done": False},
    {"gaps": [GAP, GAP], "done": False}, {"gaps": [GAP], "done": "false"},
    {"gaps": ["What?"], "done": False}, {"gaps": [GAP] * 6, "done": False},
    {"gaps": [], "done": True, "extra": 1},
])
def test_reflection_strict_schema(raw):
    with pytest.raises(ValueError):
        Reflection.model_validate(raw)


def test_no_evidence_cannot_report_done():
    class AlwaysDone(FixtureReflector):
        def invoke(self, messages):
            return {"gaps": [], "done": True}

    with pytest.raises(ValueError, match="done_without_evidence"):
        reflect(AlwaysDone("early"), QUESTION, [])


def test_off_topic_gap_rejected_before_dispatch():
    class OffTopic(FixtureReflector):
        def invoke(self, messages):
            return {"gaps": ["What features do popular mountain climbing backpacks provide?"], "done": False}

    result = asyncio.run(run_loop(QUESTION, FixtureModel(), OffTopic("recover"),
                                  search_factory("recover"), fixture_extractor("all-success")))
    assert result["terminal_reason"] == "reflection_error"
    assert len(result["branches"]) == 3 and result["round"] == 0


@pytest.mark.parametrize("options", [
    {"limit": 0}, {"limit": True}, {"limit": 6},
    {"recursion_limit": 0}, {"recursion_limit": 17}, {"recursion_limit": True},
])
def test_invalid_settings_rejected_before_search(options):
    def forbidden(number):
        pytest.fail("invalid input must not start research")

    with pytest.raises(ValueError):
        asyncio.run(run_loop(QUESTION, FixtureModel(), FixtureReflector("early"),
                             forbidden, fixture_extractor("all-success"), **options))
