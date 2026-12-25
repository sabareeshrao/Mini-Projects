from typing import Literal

from langgraph.errors import InvalidUpdateError
from langgraph.graph import END, START, StateGraph
from grounded_claims.extract import Finding
from grounded_claims.fixture import HITS, QUESTION
from source_catalog.records import SourceRecord

from .state import NoReducerState, ResearchState, initial_state


Mode = Literal["reducer", "parallel-plain", "serial-plain"]
SUB_QUESTIONS = ("What material does RAG retrieve?", "Where do retrieved passages come from?")


def prepare(state: ResearchState) -> dict:
    if state["question"] != QUESTION:
        raise ValueError("unsupported_fixture_question")
    return {"sub_questions": list(SUB_QUESTIONS)}


def research_documents(state: ResearchState) -> dict:
    hit = HITS[0]
    return {"findings": [Finding(sub_question=state["sub_questions"][0],
                                 claim=hit.snippet, url=hit.url,
                                 supporting_snippet=hit.snippet)]}


def research_context(state: ResearchState) -> dict:
    hit = HITS[1]
    return {"findings": [Finding(sub_question=state["sub_questions"][1],
                                 claim=hit.snippet, url=hit.url,
                                 supporting_snippet=hit.snippet)]}


def summarize(state: ResearchState) -> dict:
    catalog = {hit.url: SourceRecord(str(i), hit.title, (), hit.url)
               for i, hit in enumerate(HITS, start=1)}
    sources = {finding.url: catalog[finding.url].title for finding in state["findings"]}
    count = len(state["findings"])
    return {"sources": sources, "round": 1, "report": f"Fixture retained {count} findings.",
            "verdict": "merged" if count == 2 else "incomplete"}


def build_graph(mode: Mode = "reducer"):
    if mode not in ("reducer", "parallel-plain", "serial-plain"):
        raise ValueError("invalid_graph_mode")
    schema = ResearchState if mode == "reducer" else NoReducerState
    builder = StateGraph(schema)
    builder.add_node("prepare", prepare, input_schema=schema)
    builder.add_node("research_documents", research_documents, input_schema=schema)
    builder.add_node("research_context", research_context, input_schema=schema)
    builder.add_node("summarize", summarize, input_schema=schema)
    builder.add_edge(START, "prepare")
    builder.add_edge("prepare", "research_documents")
    if mode == "serial-plain":
        builder.add_edge("research_documents", "research_context")
        builder.add_edge("research_context", "summarize")
    else:
        builder.add_edge("prepare", "research_context")
        builder.add_edge(["research_documents", "research_context"], "summarize")
    builder.add_edge("summarize", END)
    return builder.compile()


def json_ready(value):
    if isinstance(value, Finding):
        return value.model_dump()
    if isinstance(value, list):
        return [json_ready(item) for item in value]
    if isinstance(value, dict):
        return {key: json_ready(item) for key, item in value.items()}
    return value


def run_graph(mode: Mode = "reducer", question: str = QUESTION) -> dict:
    graph = build_graph(mode)
    events = []
    final_state = None
    try:
        for kind, payload in graph.stream(initial_state(question),
                                          config={"recursion_limit": 8},
                                          stream_mode=["updates", "values"]):
            if kind == "updates":
                for node, update in payload.items():
                    events.append({"node": node, "update": json_ready(update)})
            else:
                final_state = json_ready(payload)
    except InvalidUpdateError:
        if mode != "parallel-plain":
            raise
        return {"status": "concurrent_update_rejected", "events": events}
    if final_state is None or final_state["verdict"] == "pending":
        raise RuntimeError("graph_did_not_finish")
    return {"status": "completed", "events": events, "state": final_state}
