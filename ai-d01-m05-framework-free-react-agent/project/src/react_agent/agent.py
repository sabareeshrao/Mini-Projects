from copy import deepcopy
from typing import Callable

from tool_calling.app import build_request, classify, dispatch
from tool_calling.contracts import Rejected, validate_call
from web_search_tool.search import SearchProvider


MAX_STEPS = 6


def record(report: dict, event: dict, on_step: Callable[[dict], None] | None) -> None:
    report["trace"].append(event)
    if on_step is not None:
        on_step(deepcopy(event))


def run_agent(client, provider: SearchProvider, prompt: str, max_steps: int = MAX_STEPS,
              on_step: Callable[[dict], None] | None = None) -> dict:
    report = {"mode": "FIXTURE (not an LLM)", "max_steps": max_steps,
              "steps": 0, "tool_calls": 0, "trace": [], "messages": []}
    if type(max_steps) is not int or not 1 <= max_steps <= MAX_STEPS:
        return {**report, "status": "rejected", "error": "invalid_step_budget"}
    try:
        payload = build_request(prompt)
    except Rejected as error:
        return {**report, "status": "rejected", "error": str(error)}
    history = list(payload["input"])
    report["messages"] = history
    seen_ids: set[str] = set()
    for step in range(1, max_steps + 1):
        report["steps"] = step
        try:
            reply = client.responses.create(**{**payload, "input": deepcopy(history)})
            kind, value = classify(reply)
            if kind == "text":
                history.append({"role": "assistant", "content": value})
                record(report, {"step": step, "event": "answer", "answer": value}, on_step)
                return {**report, "status": "answered", "answer": value}
            call, args = validate_call(value)
            call_id = call["call_id"]
            if call_id in seen_ids:
                raise Rejected("duplicate_call_id")
        except Rejected as error:
            record(report, {"step": step, "event": "rejected", "error": str(error)}, on_step)
            return {**report, "status": "rejected", "error": str(error)}
        except ValueError:
            record(report, {"step": step, "event": "rejected", "error": "model_error"}, on_step)
            return {**report, "status": "rejected", "error": "model_error"}
        seen_ids.add(call_id)
        report["tool_calls"] += 1
        result = dispatch(call_id, args, provider)
        history.extend([call, result])
        record(report, {"step": step, "event": "tool", "tool_request": call,
                        "tool_result": result}, on_step)
    return {**report, "status": "budget_exhausted", "error": "step_budget"}
