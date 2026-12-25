import json
from dataclasses import replace
from pathlib import Path
import httpx
import pytest
from switchable_llm import adapter as upstream
from adaptive_router.fixture import fixture_adapter as router_fixture
from corrective_retrieval.fixture import fixture_adapter as correction_fixture
from corrective_retrieval.pipeline import corrective_retrieve
from local_retrieval.embeddings import get_embeddings
from local_retrieval.records import load_chunks
from local_retrieval.retrieval import build_index
from web_fallback.cli import open_provider
from answer_usefulness.fixture import fixture_adapter, load_cases
from answer_usefulness.grader import grade_usefulness
from answer_usefulness.runner import run_pipeline
ROOT = Path(__file__).resolve().parents[3]
FIXTURES = Path(__file__).resolve().parents[1] / "fixtures"
CORPUS = ROOT / "ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json"
CASES = load_cases(FIXTURES / "cases.jsonl")

def run_case(id, *, case=None, allow_web=False, adapter=None):
    row = CASES[id] if case is None else case
    chunks = load_chunks(CORPUS)
    judge = adapter if adapter is not None else fixture_adapter(row)
    def correct(q):
        embedder = get_embeddings(fixture=True)
        return corrective_retrieve(correction_fixture(FIXTURES / "corrections.jsonl"), q, build_index(chunks, embedder), embedder)
    draft, result, previous = run_pipeline(row["question"], chunks, router_fixture(FIXTURES / "routes.jsonl"),
                                          judge, correct, lambda: open_provider("fake", "ok"), allow_web=allow_web)
    return draft, result, previous, judge.client

@pytest.mark.parametrize("id,upstream_status,status,reason,calls,rewrites,previous", [
    ("U01","grounded","useful","useful_by_judge",1,0,0),
    ("U02","grounded","rewrite_ready","unhelpful_rewrite_ready",1,1,0),
    ("U03","grounded","refused","invalid_usefulness_verdict",1,0,0),
    ("U04","invalid","refused","upstream_not_approved",0,0,0),
    ("U05","grounded","refused","rewrite_credit_exhausted",1,0,1),
    ("U06","direct_valid","useful","useful_by_judge",1,0,0),
    ("U07","direct_valid","refused","direct_unhelpful",1,0,0),
    ("U08","insufficient_evidence","refused","upstream_not_approved",0,0,1),
    ("U09","grounded","refused","rewrite_unchanged",1,1,0),
    ("U10","grounded","refused","rewrite_invalid_output",1,1,0),
    ("U11","grounded","useful","useful_by_judge",1,0,0)])
def test_scenarios(id, upstream_status, status, reason, calls, rewrites, previous):
    draft, result, earlier, client = run_case(id, allow_web=id == "U11")
    assert (draft.status,result.status,result.reason) == (upstream_status,status,reason)
    assert (result.usefulness_calls,result.rewrite_attempts,earlier) == (calls,rewrites,previous)
    assert len(client.requests) == draft.model_calls + calls + rewrites
    assert result.remaining_rewrite_credit == 1 - previous - rewrites
    assert result.question == draft.question == CASES[id]["question"]
    assert result.answer == (draft.answer if status == "useful" else None)
    assert bool(result.rewritten_query) == (status == "rewrite_ready")


def test_grounded_but_unhelpful():
    draft, result, previous, client = run_case("U02")
    assert draft.verdict.grounded is True and draft.citations[0].id == "E1"
    assert draft.draft.claims[0].text == draft.citations[0].text
    assert result.verdict.useful is False and result.answer is None
    assert [p["kind"] for p in client.requests] == ["draft","grounding","usefulness","rewrite"]
    judge, rewrite = client.requests[-2:]
    assert judge == {"kind":"usefulness","question":draft.question,"answer":draft.answer,"upstream_status":"grounded"}
    assert rewrite["original_question"] == draft.question
    assert rewrite["previous_relevant"] == [{"id":"E1","text":draft.citations[0].text}]
    assert result.rewritten_query == CASES["U02"]["rewrite"]["query"]
    assert previous == 0

@pytest.mark.parametrize("bad", [
    "not JSON", {"useful":"true","reason":"yes"}, {"useful":1,"reason":"yes"},
    {"useful":True,"reason":" "}, {"useful":True}, {"useful":True,"reason":"yes","extra":0},
    '{"useful":true,"useful":false,"reason":"conflict"}', {"useful":True,"reason":"x"*301}])
def test_malformed(bad):
    row = {**CASES["U01"], "usefulness": bad}
    _, result, _, client = run_case("U01", case=row)
    assert (result.status,result.reason,result.answer) == ("refused","invalid_usefulness_verdict",None)
    assert result.verdict is None and result.rewrite_attempts == 0
    assert [p["kind"] for p in client.requests] == ["draft","grounding","usefulness"]


def test_invalid_credit_and_tampering():
    draft, _, _, _ = run_case("U01")
    adapter = fixture_adapter(CASES["U01"])
    for credit in (True, -1, 2, "1"):
        with pytest.raises(ValueError, match="invalid_rewrite_credit"):
            grade_usefulness(adapter, draft, rewrite_credit=credit)
    bad = replace(draft, answer="unvalidated text")
    result = grade_usefulness(adapter, bad, rewrite_credit=1)
    assert result.reason == "upstream_not_approved" and result.answer is None
    assert not adapter.client.requests
    draft, result, _, client = run_case("U11", allow_web=False)
    assert draft.status == "insufficient_evidence" and result.usefulness_calls == 0
    assert not client.requests


def test_actual_sdk_wire(monkeypatch):
    monkeypatch.setenv("MODEL_BACKEND", "local")
    original = upstream.ChatOllama
    requests = []
    def handler(request):
        assert str(request.url) == "http://127.0.0.1:11434/api/chat"
        data = json.loads(request.content)
        assert data["model"] == "llama3.1:8b" and data["options"]["temperature"] == 0
        text = data["messages"][-1]["content"]
        if "\nREWRITE_JSON\n" in text:
            payload = {"kind":"rewrite", **json.loads(text.split("\nREWRITE_JSON\n",1)[1])}
        else:
            payload = json.loads(text.split("\nTASK_JSON\n",1)[1])
        requests.append(payload)
        key = {"draft":"draft","grounding":"verdict","usefulness":"usefulness","rewrite":"rewrite"}[payload["kind"]]
        reply = json.dumps(CASES["U02"][key])
        return httpx.Response(200, json={"model":"llama3.1:8b","message":{"role":"assistant","content":reply},"done":True})
    def factory(**kwargs):
        kwargs["client_kwargs"]["transport"] = httpx.MockTransport(handler)
        return original(**kwargs)
    monkeypatch.setattr(upstream, "ChatOllama", factory)
    draft, result, _, _ = run_case("U02", adapter=upstream.get_llm())
    assert result.status == "rewrite_ready" and result.answer is None
    assert [p["kind"] for p in requests] == ["draft","grounding","usefulness","rewrite"]
    assert all(p["question"] == draft.question for p in requests[:-1])
    assert requests[-1]["original_question"] == draft.question
    assert result.rewritten_query == CASES["U02"]["rewrite"]["query"]
