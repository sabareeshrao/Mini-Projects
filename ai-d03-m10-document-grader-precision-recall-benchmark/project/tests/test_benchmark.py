import json
from pathlib import Path
import pytest
from langchain_core.messages import AIMessage
from switchable_llm.adapter import Adapter
from switchable_llm.config import Settings
from grader_benchmark.schema import load_gold, load_predictions
from grader_benchmark.metrics import metrics
from grader_benchmark.benchmark import evaluate
from grader_benchmark.clients import FixtureClient, LexicalClient, lexical_score, live_adapter
from grader_benchmark.cli import main

GOLD = Path("fixtures/gold.jsonl")
PRED = Path("fixtures/predictions.jsonl")
ROWS = load_gold(GOLD)
DECISIONS = load_predictions(PRED, {r.id for r in ROWS})

def test_fixture_matrix():
    client = FixtureClient(DECISIONS)
    result = evaluate(ROWS, Adapter(Settings("local", "fixture"), client, "fixture"))
    m = result["metrics"]
    assert {k:m[k] for k in ("tp","fp","fn","tn")} == dict(tp=15,fp=3,fn=5,tn=17)
    assert m["precision"] == pytest.approx(15/18)
    assert m["recall"] == pytest.approx(15/20)
    assert m["f1"] == pytest.approx(30/38)
    assert result["model_calls"] == len(client.requests) == 10
    assert result["valid_predictions"] == result["pair_count"] == 40
    assert result["complete"] and len(result["errors"]) == 8
    assert {e["outcome"] for e in result["errors"]} == {"fp", "fn"}
    for request in client.requests:
        assert set(request) == {"question", "documents"} and len(request["documents"]) == 4
        assert all(set(d)=={"id","text"} for d in request["documents"])

@pytest.mark.parametrize("expected,predicted,p,r,f",[
    ({"x":False},{"x":False},None,None,None),
    ({"x":True},{"x":False},None,0,0),
    ({"x":False},{"x":True},0,None,0),
    ({"x":True},{"x":True},1,1,1)])
def test_metric_edges(expected,predicted,p,r,f):
    result = metrics(expected,predicted)
    assert (result["precision"],result["recall"],result["f1"]) == (p,r,f)

@pytest.mark.parametrize("expected,predicted",[({"a":True},{"b":True}),({"a":True},{"a":"false"})])
def test_bad_metrics(expected,predicted):
    with pytest.raises(ValueError):
        metrics(expected,predicted)

@pytest.mark.parametrize("kind",["duplicate","missing","string_boolean","duplicate_key"])
def test_invalid_gold(tmp_path,kind):
    lines = GOLD.read_text().splitlines()
    if kind=="duplicate": lines.append(lines[0])
    if kind=="missing": lines.pop()
    if kind=="string_boolean": lines[0]=lines[0].replace('"relevant": true','"relevant": "true"')
    if kind=="duplicate_key": lines[0]=lines[0].replace('"relevant": true','"relevant": true, "relevant": false')
    path = tmp_path/"bad.jsonl"
    path.write_text("\n".join(lines))
    with pytest.raises(ValueError):
        load_gold(path)

def test_prediction_alignment(tmp_path):
    path = tmp_path/"pred.jsonl"
    lines = PRED.read_text().splitlines()[::-1]
    path.write_text("\n".join(lines))
    assert load_predictions(path,set(DECISIONS)) == DECISIONS
    path.write_text("\n".join(lines[:-1]))
    with pytest.raises(ValueError):
        load_predictions(path,set(DECISIONS))

def test_lexical_score():
    assert lexical_score("What is a cache?", "A cache is fast.") == 1
    assert lexical_score("What is a cache?", "An index maps keys.") == 0

@pytest.mark.parametrize("threshold",[0.4,0.65])
def test_lexical_reports(threshold):
    report = evaluate(ROWS, Adapter(Settings("local","lexical"), LexicalClient(threshold),"lexical"))
    assert report["complete"] and report["valid_predictions"] == 40
    import re
    from grader_benchmark.clients import STOP
    def terms(t): return set(re.findall("[a-z0-9]+",t.lower()))-STOP
    expected = {r.id: len(terms(r.question)&terms(r.chunk))/max(len(terms(r.question)),1)>=threshold for r in ROWS}
    assert {r["id"]:r["predicted"] for r in report["rows"]} == expected
    assert sum(report["metrics"][k] for k in ("tp","fp","fn","tn")) == 40
    assert report["privacy"]=="local_only" and report["mode"]=="lexical"

@pytest.mark.parametrize("reply",["not-json",'{"grades": []}'])
def test_invalid_decisions(reply):
    class Broken:
        def invoke(self,messages): return AIMessage(content=reply)
    report = evaluate(ROWS,Adapter(Settings("local","broken"),Broken(),"live"))
    assert report["invalid_predictions"] == 40 and report["decision_coverage"] == 0
    assert not report["complete"] and report["metrics"]["fn"] == report["metrics"]["tn"] == 20
    assert report["validation_issues"] > 0

def test_api_requires_consent(monkeypatch):
    monkeypatch.setenv("MODEL_BACKEND","api")
    monkeypatch.setenv("API_MODEL","test-only")
    monkeypatch.setenv("OPENAI_API_KEY","test-only")
    with pytest.raises(ValueError,match="non-private"):
        live_adapter(False,None)
    with pytest.raises(ValueError,match="non-private"):
        live_adapter(True,"alternative")

def test_live_sdk_wire(monkeypatch):
    import httpx
    monkeypatch.setenv("MODEL_BACKEND","local")
    import grader_benchmark.clients as clients
    original = clients.ChatOllama
    calls = []
    def handler(request):
        assert str(request.url) == "http://127.0.0.1:11434/api/chat"
        body = json.loads(request.content)
        assert body["model"]=="alternate-test-model"
        p = json.loads(body["messages"][-1]["content"].split("\nINPUT_JSON\n",1)[1])
        assert all(set(d)=={"id","text"} for d in p["documents"])
        calls.append(p)
        grades = [dict(id=d["id"],relevant=DECISIONS[d["id"]]) for d in p["documents"]]
        return httpx.Response(200,json={"model":body["model"],"message":{"role":"assistant",
            "content":json.dumps({"grades":grades})},"done":True})
    def factory(**kwargs):
        kwargs["client_kwargs"]["transport"] = httpx.MockTransport(handler)
        return original(**kwargs)
    monkeypatch.setattr(clients,"ChatOllama",factory)
    report = evaluate(ROWS,live_adapter(False,"alternate-test-model"))
    assert report["complete"] and report["model_calls"]==len(calls)==10
    assert report["model"]=="alternate-test-model" and report["privacy"]=="local_only"
    assert report["metrics"]["tp"]==15

def test_cli_isolation(capsys,monkeypatch):
    monkeypatch.setenv("MODEL_BACKEND","api")
    assert main([])==0
    report=json.loads(capsys.readouterr().out)
    assert report["mode"]=="fixture" and report["privacy"]=="local_only"
    with pytest.raises(SystemExit) as exc:
        main(["--allow-api"])
    assert exc.value.code==2

def test_api_privacy_marker():
    client = FixtureClient(DECISIONS)
    report = evaluate(ROWS,Adapter(Settings("api","mock-hosted"),client,"fixture"))
    assert report["backend"]=="api" and report["privacy"]=="non_private_api"
    assert report["mode"]=="fixture" and report["model_calls"]==10
