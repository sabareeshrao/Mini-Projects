import asyncio
from collections.abc import Awaitable, Callable
from dataclasses import dataclass, field
from math import isfinite
from operator import add
from typing import Annotated, TypedDict

from langgraph.graph import END, START, StateGraph
from langgraph.types import Send
from langsmith import tracing_context
from evidence_store.store import EvidenceStore
from grounded_claims.extract import Finding, extract
from http_json_client.client import ClientError
from research_graph.state import ResearchState
from research_planner.planner import plan_node
from web_search_tool.search import SearchHit


class BranchInput(TypedDict):
    id: str
    sub_question: str


class BranchResult(BranchInput):
    status: str
    attempts: int
    error: str | None
    evidence: dict
    claims: list[dict]


class ParallelState(ResearchState):
    branches: Annotated[list[BranchResult], add]
    peak_active: int
    completion_order: list[str]


Search = Callable[[BranchInput, int], Awaitable[list[SearchHit]]]


@dataclass
class Meter:
    active: int = 0
    peak: int = 0
    completed: list[str] = field(default_factory=list)


def send_researchers(state: ParallelState) -> list[Send]:
    return [Send("researcher", {"id": f"r{state['round']}-q{i}",
                                "sub_question": question})
            for i, question in enumerate(state["sub_questions"], 1)]


def finish(state: ParallelState, meter: Meter) -> dict:
    expected = {packet.arg["id"] for packet in send_researchers(state)}
    branches = sorted(state["branches"], key=lambda item: item["id"])
    if {item["id"] for item in branches} != expected or len(branches) != len(expected):
        raise RuntimeError("incomplete_or_duplicate_branches")
    sources = dict(state["sources"])
    for branch in branches:
        for item in branch["evidence"]["evidence"]:
            sources.setdefault(item["url"], item["title"])
    successes = sum(branch["status"] == "findings" for branch in branches)
    verdict = "complete" if successes == len(branches) else "partial" if successes else "failed"
    return {"sources": sources, "verdict": verdict,
            "peak_active": meter.peak, "completion_order": list(meter.completed)}


def build_graph(model, searcher: Search, extractor_factory: Callable,
                *, backoff: float, timeout: float, meter: Meter):
    def plan(state: ParallelState) -> dict:
        return plan_node(state, model=model)

    async def researcher(job: BranchInput) -> dict:
        store = EvidenceStore()
        attempts = 0
        findings: list[Finding] = []
        claims: list[dict] = []
        status, error = "error", "search_failed"
        meter.active += 1
        meter.peak = max(meter.peak, meter.active)
        try:
            async with asyncio.timeout(timeout):
                for attempts in range(1, 3):
                    try:
                        hits = await searcher(job, attempts)
                        break
                    except ClientError as exc:
                        if exc.category != "transient_http" or attempts == 2:
                            raise
                        await asyncio.sleep(backoff)
                store.ingest(hits)
                error = "extraction_rejected"
                raw = extract(extractor_factory(job), job["sub_question"], store)
                claims = raw["findings"]
                findings = [Finding.model_validate({
                    key: item[key] for key in Finding.model_fields}) for item in claims]
                status, error = raw["status"], None
        except ClientError as exc:
            error = exc.category if exc.category in ("transient_http", "client_http") else "search_failed"
        except TimeoutError:
            status, error = "timeout", "timeout"
        except Exception:
            pass
        finally:
            meter.active -= 1
        meter.completed.append(job["id"])
        result: BranchResult = {**job, "status": status, "attempts": attempts,
                                "error": error, "evidence": store.snapshot(), "claims": claims}
        return {"branches": [result], "findings": findings}

    def merge(state: ParallelState) -> dict:
        return finish(state, meter)

    builder = StateGraph(ParallelState)
    builder.add_node("plan", plan)
    builder.add_node("researcher", researcher, input_schema=BranchInput)
    builder.add_node("merge", merge)
    builder.add_edge(START, "plan")
    builder.add_conditional_edges("plan", send_researchers, ["researcher"])
    builder.add_edge("researcher", "merge")
    builder.add_edge("merge", END)
    return builder.compile()


async def run_parallel(state: ResearchState, model, searcher: Search, extractor_factory: Callable,
                       *, limit: int = 2, backoff: float = 0.01,
                       timeout: float = 0.5) -> ParallelState:
    if type(limit) is not int or not 1 <= limit <= 5:
        raise ValueError("invalid_concurrency_limit")
    if not isfinite(backoff) or not 0 <= backoff <= 1:
        raise ValueError("invalid_backoff")
    if not isfinite(timeout) or timeout <= 0:
        raise ValueError("invalid_timeout")
    meter = Meter()
    graph = build_graph(model, searcher, extractor_factory,
                        backoff=backoff, timeout=timeout, meter=meter)
    with tracing_context(enabled=False):
        result = await graph.ainvoke({**state, "branches": []},
                                     config={"max_concurrency": limit, "recursion_limit": 8})
    if meter.active != 0 or meter.peak > limit:
        raise RuntimeError("concurrency_invariant")
    return result
