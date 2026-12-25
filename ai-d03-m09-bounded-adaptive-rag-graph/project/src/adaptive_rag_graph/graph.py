from dataclasses import asdict
from time import perf_counter
from langgraph.errors import GraphRecursionError
from langgraph.graph import END, START, StateGraph
from langsmith import tracing_context
from .budget import BudgetedAdapter, ModelLimitReached
from .nodes import Nodes
from .state import MAX_MODEL_CALLS, RECURSION_LIMIT, RagState, TraceEvent, initial_state


EDGES = {
    "route": ("retrieve", "web", "draft"),
    "retrieve": ("grade", "finish"),
    "grade": ("draft", "rewrite", "web", "finish"),
    "rewrite": ("retrieve", "web", "finish"),
    "web": ("draft", "finish"),
    "draft": ("usefulness", "regenerate", "finish"),
    "regenerate": ("draft", "finish"),
    "usefulness": ("retrieve", "finish"),
}


def build_graph(nodes: Nodes):
    builder = StateGraph(RagState)
    for node, targets in EDGES.items():
        builder.add_node(node, getattr(nodes, node))
        builder.add_conditional_edges(node, lambda state: state["next_node"], {t:t for t in targets})
    builder.add_node("finish", nodes.finish)
    builder.add_edge(START, "route")
    builder.add_edge("finish", END)
    return builder.compile()


def report(state: RagState, adapter: BudgetedAdapter, elapsed: float) -> dict:
    return dict(status=state["status"], reason=state["reason"], answer=state["answer"],
                route=state["route"], backend=adapter.settings.backend, model_calls=adapter.calls,
                elapsed_ms=round(elapsed*1000, 3), search_rewrites=state["rewrites"],
                draft_regenerations=state["regenerations"], corrections=state["rewrites"]+state["regenerations"],
                retrieval_attempts=state["retrievals"], web_gate_entries=state["web_gates"], web_calls=state["web_calls"],
                correction_applied=bool(state["rewrites"]+state["regenerations"]), trace=[asdict(t) for t in state["trace"]])


def run_graph(question, chunks, adapter, embeddings, open_search, *, allow_web=False,
              recursion_limit=RECURSION_LIMIT, model_limit=MAX_MODEL_CALLS):
    if not isinstance(question, str) or not question.strip() or len(question) > 4000 or type(allow_web) is not bool:
        raise ValueError("invalid_input")
    if type(recursion_limit) is not int or not 1 <= recursion_limit <= RECURSION_LIMIT:
        raise ValueError("invalid_recursion_limit")
    if type(model_limit) is not int or not 1 <= model_limit <= MAX_MODEL_CALLS:
        raise ValueError("invalid_model_limit")
    start = perf_counter()
    bounded = BudgetedAdapter(adapter, model_limit)
    state = initial_state(question)
    graph = build_graph(Nodes(bounded, chunks, embeddings, open_search, allow_web))
    try:
        with tracing_context(enabled=False):
            for state in graph.stream(state, config={"recursion_limit":recursion_limit}, stream_mode="values"):
                pass
    except (GraphRecursionError, ModelLimitReached) as exc:
        reason = "recursion_limit" if isinstance(exc, GraphRecursionError) else "model_call_limit"
        state = dict(state, status="refused", reason=reason, answer=None,
                     trace=state["trace"]+[TraceEvent("guard", reason, bounded.calls)])
    return report(state, bounded, perf_counter()-start)
