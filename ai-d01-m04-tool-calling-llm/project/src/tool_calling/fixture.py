import json

from .app import ModelReply
from .contracts import tool_schema


SAMPLE = "Find information about vector indexes."
CASES = ("search", "plain", "empty", "failure", "unknown", "invalid",
         "multiple", "second", "bad-id")
SEARCH_CASES = {"empty": "empty", "failure": "failure"}


def text_reply(text: str) -> ModelReply:
    return ModelReply([{"type": "message", "role": "assistant",
                        "content": [{"type": "output_text", "text": text}]}], text)


def scripted_call() -> dict:
    return {"type": "function_call", "name": "web_search", "call_id": "call-1",
            "arguments": '{"query":"vector index"}'}


class FixtureModel:
    def __init__(self, case: str):
        if case not in CASES:
            raise ValueError("Unknown fixture case")
        self.case = case
        self.responses = self
        self.requests = []

    def create(self, **payload) -> ModelReply:
        self.requests.append(payload)
        messages = payload["input"]
        if messages[1]["content"] != SAMPLE or payload["tools"] != [tool_schema()]:
            raise ValueError("Unsupported fixture request")
        if len(self.requests) == 1 and payload["tool_choice"] == "auto":
            return self.first()
        if len(self.requests) == 2 and payload["tool_choice"] == "none":
            return self.finish(messages)
        raise ValueError("Unexpected fixture turn")

    def first(self) -> ModelReply:
        if self.case == "plain":
            return text_reply("Fixture: a vector index helps locate similar vectors.")
        call = scripted_call()
        if self.case == "unknown":
            call["name"] = "delete_file"
        if self.case == "invalid":
            call["arguments"] = '{"query":42}'
        if self.case == "bad-id":
            call["call_id"] = ""
        if self.case == "multiple":
            return ModelReply([call, {**call, "call_id": "call-2"}])
        return ModelReply([call])

    def finish(self, messages: list) -> ModelReply:
        if len(messages) != 4 or messages[2] != scripted_call():
            raise ValueError("Missing original tool call")
        item = messages[3]
        if item.get("type") != "function_call_output" or item.get("call_id") != "call-1":
            raise ValueError("Unmatched tool result")
        if self.case == "second":
            return ModelReply([{**scripted_call(), "call_id": "call-2"}])
        result = json.loads(item["output"])
        if not result["ok"]:
            return text_reply("Fixture: search failed; no evidence was retrieved.")
        hits = result["results"]
        if not hits:
            return text_reply("Fixture: search returned no matching results.")
        return text_reply(f"Fixture: found {len(hits)} hits; first title: {hits[0]['title']}.")
