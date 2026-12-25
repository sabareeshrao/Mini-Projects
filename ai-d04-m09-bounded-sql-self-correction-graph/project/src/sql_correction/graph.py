from dataclasses import asdict
from math import isfinite
from pathlib import Path
from langgraph.errors import GraphRecursionError
from langgraph.graph import END, START, StateGraph
from langsmith import tracing_context
from .budget import Budget
from .nodes import Nodes
from .state import MAX_ATTEMPTS, RECURSION_LIMIT, Trace, initial
from .state import State


EDGES = {
    "clarify": ("select", "finish"),
    "select": ("generate", "finish"),
    "generate": ("validate", "generate", "finish"),
    "validate": ("execute", "generate", "finish"),
    "execute": ("generate", "finish"),
}


def build_graph(nodes: Nodes):
    builder = StateGraph(State)
    for node, targets in EDGES.items():
        builder.add_node(node, getattr(nodes, node))
        builder.add_conditional_edges(node, lambda s: s["next_node"], {t: t for t in targets})
    builder.add_node("finish", nodes.finish)
    builder.add_edge(START, "clarify")
    builder.add_edge("finish", END)
    return builder.compile()


def report(state: State, budget: Budget) -> dict:
    result = state["result"] if state["status"] == "ok" else None
    return dict(status=state["status"], reason=state["reason"], attempts=budget.calls,
                selected_tables=list(state["selected_tables"]), clarification=state["clarification"],
                last_feedback=state["feedback"], last_safe_sql=state["last_safe_sql"],
                last_safe_attempt=state["last_safe_attempt"],
                result=result.to_dict() if result else None,
                trace=[asdict(t) for t in state["trace"]])


def run(path: Path, question: str, provider, *, choice: str | None = None,
        attempt_limit: int = MAX_ATTEMPTS, recursion_limit: int = RECURSION_LIMIT,
        timeout: float = 5.0) -> dict:
    if type(attempt_limit) is not int or not 1 <= attempt_limit <= MAX_ATTEMPTS:
        raise ValueError("invalid_attempt_limit")
    if type(recursion_limit) is not int or not 1 <= recursion_limit <= RECURSION_LIMIT:
        raise ValueError("invalid_recursion_limit")
    if type(timeout) not in (int, float) or not isfinite(timeout) or not 0 < timeout <= 5:
        raise ValueError("invalid_timeout")
    if not isinstance(path, Path) or (choice is not None and not isinstance(choice, str)):
        raise ValueError("invalid_run_options")
    budget = Budget(provider, attempt_limit)
    state = initial(question)
    graph = build_graph(Nodes(path, budget, choice, timeout))
    try:
        with tracing_context(enabled=False):
            for state in graph.stream(state, config={"recursion_limit": recursion_limit}, stream_mode="values"):
                pass
    except GraphRecursionError:
        state = dict(state, status="failed", reason="recursion_limit", result=None,
                     trace=state["trace"] + [Trace("guard", "recursion_limit", budget.calls)])
    return report(state, budget)
