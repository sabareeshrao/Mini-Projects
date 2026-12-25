import json
import re

from pydantic import BaseModel, ConfigDict, Field, ValidationError


class Rejected(ValueError):
    pass


class SearchArgs(BaseModel):
    model_config = ConfigDict(strict=True, extra="forbid", str_strip_whitespace=True)
    query: str = Field(min_length=1, max_length=400)


def tool_schema() -> dict:
    return {"type": "function", "name": "web_search",
            "description": "Find up to five search hits for a query.",
            "parameters": SearchArgs.model_json_schema(), "strict": True}


def unique_object(pairs):
    result = {}
    for key, value in pairs:
        if key in result:
            raise ValueError("duplicate key")
        result[key] = value
    return result


def validate_call(call: dict) -> tuple[dict, SearchArgs]:
    if call.get("name") != "web_search":
        raise Rejected("unknown_tool")
    call_id = call.get("call_id")
    if not isinstance(call_id, str) or not re.fullmatch(r"[A-Za-z0-9_-]{1,128}", call_id):
        raise Rejected("invalid_call_id")
    raw = call.get("arguments")
    if not isinstance(raw, str) or len(raw) > 2048:
        raise Rejected("invalid_arguments")
    try:
        args = SearchArgs.model_validate(json.loads(raw, object_pairs_hook=unique_object))
    except (ValueError, ValidationError, RecursionError):
        raise Rejected("invalid_arguments") from None
    item = {"type": "function_call", "name": "web_search",
            "call_id": call_id, "arguments": raw}
    return item, args
