import sqlite3
from contextlib import closing
from dataclasses import replace
from threading import Event, Thread
from time import monotonic

import pytest
import sql_executor.executor as runtime
from sql_executor.budget import Budget, MAX_SECONDS
from sql_executor.contract import Failure
from sql_executor.executor import execute_sql, execute_validated
from sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly
from sql_executor.rows import collect
from sql_validator.contract import Validation
from sql_validator.policy import allowed_schema
from sql_validator.validator import validate_sql, validate_generation, validate_session
from chinook_gold.database import initialize
from schema_link.context import build_context
from sql_draft.fixtures import CASES, FixtureClient
from sql_draft.generator import generate
from sql_clarify.fixture import ResolvedFixture
from sql_clarify.rules import RULES
from sql_clarify.session import start, resume


@pytest.fixture(scope="module")
def db(tmp_path_factory):
    path = tmp_path_factory.mktemp("chinook") / "chinook.db"
    initialize(path)
    before = path.read_bytes()
    yield path
    assert path.read_bytes() == before


HEAVY = (
    "SELECT COUNT(a.TrackId) AS total FROM Track a "
    "JOIN Track b ON a.TrackId >= b.TrackId "
    "JOIN Track c ON c.TrackId >= b.TrackId"
)


def test_actual_results(db):
    approved = validate_sql("SELECT COUNT(*) AS customers FROM Customer", ("Customer",))
    result = execute_validated(db, approved, ("Customer",))
    assert result.status == "ok" and result.columns == ("customers",)
    assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0
    ordered = execute_sql(db, "SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3")
    assert ordered.columns == ("CustomerId", "Country")
    assert ordered.rows == ((1, "Brazil"), (2, "Germany"), (3, "Canada"))


def test_actual_row_bounds(db):
    large = execute_sql(db, "SELECT TrackId FROM Track ORDER BY TrackId LIMIT 900")
    assert large.status == "ok" and large.row_count == 200
    assert large.rows[0] == (1,) and large.rows[-1] == (200,)
    small = execute_sql(db, "SELECT TrackId FROM Track ORDER BY TrackId LIMIT 3 OFFSET 2")
    assert small.status == "ok" and small.rows == ((3,), (4,), (5,))
    zero = execute_sql(db, "SELECT TrackId FROM Track LIMIT 0")
    assert zero.status == "ok" and zero.row_count == 0 and zero.columns == ("TrackId",)


def test_empty_and_cte(db):
    empty = execute_sql(db, "SELECT CustomerId FROM Customer WHERE CustomerId=-1")
    assert empty.status == "ok" and empty.rows == () and empty.columns == ("CustomerId",)
    cte = execute_sql(db, "WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x")
    assert cte.status == "ok" and cte.rows == ((59,),)


@pytest.mark.parametrize("sql,code", [
    ("SELECT Email FROM Customer", "COLUMN"), ("DELETE FROM Customer", "STATEMENT"),
    ("SELECT CustomerId FROM Customer; SELECT 1", "STATEMENT"),
    ("SELECT CustomerId FROM Employee", "TABLE"), ("SELECT load_extension('x')", "UNSUPPORTED"),
])
def test_raw_denied_without_connection(monkeypatch, db, sql, code):
    monkeypatch.setattr(runtime, "open_readonly", lambda *a: pytest.fail("Unexpected connection"))
    result = execute_sql(db, sql)
    assert result.status == "denied" and result.code == code
    assert result.row_count == 0 and result.columns == () and result.rows == ()


def test_forged_approvals(monkeypatch, db):
    good = validate_sql("SELECT CustomerId FROM Customer")
    monkeypatch.setattr(runtime, "open_readonly", lambda *a: pytest.fail("Unexpected connection"))
    altered = [replace(good, sql="DELETE FROM Customer"),
               replace(good, sql="SELECT CustomerId FROM Customer"),
               replace(good, tables=("Invoice",)), replace(good, limit=3)]
    for record in altered:
        assert execute_validated(db, record).code == "VALIDATION_CHANGED"
    assert execute_validated(db, validate_sql("SELECT Email FROM Customer")).code == "VALIDATION_REQUIRED"
    assert execute_validated(db, None).code == "VALIDATION_REQUIRED"
    assert execute_validated(db, good, ("Invoice",)).code == "VALIDATION_CHANGED"


def test_connection_configuration(db):
    with closing(open_readonly(db)) as conn:
        configure(conn)
        assert conn.execute("PRAGMA query_only").fetchone() == (1,)
        assert all(conn.getconfig(getattr(sqlite3, flag)) == wanted for flag, wanted in FLAGS.items())
        assert conn.getlimit(sqlite3.SQLITE_LIMIT_ATTACHED) == 0
        conn.execute("PRAGMA query_only=OFF")
        with pytest.raises(sqlite3.OperationalError, match="readonly"):
            conn.execute("UPDATE Customer SET Country=Country WHERE CustomerId=-1")


@pytest.mark.parametrize("sql", [
    "SELECT Email FROM Customer", "SELECT Country FROM Customer WHERE Email='private'",
    "SELECT EmployeeId FROM Employee", "SELECT COUNT(*) FROM Invoice",
    "SELECT sqlite_version()", "SELECT load_extension('not-loaded.so')",
    "PRAGMA query_only=OFF", "ATTACH DATABASE ':memory:' AS extra",
    "UPDATE Customer SET Country=Country WHERE CustomerId=-1",
])
def test_real_authorizer_denies(db, sql):
    access = AccessPolicy(allowed_schema(("Customer",)))
    budget = Budget(monotonic(), MAX_SECONDS, None)
    with closing(open_readonly(db)) as conn:
        install_guards(conn, access, budget)
        with pytest.raises(sqlite3.DatabaseError):
            conn.execute(sql)
        assert access.denied


def test_real_authorizer_allows(db):
    access = AccessPolicy(allowed_schema(("Customer",)))
    budget = Budget(monotonic(), MAX_SECONDS, None)
    with closing(open_readonly(db)) as conn:
        install_guards(conn, access, budget)
        assert conn.execute("SELECT COUNT(*) FROM Customer").fetchone() == (59,)
        assert conn.execute("SELECT LENGTH(Country) FROM Customer WHERE CustomerId=1").fetchone() == (6,)
        assert not access.denied


def test_runtime_access_denial_mapping(monkeypatch, db):
    broken = Validation(True, "OK", "test-only", "SELECT Email FROM Customer LIMIT 200", ("Customer",), 200)
    monkeypatch.setattr(runtime, "validate_sql", lambda *a: broken)
    result = execute_validated(db, broken)
    assert result.status == "denied" and result.code == "ACCESS"
    assert result.rows == () and "Email" not in result.message


def test_independent_fetch_cap(db):
    access = AccessPolicy(allowed_schema(("Track",)))
    budget = Budget(monotonic(), MAX_SECONDS, None)
    with closing(open_readonly(db)) as conn:
        install_guards(conn, access, budget)
        cursor = conn.execute("SELECT TrackId FROM Track ORDER BY TrackId")
        with pytest.raises(Failure, match="RESULT_LIMIT"):
            collect(cursor, 200, budget)


def test_result_byte_bound(tmp_path):
    path = tmp_path / "large.db"
    with closing(sqlite3.connect(path)) as writer:
        writer.execute("CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Country TEXT)")
        writer.executemany("INSERT INTO Customer VALUES (?, ?)", [(i, "x" * 10000) for i in range(200)])
        writer.commit()
    before = path.read_bytes()
    result = execute_sql(path, "SELECT Country FROM Customer ORDER BY CustomerId")
    assert result.status == "error" and result.code == "RESULT_SIZE" and result.rows == ()
    assert path.read_bytes() == before
    nonfinite = execute_sql(path, "SELECT 1e999 AS n")
    assert nonfinite.code == "RESULT_SIZE" and nonfinite.rows == ()


@pytest.mark.parametrize("ddl", [
    "CREATE TABLE base(CustomerId INTEGER, Country TEXT); CREATE VIEW Customer AS SELECT * FROM base;",
    "CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Secret TEXT, Country TEXT GENERATED ALWAYS AS (Secret) STORED);",
])
def test_nonordinary_schema(tmp_path, ddl):
    path = tmp_path / "changed.db"
    with closing(sqlite3.connect(path)) as writer:
        writer.executescript(ddl)
    before = path.read_bytes()
    result = execute_sql(path, "SELECT Country FROM Customer")
    assert result.status == "denied" and result.code == "SCHEMA" and result.rows == ()
    assert path.read_bytes() == before


@pytest.mark.parametrize("seconds", [0, -1, 5.01, True, float("nan"), float("inf"), "5"])
def test_invalid_timeout(monkeypatch, db, seconds):
    decision = validate_sql("SELECT CustomerId FROM Customer")
    monkeypatch.setattr(runtime, "open_readonly", lambda *a: pytest.fail("Unexpected connection"))
    result = execute_validated(db, decision, timeout_seconds=seconds)
    assert result.code == "ARGUMENT" and result.rows == ()


def test_precancel(monkeypatch, db):
    cancel = Event()
    cancel.set()
    decision = validate_sql("SELECT CustomerId FROM Customer")
    monkeypatch.setattr(runtime, "open_readonly", lambda *a: pytest.fail("Unexpected connection"))
    assert execute_validated(db, decision, cancel=cancel).status == "cancelled"
    assert execute_validated(db, decision, cancel=object()).code == "ARGUMENT"


def test_default_timeout_real(db, monkeypatch):
    stops = []
    original = Budget.progress
    def observe(self):
        stop = original(self)
        if stop:
            stops.append(self.progress_calls)
        return stop
    monkeypatch.setattr(Budget, "progress", observe)
    decision = validate_sql(HEAVY, ("Track",))
    assert decision.allowed
    result = execute_validated(db, decision, ("Track",))
    assert result.status == "timeout" and result.code == "TIMEOUT"
    assert stops and 4500 <= result.elapsed_ms < 15000
    assert result.rows == () and result.columns == ()


def test_cancel_inflight(db, monkeypatch):
    entered, cancel = Event(), Event()
    stops = []
    original = Budget.progress
    def observe(self):
        if self.progress_calls >= 10:
            entered.set()
        stop = original(self)
        if stop:
            stops.append(stop)
        return stop
    def request_cancel():
        if entered.wait(4):
            cancel.set()
    monkeypatch.setattr(Budget, "progress", observe)
    worker = Thread(target=request_cancel)
    worker.start()
    try:
        result = execute_sql(db, HEAVY, ("Track",), cancel=cancel)
    finally:
        worker.join(5)
    assert entered.is_set() and stops and not worker.is_alive()
    assert result.status == "cancelled" and result.code == "CANCELLED"
    assert result.rows == () and result.columns == ()


def test_sanitized_database_errors(db, tmp_path):
    missing = tmp_path / "private-marker.db"
    result = execute_sql(missing, "SELECT CustomerId FROM Customer")
    assert result.code == "DATABASE" and "private-marker" not in result.message
    assert not missing.exists() and result.rows == ()
    invalid = "SELECT SUM(SUM(CustomerId)) FROM Customer"
    assert validate_sql(invalid).allowed
    assert execute_sql(db, invalid).code == "DATABASE"


def test_busy_database(db):
    with closing(sqlite3.connect(db, timeout=0)) as locker:
        locker.execute("BEGIN EXCLUSIVE")
        try:
            result = execute_sql(db, "SELECT CustomerId FROM Customer")
            assert result.code == "DATABASE_BUSY" and result.elapsed_ms < 5000
        finally:
            locker.rollback()


def test_uri_path(tmp_path):
    path = tmp_path / "fixture #data.db"
    initialize(path)
    before = path.read_bytes()
    assert execute_sql(path, "SELECT COUNT(*) AS n FROM Customer").rows == ((59,),)
    assert path.read_bytes() == before


@pytest.mark.parametrize("key", sorted(CASES))
def test_real_generation(db, key):
    question = CASES[key][0]
    generated = generate(db, question, FixtureClient())
    trusted = tuple(build_context(db, question)["selected_tables"])
    decision = validate_generation(generated, trusted)
    result = execute_validated(db, decision, trusted)
    assert result.status == "ok" and 0 < result.row_count <= 200
    expected = {"Q01": 59, "Q02": 3503, "Q03": 412, "Q04": 2240, "Q05": 59, "Q06": 232860, "Q09": 80}
    if key in expected:
        assert result.rows == ((expected[key],),)


@pytest.mark.parametrize("rule,option", [(r, o) for r in RULES for o in r.options], ids=[o.id for r in RULES for o in r.options])
def test_real_session(db, rule, option):
    pending = start(db, rule.examples[0], ResolvedFixture())
    denied = validate_session(pending, ())
    assert execute_validated(db, denied, ()).code == "VALIDATION_REQUIRED"
    session = resume(db, pending, option.id, ResolvedFixture())
    trusted = tuple(build_context(db, session.effective_question)["selected_tables"])
    result = execute_validated(db, validate_session(session, trusted), trusted)
    assert result.status == "ok" and 0 < result.row_count <= 200
