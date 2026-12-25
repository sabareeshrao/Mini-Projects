import json
from pathlib import Path
from types import SimpleNamespace

import pytest

from corpus_benchmark.validate import load_corpus

from page_ingest.cleanup import clean_document
from page_ingest.extract import extract_pages
from page_ingest.pipeline import ingest_corpus, verify_gold_preserved, write_records

FIXTURES = Path(__file__).resolve().parents[1] / "fixtures"


@pytest.fixture
def readers():
    return load_corpus(FIXTURES / "corpus.json", FIXTURES, True)


@pytest.fixture
def records(readers):
    return ingest_corpus(readers)


def test_physical_identity_and_labels(records):
    assert [(r.file, r.page, r.page_label) for r in records] == [
        ("handbook.pdf", 1, "i"), ("handbook.pdf", 2, "ii"),
        ("handbook.pdf", 3, "App-1"), ("handbook.pdf", 4, "App-2"),
    ]
    assert all(r.label_source == "pdf_metadata" for r in records)


def test_raw_extraction_preserved(readers, records):
    for page, record in zip(readers["handbook.pdf"].pages, records, strict=True):
        assert record.raw_text == page.extract_text()


def test_recurring_header_and_footer_removed(records):
    assert [edge.edge for edge in records[0].removed_edges] == ["header", "footer"]
    assert "DEMO HANDBOOK" not in records[0].cleaned_text
    assert "TRAINING SAMPLE FOOTER" not in records[0].cleaned_text


def test_repeated_body_preserved(records):
    assert all("Always retain this body sentence." in r.cleaned_text for r in records[:2])
    assert "DEMO HANDBOOK" in records[1].cleaned_text


def test_removed_edge_audit_can_reconstruct_raw(records):
    for record in records[:2]:
        clean = iter(record.cleaned_text.splitlines(keepends=True))
        removed = {edge.line: edge.text for edge in record.removed_edges}
        original = [removed[i] if i in removed else next(clean)
                    for i in range(1, len(record.raw_text.splitlines()) + 1)]
        assert "".join(original) == record.raw_text


def test_blank_and_image_only_flags(records):
    assert [r.status for r in records] == ["text", "text", "no_text", "image_only"]
    assert all(not r.removed_edges for r in records[2:])
    assert all(not (r.cleaned_text or "").strip() for r in records[2:])


def fake_page(raw):
    return SimpleNamespace(extract_text=lambda: raw, images=[])


def fake_reader(pages):
    return SimpleNamespace(pages=pages, trailer={"/Root": {}})


def test_fallback_labels_and_absent_text():
    records = extract_pages("fake.pdf", fake_reader([fake_page(None)]))
    assert records[0].page_label == "1"
    assert records[0].label_source == "physical_index"
    assert records[0].status == "no_text"
    assert records[0].raw_text is None


def test_unreadable_page_is_not_silently_dropped():
    def broken():
        raise ValueError("broken stream")
    page = SimpleNamespace(extract_text=broken, images=[])
    record = extract_pages("broken.pdf", fake_reader([page]))[0]
    assert record.status == "unreadable"
    assert record.raw_text is None and record.cleaned_text is None
    assert record.error == "ValueError"


def test_no_cross_document_header_votes():
    text = "HEADER\nbody one\nbody two\nFOOTER\n"
    readers = {"one.pdf": fake_reader([fake_page(text)]),
               "two.pdf": fake_reader([fake_page(text)])}
    records = ingest_corpus(readers)
    assert all(r.cleaned_text == text and not r.removed_edges for r in records)


def test_short_pages_are_not_cleaned():
    text = "Heading\nOne body line\n"
    records = extract_pages("short.pdf", fake_reader([fake_page(text), fake_page(text)]))
    assert clean_document(records) == records


def test_nonrecurring_boundaries_stay():
    pages = [fake_page(f"Title {i}\nbody\nmore content\nPage {i}\n") for i in range(3)]
    records = extract_pages("numbered.pdf", fake_reader(pages))
    assert clean_document(records) == records


def test_requires_sixty_percent_of_eligible_pages():
    pages = [fake_page(f"{'Shared' if i < 2 else f'Other {i}'}\nbody A\nbody B\nfooter {i}\n")
             for i in range(4)]
    records = extract_pages("threshold.pdf", fake_reader(pages))
    assert clean_document(records) == records


def write_gold(path, anchor):
    label = {"id": "QX", "gold": [{"file": "handbook.pdf", "page": 1, "anchor": anchor}]}
    path.write_text(json.dumps(label) + "\n")


def test_gold_body_survives_cleanup(tmp_path, records):
    path = tmp_path / "qa.jsonl"
    write_gold(path, "Record E1 has twelve pages.")
    assert verify_gold_preserved(records, path) == 1


def test_removed_gold_anchor_fails_closed(tmp_path, records):
    path = tmp_path / "qa.jsonl"
    write_gold(path, "DEMO HANDBOOK")
    with pytest.raises(ValueError, match="Cleanup removed gold evidence"):
        verify_gold_preserved(records, path)


def test_original_gold_anchor_must_exist(tmp_path, records):
    path = tmp_path / "qa.jsonl"
    write_gold(path, "nonexistent evidence")
    with pytest.raises(ValueError, match="Original evidence missing"):
        verify_gold_preserved(records, path)


def test_missing_page_fails_gold_check(tmp_path, records):
    path = tmp_path / "qa.jsonl"
    write_gold(path, "Record E1 has twelve pages.")
    with pytest.raises(ValueError, match="Original evidence missing"):
        verify_gold_preserved(records[1:], path)


def test_write_records_preserves_metadata_and_refuses_overwrite(tmp_path, records):
    path = tmp_path / "records.jsonl"
    write_records(records, path)
    data = [json.loads(line) for line in path.read_text().splitlines()]
    assert len(data) == 4
    assert data[0]["raw_text"] == records[0].raw_text
    assert data[0]["page_label"] == "i" and data[0]["page"] == 1
    assert data[0]["removed_edges"][0]["edge"] == "header"
    with pytest.raises(FileExistsError):
        write_records(records, path)
