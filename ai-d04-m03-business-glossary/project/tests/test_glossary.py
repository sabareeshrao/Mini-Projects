import sqlite3
from contextlib import closing
from dataclasses import replace

import pytest
from chinook_gold.database import initialize, latest_date
from chinook_gold.gold import preview_case
from store_sql.database import open_readonly
from business_glossary.catalog import load_catalog, parse_catalog, validate_schema, validate_catalog
from business_glossary.lookup import lookup, lookup_database


@pytest.fixture(scope="module")
def db(tmp_path_factory):
    path = tmp_path_factory.mktemp("chinook") / "chinook.db"
    initialize(path)
    return path


def test_catalog_and_live_schema(db):
    catalog = load_catalog()
    assert len(catalog.definitions) == 11
    assert sum(item.kind == "metric" for item in catalog.definitions) == 8
    assert len(catalog.ambiguities) == 3
    validate_schema(catalog, db)


def test_revenue_by_country(db):
    result = lookup_database(db, "Revenue by country")
    assert result["status"] == "matched"
    revenue, country = result["matches"]
    assert (revenue["id"], country["id"]) == ("revenue", "customer_country")
    assert revenue["formula"] == "SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)"
    assert country["formula"] == "Customer.Country"
    assert result["latest_date"] == "2025-12-22"


def test_longest_and_deduplication(db):
    result = lookup_database(db, "TRACKS SOLD by billing-country; revenue and line revenue")
    assert [item["id"] for item in result["matches"]] == [
        "tracks_sold", "billing_country", "revenue"]


@pytest.mark.parametrize("question,matched", [
    ("profit", []), ("profit by country", ["customer_country"]),
    ("countries countryside", []), ("country", ["customer_country"])])
def test_unknown(db, question, matched):
    result = lookup_database(db, question)
    assert result["status"] == "unknown"
    assert [item["id"] for item in result["matches"]] == matched


@pytest.mark.parametrize("question,expected", [
    ("sales by country", "sales"), ("number of customers", "customers"),
    ("best customers", "best_customers")])
def test_ambiguous(db, question, expected):
    result = lookup_database(db, question)
    assert result["status"] == "clarify"
    assert result["clarifications"][0]["id"] == expected
    assert all(item["kind"] == "dimension" for item in result["matches"])


def test_active_customer_context(db):
    result = lookup_database(db, "Active customers")
    assert result["status"] == "matched"
    item, = result["matches"]
    assert item["id"] == "active_customers"
    assert item["date_rule"] == "date(Invoice.InvoiceDate) > date(:latest_date, '-12 months') AND date(Invoice.InvoiceDate) <= date(:latest_date)"
    assert result["clarifications"] == []
    assert result["latest_date"] == "2025-12-22"


def test_revenue_formula_agrees_with_gold(db):
    item = next(d for d in load_catalog().definitions if d.id == "revenue")
    sql = (f"SELECT Customer.Country, {item.formula} AS amount FROM Customer "
           "JOIN Invoice ON Customer.CustomerId = Invoice.CustomerId "
           "JOIN InvoiceLine ON Invoice.InvoiceId = InvoiceLine.InvoiceId "
           "GROUP BY Customer.Country ORDER BY amount DESC, Customer.Country LIMIT 5")
    with closing(open_readonly(db)) as conn:
        assert conn.execute(sql).fetchall() == preview_case(db, "J06")["expected_rows"]


def test_active_formula_agrees_with_gold(db):
    item = next(d for d in load_catalog().definitions if d.id == "active_customers")
    with closing(open_readonly(db)) as conn:
        params = {"latest_date": latest_date(conn)}
        row = conn.execute(f"SELECT {item.formula} FROM Invoice WHERE {item.date_rule}", params).fetchone()
    gold = preview_case(db, "T05")["expected_rows"]
    assert row == next((count,) for period, count in gold if period == "latest_12_months")


def test_conflicting_aliases():
    catalog = load_catalog()
    second = replace(catalog.definitions[1], aliases=("REVENUE",))
    changed = replace(catalog, definitions=(catalog.definitions[0], second, *catalog.definitions[2:]))
    with pytest.raises(ValueError, match="duplicate normalized alias"):
        validate_catalog(changed)


def test_invalid_ambiguity_option():
    catalog = load_catalog()
    bad = replace(catalog.ambiguities[0], options=("revenue", "profit"))
    changed = replace(catalog, ambiguities=(bad, *catalog.ambiguities[1:]))
    with pytest.raises(ValueError, match="Invalid ambiguity options"):
        validate_catalog(changed)


def test_missing_schema_dependency(db):
    catalog = load_catalog()
    bad = replace(catalog.definitions[0], dependencies=("InvoiceLine.Invented",))
    changed = replace(catalog, definitions=(bad, *catalog.definitions[1:]))
    with pytest.raises(ValueError, match="Unknown schema dependencies"):
        validate_schema(changed, db)


@pytest.mark.parametrize("text", [
    "schema_version: 2\ndefinitions: []\nambiguities: []", "[]"])
def test_invalid_yaml_shape(text):
    with pytest.raises(ValueError):
        parse_catalog(text)


def test_anchor_tracks_database(tmp_path):
    path = tmp_path / "shifted.db"
    initialize(path)
    with closing(sqlite3.connect(path)) as conn:
        conn.execute("UPDATE Invoice SET InvoiceDate = '2030-02-03' WHERE InvoiceId = 1")
        conn.commit()
    assert lookup_database(path, "active customers")["latest_date"] == "2030-02-03"


def test_read_only_and_unchanged(db):
    before = db.read_bytes()
    for question in ("revenue", "sales", "profit"):
        lookup_database(db, question)
    with closing(open_readonly(db)) as conn, pytest.raises(sqlite3.OperationalError):
        conn.execute("DELETE FROM Invoice")
    assert db.read_bytes() == before


def test_missing_database(tmp_path):
    path = tmp_path / "missing.db"
    with pytest.raises(sqlite3.OperationalError):
        lookup_database(path, "revenue")
    assert not path.exists()


def test_blank_question():
    with pytest.raises(ValueError, match="nonempty"):
        lookup(load_catalog(), "   ", "2025-12-22")
