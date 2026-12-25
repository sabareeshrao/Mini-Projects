from collections.abc import Callable
from corrective_retrieval.schema import CorrectionState
from grounded_draft.pipeline import generate_and_grade
from grounded_draft.schema import DraftResult
from local_retrieval.records import Chunk
from switchable_llm.adapter import Adapter
from web_fallback.gate import ProviderFactory
from web_fallback.pipeline import resolve_evidence
from .grader import grade_usefulness
from .schema import UsefulnessResult

def run_pipeline(question: str, chunks: tuple[Chunk, ...], router: Adapter,
                 judge: Adapter, correct: Callable[[str], CorrectionState],
                 open_search: ProviderFactory, *, allow_web: bool = False
                 ) -> tuple[DraftResult, UsefulnessResult, int]:
    credit, previous_attempts = 1, 0
    def capture(q):
        nonlocal credit, previous_attempts
        state = correct(q)
        credit, previous_attempts = state.correction_credit, state.rewrite_attempts
        return state
    source = resolve_evidence(question, chunks, router, capture, open_search, allow_web=allow_web)
    draft = generate_and_grade(judge, question, source)
    decision = grade_usefulness(judge, draft, rewrite_credit=credit)
    return draft, decision, previous_attempts
