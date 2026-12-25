import json

from tool_calling.app import ModelReply
from tool_calling.contracts import tool_schema
from tool_calling.fixture import text_reply


SAMPLE = "Find information about vector indexes."
CASES = ("two-searches", "never", "plain", "duplicate-id", "unknown", "invalid",
         "multiple", "service-error", "model-error", "malformed")


def proposal(number: int, query: str) -> dict:
    return {"type": "function_call", "name": "web_search", "call_id": f"call-{number}",
            "arguments": json.dumps({"query": query}, separators=(",", ":"))}


def observe(messages: list, turn: int) -> dict | None:
    if len(messages) != 2 + 2 * (turn - 1):
        raise ValueError("Incomplete message history")
    last = None
    used = set()
    for call, result in zip(messages[2::2], messages[3::2]):
        if (call["type"] != "function_call" or result["type"] != "function_call_output"
                or call["call_id"] != result["call_id"] or call["call_id"] in used):
            raise ValueError("Unmatched or repeated tool identifier")
        used.add(call["call_id"])
        last = json.loads(result["output"])
    return last


class ReActFixture:
    def __init__(self, case: str):
        if case not in CASES:
            raise ValueError("Unknown fixture case")
        self.case = case
        self.responses = self
        self.requests = []

    def create(self, **payload) -> ModelReply:
        self.requests.append(payload)
        turn = len(self.requests)
        messages = payload["input"]
        if (messages[1]["content"] != SAMPLE or payload["tools"] != [tool_schema()]
                or payload["tool_choice"] != "auto" or payload["parallel_tool_calls"]):
            raise ValueError("Unsupported fixture request")
        last = observe(messages, turn)
        if turn > 1 and messages[:-2] != self.requests[-2]["input"]:
            raise ValueError("Changed prior message history")
        if self.case == "model-error" and turn > 1:
            raise ValueError("Scripted model failure")
        if self.case == "plain":
            return text_reply("Fixture: vector indexes organize vectors for similarity search.")
        if self.case == "malformed":
            return ModelReply([])
        if self.case == "never":
            return ModelReply([proposal(turn, "vector index")])
        if self.case == "duplicate-id" and turn > 1:
            return ModelReply([proposal(1, "vector index")])
        if turn == 1:
            query = "nearest neighbors" if self.case == "two-searches" else "vector index"
            call = proposal(turn, query)
            if self.case == "unknown":
                call["name"] = "delete_file"
            if self.case == "invalid":
                call["arguments"] = '{"query":42}'
            if self.case == "multiple":
                return ModelReply([call, proposal(2, "vector index")])
            return ModelReply([call])
        if not last["ok"]:
            return text_reply("Fixture: search failed; no evidence was retrieved.")
        hits = last["results"]
        if self.case == "two-searches" and turn == 2 and not hits:
            return ModelReply([proposal(turn, "vector index")])
        if not hits:
            return text_reply("Fixture: search returned no results.")
        return text_reply(f"Fixture: found {len(hits)} hits; first title: {hits[0]['title']}.")
