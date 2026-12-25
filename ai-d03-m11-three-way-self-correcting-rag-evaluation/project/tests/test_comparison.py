import json
import math
from pathlib import Path
import pytest
from langchain_core.messages import AIMessage
from switchable_llm.adapter import Adapter
from switchable_llm.config import Settings, BackendError
from rag_comparison.data import DEFAULT_ROOT, IDS, load_cases
from rag_comparison.runner import compare
from rag_comparison.metrics import summarize, percentile
from rag_comparison.judge import judge_case
from rag_comparison.observations import ObservedAdapter
from rag_comparison.cli import main

PLAN = Path("fixtures/plan.jsonl")
@pytest.fixture(scope="module")
def report(): return compare(DEFAULT_ROOT,PLAN,"fixture")
def test_independent_matrix(report):
    expected = [(15,3,5,2,0),(22,4,2,1,13),(24,5,1,0,14)]
    for c,counts in zip(report["configs"],expected,strict=True):
        m=c["metrics"]
        assert tuple(m[k] for k in ("correct_answers","correct_refusals","false_refusals","false_accepts","correction_cases"))==counts
        assert m["answer_accuracy"]==counts[0]/25 and m["overall_success"]==(counts[0]+counts[1])/30
        assert [r["id"] for r in c["rows"]]==list(IDS) and len(c["rows"])==30
    assert report["allow_web"] is False and report["corpus_kind"]=="synthetic_oracle_fixture"
def test_real_paths(report):
    fixed,local,api=report["configs"]
    assert fixed["metrics"]["model_calls_max"]==2
    assert [m["node"] for m in local["rows"][15]["trace"]].count("rewrite")==1
    assert [m["node"] for m in local["rows"][19]["trace"]].count("regenerate")==1
    for c in (local,api):
        assert all(r["corrections"]<=2 and r["model_calls"]<=14 and r["web_calls"]==0 for r in c["rows"])
    assert api["api_simulated"] and api["privacy"]=="local_only"
def test_provisional_audit(report):
    audit=[json.loads(line) for line in Path("fixtures/audit.jsonl").read_text().splitlines()]
    assert len(audit)==len({a["id"] for a in audit})==10
    for c in report["configs"]:
        actual={r["id"]:r for r in c["rows"]}
        for a in audit:
            assert actual[a["id"]]["correct"] is a[c["config"]] and a["reason"]
def test_runtime_measurements(report):
    for c in report["configs"]:
        rows,m=c["rows"],c["metrics"]
        times=sorted(r["latency_ms"] for r in rows)
        assert m["latency_p50_ms"]==times[14] and m["latency_p95_ms"]==times[28]
        assert m["model_calls_avg"]==sum(r["model_calls"] for r in rows)/30
        assert m["usage_records"]==0 and not m["usage_complete"] and m["api_charge_estimate_usd"]==0
        assert m["actual_api_bill_usd"] is None and m["local_compute_cost_usd"] is None
def test_empty_and_invalid(report):
    assert percentile([], .95) is None
    assert percentile([8,2,4,1],.5)==2 and percentile([8,2,4,1],.95)==8
    with pytest.raises(ValueError): percentile([-1],.5)
    with pytest.raises(ValueError): summarize(report["configs"][0]["rows"][:-1],"fixed","fixture")
class ReplyClient:
    def __init__(self,text,usage=None): self.text,self.usage=text,usage
    def invoke(self,messages): return AIMessage(content=self.text,usage_metadata=self.usage)

def test_judge_boundary():
    case=load_cases(DEFAULT_ROOT)[0]
    judge=Adapter(Settings("local","judge"),ReplyClient('{"correct":"true"}'),"fixture")
    result=judge_case(case,{"status":"accepted","answer":"candidate"},judge)
    assert result=={"correct":None,"judge_status":"invalid","judge_calls":1}
def test_unknown_is_not_refusal(report):
    case=load_cases(DEFAULT_ROOT)[-1]
    assert judge_case(case,{"status":"failed","answer":None})["correct"] is None
    rows=[dict(r) for r in report["configs"][0]["rows"]]
    rows[0].update(correct=None,judge_status="invalid")
    m=summarize(rows,"fixed","live")
    assert m["answer_accuracy"] is None and m["overall_success"] is None and m["judged"]==29
def test_usage_and_cost(report):
    client=ReplyClient("ok",{"input_tokens":100,"output_tokens":50,"total_tokens":150})
    adapter=ObservedAdapter(Adapter(Settings("api","mock"),client,"fixture"))
    adapter.ask("test")
    assert adapter.usage()=={"records":1,"input":100,"output":50}
    rows=[dict(r,usage={"records":r["model_calls"],"input":1000,"output":500}) for r in report["configs"][2]["rows"]]
    m=summarize(rows,"api","live",(2.0,4.0))
    assert m["api_charge_estimate_usd"]==pytest.approx(.12) and m["usage_complete"]
    rows[0]["usage"]["records"]-=1
    m=summarize(rows,"api","live",(2.0,4.0))
    assert m["api_charge_estimate_usd"] is None and not m["usage_complete"]

def test_local_absence(monkeypatch):
    import rag_comparison.runner as runner
    def missing(): raise OSError("no local model")
    monkeypatch.setattr(runner,"local_ready",missing)
    r=compare(DEFAULT_ROOT,PLAN,"live",allow_api=True)
    assert [c["config"] for c in r["configs"]]==["fixed","local","api"]
    assert all(c["status"]=="unavailable" and c["metrics"] is None and not c["rows"] for c in r["configs"])
    assert r["allow_web"] is False and r["mode"]=="live"

def test_api_consent():
    from rag_comparison.live import api_adapter
    with pytest.raises(ValueError,match="explicit consent"): api_adapter(False)
def test_cli_contract(tmp_path):
    dest=tmp_path/"report.json"
    with pytest.raises(SystemExit) as e: main(["--output",str(dest),"--allow-api"])
    assert e.value.code==2 and not dest.exists()
    dest.write_text("previous")
    with pytest.raises(SystemExit) as e: main(["--output",str(dest)])
    assert e.value.code==2 and dest.read_text()=="previous"
