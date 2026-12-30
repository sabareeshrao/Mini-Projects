window.MINI_REPLAY_DATA = {
  "revision": "agentic-text-to-sql-01-database-setup-1",
  "palette": {
    "Workspace setup": "#ffa257",
    "Create the database": "#efb675",
    "Connect Python and execute SQL": "#db9563",
    "Verify the project": "#e8b791"
  },
  "descriptions": {
    "Workspace setup": "Local setup",
    "Create the database": "Schema and seed scripts",
    "Connect Python and execute SQL": "Database access and CLI",
    "Verify the project": "Isolated SQLite tests"
  },
  "layerPalette": {
    "Database": "#ffb876",
    "Python": "#ff9355",
    "Testing": "#d9a183"
  },
  "layerDescriptions": {
    "Database": "Schema and fixture",
    "Python": "Connection and named queries",
    "Testing": "Test real database behavior"
  },
  "manifest": {
    "schema.sql": {
      "primary": "Create the database",
      "layer": "Database",
      "blocks": [
        {
          "id": "schema.sql#block1",
          "name": "Define departments",
          "start": 1,
          "end": 4,
          "highlight": [
            [
              1,
              4
            ]
          ],
          "domain": "Create the database",
          "kind": "code",
          "comment": "Define departments"
        },
        {
          "id": "schema.sql#block2",
          "name": "Define employees",
          "start": 5,
          "end": 10,
          "highlight": [
            [
              5,
              10
            ]
          ],
          "domain": "Create the database",
          "kind": "code",
          "comment": "Define employees"
        }
      ]
    },
    "seed.sql": {
      "primary": "Create the database",
      "layer": "Database",
      "blocks": [
        {
          "id": "seed.sql#block1",
          "name": "Insert departments",
          "start": 1,
          "end": 3,
          "highlight": [
            [
              1,
              3
            ]
          ],
          "domain": "Create the database",
          "kind": "code",
          "comment": "Insert departments"
        },
        {
          "id": "seed.sql#block2",
          "name": "Insert employees",
          "start": 4,
          "end": 8,
          "highlight": [
            [
              4,
              8
            ]
          ],
          "domain": "Create the database",
          "kind": "code",
          "comment": "Insert employees"
        }
      ]
    },
    "database.py": {
      "primary": "Connect Python and execute SQL",
      "layer": "Python",
      "blocks": [
        {
          "id": "database.py#block1",
          "name": "Import standard library tools",
          "start": 1,
          "end": 7,
          "highlight": [
            [
              1,
              7
            ]
          ],
          "domain": "Connect Python and execute SQL",
          "kind": "code",
          "comment": "Import standard library tools"
        },
        {
          "id": "database.py#block2",
          "name": "Define the approved employee query",
          "start": 8,
          "end": 13,
          "highlight": [
            [
              8,
              13
            ]
          ],
          "domain": "Connect Python and execute SQL",
          "kind": "code",
          "comment": "Define the approved employee query"
        },
        {
          "id": "database.py#block3",
          "name": "Add a department filter",
          "start": 14,
          "end": 19,
          "highlight": [
            [
              14,
              19
            ]
          ],
          "domain": "Connect Python and execute SQL",
          "kind": "code",
          "comment": "Add a department filter"
        },
        {
          "id": "database.py#block4",
          "name": "Add the salary aggregate",
          "start": 20,
          "end": 26,
          "highlight": [
            [
              20,
              26
            ]
          ],
          "domain": "Connect Python and execute SQL",
          "kind": "code",
          "comment": "Add the salary aggregate"
        },
        {
          "id": "database.py#block5",
          "name": "Open a new database for initialization",
          "start": 27,
          "end": 32,
          "highlight": [
            [
              27,
              32
            ]
          ],
          "domain": "Connect Python and execute SQL",
          "kind": "code",
          "comment": "Open a new database for initialization"
        },
        {
          "id": "database.py#block6",
          "name": "Execute schema and seed together",
          "start": 33,
          "end": 36,
          "highlight": [
            [
              33,
              36
            ]
          ],
          "domain": "Connect Python and execute SQL",
          "kind": "code",
          "comment": "Execute schema and seed together"
        },
        {
          "id": "database.py#block7",
          "name": "Open an existing database read-only",
          "start": 37,
          "end": 41,
          "highlight": [
            [
              37,
              41
            ]
          ],
          "domain": "Connect Python and execute SQL",
          "kind": "code",
          "comment": "Open an existing database read-only"
        },
        {
          "id": "database.py#block8",
          "name": "Execute and return rows",
          "start": 42,
          "end": 48,
          "highlight": [
            [
              42,
              48
            ]
          ],
          "domain": "Connect Python and execute SQL",
          "kind": "code",
          "comment": "Execute and return rows"
        },
        {
          "id": "database.py#block9",
          "name": "Create command-line options",
          "start": 49,
          "end": 55,
          "highlight": [
            [
              49,
              55
            ]
          ],
          "domain": "Connect Python and execute SQL",
          "kind": "code",
          "comment": "Create command-line options"
        },
        {
          "id": "database.py#block10",
          "name": "Dispatch the chosen command",
          "start": 56,
          "end": 62,
          "highlight": [
            [
              56,
              62
            ]
          ],
          "domain": "Connect Python and execute SQL",
          "kind": "code",
          "comment": "Dispatch the chosen command"
        },
        {
          "id": "database.py#block11",
          "name": "Print query output and run the entry point",
          "start": 63,
          "end": 67,
          "highlight": [
            [
              63,
              67
            ]
          ],
          "domain": "Connect Python and execute SQL",
          "kind": "code",
          "comment": "Print query output and run the entry point"
        }
      ]
    },
    "test_database.py": {
      "primary": "Verify the project",
      "layer": "Testing",
      "blocks": [
        {
          "id": "test_database.py#block1",
          "name": "Prepare independent database tests",
          "start": 1,
          "end": 7,
          "highlight": [
            [
              1,
              7
            ]
          ],
          "domain": "Verify the project",
          "kind": "code",
          "comment": "Prepare independent database tests"
        },
        {
          "id": "test_database.py#block2",
          "name": "Initialize a fresh fixture for each test",
          "start": 8,
          "end": 12,
          "highlight": [
            [
              8,
              12
            ]
          ],
          "domain": "Verify the project",
          "kind": "code",
          "comment": "Initialize a fresh fixture for each test"
        },
        {
          "id": "test_database.py#block3",
          "name": "Verify employee rows and columns",
          "start": 13,
          "end": 18,
          "highlight": [
            [
              13,
              18
            ]
          ],
          "domain": "Verify the project",
          "kind": "code",
          "comment": "Verify employee rows and columns"
        },
        {
          "id": "test_database.py#block4",
          "name": "Verify the join and filter",
          "start": 19,
          "end": 24,
          "highlight": [
            [
              19,
              24
            ]
          ],
          "domain": "Verify the project",
          "kind": "code",
          "comment": "Verify the join and filter"
        },
        {
          "id": "test_database.py#block5",
          "name": "Verify average salaries",
          "start": 25,
          "end": 30,
          "highlight": [
            [
              25,
              30
            ]
          ],
          "domain": "Verify the project",
          "kind": "code",
          "comment": "Verify average salaries"
        },
        {
          "id": "test_database.py#block6",
          "name": "Reject accidental reinitialization",
          "start": 31,
          "end": 34,
          "highlight": [
            [
              31,
              34
            ]
          ],
          "domain": "Verify the project",
          "kind": "code",
          "comment": "Reject accidental reinitialization"
        },
        {
          "id": "test_database.py#block7",
          "name": "Reject missing databases and unknown queries",
          "start": 35,
          "end": 42,
          "highlight": [
            [
              35,
              42
            ]
          ],
          "domain": "Verify the project",
          "kind": "code",
          "comment": "Reject missing databases and unknown queries"
        }
      ]
    }
  },
  "phases": [
    {
      "name": "01 · Workspace setup",
      "ids": []
    },
    {
      "name": "02 · Create the database",
      "ids": [
        "schema.sql#block1",
        "schema.sql#block2",
        "seed.sql#block1",
        "seed.sql#block2"
      ]
    },
    {
      "name": "03 · Connect Python and execute SQL",
      "ids": [
        "database.py#block1",
        "database.py#block2",
        "database.py#block3",
        "database.py#block4",
        "database.py#block5",
        "database.py#block6",
        "database.py#block7",
        "database.py#block8",
        "database.py#block9",
        "database.py#block10",
        "database.py#block11"
      ]
    },
    {
      "name": "04 · Verify the project",
      "ids": [
        "test_database.py#block1",
        "test_database.py#block2",
        "test_database.py#block3",
        "test_database.py#block4",
        "test_database.py#block5",
        "test_database.py#block6",
        "test_database.py#block7"
      ]
    }
  ],
  "sections": [
    [
      "Build",
      [
        "Workspace setup",
        "Create the database",
        "Connect Python and execute SQL"
      ]
    ],
    [
      "Verify",
      [
        "Verify the project"
      ]
    ]
  ],
  "events": [
    {
      "id": "step:1",
      "kind": "setup",
      "title": "Locate your workspace",
      "path": null,
      "blockId": null,
      "phase": "01 · Workspace setup",
      "snapshot": null,
      "command": "pwd",
      "output": "Expected: your current practice directory."
    },
    {
      "id": "step:2",
      "kind": "setup",
      "title": "Create the project directory",
      "path": null,
      "blockId": null,
      "phase": "01 · Workspace setup",
      "snapshot": null,
      "command": "mkdir -p agentic-text-to-sql-01-database-setup",
      "output": "Expected: project directory created.",
      "root": true
    },
    {
      "id": "step:3",
      "kind": "setup",
      "title": "Enter the project directory",
      "path": null,
      "blockId": null,
      "phase": "01 · Workspace setup",
      "snapshot": null,
      "command": "cd agentic-text-to-sql-01-database-setup",
      "output": "Expected: working directory changed."
    },
    {
      "id": "step:4",
      "kind": "setup",
      "title": "Confirm Python",
      "path": null,
      "blockId": null,
      "phase": "01 · Workspace setup",
      "snapshot": null,
      "command": "python --version",
      "output": "Expected: Python 3.12.x (tested on 3.12)."
    },
    {
      "id": "step:5",
      "kind": "setup",
      "title": "Inspect the empty folder",
      "path": null,
      "blockId": null,
      "phase": "01 · Workspace setup",
      "snapshot": null,
      "command": "ls",
      "output": "Expected: no files yet."
    },
    {
      "id": "file:schema.sql",
      "kind": "file",
      "title": "Create schema.sql",
      "path": "schema.sql",
      "blockId": null,
      "phase": "02 · Create the database",
      "snapshot": "",
      "command": "touch schema.sql",
      "output": "Expected: empty schema.sql created."
    },
    {
      "id": "step:7",
      "kind": "block",
      "title": "Define departments",
      "path": "schema.sql",
      "blockId": "schema.sql#block1",
      "phase": "02 · Create the database",
      "snapshot": "CREATE TABLE departments (\n    id INTEGER PRIMARY KEY,\n    name TEXT NOT NULL UNIQUE\n);\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:8",
      "kind": "block",
      "title": "Define employees",
      "path": "schema.sql",
      "blockId": "schema.sql#block2",
      "phase": "02 · Create the database",
      "snapshot": "CREATE TABLE departments (\n    id INTEGER PRIMARY KEY,\n    name TEXT NOT NULL UNIQUE\n);\nCREATE TABLE employees (\n    id INTEGER PRIMARY KEY,\n    name TEXT NOT NULL,\n    department_id INTEGER NOT NULL REFERENCES departments(id),\n    salary INTEGER NOT NULL CHECK (salary >= 0)\n);\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:seed.sql",
      "kind": "file",
      "title": "Create seed.sql",
      "path": "seed.sql",
      "blockId": null,
      "phase": "02 · Create the database",
      "snapshot": "",
      "command": "touch seed.sql",
      "output": "Expected: empty seed.sql created."
    },
    {
      "id": "step:10",
      "kind": "block",
      "title": "Insert departments",
      "path": "seed.sql",
      "blockId": "seed.sql#block1",
      "phase": "02 · Create the database",
      "snapshot": "INSERT INTO departments VALUES\n    (1, 'Engineering'),\n    (2, 'Operations');\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:11",
      "kind": "block",
      "title": "Insert employees",
      "path": "seed.sql",
      "blockId": "seed.sql#block2",
      "phase": "02 · Create the database",
      "snapshot": "INSERT INTO departments VALUES\n    (1, 'Engineering'),\n    (2, 'Operations');\nINSERT INTO employees VALUES\n    (101, 'Maya', 1, 95000),\n    (102, 'Leo', 1, 82000),\n    (103, 'Nina', 2, 72000),\n    (104, 'Sam', 2, 68000);\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:12",
      "kind": "setup",
      "title": "Read the schema file",
      "path": null,
      "blockId": null,
      "phase": "02 · Create the database",
      "snapshot": null,
      "command": "cat schema.sql",
      "output": "Expected:\nCREATE TABLE departments (\n    id INTEGER PRIMARY KEY,\n    name TEXT NOT NULL UNIQUE\n);\nCREATE TABLE employees (\n    id INTEGER PRIMARY KEY,\n    name TEXT NOT NULL,\n    department_id INTEGER NOT NULL REFERENCES departments(id),\n    salary INTEGER NOT NULL CHECK (salary >= 0)\n);"
    },
    {
      "id": "file:database.py",
      "kind": "file",
      "title": "Create database.py",
      "path": "database.py",
      "blockId": null,
      "phase": "03 · Connect Python and execute SQL",
      "snapshot": "",
      "command": "touch database.py",
      "output": "Expected: empty database.py created."
    },
    {
      "id": "step:14",
      "kind": "block",
      "title": "Import standard library tools",
      "path": "database.py",
      "blockId": "database.py#block1",
      "phase": "03 · Connect Python and execute SQL",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nfrom contextlib import closing\nfrom pathlib import Path\n\nHERE = Path(__file__).resolve().parent\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:15",
      "kind": "block",
      "title": "Define the approved employee query",
      "path": "database.py",
      "blockId": "database.py#block2",
      "phase": "03 · Connect Python and execute SQL",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nfrom contextlib import closing\nfrom pathlib import Path\n\nHERE = Path(__file__).resolve().parent\n\nQUERIES = {\n    \"employees\": (\n        \"SELECT id, name, salary FROM employees ORDER BY id\",\n        (),\n    ),\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:16",
      "kind": "block",
      "title": "Add a department filter",
      "path": "database.py",
      "blockId": "database.py#block3",
      "phase": "03 · Connect Python and execute SQL",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nfrom contextlib import closing\nfrom pathlib import Path\n\nHERE = Path(__file__).resolve().parent\n\nQUERIES = {\n    \"employees\": (\n        \"SELECT id, name, salary FROM employees ORDER BY id\",\n        (),\n    ),\n    \"department\": (\n        \"SELECT e.name, d.name AS department FROM employees e \"\n        \"JOIN departments d ON e.department_id = d.id \"\n        \"WHERE d.name = ? ORDER BY e.id\",\n        (\"Engineering\",),\n    ),\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:17",
      "kind": "block",
      "title": "Add the salary aggregate",
      "path": "database.py",
      "blockId": "database.py#block4",
      "phase": "03 · Connect Python and execute SQL",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nfrom contextlib import closing\nfrom pathlib import Path\n\nHERE = Path(__file__).resolve().parent\n\nQUERIES = {\n    \"employees\": (\n        \"SELECT id, name, salary FROM employees ORDER BY id\",\n        (),\n    ),\n    \"department\": (\n        \"SELECT e.name, d.name AS department FROM employees e \"\n        \"JOIN departments d ON e.department_id = d.id \"\n        \"WHERE d.name = ? ORDER BY e.id\",\n        (\"Engineering\",),\n    ),\n    \"average\": (\n        \"SELECT d.name AS department, AVG(e.salary) AS average_salary \"\n        \"FROM employees e JOIN departments d ON e.department_id = d.id \"\n        \"GROUP BY d.id, d.name ORDER BY d.id\",\n        (),\n    ),\n}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:18",
      "kind": "block",
      "title": "Open a new database for initialization",
      "path": "database.py",
      "blockId": "database.py#block5",
      "phase": "03 · Connect Python and execute SQL",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nfrom contextlib import closing\nfrom pathlib import Path\n\nHERE = Path(__file__).resolve().parent\n\nQUERIES = {\n    \"employees\": (\n        \"SELECT id, name, salary FROM employees ORDER BY id\",\n        (),\n    ),\n    \"department\": (\n        \"SELECT e.name, d.name AS department FROM employees e \"\n        \"JOIN departments d ON e.department_id = d.id \"\n        \"WHERE d.name = ? ORDER BY e.id\",\n        (\"Engineering\",),\n    ),\n    \"average\": (\n        \"SELECT d.name AS department, AVG(e.salary) AS average_salary \"\n        \"FROM employees e JOIN departments d ON e.department_id = d.id \"\n        \"GROUP BY d.id, d.name ORDER BY d.id\",\n        (),\n    ),\n}\n\ndef initialize(path: Path):\n    if path.exists():\n        raise FileExistsError(\"Choose a new database filename.\")\n    with closing(sqlite3.connect(path)) as connection:\n        connection.execute(\"PRAGMA foreign_keys = ON\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:19",
      "kind": "block",
      "title": "Execute schema and seed together",
      "path": "database.py",
      "blockId": "database.py#block6",
      "phase": "03 · Connect Python and execute SQL",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nfrom contextlib import closing\nfrom pathlib import Path\n\nHERE = Path(__file__).resolve().parent\n\nQUERIES = {\n    \"employees\": (\n        \"SELECT id, name, salary FROM employees ORDER BY id\",\n        (),\n    ),\n    \"department\": (\n        \"SELECT e.name, d.name AS department FROM employees e \"\n        \"JOIN departments d ON e.department_id = d.id \"\n        \"WHERE d.name = ? ORDER BY e.id\",\n        (\"Engineering\",),\n    ),\n    \"average\": (\n        \"SELECT d.name AS department, AVG(e.salary) AS average_salary \"\n        \"FROM employees e JOIN departments d ON e.department_id = d.id \"\n        \"GROUP BY d.id, d.name ORDER BY d.id\",\n        (),\n    ),\n}\n\ndef initialize(path: Path):\n    if path.exists():\n        raise FileExistsError(\"Choose a new database filename.\")\n    with closing(sqlite3.connect(path)) as connection:\n        connection.execute(\"PRAGMA foreign_keys = ON\")\n        script = (HERE / \"schema.sql\").read_text(encoding=\"utf-8\")\n        script += (HERE / \"seed.sql\").read_text(encoding=\"utf-8\")\n        connection.executescript(\"BEGIN;\\n\" + script + \"COMMIT;\")\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:20",
      "kind": "block",
      "title": "Open an existing database read-only",
      "path": "database.py",
      "blockId": "database.py#block7",
      "phase": "03 · Connect Python and execute SQL",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nfrom contextlib import closing\nfrom pathlib import Path\n\nHERE = Path(__file__).resolve().parent\n\nQUERIES = {\n    \"employees\": (\n        \"SELECT id, name, salary FROM employees ORDER BY id\",\n        (),\n    ),\n    \"department\": (\n        \"SELECT e.name, d.name AS department FROM employees e \"\n        \"JOIN departments d ON e.department_id = d.id \"\n        \"WHERE d.name = ? ORDER BY e.id\",\n        (\"Engineering\",),\n    ),\n    \"average\": (\n        \"SELECT d.name AS department, AVG(e.salary) AS average_salary \"\n        \"FROM employees e JOIN departments d ON e.department_id = d.id \"\n        \"GROUP BY d.id, d.name ORDER BY d.id\",\n        (),\n    ),\n}\n\ndef initialize(path: Path):\n    if path.exists():\n        raise FileExistsError(\"Choose a new database filename.\")\n    with closing(sqlite3.connect(path)) as connection:\n        connection.execute(\"PRAGMA foreign_keys = ON\")\n        script = (HERE / \"schema.sql\").read_text(encoding=\"utf-8\")\n        script += (HERE / \"seed.sql\").read_text(encoding=\"utf-8\")\n        connection.executescript(\"BEGIN;\\n\" + script + \"COMMIT;\")\n\n\ndef query(path: Path, name: str):\n    statement, values = QUERIES[name]\n    uri = path.resolve().as_uri() + \"?mode=ro\"\n    connection = sqlite3.connect(uri, uri=True)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:21",
      "kind": "block",
      "title": "Execute and return rows",
      "path": "database.py",
      "blockId": "database.py#block8",
      "phase": "03 · Connect Python and execute SQL",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nfrom contextlib import closing\nfrom pathlib import Path\n\nHERE = Path(__file__).resolve().parent\n\nQUERIES = {\n    \"employees\": (\n        \"SELECT id, name, salary FROM employees ORDER BY id\",\n        (),\n    ),\n    \"department\": (\n        \"SELECT e.name, d.name AS department FROM employees e \"\n        \"JOIN departments d ON e.department_id = d.id \"\n        \"WHERE d.name = ? ORDER BY e.id\",\n        (\"Engineering\",),\n    ),\n    \"average\": (\n        \"SELECT d.name AS department, AVG(e.salary) AS average_salary \"\n        \"FROM employees e JOIN departments d ON e.department_id = d.id \"\n        \"GROUP BY d.id, d.name ORDER BY d.id\",\n        (),\n    ),\n}\n\ndef initialize(path: Path):\n    if path.exists():\n        raise FileExistsError(\"Choose a new database filename.\")\n    with closing(sqlite3.connect(path)) as connection:\n        connection.execute(\"PRAGMA foreign_keys = ON\")\n        script = (HERE / \"schema.sql\").read_text(encoding=\"utf-8\")\n        script += (HERE / \"seed.sql\").read_text(encoding=\"utf-8\")\n        connection.executescript(\"BEGIN;\\n\" + script + \"COMMIT;\")\n\n\ndef query(path: Path, name: str):\n    statement, values = QUERIES[name]\n    uri = path.resolve().as_uri() + \"?mode=ro\"\n    connection = sqlite3.connect(uri, uri=True)\n    try:\n        cursor = connection.execute(statement, values)\n        columns = [column[0] for column in cursor.description]\n        rows = cursor.fetchall()\n        return {\"columns\": columns, \"rows\": rows}\n    finally:\n        connection.close()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:22",
      "kind": "block",
      "title": "Create command-line options",
      "path": "database.py",
      "blockId": "database.py#block9",
      "phase": "03 · Connect Python and execute SQL",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nfrom contextlib import closing\nfrom pathlib import Path\n\nHERE = Path(__file__).resolve().parent\n\nQUERIES = {\n    \"employees\": (\n        \"SELECT id, name, salary FROM employees ORDER BY id\",\n        (),\n    ),\n    \"department\": (\n        \"SELECT e.name, d.name AS department FROM employees e \"\n        \"JOIN departments d ON e.department_id = d.id \"\n        \"WHERE d.name = ? ORDER BY e.id\",\n        (\"Engineering\",),\n    ),\n    \"average\": (\n        \"SELECT d.name AS department, AVG(e.salary) AS average_salary \"\n        \"FROM employees e JOIN departments d ON e.department_id = d.id \"\n        \"GROUP BY d.id, d.name ORDER BY d.id\",\n        (),\n    ),\n}\n\ndef initialize(path: Path):\n    if path.exists():\n        raise FileExistsError(\"Choose a new database filename.\")\n    with closing(sqlite3.connect(path)) as connection:\n        connection.execute(\"PRAGMA foreign_keys = ON\")\n        script = (HERE / \"schema.sql\").read_text(encoding=\"utf-8\")\n        script += (HERE / \"seed.sql\").read_text(encoding=\"utf-8\")\n        connection.executescript(\"BEGIN;\\n\" + script + \"COMMIT;\")\n\n\ndef query(path: Path, name: str):\n    statement, values = QUERIES[name]\n    uri = path.resolve().as_uri() + \"?mode=ro\"\n    connection = sqlite3.connect(uri, uri=True)\n    try:\n        cursor = connection.execute(statement, values)\n        columns = [column[0] for column in cursor.description]\n        rows = cursor.fetchall()\n        return {\"columns\": columns, \"rows\": rows}\n    finally:\n        connection.close()\n\ndef main():\n    parser = argparse.ArgumentParser()\n    parser.add_argument(\"action\", choices=[\"init\", \"query\"])\n    parser.add_argument(\"database\", type=Path)\n    parser.add_argument(\"name\", nargs=\"?\", choices=QUERIES)\n    args = parser.parse_args()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:23",
      "kind": "block",
      "title": "Dispatch the chosen command",
      "path": "database.py",
      "blockId": "database.py#block10",
      "phase": "03 · Connect Python and execute SQL",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nfrom contextlib import closing\nfrom pathlib import Path\n\nHERE = Path(__file__).resolve().parent\n\nQUERIES = {\n    \"employees\": (\n        \"SELECT id, name, salary FROM employees ORDER BY id\",\n        (),\n    ),\n    \"department\": (\n        \"SELECT e.name, d.name AS department FROM employees e \"\n        \"JOIN departments d ON e.department_id = d.id \"\n        \"WHERE d.name = ? ORDER BY e.id\",\n        (\"Engineering\",),\n    ),\n    \"average\": (\n        \"SELECT d.name AS department, AVG(e.salary) AS average_salary \"\n        \"FROM employees e JOIN departments d ON e.department_id = d.id \"\n        \"GROUP BY d.id, d.name ORDER BY d.id\",\n        (),\n    ),\n}\n\ndef initialize(path: Path):\n    if path.exists():\n        raise FileExistsError(\"Choose a new database filename.\")\n    with closing(sqlite3.connect(path)) as connection:\n        connection.execute(\"PRAGMA foreign_keys = ON\")\n        script = (HERE / \"schema.sql\").read_text(encoding=\"utf-8\")\n        script += (HERE / \"seed.sql\").read_text(encoding=\"utf-8\")\n        connection.executescript(\"BEGIN;\\n\" + script + \"COMMIT;\")\n\n\ndef query(path: Path, name: str):\n    statement, values = QUERIES[name]\n    uri = path.resolve().as_uri() + \"?mode=ro\"\n    connection = sqlite3.connect(uri, uri=True)\n    try:\n        cursor = connection.execute(statement, values)\n        columns = [column[0] for column in cursor.description]\n        rows = cursor.fetchall()\n        return {\"columns\": columns, \"rows\": rows}\n    finally:\n        connection.close()\n\ndef main():\n    parser = argparse.ArgumentParser()\n    parser.add_argument(\"action\", choices=[\"init\", \"query\"])\n    parser.add_argument(\"database\", type=Path)\n    parser.add_argument(\"name\", nargs=\"?\", choices=QUERIES)\n    args = parser.parse_args()\n    if args.action == \"init\":\n        if args.name is not None:\n            parser.error(\"init does not take a query name\")\n        initialize(args.database)\n        print(\"Database initialized.\")\n    elif args.name is None:\n        parser.error(\"query requires a name\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:24",
      "kind": "block",
      "title": "Print query output and run the entry point",
      "path": "database.py",
      "blockId": "database.py#block11",
      "phase": "03 · Connect Python and execute SQL",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nfrom contextlib import closing\nfrom pathlib import Path\n\nHERE = Path(__file__).resolve().parent\n\nQUERIES = {\n    \"employees\": (\n        \"SELECT id, name, salary FROM employees ORDER BY id\",\n        (),\n    ),\n    \"department\": (\n        \"SELECT e.name, d.name AS department FROM employees e \"\n        \"JOIN departments d ON e.department_id = d.id \"\n        \"WHERE d.name = ? ORDER BY e.id\",\n        (\"Engineering\",),\n    ),\n    \"average\": (\n        \"SELECT d.name AS department, AVG(e.salary) AS average_salary \"\n        \"FROM employees e JOIN departments d ON e.department_id = d.id \"\n        \"GROUP BY d.id, d.name ORDER BY d.id\",\n        (),\n    ),\n}\n\ndef initialize(path: Path):\n    if path.exists():\n        raise FileExistsError(\"Choose a new database filename.\")\n    with closing(sqlite3.connect(path)) as connection:\n        connection.execute(\"PRAGMA foreign_keys = ON\")\n        script = (HERE / \"schema.sql\").read_text(encoding=\"utf-8\")\n        script += (HERE / \"seed.sql\").read_text(encoding=\"utf-8\")\n        connection.executescript(\"BEGIN;\\n\" + script + \"COMMIT;\")\n\n\ndef query(path: Path, name: str):\n    statement, values = QUERIES[name]\n    uri = path.resolve().as_uri() + \"?mode=ro\"\n    connection = sqlite3.connect(uri, uri=True)\n    try:\n        cursor = connection.execute(statement, values)\n        columns = [column[0] for column in cursor.description]\n        rows = cursor.fetchall()\n        return {\"columns\": columns, \"rows\": rows}\n    finally:\n        connection.close()\n\ndef main():\n    parser = argparse.ArgumentParser()\n    parser.add_argument(\"action\", choices=[\"init\", \"query\"])\n    parser.add_argument(\"database\", type=Path)\n    parser.add_argument(\"name\", nargs=\"?\", choices=QUERIES)\n    args = parser.parse_args()\n    if args.action == \"init\":\n        if args.name is not None:\n            parser.error(\"init does not take a query name\")\n        initialize(args.database)\n        print(\"Database initialized.\")\n    elif args.name is None:\n        parser.error(\"query requires a name\")\n    else:\n        print(json.dumps(query(args.database, args.name)))\n\nif __name__ == \"__main__\":\n    main()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:25",
      "kind": "setup",
      "title": "Inspect the project files",
      "path": null,
      "blockId": null,
      "phase": "03 · Connect Python and execute SQL",
      "snapshot": null,
      "command": "find . -maxdepth 1 -type f",
      "output": "Expected file paths:\n./schema.sql\n./seed.sql\n./database.py"
    },
    {
      "id": "step:26",
      "kind": "setup",
      "title": "Initialize the SQLite database",
      "path": null,
      "blockId": null,
      "phase": "03 · Connect Python and execute SQL",
      "snapshot": null,
      "command": "python database.py init sample.db",
      "output": "Verified: Database initialized."
    },
    {
      "id": "step:27",
      "kind": "setup",
      "title": "Read employee records",
      "path": null,
      "blockId": null,
      "phase": "03 · Connect Python and execute SQL",
      "snapshot": null,
      "command": "python database.py query sample.db employees",
      "output": "Verified stdout:\n{\"columns\": [\"id\", \"name\", \"salary\"], \"rows\": [[101, \"Maya\", 95000], [102, \"Leo\", 82000], [103, \"Nina\", 72000], [104, \"Sam\", 68000]]}"
    },
    {
      "id": "step:28",
      "kind": "setup",
      "title": "Filter by department",
      "path": null,
      "blockId": null,
      "phase": "03 · Connect Python and execute SQL",
      "snapshot": null,
      "command": "python database.py query sample.db department",
      "output": "Verified stdout:\n{\"columns\": [\"name\", \"department\"], \"rows\": [[\"Maya\", \"Engineering\"], [\"Leo\", \"Engineering\"]]}"
    },
    {
      "id": "step:29",
      "kind": "setup",
      "title": "Calculate department averages",
      "path": null,
      "blockId": null,
      "phase": "03 · Connect Python and execute SQL",
      "snapshot": null,
      "command": "python database.py query sample.db average",
      "output": "Verified stdout:\n{\"columns\": [\"department\", \"average_salary\"], \"rows\": [[\"Engineering\", 88500.0], [\"Operations\", 70000.0]]}"
    },
    {
      "id": "file:test_database.py",
      "kind": "file",
      "title": "Create test_database.py",
      "path": "test_database.py",
      "blockId": null,
      "phase": "04 · Verify the project",
      "snapshot": "",
      "command": "touch test_database.py",
      "output": "Expected: empty test_database.py created."
    },
    {
      "id": "step:31",
      "kind": "block",
      "title": "Prepare independent database tests",
      "path": "test_database.py",
      "blockId": "test_database.py#block1",
      "phase": "04 · Verify the project",
      "snapshot": "import sqlite3\nimport tempfile\nimport unittest\nfrom pathlib import Path\nfrom database import initialize, query\n\nclass DatabaseTests(unittest.TestCase):\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:32",
      "kind": "block",
      "title": "Initialize a fresh fixture for each test",
      "path": "test_database.py",
      "blockId": "test_database.py#block2",
      "phase": "04 · Verify the project",
      "snapshot": "import sqlite3\nimport tempfile\nimport unittest\nfrom pathlib import Path\nfrom database import initialize, query\n\nclass DatabaseTests(unittest.TestCase):\n    def setUp(self):\n        self.temp = tempfile.TemporaryDirectory()\n        self.addCleanup(self.temp.cleanup)\n        self.path = Path(self.temp.name) / \"test.db\"\n        initialize(self.path)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:33",
      "kind": "block",
      "title": "Verify employee rows and columns",
      "path": "test_database.py",
      "blockId": "test_database.py#block3",
      "phase": "04 · Verify the project",
      "snapshot": "import sqlite3\nimport tempfile\nimport unittest\nfrom pathlib import Path\nfrom database import initialize, query\n\nclass DatabaseTests(unittest.TestCase):\n    def setUp(self):\n        self.temp = tempfile.TemporaryDirectory()\n        self.addCleanup(self.temp.cleanup)\n        self.path = Path(self.temp.name) / \"test.db\"\n        initialize(self.path)\n\n    def test_employees(self):\n        result = query(self.path, \"employees\")\n        self.assertEqual(result[\"columns\"], [\"id\", \"name\", \"salary\"])\n        self.assertEqual(len(result[\"rows\"]), 4)\n        self.assertEqual(result[\"rows\"][0], (101, \"Maya\", 95000))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:34",
      "kind": "block",
      "title": "Verify the join and filter",
      "path": "test_database.py",
      "blockId": "test_database.py#block4",
      "phase": "04 · Verify the project",
      "snapshot": "import sqlite3\nimport tempfile\nimport unittest\nfrom pathlib import Path\nfrom database import initialize, query\n\nclass DatabaseTests(unittest.TestCase):\n    def setUp(self):\n        self.temp = tempfile.TemporaryDirectory()\n        self.addCleanup(self.temp.cleanup)\n        self.path = Path(self.temp.name) / \"test.db\"\n        initialize(self.path)\n\n    def test_employees(self):\n        result = query(self.path, \"employees\")\n        self.assertEqual(result[\"columns\"], [\"id\", \"name\", \"salary\"])\n        self.assertEqual(len(result[\"rows\"]), 4)\n        self.assertEqual(result[\"rows\"][0], (101, \"Maya\", 95000))\n\n    def test_department(self):\n        result = query(self.path, \"department\")\n        self.assertEqual(result[\"rows\"], [\n            (\"Maya\", \"Engineering\"), (\"Leo\", \"Engineering\")\n        ])\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:35",
      "kind": "block",
      "title": "Verify average salaries",
      "path": "test_database.py",
      "blockId": "test_database.py#block5",
      "phase": "04 · Verify the project",
      "snapshot": "import sqlite3\nimport tempfile\nimport unittest\nfrom pathlib import Path\nfrom database import initialize, query\n\nclass DatabaseTests(unittest.TestCase):\n    def setUp(self):\n        self.temp = tempfile.TemporaryDirectory()\n        self.addCleanup(self.temp.cleanup)\n        self.path = Path(self.temp.name) / \"test.db\"\n        initialize(self.path)\n\n    def test_employees(self):\n        result = query(self.path, \"employees\")\n        self.assertEqual(result[\"columns\"], [\"id\", \"name\", \"salary\"])\n        self.assertEqual(len(result[\"rows\"]), 4)\n        self.assertEqual(result[\"rows\"][0], (101, \"Maya\", 95000))\n\n    def test_department(self):\n        result = query(self.path, \"department\")\n        self.assertEqual(result[\"rows\"], [\n            (\"Maya\", \"Engineering\"), (\"Leo\", \"Engineering\")\n        ])\n\n    def test_average(self):\n        result = query(self.path, \"average\")\n        self.assertEqual(result[\"rows\"], [\n            (\"Engineering\", 88500.0), (\"Operations\", 70000.0)\n        ])\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:36",
      "kind": "block",
      "title": "Reject accidental reinitialization",
      "path": "test_database.py",
      "blockId": "test_database.py#block6",
      "phase": "04 · Verify the project",
      "snapshot": "import sqlite3\nimport tempfile\nimport unittest\nfrom pathlib import Path\nfrom database import initialize, query\n\nclass DatabaseTests(unittest.TestCase):\n    def setUp(self):\n        self.temp = tempfile.TemporaryDirectory()\n        self.addCleanup(self.temp.cleanup)\n        self.path = Path(self.temp.name) / \"test.db\"\n        initialize(self.path)\n\n    def test_employees(self):\n        result = query(self.path, \"employees\")\n        self.assertEqual(result[\"columns\"], [\"id\", \"name\", \"salary\"])\n        self.assertEqual(len(result[\"rows\"]), 4)\n        self.assertEqual(result[\"rows\"][0], (101, \"Maya\", 95000))\n\n    def test_department(self):\n        result = query(self.path, \"department\")\n        self.assertEqual(result[\"rows\"], [\n            (\"Maya\", \"Engineering\"), (\"Leo\", \"Engineering\")\n        ])\n\n    def test_average(self):\n        result = query(self.path, \"average\")\n        self.assertEqual(result[\"rows\"], [\n            (\"Engineering\", 88500.0), (\"Operations\", 70000.0)\n        ])\n\n    def test_existing_file(self):\n        with self.assertRaises(FileExistsError):\n            initialize(self.path)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:37",
      "kind": "block",
      "title": "Reject missing databases and unknown queries",
      "path": "test_database.py",
      "blockId": "test_database.py#block7",
      "phase": "04 · Verify the project",
      "snapshot": "import sqlite3\nimport tempfile\nimport unittest\nfrom pathlib import Path\nfrom database import initialize, query\n\nclass DatabaseTests(unittest.TestCase):\n    def setUp(self):\n        self.temp = tempfile.TemporaryDirectory()\n        self.addCleanup(self.temp.cleanup)\n        self.path = Path(self.temp.name) / \"test.db\"\n        initialize(self.path)\n\n    def test_employees(self):\n        result = query(self.path, \"employees\")\n        self.assertEqual(result[\"columns\"], [\"id\", \"name\", \"salary\"])\n        self.assertEqual(len(result[\"rows\"]), 4)\n        self.assertEqual(result[\"rows\"][0], (101, \"Maya\", 95000))\n\n    def test_department(self):\n        result = query(self.path, \"department\")\n        self.assertEqual(result[\"rows\"], [\n            (\"Maya\", \"Engineering\"), (\"Leo\", \"Engineering\")\n        ])\n\n    def test_average(self):\n        result = query(self.path, \"average\")\n        self.assertEqual(result[\"rows\"], [\n            (\"Engineering\", 88500.0), (\"Operations\", 70000.0)\n        ])\n\n    def test_existing_file(self):\n        with self.assertRaises(FileExistsError):\n            initialize(self.path)\n\n    def test_missing_file(self):\n        with self.assertRaises(sqlite3.OperationalError):\n            query(Path(self.temp.name) / \"absent.db\", \"employees\")\n\n    def test_unknown_query(self):\n        with self.assertRaises(KeyError):\n            query(self.path, \"unapproved\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:38",
      "kind": "setup",
      "title": "Run the real automated tests",
      "path": null,
      "blockId": null,
      "phase": "04 · Verify the project",
      "snapshot": null,
      "command": "python -m unittest discover -v",
      "output": "Verified:\ntest_average (test_database.DatabaseTests.test_average) ... ok\ntest_department (test_database.DatabaseTests.test_department) ... ok\ntest_employees (test_database.DatabaseTests.test_employees) ... ok\ntest_existing_file (test_database.DatabaseTests.test_existing_file) ... ok\ntest_missing_file (test_database.DatabaseTests.test_missing_file) ... ok\ntest_unknown_query (test_database.DatabaseTests.test_unknown_query) ... ok\n\n----------------------------------------------------------------------\nRan 6 tests in 0.014s\n\nOK"
    },
    {
      "id": "step:39",
      "kind": "result",
      "title": "Inspect the completed database interaction",
      "path": null,
      "blockId": null,
      "phase": "05 · Final output",
      "snapshot": null,
      "command": null,
      "output": null
    },
    {
      "id": "step:40",
      "kind": "review",
      "title": "Learning and confidence checklist",
      "path": null,
      "blockId": null,
      "phase": "06 · Learning review",
      "snapshot": null,
      "command": null,
      "output": null
    }
  ],
  "edges": [
    {
      "from": "schema.sql#block2",
      "to": "schema.sql#block1",
      "evidence": "employees.department_id REFERENCES departments(id)."
    },
    {
      "from": "seed.sql#block1",
      "to": "schema.sql#block1",
      "evidence": "INSERT targets departments."
    },
    {
      "from": "seed.sql#block2",
      "to": "schema.sql#block2",
      "evidence": "INSERT targets employees."
    },
    {
      "from": "database.py#block6",
      "to": "schema.sql#block1",
      "evidence": "Reads schema.sql."
    },
    {
      "from": "database.py#block6",
      "to": "seed.sql#block2",
      "evidence": "Reads seed.sql."
    },
    {
      "from": "database.py#block7",
      "to": "database.py#block2",
      "evidence": "Looks up QUERIES by name."
    },
    {
      "from": "database.py#block3",
      "to": "schema.sql#block2",
      "evidence": "Uses employees and department_id."
    },
    {
      "from": "database.py#block3",
      "to": "schema.sql#block1",
      "evidence": "Joins departments on its id."
    },
    {
      "from": "database.py#block8",
      "to": "database.py#block7",
      "evidence": "Uses the read-only connection and selected statement."
    },
    {
      "from": "test_database.py#block1",
      "to": "database.py#block5",
      "evidence": "Imports initialize."
    },
    {
      "from": "test_database.py#block1",
      "to": "database.py#block7",
      "evidence": "Imports query."
    }
  ],
  "replayVersion": 2,
  "previousReplayEvents": [
    "step:1",
    "step:2",
    "step:3",
    "step:4",
    "step:5",
    "file:schema.sql",
    "step:7",
    "step:8",
    "file:seed.sql",
    "step:10",
    "step:11",
    "step:12",
    "file:database.py",
    "step:14",
    "step:15",
    "step:16",
    "step:17",
    "step:18",
    "step:19",
    "step:20",
    "step:21",
    "step:22",
    "step:23",
    "step:24",
    "step:25",
    "step:26",
    "step:27",
    "step:28",
    "step:29",
    "file:test_database.py",
    "step:31",
    "step:32",
    "step:33",
    "step:34",
    "step:35",
    "step:36",
    "step:37",
    "step:38",
    "step:39",
    "step:40"
  ],
  "legacyReplayEvents": {},
  "legacyIdMap": {}
};
