import os
import platform
import httpx
from local_retrieval.embeddings import get_embeddings
from local_retrieval.retrieval import corpus_hash
from .data import load_cases, live_chunks, LABELS_SHA, MANIFEST_SHA, IDS
from .mock import load_plan, mock_chunks, mock_embeddings, mock_adapter
from .live import local_ready, local_adapter, api_adapter, CHAT_MODEL
from .pipelines import run_candidate
from .judge import judge_case
from .metrics import summarize
from .observations import ObservedAdapter

CONFIGS = ("fixed","local","api")
def hardware():
    return dict(system=platform.system(),machine=platform.machine(),processor=platform.processor() or None,
                logical_cpus=os.cpu_count(),accelerator="not_measured")
def unavailable(config, reason, mode):
    return dict(config=config,status="unavailable",mode=mode,reason=reason,metrics=None,rows=[],
                privacy="non_private_if_enabled" if config=="api" else "local_only")

def compare(root, plan_path, mode, allow_api=False, rates=None):
    cases = load_cases(root)
    report = dict(schema="d03-m11-v1",mode=mode,labels_sha256=LABELS_SHA,manifest_sha256=MANIFEST_SHA,
                  question_ids=list(IDS),allow_web=False,hardware=hardware(),configs=[])
    report["manual_review_ids"] = ["Q01","Q02","Q08","Q15","Q16","Q19","Q21","Q25","Q26","Q30"]
    report["human_review_status"] = "pending"
    report["api_rates_usd_per_million"] = dict(input=rates[0],output=rates[1]) if rates else None
    report["baseline"] = "adapted_fixed_top6_grounded_once_not_D02_M13"
    if mode=="fixture":
        if allow_api or rates is not None: raise ValueError("Fixture mode cannot enable paid API chat.")
        plan = load_plan(plan_path)
        chunks = mock_chunks(cases)
        report.update(corpus_kind="synthetic_oracle_fixture",judge="fixture_exact_reference",
                      measurement_scope="actual fixture execution only; no model quality inference")
    elif mode=="live":
        report.update(corpus_kind="validated_original_pdfs",judge="local:"+CHAT_MODEL+":temperature0",measurement_scope="genuine live candidate runs; independent local judge")
        try:
            local_ready()
            chunks = live_chunks(root)
        except (OSError, ValueError, RuntimeError, httpx.HTTPError, KeyError, TypeError) as exc:
            report["configs"] = [unavailable(c,"local_models_or_pinned_corpus_unavailable:"+type(exc).__name__,mode) for c in CONFIGS]
            return report
    else:
        raise ValueError("Unknown comparison mode.")
    report["corpus_sha256"] = corpus_hash(chunks)
    for config in CONFIGS:
        if mode=="live" and config=="api" and not allow_api:
            report["configs"].append(unavailable(config,"explicit_api_consent_required",mode))
            continue
        rows = []
        if mode=="live":
            try:
                base = api_adapter(allow_api) if config=="api" else local_adapter()
                judge = ObservedAdapter(local_adapter())
            except (ValueError, RuntimeError) as exc:
                report["configs"].append(unavailable(config,"model_configuration_unavailable:"+type(exc).__name__,mode))
                continue
        for case in cases:
            if mode=="fixture":
                base = mock_adapter(case,plan[case.id][config],config)
                embeddings, judge = mock_embeddings(cases), None
            else:
                embeddings = get_embeddings()
            result = run_candidate(config,case.question,chunks,base,embeddings)
            verdict = judge_case(case,result,judge)
            rows.append(dict(id=case.id,kind=case.kind,question=case.question,reference=case.reference,**result,**verdict))
        metrics = summarize(rows,config,mode,rates)
        privacy = "non_private_api" if config=="api" and mode=="live" else "local_only"
        report["configs"].append(dict(config=config,status="measured",mode=mode,privacy=privacy,
            model=base.settings.model,embedding=embeddings.identity,metrics=metrics,rows=rows,
            judge_usage=judge.usage() if judge is not None else None,
            api_simulated=config=="api" and mode=="fixture"))
    return report
