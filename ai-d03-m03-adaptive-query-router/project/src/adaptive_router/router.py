from pydantic import ValidationError
from local_retrieval.records import Chunk, parse_chunks
from local_retrieval.retrieval import corpus_hash
from switchable_llm.adapter import Adapter
from switchable_llm.config import BackendError

from .prompt import build_prompt, direct_task
from .schema import RouteQuery, RouteState


def route_query(adapter: Adapter, question: str, chunks: tuple[Chunk, ...], *, allow_web: bool = False) -> RouteState:
    if not isinstance(question, str) or not question.strip() or len(question) > 4000:
        raise ValueError("Supply a nonempty question of at most 4000 characters.")
    if type(allow_web) is not bool:
        raise ValueError("Web permission must be a boolean.")
    chunks = parse_chunks([{"id": c.id, "file": c.file, "page": c.page, "text": c.text} for c in chunks])
    choice = RouteQuery(datasource="vectorstore")
    reason = "invalid_output"
    for attempt in (1, 2):
        try:
            reply = adapter.ask(build_prompt(question, chunks, repair=attempt == 2))
            choice = RouteQuery.model_validate_json(reply.text)
            reason = "model" if attempt == 1 else "retry"
            break
        except ValidationError:
            continue
        except BackendError as error:
            if error.code == "empty_output":
                continue
            reason = "backend_error"
            break
    task = direct_task(question) if choice.datasource == "direct" else None
    if choice.datasource == "direct" and task is None:
        choice = RouteQuery(datasource="vectorstore")
        reason = "direct_guard"
    action = "await_web_permission" if choice.datasource == "web" and not allow_web else choice.datasource
    return RouteState(
        choice, attempt, reason, allow_web, action, task,
        adapter.settings.backend, adapter.settings.model, adapter.mode, corpus_hash(chunks),
    )
