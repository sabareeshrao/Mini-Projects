import asyncio
import re
from types import SimpleNamespace

import pytest
from grounded_claims.extract import Finding
from research_loop.fixture import GAP, QUESTION

from cited_report import cli
from cited_report.contracts import Source, numbered_registry
from cited_report.fixture import FixtureWriter, research_fixture
from cited_report.writer import report_from_state, write_report


def finding(topic="Topic?", text="Evidence sentence.", url="https://one.example/a"):
    return Finding(sub_question=topic, claim=text, url=url, supporting_snippet=text)


def run_once(model, findings=None, registry=None, **kwargs):
    defaults = dict(gaps=[], research_done=True)
    defaults.update(kwargs)
    return write_report(model, "Question?", [finding()] if findings is None else findings,
                        {1: Source("Title", "https://one.example/a")} if registry is None else registry,
                        **defaults)


@pytest.mark.parametrize("case,status,count,topics", [
    ("early", "complete", 6, 3), ("recover", "complete", 6, 3),
    ("persistent", "partial", 4, 2), ("empty", "insufficient", 0, 0),
])
def test_actual_research_to_report(case, status, count, topics):
    state = asyncio.run(research_fixture(case))
    model = FixtureWriter()
    result = report_from_state(model, state)
    assert result["status"] == status
    markdown = result["markdown"]
    body, tail = markdown.split("## What we don't know\n")
    unknowns, sources = tail.split("## Sources\n")
    claims = re.findall(r"^- (.+) (\[\d+\](?: \[\d+\])*)$", body, re.M)
    registry = numbered_registry(state["sources"])
    expected = {(f.claim, f.url) for f in state["findings"]}
    actual = {(claim, registry[int(i)].url) for claim, ids in claims
              for i in re.findall(r"\d+", ids)}
    assert actual == expected and len(claims) == count
    assert body.count("### ") == topics
    assert set(result["source_ids"]) == {int(i) for _, ids in claims for i in re.findall(r"\d+", ids)}
    for i in result["source_ids"]:
        assert f"- [{i}] {registry[i].title} — `{registry[i].url}`" in sources
    assert model.calls == (1 if expected else 0)
    if case == "persistent":
        assert GAP in unknowns and "further investigation" in unknowns
    if case == "empty":
        assert QUESTION in unknowns and "No sources cited." in sources
    if case in ("early", "recover"):
        assert "not proof of completeness" in unknowns


def test_registry_stable_despite_merge_order():
    pairs = [("https://z.example", "Z"), ("https://a.example", "A")]
    left = numbered_registry(dict(pairs))
    right = numbered_registry(dict(reversed(pairs)))
    assert left == right == {1: Source("A", pairs[1][0]), 2: Source("Z", pairs[0][0])}


def test_duplicate_sentence_merges_precise_source_ids_and_omits_unused_registry():
    registry = {9: Source("Second", "https://two.example/b"),
                3: Source("First", "https://one.example/a"),
                8: Source("Unused", "https://unused.example")}
    result = run_once(FixtureWriter(), [finding(), finding(), finding(url="https://two.example/b")], registry)
    assert result["source_ids"] == [3, 9]
    assert result["markdown"].count("Evidence sentence. [3] [9]") == 1
    assert "[8]" not in result["markdown"] and "Unused" not in result["markdown"]


def test_model_can_choose_order_without_inventing_content():
    class Reverse(FixtureWriter):
        def invoke(self, messages):
            raw = super().invoke(messages)
            raw["sections"].reverse()
            for section in raw["sections"]:
                section["sentences"].reverse()
            return raw

    findings = [finding("A topic?", "First point."), finding("A topic?", "Second point."),
                finding("Z topic?", "Third point.")]
    report = run_once(Reverse(), findings)["markdown"]
    assert report.index("Z topic?") < report.index("A topic?")
    assert report.index("Second point.") < report.index("First point.")


@pytest.mark.parametrize("case,reason", [
    ("unknown-id", "unsupported_sentence_or_citation"),
    ("wrong-registered-id", "unsupported_sentence_or_citation"),
    ("fabricated-sentence", "unsupported_sentence_or_citation"),
    ("fabricated-topic", "unsupported_sentence_or_citation"),
    ("omit", "missing_evidence"), ("duplicate-id", "duplicate_sentence_or_id"),
    ("duplicate-claim", "duplicate_sentence_or_id"), ("duplicate-topic", "duplicate_topic"),
    ("string-id", "invalid_draft"), ("bool-id", "invalid_draft"),
    ("invented-field", "invalid_draft"), ("provider-error", "invalid_draft"),
])
def test_model_cannot_invent_or_omit(case, reason):
    class Mutant(FixtureWriter):
        def invoke(self, messages):
            raw = super().invoke(messages)
            sections = raw["sections"]
            item = sections[0]["sentences"][0]
            if case == "unknown-id":
                item["source_ids"] = [999]
            elif case == "wrong-registered-id":
                item["source_ids"] = [3 - item["source_ids"][0]]
            elif case == "fabricated-sentence":
                item["text"] = "Invented claim."
            elif case == "fabricated-topic":
                sections[0]["topic"] = "Invented topic?"
            elif case == "omit":
                sections.pop()
            elif case == "duplicate-id":
                item["source_ids"] = [1, 1]
            elif case == "duplicate-claim":
                sections[0]["sentences"].append(item)
            elif case == "duplicate-topic":
                sections.append(sections[0])
            elif case == "string-id":
                item["source_ids"] = ["1"]
            elif case == "bool-id":
                item["source_ids"] = [True]
            elif case == "invented-field":
                raw["sources"] = {"99": "invented"}
            else:
                raise RuntimeError("private provider error")
            return raw

    registry = {1: Source("A", "https://one.example/a"), 2: Source("B", "https://two.example/b")}
    findings = [finding(), finding("Other topic?", "Other sentence.", registry[2].url)]
    with pytest.raises(ValueError, match=reason):
        run_once(Mutant(), findings, registry)


@pytest.mark.parametrize("registry,reason", [
    ({True: Source("A", "https://one.example/a")}, "invalid_source_id"),
    ({0: Source("A", "https://one.example/a")}, "invalid_source_id"),
    ({1: Source("A", "https://one.example/a"), 2: Source("B", "https://one.example/a")}, "duplicate_source_url"),
    ({1: Source("A", "javascript:alert(1)")}, "invalid_url"),
    ({1: Source("A", "https://one.example/`")}, "invalid_source_url"),
    ({1: Source("A", "https://other.example")}, "unregistered_finding"),
])
def test_invalid_registry_rejected_before_model(registry, reason):
    model = FixtureWriter()
    with pytest.raises(ValueError, match=reason):
        run_once(model, registry=registry)
    assert model.calls == 0


def test_unsupported_input_finding_is_rejected():
    claim = finding().model_copy(update={"supporting_snippet": "Different sentence."})
    model = FixtureWriter()
    with pytest.raises(ValueError, match="unsupported_finding"):
        run_once(model, [claim])
    assert model.calls == 0


def test_literal_markdown_escapes_evidence_and_metadata():
    title = "Title [99] <script>"
    claim = "Evidence [99] <script> **bold**."
    report = run_once(FixtureWriter(), [finding("# Topic?", claim)],
                      {1: Source(title, "https://one.example/a")})["markdown"]
    assert r"Evidence \[99\] \<script\> \*\*bold\*\*. [1]" in report
    assert r"### \# Topic?" in report
    assert r"Title \[99\] \<script\>" in report


def test_inconsistent_gap_rejected_before_model():
    model = FixtureWriter()
    with pytest.raises(ValueError, match="inconsistent_gaps"):
        run_once(model, gaps=["Unknown?"])
    assert model.calls == 0


def test_early_insufficiency_without_model_even_if_done_claimed():
    model = FixtureWriter()
    result = run_once(model, findings=[])
    assert model.calls == 0 and result["status"] == "insufficient"
    assert result["source_ids"] == [] and "No sources cited." in result["markdown"]


def test_live_selection_requires_explicit_model_and_key(monkeypatch):
    monkeypatch.delenv("OPENAI_API_KEY", raising=False)
    with pytest.raises(ValueError, match="live_requires"):
        cli.select_writer(SimpleNamespace(live=True, strong_model="selected", case="early"))
    with pytest.raises(ValueError, match="use_live"):
        cli.select_writer(SimpleNamespace(live=False, strong_model="selected", case="early"))


def test_live_sdk_configuration_uses_explicit_stronger_model_without_call(monkeypatch):
    observed = {}
    monkeypatch.setenv("OPENAI_API_KEY", "not-a-real-key")
    def fake(**kwargs):
        observed.update(kwargs)
        return "configured"
    monkeypatch.setattr(cli, "ChatOpenAI", fake)
    assert cli.select_writer(SimpleNamespace(live=True, strong_model="chosen-writer", case="recover")) == "configured"
    assert observed == {"model": "chosen-writer", "max_retries": 0, "timeout": 30, "max_tokens": 8000}


def test_input_budget_stops_before_model_call(monkeypatch):
    import cited_report.writer as writer
    monkeypatch.setattr(writer, "MAX_INPUT_UNITS", 1)
    model = FixtureWriter()
    with pytest.raises(ValueError, match="writer_input_budget"):
        run_once(model)
    assert model.calls == 0


def test_output_budget_rejects_draft(monkeypatch):
    import cited_report.writer as writer
    monkeypatch.setattr(writer, "MAX_OUTPUT_UNITS", 1)
    with pytest.raises(ValueError, match="invalid_draft"):
        run_once(FixtureWriter())


def test_non_boolean_status_and_duplicate_gaps_rejected():
    model = FixtureWriter()
    with pytest.raises(ValueError, match="invalid_research_status"):
        run_once(model, research_done="false")
    with pytest.raises(ValueError, match="inconsistent_gaps"):
        run_once(model, gaps=["Missing?", "Missing?"], research_done=False)
    assert model.calls == 0
