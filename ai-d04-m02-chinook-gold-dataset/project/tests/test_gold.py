import json
import sqlite3
from collections import Counter
from contextlib import closing
from pathlib import Path

import pytest
from store_sql.database import open_readonly
from chinook_gold.cases import CASES
from chinook_gold.database import initialize, list_tables, describe_table, latest_date
from chinook_gold.gold import build_records, preview_case, write_gold


@pytest.fixture(scope="session")
def db(tmp_path_factory):
    path = tmp_path_factory.mktemp("chinook") / "chinook.db"
    initialize(path)
    return path


def test_schema(db):
    assert len(list_tables(db)) == 11
    assert {"Customer", "Invoice", "InvoiceLine", "Track", "Genre"} <= set(list_tables(db))
    info = describe_table(db, "InvoiceLine")
    assert info.rows[0][0] == "InvoiceLineId"
    assert info.rows[0][2] == 1


def test_case_mix():
    assert len(CASES) == 30
    assert len({c.id for c in CASES}) == 30
    assert Counter(c.category for c in CASES) == {
        "single_table": 10, "join_aggregation": 12, "time_comparison": 5, "ambiguous": 3}


def test_known_totals(db):
    assert preview_case(db, "S01")["expected_rows"] == [(3503,)]
    assert preview_case(db, "S02")["expected_rows"] == [(59,)]
    assert preview_case(db, "S10")["expected_rows"] == [(232860,)]
    assert preview_case(db, "J11")["expected_rows"] == [(0,)]


def test_country_rank(db):
    rows = preview_case(db, "J01")["expected_rows"]
    assert rows == [("USA", 13), ("Canada", 8), ("Brazil", 5), ("France", 5), ("Germany", 4)]
    assert preview_case(db, "J01")["order_sensitive"] is True


@pytest.mark.parametrize("case_id", ["A01", "A02", "A03"])
def test_ambiguous_preview(db, case_id):
    record = preview_case(db, case_id)
    assert record["gold_sql"] is None and record["expected_rows"] is None
    assert record["expected_clarification"] and record["resolved_gold_sql"]
    assert "resolved_expected_rows" not in record


def test_build_records(db):
    records = build_records(db)
    assert sum(r["gold_sql"] is not None for r in records) == 27
    assert all(r["expected_columns"] is not None for r in records[:27])
    assert all(r["expected_rows"] is None and r["resolved_expected_rows"] is not None
               for r in records[27:])
    assert {r["latest_date"] for r in records} == {"2025-12-22"}


def test_time_anchor(db):
    with closing(open_readonly(db)) as conn:
        assert latest_date(conn) == "2025-12-22"
    for case in CASES:
        if case.category == "time_comparison":
            record = preview_case(db, case.id)
            assert record["params"] == {"latest_date": "2025-12-22"}


def test_changed_date_anchor(tmp_path):
    path = tmp_path / "shifted.db"
    initialize(path)
    with closing(sqlite3.connect(path)) as conn:
        conn.execute("UPDATE Invoice SET InvoiceDate = '2030-01-15 00:00:00' WHERE InvoiceId = 1")
        conn.commit()
    assert preview_case(path, "T01")["params"] == {"latest_date": "2030-01-15"}


def test_readonly(db):
    before = db.read_bytes()
    with closing(open_readonly(db)) as conn:
        with pytest.raises(sqlite3.OperationalError, match="readonly"):
            conn.execute("UPDATE Genre SET Name = 'test' WHERE GenreId = 1")
    assert db.read_bytes() == before


def test_unknown_case(db):
    with pytest.raises(ValueError, match="Unknown case"):
        preview_case(db, "invented")


def test_unknown_table(db):
    with pytest.raises(ValueError, match="Unknown table"):
        describe_table(db, "invented")


def test_no_overwrite(db, tmp_path):
    before = db.read_bytes()
    with pytest.raises(FileExistsError):
        initialize(db)
    assert db.read_bytes() == before
    output = tmp_path / "gold.jsonl"
    write_gold(db, output)
    original = output.read_bytes()
    with pytest.raises(FileExistsError):
        write_gold(db, output)
    assert output.read_bytes() == original


def test_committed_gold_matches(db, tmp_path):
    saved = Path(__file__).resolve().parents[1] / "evals/sql_eval.jsonl"
    generated = tmp_path / "regenerated.jsonl"
    summary = write_gold(db, generated)
    assert summary["answerable"] == 27 and summary["total"] == 30
    read = lambda path: [json.loads(line) for line in path.read_text(encoding="utf-8").splitlines()]
    assert read(generated) == read(saved)


def test_missing_database(tmp_path):
    path = tmp_path / "missing.db"
    with pytest.raises(sqlite3.OperationalError):
        preview_case(path, "S01")
    assert not path.exists()


def test_ambiguous_does_not_execute(db, monkeypatch):
    def unexpected(*args, **kwargs):
        raise AssertionError("Reference SQL executed for unresolved question.")
    monkeypatch.setattr("chinook_gold.gold.execute_reference", unexpected)
    assert preview_case(db, "A01")["expected_clarification"]


def test_exact_time_and_empty_results(db):
    assert preview_case(db, "T01")["expected_rows"] == [("2024", 83), ("2025", 80)]
    assert preview_case(db, "T02")["expected_rows"] == [("2024", 47753), ("2025", 45058)]
    assert preview_case(db, "J10")["expected_rows"] == []
