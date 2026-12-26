import asyncio
import pytest
from cited_report.contracts import Source, numbered_registry
from evidence_store.store import EvidenceStore
from web_search_tool.search import SearchHit
from citation_validator.cli import demo, upstream
from citation_validator.parsing import markers, sentence_units, claim_text
from citation_validator.validator import registry_from_store, validate

REGISTRY = {1: Source("Example", "https://fixture.example/one")}


def codes(report):
    return [issue.code for issue in report.issues]


def test_requested_draft():
    text, registry = demo()
    r = validate(text, registry)
    assert not r.valid and r.factual_sentences == 3
    assert codes(r) == ["uncited_assertion", "unknown_id"]
    assert r.citation_coverage == 2 / 3 and r.registered_coverage == 1 / 3
    assert r.reference_count == 2 and r.broken_citation_rate == .5
    assert r.claims[0].text == "Claim." and r.claims[0].source_ids == (1,)


@pytest.mark.parametrize("text", [
    "Claim [1]. Second [1].", "Claim. [1] Second. [1]",
    "Claim.[1] Second.[1]", "- Claim [1] [1].",
])
def test_valid_citation_positions(text):
    r = validate(text, REGISTRY)
    assert r.valid and r.citation_coverage == 1
    assert r.broken_citation_rate == 0


@pytest.mark.parametrize("token", ["[x]", "[0]", "[01]", "[1,2]", "[1", "]", "[]"])
def test_malformed_markers(token):
    r = validate("Claim " + token, REGISTRY)
    assert not r.valid and "malformed_marker" in codes(r)
    assert r.malformed_count == 1 and r.broken_citation_rate == 1
    assert r.citation_coverage == 0


def test_multiple_markers_and_unknown():
    r = validate("Claim [1] [99] [1].", REGISTRY)
    assert not r.valid and r.reference_count == 3
    assert r.broken_citation_rate == 1 / 3
    assert r.claims[0].source_ids == (1,)
    assert r.registered_coverage == 1


def test_escaped_brackets():
    r = validate(r"Array \[99\] is literal [1].", REGISTRY)
    assert r.valid and r.reference_count == 1
    assert r.claims[0].text == r"Array \[99\] is literal."


def test_missing_and_empty_denominators():
    r = validate("Uncited assertion.", REGISTRY)
    assert r.citation_coverage == 0 and r.broken_citation_rate is None
    r = validate("", REGISTRY)
    assert codes(r) == ["empty_claims"]
    assert r.citation_coverage is None and r.broken_citation_rate is None


def test_orphan_marker():
    r = validate("[1]", REGISTRY)
    assert "orphan_marker" in codes(r)
    assert r.factual_sentences == 0 and not r.valid


def test_source_registry_validation_and_remapping():
    store = EvidenceStore()
    hits = [SearchHit("Z", "https://fixture.example/z", "Z fixture evidence with adequate length."),
            SearchHit("A", "https://fixture.example/a", "A fixture evidence with adequate length.")]
    assert store.ingest(hits)["accepted"] == 2
    assert store.snapshot()["sources"][1]["url"].endswith("/z")
    mapped = registry_from_store(store)
    assert mapped[1].url.endswith("/a") and mapped[2].url.endswith("/z")
    assert validate("Claim [1].", mapped).valid
    with pytest.raises(ValueError, match="invalid_source_id"):
        validate("Claim [1].", {True: REGISTRY[1]})


@pytest.mark.parametrize("case,valid,count", [
    ("writer", True, 6), ("tampered", False, 6), ("empty", True, 0),
])
def test_actual_upstream_writer(case, valid, count):
    markdown, registry = asyncio.run(upstream(case))
    r = validate(markdown, registry, mode="writer")
    assert r.valid is valid and r.factual_sentences == count
    if case == "writer":
        assert r.registered_coverage == 1 and r.broken_citation_rate == 0
    elif case == "tampered":
        assert "unknown_id" in codes(r) and "source_list_mismatch" in codes(r)
    else:
        assert r.citation_coverage is None and r.reference_count == 0


def test_source_list_not_counted_as_evidence():
    markdown = ("# Research brief\n## Findings\nClaim.\n## What we don't know\n"
                "Unverified information.\n## Sources\n- [1] Example — `https://fixture.example/one`")
    r = validate(markdown, REGISTRY, mode="writer")
    assert r.reference_count == 0 and r.registered_coverage == 0
    assert codes(r) == ["uncited_assertion", "source_list_mismatch"]


def test_source_metadata_and_duplicate():
    markdown = ("## Findings\nClaim. [1]\n## What we don't know\n## Sources\n"
                "- [1] Wrong — `https://fixture.example/one`\n"
                "- [1] Example — `https://fixture.example/one`")
    r = validate(markdown, REGISTRY, mode="writer")
    assert codes(r) == ["source_metadata_mismatch", "duplicate_source_entry"]
    assert not r.valid


def test_writer_empty_attempt_and_no_sources():
    report = "## Findings\n## What we don't know\n## Sources\nNo sources cited."
    assert codes(validate(report, {}, mode="writer")) == ["empty_claims"]
    bad = "**Evidence status:** insufficient\n" + report
    assert "invalid_insufficient_findings" in codes(validate(bad, {}, mode="writer"))
    with pytest.raises(ValueError, match="writer_section_missing_or_repeated"):
        validate("## Findings\n## Findings", {}, mode="writer")


def test_parse_boundaries():
    assert sentence_units("Claim. [1] Next [2].") == ["Claim. [1]", "Next [2]."]
    assert sentence_units("Value 3.14 [1].") == ["Value 3.14 [1]."]
    tokens = markers("[1] [2]")
    assert [item.source_id for item in tokens] == [1, 2]
    assert claim_text("Claim [1].", markers("Claim [1].")) == "Claim."
