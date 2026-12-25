import json
import sqlite3
from contextlib import closing

import pytest
from chinook_gold.database import initialize
from store_sql.database import open_readonly
from schema_link.context import build_context, discover_database, bounded
from schema_link.policy import ALLOWED, MAX_CONTEXT_BYTES
from schema_link.schema import read_columns
from schema_link.selection import connect_roots, parse_selection, TableSelection


@pytest.fixture(scope="module")
def db(tmp_path_factory):
    path = tmp_path_factory.mktemp("chinook") / "chinook.db"
    initialize(path)
    return path


def test_discovery(db):
    result = discover_database(db)
    assert result["available_tables"] == sorted(ALLOWED)
    assert len(result["joins"]) == 4
    assert result["latest_date"] == "2025-12-22"
    assert set(result) == {"available_tables", "joins", "latest_date"}


def test_genre_revenue_bridge(db):
    result = build_context(db, "Revenue by genres")
    assert result["status"] == "linked"
    assert result["required_tables"] == ["Genre", "InvoiceLine"]
    assert result["selected_tables"] == ["Genre", "InvoiceLine", "Track"]
    assert result["added_bridges"] == ["Track"]
    assert {item["id"] for item in result["glossary"]} == {"revenue", "genre"}


def test_genre_join_keys(db):
    result = build_context(db, "Revenue by genre")
    edges = {(j["table"], j["column"], j["target"], j["target_column"])
             for j in result["joins"]}
    assert edges == {("InvoiceLine", "TrackId", "Track", "TrackId"),
                     ("Track", "GenreId", "Genre", "GenreId")}


def test_customer_country_bridge(db):
    result = build_context(db, "Revenue by country")
    assert result["required_tables"] == ["Customer", "InvoiceLine"]
    assert result["selected_tables"] == ["Customer", "Invoice", "InvoiceLine"]
    assert result["added_bridges"] == ["Invoice"]
    assert [t["table"] for t in result["tables"]] == result["selected_tables"]


def test_catalog_tracks_excludes_sales_tables(db):
    result = build_context(db, "catalog tracks by genre")
    assert result["selected_tables"] == ["Genre", "Track"]
    assert result["added_bridges"] == []
    assert all(not name.startswith("InvoiceLine.") for item in result["glossary"]
               for name in item["dependencies"])


def test_time_context(db):
    result = build_context(db, "Revenue by genre in 2025")
    assert result["selected_tables"] == ["Genre", "Invoice", "InvoiceLine", "Track"]
    assert result["latest_date"] == "2025-12-22"
    active = build_context(db, "active customers")
    assert active["selected_tables"] == ["Invoice"]
    assert ":latest_date" in active["glossary"][0]["date_rule"]


def test_provided_json_adds_bridge(db):
    result = build_context(db, "Revenue by genre", '{"tables":["InvoiceLine","Genre"]}')
    assert result["selection_mode"] == "provided_json"
    assert result["added_bridges"] == ["Track"]
    assert result["selected_tables"] == ["Genre", "InvoiceLine", "Track"]


@pytest.mark.parametrize("raw", [
    "{", '{"tables":[]}', '{"tables":[42]}', '{"tables":"Genre"}',
    '{"tables":["Genre"],"sql":"SELECT * FROM Customer"}',
    '{"tables":["Genre","Genre"]}'])
def test_invalid_selection_json(raw):
    with pytest.raises(ValueError):
        parse_selection(raw)


@pytest.mark.parametrize("proposed", [
    ["Genre", "InvoiceLine", "Invented"], ["Genre", "InvoiceLine", "Employee"],
    ["Genre", "InvoiceLine", "Customer"], ["Genre"]])
def test_invalid_semantic_selection(db, proposed):
    with pytest.raises(ValueError):
        build_context(db, "Revenue by genre", json.dumps({"tables": proposed}))


@pytest.mark.parametrize("question,status", [("Sales by country", "clarify"), ("Profit by country", "unknown")])
def test_unresolved(db, question, status):
    result = build_context(db, question)
    assert result["status"] == status
    assert result["tables"] == result["selected_tables"] == []
    assert result["joins"] == []


def test_restricted_question_before_database_access(tmp_path):
    path = tmp_path / "not-created.db"
    result = build_context(path, "revenue by customer email")
    assert result["status"] == "restricted"
    assert result["tables"] == result["joins"] == []
    assert result["latest_date"] is None
    assert not path.exists()


def test_projected_columns_and_sample_bounds(db):
    result = build_context(db, "revenue by country and genre")
    for table in result["tables"]:
        names = [column["name"] for column in table["columns"]]
        assert set(names) == set(ALLOWED[table["table"]])
        assert len(table["sample_rows"]) <= 3
        assert all(len(row) == len(names) for row in table["sample_rows"])
        assert table["create_table"].startswith('CREATE TABLE "')
    serialized = json.dumps(result)
    for name in ("FirstName", "LastName", "Email", "Phone", "BillingAddress", "SupportRepId", "Composer", "Employee"):
        assert name not in serialized


def test_sanitized_samples(tmp_path):
    path = tmp_path / "sentinel.db"
    initialize(path)
    with closing(sqlite3.connect(path)) as conn:
        conn.execute("UPDATE Customer SET Country=?, Email=? WHERE CustomerId=1",
                     ("PRIVATE_TEXT_SENTINEL", "PRIVATE_EMAIL_SENTINEL"))
        conn.commit()
    result = build_context(path, "revenue by country")
    customer = next(table for table in result["tables"] if table["table"] == "Customer")
    assert customer["sample_rows"][0] == [1, "<redacted>"]
    assert "PRIVATE_TEXT_SENTINEL" not in json.dumps(result)
    assert "PRIVATE_EMAIL_SENTINEL" not in json.dumps(result)


def test_selected_metadata_and_sample_trace(db, monkeypatch):
    trace = []
    def traced(path):
        conn = open_readonly(path)
        conn.set_trace_callback(trace.append)
        return conn
    monkeypatch.setattr("schema_link.context.open_readonly", traced)
    result = build_context(db, "revenue by genre")
    samples = [sql for sql in trace if sql.startswith('SELECT "') and " LIMIT " in sql]
    assert len(samples) == 3
    assert all(any(f'FROM "{t}"' in sql for t in result["selected_tables"]) for sql in samples)
    assert all("LIMIT 3" in sql and "*" not in sql for sql in samples)
    metadata = [sql for sql in trace if "FROM pragma_table_info(" in sql]
    assert len(metadata) == 3
    assert all(any(f"pragma_table_info('{t}')" in sql for t in result["selected_tables"]) for sql in metadata)


def test_missing_required_table(tmp_path):
    path = tmp_path / "missing-genre.db"
    initialize(path)
    with closing(sqlite3.connect(path)) as conn:
        conn.execute("DROP TABLE Genre")
        conn.commit()
    with pytest.raises(ValueError, match="missing or unauthorized"):
        build_context(path, "revenue by genre")


def test_disconnected_graph():
    with pytest.raises(ValueError, match="No authorized join path"):
        connect_roots({"Genre", "InvoiceLine"}, ["Genre", "InvoiceLine"], [])


def test_context_limits(db):
    with pytest.raises(ValueError, match="byte limit"):
        build_context(db, "revenue " + "x" * 500)
    with pytest.raises(ValueError, match="byte limit"):
        parse_selection(" " * 513)
    with pytest.raises(ValueError, match="byte limit"):
        bounded({"text": "x" * MAX_CONTEXT_BYTES})


def test_readonly_unchanged(db):
    before = db.read_bytes()
    discover_database(db)
    build_context(db, "revenue by country and genre")
    with closing(open_readonly(db)) as conn, pytest.raises(sqlite3.OperationalError):
        conn.execute("DELETE FROM Invoice")
    assert db.read_bytes() == before


def test_selection_schema_contract():
    schema = TableSelection.model_json_schema()
    assert schema["additionalProperties"] is False
    assert set(schema["properties"]) == {"tables"}
    assert schema["properties"]["tables"]["maxItems"] == 5


def test_unauthorized_metadata_rejected(db):
    with closing(open_readonly(db)) as conn:
        with pytest.raises(ValueError, match="Missing or unauthorized table"):
            read_columns(conn, "Employee", ["Employee"])
