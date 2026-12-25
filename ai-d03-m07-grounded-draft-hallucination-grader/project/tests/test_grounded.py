import json
from pathlib import Path
from dataclasses import replace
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
from web_fallback.pipeline import resolve_evidence
from grounded_draft.fixture import fixture_adapter, load_cases
from grounded_draft.pipeline import generate_and_grade
ROOT = Path(__file__).resolve().parents[3]
FIXTURES = Path(__file__).resolve().parents[1] / "fixtures"
CORPUS = ROOT / "ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json"
CORRECTIONS = ROOT / "ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl"
CASES = load_cases(FIXTURES / "cases.jsonl")
def source_for(question, allow_web=False):
    chunks = load_chunks(CORPUS)
    def correct(q):
        embedder = get_embeddings(fixture=True)
        return corrective_retrieve(correction_fixture(CORRECTIONS), q, build_index(chunks, embedder), embedder)
    return resolve_evidence(question, chunks, router_fixture(FIXTURES / "routes.jsonl"), correct,
                            lambda: open_provider("fake", "ok"), allow_web=allow_web)
def run_case(id, allow_web=False):
    case = CASES[id]
    adapter = fixture_adapter(case)
    source = source_for(case["question"], allow_web)
    result = generate_and_grade(adapter, case["question"], source)
    return result, adapter.client, source
@pytest.mark.parametrize("id,status,reason,calls", [
    ("G01","grounded","grounded_by_judge",2), ("G02","invalid","unknown_citation",1),
    ("G03","invalid","unsupported_claims",2), ("G04","invalid","invalid_grounding_verdict",2),
    ("G05","insufficient_evidence","no_permitted_evidence",0), ("G06","direct_valid","direct_exact",1),
    ("G07","direct_invalid","direct_exact_mismatch",1), ("G08","grounded","grounded_by_judge",2),
    ("G09","direct_valid","direct_semantic",2), ("G10","direct_invalid","direct_rejected",2),
    ("G11","direct_valid","direct_exact",1), ("G12","insufficient_evidence","draft_abstained",1)])
def test_scenarios(id, status, reason, calls):
    result, client, source = run_case(id, allow_web=id == "G08")
    assert (result.status, result.reason, result.model_calls) == (status, reason, calls)
    assert len(client.requests) == calls
    assert (result.answer is not None) == (status in {"grounded", "direct_valid"})
    assert result.question == CASES[id]["question"]
    assert all(e in source.local_evidence + source.web_evidence for e in result.citations)
def test_exact_cited_context():
    result, client, source = run_case("G01")
    assert result.answer == "Index maps keys to fast lookup. [E2]\nIndex lookup narrows the query to relevant records. [E8]"
    assert [r["kind"] for r in client.requests] == ["draft", "grounding"]
    first, second = client.requests
    assert first["question"] == second["question"] == result.question
    assert first["evidence"] == [{"id": e.id, "text": e.text} for e in source.local_evidence]
    by_id = {e.id: e for e in source.local_evidence}
    assert second["claims"] == [
        {"claim_id": 1, "text": "Index maps keys to fast lookup.", "cited_evidence": [{"id": "E2", "text": by_id["E2"].text}]},
        {"claim_id": 2, "text": "Index lookup narrows the query to relevant records.", "cited_evidence": [{"id": "E8", "text": by_id["E8"].text}]},
    ]
    assert result.citations == (by_id["E2"], by_id["E8"])
def test_unsupported_claim():
    result, client, _ = run_case("G03")
    assert result.answer is None and result.verdict.grounded is False
    assert result.unsupported_texts == ("Index lookup encrypts all stored records.",)
    assert result.citations[0].id == "E8" and len(client.requests) == 2
@pytest.mark.parametrize("bad", [
    "not JSON", '{"grounded":true,"grounded":false,"unsupported_claims":[]}',
    {"grounded":True,"unsupported_claims":[1]}, {"grounded":False,"unsupported_claims":[]},
    {"grounded":False,"unsupported_claims":[3]}, {"grounded":False,"unsupported_claims":[1,1]},
    {"grounded":False,"unsupported_claims":[True]}, {"grounded":True,"unsupported_claims":[],"extra":1}])
def test_invalid_verdict(bad):
    adapter = fixture_adapter({**CASES["G01"], "verdict": bad})
    q = CASES["G01"]["question"]
    result = generate_and_grade(adapter, q, source_for(q))
    assert (result.status, result.reason, result.answer) == ("invalid", "invalid_grounding_verdict", None)
    assert len(adapter.client.requests) == result.model_calls == 2
@pytest.mark.parametrize("draft,reason", [
    ("bad JSON","invalid_draft"), ({"claims":[{"text":" ","citation_ids":["E2"]}]},"invalid_claim_text"),
    ({"claims":[{"text":"Fact","citation_ids":["E2","E2"]}]},"duplicate_citation"),
    ({"claims":[{"text":"Fact [E999]","citation_ids":["E2"]}]},"invalid_claim_text"),
    ({"claims":[{"text":"Fact","citation_ids":[]}]},"invalid_draft")])
def test_invalid_draft(draft, reason):
    adapter = fixture_adapter({**CASES["G01"], "draft": draft})
    q = CASES["G01"]["question"]
    result = generate_and_grade(adapter, q, source_for(q))
    assert (result.status, result.reason, result.answer) == ("invalid", reason, None)
    assert len(adapter.client.requests) == result.model_calls == 1
def test_direct_separate():
    result, client, source = run_case("G09")
    assert result.status == "direct_valid" and not result.citations
    assert [p["kind"] for p in client.requests] == ["direct", "direct_judge"]
    assert all("evidence" not in p and "claims" not in p for p in client.requests)
    assert client.requests[1]["text"] == source.direct_task.text
    assert client.requests[1]["candidate"] == result.answer
def test_bad_evidence():
    q = CASES["G01"]["question"]
    src = source_for(q)
    web = source_for(CASES["G08"]["question"], True)
    bad_states = [replace(web, web_allowed=False), replace(src, local_evidence=(src.local_evidence[0],)*2),
                  replace(src, local_evidence=(replace(src.local_evidence[0], page=0),))]
    for bad in bad_states:
        adapter = fixture_adapter(CASES["G01"])
        result = generate_and_grade(adapter, q, bad)
        assert result.answer is None and result.model_calls == len(adapter.client.requests) == 0


def test_direct_mismatch():
    adapter = fixture_adapter(CASES["G06"])
    result = generate_and_grade(adapter, CASES["G01"]["question"], source_for(CASES["G06"]["question"]))
    assert result.reason == "invalid_direct_task" and not adapter.client.requests
def test_web_denied():
    result, client, source = run_case("G08", False)
    assert source.status == "refused" and source.web_calls == 0
    assert (result.status, result.answer, result.model_calls) == ("insufficient_evidence", None, 0)
    assert not client.requests
def test_sdk_wire(monkeypatch):
    monkeypatch.setenv("MODEL_BACKEND", "local")
    original = upstream.ChatOllama
    requests = []
    def handler(request):
        assert str(request.url) == "http://127.0.0.1:11434/api/chat"
        data = json.loads(request.content)
        assert data["model"] == "llama3.1:8b" and data["options"]["temperature"] == 0
        payload = json.loads(data["messages"][-1]["content"].split("\nTASK_JSON\n", 1)[1])
        requests.append(payload)
        text = json.dumps(CASES["G01"]["draft" if payload["kind"] == "draft" else "verdict"])
        return httpx.Response(200, json={"model":"llama3.1:8b","message":{"role":"assistant","content":text},"done":True,
                                        "prompt_eval_count":4,"eval_count":2})
    def factory(**kwargs):
        kwargs["client_kwargs"]["transport"] = httpx.MockTransport(handler)
        return original(**kwargs)
    monkeypatch.setattr(upstream, "ChatOllama", factory)
    q = CASES["G01"]["question"]
    result = generate_and_grade(upstream.get_llm(), q, source_for(q))
    assert result.status == "grounded" and result.model_calls == len(requests) == 2
    assert [p["kind"] for p in requests] == ["draft", "grounding"]
    assert [p["question"] for p in requests] == [q, q]
    assert [e.id for e in result.citations] == ["E2", "E8"]
