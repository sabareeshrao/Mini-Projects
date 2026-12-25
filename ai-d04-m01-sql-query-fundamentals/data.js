globalThis.MINI_PROJECT = {
  "title": "SQL Query Fundamentals with SQLite",
  "projectId": "ai-d04-m01-sql-query-fundamentals",
  "stack": "Python 3.12 · SQLite · SQL · uv · pytest",
  "files": [
    "pyproject.toml",
    "src/store_sql/__init__.py",
    "src/store_sql/schema.sql",
    "src/store_sql/seed.sql",
    "src/store_sql/queries.py",
    "src/store_sql/database.py",
    "src/store_sql/cli.py",
    "tests/test_store.py"
  ],
  "intro": {
    "id": 0,
    "title": "Introduction — query a tiny relational store",
    "phase": "Before you write code",
    "path": null,
    "snapshot": null,
    "highlight": [],
    "goal": "Build a local database and understand exactly how SQL returns rows and computes revenue.",
    "mentor": [
      "A store needs to answer questions such as which customers ordered, how many orders they placed, and how much revenue they generated. Build a tiny SQLite database with three related tables, then retrieve exact rows with named SQL queries through an installed Python command. This lesson uses fictional data and no model.",
      "Complete D01-M21 (modular Python and reproducible tests) and D01-M22 (typed records and JSON). We reuse their src layout, locked package workflow and typed result pattern. Python 3.12 includes SQLite; uv and Bash/Git Bash are used for installation and commands. Initial installation requires package registry access. All application queries are local. The browser displays a static replay; it does not execute SQLite."
    ],
    "check": "Why do customers, orders and order items need separate related tables?",
    "links": [],
    "command": null,
    "output": null,
    "overview": {
      "headline": "SQL Query Fundamentals with SQLite",
      "description": "A store needs to answer questions such as which customers ordered, how many orders they placed, and how much revenue they generated. Build a tiny SQLite database with three related tables, then retrieve exact rows with named SQL queries through an installed Python command. This lesson uses fictional data and no model.",
      "flow": [
        {
          "label": "Synthetic store",
          "detail": "Customers → orders → items"
        },
        {
          "label": "Named SQL query",
          "detail": "SELECT, filters, joins, aggregates"
        },
        {
          "label": "Read-only SQLite",
          "detail": "Bind values and execute"
        },
        {
          "label": "Result JSON",
          "detail": "Columns and actual rows"
        }
      ],
      "examples": [
        {
          "request": "store-query query store.db revenue",
          "status": "Exit 0",
          "body": "Ada: 3800 cents · Ben: 900 cents · Cy: 0 cents"
        },
        {
          "request": "store-query query store.db left-join",
          "status": "Exit 0",
          "body": "Cy appears with order_id = null"
        }
      ],
      "prerequisites": "Complete D01-M21 (modular Python and reproducible tests) and D01-M22 (typed records and JSON). We reuse their src layout, locked package workflow and typed result pattern. Python 3.12 includes SQLite; uv and Bash/Git Bash are used for installation and commands. Initial installation requires package registry access. All application queries are local. The browser displays a static replay; it does not execute SQLite.",
      "roadmap": [
        "Create a modular Python package and the three linked tables.",
        "Insert small, fixed customer, order and item fixtures.",
        "Read columns, filter rows, sort, limit and handle NULL.",
        "Join tables, group rows and aggregate revenue with date parameters.",
        "Connect a read-only Python CLI and verify real SQLite outputs."
      ],
      "concepts": [
        {
          "name": "Table, row, column",
          "description": "A table holds records; a row is one record and a column is one named value."
        },
        {
          "name": "Primary and foreign key",
          "description": "A primary key uniquely identifies a row; a foreign key refers to a row in another table."
        },
        {
          "name": "SELECT",
          "description": "Read chosen columns from a table."
        },
        {
          "name": "JOIN",
          "description": "Combine related rows using a matching condition."
        },
        {
          "name": "Aggregation",
          "description": "Calculate a count or total for a group of rows."
        },
        {
          "name": "Parameterized SQL",
          "description": "Bind input values separately from the statement structure."
        },
        {
          "name": "NULL",
          "description": "A missing or unknown database value."
        }
      ],
      "metadata": [
        [
          "Difficulty",
          "Beginner · AI 04",
          "SQL foundations before Text-to-SQL."
        ],
        [
          "Programming language",
          "Python 3.12",
          "Connect to SQLite and return typed JSON."
        ],
        [
          "Database",
          "SQLite (stdlib sqlite3)",
          "Store three related local tables."
        ],
        [
          "Query language",
          "SQL",
          "Retrieve and aggregate actual rows."
        ],
        [
          "Build tool",
          "uv 0.13.15 + setuptools 80.9.0",
          "Package the local CLI and lock dependencies."
        ],
        [
          "Interface",
          "Installed local CLI",
          "Initialize the fixture or run a named query."
        ],
        [
          "Testing",
          "pytest 8.3.5",
          "Compare actual SQL rows and failure cases."
        ],
        [
          "Tools",
          "Bash / optional editor",
          "Create files and run commands locally."
        ],
        [
          "Infrastructure",
          "Local synthetic database",
          "No AI, network requests or database server during execution."
        ]
      ]
    }
  },
  "steps": [
    {
      "id": 1,
      "title": "Locate your workspace",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Locate your workspace",
      "mentor": [
        "Before creating the SQLite store, locate your practice workspace. Relative file paths and the database filename will be interpreted from the directory where the command runs."
      ],
      "check": "What does pwd report?",
      "links": [],
      "command": "pwd",
      "output": "Expected: your practice directory.",
      "focus": null,
      "eventId": "step:1"
    },
    {
      "id": 2,
      "title": "Create the SQL project directory",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the SQL project directory",
      "mentor": [
        "Keep this project separate from the earlier typed records exercise. We will build a tiny store with its own package metadata, scripts and isolated tests."
      ],
      "check": "Why isolate the SQL lesson?",
      "links": [],
      "command": "mkdir -p ai-d04-m01-sql-query-fundamentals",
      "output": "Expected: project directory created.",
      "focus": null,
      "eventId": "step:2"
    },
    {
      "id": 3,
      "title": "Enter the project",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Enter the project",
      "mentor": [
        "The directory now exists. Enter it so each path in the following commands is relative to the same project root, including our local database file."
      ],
      "check": "Does mkdir automatically change your directory?",
      "links": [],
      "command": "cd ai-d04-m01-sql-query-fundamentals",
      "output": "Expected: inside the project directory.",
      "focus": null,
      "eventId": "step:3"
    },
    {
      "id": 4,
      "title": "Confirm Python",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Confirm Python",
      "mentor": [
        "Use the Python version established in the earlier foundations. Python includes a SQLite library, so we can create and query a database without installing a database server."
      ],
      "check": "Which Python library will connect to SQLite?",
      "links": [],
      "command": "python --version",
      "output": "Expected: Python 3.12.x",
      "focus": null,
      "eventId": "step:4"
    },
    {
      "id": 5,
      "title": "Confirm uv",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Confirm uv",
      "mentor": [
        "Confirm the package manager before declaring our dependencies. We reuse the previous project's tooling to isolate the installation and reproduce the test environment later."
      ],
      "check": "What does uv reproduce?",
      "links": [],
      "command": "uv --version",
      "output": "Expected: uv 0.13.15",
      "focus": null,
      "eventId": "step:5"
    },
    {
      "id": 6,
      "title": "Create the package directory",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the package directory",
      "mentor": [
        "Use the familiar src layout from D01-M21 so the installed package is separate from its tests. This directory will contain SQL scripts and Python modules."
      ],
      "check": "Why place the package under src?",
      "links": [],
      "command": "mkdir -p src/store_sql",
      "output": "Expected: src/store_sql created.",
      "focus": null,
      "eventId": "step:6"
    },
    {
      "id": 7,
      "title": "Create the tests directory",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the tests directory",
      "mentor": [
        "Create a separate place for checks that exercise real SQLite behavior. Tests will make a fresh database, so they do not depend on the learner's database file."
      ],
      "check": "Why should tests use a fresh database?",
      "links": [],
      "command": "mkdir -p tests",
      "output": "Expected: tests created.",
      "focus": null,
      "eventId": "step:7"
    },
    {
      "id": 8,
      "title": "Create package metadata",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "",
      "highlight": [],
      "goal": "Create package metadata",
      "mentor": [
        "Start with an empty package configuration file. It will declare the build backend, package identity, entry point and the SQL scripts shipped with the package."
      ],
      "check": "What type of file is pyproject.toml?",
      "links": [],
      "command": "touch pyproject.toml",
      "output": "Expected: empty pyproject.toml created.",
      "focus": null,
      "eventId": "file:pyproject.toml"
    },
    {
      "id": 9,
      "title": "Declare the pinned build backend",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n",
      "highlight": [
        [
          1,
          3
        ]
      ],
      "goal": "Declare the pinned build backend",
      "mentor": [
        "Reuse the same pinned setuptools build backend from the modular Python lesson. The backend packages the Python modules and SQL files into an installable project."
      ],
      "check": "Why pin setuptools?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:9"
    },
    {
      "id": 10,
      "title": "Name the package and Python version",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"store-sql\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = []\n",
      "highlight": [
        [
          5,
          9
        ]
      ],
      "goal": "Name the package and Python version",
      "mentor": [
        "Declare an independent package for this lesson. SQLite is available through Python's standard library, so the application itself needs no third party runtime dependencies."
      ],
      "check": "Why is dependencies empty here?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:10"
    },
    {
      "id": 11,
      "title": "Register the installed command",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"store-sql\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = []\n\n[project.scripts]\nstore-query = \"store_sql.cli:main\"\n",
      "highlight": [
        [
          11,
          12
        ]
      ],
      "goal": "Register the installed command",
      "mentor": [
        "Give the project a named terminal command rather than relying on the current source directory. The installer will call the CLI function after we implement it."
      ],
      "check": "Where does store-query start executing?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:11"
    },
    {
      "id": 12,
      "title": "Include SQL scripts in the package",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"store-sql\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = []\n\n[project.scripts]\nstore-query = \"store_sql.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.setuptools.package-data]\nstore_sql = [\"*.sql\"]\n",
      "highlight": [
        [
          14,
          18
        ]
      ],
      "goal": "Include SQL scripts in the package",
      "mentor": [
        "The database setup will read real SQL files packaged alongside Python code. Tell setuptools to locate src packages and include those scripts during installation."
      ],
      "check": "Why include SQL files as package data?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:12"
    },
    {
      "id": 13,
      "title": "Pin the test dependency",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"store-sql\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = []\n\n[project.scripts]\nstore-query = \"store_sql.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.setuptools.package-data]\nstore_sql = [\"*.sql\"]\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]\n",
      "highlight": [
        [
          20,
          21
        ]
      ],
      "goal": "Pin the test dependency",
      "mentor": [
        "Keep the test framework separate from the application runtime. The development group uses the same pytest version as our prerequisite, allowing our real database tests to run reproducibly."
      ],
      "check": "Does the application require pytest at runtime?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:13"
    },
    {
      "id": 14,
      "title": "Create the package marker",
      "phase": "Package foundations",
      "path": "src/store_sql/__init__.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the package marker",
      "mentor": [
        "Python needs a package entry point so our files can be imported consistently. Create the empty initializer first, then record a version for the reusable interface."
      ],
      "check": "What is the role of __init__.py?",
      "links": [],
      "command": "touch src/store_sql/__init__.py",
      "output": "Expected: empty src/store_sql/__init__.py created.",
      "focus": null,
      "eventId": "file:src/store_sql/__init__.py"
    },
    {
      "id": 15,
      "title": "Define the package version",
      "phase": "Package foundations",
      "path": "src/store_sql/__init__.py",
      "snapshot": "__version__ = \"0.1.0\"\n",
      "highlight": [
        [
          1,
          1
        ]
      ],
      "goal": "Define the package version",
      "mentor": [
        "The package structure is ready. Expose a small version string so future learners can identify which version of the SQLite example they installed and tested."
      ],
      "check": "Which version will be exposed?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:15"
    },
    {
      "id": 16,
      "title": "Create the schema script",
      "phase": "Create the store database",
      "path": "src/store_sql/schema.sql",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the schema script",
      "mentor": [
        "A relational database organizes information into tables with named columns. Start a schema script that will define the structure for customers, their orders and order items."
      ],
      "check": "What is a schema?",
      "links": [],
      "command": "touch src/store_sql/schema.sql",
      "output": "Expected: empty src/store_sql/schema.sql created.",
      "focus": null,
      "eventId": "file:src/store_sql/schema.sql"
    },
    {
      "id": 17,
      "title": "Create the customers table",
      "phase": "Create the store database",
      "path": "src/store_sql/schema.sql",
      "snapshot": "CREATE TABLE customers (\n    id INTEGER PRIMARY KEY,\n    name TEXT NOT NULL,\n    city TEXT\n);\n",
      "highlight": [
        [
          1,
          5
        ]
      ],
      "goal": "Create the customers table",
      "mentor": [
        "Each customer is one row, and the columns describe its identity, name and city. A primary key makes each row uniquely identifiable even when names match."
      ],
      "check": "What distinguishes customers with identical names?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:17"
    },
    {
      "id": 18,
      "title": "Link orders to customers",
      "phase": "Create the store database",
      "path": "src/store_sql/schema.sql",
      "snapshot": "CREATE TABLE customers (\n    id INTEGER PRIMARY KEY,\n    name TEXT NOT NULL,\n    city TEXT\n);\n\nCREATE TABLE orders (\n    id INTEGER PRIMARY KEY,\n    customer_id INTEGER NOT NULL REFERENCES customers(id),\n    ordered_on TEXT NOT NULL\n);\n",
      "highlight": [
        [
          7,
          11
        ]
      ],
      "goal": "Link orders to customers",
      "mentor": [
        "A single customer can place many orders. Store each order with its own identifier, referencing the customer's primary key rather than repeating their name and city."
      ],
      "check": "What does customer_id refer to?",
      "links": [
        17
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:18"
    },
    {
      "id": 19,
      "title": "Link line items to orders",
      "phase": "Create the store database",
      "path": "src/store_sql/schema.sql",
      "snapshot": "CREATE TABLE customers (\n    id INTEGER PRIMARY KEY,\n    name TEXT NOT NULL,\n    city TEXT\n);\n\nCREATE TABLE orders (\n    id INTEGER PRIMARY KEY,\n    customer_id INTEGER NOT NULL REFERENCES customers(id),\n    ordered_on TEXT NOT NULL\n);\n\nCREATE TABLE order_items (\n    id INTEGER PRIMARY KEY,\n    order_id INTEGER NOT NULL REFERENCES orders(id),\n    product TEXT NOT NULL,\n    quantity INTEGER NOT NULL CHECK (quantity > 0),\n    unit_price_cents INTEGER NOT NULL CHECK (unit_price_cents >= 0)\n);\n",
      "highlight": [
        [
          13,
          19
        ]
      ],
      "goal": "Link line items to orders",
      "mentor": [
        "An order can include several products. Each item row records quantity and unit price in integer cents, with checks to prevent meaningless negative quantities or prices."
      ],
      "check": "Why store prices as cents?",
      "links": [
        18
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:19"
    },
    {
      "id": 20,
      "title": "Create the fixture script",
      "phase": "Create the store database",
      "path": "src/store_sql/seed.sql",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the fixture script",
      "mentor": [
        "Our tables are defined but contain no data. Create a separate seed script with a few fictional records so every query can be checked against exact rows."
      ],
      "check": "What is seed data?",
      "links": [],
      "command": "touch src/store_sql/seed.sql",
      "output": "Expected: empty src/store_sql/seed.sql created.",
      "focus": null,
      "eventId": "file:src/store_sql/seed.sql"
    },
    {
      "id": 21,
      "title": "Insert three synthetic customers",
      "phase": "Create the store database",
      "path": "src/store_sql/seed.sql",
      "snapshot": "INSERT INTO customers (id, name, city) VALUES\n    (1, 'Ada', 'Austin'),\n    (2, 'Ben', NULL),\n    (3, 'Cy', 'Austin');\n",
      "highlight": [
        [
          1,
          4
        ]
      ],
      "goal": "Insert three synthetic customers",
      "mentor": [
        "Insert a small customer set. Ada has a known city, Ben has no city, and Cy will have no orders so later left joins reveal missing matches."
      ],
      "check": "What does NULL mean for Ben's city?",
      "links": [
        17
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:21"
    },
    {
      "id": 22,
      "title": "Insert orders on known dates",
      "phase": "Create the store database",
      "path": "src/store_sql/seed.sql",
      "snapshot": "INSERT INTO customers (id, name, city) VALUES\n    (1, 'Ada', 'Austin'),\n    (2, 'Ben', NULL),\n    (3, 'Cy', 'Austin');\n\nINSERT INTO orders (id, customer_id, ordered_on) VALUES\n    (10, 1, '2025-01-15'),\n    (11, 1, '2025-02-01'),\n    (12, 2, '2025-02-10');\n",
      "highlight": [
        [
          6,
          9
        ]
      ],
      "goal": "Insert orders on known dates",
      "mentor": [
        "Now insert orders for Ada and Ben, leaving Cy without an order. Choose fixed ISO dates so sorting and date range filtering have deterministic outcomes."
      ],
      "check": "Why do the order dates use YYYY-MM-DD?",
      "links": [
        18
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:22"
    },
    {
      "id": 23,
      "title": "Add priced order items",
      "phase": "Create the store database",
      "path": "src/store_sql/seed.sql",
      "snapshot": "INSERT INTO customers (id, name, city) VALUES\n    (1, 'Ada', 'Austin'),\n    (2, 'Ben', NULL),\n    (3, 'Cy', 'Austin');\n\nINSERT INTO orders (id, customer_id, ordered_on) VALUES\n    (10, 1, '2025-01-15'),\n    (11, 1, '2025-02-01'),\n    (12, 2, '2025-02-10');\n\nINSERT INTO order_items (id, order_id, product, quantity, unit_price_cents) VALUES\n    (100, 10, 'Notebook', 2, 500),\n    (101, 10, 'Pen', 1, 300),\n    (102, 11, 'Bag', 1, 2500),\n    (103, 12, 'Pen', 3, 300);\n",
      "highlight": [
        [
          11,
          15
        ]
      ],
      "goal": "Add priced order items",
      "mentor": [
        "Populate the linked line items to give Ada two products in her first order and a third later. Ben has one item for comparison in grouped results."
      ],
      "check": "How much revenue does order 10 contain?",
      "links": [
        19
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:23"
    },
    {
      "id": 24,
      "title": "Create the named query module",
      "phase": "Read and combine rows",
      "path": "src/store_sql/queries.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the named query module",
      "mentor": [
        "With the fixture defined, prepare a module of known SELECT statements. The application will select SQL by name, not execute arbitrary text received from the terminal."
      ],
      "check": "Why use named queries?",
      "links": [],
      "command": "touch src/store_sql/queries.py",
      "output": "Expected: empty src/store_sql/queries.py created.",
      "focus": null,
      "eventId": "file:src/store_sql/queries.py"
    },
    {
      "id": 25,
      "title": "Select columns from customers",
      "phase": "Read and combine rows",
      "path": "src/store_sql/queries.py",
      "snapshot": "QUERIES: dict[str, str] = {\n    \"customers\": \"\"\"SELECT id, name, city\n        FROM customers ORDER BY id\"\"\",\n",
      "highlight": [
        [
          1,
          3
        ]
      ],
      "goal": "Select columns from customers",
      "mentor": [
        "Begin with an ordinary SELECT to project only the columns we need. ORDER BY id makes the displayed order predictable without changing the underlying table."
      ],
      "check": "What does SELECT id, name, city return?",
      "links": [
        17
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:25"
    },
    {
      "id": 26,
      "title": "Filter by city with a placeholder",
      "phase": "Read and combine rows",
      "path": "src/store_sql/queries.py",
      "snapshot": "QUERIES: dict[str, str] = {\n    \"customers\": \"\"\"SELECT id, name, city\n        FROM customers ORDER BY id\"\"\",\n    \"city\": \"\"\"SELECT id, name\n        FROM customers WHERE city = ? ORDER BY id\"\"\",\n",
      "highlight": [
        [
          4,
          5
        ]
      ],
      "goal": "Filter by city with a placeholder",
      "mentor": [
        "Now restrict the returned rows using WHERE. The question mark is a parameter placeholder, which will receive a city value from Python rather than SQL text."
      ],
      "check": "What does WHERE city = ? do?",
      "links": [
        17
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:26"
    },
    {
      "id": 27,
      "title": "Sort dates and limit rows",
      "phase": "Read and combine rows",
      "path": "src/store_sql/queries.py",
      "snapshot": "QUERIES: dict[str, str] = {\n    \"customers\": \"\"\"SELECT id, name, city\n        FROM customers ORDER BY id\"\"\",\n    \"city\": \"\"\"SELECT id, name\n        FROM customers WHERE city = ? ORDER BY id\"\"\",\n    \"recent\": \"\"\"SELECT id, ordered_on\n        FROM orders ORDER BY ordered_on DESC, id\n        LIMIT 2\"\"\",\n",
      "highlight": [
        [
          6,
          8
        ]
      ],
      "goal": "Sort dates and limit rows",
      "mentor": [
        "Orders have dates, so arrange the latest orders first using descending order. LIMIT then returns only the first two results; the id breaks equal date ties."
      ],
      "check": "Does LIMIT select two rows before or after ORDER BY?",
      "links": [
        18
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:27"
    },
    {
      "id": 28,
      "title": "Find missing city values",
      "phase": "Read and combine rows",
      "path": "src/store_sql/queries.py",
      "snapshot": "QUERIES: dict[str, str] = {\n    \"customers\": \"\"\"SELECT id, name, city\n        FROM customers ORDER BY id\"\"\",\n    \"city\": \"\"\"SELECT id, name\n        FROM customers WHERE city = ? ORDER BY id\"\"\",\n    \"recent\": \"\"\"SELECT id, ordered_on\n        FROM orders ORDER BY ordered_on DESC, id\n        LIMIT 2\"\"\",\n    \"unknown-city\": \"\"\"SELECT id, name, city\n        FROM customers WHERE city IS NULL ORDER BY id\"\"\",\n",
      "highlight": [
        [
          9,
          10
        ]
      ],
      "goal": "Find missing city values",
      "mentor": [
        "A missing value is represented by NULL in SQL. Unlike ordinary values, NULL must be tested using IS NULL rather than comparison with an equals sign."
      ],
      "check": "How do you find rows whose city is missing?",
      "links": [
        17
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:28"
    },
    {
      "id": 29,
      "title": "Join customers to existing orders",
      "phase": "Read and combine rows",
      "path": "src/store_sql/queries.py",
      "snapshot": "QUERIES: dict[str, str] = {\n    \"customers\": \"\"\"SELECT id, name, city\n        FROM customers ORDER BY id\"\"\",\n    \"city\": \"\"\"SELECT id, name\n        FROM customers WHERE city = ? ORDER BY id\"\"\",\n    \"recent\": \"\"\"SELECT id, ordered_on\n        FROM orders ORDER BY ordered_on DESC, id\n        LIMIT 2\"\"\",\n    \"unknown-city\": \"\"\"SELECT id, name, city\n        FROM customers WHERE city IS NULL ORDER BY id\"\"\",\n    \"orders\": \"\"\"SELECT c.name, o.id AS order_id, o.ordered_on\n        FROM customers AS c\n        INNER JOIN orders AS o ON c.id = o.customer_id\n        ORDER BY o.id\"\"\",\n",
      "highlight": [
        [
          11,
          14
        ]
      ],
      "goal": "Join customers to existing orders",
      "mentor": [
        "Columns from two tables can appear in the same result. Use aliases and match the customer primary key to the order foreign key with INNER JOIN."
      ],
      "check": "Why does Cy not appear in this query?",
      "links": [
        18,
        17
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:29"
    },
    {
      "id": 30,
      "title": "Keep customers with no matching order",
      "phase": "Read and combine rows",
      "path": "src/store_sql/queries.py",
      "snapshot": "QUERIES: dict[str, str] = {\n    \"customers\": \"\"\"SELECT id, name, city\n        FROM customers ORDER BY id\"\"\",\n    \"city\": \"\"\"SELECT id, name\n        FROM customers WHERE city = ? ORDER BY id\"\"\",\n    \"recent\": \"\"\"SELECT id, ordered_on\n        FROM orders ORDER BY ordered_on DESC, id\n        LIMIT 2\"\"\",\n    \"unknown-city\": \"\"\"SELECT id, name, city\n        FROM customers WHERE city IS NULL ORDER BY id\"\"\",\n    \"orders\": \"\"\"SELECT c.name, o.id AS order_id, o.ordered_on\n        FROM customers AS c\n        INNER JOIN orders AS o ON c.id = o.customer_id\n        ORDER BY o.id\"\"\",\n    \"left-join\": \"\"\"SELECT c.name, o.id AS order_id\n        FROM customers AS c\n        LEFT JOIN orders AS o ON c.id = o.customer_id\n        ORDER BY c.id, o.id\"\"\",\n",
      "highlight": [
        [
          15,
          18
        ]
      ],
      "goal": "Keep customers with no matching order",
      "mentor": [
        "The inner join omitted Cy because no order references that customer. A LEFT JOIN keeps every customer, filling the missing order identifier with a SQL NULL."
      ],
      "check": "What order_id does Cy receive with a LEFT JOIN?",
      "links": [
        18,
        17
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:30"
    },
    {
      "id": 31,
      "title": "Group and count matching orders",
      "phase": "Aggregate and bind values",
      "path": "src/store_sql/queries.py",
      "snapshot": "QUERIES: dict[str, str] = {\n    \"customers\": \"\"\"SELECT id, name, city\n        FROM customers ORDER BY id\"\"\",\n    \"city\": \"\"\"SELECT id, name\n        FROM customers WHERE city = ? ORDER BY id\"\"\",\n    \"recent\": \"\"\"SELECT id, ordered_on\n        FROM orders ORDER BY ordered_on DESC, id\n        LIMIT 2\"\"\",\n    \"unknown-city\": \"\"\"SELECT id, name, city\n        FROM customers WHERE city IS NULL ORDER BY id\"\"\",\n    \"orders\": \"\"\"SELECT c.name, o.id AS order_id, o.ordered_on\n        FROM customers AS c\n        INNER JOIN orders AS o ON c.id = o.customer_id\n        ORDER BY o.id\"\"\",\n    \"left-join\": \"\"\"SELECT c.name, o.id AS order_id\n        FROM customers AS c\n        LEFT JOIN orders AS o ON c.id = o.customer_id\n        ORDER BY c.id, o.id\"\"\",\n    \"counts\": \"\"\"SELECT c.name, COUNT(o.id) AS order_count\n        FROM customers AS c\n        LEFT JOIN orders AS o ON c.id = o.customer_id\n        GROUP BY c.id, c.name ORDER BY c.id\"\"\",\n",
      "highlight": [
        [
          19,
          22
        ]
      ],
      "goal": "Group and count matching orders",
      "mentor": [
        "The left join can produce several rows for Ada. GROUP BY collects each customer's rows, and COUNT of the order identifier ignores missing matches, giving Cy zero."
      ],
      "check": "Why COUNT(o.id) instead of COUNT(*) here?",
      "links": [
        30,
        18
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:31"
    },
    {
      "id": 32,
      "title": "Calculate revenue across three tables",
      "phase": "Aggregate and bind values",
      "path": "src/store_sql/queries.py",
      "snapshot": "QUERIES: dict[str, str] = {\n    \"customers\": \"\"\"SELECT id, name, city\n        FROM customers ORDER BY id\"\"\",\n    \"city\": \"\"\"SELECT id, name\n        FROM customers WHERE city = ? ORDER BY id\"\"\",\n    \"recent\": \"\"\"SELECT id, ordered_on\n        FROM orders ORDER BY ordered_on DESC, id\n        LIMIT 2\"\"\",\n    \"unknown-city\": \"\"\"SELECT id, name, city\n        FROM customers WHERE city IS NULL ORDER BY id\"\"\",\n    \"orders\": \"\"\"SELECT c.name, o.id AS order_id, o.ordered_on\n        FROM customers AS c\n        INNER JOIN orders AS o ON c.id = o.customer_id\n        ORDER BY o.id\"\"\",\n    \"left-join\": \"\"\"SELECT c.name, o.id AS order_id\n        FROM customers AS c\n        LEFT JOIN orders AS o ON c.id = o.customer_id\n        ORDER BY c.id, o.id\"\"\",\n    \"counts\": \"\"\"SELECT c.name, COUNT(o.id) AS order_count\n        FROM customers AS c\n        LEFT JOIN orders AS o ON c.id = o.customer_id\n        GROUP BY c.id, c.name ORDER BY c.id\"\"\",\n    \"revenue\": \"\"\"SELECT c.name,\n        COALESCE(SUM(i.quantity * i.unit_price_cents), 0) AS revenue_cents\n        FROM customers AS c\n        LEFT JOIN orders AS o ON c.id = o.customer_id\n        LEFT JOIN order_items AS i ON o.id = i.order_id\n        GROUP BY c.id, c.name ORDER BY c.id\"\"\",\n",
      "highlight": [
        [
          23,
          28
        ]
      ],
      "goal": "Calculate revenue across three tables",
      "mentor": [
        "Revenue requires the line item's quantity and unit price, not merely the order count. Join customers through orders to items, sum each product, and show zero for missing sales."
      ],
      "check": "Why join orders before order_items?",
      "links": [
        17,
        18,
        19
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:32"
    },
    {
      "id": 33,
      "title": "Filter aggregated revenue using HAVING",
      "phase": "Aggregate and bind values",
      "path": "src/store_sql/queries.py",
      "snapshot": "QUERIES: dict[str, str] = {\n    \"customers\": \"\"\"SELECT id, name, city\n        FROM customers ORDER BY id\"\"\",\n    \"city\": \"\"\"SELECT id, name\n        FROM customers WHERE city = ? ORDER BY id\"\"\",\n    \"recent\": \"\"\"SELECT id, ordered_on\n        FROM orders ORDER BY ordered_on DESC, id\n        LIMIT 2\"\"\",\n    \"unknown-city\": \"\"\"SELECT id, name, city\n        FROM customers WHERE city IS NULL ORDER BY id\"\"\",\n    \"orders\": \"\"\"SELECT c.name, o.id AS order_id, o.ordered_on\n        FROM customers AS c\n        INNER JOIN orders AS o ON c.id = o.customer_id\n        ORDER BY o.id\"\"\",\n    \"left-join\": \"\"\"SELECT c.name, o.id AS order_id\n        FROM customers AS c\n        LEFT JOIN orders AS o ON c.id = o.customer_id\n        ORDER BY c.id, o.id\"\"\",\n    \"counts\": \"\"\"SELECT c.name, COUNT(o.id) AS order_count\n        FROM customers AS c\n        LEFT JOIN orders AS o ON c.id = o.customer_id\n        GROUP BY c.id, c.name ORDER BY c.id\"\"\",\n    \"revenue\": \"\"\"SELECT c.name,\n        COALESCE(SUM(i.quantity * i.unit_price_cents), 0) AS revenue_cents\n        FROM customers AS c\n        LEFT JOIN orders AS o ON c.id = o.customer_id\n        LEFT JOIN order_items AS i ON o.id = i.order_id\n        GROUP BY c.id, c.name ORDER BY c.id\"\"\",\n    \"high-revenue\": \"\"\"SELECT c.name,\n        SUM(i.quantity * i.unit_price_cents) AS revenue_cents\n        FROM customers AS c\n        INNER JOIN orders AS o ON c.id = o.customer_id\n        INNER JOIN order_items AS i ON o.id = i.order_id\n        GROUP BY c.id, c.name\n        HAVING SUM(i.quantity * i.unit_price_cents) >= 2000\n        ORDER BY c.id\"\"\",\n",
      "highlight": [
        [
          29,
          36
        ]
      ],
      "goal": "Filter aggregated revenue using HAVING",
      "mentor": [
        "WHERE filters individual rows, while HAVING filters groups after aggregation. Use a fixed two thousand cent threshold to identify customers whose combined purchases reach twenty dollars."
      ],
      "check": "Which clause filters the computed groups?",
      "links": [
        19
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:33"
    },
    {
      "id": 34,
      "title": "Filter order dates before summing",
      "phase": "Aggregate and bind values",
      "path": "src/store_sql/queries.py",
      "snapshot": "QUERIES: dict[str, str] = {\n    \"customers\": \"\"\"SELECT id, name, city\n        FROM customers ORDER BY id\"\"\",\n    \"city\": \"\"\"SELECT id, name\n        FROM customers WHERE city = ? ORDER BY id\"\"\",\n    \"recent\": \"\"\"SELECT id, ordered_on\n        FROM orders ORDER BY ordered_on DESC, id\n        LIMIT 2\"\"\",\n    \"unknown-city\": \"\"\"SELECT id, name, city\n        FROM customers WHERE city IS NULL ORDER BY id\"\"\",\n    \"orders\": \"\"\"SELECT c.name, o.id AS order_id, o.ordered_on\n        FROM customers AS c\n        INNER JOIN orders AS o ON c.id = o.customer_id\n        ORDER BY o.id\"\"\",\n    \"left-join\": \"\"\"SELECT c.name, o.id AS order_id\n        FROM customers AS c\n        LEFT JOIN orders AS o ON c.id = o.customer_id\n        ORDER BY c.id, o.id\"\"\",\n    \"counts\": \"\"\"SELECT c.name, COUNT(o.id) AS order_count\n        FROM customers AS c\n        LEFT JOIN orders AS o ON c.id = o.customer_id\n        GROUP BY c.id, c.name ORDER BY c.id\"\"\",\n    \"revenue\": \"\"\"SELECT c.name,\n        COALESCE(SUM(i.quantity * i.unit_price_cents), 0) AS revenue_cents\n        FROM customers AS c\n        LEFT JOIN orders AS o ON c.id = o.customer_id\n        LEFT JOIN order_items AS i ON o.id = i.order_id\n        GROUP BY c.id, c.name ORDER BY c.id\"\"\",\n    \"high-revenue\": \"\"\"SELECT c.name,\n        SUM(i.quantity * i.unit_price_cents) AS revenue_cents\n        FROM customers AS c\n        INNER JOIN orders AS o ON c.id = o.customer_id\n        INNER JOIN order_items AS i ON o.id = i.order_id\n        GROUP BY c.id, c.name\n        HAVING SUM(i.quantity * i.unit_price_cents) >= 2000\n        ORDER BY c.id\"\"\",\n    \"date-revenue\": \"\"\"SELECT c.name,\n        SUM(i.quantity * i.unit_price_cents) AS revenue_cents\n        FROM customers AS c\n        INNER JOIN orders AS o ON c.id = o.customer_id\n        INNER JOIN order_items AS i ON o.id = i.order_id\n        WHERE o.ordered_on >= ? AND o.ordered_on < ?\n        GROUP BY c.id, c.name ORDER BY c.id\"\"\",\n}\n",
      "highlight": [
        [
          37,
          44
        ]
      ],
      "goal": "Filter order dates before summing",
      "mentor": [
        "The previous totals covered all dates. Filter order dates before aggregating to calculate revenue in a supplied period; the start is inclusive and the end is exclusive."
      ],
      "check": "Does an order on the end date count?",
      "links": [
        18,
        19
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:34"
    },
    {
      "id": 35,
      "title": "Create the database access module",
      "phase": "Connect the Python CLI",
      "path": "src/store_sql/database.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the database access module",
      "mentor": [
        "The schema, fixture and named queries are ready. We need a small Python layer that creates the database once and later reads only from that database."
      ],
      "check": "Why separate database access from the CLI?",
      "links": [],
      "command": "touch src/store_sql/database.py",
      "output": "Expected: empty src/store_sql/database.py created.",
      "focus": null,
      "eventId": "file:src/store_sql/database.py"
    },
    {
      "id": 36,
      "title": "Import local database helpers",
      "phase": "Connect the Python CLI",
      "path": "src/store_sql/database.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import dataclass\nfrom importlib.resources import files\nfrom pathlib import Path\n\nfrom .queries import QUERIES\n",
      "highlight": [
        [
          1,
          7
        ]
      ],
      "goal": "Import local database helpers",
      "mentor": [
        "Import SQLite and file resource helpers from the standard library. The context manager will close connections after each operation, and the package resource reader locates installed SQL scripts."
      ],
      "check": "Why use package resources for SQL files?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:36"
    },
    {
      "id": 37,
      "title": "Define a typed query result",
      "phase": "Connect the Python CLI",
      "path": "src/store_sql/database.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import dataclass\nfrom importlib.resources import files\nfrom pathlib import Path\n\nfrom .queries import QUERIES\n\n\nSqlValue = int | str | None\n\n\n@dataclass(frozen=True)\nclass QueryResult:\n    columns: tuple[str, ...]\n    rows: list[tuple[SqlValue, ...]]\n",
      "highlight": [
        [
          10,
          16
        ]
      ],
      "goal": "Define a typed query result",
      "mentor": [
        "Reuse the dataclass and typed collections from D01-M22. Store column names separately from rows, preserving integers, text and missing values so JSON output reflects actual SQLite results."
      ],
      "check": "Why keep column names alongside rows?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:37"
    },
    {
      "id": 38,
      "title": "Create a new database file",
      "phase": "Connect the Python CLI",
      "path": "src/store_sql/database.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import dataclass\nfrom importlib.resources import files\nfrom pathlib import Path\n\nfrom .queries import QUERIES\n\n\nSqlValue = int | str | None\n\n\n@dataclass(frozen=True)\nclass QueryResult:\n    columns: tuple[str, ...]\n    rows: list[tuple[SqlValue, ...]]\n\n\ndef initialize(path: Path) -> None:\n    with path.open(\"xb\"):\n        pass\n    try:\n        with closing(sqlite3.connect(path)) as conn:\n            conn.execute(\"PRAGMA foreign_keys = ON\")\n",
      "highlight": [
        [
          19,
          24
        ]
      ],
      "goal": "Create a new database file",
      "mentor": [
        "Start setup by creating a new file exclusively. If the destination already exists, this operation fails rather than accidentally replacing a database the learner has already created."
      ],
      "check": "What does the xb file mode protect against?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:38"
    },
    {
      "id": 39,
      "title": "Execute the schema and seed scripts",
      "phase": "Connect the Python CLI",
      "path": "src/store_sql/database.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import dataclass\nfrom importlib.resources import files\nfrom pathlib import Path\n\nfrom .queries import QUERIES\n\n\nSqlValue = int | str | None\n\n\n@dataclass(frozen=True)\nclass QueryResult:\n    columns: tuple[str, ...]\n    rows: list[tuple[SqlValue, ...]]\n\n\ndef initialize(path: Path) -> None:\n    with path.open(\"xb\"):\n        pass\n    try:\n        with closing(sqlite3.connect(path)) as conn:\n            conn.execute(\"PRAGMA foreign_keys = ON\")\n            for name in (\"schema.sql\", \"seed.sql\"):\n                script = files(\"store_sql\").joinpath(name).read_text(encoding=\"utf-8\")\n                conn.executescript(script)\n    except (OSError, sqlite3.Error):\n        path.unlink(missing_ok=True)\n        raise\n",
      "highlight": [
        [
          25,
          30
        ]
      ],
      "goal": "Execute the schema and seed scripts",
      "mentor": [
        "The connection can now create actual database tables. Load the two trusted installed SQL resources, execute them in dependency order, and remove the new file if setup fails."
      ],
      "check": "Which script must execute first?",
      "links": [
        17,
        21,
        12
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:39"
    },
    {
      "id": 40,
      "title": "Open existing data in read-only mode",
      "phase": "Connect the Python CLI",
      "path": "src/store_sql/database.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import dataclass\nfrom importlib.resources import files\nfrom pathlib import Path\n\nfrom .queries import QUERIES\n\n\nSqlValue = int | str | None\n\n\n@dataclass(frozen=True)\nclass QueryResult:\n    columns: tuple[str, ...]\n    rows: list[tuple[SqlValue, ...]]\n\n\ndef initialize(path: Path) -> None:\n    with path.open(\"xb\"):\n        pass\n    try:\n        with closing(sqlite3.connect(path)) as conn:\n            conn.execute(\"PRAGMA foreign_keys = ON\")\n            for name in (\"schema.sql\", \"seed.sql\"):\n                script = files(\"store_sql\").joinpath(name).read_text(encoding=\"utf-8\")\n                conn.executescript(script)\n    except (OSError, sqlite3.Error):\n        path.unlink(missing_ok=True)\n        raise\n\n\ndef open_readonly(path: Path) -> sqlite3.Connection:\n    uri = path.resolve().as_uri() + \"?mode=ro\"\n    return sqlite3.connect(uri, uri=True)\n",
      "highlight": [
        [
          33,
          35
        ]
      ],
      "goal": "Open existing data in read-only mode",
      "mentor": [
        "Initialization is the only operation that writes tables. Open the database through a file URI with mode=ro for query execution, refusing missing files and preventing ordinary database writes."
      ],
      "check": "What happens if mode=ro points at a nonexistent database?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:40"
    },
    {
      "id": 41,
      "title": "Choose a known query and bind parameters",
      "phase": "Connect the Python CLI",
      "path": "src/store_sql/database.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import dataclass\nfrom importlib.resources import files\nfrom pathlib import Path\n\nfrom .queries import QUERIES\n\n\nSqlValue = int | str | None\n\n\n@dataclass(frozen=True)\nclass QueryResult:\n    columns: tuple[str, ...]\n    rows: list[tuple[SqlValue, ...]]\n\n\ndef initialize(path: Path) -> None:\n    with path.open(\"xb\"):\n        pass\n    try:\n        with closing(sqlite3.connect(path)) as conn:\n            conn.execute(\"PRAGMA foreign_keys = ON\")\n            for name in (\"schema.sql\", \"seed.sql\"):\n                script = files(\"store_sql\").joinpath(name).read_text(encoding=\"utf-8\")\n                conn.executescript(script)\n    except (OSError, sqlite3.Error):\n        path.unlink(missing_ok=True)\n        raise\n\n\ndef open_readonly(path: Path) -> sqlite3.Connection:\n    uri = path.resolve().as_uri() + \"?mode=ro\"\n    return sqlite3.connect(uri, uri=True)\n\n\ndef run_query(path: Path, name: str, params: tuple[str, ...] = ()) -> QueryResult:\n    if name not in QUERIES:\n        raise ValueError(\"Unknown query.\")\n    with closing(open_readonly(path)) as conn:\n        cursor = conn.execute(QUERIES[name], params)\n",
      "highlight": [
        [
          38,
          42
        ]
      ],
      "goal": "Choose a known query and bind parameters",
      "mentor": [
        "Check that a requested query name belongs to the fixed dictionary. Then pass its parameter tuple separately to SQLite, so input values cannot alter the SQL statement's structure."
      ],
      "check": "Why pass params separately to execute?",
      "links": [
        40,
        25
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:41"
    },
    {
      "id": 42,
      "title": "Collect column names and actual result rows",
      "phase": "Connect the Python CLI",
      "path": "src/store_sql/database.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import dataclass\nfrom importlib.resources import files\nfrom pathlib import Path\n\nfrom .queries import QUERIES\n\n\nSqlValue = int | str | None\n\n\n@dataclass(frozen=True)\nclass QueryResult:\n    columns: tuple[str, ...]\n    rows: list[tuple[SqlValue, ...]]\n\n\ndef initialize(path: Path) -> None:\n    with path.open(\"xb\"):\n        pass\n    try:\n        with closing(sqlite3.connect(path)) as conn:\n            conn.execute(\"PRAGMA foreign_keys = ON\")\n            for name in (\"schema.sql\", \"seed.sql\"):\n                script = files(\"store_sql\").joinpath(name).read_text(encoding=\"utf-8\")\n                conn.executescript(script)\n    except (OSError, sqlite3.Error):\n        path.unlink(missing_ok=True)\n        raise\n\n\ndef open_readonly(path: Path) -> sqlite3.Connection:\n    uri = path.resolve().as_uri() + \"?mode=ro\"\n    return sqlite3.connect(uri, uri=True)\n\n\ndef run_query(path: Path, name: str, params: tuple[str, ...] = ()) -> QueryResult:\n    if name not in QUERIES:\n        raise ValueError(\"Unknown query.\")\n    with closing(open_readonly(path)) as conn:\n        cursor = conn.execute(QUERIES[name], params)\n        columns = tuple(item[0] for item in cursor.description)\n        rows = cursor.fetchall()\n        return QueryResult(columns, rows)\n",
      "highlight": [
        [
          43,
          45
        ]
      ],
      "goal": "Collect column names and actual result rows",
      "mentor": [
        "Once SQLite executes the SELECT statement, its cursor contains the result metadata and rows. Read both into the typed record while the connection is still open."
      ],
      "check": "What does fetchall return?",
      "links": [
        37
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:42"
    },
    {
      "id": 43,
      "title": "Create the terminal interface",
      "phase": "Connect the Python CLI",
      "path": "src/store_sql/cli.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the terminal interface",
      "mentor": [
        "The database functions can already be called by Python code. Create a command line interface so learners can initialize the fixture and run every named query themselves."
      ],
      "check": "What will the CLI expose?",
      "links": [],
      "command": "touch src/store_sql/cli.py",
      "output": "Expected: empty src/store_sql/cli.py created.",
      "focus": null,
      "eventId": "file:src/store_sql/cli.py"
    },
    {
      "id": 44,
      "title": "Import command parsing and JSON tools",
      "phase": "Connect the Python CLI",
      "path": "src/store_sql/cli.py",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom .database import initialize, run_query\nfrom .queries import QUERIES\n",
      "highlight": [
        [
          1,
          9
        ]
      ],
      "goal": "Import command parsing and JSON tools",
      "mentor": [
        "The CLI will interpret command arguments, report errors, and convert the typed query result to JSON. Import only the tools needed to connect those responsibilities."
      ],
      "check": "Why convert the dataclass using asdict?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:44"
    },
    {
      "id": 45,
      "title": "Declare init and query subcommands",
      "phase": "Connect the Python CLI",
      "path": "src/store_sql/cli.py",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom .database import initialize, run_query\nfrom .queries import QUERIES\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Explore a tiny SQLite store.\")\n    actions = parser.add_subparsers(dest=\"action\", required=True)\n    init = actions.add_parser(\"init\")\n    init.add_argument(\"db\", type=Path)\n    query = actions.add_parser(\"query\")\n    query.add_argument(\"db\", type=Path)\n",
      "highlight": [
        [
          12,
          18
        ]
      ],
      "goal": "Declare init and query subcommands",
      "mentor": [
        "The command receives an action and database path. Add required subcommands so creating the fixture and retrieving rows are explicit operations rather than ambiguous arguments."
      ],
      "check": "What is a subcommand?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:45"
    },
    {
      "id": 46,
      "title": "Restrict query names and accept values",
      "phase": "Connect the Python CLI",
      "path": "src/store_sql/cli.py",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom .database import initialize, run_query\nfrom .queries import QUERIES\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Explore a tiny SQLite store.\")\n    actions = parser.add_subparsers(dest=\"action\", required=True)\n    init = actions.add_parser(\"init\")\n    init.add_argument(\"db\", type=Path)\n    query = actions.add_parser(\"query\")\n    query.add_argument(\"db\", type=Path)\n    query.add_argument(\"name\", choices=QUERIES)\n    query.add_argument(\"params\", nargs=\"*\")\n    args = parser.parse_args()\n",
      "highlight": [
        [
          19,
          21
        ]
      ],
      "goal": "Restrict query names and accept values",
      "mentor": [
        "The query action accepts a name from the dictionary and any positional parameter values. SQLite will receive those values separately, with incorrect counts handled as controlled failures."
      ],
      "check": "How does the CLI reject unsupported query names?",
      "links": [
        25
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:46"
    },
    {
      "id": 47,
      "title": "Run the requested database operation",
      "phase": "Connect the Python CLI",
      "path": "src/store_sql/cli.py",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom .database import initialize, run_query\nfrom .queries import QUERIES\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Explore a tiny SQLite store.\")\n    actions = parser.add_subparsers(dest=\"action\", required=True)\n    init = actions.add_parser(\"init\")\n    init.add_argument(\"db\", type=Path)\n    query = actions.add_parser(\"query\")\n    query.add_argument(\"db\", type=Path)\n    query.add_argument(\"name\", choices=QUERIES)\n    query.add_argument(\"params\", nargs=\"*\")\n    args = parser.parse_args()\n    try:\n        if args.action == \"init\":\n            initialize(args.db)\n            print(\"Created synthetic store database.\")\n        else:\n            result = run_query(args.db, args.name, tuple(args.params))\n            print(json.dumps(asdict(result)))\n",
      "highlight": [
        [
          22,
          28
        ]
      ],
      "goal": "Run the requested database operation",
      "mentor": [
        "Connect the parsed arguments to the appropriate function. Initialize a new fixture only on request; otherwise run the named query and serialize the exact column and row results."
      ],
      "check": "What format does a successful query print?",
      "links": [
        38,
        41
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:47"
    },
    {
      "id": 48,
      "title": "Return controlled errors and status codes",
      "phase": "Connect the Python CLI",
      "path": "src/store_sql/cli.py",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom .database import initialize, run_query\nfrom .queries import QUERIES\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Explore a tiny SQLite store.\")\n    actions = parser.add_subparsers(dest=\"action\", required=True)\n    init = actions.add_parser(\"init\")\n    init.add_argument(\"db\", type=Path)\n    query = actions.add_parser(\"query\")\n    query.add_argument(\"db\", type=Path)\n    query.add_argument(\"name\", choices=QUERIES)\n    query.add_argument(\"params\", nargs=\"*\")\n    args = parser.parse_args()\n    try:\n        if args.action == \"init\":\n            initialize(args.db)\n            print(\"Created synthetic store database.\")\n        else:\n            result = run_query(args.db, args.name, tuple(args.params))\n            print(json.dumps(asdict(result)))\n    except (OSError, ValueError, sqlite3.Error) as error:\n        print(f\"Error: {error}\", file=sys.stderr)\n        return 1\n    return 0\n",
      "highlight": [
        [
          29,
          32
        ]
      ],
      "goal": "Return controlled errors and status codes",
      "mentor": [
        "Finish the CLI by handling file, SQL and input errors. Successful commands exit zero; operational failures print a concise message to standard error and exit one."
      ],
      "check": "Why return a nonzero status for an error?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:48"
    },
    {
      "id": 49,
      "title": "Create the SQLite tests",
      "phase": "Verify the SQL contract",
      "path": "tests/test_store.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the SQLite tests",
      "mentor": [
        "The CLI and data layer are complete. Create the test file so every query produces verifiable rows, and test database boundaries without relying on the simulator."
      ],
      "check": "What is a test assertion?",
      "links": [],
      "command": "touch tests/test_store.py",
      "output": "Expected: empty tests/test_store.py created.",
      "focus": null,
      "eventId": "file:tests/test_store.py"
    },
    {
      "id": 50,
      "title": "Import pytest and database operations",
      "phase": "Verify the SQL contract",
      "path": "tests/test_store.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\n\nimport pytest\n\nfrom store_sql.database import initialize, open_readonly, run_query\n",
      "highlight": [
        [
          1,
          6
        ]
      ],
      "goal": "Import pytest and database operations",
      "mentor": [
        "Bring pytest and our actual database functions into the test module. Tests will use the installed application code, not simulated terminal output or a fake SQLite database."
      ],
      "check": "Which code will these tests call?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:50"
    },
    {
      "id": 51,
      "title": "Create an isolated database for each test",
      "phase": "Verify the SQL contract",
      "path": "tests/test_store.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\n\nimport pytest\n\nfrom store_sql.database import initialize, open_readonly, run_query\n\n\n@pytest.fixture\ndef db(tmp_path):\n    path = tmp_path / \"store.db\"\n    initialize(path)\n    return path\n",
      "highlight": [
        [
          9,
          13
        ]
      ],
      "goal": "Create an isolated database for each test",
      "mentor": [
        "Define a pytest fixture that uses a temporary directory. Each test receives a freshly initialized database, making query assertions independent of any changes to a practice file."
      ],
      "check": "What does tmp_path supply?",
      "links": [
        38
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:51"
    },
    {
      "id": 52,
      "title": "Verify SELECT columns and rows",
      "phase": "Verify the SQL contract",
      "path": "tests/test_store.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\n\nimport pytest\n\nfrom store_sql.database import initialize, open_readonly, run_query\n\n\n@pytest.fixture\ndef db(tmp_path):\n    path = tmp_path / \"store.db\"\n    initialize(path)\n    return path\n\n\ndef test_customers(db):\n    result = run_query(db, \"customers\")\n    assert result.columns == (\"id\", \"name\", \"city\")\n    assert result.rows == [(1, \"Ada\", \"Austin\"), (2, \"Ben\", None), (3, \"Cy\", \"Austin\")]\n",
      "highlight": [
        [
          16,
          19
        ]
      ],
      "goal": "Verify SELECT columns and rows",
      "mentor": [
        "Check the simplest query first, including names, cities and returned column order. Ben's city should remain Python None, which becomes JSON null at the command boundary."
      ],
      "check": "Why assert column names as well as rows?",
      "links": [
        25
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:52"
    },
    {
      "id": 53,
      "title": "Verify filtering and safe parameter binding",
      "phase": "Verify the SQL contract",
      "path": "tests/test_store.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\n\nimport pytest\n\nfrom store_sql.database import initialize, open_readonly, run_query\n\n\n@pytest.fixture\ndef db(tmp_path):\n    path = tmp_path / \"store.db\"\n    initialize(path)\n    return path\n\n\ndef test_customers(db):\n    result = run_query(db, \"customers\")\n    assert result.columns == (\"id\", \"name\", \"city\")\n    assert result.rows == [(1, \"Ada\", \"Austin\"), (2, \"Ben\", None), (3, \"Cy\", \"Austin\")]\n\n\ndef test_city_filter(db):\n    assert run_query(db, \"city\", (\"Austin\",)).rows == [(1, \"Ada\"), (3, \"Cy\")]\n    assert run_query(db, \"city\", (\"Elsewhere\",)).rows == []\n    assert run_query(db, \"city\", (\"Austin' OR 1=1 --\",)).rows == []\n",
      "highlight": [
        [
          22,
          25
        ]
      ],
      "goal": "Verify filtering and safe parameter binding",
      "mentor": [
        "Test a normal city filter, an unmatched city, and a value containing SQL looking characters. Because values are bound, the unusual input must not broaden the results."
      ],
      "check": "What should a city that matches nobody return?",
      "links": [
        26
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:53"
    },
    {
      "id": 54,
      "title": "Verify ordering, limits and NULL",
      "phase": "Verify the SQL contract",
      "path": "tests/test_store.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\n\nimport pytest\n\nfrom store_sql.database import initialize, open_readonly, run_query\n\n\n@pytest.fixture\ndef db(tmp_path):\n    path = tmp_path / \"store.db\"\n    initialize(path)\n    return path\n\n\ndef test_customers(db):\n    result = run_query(db, \"customers\")\n    assert result.columns == (\"id\", \"name\", \"city\")\n    assert result.rows == [(1, \"Ada\", \"Austin\"), (2, \"Ben\", None), (3, \"Cy\", \"Austin\")]\n\n\ndef test_city_filter(db):\n    assert run_query(db, \"city\", (\"Austin\",)).rows == [(1, \"Ada\"), (3, \"Cy\")]\n    assert run_query(db, \"city\", (\"Elsewhere\",)).rows == []\n    assert run_query(db, \"city\", (\"Austin' OR 1=1 --\",)).rows == []\n\n\ndef test_recent_orders(db):\n    assert run_query(db, \"recent\").rows == [(12, \"2025-02-10\"), (11, \"2025-02-01\")]\n\n\ndef test_unknown_city(db):\n    assert run_query(db, \"unknown-city\").rows == [(2, \"Ben\", None)]\n",
      "highlight": [
        [
          28,
          33
        ]
      ],
      "goal": "Verify ordering, limits and NULL",
      "mentor": [
        "Check the most recent orders and the missing city query independently. These assertions prove that DESC and LIMIT select the intended rows and IS NULL selects Ben."
      ],
      "check": "Which order is newest in the fixture?",
      "links": [
        27,
        28
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:54"
    },
    {
      "id": 55,
      "title": "Compare inner and left join results",
      "phase": "Verify the SQL contract",
      "path": "tests/test_store.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\n\nimport pytest\n\nfrom store_sql.database import initialize, open_readonly, run_query\n\n\n@pytest.fixture\ndef db(tmp_path):\n    path = tmp_path / \"store.db\"\n    initialize(path)\n    return path\n\n\ndef test_customers(db):\n    result = run_query(db, \"customers\")\n    assert result.columns == (\"id\", \"name\", \"city\")\n    assert result.rows == [(1, \"Ada\", \"Austin\"), (2, \"Ben\", None), (3, \"Cy\", \"Austin\")]\n\n\ndef test_city_filter(db):\n    assert run_query(db, \"city\", (\"Austin\",)).rows == [(1, \"Ada\"), (3, \"Cy\")]\n    assert run_query(db, \"city\", (\"Elsewhere\",)).rows == []\n    assert run_query(db, \"city\", (\"Austin' OR 1=1 --\",)).rows == []\n\n\ndef test_recent_orders(db):\n    assert run_query(db, \"recent\").rows == [(12, \"2025-02-10\"), (11, \"2025-02-01\")]\n\n\ndef test_unknown_city(db):\n    assert run_query(db, \"unknown-city\").rows == [(2, \"Ben\", None)]\n\n\ndef test_inner_join(db):\n    assert run_query(db, \"orders\").rows == [\n        (\"Ada\", 10, \"2025-01-15\"), (\"Ada\", 11, \"2025-02-01\"), (\"Ben\", 12, \"2025-02-10\")]\n\n\ndef test_left_join(db):\n    assert run_query(db, \"left-join\").rows == [(\"Ada\", 10), (\"Ada\", 11), (\"Ben\", 12), (\"Cy\", None)]\n",
      "highlight": [
        [
          36,
          42
        ]
      ],
      "goal": "Compare inner and left join results",
      "mentor": [
        "Verify that the inner join only returns real orders, then confirm the left join additionally includes Cy with no matching order. Both should retain the specified ordering."
      ],
      "check": "What does the left join test expect for Cy?",
      "links": [
        29,
        30
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:55"
    },
    {
      "id": 56,
      "title": "Verify order counts and integer revenue",
      "phase": "Verify the SQL contract",
      "path": "tests/test_store.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\n\nimport pytest\n\nfrom store_sql.database import initialize, open_readonly, run_query\n\n\n@pytest.fixture\ndef db(tmp_path):\n    path = tmp_path / \"store.db\"\n    initialize(path)\n    return path\n\n\ndef test_customers(db):\n    result = run_query(db, \"customers\")\n    assert result.columns == (\"id\", \"name\", \"city\")\n    assert result.rows == [(1, \"Ada\", \"Austin\"), (2, \"Ben\", None), (3, \"Cy\", \"Austin\")]\n\n\ndef test_city_filter(db):\n    assert run_query(db, \"city\", (\"Austin\",)).rows == [(1, \"Ada\"), (3, \"Cy\")]\n    assert run_query(db, \"city\", (\"Elsewhere\",)).rows == []\n    assert run_query(db, \"city\", (\"Austin' OR 1=1 --\",)).rows == []\n\n\ndef test_recent_orders(db):\n    assert run_query(db, \"recent\").rows == [(12, \"2025-02-10\"), (11, \"2025-02-01\")]\n\n\ndef test_unknown_city(db):\n    assert run_query(db, \"unknown-city\").rows == [(2, \"Ben\", None)]\n\n\ndef test_inner_join(db):\n    assert run_query(db, \"orders\").rows == [\n        (\"Ada\", 10, \"2025-01-15\"), (\"Ada\", 11, \"2025-02-01\"), (\"Ben\", 12, \"2025-02-10\")]\n\n\ndef test_left_join(db):\n    assert run_query(db, \"left-join\").rows == [(\"Ada\", 10), (\"Ada\", 11), (\"Ben\", 12), (\"Cy\", None)]\n\n\ndef test_counts(db):\n    assert run_query(db, \"counts\").rows == [(\"Ada\", 2), (\"Ben\", 1), (\"Cy\", 0)]\n\n\ndef test_revenue(db):\n    assert run_query(db, \"revenue\").rows == [(\"Ada\", 3800), (\"Ben\", 900), (\"Cy\", 0)]\n",
      "highlight": [
        [
          45,
          50
        ]
      ],
      "goal": "Verify order counts and integer revenue",
      "mentor": [
        "Now check grouped order counts and revenue, including the zero values for Cy. Exact expected cents prevent a plausible but incorrect join or aggregate from passing."
      ],
      "check": "What is Ada's full revenue in cents?",
      "links": [
        31,
        32
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:56"
    },
    {
      "id": 57,
      "title": "Verify HAVING and date boundaries",
      "phase": "Verify the SQL contract",
      "path": "tests/test_store.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\n\nimport pytest\n\nfrom store_sql.database import initialize, open_readonly, run_query\n\n\n@pytest.fixture\ndef db(tmp_path):\n    path = tmp_path / \"store.db\"\n    initialize(path)\n    return path\n\n\ndef test_customers(db):\n    result = run_query(db, \"customers\")\n    assert result.columns == (\"id\", \"name\", \"city\")\n    assert result.rows == [(1, \"Ada\", \"Austin\"), (2, \"Ben\", None), (3, \"Cy\", \"Austin\")]\n\n\ndef test_city_filter(db):\n    assert run_query(db, \"city\", (\"Austin\",)).rows == [(1, \"Ada\"), (3, \"Cy\")]\n    assert run_query(db, \"city\", (\"Elsewhere\",)).rows == []\n    assert run_query(db, \"city\", (\"Austin' OR 1=1 --\",)).rows == []\n\n\ndef test_recent_orders(db):\n    assert run_query(db, \"recent\").rows == [(12, \"2025-02-10\"), (11, \"2025-02-01\")]\n\n\ndef test_unknown_city(db):\n    assert run_query(db, \"unknown-city\").rows == [(2, \"Ben\", None)]\n\n\ndef test_inner_join(db):\n    assert run_query(db, \"orders\").rows == [\n        (\"Ada\", 10, \"2025-01-15\"), (\"Ada\", 11, \"2025-02-01\"), (\"Ben\", 12, \"2025-02-10\")]\n\n\ndef test_left_join(db):\n    assert run_query(db, \"left-join\").rows == [(\"Ada\", 10), (\"Ada\", 11), (\"Ben\", 12), (\"Cy\", None)]\n\n\ndef test_counts(db):\n    assert run_query(db, \"counts\").rows == [(\"Ada\", 2), (\"Ben\", 1), (\"Cy\", 0)]\n\n\ndef test_revenue(db):\n    assert run_query(db, \"revenue\").rows == [(\"Ada\", 3800), (\"Ben\", 900), (\"Cy\", 0)]\n\n\ndef test_high_revenue(db):\n    assert run_query(db, \"high-revenue\").rows == [(\"Ada\", 3800)]\n\n\ndef test_date_revenue(db):\n    assert run_query(db, \"date-revenue\", (\"2025-02-01\", \"2025-03-01\")).rows == [(\"Ada\", 2500), (\"Ben\", 900)]\n    assert run_query(db, \"date-revenue\", (\"2025-01-01\", \"2025-02-01\")).rows == [(\"Ada\", 1300)]\n",
      "highlight": [
        [
          53,
          59
        ]
      ],
      "goal": "Verify HAVING and date boundaries",
      "mentor": [
        "Test a revenue threshold and a fixed date window. February's revenue must exclude Ada's January order, while a range ending February first must exclude the boundary order."
      ],
      "check": "How much February revenue does Ada have?",
      "links": [
        33,
        34
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:57"
    },
    {
      "id": 58,
      "title": "Verify the database cannot be written through the read connection",
      "phase": "Verify the SQL contract",
      "path": "tests/test_store.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\n\nimport pytest\n\nfrom store_sql.database import initialize, open_readonly, run_query\n\n\n@pytest.fixture\ndef db(tmp_path):\n    path = tmp_path / \"store.db\"\n    initialize(path)\n    return path\n\n\ndef test_customers(db):\n    result = run_query(db, \"customers\")\n    assert result.columns == (\"id\", \"name\", \"city\")\n    assert result.rows == [(1, \"Ada\", \"Austin\"), (2, \"Ben\", None), (3, \"Cy\", \"Austin\")]\n\n\ndef test_city_filter(db):\n    assert run_query(db, \"city\", (\"Austin\",)).rows == [(1, \"Ada\"), (3, \"Cy\")]\n    assert run_query(db, \"city\", (\"Elsewhere\",)).rows == []\n    assert run_query(db, \"city\", (\"Austin' OR 1=1 --\",)).rows == []\n\n\ndef test_recent_orders(db):\n    assert run_query(db, \"recent\").rows == [(12, \"2025-02-10\"), (11, \"2025-02-01\")]\n\n\ndef test_unknown_city(db):\n    assert run_query(db, \"unknown-city\").rows == [(2, \"Ben\", None)]\n\n\ndef test_inner_join(db):\n    assert run_query(db, \"orders\").rows == [\n        (\"Ada\", 10, \"2025-01-15\"), (\"Ada\", 11, \"2025-02-01\"), (\"Ben\", 12, \"2025-02-10\")]\n\n\ndef test_left_join(db):\n    assert run_query(db, \"left-join\").rows == [(\"Ada\", 10), (\"Ada\", 11), (\"Ben\", 12), (\"Cy\", None)]\n\n\ndef test_counts(db):\n    assert run_query(db, \"counts\").rows == [(\"Ada\", 2), (\"Ben\", 1), (\"Cy\", 0)]\n\n\ndef test_revenue(db):\n    assert run_query(db, \"revenue\").rows == [(\"Ada\", 3800), (\"Ben\", 900), (\"Cy\", 0)]\n\n\ndef test_high_revenue(db):\n    assert run_query(db, \"high-revenue\").rows == [(\"Ada\", 3800)]\n\n\ndef test_date_revenue(db):\n    assert run_query(db, \"date-revenue\", (\"2025-02-01\", \"2025-03-01\")).rows == [(\"Ada\", 2500), (\"Ben\", 900)]\n    assert run_query(db, \"date-revenue\", (\"2025-01-01\", \"2025-02-01\")).rows == [(\"Ada\", 1300)]\n\n\ndef test_readonly(db):\n    with closing(open_readonly(db)) as conn:\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE customers SET city = 'Test'\")\n    assert run_query(db, \"customers\").rows[0] == (1, \"Ada\", \"Austin\")\n",
      "highlight": [
        [
          62,
          66
        ]
      ],
      "goal": "Verify the database cannot be written through the read connection",
      "mentor": [
        "The SQL names are fixed, but query access must also be read only at the connection level. Try a harmless update against the disposable database and expect rejection."
      ],
      "check": "Which SQLite connection property prevents that update?",
      "links": [
        40
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:58"
    },
    {
      "id": 59,
      "title": "Verify declared relational integrity",
      "phase": "Verify the SQL contract",
      "path": "tests/test_store.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\n\nimport pytest\n\nfrom store_sql.database import initialize, open_readonly, run_query\n\n\n@pytest.fixture\ndef db(tmp_path):\n    path = tmp_path / \"store.db\"\n    initialize(path)\n    return path\n\n\ndef test_customers(db):\n    result = run_query(db, \"customers\")\n    assert result.columns == (\"id\", \"name\", \"city\")\n    assert result.rows == [(1, \"Ada\", \"Austin\"), (2, \"Ben\", None), (3, \"Cy\", \"Austin\")]\n\n\ndef test_city_filter(db):\n    assert run_query(db, \"city\", (\"Austin\",)).rows == [(1, \"Ada\"), (3, \"Cy\")]\n    assert run_query(db, \"city\", (\"Elsewhere\",)).rows == []\n    assert run_query(db, \"city\", (\"Austin' OR 1=1 --\",)).rows == []\n\n\ndef test_recent_orders(db):\n    assert run_query(db, \"recent\").rows == [(12, \"2025-02-10\"), (11, \"2025-02-01\")]\n\n\ndef test_unknown_city(db):\n    assert run_query(db, \"unknown-city\").rows == [(2, \"Ben\", None)]\n\n\ndef test_inner_join(db):\n    assert run_query(db, \"orders\").rows == [\n        (\"Ada\", 10, \"2025-01-15\"), (\"Ada\", 11, \"2025-02-01\"), (\"Ben\", 12, \"2025-02-10\")]\n\n\ndef test_left_join(db):\n    assert run_query(db, \"left-join\").rows == [(\"Ada\", 10), (\"Ada\", 11), (\"Ben\", 12), (\"Cy\", None)]\n\n\ndef test_counts(db):\n    assert run_query(db, \"counts\").rows == [(\"Ada\", 2), (\"Ben\", 1), (\"Cy\", 0)]\n\n\ndef test_revenue(db):\n    assert run_query(db, \"revenue\").rows == [(\"Ada\", 3800), (\"Ben\", 900), (\"Cy\", 0)]\n\n\ndef test_high_revenue(db):\n    assert run_query(db, \"high-revenue\").rows == [(\"Ada\", 3800)]\n\n\ndef test_date_revenue(db):\n    assert run_query(db, \"date-revenue\", (\"2025-02-01\", \"2025-03-01\")).rows == [(\"Ada\", 2500), (\"Ben\", 900)]\n    assert run_query(db, \"date-revenue\", (\"2025-01-01\", \"2025-02-01\")).rows == [(\"Ada\", 1300)]\n\n\ndef test_readonly(db):\n    with closing(open_readonly(db)) as conn:\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE customers SET city = 'Test'\")\n    assert run_query(db, \"customers\").rows[0] == (1, \"Ada\", \"Austin\")\n\n\ndef test_foreign_key(db):\n    with closing(sqlite3.connect(db)) as conn:\n        conn.execute(\"PRAGMA foreign_keys = ON\")\n        with pytest.raises(sqlite3.IntegrityError):\n            conn.execute(\"INSERT INTO orders VALUES (99, 999, '2025-02-01')\")\n",
      "highlight": [
        [
          69,
          73
        ]
      ],
      "goal": "Verify declared relational integrity",
      "mentor": [
        "Foreign keys prevent items from referring to nonexistent orders when enforcement is active. Open a temporary test database, turn on enforcement, and verify that an invalid relationship fails."
      ],
      "check": "What is a foreign key constraint?",
      "links": [
        18
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:59"
    },
    {
      "id": 60,
      "title": "Verify invalid names and parameter counts",
      "phase": "Verify the SQL contract",
      "path": "tests/test_store.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\n\nimport pytest\n\nfrom store_sql.database import initialize, open_readonly, run_query\n\n\n@pytest.fixture\ndef db(tmp_path):\n    path = tmp_path / \"store.db\"\n    initialize(path)\n    return path\n\n\ndef test_customers(db):\n    result = run_query(db, \"customers\")\n    assert result.columns == (\"id\", \"name\", \"city\")\n    assert result.rows == [(1, \"Ada\", \"Austin\"), (2, \"Ben\", None), (3, \"Cy\", \"Austin\")]\n\n\ndef test_city_filter(db):\n    assert run_query(db, \"city\", (\"Austin\",)).rows == [(1, \"Ada\"), (3, \"Cy\")]\n    assert run_query(db, \"city\", (\"Elsewhere\",)).rows == []\n    assert run_query(db, \"city\", (\"Austin' OR 1=1 --\",)).rows == []\n\n\ndef test_recent_orders(db):\n    assert run_query(db, \"recent\").rows == [(12, \"2025-02-10\"), (11, \"2025-02-01\")]\n\n\ndef test_unknown_city(db):\n    assert run_query(db, \"unknown-city\").rows == [(2, \"Ben\", None)]\n\n\ndef test_inner_join(db):\n    assert run_query(db, \"orders\").rows == [\n        (\"Ada\", 10, \"2025-01-15\"), (\"Ada\", 11, \"2025-02-01\"), (\"Ben\", 12, \"2025-02-10\")]\n\n\ndef test_left_join(db):\n    assert run_query(db, \"left-join\").rows == [(\"Ada\", 10), (\"Ada\", 11), (\"Ben\", 12), (\"Cy\", None)]\n\n\ndef test_counts(db):\n    assert run_query(db, \"counts\").rows == [(\"Ada\", 2), (\"Ben\", 1), (\"Cy\", 0)]\n\n\ndef test_revenue(db):\n    assert run_query(db, \"revenue\").rows == [(\"Ada\", 3800), (\"Ben\", 900), (\"Cy\", 0)]\n\n\ndef test_high_revenue(db):\n    assert run_query(db, \"high-revenue\").rows == [(\"Ada\", 3800)]\n\n\ndef test_date_revenue(db):\n    assert run_query(db, \"date-revenue\", (\"2025-02-01\", \"2025-03-01\")).rows == [(\"Ada\", 2500), (\"Ben\", 900)]\n    assert run_query(db, \"date-revenue\", (\"2025-01-01\", \"2025-02-01\")).rows == [(\"Ada\", 1300)]\n\n\ndef test_readonly(db):\n    with closing(open_readonly(db)) as conn:\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE customers SET city = 'Test'\")\n    assert run_query(db, \"customers\").rows[0] == (1, \"Ada\", \"Austin\")\n\n\ndef test_foreign_key(db):\n    with closing(sqlite3.connect(db)) as conn:\n        conn.execute(\"PRAGMA foreign_keys = ON\")\n        with pytest.raises(sqlite3.IntegrityError):\n            conn.execute(\"INSERT INTO orders VALUES (99, 999, '2025-02-01')\")\n\n\ndef test_unknown_query(db):\n    with pytest.raises(ValueError, match=\"Unknown query\"):\n        run_query(db, \"invented\")\n\n\ndef test_missing_parameter(db):\n    with pytest.raises(sqlite3.ProgrammingError):\n        run_query(db, \"city\")\n",
      "highlight": [
        [
          76,
          83
        ]
      ],
      "goal": "Verify invalid names and parameter counts",
      "mentor": [
        "The public query function should reject names outside the known set, and SQLite should reject missing parameter values. Verify both failures explicitly instead of hiding incorrect inputs."
      ],
      "check": "What happens when a placeholder receives no value?",
      "links": [
        41
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:60"
    },
    {
      "id": 61,
      "title": "Verify initialization and missing file safeguards",
      "phase": "Verify the SQL contract",
      "path": "tests/test_store.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\n\nimport pytest\n\nfrom store_sql.database import initialize, open_readonly, run_query\n\n\n@pytest.fixture\ndef db(tmp_path):\n    path = tmp_path / \"store.db\"\n    initialize(path)\n    return path\n\n\ndef test_customers(db):\n    result = run_query(db, \"customers\")\n    assert result.columns == (\"id\", \"name\", \"city\")\n    assert result.rows == [(1, \"Ada\", \"Austin\"), (2, \"Ben\", None), (3, \"Cy\", \"Austin\")]\n\n\ndef test_city_filter(db):\n    assert run_query(db, \"city\", (\"Austin\",)).rows == [(1, \"Ada\"), (3, \"Cy\")]\n    assert run_query(db, \"city\", (\"Elsewhere\",)).rows == []\n    assert run_query(db, \"city\", (\"Austin' OR 1=1 --\",)).rows == []\n\n\ndef test_recent_orders(db):\n    assert run_query(db, \"recent\").rows == [(12, \"2025-02-10\"), (11, \"2025-02-01\")]\n\n\ndef test_unknown_city(db):\n    assert run_query(db, \"unknown-city\").rows == [(2, \"Ben\", None)]\n\n\ndef test_inner_join(db):\n    assert run_query(db, \"orders\").rows == [\n        (\"Ada\", 10, \"2025-01-15\"), (\"Ada\", 11, \"2025-02-01\"), (\"Ben\", 12, \"2025-02-10\")]\n\n\ndef test_left_join(db):\n    assert run_query(db, \"left-join\").rows == [(\"Ada\", 10), (\"Ada\", 11), (\"Ben\", 12), (\"Cy\", None)]\n\n\ndef test_counts(db):\n    assert run_query(db, \"counts\").rows == [(\"Ada\", 2), (\"Ben\", 1), (\"Cy\", 0)]\n\n\ndef test_revenue(db):\n    assert run_query(db, \"revenue\").rows == [(\"Ada\", 3800), (\"Ben\", 900), (\"Cy\", 0)]\n\n\ndef test_high_revenue(db):\n    assert run_query(db, \"high-revenue\").rows == [(\"Ada\", 3800)]\n\n\ndef test_date_revenue(db):\n    assert run_query(db, \"date-revenue\", (\"2025-02-01\", \"2025-03-01\")).rows == [(\"Ada\", 2500), (\"Ben\", 900)]\n    assert run_query(db, \"date-revenue\", (\"2025-01-01\", \"2025-02-01\")).rows == [(\"Ada\", 1300)]\n\n\ndef test_readonly(db):\n    with closing(open_readonly(db)) as conn:\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE customers SET city = 'Test'\")\n    assert run_query(db, \"customers\").rows[0] == (1, \"Ada\", \"Austin\")\n\n\ndef test_foreign_key(db):\n    with closing(sqlite3.connect(db)) as conn:\n        conn.execute(\"PRAGMA foreign_keys = ON\")\n        with pytest.raises(sqlite3.IntegrityError):\n            conn.execute(\"INSERT INTO orders VALUES (99, 999, '2025-02-01')\")\n\n\ndef test_unknown_query(db):\n    with pytest.raises(ValueError, match=\"Unknown query\"):\n        run_query(db, \"invented\")\n\n\ndef test_missing_parameter(db):\n    with pytest.raises(sqlite3.ProgrammingError):\n        run_query(db, \"city\")\n\n\ndef test_no_overwrite(db):\n    with pytest.raises(FileExistsError):\n        initialize(db)\n    assert run_query(db, \"customers\").rows[0][1] == \"Ada\"\n\n\ndef test_missing_db(tmp_path):\n    with pytest.raises(sqlite3.OperationalError):\n        run_query(tmp_path / \"missing.db\", \"customers\")\n",
      "highlight": [
        [
          86,
          94
        ]
      ],
      "goal": "Verify initialization and missing file safeguards",
      "mentor": [
        "A safe setup must never overwrite a real database, and read mode must not silently create a missing one. Check both path behaviors and the existing fixture rows."
      ],
      "check": "What error protects an existing database during init?",
      "links": [
        38,
        40
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:61"
    },
    {
      "id": 62,
      "title": "Inspect the project directory",
      "phase": "Verify the SQL contract",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the project directory",
      "mentor": [
        "Review the top level before installing the package. The configuration identifies the project, while source files and automated tests live in their dedicated directories."
      ],
      "check": "Where are the SQL scripts located?",
      "links": [],
      "command": "ls",
      "output": "Expected: pyproject.toml  src  tests (order may vary).",
      "focus": null,
      "eventId": "step:62"
    },
    {
      "id": 63,
      "title": "Read the fixture statements",
      "phase": "Verify the SQL contract",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Read the fixture statements",
      "mentor": [
        "Inspect the exact fixture before executing any queries. Knowing the customer identifiers, order dates, prices and quantities lets us calculate the expected results by hand."
      ],
      "check": "Does cat execute the INSERT statements?",
      "links": [],
      "command": "cat src/store_sql/seed.sql",
      "output": "INSERT INTO customers (id, name, city) VALUES\n    (1, 'Ada', 'Austin'),\n    (2, 'Ben', NULL),\n    (3, 'Cy', 'Austin');\n\nINSERT INTO orders (id, customer_id, ordered_on) VALUES\n    (10, 1, '2025-01-15'),\n    (11, 1, '2025-02-01'),\n    (12, 2, '2025-02-10');\n\nINSERT INTO order_items (id, order_id, product, quantity, unit_price_cents) VALUES\n    (100, 10, 'Notebook', 2, 500),\n    (101, 10, 'Pen', 1, 300),\n    (102, 11, 'Bag', 1, 2500),\n    (103, 12, 'Pen', 3, 300);",
      "focus": null,
      "eventId": "step:63"
    },
    {
      "id": 64,
      "title": "Inspect the complete source tree",
      "phase": "Verify the SQL contract",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the complete source tree",
      "mentor": [
        "List the authored Python and SQL files beneath the two source directories. This confirms that the schema, data, queries, access layer, CLI and tests are present."
      ],
      "check": "Why use find rather than ls here?",
      "links": [],
      "command": "find src/store_sql tests -type f \\( -name '*.py' -o -name '*.sql' \\) | sort",
      "output": "src/store_sql/__init__.py\nsrc/store_sql/cli.py\nsrc/store_sql/database.py\nsrc/store_sql/queries.py\nsrc/store_sql/schema.sql\nsrc/store_sql/seed.sql\ntests/test_store.py",
      "focus": null,
      "eventId": "step:64"
    },
    {
      "id": 65,
      "title": "Generate the dependency lockfile",
      "phase": "Verify the SQL contract",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Generate the dependency lockfile",
      "mentor": [
        "Resolve the pinned project dependencies using the same environment workflow as the Python foundations. The generated lockfile records the selected versions for consistent installation later."
      ],
      "check": "Should you manually type uv.lock?",
      "links": [],
      "command": "uv lock --python 3.12",
      "output": "Expected: uv.lock generated with the resolved development dependencies.",
      "focus": null,
      "eventId": "step:65"
    },
    {
      "id": 66,
      "title": "Install the locked project",
      "phase": "Verify the SQL contract",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Install the locked project",
      "mentor": [
        "Synchronize the environment from the lockfile. This installs our entry point and SQL package resources, making the command usable without modifying the Python import path."
      ],
      "check": "What does --locked require?",
      "links": [],
      "command": "uv sync --locked --python 3.12",
      "output": "Expected: virtual environment, installed store-sql package and pinned pytest.",
      "focus": null,
      "eventId": "step:66"
    },
    {
      "id": 67,
      "title": "Create the synthetic store database",
      "phase": "Verify the SQL contract",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the synthetic store database",
      "mentor": [
        "The installed command can now create a database from our actual schema and seed scripts. Run initialization once; later queries will open this same file read only."
      ],
      "check": "When should init be run?",
      "links": [],
      "command": "uv run --locked store-query init store.db",
      "output": "Verified stdout:\nCreated synthetic store database.\nExit 0.",
      "focus": null,
      "eventId": "step:67"
    },
    {
      "id": 68,
      "title": "Read the three customer rows",
      "phase": "Verify the SQL contract",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Read the three customer rows",
      "mentor": [
        "Start with the simplest named query to see the shape of the result. The CLI prints actual column names and three rows, preserving the missing city as null."
      ],
      "check": "What JSON value represents SQL NULL?",
      "links": [],
      "command": "uv run --locked store-query query store.db customers",
      "output": "Verified stdout:\n{\"columns\": [\"id\", \"name\", \"city\"], \"rows\": [[1, \"Ada\", \"Austin\"], [2, \"Ben\", null], [3, \"Cy\", \"Austin\"]]}\nExit 0.",
      "focus": null,
      "eventId": "step:68"
    },
    {
      "id": 69,
      "title": "Filter for Austin customers",
      "phase": "Verify the SQL contract",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Filter for Austin customers",
      "mentor": [
        "Bind Austin to the city placeholder and inspect the returned identifiers and names. Ben is omitted because his city is missing, while Ada and Cy match."
      ],
      "check": "How many fixture customers live in Austin?",
      "links": [],
      "command": "uv run --locked store-query query store.db city Austin",
      "output": "Verified stdout:\n{\"columns\": [\"id\", \"name\"], \"rows\": [[1, \"Ada\"], [3, \"Cy\"]]}\nExit 0.",
      "focus": null,
      "eventId": "step:69"
    },
    {
      "id": 70,
      "title": "Retrieve only the two newest orders",
      "phase": "Verify the SQL contract",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Retrieve only the two newest orders",
      "mentor": [
        "Read the orders sorted by date from newest to oldest. The two row limit omits January's order and demonstrates why ordering matters before restricting the result."
      ],
      "check": "Which order is excluded by LIMIT 2?",
      "links": [],
      "command": "uv run --locked store-query query store.db recent",
      "output": "Verified stdout:\n{\"columns\": [\"id\", \"ordered_on\"], \"rows\": [[12, \"2025-02-10\"], [11, \"2025-02-01\"]]}\nExit 0.",
      "focus": null,
      "eventId": "step:70"
    },
    {
      "id": 71,
      "title": "Find the missing city",
      "phase": "Verify the SQL contract",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Find the missing city",
      "mentor": [
        "Inspect SQL's explicit missing value filter on the real database. The result contains only Ben, and the third returned value is null rather than a guessed city."
      ],
      "check": "Does IS NULL treat an empty string as null?",
      "links": [],
      "command": "uv run --locked store-query query store.db unknown-city",
      "output": "Verified stdout:\n{\"columns\": [\"id\", \"name\", \"city\"], \"rows\": [[2, \"Ben\", null]]}\nExit 0.",
      "focus": null,
      "eventId": "step:71"
    },
    {
      "id": 72,
      "title": "Show orders with matching customers",
      "phase": "Verify the SQL contract",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Show orders with matching customers",
      "mentor": [
        "Run the inner join to combine customer names and order dates. Each matched order contributes one row, so Ada appears twice and Cy does not appear."
      ],
      "check": "Why does Ada appear twice?",
      "links": [],
      "command": "uv run --locked store-query query store.db orders",
      "output": "Verified stdout:\n{\"columns\": [\"name\", \"order_id\", \"ordered_on\"], \"rows\": [[\"Ada\", 10, \"2025-01-15\"], [\"Ada\", 11, \"2025-02-01\"], [\"Ben\", 12, \"2025-02-10\"]]}\nExit 0.",
      "focus": null,
      "eventId": "step:72"
    },
    {
      "id": 73,
      "title": "Preserve customers with no orders",
      "phase": "Verify the SQL contract",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Preserve customers with no orders",
      "mentor": [
        "Run the left join after the inner join and compare the results. Cy appears with a null order identifier even though no order references that customer."
      ],
      "check": "Which customer was absent from the inner join?",
      "links": [],
      "command": "uv run --locked store-query query store.db left-join",
      "output": "Verified stdout:\n{\"columns\": [\"name\", \"order_id\"], \"rows\": [[\"Ada\", 10], [\"Ada\", 11], [\"Ben\", 12], [\"Cy\", null]]}\nExit 0.",
      "focus": null,
      "eventId": "step:73"
    },
    {
      "id": 74,
      "title": "Count orders per customer",
      "phase": "Verify the SQL contract",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Count orders per customer",
      "mentor": [
        "Aggregate the joined rows by customer. Because the query counts order identifiers rather than every joined row, Cy receives zero instead of an incorrect count of one."
      ],
      "check": "What order count does the fixture give Ada?",
      "links": [],
      "command": "uv run --locked store-query query store.db counts",
      "output": "Verified stdout:\n{\"columns\": [\"name\", \"order_count\"], \"rows\": [[\"Ada\", 2], [\"Ben\", 1], [\"Cy\", 0]]}\nExit 0.",
      "focus": null,
      "eventId": "step:74"
    },
    {
      "id": 75,
      "title": "Calculate total revenue per customer",
      "phase": "Verify the SQL contract",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Calculate total revenue per customer",
      "mentor": [
        "Run the three table query and verify the computed cents against the fixture. The left joins preserve all customers, including Cy whose total is normalized to zero."
      ],
      "check": "What is Ben's revenue in cents?",
      "links": [],
      "command": "uv run --locked store-query query store.db revenue",
      "output": "Verified stdout:\n{\"columns\": [\"name\", \"revenue_cents\"], \"rows\": [[\"Ada\", 3800], [\"Ben\", 900], [\"Cy\", 0]]}\nExit 0.",
      "focus": null,
      "eventId": "step:75"
    },
    {
      "id": 76,
      "title": "Keep groups above the revenue threshold",
      "phase": "Verify the SQL contract",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Keep groups above the revenue threshold",
      "mentor": [
        "Apply the fixed two thousand cent threshold using HAVING. Compare this output with all customer totals to see that only Ada's group meets the condition."
      ],
      "check": "Why does Ben fail the threshold?",
      "links": [],
      "command": "uv run --locked store-query query store.db high-revenue",
      "output": "Verified stdout:\n{\"columns\": [\"name\", \"revenue_cents\"], \"rows\": [[\"Ada\", 3800]]}\nExit 0.",
      "focus": null,
      "eventId": "step:76"
    },
    {
      "id": 77,
      "title": "Calculate February revenue",
      "phase": "Verify the SQL contract",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Calculate February revenue",
      "mentor": [
        "Supply February first and March first as bound values. The query filters dates before grouping and includes only the two February orders, excluding Ada's January purchase."
      ],
      "check": "What are February's customer totals?",
      "links": [],
      "command": "uv run --locked store-query query store.db date-revenue 2025-02-01 2025-03-01",
      "output": "Verified stdout:\n{\"columns\": [\"name\", \"revenue_cents\"], \"rows\": [[\"Ada\", 2500], [\"Ben\", 900]]}\nExit 0.",
      "focus": null,
      "eventId": "step:77"
    },
    {
      "id": 78,
      "title": "Bind SQL-looking text as a city value",
      "phase": "Verify the SQL contract",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Bind SQL-looking text as a city value",
      "mentor": [
        "Test a text value containing quotation and SQL looking words. The query structure cannot change because SQLite receives this text as one bound value, returning no matching rows."
      ],
      "check": "Why are no extra rows returned?",
      "links": [],
      "command": "uv run --locked store-query query store.db city 'Austin'\"'\"' OR 1=1 --'",
      "output": "Verified stdout:\n{\"columns\": [\"id\", \"name\"], \"rows\": []}\nExit 0.",
      "focus": null,
      "eventId": "step:78"
    },
    {
      "id": 79,
      "title": "Reject a missing city parameter",
      "phase": "Verify the SQL contract",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Reject a missing city parameter",
      "mentor": [
        "Run a query that requires a city without supplying its value. SQLite reports the incorrect number of bindings, and the CLI returns failure without inventing a result."
      ],
      "check": "What exit status does this operational error return?",
      "links": [],
      "command": "uv run --locked store-query query store.db city",
      "output": "Verified stderr:\nError: Incorrect number of bindings supplied. The current statement uses 1, and there are 0 supplied.\nExit 1.",
      "focus": null,
      "eventId": "step:79"
    },
    {
      "id": 80,
      "title": "Run all real SQLite tests",
      "phase": "Verify the SQL contract",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Run all real SQLite tests",
      "mentor": [
        "Run the full test suite against newly initialized temporary SQLite files. The tests assert real result rows, foreign keys, read only access and controlled error behavior."
      ],
      "check": "Are these tests running inside the browser?",
      "links": [],
      "command": "uv run --locked pytest -q",
      "output": "Verified: 16 passed.",
      "focus": null,
      "eventId": "step:80"
    }
  ],
  "result": {
    "id": 81,
    "title": "Your finished SQLite store in action",
    "description": "The installed CLI creates a local fixture and retrieves exact SQL rows. These outputs were captured from the installed command running on a real SQLite database in a temporary directory.",
    "examples": [
      {
        "title": "Read the three customer rows",
        "url": "uv run --locked store-query query store.db customers",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\"columns\": [\"id\", \"name\", \"city\"], \"rows\": [[1, \"Ada\", \"Austin\"], [2, \"Ben\", null], [3, \"Cy\", \"Austin\"]]}",
        "bodyLabel": "stdout · JSON",
        "step": 68
      },
      {
        "title": "Preserve customers with no orders",
        "url": "uv run --locked store-query query store.db left-join",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\"columns\": [\"name\", \"order_id\"], \"rows\": [[\"Ada\", 10], [\"Ada\", 11], [\"Ben\", 12], [\"Cy\", null]]}",
        "bodyLabel": "stdout · JSON",
        "step": 73
      },
      {
        "title": "Calculate total revenue per customer",
        "url": "uv run --locked store-query query store.db revenue",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\"columns\": [\"name\", \"revenue_cents\"], \"rows\": [[\"Ada\", 3800], [\"Ben\", 900], [\"Cy\", 0]]}",
        "bodyLabel": "stdout · JSON",
        "step": 75
      },
      {
        "title": "Calculate February revenue",
        "url": "uv run --locked store-query query store.db date-revenue 2025-02-01 2025-03-01",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\"columns\": [\"name\", \"revenue_cents\"], \"rows\": [[\"Ada\", 2500], [\"Ben\", 900]]}",
        "bodyLabel": "stdout · JSON",
        "step": 77
      },
      {
        "title": "Bind SQL-looking text as a city value",
        "url": "uv run --locked store-query query store.db city 'Austin'\"'\"' OR 1=1 --'",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\"columns\": [\"id\", \"name\"], \"rows\": []}",
        "bodyLabel": "stdout · JSON",
        "step": 78
      },
      {
        "title": "Reject a missing city parameter",
        "url": "uv run --locked store-query query store.db city",
        "method": "CLI",
        "status": "Exit 1",
        "body": "Error: Incorrect number of bindings supplied. The current statement uses 1, and there are 0 supplied.",
        "bodyLabel": "stderr",
        "step": 79
      }
    ],
    "tests": {
      "command": "uv run --locked pytest -q",
      "total": 16,
      "failures": 0,
      "errors": 0,
      "result": "16 passed",
      "step": 80
    },
    "note": "Verified using Python 3.12, uv 0.13.15 and SQLite 3.55.0. All prices and revenue are integer cents. NULL becomes JSON null; empty matches remain an empty array. No model, web service, real customer data or arbitrary SQL input."
  },
  "review": {
    "id": 82,
    "title": "Learning and confidence checklist",
    "description": "Check only skills you can explain and reproduce independently. This is self-assessment, not measured mastery.",
    "items": [
      {
        "id": "keys",
        "label": "I can identify primary and foreign keys in the three-table schema.",
        "step": 19
      },
      {
        "id": "seed",
        "label": "I can insert repeatable records and explain integer-cent prices.",
        "step": 23
      },
      {
        "id": "select",
        "label": "I can select named columns and verify their ordering.",
        "step": 68
      },
      {
        "id": "where",
        "label": "I can filter rows with a bound WHERE value.",
        "step": 69
      },
      {
        "id": "orderlimit",
        "label": "I can combine ORDER BY DESC with LIMIT.",
        "step": 70
      },
      {
        "id": "null",
        "label": "I can use IS NULL to locate missing values.",
        "step": 71
      },
      {
        "id": "inner",
        "label": "I can explain which rows INNER JOIN keeps.",
        "step": 72
      },
      {
        "id": "left",
        "label": "I can preserve unmatched customers using LEFT JOIN.",
        "step": 73
      },
      {
        "id": "counts",
        "label": "I can use GROUP BY and COUNT of a non-nullable matching key.",
        "step": 74
      },
      {
        "id": "sum",
        "label": "I can calculate revenue as SUM of quantity times unit price.",
        "step": 75
      },
      {
        "id": "having",
        "label": "I can filter groups using HAVING.",
        "step": 76
      },
      {
        "id": "date",
        "label": "I can bind inclusive start and exclusive end dates.",
        "step": 77
      },
      {
        "id": "readonly",
        "label": "I can open an existing database read-only.",
        "step": 40
      },
      {
        "id": "parameter",
        "label": "I can keep a text input separate from the SQL statement.",
        "step": 78
      },
      {
        "id": "tests",
        "label": "I can run tests that compare real rows and failures.",
        "step": 61
      }
    ]
  }
};
