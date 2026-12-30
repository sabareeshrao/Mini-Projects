import argparse
import json
import sqlite3
from contextlib import closing
from pathlib import Path

HERE = Path(__file__).resolve().parent

QUERIES = {
    "employees": (
        "SELECT id, name, salary FROM employees ORDER BY id",
        (),
    ),
    "department": (
        "SELECT e.name, d.name AS department FROM employees e "
        "JOIN departments d ON e.department_id = d.id "
        "WHERE d.name = ? ORDER BY e.id",
        ("Engineering",),
    ),
    "average": (
        "SELECT d.name AS department, AVG(e.salary) AS average_salary "
        "FROM employees e JOIN departments d ON e.department_id = d.id "
        "GROUP BY d.id, d.name ORDER BY d.id",
        (),
    ),
}

def initialize(path: Path):
    if path.exists():
        raise FileExistsError("Choose a new database filename.")
    with closing(sqlite3.connect(path)) as connection:
        connection.execute("PRAGMA foreign_keys = ON")
        script = (HERE / "schema.sql").read_text(encoding="utf-8")
        script += (HERE / "seed.sql").read_text(encoding="utf-8")
        connection.executescript("BEGIN;\n" + script + "COMMIT;")


def query(path: Path, name: str):
    statement, values = QUERIES[name]
    uri = path.resolve().as_uri() + "?mode=ro"
    connection = sqlite3.connect(uri, uri=True)
    try:
        cursor = connection.execute(statement, values)
        columns = [column[0] for column in cursor.description]
        rows = cursor.fetchall()
        return {"columns": columns, "rows": rows}
    finally:
        connection.close()

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("action", choices=["init", "query"])
    parser.add_argument("database", type=Path)
    parser.add_argument("name", nargs="?", choices=QUERIES)
    args = parser.parse_args()
    if args.action == "init":
        if args.name is not None:
            parser.error("init does not take a query name")
        initialize(args.database)
        print("Database initialized.")
    elif args.name is None:
        parser.error("query requires a name")
    else:
        print(json.dumps(query(args.database, args.name)))

if __name__ == "__main__":
    main()
