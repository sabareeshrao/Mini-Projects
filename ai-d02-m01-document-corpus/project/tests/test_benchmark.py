import json
from pathlib import Path

import pytest

from corpus_benchmark.validate import load_corpus, validate_dataset

FIXTURES = Path(__file__).resolve().parents[1] / "fixtures"


@pytest.fixture
def readers():
    return load_corpus(FIXTURES / "corpus.json", FIXTURES, True)


@pytest.fixture
def rows():
    return [json.loads(line) for line in (FIXTURES / "qa.jsonl").read_text().splitlines()]


def check_rows(tmp_path, rows, readers):
    dataset = tmp_path / "qa.jsonl"
    dataset.write_text("".join(json.dumps(row) + "\n" for row in rows))
    return validate_dataset(dataset, readers, True)


def test_fixture_success(readers):
    counts = validate_dataset(FIXTURES / "qa.jsonl", readers, True)
    assert counts == {"single": 1, "multi": 1, "unanswerable": 1}


def test_pdf_page_count(readers):
    assert len(readers["tiny.pdf"].pages) == 2


@pytest.mark.parametrize("field,value,error", [
    ("page", 0, "out of bounds"),
    ("page", 3, "out of bounds"),
    ("page", True, "out of bounds"),
    ("file", "unknown.pdf", "Unknown evidence file"),
    ("anchor", "nonexistent text", "Anchor not found"),
])
def test_bad_evidence(tmp_path, readers, rows, field, value, error):
    rows[0]["gold"][0][field] = value
    with pytest.raises(ValueError, match=error):
        check_rows(tmp_path, rows, readers)


def test_multi_requires_two_pages(tmp_path, readers, rows):
    rows[1]["gold"].pop()
    with pytest.raises(ValueError, match="supporting pages"):
        check_rows(tmp_path, rows, readers)


def test_duplicate_page(tmp_path, readers, rows):
    rows[1]["gold"][1] = rows[1]["gold"][0]
    with pytest.raises(ValueError, match="Duplicate evidence page"):
        check_rows(tmp_path, rows, readers)


def test_unanswerable_has_no_evidence(tmp_path, readers, rows):
    rows[2]["gold"] = rows[0]["gold"]
    with pytest.raises(ValueError, match="empty gold"):
        check_rows(tmp_path, rows, readers)


def test_unanswerable_has_null_answer(tmp_path, readers, rows):
    rows[2]["reference_answer"] = "Invented"
    with pytest.raises(ValueError, match="null answer"):
        check_rows(tmp_path, rows, readers)


def test_duplicate_id(tmp_path, readers, rows):
    rows[1]["id"] = rows[0]["id"]
    with pytest.raises(ValueError, match="duplicate question ID"):
        check_rows(tmp_path, rows, readers)


def test_bad_distribution(tmp_path, readers, rows):
    with pytest.raises(ValueError, match="Expected question counts"):
        check_rows(tmp_path, rows[:-1], readers)


def test_bad_json(tmp_path, readers):
    path = tmp_path / "broken.jsonl"
    path.write_text("{\n")
    with pytest.raises(ValueError, match="Row 1"):
        validate_dataset(path, readers, True)


def test_checksum_guard(tmp_path):
    manifest = json.loads((FIXTURES / "corpus.json").read_text())
    manifest[0]["sha256"] = "0" * 64
    path = tmp_path / "corpus.json"
    path.write_text(json.dumps(manifest))
    with pytest.raises(ValueError, match="checksum mismatch"):
        load_corpus(path, FIXTURES, True)


def test_manifest_page_guard(tmp_path):
    manifest = json.loads((FIXTURES / "corpus.json").read_text())
    manifest[0]["pages"] = 3
    path = tmp_path / "corpus.json"
    path.write_text(json.dumps(manifest))
    with pytest.raises(ValueError, match="page count mismatch"):
        load_corpus(path, FIXTURES, True)


def test_full_mode_rejects_fixture():
    with pytest.raises(ValueError, match="number of PDF"):
        load_corpus(FIXTURES / "corpus.json", FIXTURES, False)
