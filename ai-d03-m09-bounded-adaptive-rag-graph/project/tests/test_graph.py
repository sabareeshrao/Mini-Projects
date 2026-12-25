import json
from pathlib import Path
import httpx
import pytest
from switchable_llm import adapter as upstream
from local_retrieval.embeddings import get_embeddings
from local_retrieval.records import load_chunks
from web_fallback.cli import open_provider
from adaptive_rag_graph.fixture import fixture_adapter, load_cases, ScenarioClient
from adaptive_rag_graph.graph import run_graph, EDGES
from adaptive_rag_graph.state import MAX_MODEL_CALLS, MAX_RETRIES, MAX_REWRITES, MAX_REGENS

ROOT = Path(__file__).resolve().parents[3]
CORPUS = ROOT / "ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json"
FIXTURES = Path(__file__).resolve().parents[1] / "fixtures" / "cases.jsonl"
CASES = load_cases(FIXTURES)


def run_case(id, *, allow_web=None, row=None, adapter=None, **limits):
    row = CASES[id] if row is None else row
    adapter = fixture_adapter(row) if adapter is None else adapter
    opens = []
    def provider():
        opens.append("open")
        return open_provider("fake", "ok")
    permission = id in {"A09","A14","A18"} if allow_web is None else allow_web
    result = run_graph(row["question"], load_chunks(CORPUS), adapter, get_embeddings(fixture=True),
                       provider, allow_web=permission, **limits)
    return result, adapter.client, opens

@pytest.mark.parametrize("id,status,reason,calls,rewrites,regens,retrievals,gates,web,path", [
    ('A01', 'accepted', 'useful_by_judge', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),
    ('A02', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),
    ('A03', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),
    ('A04', 'refused', 'correction_budget_exhausted', 8, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft finish'),
    ('A05', 'refused', 'correction_budget_exhausted', 8, 1, 1, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft regenerate draft finish'),
    ('A06', 'accepted', 'useful_by_judge', 10, 1, 0, 2, 0, 0, 'route retrieve grade draft usefulness retrieve grade draft usefulness finish'),
    ('A07', 'refused', 'rewrite_credit_exhausted', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),
    ('A08', 'refused', 'web_permission_required', 1, 0, 0, 0, 1, 0, 'route web finish'),
    ('A09', 'accepted', 'useful_by_judge', 4, 0, 0, 0, 1, 1, 'route web draft usefulness finish'),
    ('A10', 'accepted', 'useful_by_judge', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),
    ('A11', 'refused', 'direct_unhelpful', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),
    ('A12', 'refused', 'direct_exact_mismatch', 2, 0, 0, 0, 0, 0, 'route draft finish'),
    ('A13', 'refused', 'web_permission_required', 4, 1, 0, 2, 1, 0, 'route retrieve grade rewrite retrieve grade web finish'),
    ('A14', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 1, 1, 'route retrieve grade rewrite retrieve grade web draft usefulness finish'),
    ('A15', 'refused', 'invalid_batch_grade', 2, 0, 0, 1, 0, 0, 'route retrieve grade finish'),
    ('A16', 'refused', 'invalid_usefulness_verdict', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),
    ('A17', 'refused', 'web_permission_required', 3, 1, 0, 1, 1, 0, 'route retrieve grade rewrite web finish'),
    ('A18', 'refused', 'web_gate_exhausted', 6, 1, 0, 1, 1, 1, 'route web draft usefulness retrieve grade web finish'),
    ('A19', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),
    ('A20', 'refused', 'draft_abstained', 3, 0, 0, 1, 0, 0, 'route retrieve grade draft finish'),
    ('A21', 'refused', 'rewrite_invalid_output', 6, 1, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),
    ('A22', 'accepted', 'useful_by_judge', 9, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft usefulness finish'),
])

def test_paths(id,status,reason,calls,rewrites,regens,retrievals,gates,web,path):
    result, client, opens = run_case(id)
    assert (result["status"],result["reason"],result["model_calls"]) == (status,reason,calls)
    assert (result["search_rewrites"],result["draft_regenerations"]) == (rewrites,regens)
    assert (result["retrieval_attempts"],result["web_gate_entries"],result["web_calls"]) == (retrievals,gates,web)
    assert [t["node"] for t in result["trace"]] == path.split()
    assert len(client.requests) == calls and len(opens) == web
    assert not any(client.replies.values())
    assert result["corrections"] == rewrites+regens <= MAX_RETRIES
    assert rewrites <= MAX_REWRITES and regens <= MAX_REGENS and calls <= MAX_MODEL_CALLS
    assert result["correction_applied"] == bool(rewrites+regens)
    assert (result["answer"] is not None) == (status=="accepted")
    assert result["elapsed_ms"] >= 0 and result["trace"][-1]["node"] == "finish"
    assert all(b in EDGES[a] for a,b in zip(path.split(),path.split()[1:]))


def test_original_question_and_relevance():
    result, client, _ = run_case("A06")
    q = CASES["A06"]["question"]
    assert all(p.get("question",p.get("original_question")) == q for p in client.requests)
    grades = [p for p in client.requests if p["kind"]=="grade"]
    assert len(grades) == 2 and all(len(p["documents"]) == 6 for p in grades)
    assert result["answer"] == "Index maps keys to fast lookup. [E2]\nIndex lookup narrows the query to relevant records. [E8]"


def test_direct_and_private_trace():
    row = {"id":"private","question":'Uppercase this text: "private-demo-phrase"',
           "replies":{"route":[{"datasource":"direct"}],"direct":[{"text":"PRIVATE-DEMO-PHRASE"}],
                      "usefulness":[{"useful":True,"reason":"private-demo-phrase"}]}}
    result, client, opens = run_case("A10",row=row)
    assert result["answer"] == "PRIVATE-DEMO-PHRASE"
    assert [p["kind"] for p in client.requests] == ["route","direct","usefulness"]
    assert not opens
    assert "private-demo-phrase" not in json.dumps(result["trace"]).lower()
    assert all(set(t)=={"node","outcome","model_calls","relevant_count"} for t in result["trace"])
    assert not {"question","query","draft","source","search","grading"} & result.keys()


@pytest.mark.parametrize("limits,reason", [
    ({"recursion_limit":1},"recursion_limit"), ({"model_limit":2},"model_call_limit")])
def test_guard(limits,reason):
    result, client, opens = run_case("A01",**limits)
    assert (result["status"],result["reason"],result["answer"]) == ("refused",reason,None)
    assert result["trace"][-1]["node"] == "guard"
    assert len(client.requests)==result["model_calls"] and not opens


@pytest.mark.parametrize("limits", [
    {"recursion_limit":25},{"recursion_limit":True},{"model_limit":15},{"model_limit":0}])
def test_invalid_caps(limits):
    with pytest.raises(ValueError):
        run_case("A01",**limits)


def test_actual_sdk_wire(monkeypatch):
    monkeypatch.setenv("MODEL_BACKEND","local")
    original = upstream.ChatOllama
    scripted = ScenarioClient(CASES["A06"])
    def handler(request):
        assert str(request.url)=="http://127.0.0.1:11434/api/chat"
        payload=json.loads(request.content)
        assert payload["model"]=="llama3.1:8b" and payload["options"]["temperature"]==0
        response=scripted.invoke([("human",payload["messages"][-1]["content"])])
        return httpx.Response(200,json={"model":"llama3.1:8b","message":{"role":"assistant","content":response.content},"done":True})
    def factory(**kwargs):
        kwargs["client_kwargs"]["transport"]=httpx.MockTransport(handler)
        return original(**kwargs)
    monkeypatch.setattr(upstream,"ChatOllama",factory)
    result, _, opens = run_case("A06",adapter=upstream.get_llm())
    assert result["status"]=="accepted" and result["model_calls"]==len(scripted.requests)==10
    assert [p["kind"] for p in scripted.requests]==["route","grade","draft","grounding","usefulness","rewrite","grade","draft","grounding","usefulness"]
    assert not any(scripted.replies.values()) and not opens


def test_retrieval_failure():
    from local_retrieval.embeddings import CheckedEmbeddings
    class BrokenEmbeddings:
        def embed_documents(self, texts):
            raise ConnectionError("fixture failure")
    adapter = fixture_adapter(CASES["A01"])
    result = run_graph(CASES["A01"]["question"], load_chunks(CORPUS), adapter,
                       CheckedEmbeddings("fixture:broken",BrokenEmbeddings()), lambda:open_provider("fake","ok"))
    assert result["reason"]=="retrieval_failed" and result["answer"] is None
    assert result["retrieval_attempts"]==1 and result["model_calls"]==1
    assert [t["node"] for t in result["trace"]]==["route","retrieve","finish"]


def test_router_repair_count():
    row = {"id":"repair","question":CASES["A10"]["question"],
           "replies":{**CASES["A10"]["replies"],"route":["not JSON",{"datasource":"direct"}]}}
    result, client, _ = run_case("A10",row=row)
    assert result["status"]=="accepted" and result["model_calls"]==len(client.requests)==4
    assert [p["kind"] for p in client.requests]==["route","route","direct","usefulness"]
    assert result["trace"][0]["outcome"]=="retry"
