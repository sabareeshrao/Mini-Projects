import json
from pathlib import Path

import httpx
import pytest
from langchain_core.messages import AIMessage
from switchable_llm import adapter as upstream
from switchable_llm.adapter import Adapter
from switchable_llm.config import Settings
from local_retrieval.retrieval import build_index
from local_retrieval.embeddings import get_embeddings
from local_retrieval.records import load_chunks
from corrective_retrieval.fixture import CorrectionFixtureClient, load_cases
from corrective_retrieval.pipeline import corrective_retrieve

ROOT = Path(__file__).resolve().parents[3]
FIXTURES = Path(__file__).resolve().parents[1] / "fixtures"
CORPUS = ROOT / "ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json"
CASES, SETTINGS = list(load_cases(FIXTURES / "cases.jsonl").values()), Settings("local", "llama3.1:8b")


@pytest.fixture
def bound_index():
    embedder = get_embeddings(fixture=True)
    return build_index(load_chunks(CORPUS), embedder), embedder
class RecordingClient(CorrectionFixtureClient):
    def __init__(self, override=None):
        super().__init__(load_cases(FIXTURES / "cases.jsonl"))
        self.prompts, self.override = [], override

    def invoke(self, messages):
        prompt = messages[-1][1]
        self.prompts.append(prompt)
        if "\nREWRITE_JSON\n" in prompt and self.override is not None:
            if isinstance(self.override, Exception):
                raise self.override
            return AIMessage(content=self.override)
        return super().invoke(messages)


def run_case(client, case, bound_index):
    return corrective_retrieve(Adapter(SETTINGS, client, "fixture"), case["question"], *bound_index)
@pytest.mark.parametrize("case,expected", [
    (CASES[0], ("sufficient", "initial_sufficient", 2, 1, 0, 1, 1, 1)),
    (CASES[1], ("sufficient", "corrected_sufficient", 2, 2, 1, 2, 2, 0)),
    (CASES[2], ("weak_evidence", "still_weak", 0, 2, 1, 2, 1, 0)),
    (CASES[3], ("weak_evidence", "rewrite_invalid_output", 1, 1, 1, 1, 1, 0)),
], ids=["initial", "improved", "still-weak", "invalid-rewrite"])
def test_labeled_cases(case, expected, bound_index):
    client = RecordingClient()
    state = run_case(client, case, bound_index)
    assert (state.status, state.reason, state.relevant_count, state.retrieval_attempts, state.rewrite_attempts,
            state.grade_calls, state.selected_round, state.correction_credit) == expected
    assert len(client.prompts) == state.rewrite_attempts + state.grade_calls
    assert state.original_question == case["question"]
    assert state.rounds[0].retrieval_query == state.original_question
    assert state.trace[-1].action == "stop"
    grade_prompts = [json.loads(p.split("\nINPUT_JSON\n", 1)[1]) for p in client.prompts if "\nINPUT_JSON\n" in p]
    for record, data in zip(state.rounds, grade_prompts, strict=True):
        assert data["question"] == case["question"]
        assert data["documents"] == [{"id": h.id, "text": h.text} for h in record.search.hits]
        assert record.grading.relevant_hits == tuple(h for h in record.search.hits if h.id in case["relevant_ids"])
    assert state.relevant_hits == state.rounds[state.selected_round - 1].grading.relevant_hits
    assert state.rewritten_query == case["rewrite"]
def test_actual_rank_improvement(bound_index):
    state = run_case(RecordingClient(), CASES[1], bound_index)
    first, second = state.rounds
    assert [h.id for h in first.search.hits] == ["E1", "E5", "E7", "E3", "E6", "E8"]
    assert [h.id for h in second.search.hits] == ["E8", "E2", "E1", "E5", "E3", "E4"]
    assert [r.grading.relevant_count for r in state.rounds] == [1, 2]
    assert [h.id for h in state.relevant_hits] == ["E8", "E2"]
@pytest.mark.parametrize("bad,reason", [
    ("not JSON", "rewrite_invalid_output"), ('{"query":1}', "rewrite_invalid_output"),
    ('{"query":"index","extra":true}', "rewrite_invalid_output"),
    ('{"query":"index","query":"cache"}', "rewrite_invalid_output"),
    ('{"query":"  "}', "rewrite_invalid_output"), ('{"query":"index\\nquery"}', "rewrite_invalid_output"),
    (json.dumps({"query": CASES[1]["question"].upper()}), "rewrite_unchanged"),
    (RuntimeError("offline"), "rewrite_backend_error"),])
def test_bad_rewrite(bad, reason, bound_index):
    client = RecordingClient(bad)
    state = run_case(client, CASES[1], bound_index)
    assert (state.status, state.reason) == ("weak_evidence", reason)
    assert (state.retrieval_attempts, state.rewrite_attempts, state.grade_calls, state.correction_credit) == (1, 1, 1, 0)
    assert len(client.prompts) == 2 and state.rewritten_query is None
    assert [h.id for h in state.relevant_hits] == ["E8"]
def test_failed_second_retrieval(bound_index):
    state = run_case(RecordingClient('{"query":"Unseen terminology?"}'), CASES[1], bound_index)
    assert state.reason == "correction_retrieval_failed"
    assert (state.retrieval_attempts, state.rewrite_attempts, state.grade_calls) == (2, 1, 1)
    assert state.selected_round == 1 and state.relevant_count == 1
    assert [h.id for h in state.relevant_hits] == ["E8"]
def test_worse_rewrite(bound_index):
    bad = json.dumps({"query": "What does the model embedding represent in a vector on a page in backup?"})
    state = run_case(RecordingClient(bad), CASES[1], bound_index)
    assert state.reason == "still_weak" and len(state.rounds) == 2
    assert state.rounds[1].grading.relevant_count <= 1
    assert state.selected_round == 1 and [h.id for h in state.relevant_hits] == ["E8"]
def test_initial_failures(bound_index):
    client = RecordingClient()
    state = run_case(client, {"question": "What is a cache?"}, bound_index)
    assert state.reason == "initial_grade_failed" and state.rewrite_attempts == 0
    state = run_case(client, {"question": "How does it work?"}, bound_index)
    assert state.reason == "initial_retrieval_failed" and state.grade_calls == state.rewrite_attempts == 0
    with pytest.raises(ValueError):
        run_case(client, {"question": " "}, bound_index)
def test_actual_ollama_wire(monkeypatch, bound_index):
    monkeypatch.setenv("MODEL_BACKEND", "local")
    original = upstream.ChatOllama
    client = RecordingClient()
    def handler(request):
        assert str(request.url) == "http://127.0.0.1:11434/api/chat"
        data = json.loads(request.content)
        assert data["model"] == "llama3.1:8b" and data["options"]["temperature"] == 0
        body = client.invoke([("human", data["messages"][-1]["content"])]).content
        return httpx.Response(200, json={"model": "llama3.1:8b", "message": {"role": "assistant", "content": body},
                                        "done": True, "prompt_eval_count": 4, "eval_count": 2})
    def factory(**kwargs):
        kwargs["client_kwargs"]["transport"] = httpx.MockTransport(handler)
        return original(**kwargs)
    monkeypatch.setattr(upstream, "ChatOllama", factory)
    state = corrective_retrieve(upstream.get_llm(), CASES[1]["question"], *bound_index)
    assert state.status == "sufficient" and state.relevant_count == 2
    assert len(client.prompts) == 3
    assert ["\nREWRITE_JSON\n" in p for p in client.prompts] == [False, True, False]
    for p in (client.prompts[0], client.prompts[2]):
        assert json.loads(p.split("\nINPUT_JSON\n", 1)[1])["question"] == CASES[1]["question"]
@pytest.mark.parametrize("content", ["", "{}", json.dumps(CASES[0]) + "\n" + json.dumps(CASES[0]),
    json.dumps({**CASES[0], "relevant_ids": ["E2", "E2"]})])
def test_invalid_cases(tmp_path, content):
    path = tmp_path / "cases.jsonl"
    path.write_text(content)
    with pytest.raises(ValueError):
        load_cases(path)
