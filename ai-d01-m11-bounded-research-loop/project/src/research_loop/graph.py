from collections.abc import Callable
from operator import add
from typing import Annotated, TypedDict

from langgraph.errors import GraphRecursionError
from langgraph.graph import END, START, StateGraph
from langsmith import tracing_context
from parallel_research.graph import (
    BranchInput, BranchResult, Meter, ParallelState, build_graph, finish,
    run_parallel, send_researchers,
)
from research_graph.state import ResearchState, initial_state

from .reflection import reflect


MAX_EXTRA_ROUNDS = 2
DEFAULT_RECURSION_LIMIT = 16


class RoundTrace(TypedDict):
    round: int
    sub_questions: list[str]
    findings_total: int
    gaps: list[str]
    done: bool
    reason: str
    branch_ids: list[str]


class LoopState(ResearchState):
    branches: Annotated[list[BranchResult], add]
    gaps: list[str]
    done: bool
    terminal_reason: str
    trace: Annotated[list[RoundTrace], add]
    peak_active: int


async def research_gaps(state: ResearchState, model, searcher, extractor_factory,
                        *, limit: int) -> ParallelState:
    meter = Meter()
    previous = build_graph(model, searcher, extractor_factory,
                           backoff=0.01, timeout=0.5, meter=meter)
    # Reuse the actual pinned D01-M10 node, without re-running its planner.
    researcher = previous.builder.nodes["researcher"].runnable
    graph = StateGraph(ParallelState)
    graph.add_node("researcher", researcher, input_schema=BranchInput)
    graph.add_node("merge", lambda current: finish(current, meter))
    graph.add_conditional_edges(START, send_researchers, ["researcher"])
    graph.add_edge("researcher", "merge")
    graph.add_edge("merge", END)
    result = await graph.compile().ainvoke({**state, "branches": []},
                                          config={"max_concurrency": limit, "recursion_limit": 8})
    if meter.active != 0 or meter.peak > limit:
        raise RuntimeError("concurrency_invariant")
    return result


def reflection_update(state: LoopState, model) -> dict:
    try:
        decision = reflect(model, state["question"], state["findings"])
        gaps, done = decision.gaps, decision.done
        reason = "done" if done else "round_limit" if state["round"] >= MAX_EXTRA_ROUNDS else "continue"
    except ValueError:
        gaps, done, reason = list(state["gaps"]), False, "reflection_error"
    current_ids = sorted(b["id"] for b in state["branches"]
                         if b["id"].startswith(f"r{state['round']}-"))
    record: RoundTrace = {"round": state["round"], "sub_questions": state["sub_questions"],
                          "findings_total": len(state["findings"]), "gaps": gaps,
                          "done": done, "reason": reason, "branch_ids": current_ids}
    return {"gaps": gaps, "done": done, "terminal_reason": reason, "trace": [record]}


def route(state: LoopState) -> str:
    if state["terminal_reason"] == "continue" and not state["done"] and state["gaps"]:
        if state["round"] < MAX_EXTRA_ROUNDS:
            return "advance"
    return "stop"


def advance(state: LoopState) -> dict:
    return {"round": state["round"] + 1, "sub_questions": list(state["gaps"])}


def build_loop(planner, reflector, search_factory: Callable,
               extractor_factory: Callable, *, limit: int):
    async def research(state: LoopState) -> dict:
        # A fresh inner batch returns only new findings; outer reducers retain history.
        batch = initial_state(state["question"])
        batch.update(round=state["round"], sub_questions=state["sub_questions"],
                     sources=state["sources"])
        searcher = search_factory(state["round"])
        if state["round"] == 0:
            result = await run_parallel(batch, planner, searcher, extractor_factory, limit=limit)
        else:
            result = await research_gaps(batch, planner, searcher, extractor_factory, limit=limit)
        return {"findings": result["findings"], "sources": result["sources"],
                "branches": result["branches"], "sub_questions": result["sub_questions"],
                "peak_active": max(state["peak_active"], result["peak_active"])}

    def reflection(state: LoopState) -> dict:
        return reflection_update(state, reflector)

    builder = StateGraph(LoopState)
    builder.add_node("research", research)
    builder.add_node("reflect", reflection)
    builder.add_node("advance", advance)
    builder.add_edge(START, "research")
    builder.add_edge("research", "reflect")
    builder.add_conditional_edges("reflect", route, {"advance": "advance", "stop": END})
    builder.add_edge("advance", "research")
    return builder.compile()


async def run_loop(question: str, planner, reflector, search_factory, extractor_factory,
                   *, limit: int = 2, recursion_limit: int = DEFAULT_RECURSION_LIMIT) -> LoopState:
    if type(limit) is not int or not 1 <= limit <= 5:
        raise ValueError("invalid_concurrency_limit")
    if type(recursion_limit) is not int or not 1 <= recursion_limit <= DEFAULT_RECURSION_LIMIT:
        raise ValueError("invalid_recursion_limit")
    state: LoopState = {**initial_state(question), "branches": [], "trace": [],
                        "gaps": [], "done": False, "terminal_reason": "pending", "peak_active": 0}
    graph = build_loop(planner, reflector, search_factory, extractor_factory, limit=limit)
    try:
        with tracing_context(enabled=False):
            async for snapshot in graph.astream(state, stream_mode="values",
                                               config={"recursion_limit": recursion_limit}):
                state = snapshot
    except GraphRecursionError:
        state = {**state, "done": False, "terminal_reason": "recursion_limit"}
    if state["terminal_reason"] in ("pending", "continue"):
        raise RuntimeError("loop_did_not_terminate")
    return {**state, "verdict": "research_done" if state["done"] else "research_incomplete"}
