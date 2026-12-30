globalThis.MINI_PROJECT = {
  "title": "Database Setup and SQL Execution using Python",
  "projectId": "agentic-text-to-sql-01-database-setup",
  "stack": "Python 3.12 · SQLite · SQL · unittest",
  "files": [
    "schema.sql",
    "seed.sql",
    "database.py",
    "test_database.py"
  ],
  "intro": {
    "id": 0,
    "title": "Introduction — build a database foundation",
    "phase": "Before you write code",
    "path": null,
    "snapshot": null,
    "highlight": [],
    "goal": "Build a fictional employee database with Python and SQLite, initialize related tables, then run three approved SQL examples through a read-only connection. This is the foundation for a later agent that must query real data reliably.",
    "mentor": [
      "Build a fictional employee database with Python and SQLite, initialize related tables, then run three approved SQL examples through a read-only connection. This is the foundation for a later agent that must query real data reliably.",
      "Basic Python syntax is helpful. Use Python 3.12 and Bash or Git Bash on your machine; no package installation, model API, or external database server is required. The browser is a teaching replay with captured SQLite outputs, not a live Python runtime."
    ],
    "check": "Why build database execution before adding an LLM?",
    "links": [],
    "command": null,
    "output": null,
    "overview": {
      "headline": "Database Setup and SQL Execution using Python",
      "description": "Build a fictional employee database with Python and SQLite, initialize related tables, then run three approved SQL examples through a read-only connection. This is the foundation for a later agent that must query real data reliably.",
      "flow": [
        {
          "label": "Schema + seed",
          "detail": "2 related tables"
        },
        {
          "label": "Python sqlite3",
          "detail": "Initialize sample.db"
        },
        {
          "label": "Approved SQL",
          "detail": "SELECT, JOIN, AVG"
        },
        {
          "label": "Query result",
          "detail": "Columns + rows"
        }
      ],
      "examples": [
        {
          "request": "python database.py query sample.db employees",
          "status": "Exit 0",
          "body": "{\"columns\": [\"id\", \"name\", \"salary\"], \"rows\": [[101, \"Maya\", 95000], [102, \"Leo\", 82000], [103, \"Nina\", 72000], [104, \"Sam\", 68000]]}"
        },
        {
          "request": "python database.py query sample.db department",
          "status": "Exit 0",
          "body": "{\"columns\": [\"name\", \"department\"], \"rows\": [[\"Maya\", \"Engineering\"], [\"Leo\", \"Engineering\"]]}"
        },
        {
          "request": "python database.py query sample.db average",
          "status": "Exit 0",
          "body": "{\"columns\": [\"department\", \"average_salary\"], \"rows\": [[\"Engineering\", 88500.0], [\"Operations\", 70000.0]]}"
        }
      ],
      "prerequisites": "Basic Python syntax is helpful. Use Python 3.12 and Bash or Git Bash on your machine; no package installation, model API, or external database server is required. The browser is a teaching replay with captured SQLite outputs, not a live Python runtime.",
      "roadmap": [
        "Set up the workspace and Python.",
        "Create tables with a foreign key.",
        "Seed a small fictional dataset.",
        "Build Python initialization and read-only query functions.",
        "Execute queries and verify results with automated tests."
      ],
      "concepts": [
        {
          "name": "SQLite",
          "description": "A database stored in a local file."
        },
        {
          "name": "Schema",
          "description": "The structure of tables and columns."
        },
        {
          "name": "SQL",
          "description": "A language to define, change, and read database records."
        },
        {
          "name": "Read-only connection",
          "description": "A connection that cannot write to the database."
        }
      ],
      "metadata": [
        [
          "Difficulty",
          "Beginner · Text-to-SQL 01",
          "Foundations before agents."
        ],
        [
          "Programming language",
          "Python 3.12",
          "Runs the standard-library database program."
        ],
        [
          "Database",
          "SQLite / sqlite3",
          "Stores and queries local records."
        ],
        [
          "Query language",
          "SQL",
          "Defines tables and retrieves rows."
        ],
        [
          "Testing",
          "unittest",
          "Verifies actual query outputs."
        ],
        [
          "Terminal",
          "Bash / Git Bash",
          "Runs setup and Python commands."
        ],
        [
          "Infrastructure",
          "Local fictional fixture",
          "No server, paid API, or secret."
        ]
      ]
    }
  },
  "steps": [
    {
      "id": 1,
      "title": "Locate your workspace",
      "phase": "Workspace setup",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Locate your workspace",
      "mentor": [
        "Before writing Python or SQL, identify your working directory so you know where the project files and local database will be created."
      ],
      "check": "What does pwd show?",
      "links": [],
      "command": "pwd",
      "output": "Expected: your current practice directory.",
      "focus": null,
      "eventId": "step:1"
    },
    {
      "id": 2,
      "title": "Create the project directory",
      "phase": "Workspace setup",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the project directory",
      "mentor": [
        "Now that you know the workspace location, make a dedicated folder for this lesson so the database and source files remain together."
      ],
      "check": "Why give this project its own folder?",
      "links": [],
      "command": "mkdir -p agentic-text-to-sql-01-database-setup",
      "output": "Expected: project directory created.",
      "focus": null,
      "eventId": "step:2"
    },
    {
      "id": 3,
      "title": "Enter the project directory",
      "phase": "Workspace setup",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Enter the project directory",
      "mentor": [
        "The project folder now exists. Move into it so relative paths in the upcoming touch commands refer to this project instead of its parent."
      ],
      "check": "Does mkdir also change directories?",
      "links": [],
      "command": "cd agentic-text-to-sql-01-database-setup",
      "output": "Expected: working directory changed.",
      "focus": null,
      "eventId": "step:3"
    },
    {
      "id": 4,
      "title": "Confirm Python",
      "phase": "Workspace setup",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Confirm Python",
      "mentor": [
        "With the folder ready, confirm that Python is installed. Its standard library includes SQLite and unittest, so this lesson needs no external packages."
      ],
      "check": "Do you need to install sqlite3 with pip?",
      "links": [],
      "command": "python --version",
      "output": "Expected: Python 3.12.x (tested on 3.12).",
      "focus": null,
      "eventId": "step:4"
    },
    {
      "id": 5,
      "title": "Inspect the empty folder",
      "phase": "Workspace setup",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the empty folder",
      "mentor": [
        "Before creating the first file, list the contents of the project folder. An empty folder makes it easy to notice each file as it appears."
      ],
      "check": "Why run ls before creating files?",
      "links": [],
      "command": "ls",
      "output": "Expected: no files yet.",
      "focus": null,
      "eventId": "step:5"
    },
    {
      "id": 6,
      "title": "Create schema.sql",
      "phase": "Create the database",
      "path": "schema.sql",
      "snapshot": "",
      "highlight": [],
      "goal": "Create schema.sql",
      "mentor": [
        "The folder is ready. Start with a separate SQL file that defines the shapes of our tables before any example data is inserted."
      ],
      "check": "What does a schema describe?",
      "links": [],
      "command": "touch schema.sql",
      "output": "Expected: empty schema.sql created.",
      "focus": null,
      "eventId": "file:schema.sql"
    },
    {
      "id": 7,
      "title": "Define departments",
      "phase": "Create the database",
      "path": "schema.sql",
      "snapshot": "CREATE TABLE departments (\n    id INTEGER PRIMARY KEY,\n    name TEXT NOT NULL UNIQUE\n);\n",
      "highlight": [
        [
          1,
          4
        ]
      ],
      "goal": "Define departments",
      "mentor": [
        "Start with the department table, where every department has one unique identifying number and a required name that cannot appear twice."
      ],
      "check": "Why use PRIMARY KEY?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:7"
    },
    {
      "id": 8,
      "title": "Define employees",
      "phase": "Create the database",
      "path": "schema.sql",
      "snapshot": "CREATE TABLE departments (\n    id INTEGER PRIMARY KEY,\n    name TEXT NOT NULL UNIQUE\n);\nCREATE TABLE employees (\n    id INTEGER PRIMARY KEY,\n    name TEXT NOT NULL,\n    department_id INTEGER NOT NULL REFERENCES departments(id),\n    salary INTEGER NOT NULL CHECK (salary >= 0)\n);\n",
      "highlight": [
        [
          5,
          10
        ]
      ],
      "goal": "Define employees",
      "mentor": [
        "Departments can contain many employees. Define a second table with a reference to the department identifier and a constraint that rejects negative salaries."
      ],
      "check": "What does a foreign key connect?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:8"
    },
    {
      "id": 9,
      "title": "Create seed.sql",
      "phase": "Create the database",
      "path": "seed.sql",
      "snapshot": "",
      "highlight": [],
      "goal": "Create seed.sql",
      "mentor": [
        "The tables now have a defined structure but contain no rows. Create a separate seed file so practice data can be loaded predictably."
      ],
      "check": "What is seed data?",
      "links": [],
      "command": "touch seed.sql",
      "output": "Expected: empty seed.sql created.",
      "focus": null,
      "eventId": "file:seed.sql"
    },
    {
      "id": 10,
      "title": "Insert departments",
      "phase": "Create the database",
      "path": "seed.sql",
      "snapshot": "INSERT INTO departments VALUES\n    (1, 'Engineering'),\n    (2, 'Operations');\n",
      "highlight": [
        [
          1,
          3
        ]
      ],
      "goal": "Insert departments",
      "mentor": [
        "Add two fictional departments before inserting employees. Because employees refer to department identifiers, the referenced rows must exist before those employee rows are loaded."
      ],
      "check": "Why insert departments first?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:10"
    },
    {
      "id": 11,
      "title": "Insert employees",
      "phase": "Create the database",
      "path": "seed.sql",
      "snapshot": "INSERT INTO departments VALUES\n    (1, 'Engineering'),\n    (2, 'Operations');\nINSERT INTO employees VALUES\n    (101, 'Maya', 1, 95000),\n    (102, 'Leo', 1, 82000),\n    (103, 'Nina', 2, 72000),\n    (104, 'Sam', 2, 68000);\n",
      "highlight": [
        [
          4,
          8
        ]
      ],
      "goal": "Insert employees",
      "mentor": [
        "Now populate employees with fictional names and annual salaries in whole US dollars. Each row includes its department identifier so later queries can join tables."
      ],
      "check": "Why store a department ID instead of its name?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:11"
    },
    {
      "id": 12,
      "title": "Read the schema file",
      "phase": "Create the database",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Read the schema file",
      "mentor": [
        "After defining both tables, inspect the schema from the terminal. Reading the finished SQL helps confirm the columns and relationships before Python executes it."
      ],
      "check": "Does cat execute SQL?",
      "links": [],
      "command": "cat schema.sql",
      "output": "Expected:\nCREATE TABLE departments (\n    id INTEGER PRIMARY KEY,\n    name TEXT NOT NULL UNIQUE\n);\nCREATE TABLE employees (\n    id INTEGER PRIMARY KEY,\n    name TEXT NOT NULL,\n    department_id INTEGER NOT NULL REFERENCES departments(id),\n    salary INTEGER NOT NULL CHECK (salary >= 0)\n);",
      "focus": null,
      "eventId": "step:12"
    },
    {
      "id": 13,
      "title": "Create database.py",
      "phase": "Connect Python and execute SQL",
      "path": "database.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create database.py",
      "mentor": [
        "The SQL scripts are ready. Create a Python file that initializes the database and opens a separate read-only connection when retrieving query results."
      ],
      "check": "What does Python need to communicate with SQLite?",
      "links": [],
      "command": "touch database.py",
      "output": "Expected: empty database.py created.",
      "focus": null,
      "eventId": "file:database.py"
    },
    {
      "id": 14,
      "title": "Import standard library tools",
      "phase": "Connect Python and execute SQL",
      "path": "database.py",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nfrom contextlib import closing\nfrom pathlib import Path\n\nHERE = Path(__file__).resolve().parent\n",
      "highlight": [
        [
          1,
          7
        ]
      ],
      "goal": "Import standard library tools",
      "mentor": [
        "Import the tools for accepting terminal commands, formatting results, connecting to SQLite and locating files relative to the Python script rather than the current directory."
      ],
      "check": "Why resolve the script directory?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:14"
    },
    {
      "id": 15,
      "title": "Define the approved employee query",
      "phase": "Connect Python and execute SQL",
      "path": "database.py",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nfrom contextlib import closing\nfrom pathlib import Path\n\nHERE = Path(__file__).resolve().parent\n\nQUERIES = {\n    \"employees\": (\n        \"SELECT id, name, salary FROM employees ORDER BY id\",\n        (),\n    ),\n",
      "highlight": [
        [
          8,
          13
        ]
      ],
      "goal": "Define the approved employee query",
      "mentor": [
        "Define a named query that retrieves employee identifiers, names and salaries. Choosing a named statement avoids receiving unrestricted SQL from the beginning of the lesson."
      ],
      "check": "What does SELECT return?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:15"
    },
    {
      "id": 16,
      "title": "Add a department filter",
      "phase": "Connect Python and execute SQL",
      "path": "database.py",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nfrom contextlib import closing\nfrom pathlib import Path\n\nHERE = Path(__file__).resolve().parent\n\nQUERIES = {\n    \"employees\": (\n        \"SELECT id, name, salary FROM employees ORDER BY id\",\n        (),\n    ),\n    \"department\": (\n        \"SELECT e.name, d.name AS department FROM employees e \"\n        \"JOIN departments d ON e.department_id = d.id \"\n        \"WHERE d.name = ? ORDER BY e.id\",\n        (\"Engineering\",),\n    ),\n",
      "highlight": [
        [
          14,
          19
        ]
      ],
      "goal": "Add a department filter",
      "mentor": [
        "Add another query that connects employees with their departments. The question mark is a parameter placeholder, so the sample department value stays separate from SQL."
      ],
      "check": "What does the question mark mean in SQLite?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:16"
    },
    {
      "id": 17,
      "title": "Add the salary aggregate",
      "phase": "Connect Python and execute SQL",
      "path": "database.py",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nfrom contextlib import closing\nfrom pathlib import Path\n\nHERE = Path(__file__).resolve().parent\n\nQUERIES = {\n    \"employees\": (\n        \"SELECT id, name, salary FROM employees ORDER BY id\",\n        (),\n    ),\n    \"department\": (\n        \"SELECT e.name, d.name AS department FROM employees e \"\n        \"JOIN departments d ON e.department_id = d.id \"\n        \"WHERE d.name = ? ORDER BY e.id\",\n        (\"Engineering\",),\n    ),\n    \"average\": (\n        \"SELECT d.name AS department, AVG(e.salary) AS average_salary \"\n        \"FROM employees e JOIN departments d ON e.department_id = d.id \"\n        \"GROUP BY d.id, d.name ORDER BY d.id\",\n        (),\n    ),\n}\n",
      "highlight": [
        [
          20,
          26
        ]
      ],
      "goal": "Add the salary aggregate",
      "mentor": [
        "Add an aggregate query to calculate average salary per department. Grouping creates one summary row for each matching department rather than one row per employee."
      ],
      "check": "What does GROUP BY do?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:17"
    },
    {
      "id": 18,
      "title": "Open a new database for initialization",
      "phase": "Connect Python and execute SQL",
      "path": "database.py",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nfrom contextlib import closing\nfrom pathlib import Path\n\nHERE = Path(__file__).resolve().parent\n\nQUERIES = {\n    \"employees\": (\n        \"SELECT id, name, salary FROM employees ORDER BY id\",\n        (),\n    ),\n    \"department\": (\n        \"SELECT e.name, d.name AS department FROM employees e \"\n        \"JOIN departments d ON e.department_id = d.id \"\n        \"WHERE d.name = ? ORDER BY e.id\",\n        (\"Engineering\",),\n    ),\n    \"average\": (\n        \"SELECT d.name AS department, AVG(e.salary) AS average_salary \"\n        \"FROM employees e JOIN departments d ON e.department_id = d.id \"\n        \"GROUP BY d.id, d.name ORDER BY d.id\",\n        (),\n    ),\n}\n\ndef initialize(path: Path):\n    if path.exists():\n        raise FileExistsError(\"Choose a new database filename.\")\n    with closing(sqlite3.connect(path)) as connection:\n        connection.execute(\"PRAGMA foreign_keys = ON\")\n",
      "highlight": [
        [
          27,
          32
        ]
      ],
      "goal": "Open a new database for initialization",
      "mentor": [
        "The queries are defined, but need stored data. Initialize only a new database file, open a write connection, and turn on foreign key enforcement."
      ],
      "check": "Why reject an existing database filename?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:18"
    },
    {
      "id": 19,
      "title": "Execute schema and seed together",
      "phase": "Connect Python and execute SQL",
      "path": "database.py",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nfrom contextlib import closing\nfrom pathlib import Path\n\nHERE = Path(__file__).resolve().parent\n\nQUERIES = {\n    \"employees\": (\n        \"SELECT id, name, salary FROM employees ORDER BY id\",\n        (),\n    ),\n    \"department\": (\n        \"SELECT e.name, d.name AS department FROM employees e \"\n        \"JOIN departments d ON e.department_id = d.id \"\n        \"WHERE d.name = ? ORDER BY e.id\",\n        (\"Engineering\",),\n    ),\n    \"average\": (\n        \"SELECT d.name AS department, AVG(e.salary) AS average_salary \"\n        \"FROM employees e JOIN departments d ON e.department_id = d.id \"\n        \"GROUP BY d.id, d.name ORDER BY d.id\",\n        (),\n    ),\n}\n\ndef initialize(path: Path):\n    if path.exists():\n        raise FileExistsError(\"Choose a new database filename.\")\n    with closing(sqlite3.connect(path)) as connection:\n        connection.execute(\"PRAGMA foreign_keys = ON\")\n        script = (HERE / \"schema.sql\").read_text(encoding=\"utf-8\")\n        script += (HERE / \"seed.sql\").read_text(encoding=\"utf-8\")\n        connection.executescript(\"BEGIN;\\n\" + script + \"COMMIT;\")\n\n",
      "highlight": [
        [
          33,
          36
        ]
      ],
      "goal": "Execute schema and seed together",
      "mentor": [
        "Use both SQL files to build and populate the database inside a transaction. A transaction commits the schema and seed changes together when successful."
      ],
      "check": "Why use a transaction?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:19"
    },
    {
      "id": 20,
      "title": "Open an existing database read-only",
      "phase": "Connect Python and execute SQL",
      "path": "database.py",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nfrom contextlib import closing\nfrom pathlib import Path\n\nHERE = Path(__file__).resolve().parent\n\nQUERIES = {\n    \"employees\": (\n        \"SELECT id, name, salary FROM employees ORDER BY id\",\n        (),\n    ),\n    \"department\": (\n        \"SELECT e.name, d.name AS department FROM employees e \"\n        \"JOIN departments d ON e.department_id = d.id \"\n        \"WHERE d.name = ? ORDER BY e.id\",\n        (\"Engineering\",),\n    ),\n    \"average\": (\n        \"SELECT d.name AS department, AVG(e.salary) AS average_salary \"\n        \"FROM employees e JOIN departments d ON e.department_id = d.id \"\n        \"GROUP BY d.id, d.name ORDER BY d.id\",\n        (),\n    ),\n}\n\ndef initialize(path: Path):\n    if path.exists():\n        raise FileExistsError(\"Choose a new database filename.\")\n    with closing(sqlite3.connect(path)) as connection:\n        connection.execute(\"PRAGMA foreign_keys = ON\")\n        script = (HERE / \"schema.sql\").read_text(encoding=\"utf-8\")\n        script += (HERE / \"seed.sql\").read_text(encoding=\"utf-8\")\n        connection.executescript(\"BEGIN;\\n\" + script + \"COMMIT;\")\n\n\ndef query(path: Path, name: str):\n    statement, values = QUERIES[name]\n    uri = path.resolve().as_uri() + \"?mode=ro\"\n    connection = sqlite3.connect(uri, uri=True)\n",
      "highlight": [
        [
          37,
          41
        ]
      ],
      "goal": "Open an existing database read-only",
      "mentor": [
        "Now open databases for querying without permission to modify the file. A read-only URI also prevents a misspelled database filename from silently creating a file."
      ],
      "check": "Why use mode=ro?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:20"
    },
    {
      "id": 21,
      "title": "Execute and return rows",
      "phase": "Connect Python and execute SQL",
      "path": "database.py",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nfrom contextlib import closing\nfrom pathlib import Path\n\nHERE = Path(__file__).resolve().parent\n\nQUERIES = {\n    \"employees\": (\n        \"SELECT id, name, salary FROM employees ORDER BY id\",\n        (),\n    ),\n    \"department\": (\n        \"SELECT e.name, d.name AS department FROM employees e \"\n        \"JOIN departments d ON e.department_id = d.id \"\n        \"WHERE d.name = ? ORDER BY e.id\",\n        (\"Engineering\",),\n    ),\n    \"average\": (\n        \"SELECT d.name AS department, AVG(e.salary) AS average_salary \"\n        \"FROM employees e JOIN departments d ON e.department_id = d.id \"\n        \"GROUP BY d.id, d.name ORDER BY d.id\",\n        (),\n    ),\n}\n\ndef initialize(path: Path):\n    if path.exists():\n        raise FileExistsError(\"Choose a new database filename.\")\n    with closing(sqlite3.connect(path)) as connection:\n        connection.execute(\"PRAGMA foreign_keys = ON\")\n        script = (HERE / \"schema.sql\").read_text(encoding=\"utf-8\")\n        script += (HERE / \"seed.sql\").read_text(encoding=\"utf-8\")\n        connection.executescript(\"BEGIN;\\n\" + script + \"COMMIT;\")\n\n\ndef query(path: Path, name: str):\n    statement, values = QUERIES[name]\n    uri = path.resolve().as_uri() + \"?mode=ro\"\n    connection = sqlite3.connect(uri, uri=True)\n    try:\n        cursor = connection.execute(statement, values)\n        columns = [column[0] for column in cursor.description]\n        rows = cursor.fetchall()\n        return {\"columns\": columns, \"rows\": rows}\n    finally:\n        connection.close()\n",
      "highlight": [
        [
          42,
          48
        ]
      ],
      "goal": "Execute and return rows",
      "mentor": [
        "Execute the selected SQL statement with its permitted parameters, gather column names and returned rows, and ensure that the connection closes even if a query fails."
      ],
      "check": "What does fetchall return?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:21"
    },
    {
      "id": 22,
      "title": "Create command-line options",
      "phase": "Connect Python and execute SQL",
      "path": "database.py",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nfrom contextlib import closing\nfrom pathlib import Path\n\nHERE = Path(__file__).resolve().parent\n\nQUERIES = {\n    \"employees\": (\n        \"SELECT id, name, salary FROM employees ORDER BY id\",\n        (),\n    ),\n    \"department\": (\n        \"SELECT e.name, d.name AS department FROM employees e \"\n        \"JOIN departments d ON e.department_id = d.id \"\n        \"WHERE d.name = ? ORDER BY e.id\",\n        (\"Engineering\",),\n    ),\n    \"average\": (\n        \"SELECT d.name AS department, AVG(e.salary) AS average_salary \"\n        \"FROM employees e JOIN departments d ON e.department_id = d.id \"\n        \"GROUP BY d.id, d.name ORDER BY d.id\",\n        (),\n    ),\n}\n\ndef initialize(path: Path):\n    if path.exists():\n        raise FileExistsError(\"Choose a new database filename.\")\n    with closing(sqlite3.connect(path)) as connection:\n        connection.execute(\"PRAGMA foreign_keys = ON\")\n        script = (HERE / \"schema.sql\").read_text(encoding=\"utf-8\")\n        script += (HERE / \"seed.sql\").read_text(encoding=\"utf-8\")\n        connection.executescript(\"BEGIN;\\n\" + script + \"COMMIT;\")\n\n\ndef query(path: Path, name: str):\n    statement, values = QUERIES[name]\n    uri = path.resolve().as_uri() + \"?mode=ro\"\n    connection = sqlite3.connect(uri, uri=True)\n    try:\n        cursor = connection.execute(statement, values)\n        columns = [column[0] for column in cursor.description]\n        rows = cursor.fetchall()\n        return {\"columns\": columns, \"rows\": rows}\n    finally:\n        connection.close()\n\ndef main():\n    parser = argparse.ArgumentParser()\n    parser.add_argument(\"action\", choices=[\"init\", \"query\"])\n    parser.add_argument(\"database\", type=Path)\n    parser.add_argument(\"name\", nargs=\"?\", choices=QUERIES)\n    args = parser.parse_args()\n",
      "highlight": [
        [
          49,
          55
        ]
      ],
      "goal": "Create command-line options",
      "mentor": [
        "Make the two database operations accessible from a terminal command. Arguments specify whether to initialize or query, the database path, and an optional named query."
      ],
      "check": "Why restrict the query name to choices?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:22"
    },
    {
      "id": 23,
      "title": "Dispatch the chosen command",
      "phase": "Connect Python and execute SQL",
      "path": "database.py",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nfrom contextlib import closing\nfrom pathlib import Path\n\nHERE = Path(__file__).resolve().parent\n\nQUERIES = {\n    \"employees\": (\n        \"SELECT id, name, salary FROM employees ORDER BY id\",\n        (),\n    ),\n    \"department\": (\n        \"SELECT e.name, d.name AS department FROM employees e \"\n        \"JOIN departments d ON e.department_id = d.id \"\n        \"WHERE d.name = ? ORDER BY e.id\",\n        (\"Engineering\",),\n    ),\n    \"average\": (\n        \"SELECT d.name AS department, AVG(e.salary) AS average_salary \"\n        \"FROM employees e JOIN departments d ON e.department_id = d.id \"\n        \"GROUP BY d.id, d.name ORDER BY d.id\",\n        (),\n    ),\n}\n\ndef initialize(path: Path):\n    if path.exists():\n        raise FileExistsError(\"Choose a new database filename.\")\n    with closing(sqlite3.connect(path)) as connection:\n        connection.execute(\"PRAGMA foreign_keys = ON\")\n        script = (HERE / \"schema.sql\").read_text(encoding=\"utf-8\")\n        script += (HERE / \"seed.sql\").read_text(encoding=\"utf-8\")\n        connection.executescript(\"BEGIN;\\n\" + script + \"COMMIT;\")\n\n\ndef query(path: Path, name: str):\n    statement, values = QUERIES[name]\n    uri = path.resolve().as_uri() + \"?mode=ro\"\n    connection = sqlite3.connect(uri, uri=True)\n    try:\n        cursor = connection.execute(statement, values)\n        columns = [column[0] for column in cursor.description]\n        rows = cursor.fetchall()\n        return {\"columns\": columns, \"rows\": rows}\n    finally:\n        connection.close()\n\ndef main():\n    parser = argparse.ArgumentParser()\n    parser.add_argument(\"action\", choices=[\"init\", \"query\"])\n    parser.add_argument(\"database\", type=Path)\n    parser.add_argument(\"name\", nargs=\"?\", choices=QUERIES)\n    args = parser.parse_args()\n    if args.action == \"init\":\n        if args.name is not None:\n            parser.error(\"init does not take a query name\")\n        initialize(args.database)\n        print(\"Database initialized.\")\n    elif args.name is None:\n        parser.error(\"query requires a name\")\n",
      "highlight": [
        [
          56,
          62
        ]
      ],
      "goal": "Dispatch the chosen command",
      "mentor": [
        "Use the parsed action to initialize the file or print a query result as JSON. Reject missing or unexpected query names instead of guessing user intent."
      ],
      "check": "Why return JSON instead of printing raw tuples?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:23"
    },
    {
      "id": 24,
      "title": "Print query output and run the entry point",
      "phase": "Connect Python and execute SQL",
      "path": "database.py",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nfrom contextlib import closing\nfrom pathlib import Path\n\nHERE = Path(__file__).resolve().parent\n\nQUERIES = {\n    \"employees\": (\n        \"SELECT id, name, salary FROM employees ORDER BY id\",\n        (),\n    ),\n    \"department\": (\n        \"SELECT e.name, d.name AS department FROM employees e \"\n        \"JOIN departments d ON e.department_id = d.id \"\n        \"WHERE d.name = ? ORDER BY e.id\",\n        (\"Engineering\",),\n    ),\n    \"average\": (\n        \"SELECT d.name AS department, AVG(e.salary) AS average_salary \"\n        \"FROM employees e JOIN departments d ON e.department_id = d.id \"\n        \"GROUP BY d.id, d.name ORDER BY d.id\",\n        (),\n    ),\n}\n\ndef initialize(path: Path):\n    if path.exists():\n        raise FileExistsError(\"Choose a new database filename.\")\n    with closing(sqlite3.connect(path)) as connection:\n        connection.execute(\"PRAGMA foreign_keys = ON\")\n        script = (HERE / \"schema.sql\").read_text(encoding=\"utf-8\")\n        script += (HERE / \"seed.sql\").read_text(encoding=\"utf-8\")\n        connection.executescript(\"BEGIN;\\n\" + script + \"COMMIT;\")\n\n\ndef query(path: Path, name: str):\n    statement, values = QUERIES[name]\n    uri = path.resolve().as_uri() + \"?mode=ro\"\n    connection = sqlite3.connect(uri, uri=True)\n    try:\n        cursor = connection.execute(statement, values)\n        columns = [column[0] for column in cursor.description]\n        rows = cursor.fetchall()\n        return {\"columns\": columns, \"rows\": rows}\n    finally:\n        connection.close()\n\ndef main():\n    parser = argparse.ArgumentParser()\n    parser.add_argument(\"action\", choices=[\"init\", \"query\"])\n    parser.add_argument(\"database\", type=Path)\n    parser.add_argument(\"name\", nargs=\"?\", choices=QUERIES)\n    args = parser.parse_args()\n    if args.action == \"init\":\n        if args.name is not None:\n            parser.error(\"init does not take a query name\")\n        initialize(args.database)\n        print(\"Database initialized.\")\n    elif args.name is None:\n        parser.error(\"query requires a name\")\n    else:\n        print(json.dumps(query(args.database, args.name)))\n\nif __name__ == \"__main__\":\n    main()\n",
      "highlight": [
        [
          63,
          67
        ]
      ],
      "goal": "Print query output and run the entry point",
      "mentor": [
        "Finally, handle the valid query case and call the entry point only when Python runs this file as the main script, not when tests import it."
      ],
      "check": "What does the main guard prevent?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:24"
    },
    {
      "id": 25,
      "title": "Inspect the project files",
      "phase": "Connect Python and execute SQL",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the project files",
      "mentor": [
        "The core project is built. Check that the three source files exist in this folder before running any commands that create or query the database."
      ],
      "check": "What does find do here?",
      "links": [],
      "command": "find . -maxdepth 1 -type f",
      "output": "Expected file paths:\n./schema.sql\n./seed.sql\n./database.py",
      "focus": null,
      "eventId": "step:25"
    },
    {
      "id": 26,
      "title": "Initialize the SQLite database",
      "phase": "Connect Python and execute SQL",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Initialize the SQLite database",
      "mentor": [
        "Execute the initialization program using a new database filename. Python now creates the file, runs the schema and inserts our four fictional employee records."
      ],
      "check": "When is sample.db created?",
      "links": [],
      "command": "python database.py init sample.db",
      "output": "Verified: Database initialized.",
      "focus": null,
      "eventId": "step:26"
    },
    {
      "id": 27,
      "title": "Read employee records",
      "phase": "Connect Python and execute SQL",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Read employee records",
      "mentor": [
        "The database is populated. Execute the first named query and inspect returned columns and rows to confirm that Python can retrieve data in identifier order."
      ],
      "check": "What determines the order of returned employee rows?",
      "links": [],
      "command": "python database.py query sample.db employees",
      "output": "Verified stdout:\n{\"columns\": [\"id\", \"name\", \"salary\"], \"rows\": [[101, \"Maya\", 95000], [102, \"Leo\", 82000], [103, \"Nina\", 72000], [104, \"Sam\", 68000]]}",
      "focus": null,
      "eventId": "step:27"
    },
    {
      "id": 28,
      "title": "Filter by department",
      "phase": "Connect Python and execute SQL",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Filter by department",
      "mentor": [
        "Now use the department query to join both tables and filter Engineering. Notice how the output contains the human-readable department instead of only an identifier."
      ],
      "check": "How is Engineering supplied to SQLite?",
      "links": [],
      "command": "python database.py query sample.db department",
      "output": "Verified stdout:\n{\"columns\": [\"name\", \"department\"], \"rows\": [[\"Maya\", \"Engineering\"], [\"Leo\", \"Engineering\"]]}",
      "focus": null,
      "eventId": "step:28"
    },
    {
      "id": 29,
      "title": "Calculate department averages",
      "phase": "Connect Python and execute SQL",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Calculate department averages",
      "mentor": [
        "Run the final example to calculate an average salary for each department. Compare the aggregate rows with the four original employee rows from the first query."
      ],
      "check": "Why are there two rows instead of four?",
      "links": [],
      "command": "python database.py query sample.db average",
      "output": "Verified stdout:\n{\"columns\": [\"department\", \"average_salary\"], \"rows\": [[\"Engineering\", 88500.0], [\"Operations\", 70000.0]]}",
      "focus": null,
      "eventId": "step:29"
    },
    {
      "id": 30,
      "title": "Create test_database.py",
      "phase": "Verify the project",
      "path": "test_database.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create test_database.py",
      "mentor": [
        "The three example queries work from a terminal. Add automated tests that create fresh temporary databases and verify both correct results and important failure behavior."
      ],
      "check": "Why use a temporary database in tests?",
      "links": [],
      "command": "touch test_database.py",
      "output": "Expected: empty test_database.py created.",
      "focus": null,
      "eventId": "file:test_database.py"
    },
    {
      "id": 31,
      "title": "Prepare independent database tests",
      "phase": "Verify the project",
      "path": "test_database.py",
      "snapshot": "import sqlite3\nimport tempfile\nimport unittest\nfrom pathlib import Path\nfrom database import initialize, query\n\nclass DatabaseTests(unittest.TestCase):\n",
      "highlight": [
        [
          1,
          7
        ]
      ],
      "goal": "Prepare independent database tests",
      "mentor": [
        "Import Python’s built-in testing tools and our database helpers. The test class will construct an isolated database for every test so outcomes are reproducible."
      ],
      "check": "Is an external testing package needed?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:31"
    },
    {
      "id": 32,
      "title": "Initialize a fresh fixture for each test",
      "phase": "Verify the project",
      "path": "test_database.py",
      "snapshot": "import sqlite3\nimport tempfile\nimport unittest\nfrom pathlib import Path\nfrom database import initialize, query\n\nclass DatabaseTests(unittest.TestCase):\n    def setUp(self):\n        self.temp = tempfile.TemporaryDirectory()\n        self.addCleanup(self.temp.cleanup)\n        self.path = Path(self.temp.name) / \"test.db\"\n        initialize(self.path)\n",
      "highlight": [
        [
          8,
          12
        ]
      ],
      "goal": "Initialize a fresh fixture for each test",
      "mentor": [
        "Each test starts with a newly created database in a unique temporary directory. Register cleanup so its files are removed automatically once the test finishes."
      ],
      "check": "When does setUp run?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:32"
    },
    {
      "id": 33,
      "title": "Verify employee rows and columns",
      "phase": "Verify the project",
      "path": "test_database.py",
      "snapshot": "import sqlite3\nimport tempfile\nimport unittest\nfrom pathlib import Path\nfrom database import initialize, query\n\nclass DatabaseTests(unittest.TestCase):\n    def setUp(self):\n        self.temp = tempfile.TemporaryDirectory()\n        self.addCleanup(self.temp.cleanup)\n        self.path = Path(self.temp.name) / \"test.db\"\n        initialize(self.path)\n\n    def test_employees(self):\n        result = query(self.path, \"employees\")\n        self.assertEqual(result[\"columns\"], [\"id\", \"name\", \"salary\"])\n        self.assertEqual(len(result[\"rows\"]), 4)\n        self.assertEqual(result[\"rows\"][0], (101, \"Maya\", 95000))\n",
      "highlight": [
        [
          13,
          18
        ]
      ],
      "goal": "Verify employee rows and columns",
      "mentor": [
        "Create a test for the first named query. Check the exact output columns, the number of records, and the first ordered row to verify the contract."
      ],
      "check": "Why assert exact output columns?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:33"
    },
    {
      "id": 34,
      "title": "Verify the join and filter",
      "phase": "Verify the project",
      "path": "test_database.py",
      "snapshot": "import sqlite3\nimport tempfile\nimport unittest\nfrom pathlib import Path\nfrom database import initialize, query\n\nclass DatabaseTests(unittest.TestCase):\n    def setUp(self):\n        self.temp = tempfile.TemporaryDirectory()\n        self.addCleanup(self.temp.cleanup)\n        self.path = Path(self.temp.name) / \"test.db\"\n        initialize(self.path)\n\n    def test_employees(self):\n        result = query(self.path, \"employees\")\n        self.assertEqual(result[\"columns\"], [\"id\", \"name\", \"salary\"])\n        self.assertEqual(len(result[\"rows\"]), 4)\n        self.assertEqual(result[\"rows\"][0], (101, \"Maya\", 95000))\n\n    def test_department(self):\n        result = query(self.path, \"department\")\n        self.assertEqual(result[\"rows\"], [\n            (\"Maya\", \"Engineering\"), (\"Leo\", \"Engineering\")\n        ])\n",
      "highlight": [
        [
          19,
          24
        ]
      ],
      "goal": "Verify the join and filter",
      "mentor": [
        "Verify that the join and bound department filter return precisely the two Engineering employees, rather than including employees from Operations or unrelated departments in the result."
      ],
      "check": "What should an exact result test catch?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:34"
    },
    {
      "id": 35,
      "title": "Verify average salaries",
      "phase": "Verify the project",
      "path": "test_database.py",
      "snapshot": "import sqlite3\nimport tempfile\nimport unittest\nfrom pathlib import Path\nfrom database import initialize, query\n\nclass DatabaseTests(unittest.TestCase):\n    def setUp(self):\n        self.temp = tempfile.TemporaryDirectory()\n        self.addCleanup(self.temp.cleanup)\n        self.path = Path(self.temp.name) / \"test.db\"\n        initialize(self.path)\n\n    def test_employees(self):\n        result = query(self.path, \"employees\")\n        self.assertEqual(result[\"columns\"], [\"id\", \"name\", \"salary\"])\n        self.assertEqual(len(result[\"rows\"]), 4)\n        self.assertEqual(result[\"rows\"][0], (101, \"Maya\", 95000))\n\n    def test_department(self):\n        result = query(self.path, \"department\")\n        self.assertEqual(result[\"rows\"], [\n            (\"Maya\", \"Engineering\"), (\"Leo\", \"Engineering\")\n        ])\n\n    def test_average(self):\n        result = query(self.path, \"average\")\n        self.assertEqual(result[\"rows\"], [\n            (\"Engineering\", 88500.0), (\"Operations\", 70000.0)\n        ])\n",
      "highlight": [
        [
          25,
          30
        ]
      ],
      "goal": "Verify average salaries",
      "mentor": [
        "Check that SQL computes the average values correctly for each department. The expected results are independently calculated from the known sample salaries rather than copied blindly."
      ],
      "check": "How is Engineering average calculated?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:35"
    },
    {
      "id": 36,
      "title": "Reject accidental reinitialization",
      "phase": "Verify the project",
      "path": "test_database.py",
      "snapshot": "import sqlite3\nimport tempfile\nimport unittest\nfrom pathlib import Path\nfrom database import initialize, query\n\nclass DatabaseTests(unittest.TestCase):\n    def setUp(self):\n        self.temp = tempfile.TemporaryDirectory()\n        self.addCleanup(self.temp.cleanup)\n        self.path = Path(self.temp.name) / \"test.db\"\n        initialize(self.path)\n\n    def test_employees(self):\n        result = query(self.path, \"employees\")\n        self.assertEqual(result[\"columns\"], [\"id\", \"name\", \"salary\"])\n        self.assertEqual(len(result[\"rows\"]), 4)\n        self.assertEqual(result[\"rows\"][0], (101, \"Maya\", 95000))\n\n    def test_department(self):\n        result = query(self.path, \"department\")\n        self.assertEqual(result[\"rows\"], [\n            (\"Maya\", \"Engineering\"), (\"Leo\", \"Engineering\")\n        ])\n\n    def test_average(self):\n        result = query(self.path, \"average\")\n        self.assertEqual(result[\"rows\"], [\n            (\"Engineering\", 88500.0), (\"Operations\", 70000.0)\n        ])\n\n    def test_existing_file(self):\n        with self.assertRaises(FileExistsError):\n            initialize(self.path)\n",
      "highlight": [
        [
          31,
          34
        ]
      ],
      "goal": "Reject accidental reinitialization",
      "mentor": [
        "The database already exists when this test starts. Verify that initializing it a second time raises an error instead of modifying the original fixture unexpectedly."
      ],
      "check": "What does assertRaises check?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:36"
    },
    {
      "id": 37,
      "title": "Reject missing databases and unknown queries",
      "phase": "Verify the project",
      "path": "test_database.py",
      "snapshot": "import sqlite3\nimport tempfile\nimport unittest\nfrom pathlib import Path\nfrom database import initialize, query\n\nclass DatabaseTests(unittest.TestCase):\n    def setUp(self):\n        self.temp = tempfile.TemporaryDirectory()\n        self.addCleanup(self.temp.cleanup)\n        self.path = Path(self.temp.name) / \"test.db\"\n        initialize(self.path)\n\n    def test_employees(self):\n        result = query(self.path, \"employees\")\n        self.assertEqual(result[\"columns\"], [\"id\", \"name\", \"salary\"])\n        self.assertEqual(len(result[\"rows\"]), 4)\n        self.assertEqual(result[\"rows\"][0], (101, \"Maya\", 95000))\n\n    def test_department(self):\n        result = query(self.path, \"department\")\n        self.assertEqual(result[\"rows\"], [\n            (\"Maya\", \"Engineering\"), (\"Leo\", \"Engineering\")\n        ])\n\n    def test_average(self):\n        result = query(self.path, \"average\")\n        self.assertEqual(result[\"rows\"], [\n            (\"Engineering\", 88500.0), (\"Operations\", 70000.0)\n        ])\n\n    def test_existing_file(self):\n        with self.assertRaises(FileExistsError):\n            initialize(self.path)\n\n    def test_missing_file(self):\n        with self.assertRaises(sqlite3.OperationalError):\n            query(Path(self.temp.name) / \"absent.db\", \"employees\")\n\n    def test_unknown_query(self):\n        with self.assertRaises(KeyError):\n            query(self.path, \"unapproved\")\n",
      "highlight": [
        [
          35,
          42
        ]
      ],
      "goal": "Reject missing databases and unknown queries",
      "mentor": [
        "Cover two failure cases before declaring the foundation complete: a missing database cannot be queried read-only, and a name outside our approved dictionary cannot be executed."
      ],
      "check": "Why test invalid requests?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:37"
    },
    {
      "id": 38,
      "title": "Run the real automated tests",
      "phase": "Verify the project",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Run the real automated tests",
      "mentor": [
        "Run all tests against temporary SQLite databases using standard unittest. Confirm correct rows, aggregate results and error cases before presenting the completed mini-project output."
      ],
      "check": "How many tests must pass here?",
      "links": [],
      "command": "python -m unittest discover -v",
      "output": "Verified:\ntest_average (test_database.DatabaseTests.test_average) ... ok\ntest_department (test_database.DatabaseTests.test_department) ... ok\ntest_employees (test_database.DatabaseTests.test_employees) ... ok\ntest_existing_file (test_database.DatabaseTests.test_existing_file) ... ok\ntest_missing_file (test_database.DatabaseTests.test_missing_file) ... ok\ntest_unknown_query (test_database.DatabaseTests.test_unknown_query) ... ok\n\n----------------------------------------------------------------------\nRan 6 tests in 0.014s\n\nOK",
      "focus": null,
      "eventId": "step:38"
    }
  ],
  "result": {
    "id": 39,
    "title": "Your completed database in action",
    "description": "These outputs were captured from the real Python CLI and an isolated SQLite file. Open Database Lab to explore the tables and preview each approved statement.",
    "examples": [
      {
        "title": "Read employee records",
        "url": "python database.py query sample.db employees",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\"columns\": [\"id\", \"name\", \"salary\"], \"rows\": [[101, \"Maya\", 95000], [102, \"Leo\", 82000], [103, \"Nina\", 72000], [104, \"Sam\", 68000]]}",
        "bodyLabel": "stdout · JSON",
        "step": 27
      },
      {
        "title": "Filter by department",
        "url": "python database.py query sample.db department",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\"columns\": [\"name\", \"department\"], \"rows\": [[\"Maya\", \"Engineering\"], [\"Leo\", \"Engineering\"]]}",
        "bodyLabel": "stdout · JSON",
        "step": 28
      },
      {
        "title": "Calculate department averages",
        "url": "python database.py query sample.db average",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\"columns\": [\"department\", \"average_salary\"], \"rows\": [[\"Engineering\", 88500.0], [\"Operations\", 70000.0]]}",
        "bodyLabel": "stdout · JSON",
        "step": 29
      }
    ],
    "tests": {
      "command": "python -m unittest discover -v",
      "total": 6,
      "failures": 0,
      "errors": 0,
      "result": "6 passed",
      "step": 38
    },
    "note": "Python 3.12 and SQLite; fictional data, annual salaries in USD. The browser displays captured outputs only. No LLM or arbitrary SQL execution."
  },
  "review": {
    "id": 40,
    "title": "Learning and confidence checklist",
    "description": "Check each skill only when you can explain and reproduce it yourself.",
    "items": [
      {
        "id": "0",
        "label": "I can create tables and explain their keys.",
        "step": 8
      },
      {
        "id": "1",
        "label": "I can seed fictional records in dependency order.",
        "step": 11
      },
      {
        "id": "2",
        "label": "I can initialize a new SQLite file from Python.",
        "step": 26
      },
      {
        "id": "3",
        "label": "I can open the database read-only.",
        "step": 20
      },
      {
        "id": "4",
        "label": "I can retrieve named columns from employee rows.",
        "step": 27
      },
      {
        "id": "5",
        "label": "I can join tables using a foreign key and bind a value.",
        "step": 28
      },
      {
        "id": "6",
        "label": "I can group salaries and calculate averages.",
        "step": 29
      },
      {
        "id": "7",
        "label": "I can run independent SQLite tests.",
        "step": 38
      }
    ]
  }
};
