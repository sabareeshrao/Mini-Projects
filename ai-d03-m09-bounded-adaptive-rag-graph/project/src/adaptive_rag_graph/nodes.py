from dataclasses import replace
from adaptive_router.router import route_query
from answer_usefulness.grader import grade_usefulness
from corrective_retrieval.pipeline import MIN_RELEVANT
from corrective_retrieval.rewrite import rewrite_once
from document_grader.grader import grade_documents
from grounded_draft.pipeline import generate_and_grade
from local_retrieval.embeddings import CheckedEmbeddings
from local_retrieval.records import Chunk, RetrievalError
from local_retrieval.retrieval import build_index, retrieve
from web_fallback.gate import ProviderFactory, guarded_search
from web_fallback.schema import Evidence, FallbackState
from .budget import BudgetedAdapter
from .state import RagState, TraceEvent
from .state import MAX_RETRIES, MAX_REWRITES, MAX_REGENS, MAX_RETRIEVALS, MAX_WEB_GATES

def can_rewrite(s: RagState) -> bool:
    return s["rewrites"] < MAX_REWRITES and s["rewrites"] + s["regenerations"] < MAX_RETRIES

def can_regenerate(s: RagState) -> bool:
    return s["regenerations"] < MAX_REGENS and s["rewrites"] + s["regenerations"] < MAX_RETRIES


class Nodes:
    def __init__(self, adapter: BudgetedAdapter, chunks: tuple[Chunk, ...],
                 embeddings: CheckedEmbeddings, open_search: ProviderFactory, allow_web: bool):
        self.adapter, self.chunks = adapter, chunks
        self.embeddings, self.open_search, self.allow_web = embeddings, open_search, allow_web
        self.index = None

    def event(self, node, outcome, next_node, *, relevant=None, **updates):
        return dict(next_node=next_node, trace=[TraceEvent(node, outcome, self.adapter.calls, relevant)], **updates)

    def refuse(self, node, reason, **updates):
        return self.event(node, reason, "finish", status="refused", reason=reason, answer=None, **updates)

    def route(self, s: RagState):
        res = route_query(self.adapter, s["question"], self.chunks, allow_web=self.allow_web)
        route = res.route.datasource
        source = FallbackState(route, res.reason, self.allow_web, "refused", "no_permitted_evidence")
        if route == "direct":
            source = replace(source, status="direct", reason="direct_task", direct_task=res.direct_task)
        target = {"direct":"draft", "vectorstore":"retrieve", "web":"web"}[route]
        return self.event("route", res.reason, target, route=route, source=source)

    def retrieve(self, s: RagState):
        if s["retrievals"] >= MAX_RETRIEVALS:
            return self.refuse("retrieve", "retrieval_limit")
        count = s["retrievals"] + 1
        try:
            if self.index is None:
                self.index = build_index(self.chunks, self.embeddings)
            search = retrieve(self.index, s["query"], self.embeddings, self.adapter.settings)
        except RetrievalError:
            return self.refuse("retrieve", "retrieval_failed", retrievals=count)
        source = FallbackState("vectorstore", s["source"].routing_reason, self.allow_web, "refused", "no_permitted_evidence")
        return self.event("retrieve", "ok", "grade", retrievals=count, search=search,
                          grading=None, draft=None, source=source)

    def grade(self, s: RagState):
        try:
            grading = grade_documents(self.adapter, s["question"], s["search"])
        except (ValueError, RetrievalError):
            return self.refuse("grade", "invalid_grade_input")
        if grading.status in {"batch_invalid", "backend_error"}:
            return self.refuse("grade", "invalid_batch_grade", grading=grading)
        evidence = tuple(Evidence(h.id, "local", h.text, file=h.file, page=h.page, score=h.score)
                         for h in grading.relevant_hits)
        enough = grading.relevant_count >= MIN_RELEVANT
        source = replace(s["source"], local_status="sufficient" if enough else "weak_evidence",
                         local_evidence=evidence, status="local_evidence" if enough else "refused",
                         reason="local_sufficient" if enough else "weak_evidence")
        target = "draft" if enough else "rewrite" if can_rewrite(s) else "web"
        return self.event("grade", source.reason, target, relevant=grading.relevant_count, grading=grading, source=source)

    def rewrite(self, s: RagState):
        if not can_rewrite(s):
            return self.refuse("rewrite", "rewrite_credit_exhausted")
        proposal = rewrite_once(self.adapter, s["question"], s["grading"].relevant_hits)
        count = s["rewrites"] + 1
        if proposal.query is None:
            return self.event("rewrite", "rewrite_" + proposal.status, "web", rewrites=count)
        return self.event("rewrite", "rewrite_ok", "retrieve", query=proposal.query, rewrites=count)

    def web(self, s: RagState):
        if s["web_gates"] >= MAX_WEB_GATES:
            return self.refuse("web", "web_gate_exhausted")
        source = guarded_search(s["question"], s["source"], self.open_search)
        updates = dict(source=source, web_gates=s["web_gates"]+1, web_calls=source.web_calls)
        if source.status != "web_evidence":
            return self.refuse("web", source.reason, **updates)
        return self.event("web", "permitted_web_candidates", "draft", **updates)

    def draft(self, s: RagState):
        draft = generate_and_grade(self.adapter, s["question"], s["source"])
        if draft.status in {"grounded", "direct_valid"}:
            return self.event("draft", draft.status, "usefulness", draft=draft)
        if draft.status == "invalid" and can_regenerate(s):
            return self.event("draft", draft.reason, "regenerate", draft=draft)
        reason = "correction_budget_exhausted" if draft.status == "invalid" else draft.reason
        return self.refuse("draft", reason, draft=draft)

    def regenerate(self, s: RagState):
        if not can_regenerate(s):
            return self.refuse("regenerate", "correction_budget_exhausted")
        return self.event("regenerate", "regeneration_reserved", "draft",
                          regenerations=s["regenerations"]+1, draft=None)

    def usefulness(self, s: RagState):
        decision = grade_usefulness(self.adapter, s["draft"], rewrite_credit=int(can_rewrite(s)))
        count = s["rewrites"] + decision.rewrite_attempts
        if decision.status == "useful":
            return self.event("usefulness", "useful_by_judge", "finish", status="accepted",
                              reason="useful_by_judge", answer=decision.answer, rewrites=count)
        if decision.status == "rewrite_ready":
            return self.event("usefulness", "unhelpful_rewrite_ready", "retrieve", query=decision.rewritten_query, rewrites=count)
        return self.refuse("usefulness", decision.reason, rewrites=count)

    def finish(self, s: RagState):
        return self.event("finish", s["status"], "end")
