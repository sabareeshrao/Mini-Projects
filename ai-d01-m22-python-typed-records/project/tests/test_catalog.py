import json

import pytest

from source_catalog.catalog import dump_catalog, filter_by_tag, index_by_id, load_catalog, parse_catalog, write_catalog
from source_catalog.cli import main
from source_catalog.records import SourceRecord, parse_record, to_json


@pytest.fixture
def raw_records():
    return [
        {"id": "E1", "title": " Intro ", "tags": ["AI", "AI", "Research"], "url": None},
        {"id": "E2", "title": "Python", "tags": ["Python"]},
    ]


def test_normalization(raw_records):
    records = parse_catalog(raw_records)
    assert records[0] == SourceRecord("E1", "Intro", ("AI", "Research"), None)
    assert to_json(records[1])["url"] is None


def test_file_round_trip(raw_records, tmp_path):
    records = parse_catalog(raw_records)
    path = tmp_path / "normalized.json"
    write_catalog(path, dump_catalog(records))
    assert load_catalog(path) == records
    assert json.loads(path.read_text()) == [to_json(record) for record in records]


def test_lookup_and_filter(raw_records):
    records = parse_catalog(raw_records)
    assert index_by_id(records)["E2"] == records[1]
    assert index_by_id(records).get("E9") is None
    assert filter_by_tag(records, "AI") == [records[0]]
    assert filter_by_tag(records, "missing") == []


@pytest.mark.parametrize("raw, message", [
    (42, "JSON object"),
    ({"title": "x", "tags": []}, "Missing required fields: id"),
    ({"id": 7, "title": "x", "tags": []}, "id must be nonempty"),
    ({"id": " E1 ", "title": "x", "tags": []}, "surrounding whitespace"),
    ({"id": "E1", "title": " ", "tags": []}, "title must be nonempty"),
    ({"id": "E1", "title": "x", "tags": "AI"}, "JSON array"),
    ({"id": "E1", "title": "x", "tags": [1]}, "tag must be nonempty"),
    ({"id": "E1", "title": "x", "tags": [], "url": False}, "url must be nonempty"),
    ({"id": "E1", "title": "x", "tags": [], "extra": 1}, "Unknown fields"),
])
def test_invalid_record(raw, message):
    with pytest.raises(ValueError, match=message):
        parse_record(raw)


def test_catalog_invariants(raw_records):
    with pytest.raises(ValueError, match="JSON array"):
        parse_catalog({})
    with pytest.raises(ValueError, match="Duplicate id: E1"):
        parse_catalog([raw_records[0], raw_records[0]])


def test_read_errors(tmp_path):
    malformed = tmp_path / "malformed.json"
    malformed.write_text("[{", encoding="utf-8")
    with pytest.raises(json.JSONDecodeError):
        load_catalog(malformed)
    with pytest.raises(FileNotFoundError):
        load_catalog(tmp_path / "missing.json")


def test_hints_do_not_validate():
    record = SourceRecord(123, "Demo", (), None)
    assert record.id == 123
    with pytest.raises(ValueError, match="id must be nonempty"):
        parse_record({"id": 123, "title": "Demo", "tags": []})


def test_cli_failure(tmp_path, monkeypatch, capsys):
    source = tmp_path / "invalid.json"
    source.write_text('[{"title":"No id","tags":[]}]', encoding="utf-8")
    output = tmp_path / "existing.json"
    output.write_text("keep me", encoding="utf-8")
    monkeypatch.setattr("sys.argv", ["source-catalog", str(source), "--output", str(output)])
    assert main() == 1
    captured = capsys.readouterr()
    assert captured.out == ""
    assert "Record 1: Missing required fields: id" in captured.err
    assert output.read_text() == "keep me"


def test_existing_output_is_not_overwritten(tmp_path):
    path = tmp_path / "existing.json"
    path.write_text("keep me", encoding="utf-8")
    with pytest.raises(FileExistsError):
        write_catalog(path, "[]")
    assert path.read_text() == "keep me"
