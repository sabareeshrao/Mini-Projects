import sqlite3
from dataclasses import replace

import pytest
import sqlglot
from sqlglot import exp

import sql_validator.validator as validator
from sql_validator.validator import validate_sql, validate_generation, validate_session
from chinook_gold.database import initialize
from schema_link.context import build_context
from sql_draft.fixtures import CASES, FixtureClient
from sql_draft.generator import generate
from sql_clarify.fixture import ResolvedFixture
from sql_clarify.rules import RULES
from sql_clarify.session import start, resume


VALID = [
    ("SELECT Country FROM Customer", 200),
    ("SELECT C.COUNTRY FROM CUSTOMER AS C", 200),
    ("SELECT CustomerId FROM Customer LIMIT 500", 200),
    ("SELECT CustomerId FROM Customer LIMIT 3 OFFSET 2", 3),
    ("SELECT CustomerId FROM Customer LIMIT 0", 0),
    ("SELECT COUNT(*) AS total FROM Customer", 200),
    ("SELECT Country FROM Customer WHERE Country = 'a;b';", 200),
    ("SELECT c.Country, i.InvoiceId FROM Customer c JOIN Invoice i ON c.CustomerId=i.CustomerId", 200),
    ("WITH counts AS (SELECT CustomerId, COUNT(InvoiceId) AS n FROM Invoice GROUP BY CustomerId) SELECT counts.n FROM counts ORDER BY counts.n LIMIT 800", 200),
    ("WITH a AS (SELECT CustomerId FROM Customer), b AS (SELECT a.CustomerId FROM a) SELECT b.CustomerId FROM b", 200),
    ("SELECT v.Country FROM (SELECT Country FROM Customer LIMIT 25) AS v", 200),
    ("SELECT Country AS label FROM Customer ORDER BY label", 200),
    ("SELECT Country FROM Customer WHERE CustomerId IN (SELECT CustomerId FROM Invoice)", 200),
    ("SELECT SUM(CAST(ROUND(UnitPrice * 100) AS INTEGER) * Quantity) AS cents FROM InvoiceLine", 200),
    ("SELECT date(InvoiceDate, 'start of year', '-1 year') FROM Invoice", 200),
    ("SELECT 1 AS one", 200),
    ("SELECT CustomerId FROM Customer LIMIT 9223372036854775807", 200),
    ("SELECT CAST(CustomerId AS REAL), CAST(CustomerId AS TEXT) FROM Customer", 200),
    ("SELECT c.Country FROM Customer c LEFT JOIN Invoice i ON c.CustomerId=i.CustomerId", 200),
    ("SELECT COALESCE(Country, 'unknown') FROM Customer LIMIT 200 OFFSET 10000", 200),
]


PROHIBITED = [
    ("DELETE FROM Customer", "STATEMENT"),
    ("UPDATE Customer SET Country = 'x'", "STATEMENT"),
    ("INSERT INTO Customer(CustomerId) VALUES(1)", "STATEMENT"),
    ("DROP TABLE Customer", "STATEMENT"),
    ("CREATE TABLE example(id INTEGER)", "STATEMENT"),
    ("SELECT Country FROM Customer; DELETE FROM Customer", "STATEMENT"),
    ("PRAGMA table_info(Customer)", None),
    ("ATTACH DATABASE 'private.db' AS extra", None),
    ("DETACH DATABASE extra", None),
    ("SELECT load_extension('private.so')", None),
    ("SELECT readfile('private.txt')", None),
    ("SELECT writefile('private.txt', 'x')", None),
    ("SELECT randomblob(1000000)", None),
    ("SELECT sqlite_version()", None),
    ("SELECT name FROM sqlite_schema", "TABLE"),
    ("SELECT EmployeeId FROM Employee", "TABLE"),
    ("SELECT Customer.Email FROM Customer", "COLUMN"),
    ("SELECT c.Email FROM Customer AS c", "COLUMN"),
    ("SELECT CustomerId FROM Customer WHERE Email = 'private'", "COLUMN"),
    ("SELECT Country FROM Customer ORDER BY Email", "COLUMN"),
    ("SELECT Customer.FavoriteColor FROM Customer", "COLUMN"),
    ("SELECT x.Country FROM Customer", "COLUMN"),
    ("SELECT Country FROM main.Customer", "UNSUPPORTED"),
    ("WITH x AS (SELECT Email FROM Customer) SELECT x.Email FROM x", "COLUMN"),
    ("WITH x AS (SELECT Country FROM Customer) SELECT x.Email FROM x", "COLUMN"),
    ("SELECT v.Email FROM (SELECT Email FROM Customer) AS v", "COLUMN"),
    ("SELECT CustomerId FROM Customer JOIN Invoice ON Customer.CustomerId=Invoice.CustomerId", "COLUMN"),
    ("SELECT Country FROM Customer NATURAL JOIN Invoice", None),
    ("SELECT Country FROM Customer JOIN Invoice USING(CustomerId)", None),
    ("SELECT * FROM Customer", "WILDCARD"),
    ("SELECT c.* FROM Customer c", None),
    ("WITH Customer AS (SELECT CustomerId FROM Customer) SELECT Customer.CustomerId FROM Customer", "CTE"),
    ("WITH RECURSIVE x AS (SELECT 1 AS n) SELECT x.n FROM x", "UNSUPPORTED"),
    ("WITH x(a) AS (SELECT CustomerId FROM Customer) SELECT x.a FROM x", "UNSUPPORTED"),
    ("WITH x AS (SELECT 1 AS a, 2 AS a) SELECT x.a FROM x", "CTE"),
    ("SELECT Country FROM Customer UNION SELECT BillingCountry FROM Invoice", "STATEMENT"),
    ("SELECT c.Country FROM Customer c WHERE EXISTS(SELECT InvoiceId FROM Invoice i WHERE i.CustomerId=c.CustomerId)", "COLUMN"),
    ("SELECT Country FROM Customer JOIN Invoice ON 1=1 JOIN Genre", None),
    ("SELECT FROM Customer", None),
    ("SELECT ( FROM Customer", None),
    ("SELECT Country FROM Customer LIMIT -1", "LIMIT"),
    ("SELECT Country FROM Customer LIMIT 1 + 1", "LIMIT"),
    ("SELECT Country FROM Customer LIMIT 10 OFFSET 10001", "LIMIT"),
    ("SELECT Country FROM Customer LIMIT '20'", "LIMIT"),
    ("SELECT Country AS Email FROM Customer WHERE Email = 'x'", "COLUMN"),
    ("SELECT Country FROM Customer -- private marker", "COMMENT"),
    ("SELECT rowid FROM Customer", "COLUMN"),
    ("SELECT Country FROM Customer WHERE CustomerId = ?", None),
    ("", "INPUT"),
    ("SELECT Country FROM Customer JOIN Genre", "JOIN"),
    ("SELECT Country FROM Customer CROSS JOIN Invoice", None),
    ("SELECT Country FROM Customer JOIN Genre ON TRUE", "JOIN"),
    ("SELECT Country FROM Customer GROUP BY Email", "COLUMN"),
    ("SELECT COUNT(CustomerId) FROM Customer HAVING MAX(Email) IS NOT NULL", "COLUMN"),
    ("WITH x AS (SELECT Email FROM Customer) SELECT 1", "COLUMN"),
    ("SELECT name FROM pragma_table_info('Customer')", None),
]


@pytest.mark.parametrize("sql,limit", VALID)
def test_valid(sql, limit):
    result = validate_sql(sql)
    assert result.allowed and result.code == "OK" and result.limit == limit
    tree = sqlglot.parse_one(result.sql, read="sqlite")
    assert type(tree) is exp.Select
    assert int(tree.args["limit"].expression.this) == limit
    assert validate_sql(result.sql) == result


@pytest.mark.parametrize("sql,code", PROHIBITED)
def test_denied(sql, code):
    result = validate_sql(sql)
    assert not result.allowed and result.sql is None
    assert result.tables == () and result.limit is None
    assert result.code != "OK" and result.message
    if code:
        assert result.code == code


def test_selected_policy():
    assert validate_sql("SELECT InvoiceId FROM Invoice", ("Invoice",)).allowed
    assert validate_sql("SELECT Country FROM Customer", ("Invoice",)).code == "TABLE"
    assert validate_sql("SELECT Country FROM Customer", ("Employee",)).code == "POLICY"
    assert validate_sql("SELECT Country FROM Customer", ("Customer", "CUSTOMER")).code == "POLICY"
    assert validate_sql("SELECT Country FROM Customer", ()).code == "TABLE"


def test_scope_and_limit():
    result = validate_sql("WITH x AS (SELECT Country AS label FROM Customer LIMIT 4) SELECT label FROM x LIMIT 500")
    assert result.allowed and result.tables == ("Customer",)
    assert '"customer"."country"' in result.sql and '"x"."label"' in result.sql
    tree = sqlglot.parse_one(result.sql, read="sqlite")
    assert sorted(int(n.expression.this) for n in tree.find_all(exp.Limit)) == [4, 200]


def test_sanitized(caplog):
    marker = "sensitive_private_marker"
    for sql in (f"EXPLAIN {marker}", f"SELECT Email FROM Customer WHERE Country='{marker}'",
                f"SELECT ({marker}"):
        result = validate_sql(sql)
        assert not result.allowed and marker not in str(result.to_dict())
    assert marker not in caplog.text


def test_complexity():
    assert validate_sql("SELECT '" + "x" * 9000 + "'").code == "INPUT"
    deep = "SELECT " + "(" * 55 + "1" + ")" * 55
    result = validate_sql(deep)
    assert not result.allowed and result.code in {"COMPLEXITY", "SYNTAX"}
    assert validate_sql("SELECT 1\x00").code == "INPUT"


def test_rewrite_rechecked(monkeypatch):
    def bad_rewrite(tree):
        tree.set("expressions", [exp.column("Email", table="Customer")])
        tree.set("limit", exp.Limit(expression=exp.Literal.number(200)))
        return 200
    monkeypatch.setattr(validator, "cap_outer", bad_rewrite)
    result = validate_sql("SELECT Country FROM Customer")
    assert result.code == "COLUMN" and not result.allowed and result.sql is None


def test_rewrite_cap_rechecked(monkeypatch):
    def wrong_limit(tree):
        tree.set("limit", exp.Limit(expression=exp.Literal.number(999)))
        return 999
    monkeypatch.setattr(validator, "cap_outer", wrong_limit)
    assert validate_sql("SELECT Country FROM Customer").code == "REWRITE"


def test_no_execution(monkeypatch):
    def fail_connect(*args, **kwargs):
        pytest.fail("The validator accessed a database connection.")
    monkeypatch.setattr(sqlite3, "connect", fail_connect)
    assert validate_sql("SELECT CustomerId FROM Customer").allowed
    assert not validate_sql("SELECT Email FROM Customer").allowed


@pytest.fixture(scope="module")
def db(tmp_path_factory):
    path = tmp_path_factory.mktemp("chinook") / "chinook.db"
    initialize(path)
    return path


@pytest.mark.parametrize("key", sorted(CASES))
def test_real_generation(db, key):
    question = CASES[key][0]
    result = generate(db, question, FixtureClient())
    trusted = tuple(build_context(db, question)["selected_tables"])
    decision = validate_generation(result, trusted)
    assert decision.allowed and set(decision.tables) <= set(trusted)
    assert decision.limit <= 200


@pytest.mark.parametrize("rule,option", [(r, o) for r in RULES for o in r.options], ids=[o.id for r in RULES for o in r.options])
def test_real_session(db, rule, option):
    pending = start(db, rule.examples[0], ResolvedFixture())
    assert validate_session(pending, ()).code == "PENDING"
    session = resume(db, pending, option.id, ResolvedFixture())
    trusted = tuple(build_context(db, session.effective_question)["selected_tables"])
    result = validate_session(session, trusted)
    assert result.allowed and set(result.tables) <= set(trusted) and result.limit <= 200


def test_generation_provenance(db):
    generation = generate(db, "Revenue by genre", FixtureClient())
    trusted = tuple(build_context(db, "Revenue by genre")["selected_tables"])
    assert validate_generation(generation, ("Invoice",)).code == "POLICY"
    forged = replace(generation, selected_tables=(*trusted, "Customer"))
    assert validate_generation(forged, trusted).code == "POLICY"
    pending = generate(db, "Sales by country", FixtureClient())
    assert validate_generation(pending, ()).code == "PENDING"


def test_generation_no_database_access(db, monkeypatch):
    before = db.read_bytes()
    generation = generate(db, "Revenue by genre", FixtureClient())
    trusted = tuple(build_context(db, "Revenue by genre")["selected_tables"])
    def fail_connect(*args, **kwargs):
        pytest.fail("Validation must not connect to SQLite.")
    monkeypatch.setattr(sqlite3, "connect", fail_connect)
    assert validate_generation(generation, trusted).allowed
    assert db.read_bytes() == before
