from collections import defaultdict
import hashlib
import json
from document_grader.grader import grade_documents
from local_retrieval.retrieval import Hit, SearchReply
from switchable_llm.adapter import Adapter
from .schema import Pair
from .metrics import metrics

def evaluate(rows: list[Pair], adapter: Adapter) -> dict:
    grouped = defaultdict(list)
    payload = [(r.id, r.question, r.chunk) for r in rows]
    fingerprint = hashlib.sha256(json.dumps(payload, ensure_ascii=False).encode()).hexdigest()
    for row in rows:
        grouped[row.question].append(row)
    decisions, calls, issues = {}, 0, 0

    for question, batch in grouped.items():
        hits = tuple(Hit(r.id, "evaluation-fixtures", 1, r.chunk, 0.0) for r in batch)
        search = SearchReply(adapter.settings.backend, "benchmark:fixed-chunks", 1, fingerprint, hits)
        result = grade_documents(adapter, question, search)
        decisions.update({g.id: g for g in result.grades})
        calls += result.model_calls
        issues += len(result.issues)

    expected = {r.id: r.relevant for r in rows}
    predicted = {k: g.relevant for k, g in decisions.items()}
    scores = metrics(expected, predicted)
    details = []
    for r in rows:
        g = decisions[r.id]
        outcome = ("tp" if g.relevant else "fn") if r.relevant else ("fp" if g.relevant else "tn")
        details.append(dict(id=r.id, expected=r.relevant, predicted=g.relevant, status=g.status, outcome=outcome))

    errors = [dict(**d, question=r.question, chunk=r.chunk, reason=r.reason)
              for r, d in zip(rows, details) if d["outcome"] in ("fp", "fn")]
    accepted = sum(d["status"] == "accepted" for d in details)
    privacy = "non_private_api" if adapter.settings.backend == "api" else "local_only"
    return dict(mode=adapter.mode, backend=adapter.settings.backend, model=adapter.settings.model,
                privacy=privacy, label_origin="assistant_authored_provisional_human_review_pending",
                pair_count=len(rows), batches=len(grouped), model_calls=calls, input_sha256=fingerprint,
                valid_predictions=accepted, invalid_predictions=len(rows)-accepted,
                decision_coverage=accepted/len(rows) if rows else None,
                validation_issues=issues, complete=accepted==len(rows), metrics=scores,
                rows=details, errors=errors)
