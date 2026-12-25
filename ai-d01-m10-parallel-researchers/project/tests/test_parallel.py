import asyncio
from collections import Counter
from time import monotonic

import pytest
from grounded_claims.extract import Finding
from http_json_client.client import ClientError
from langgraph.types import Send
from research_graph.state import initial_state
from research_planner.fixtures import FixtureModel, SAMPLES
from research_planner.planner import plan_node
from web_search_tool.search import SearchHit

from parallel_research.fixture import fixture_extractor, fixture_search
from parallel_research.graph import run_parallel, send_researchers


def seed(sample="traffic"):
    return initial_state(SAMPLES[sample][0])


def execute(case="partial", sample="traffic", **options):
    return asyncio.run(run_parallel(seed(sample), FixtureModel(), fixture_search(case),
                                    fixture_extractor(case), **options))


def test_real_send_packets():
    state = seed()
    state.update(plan_node(state, model=FixtureModel()))
    packets = send_researchers(state)
    assert all(isinstance(packet, Send) and packet.node == "researcher" for packet in packets)
    assert [p.arg["id"] for p in packets] == ["r0-q1", "r0-q2", "r0-q3"]
    assert [p.arg["sub_question"] for p in packets] == state["sub_questions"]


@pytest.mark.parametrize("case,status,count,attempts", [
    ("partial", "error", 4, 1), ("all-success", "findings", 6, 1),
    ("retry", "findings", 6, 2), ("exhausted", "error", 4, 2),
    ("insufficient", "insufficient", 4, 1), ("forged", "error", 4, 1),
    ("timeout", "timeout", 4, 1),
])
def test_branch_status_and_merge(case, status, count, attempts):
    result = execute(case, timeout=0.15)
    by_id = {b["id"]: b for b in result["branches"]}
    assert set(by_id) == {"r0-q1", "r0-q2", "r0-q3"}
    assert by_id["r0-q2"]["status"] == status
    assert by_id["r0-q2"]["attempts"] == attempts
    assert len(result["findings"]) == count
    assert result["verdict"] == ("complete" if count == 6 else "partial")
    assert set(result["completion_order"]) == set(by_id)
    assert result["peak_active"] == 2
    for branch in by_id.values():
        evidence = {(e["url"], e["snippet"]) for e in branch["evidence"]["evidence"]}
        for claim in branch["claims"]:
            assert (claim["url"], claim["supporting_snippet"]) in evidence
            assert claim["sub_question"] == branch["sub_question"]
            assert branch["evidence"]["claim_to_source"][claim["claim_id"]] == claim["source_id"]
    assert Counter(f.model_dump_json() for f in result["findings"]) == Counter(
        Finding.model_validate({k: c[k] for k in Finding.model_fields}).model_dump_json()
        for b in by_id.values() for c in b["claims"])
    assert all(f.url in result["sources"] for f in result["findings"])


@pytest.mark.parametrize("limit", [1, 2, 3])
def test_dynamic_five_way_send_and_independent_limit(limit):
    async def demo():
        active = peak = 0
        local = fixture_search("all-success")

        async def observed(job, attempt):
            nonlocal active, peak
            active += 1
            peak = max(peak, active)
            try:
                return await local(job, attempt)
            finally:
                active -= 1

        result = await run_parallel(seed("cloud-backups"), FixtureModel(), observed,
                                    fixture_extractor("all-success"), limit=limit)
        assert active == 0 and peak == result["peak_active"] == limit
        assert len(result["branches"]) == 5 and len(result["findings"]) == 10
        assert len(set(result["sources"])) == 10

    asyncio.run(demo())


def test_retry_backoff_is_measured_and_bounded():
    async def demo():
        calls = []
        local = fixture_search("retry")

        async def observed(job, attempt):
            if job["id"] == "r0-q2":
                calls.append((attempt, monotonic()))
            return await local(job, attempt)

        result = await run_parallel(seed(), FixtureModel(), observed,
                                    fixture_extractor("retry"), backoff=0.025)
        assert [attempt for attempt, _ in calls] == [1, 2]
        assert calls[1][1] - calls[0][1] >= 0.025
        assert result["verdict"] == "complete"

    asyncio.run(demo())


def test_seeded_findings_sources_and_round_preserved():
    state = seed()
    old = Finding(sub_question="Earlier?", claim="An earlier fixture sentence.",
                  url="https://prior.example/source", supporting_snippet="An earlier fixture sentence.")
    state.update(findings=[old], sources={old.url: "Earlier source"}, round=2,
                 report="Earlier report")
    result = asyncio.run(run_parallel(state, FixtureModel(), fixture_search("partial"),
                                      fixture_extractor("partial")))
    assert old in result["findings"] and len(result["findings"]) == 5
    assert result["sources"][old.url] == "Earlier source"
    assert result["report"] == "Earlier report" and result["round"] == 2
    assert {b["id"] for b in result["branches"]} == {"r2-q1", "r2-q2", "r2-q3"}


def test_shared_url_keeps_distinct_branch_claims_and_local_ids():
    async def lookup(job, attempt):
        return [SearchHit("Shared URL", "https://shared.example/a",
                          f"Local fixture sentence for {job['id']}."),
                SearchHit("Other URL", "https://shared.example/b",
                          f"Second fixture sentence for {job['id']}.")]

    result = asyncio.run(run_parallel(seed(), FixtureModel(), lookup,
                                      fixture_extractor("all-success")))
    assert len(result["sources"]) == 2 and len(result["findings"]) == 6
    assert len({c["claim_id"] for b in result["branches"] for c in b["claims"]}) == 6
    assert all(b["evidence"]["evidence"][0]["id"] == "E1" for b in result["branches"])


def test_all_failed_accounted_for():
    async def fail(job, attempt):
        raise ClientError("client_http", [])

    result = asyncio.run(run_parallel(seed(), FixtureModel(), fail, fixture_extractor("partial")))
    assert result["verdict"] == "failed" and result["findings"] == []
    assert len(result["branches"]) == 3
    assert all(b["attempts"] == 1 and b["error"] == "client_http" for b in result["branches"])


def test_forged_reference_rejected_with_evidence_retained():
    result = execute("forged")
    branch = next(b for b in result["branches"] if b["id"] == "r0-q2")
    assert branch["error"] == "extraction_rejected" and branch["claims"] == []
    assert len(branch["evidence"]["evidence"]) == 2
    assert not any("invented.example" in url for url in result["sources"])


def test_cleanup_dedup_and_short_snippet_before_extraction():
    async def lookup(job, attempt):
        hits = await fixture_search("all-success")(job, attempt)
        return [*hits, hits[0], SearchHit("Too short", "https://short.example/a", "short")]

    result = asyncio.run(run_parallel(seed(), FixtureModel(), lookup, fixture_extractor("all-success")))
    assert len(result["sources"]) == 6 and len(result["findings"]) == 6
    assert all(len(b["evidence"]["evidence"]) == 2 for b in result["branches"])


@pytest.mark.parametrize("options", [
    {"limit": 0}, {"limit": True}, {"limit": 6},
    {"backoff": -1}, {"timeout": 0}, {"timeout": float("inf")},
])
def test_invalid_bounds_never_search(options):
    async def forbidden(job, attempt):
        pytest.fail("invalid settings must not start search")

    with pytest.raises(ValueError):
        asyncio.run(run_parallel(seed(), FixtureModel(), forbidden, fixture_extractor("partial"), **options))


def test_invalid_plan_never_sends():
    async def forbidden(job, attempt):
        pytest.fail("invalid plan must not start search")

    with pytest.raises(ValueError, match="invalid_plan"):
        asyncio.run(run_parallel(seed(), FixtureModel("too-few"), forbidden, fixture_extractor("partial")))
