import math
from grader_benchmark.metrics import ratio
from .data import IDS

def percentile(values, fraction):
    if not 0 < fraction <= 1 or any(not math.isfinite(x) or x<0 for x in values):
        raise ValueError("Invalid latency samples.")
    return sorted(values)[math.ceil(len(values)*fraction)-1] if values else None
def summarize(rows, config, mode, rates=None):
    if tuple(r["id"] for r in rows)!=IDS:
        raise ValueError("Expected every frozen question once in original order.")
    answerable = [r for r in rows if r["kind"]!="unanswerable"]
    unanswerable = [r for r in rows if r["kind"]=="unanswerable"]
    correct_refusals = sum(r["status"]=="refused" for r in unanswerable)
    false_refusals = sum(r["status"]=="refused" for r in answerable)
    false_accepts = sum(r["status"]=="accepted" for r in unanswerable)
    judged = sum(r["correct"] is not None for r in rows)
    correct_answers = sum(r["correct"] is True and r["status"]=="accepted" for r in answerable)
    accurate = ratio(correct_answers,len(answerable)) if all(r["correct"] is not None for r in answerable) else None
    overall = ratio(correct_answers+correct_refusals,len(rows)) if judged==len(rows) else None
    latency = [r["latency_ms"] for r in rows]
    calls = [r["model_calls"] for r in rows]
    corrections = sum(r["corrections"]>0 for r in rows)
    records = sum(r["usage"]["records"] for r in rows)
    known_in = sum(r["usage"]["input"] for r in rows)
    known_out = sum(r["usage"]["output"] for r in rows)
    complete_usage = records==sum(calls)
    external = config=="api" and mode=="live"
    estimate = ((known_in*rates[0]+known_out*rates[1])/1_000_000
                if complete_usage and rates is not None else None) if external else 0.0
    return dict(cases=len(rows),answerable=len(answerable),unanswerable=len(unanswerable),
        correct_answers=correct_answers,answer_accuracy=accurate,overall_success=overall,
        judged=judged,judge_coverage=ratio(judged,len(rows)),
        correct_refusals=correct_refusals,false_refusals=false_refusals,false_accepts=false_accepts,failed_cases=sum(r["status"]=="failed" for r in rows),
        correct_refusal_rate=ratio(correct_refusals,len(unanswerable)),false_refusal_rate=ratio(false_refusals,len(answerable)),
        correction_cases=corrections,correction_rate=ratio(corrections,len(rows)),
        model_calls_avg=ratio(sum(calls),len(rows)),model_calls_max=max(calls),
        latency_p50_ms=percentile(latency,.5),latency_p95_ms=percentile(latency,.95),
        judge_calls=sum(r["judge_calls"] for r in rows),usage_records=records,
        known_input_tokens=known_in,known_output_tokens=known_out,usage_complete=complete_usage,
        api_charge_estimate_usd=estimate,actual_api_bill_usd=None,local_compute_cost_usd=None)
