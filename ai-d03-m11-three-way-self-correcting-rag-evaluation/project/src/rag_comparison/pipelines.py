from time import perf_counter
from adaptive_rag_graph.graph import run_graph
from grounded_draft.pipeline import generate_and_grade
from local_retrieval.records import RetrievalError
from local_retrieval.retrieval import build_index, retrieve
from web_fallback.schema import Evidence, FallbackState
from .observations import ObservedAdapter
def no_web():
    raise AssertionError("Web provider must not open in this benchmark.")

def fixed_pipeline(question, chunks, adapter, embeddings):
    try:
        index = build_index(chunks, embeddings)
        search = retrieve(index, question, embeddings, adapter.settings)
        evidence = tuple(Evidence(h.id,"local",h.text,file=h.file,page=h.page,score=h.score) for h in search.hits)
        source = FallbackState("vectorstore","fixed",False,"local_evidence","fixed",local_evidence=evidence)
        draft = generate_and_grade(adapter, question, source)
        answer = draft.answer if draft.status=="grounded" else None
        reason = draft.reason
    except RetrievalError:
        answer,reason = None,"retrieval_failed"
    return dict(status="accepted" if answer else "refused",answer=answer,reason=reason,
                model_calls=adapter.calls,corrections=0,web_calls=0,trace=[])

def run_candidate(config, question, chunks, base, embeddings):
    adapter = ObservedAdapter(base)
    start = perf_counter()
    if config=="fixed":
        result = fixed_pipeline(question,chunks,adapter,embeddings)
    else:
        result = run_graph(question,chunks,adapter,embeddings,no_web,allow_web=False)
    if result["model_calls"]!=adapter.calls or result["web_calls"]!=0:
        raise RuntimeError("Candidate accounting or web policy mismatch.")
    result.update(latency_ms=(perf_counter()-start)*1000,usage=adapter.usage(),
                  draft_contexts=adapter.draft_contexts,provider_failures=adapter.failures)
    errors = {"retrieval_failed","invalid_batch_grade","invalid_grade_input","invalid_draft",
              "invalid_grounding_verdict","invalid_usefulness_verdict","model_call_limit","recursion_limit"}
    if result["status"]=="refused" and (adapter.failures or result["reason"] in errors):
        result["status"] = "failed"
    return result
