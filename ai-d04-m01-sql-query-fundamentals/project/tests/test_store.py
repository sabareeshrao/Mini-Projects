import sqlite3
from contextlib import closing

import pytest

from store_sql.database import initialize, open_readonly, run_query


@pytest.fixture
def db(tmp_path):
    path = tmp_path / "store.db"
    initialize(path)
    return path


def test_customers(db):
    result = run_query(db, "customers")
    assert result.columns == ("id", "name", "city")
    assert result.rows == [(1, "Ada", "Austin"), (2, "Ben", None), (3, "Cy", "Austin")]


def test_city_filter(db):
    assert run_query(db, "city", ("Austin",)).rows == [(1, "Ada"), (3, "Cy")]
    assert run_query(db, "city", ("Elsewhere",)).rows == []
    assert run_query(db, "city", ("Austin' OR 1=1 --",)).rows == []


def test_recent_orders(db):
    assert run_query(db, "recent").rows == [(12, "2025-02-10"), (11, "2025-02-01")]


def test_unknown_city(db):
    assert run_query(db, "unknown-city").rows == [(2, "Ben", None)]


def test_inner_join(db):
    assert run_query(db, "orders").rows == [
        ("Ada", 10, "2025-01-15"), ("Ada", 11, "2025-02-01"), ("Ben", 12, "2025-02-10")]


def test_left_join(db):
    assert run_query(db, "left-join").rows == [("Ada", 10), ("Ada", 11), ("Ben", 12), ("Cy", None)]


def test_counts(db):
    assert run_query(db, "counts").rows == [("Ada", 2), ("Ben", 1), ("Cy", 0)]


def test_revenue(db):
    assert run_query(db, "revenue").rows == [("Ada", 3800), ("Ben", 900), ("Cy", 0)]


def test_high_revenue(db):
    assert run_query(db, "high-revenue").rows == [("Ada", 3800)]


def test_date_revenue(db):
    assert run_query(db, "date-revenue", ("2025-02-01", "2025-03-01")).rows == [("Ada", 2500), ("Ben", 900)]
    assert run_query(db, "date-revenue", ("2025-01-01", "2025-02-01")).rows == [("Ada", 1300)]


def test_readonly(db):
    with closing(open_readonly(db)) as conn:
        with pytest.raises(sqlite3.OperationalError, match="readonly"):
            conn.execute("UPDATE customers SET city = 'Test'")
    assert run_query(db, "customers").rows[0] == (1, "Ada", "Austin")


def test_foreign_key(db):
    with closing(sqlite3.connect(db)) as conn:
        conn.execute("PRAGMA foreign_keys = ON")
        with pytest.raises(sqlite3.IntegrityError):
            conn.execute("INSERT INTO orders VALUES (99, 999, '2025-02-01')")


def test_unknown_query(db):
    with pytest.raises(ValueError, match="Unknown query"):
        run_query(db, "invented")


def test_missing_parameter(db):
    with pytest.raises(sqlite3.ProgrammingError):
        run_query(db, "city")


def test_no_overwrite(db):
    with pytest.raises(FileExistsError):
        initialize(db)
    assert run_query(db, "customers").rows[0][1] == "Ada"


def test_missing_db(tmp_path):
    with pytest.raises(sqlite3.OperationalError):
        run_query(tmp_path / "missing.db", "customers")
