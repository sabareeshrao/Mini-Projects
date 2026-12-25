import json
from types import SimpleNamespace
from unittest.mock import Mock

import pytest

from grounded_claims.extract import build_request, extract
from grounded_claims.fixture import QUESTION, HITS, FixtureClient, fixture_store


def test_valid_and_repeat():
    store = fixture_store("valid")
    result = extract(FixtureClient("valid"), QUESTION, store)
    assert result["status"] == "findings"
    assert len(result["findings"]) == 2
    assert [f["source_id"] for f in result["findings"]] == [1, 2]
    assert result["claim_to_source"] == store.snapshot()["claim_to_source"]
    assert extract(FixtureClient("valid"), QUESTION, store) == result


@pytest.mark.parametrize("case", ["empty", "one"])
def test_explicit_insufficiency(case):
    store = fixture_store(case)
    result = extract(FixtureClient(case), QUESTION, store)
    assert result == {"status": "insufficient", "findings": [],
                      "reason": "fewer_than_two_distinct_sentences", "claim_to_source": {}}


@pytest.mark.parametrize("case, error", [
    ("forged-url", "forged_reference_or_question"),
    ("forged-snippet", "forged_reference_or_question"),
    ("wrong-question", "forged_reference_or_question"),
    ("unsupported-claim", "unsupported_claim"),
    ("empty-findings", "invalid_finding_count"),
    ("false-insufficient", "unsupported_insufficiency"),
])
def test_invalid_outputs_are_atomic(case, error):
    store = fixture_store(case)
    with pytest.raises(ValueError, match=error):
        extract(FixtureClient(case), QUESTION, store)
    assert store.snapshot()["claim_to_source"] == {}


def reply_client(raw):
    client = Mock()
    client.responses.create.return_value = SimpleNamespace(output_text=raw)
    return client


@pytest.mark.parametrize("raw", ["not JSON", "{}", "[]", None, "x " * 1025])
def test_bad_response(raw):
    with pytest.raises(ValueError, match="invalid_schema|invalid_response"):
        extract(reply_client(raw), QUESTION, fixture_store("valid"))


def test_untrusted_data_role_and_actual_provider_boundary():
    store = fixture_store("valid")
    payload = build_request(QUESTION, store.snapshot()["evidence"])
    assert [m["role"] for m in payload["input"]] == ["developer", "user"]
    assert "untrusted data" in payload["input"][0]["content"]
    assert json.loads(payload["input"][1]["content"])["evidence"] == store.snapshot()["evidence"]
    client = reply_client(FixtureClient("valid").create(**payload).output_text)
    extract(client, QUESTION, store)
    client.responses.create.assert_called_once_with(**payload)


@pytest.mark.parametrize("change, error", [
    ("duplicate", "duplicate_claim"), ("one", "invalid_finding_count"),
    ("five", "invalid_schema"), ("extra", "invalid_schema"),
    ("changed-whitespace", "forged_reference_or_question"), ("partial", "unsupported_claim"),
])
def test_invalid_structured_variations(change, error):
    store = fixture_store("valid")
    raw = json.loads(FixtureClient("valid").create(**build_request(
        QUESTION, store.snapshot()["evidence"])).output_text)
    if change == "duplicate":
        raw["findings"][1] = raw["findings"][0]
    elif change == "one":
        raw["findings"].pop()
    elif change == "five":
        raw["findings"] = (raw["findings"] * 3)[:5]
    elif change == "extra":
        raw["findings"][0]["source_id"] = 99
    elif change == "changed-whitespace":
        raw["findings"][1]["supporting_snippet"] += " "
    elif change == "partial":
        raw["findings"][1]["claim"] = "retrieves passages"
    with pytest.raises(ValueError, match=error):
        extract(reply_client(json.dumps(raw)), QUESTION, store)
    assert store.snapshot()["claim_to_source"] == {}


def test_empty_question_never_calls_provider():
    client = Mock()
    with pytest.raises(ValueError, match="invalid_question"):
        extract(client, " ", fixture_store("valid"))
    client.responses.create.assert_not_called()


def test_four_complete_sentences_share_source_ids():
    from evidence_store.store import EvidenceStore
    from web_search_tool.search import SearchHit

    snippet = "RAG retrieves relevant documents. It retrieves text passages. It retrieves chunks. It retrieves context."
    hit = SearchHit("Passage", "https://docs.example/rag", snippet)
    store = EvidenceStore()
    store.ingest([hit])
    findings = [{"sub_question": QUESTION, "claim": claim + ".", "url": hit.url,
                 "supporting_snippet": snippet} for claim in snippet[:-1].split(". ")]
    raw = json.dumps({"status": "findings", "findings": findings, "reason": None})
    result = extract(reply_client(raw), QUESTION, store)
    assert len(result["findings"]) == 4
    assert set(result["claim_to_source"].values()) == {1}


def test_conflicting_existing_mapping_does_not_partially_commit():
    expected = extract(FixtureClient("valid"), QUESTION, fixture_store("valid"))
    store = fixture_store("valid")
    conflict = expected["findings"][1]["claim_id"]
    store.link_claim(conflict, "E1")
    before = store.snapshot()
    with pytest.raises(ValueError, match="conflicting_claim_mapping"):
        extract(FixtureClient("valid"), QUESTION, store)
    assert store.snapshot() == before


def test_input_budget_rejects_before_provider():
    client = Mock()
    with pytest.raises(ValueError, match="input_budget"):
        extract(client, "question " * 4097, fixture_store("valid"))
    client.responses.create.assert_not_called()
