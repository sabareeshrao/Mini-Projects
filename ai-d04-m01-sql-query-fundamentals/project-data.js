window.MINI_REPLAY_DATA = {
  "revision": "ai-d04-m01-sql-query-fundamentals-1",
  "palette": {
    "Package foundations": "#65c9a8",
    "Create the store database": "#efb675",
    "Read and combine rows": "#8aa9ef",
    "Aggregate and bind values": "#d2a1e6",
    "Connect the Python CLI": "#ffab86",
    "Verify the SQL contract": "#76d7d7"
  },
  "descriptions": {
    "Package foundations": "Package and command metadata",
    "Create the store database": "Related SQLite tables and seed rows",
    "Read and combine rows": "Named SELECT, filters and joins",
    "Aggregate and bind values": "Grouped counts, revenue and dates",
    "Connect the Python CLI": "Typed local database and CLI interface",
    "Verify the SQL contract": "Actual SQL contract tests"
  },
  "layerPalette": {
    "Configuration": "#e6bd72",
    "Database": "#80bdf1",
    "Application": "#a3d5ef",
    "Testing": "#fa8d7d"
  },
  "layerDescriptions": {
    "Configuration": "Pinned metadata",
    "Database": "Tables and synthetic fixture",
    "Application": "Named queries, typed result and CLI",
    "Testing": "Independent real SQLite tests"
  },
  "manifest": {
    "pyproject.toml": {
      "primary": "Package foundations",
      "layer": "Configuration",
      "blocks": [
        {
          "id": "pyproject.toml#block1",
          "name": "Declare the pinned build backend",
          "start": 1,
          "end": 3,
          "highlight": [
            [
              1,
              3
            ]
          ],
          "domain": "Package foundations",
          "kind": "config",
          "comment": "Declare the pinned build backend"
        },
        {
          "id": "pyproject.toml#block2",
          "name": "Name the package and Python version",
          "start": 5,
          "end": 9,
          "highlight": [
            [
              5,
              9
            ]
          ],
          "domain": "Package foundations",
          "kind": "config",
          "comment": "Name the package and Python version"
        },
        {
          "id": "pyproject.toml#block3",
          "name": "Register the installed command",
          "start": 11,
          "end": 12,
          "highlight": [
            [
              11,
              12
            ]
          ],
          "domain": "Package foundations",
          "kind": "config",
          "comment": "Register the installed command"
        },
        {
          "id": "pyproject.toml#block4",
          "name": "Include SQL scripts in the package",
          "start": 14,
          "end": 18,
          "highlight": [
            [
              14,
              18
            ]
          ],
          "domain": "Package foundations",
          "kind": "config",
          "comment": "Include SQL scripts in the package"
        },
        {
          "id": "pyproject.toml#block5",
          "name": "Pin the test dependency",
          "start": 20,
          "end": 21,
          "highlight": [
            [
              20,
              21
            ]
          ],
          "domain": "Package foundations",
          "kind": "config",
          "comment": "Pin the test dependency"
        }
      ]
    },
    "src/store_sql/__init__.py": {
      "primary": "Package foundations",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/store_sql/__init__.py#block1",
          "name": "Define the package version",
          "start": 1,
          "end": 1,
          "highlight": [
            [
              1,
              1
            ]
          ],
          "domain": "Package foundations",
          "kind": "config",
          "comment": "Define the package version"
        }
      ]
    },
    "src/store_sql/schema.sql": {
      "primary": "Create the store database",
      "layer": "Database",
      "blocks": [
        {
          "id": "src/store_sql/schema.sql#block1",
          "name": "Create the customers table",
          "start": 1,
          "end": 5,
          "highlight": [
            [
              1,
              5
            ]
          ],
          "domain": "Create the store database",
          "kind": "sql",
          "comment": "Create the customers table"
        },
        {
          "id": "src/store_sql/schema.sql#block2",
          "name": "Link orders to customers",
          "start": 7,
          "end": 11,
          "highlight": [
            [
              7,
              11
            ]
          ],
          "domain": "Create the store database",
          "kind": "sql",
          "comment": "Link orders to customers"
        },
        {
          "id": "src/store_sql/schema.sql#block3",
          "name": "Link line items to orders",
          "start": 13,
          "end": 19,
          "highlight": [
            [
              13,
              19
            ]
          ],
          "domain": "Create the store database",
          "kind": "sql",
          "comment": "Link line items to orders"
        }
      ]
    },
    "src/store_sql/seed.sql": {
      "primary": "Create the store database",
      "layer": "Database",
      "blocks": [
        {
          "id": "src/store_sql/seed.sql#block1",
          "name": "Insert three synthetic customers",
          "start": 1,
          "end": 4,
          "highlight": [
            [
              1,
              4
            ]
          ],
          "domain": "Create the store database",
          "kind": "sql",
          "comment": "Insert three synthetic customers"
        },
        {
          "id": "src/store_sql/seed.sql#block2",
          "name": "Insert orders on known dates",
          "start": 6,
          "end": 9,
          "highlight": [
            [
              6,
              9
            ]
          ],
          "domain": "Create the store database",
          "kind": "sql",
          "comment": "Insert orders on known dates"
        },
        {
          "id": "src/store_sql/seed.sql#block3",
          "name": "Add priced order items",
          "start": 11,
          "end": 15,
          "highlight": [
            [
              11,
              15
            ]
          ],
          "domain": "Create the store database",
          "kind": "sql",
          "comment": "Add priced order items"
        }
      ]
    },
    "src/store_sql/queries.py": {
      "primary": "Read and combine rows",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/store_sql/queries.py#block1",
          "name": "Select columns from customers",
          "start": 1,
          "end": 3,
          "highlight": [
            [
              1,
              3
            ]
          ],
          "domain": "Read and combine rows",
          "kind": "sql",
          "comment": "Select columns from customers"
        },
        {
          "id": "src/store_sql/queries.py#block2",
          "name": "Filter by city with a placeholder",
          "start": 4,
          "end": 5,
          "highlight": [
            [
              4,
              5
            ]
          ],
          "domain": "Read and combine rows",
          "kind": "sql",
          "comment": "Filter by city with a placeholder"
        },
        {
          "id": "src/store_sql/queries.py#block3",
          "name": "Sort dates and limit rows",
          "start": 6,
          "end": 8,
          "highlight": [
            [
              6,
              8
            ]
          ],
          "domain": "Read and combine rows",
          "kind": "sql",
          "comment": "Sort dates and limit rows"
        },
        {
          "id": "src/store_sql/queries.py#block4",
          "name": "Find missing city values",
          "start": 9,
          "end": 10,
          "highlight": [
            [
              9,
              10
            ]
          ],
          "domain": "Read and combine rows",
          "kind": "sql",
          "comment": "Find missing city values"
        },
        {
          "id": "src/store_sql/queries.py#block5",
          "name": "Join customers to existing orders",
          "start": 11,
          "end": 14,
          "highlight": [
            [
              11,
              14
            ]
          ],
          "domain": "Read and combine rows",
          "kind": "sql",
          "comment": "Join customers to existing orders"
        },
        {
          "id": "src/store_sql/queries.py#block6",
          "name": "Keep customers with no matching order",
          "start": 15,
          "end": 18,
          "highlight": [
            [
              15,
              18
            ]
          ],
          "domain": "Read and combine rows",
          "kind": "sql",
          "comment": "Keep customers with no matching order"
        },
        {
          "id": "src/store_sql/queries.py#block7",
          "name": "Group and count matching orders",
          "start": 19,
          "end": 22,
          "highlight": [
            [
              19,
              22
            ]
          ],
          "domain": "Aggregate and bind values",
          "kind": "sql",
          "comment": "Group and count matching orders"
        },
        {
          "id": "src/store_sql/queries.py#block8",
          "name": "Calculate revenue across three tables",
          "start": 23,
          "end": 28,
          "highlight": [
            [
              23,
              28
            ]
          ],
          "domain": "Aggregate and bind values",
          "kind": "sql",
          "comment": "Calculate revenue across three tables"
        },
        {
          "id": "src/store_sql/queries.py#block9",
          "name": "Filter aggregated revenue using HAVING",
          "start": 29,
          "end": 36,
          "highlight": [
            [
              29,
              36
            ]
          ],
          "domain": "Aggregate and bind values",
          "kind": "sql",
          "comment": "Filter aggregated revenue using HAVING"
        },
        {
          "id": "src/store_sql/queries.py#block10",
          "name": "Filter order dates before summing",
          "start": 37,
          "end": 44,
          "highlight": [
            [
              37,
              44
            ]
          ],
          "domain": "Aggregate and bind values",
          "kind": "sql",
          "comment": "Filter order dates before summing"
        }
      ]
    },
    "src/store_sql/database.py": {
      "primary": "Connect the Python CLI",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/store_sql/database.py#block1",
          "name": "Import local database helpers",
          "start": 1,
          "end": 7,
          "highlight": [
            [
              1,
              7
            ]
          ],
          "domain": "Connect the Python CLI",
          "kind": "import",
          "comment": "Import local database helpers"
        },
        {
          "id": "src/store_sql/database.py#block2",
          "name": "Define a typed query result",
          "start": 10,
          "end": 16,
          "highlight": [
            [
              10,
              16
            ]
          ],
          "domain": "Connect the Python CLI",
          "kind": "type",
          "comment": "Define a typed query result"
        },
        {
          "id": "src/store_sql/database.py#block3",
          "name": "Create a new database file",
          "start": 19,
          "end": 24,
          "highlight": [
            [
              19,
              24
            ]
          ],
          "domain": "Connect the Python CLI",
          "kind": "method",
          "comment": "Create a new database file"
        },
        {
          "id": "src/store_sql/database.py#block4",
          "name": "Execute the schema and seed scripts",
          "start": 25,
          "end": 30,
          "highlight": [
            [
              25,
              30
            ]
          ],
          "domain": "Connect the Python CLI",
          "kind": "method",
          "comment": "Execute the schema and seed scripts"
        },
        {
          "id": "src/store_sql/database.py#block5",
          "name": "Open existing data in read-only mode",
          "start": 33,
          "end": 35,
          "highlight": [
            [
              33,
              35
            ]
          ],
          "domain": "Connect the Python CLI",
          "kind": "method",
          "comment": "Open existing data in read-only mode"
        },
        {
          "id": "src/store_sql/database.py#block6",
          "name": "Choose a known query and bind parameters",
          "start": 38,
          "end": 42,
          "highlight": [
            [
              38,
              42
            ]
          ],
          "domain": "Connect the Python CLI",
          "kind": "method",
          "comment": "Choose a known query and bind parameters"
        },
        {
          "id": "src/store_sql/database.py#block7",
          "name": "Collect column names and actual result rows",
          "start": 43,
          "end": 45,
          "highlight": [
            [
              43,
              45
            ]
          ],
          "domain": "Connect the Python CLI",
          "kind": "method",
          "comment": "Collect column names and actual result rows"
        }
      ]
    },
    "src/store_sql/cli.py": {
      "primary": "Connect the Python CLI",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/store_sql/cli.py#block1",
          "name": "Import command parsing and JSON tools",
          "start": 1,
          "end": 9,
          "highlight": [
            [
              1,
              9
            ]
          ],
          "domain": "Connect the Python CLI",
          "kind": "import",
          "comment": "Import command parsing and JSON tools"
        },
        {
          "id": "src/store_sql/cli.py#block2",
          "name": "Declare init and query subcommands",
          "start": 12,
          "end": 18,
          "highlight": [
            [
              12,
              18
            ]
          ],
          "domain": "Connect the Python CLI",
          "kind": "method",
          "comment": "Declare init and query subcommands"
        },
        {
          "id": "src/store_sql/cli.py#block3",
          "name": "Restrict query names and accept values",
          "start": 19,
          "end": 21,
          "highlight": [
            [
              19,
              21
            ]
          ],
          "domain": "Connect the Python CLI",
          "kind": "method",
          "comment": "Restrict query names and accept values"
        },
        {
          "id": "src/store_sql/cli.py#block4",
          "name": "Run the requested database operation",
          "start": 22,
          "end": 28,
          "highlight": [
            [
              22,
              28
            ]
          ],
          "domain": "Connect the Python CLI",
          "kind": "method",
          "comment": "Run the requested database operation"
        },
        {
          "id": "src/store_sql/cli.py#block5",
          "name": "Return controlled errors and status codes",
          "start": 29,
          "end": 32,
          "highlight": [
            [
              29,
              32
            ]
          ],
          "domain": "Connect the Python CLI",
          "kind": "method",
          "comment": "Return controlled errors and status codes"
        }
      ]
    },
    "tests/test_store.py": {
      "primary": "Verify the SQL contract",
      "layer": "Testing",
      "blocks": [
        {
          "id": "tests/test_store.py#block1",
          "name": "Import pytest and database operations",
          "start": 1,
          "end": 6,
          "highlight": [
            [
              1,
              6
            ]
          ],
          "domain": "Verify the SQL contract",
          "kind": "import",
          "comment": "Import pytest and database operations"
        },
        {
          "id": "tests/test_store.py#block2",
          "name": "Create an isolated database for each test",
          "start": 9,
          "end": 13,
          "highlight": [
            [
              9,
              13
            ]
          ],
          "domain": "Verify the SQL contract",
          "kind": "method",
          "comment": "Create an isolated database for each test"
        },
        {
          "id": "tests/test_store.py#block3",
          "name": "Verify SELECT columns and rows",
          "start": 16,
          "end": 19,
          "highlight": [
            [
              16,
              19
            ]
          ],
          "domain": "Verify the SQL contract",
          "kind": "method",
          "comment": "Verify SELECT columns and rows"
        },
        {
          "id": "tests/test_store.py#block4",
          "name": "Verify filtering and safe parameter binding",
          "start": 22,
          "end": 25,
          "highlight": [
            [
              22,
              25
            ]
          ],
          "domain": "Verify the SQL contract",
          "kind": "method",
          "comment": "Verify filtering and safe parameter binding"
        },
        {
          "id": "tests/test_store.py#block5",
          "name": "Verify ordering, limits and NULL",
          "start": 28,
          "end": 33,
          "highlight": [
            [
              28,
              33
            ]
          ],
          "domain": "Verify the SQL contract",
          "kind": "method",
          "comment": "Verify ordering, limits and NULL"
        },
        {
          "id": "tests/test_store.py#block6",
          "name": "Compare inner and left join results",
          "start": 36,
          "end": 42,
          "highlight": [
            [
              36,
              42
            ]
          ],
          "domain": "Verify the SQL contract",
          "kind": "method",
          "comment": "Compare inner and left join results"
        },
        {
          "id": "tests/test_store.py#block7",
          "name": "Verify order counts and integer revenue",
          "start": 45,
          "end": 50,
          "highlight": [
            [
              45,
              50
            ]
          ],
          "domain": "Verify the SQL contract",
          "kind": "method",
          "comment": "Verify order counts and integer revenue"
        },
        {
          "id": "tests/test_store.py#block8",
          "name": "Verify HAVING and date boundaries",
          "start": 53,
          "end": 59,
          "highlight": [
            [
              53,
              59
            ]
          ],
          "domain": "Verify the SQL contract",
          "kind": "method",
          "comment": "Verify HAVING and date boundaries"
        },
        {
          "id": "tests/test_store.py#block9",
          "name": "Verify the database cannot be written through the read connection",
          "start": 62,
          "end": 66,
          "highlight": [
            [
              62,
              66
            ]
          ],
          "domain": "Verify the SQL contract",
          "kind": "method",
          "comment": "Verify the database cannot be written through the read connection"
        },
        {
          "id": "tests/test_store.py#block10",
          "name": "Verify declared relational integrity",
          "start": 69,
          "end": 73,
          "highlight": [
            [
              69,
              73
            ]
          ],
          "domain": "Verify the SQL contract",
          "kind": "method",
          "comment": "Verify declared relational integrity"
        },
        {
          "id": "tests/test_store.py#block11",
          "name": "Verify invalid names and parameter counts",
          "start": 76,
          "end": 83,
          "highlight": [
            [
              76,
              83
            ]
          ],
          "domain": "Verify the SQL contract",
          "kind": "method",
          "comment": "Verify invalid names and parameter counts"
        },
        {
          "id": "tests/test_store.py#block12",
          "name": "Verify initialization and missing file safeguards",
          "start": 86,
          "end": 94,
          "highlight": [
            [
              86,
              94
            ]
          ],
          "domain": "Verify the SQL contract",
          "kind": "method",
          "comment": "Verify initialization and missing file safeguards"
        }
      ]
    }
  },
  "phases": [
    {
      "name": "01 · Package foundations",
      "ids": [
        "pyproject.toml#block1",
        "pyproject.toml#block2",
        "pyproject.toml#block3",
        "pyproject.toml#block4",
        "pyproject.toml#block5",
        "src/store_sql/__init__.py#block1"
      ]
    },
    {
      "name": "02 · Create the store database",
      "ids": [
        "src/store_sql/schema.sql#block1",
        "src/store_sql/schema.sql#block2",
        "src/store_sql/schema.sql#block3",
        "src/store_sql/seed.sql#block1",
        "src/store_sql/seed.sql#block2",
        "src/store_sql/seed.sql#block3"
      ]
    },
    {
      "name": "03 · Read and combine rows",
      "ids": [
        "src/store_sql/queries.py#block1",
        "src/store_sql/queries.py#block2",
        "src/store_sql/queries.py#block3",
        "src/store_sql/queries.py#block4",
        "src/store_sql/queries.py#block5",
        "src/store_sql/queries.py#block6"
      ]
    },
    {
      "name": "04 · Aggregate and bind values",
      "ids": [
        "src/store_sql/queries.py#block7",
        "src/store_sql/queries.py#block8",
        "src/store_sql/queries.py#block9",
        "src/store_sql/queries.py#block10"
      ]
    },
    {
      "name": "05 · Connect the Python CLI",
      "ids": [
        "src/store_sql/database.py#block1",
        "src/store_sql/database.py#block2",
        "src/store_sql/database.py#block3",
        "src/store_sql/database.py#block4",
        "src/store_sql/database.py#block5",
        "src/store_sql/database.py#block6",
        "src/store_sql/database.py#block7",
        "src/store_sql/cli.py#block1",
        "src/store_sql/cli.py#block2",
        "src/store_sql/cli.py#block3",
        "src/store_sql/cli.py#block4",
        "src/store_sql/cli.py#block5"
      ]
    },
    {
      "name": "06 · Verify the SQL contract",
      "ids": [
        "tests/test_store.py#block1",
        "tests/test_store.py#block2",
        "tests/test_store.py#block3",
        "tests/test_store.py#block4",
        "tests/test_store.py#block5",
        "tests/test_store.py#block6",
        "tests/test_store.py#block7",
        "tests/test_store.py#block8",
        "tests/test_store.py#block9",
        "tests/test_store.py#block10",
        "tests/test_store.py#block11",
        "tests/test_store.py#block12"
      ]
    }
  ],
  "sections": [
    [
      "Build and run",
      [
        "Package foundations",
        "Create the store database",
        "Read and combine rows",
        "Aggregate and bind values",
        "Connect the Python CLI"
      ]
    ],
    [
      "Verify",
      [
        "Verify the SQL contract"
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
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "pwd",
      "output": "Expected: your practice directory."
    },
    {
      "id": "step:2",
      "kind": "setup",
      "title": "Create the SQL project directory",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "mkdir -p ai-d04-m01-sql-query-fundamentals",
      "output": "Expected: project directory created.",
      "root": true
    },
    {
      "id": "step:3",
      "kind": "setup",
      "title": "Enter the project",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "cd ai-d04-m01-sql-query-fundamentals",
      "output": "Expected: inside the project directory."
    },
    {
      "id": "step:4",
      "kind": "setup",
      "title": "Confirm Python",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "python --version",
      "output": "Expected: Python 3.12.x"
    },
    {
      "id": "step:5",
      "kind": "setup",
      "title": "Confirm uv",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "uv --version",
      "output": "Expected: uv 0.13.15"
    },
    {
      "id": "step:6",
      "kind": "setup",
      "title": "Create the package directory",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "mkdir -p src/store_sql",
      "output": "Expected: src/store_sql created.",
      "folder": "src/store_sql"
    },
    {
      "id": "step:7",
      "kind": "setup",
      "title": "Create the tests directory",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "mkdir -p tests",
      "output": "Expected: tests created.",
      "folder": "tests"
    },
    {
      "id": "file:pyproject.toml",
      "kind": "file",
      "title": "Create package metadata",
      "path": "pyproject.toml",
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": "",
      "command": "touch pyproject.toml",
      "output": "Expected: empty pyproject.toml created."
    },
    {
      "id": "step:9",
      "kind": "block",
      "title": "Declare the pinned build backend",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block1",
      "phase": "01 · Package foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:10",
      "kind": "block",
      "title": "Name the package and Python version",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block2",
      "phase": "01 · Package foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"store-sql\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = []\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:11",
      "kind": "block",
      "title": "Register the installed command",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block3",
      "phase": "01 · Package foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"store-sql\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = []\n\n[project.scripts]\nstore-query = \"store_sql.cli:main\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:12",
      "kind": "block",
      "title": "Include SQL scripts in the package",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block4",
      "phase": "01 · Package foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"store-sql\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = []\n\n[project.scripts]\nstore-query = \"store_sql.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.setuptools.package-data]\nstore_sql = [\"*.sql\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:13",
      "kind": "block",
      "title": "Pin the test dependency",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block5",
      "phase": "01 · Package foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"store-sql\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = []\n\n[project.scripts]\nstore-query = \"store_sql.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.setuptools.package-data]\nstore_sql = [\"*.sql\"]\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/store_sql/__init__.py",
      "kind": "file",
      "title": "Create the package marker",
      "path": "src/store_sql/__init__.py",
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": "",
      "command": "touch src/store_sql/__init__.py",
      "output": "Expected: empty src/store_sql/__init__.py created."
    },
    {
      "id": "step:15",
      "kind": "block",
      "title": "Define the package version",
      "path": "src/store_sql/__init__.py",
      "blockId": "src/store_sql/__init__.py#block1",
      "phase": "01 · Package foundations",
      "snapshot": "__version__ = \"0.1.0\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/store_sql/schema.sql",
      "kind": "file",
      "title": "Create the schema script",
      "path": "src/store_sql/schema.sql",
      "blockId": null,
      "phase": "02 · Create the store database",
      "snapshot": "",
      "command": "touch src/store_sql/schema.sql",
      "output": "Expected: empty src/store_sql/schema.sql created."
    },
    {
      "id": "step:17",
      "kind": "block",
      "title": "Create the customers table",
      "path": "src/store_sql/schema.sql",
      "blockId": "src/store_sql/schema.sql#block1",
      "phase": "02 · Create the store database",
      "snapshot": "CREATE TABLE customers (\n    id INTEGER PRIMARY KEY,\n    name TEXT NOT NULL,\n    city TEXT\n);\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:18",
      "kind": "block",
      "title": "Link orders to customers",
      "path": "src/store_sql/schema.sql",
      "blockId": "src/store_sql/schema.sql#block2",
      "phase": "02 · Create the store database",
      "snapshot": "CREATE TABLE customers (\n    id INTEGER PRIMARY KEY,\n    name TEXT NOT NULL,\n    city TEXT\n);\n\nCREATE TABLE orders (\n    id INTEGER PRIMARY KEY,\n    customer_id INTEGER NOT NULL REFERENCES customers(id),\n    ordered_on TEXT NOT NULL\n);\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:19",
      "kind": "block",
      "title": "Link line items to orders",
      "path": "src/store_sql/schema.sql",
      "blockId": "src/store_sql/schema.sql#block3",
      "phase": "02 · Create the store database",
      "snapshot": "CREATE TABLE customers (\n    id INTEGER PRIMARY KEY,\n    name TEXT NOT NULL,\n    city TEXT\n);\n\nCREATE TABLE orders (\n    id INTEGER PRIMARY KEY,\n    customer_id INTEGER NOT NULL REFERENCES customers(id),\n    ordered_on TEXT NOT NULL\n);\n\nCREATE TABLE order_items (\n    id INTEGER PRIMARY KEY,\n    order_id INTEGER NOT NULL REFERENCES orders(id),\n    product TEXT NOT NULL,\n    quantity INTEGER NOT NULL CHECK (quantity > 0),\n    unit_price_cents INTEGER NOT NULL CHECK (unit_price_cents >= 0)\n);\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/store_sql/seed.sql",
      "kind": "file",
      "title": "Create the fixture script",
      "path": "src/store_sql/seed.sql",
      "blockId": null,
      "phase": "02 · Create the store database",
      "snapshot": "",
      "command": "touch src/store_sql/seed.sql",
      "output": "Expected: empty src/store_sql/seed.sql created."
    },
    {
      "id": "step:21",
      "kind": "block",
      "title": "Insert three synthetic customers",
      "path": "src/store_sql/seed.sql",
      "blockId": "src/store_sql/seed.sql#block1",
      "phase": "02 · Create the store database",
      "snapshot": "INSERT INTO customers (id, name, city) VALUES\n    (1, 'Ada', 'Austin'),\n    (2, 'Ben', NULL),\n    (3, 'Cy', 'Austin');\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:22",
      "kind": "block",
      "title": "Insert orders on known dates",
      "path": "src/store_sql/seed.sql",
      "blockId": "src/store_sql/seed.sql#block2",
      "phase": "02 · Create the store database",
      "snapshot": "INSERT INTO customers (id, name, city) VALUES\n    (1, 'Ada', 'Austin'),\n    (2, 'Ben', NULL),\n    (3, 'Cy', 'Austin');\n\nINSERT INTO orders (id, customer_id, ordered_on) VALUES\n    (10, 1, '2025-01-15'),\n    (11, 1, '2025-02-01'),\n    (12, 2, '2025-02-10');\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:23",
      "kind": "block",
      "title": "Add priced order items",
      "path": "src/store_sql/seed.sql",
      "blockId": "src/store_sql/seed.sql#block3",
      "phase": "02 · Create the store database",
      "snapshot": "INSERT INTO customers (id, name, city) VALUES\n    (1, 'Ada', 'Austin'),\n    (2, 'Ben', NULL),\n    (3, 'Cy', 'Austin');\n\nINSERT INTO orders (id, customer_id, ordered_on) VALUES\n    (10, 1, '2025-01-15'),\n    (11, 1, '2025-02-01'),\n    (12, 2, '2025-02-10');\n\nINSERT INTO order_items (id, order_id, product, quantity, unit_price_cents) VALUES\n    (100, 10, 'Notebook', 2, 500),\n    (101, 10, 'Pen', 1, 300),\n    (102, 11, 'Bag', 1, 2500),\n    (103, 12, 'Pen', 3, 300);\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/store_sql/queries.py",
      "kind": "file",
      "title": "Create the named query module",
      "path": "src/store_sql/queries.py",
      "blockId": null,
      "phase": "03 · Read and combine rows",
      "snapshot": "",
      "command": "touch src/store_sql/queries.py",
      "output": "Expected: empty src/store_sql/queries.py created."
    },
    {
      "id": "step:25",
      "kind": "block",
      "title": "Select columns from customers",
      "path": "src/store_sql/queries.py",
      "blockId": "src/store_sql/queries.py#block1",
      "phase": "03 · Read and combine rows",
      "snapshot": "QUERIES: dict[str, str] = {\n    \"customers\": \"\"\"SELECT id, name, city\n        FROM customers ORDER BY id\"\"\",\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:26",
      "kind": "block",
      "title": "Filter by city with a placeholder",
      "path": "src/store_sql/queries.py",
      "blockId": "src/store_sql/queries.py#block2",
      "phase": "03 · Read and combine rows",
      "snapshot": "QUERIES: dict[str, str] = {\n    \"customers\": \"\"\"SELECT id, name, city\n        FROM customers ORDER BY id\"\"\",\n    \"city\": \"\"\"SELECT id, name\n        FROM customers WHERE city = ? ORDER BY id\"\"\",\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:27",
      "kind": "block",
      "title": "Sort dates and limit rows",
      "path": "src/store_sql/queries.py",
      "blockId": "src/store_sql/queries.py#block3",
      "phase": "03 · Read and combine rows",
      "snapshot": "QUERIES: dict[str, str] = {\n    \"customers\": \"\"\"SELECT id, name, city\n        FROM customers ORDER BY id\"\"\",\n    \"city\": \"\"\"SELECT id, name\n        FROM customers WHERE city = ? ORDER BY id\"\"\",\n    \"recent\": \"\"\"SELECT id, ordered_on\n        FROM orders ORDER BY ordered_on DESC, id\n        LIMIT 2\"\"\",\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:28",
      "kind": "block",
      "title": "Find missing city values",
      "path": "src/store_sql/queries.py",
      "blockId": "src/store_sql/queries.py#block4",
      "phase": "03 · Read and combine rows",
      "snapshot": "QUERIES: dict[str, str] = {\n    \"customers\": \"\"\"SELECT id, name, city\n        FROM customers ORDER BY id\"\"\",\n    \"city\": \"\"\"SELECT id, name\n        FROM customers WHERE city = ? ORDER BY id\"\"\",\n    \"recent\": \"\"\"SELECT id, ordered_on\n        FROM orders ORDER BY ordered_on DESC, id\n        LIMIT 2\"\"\",\n    \"unknown-city\": \"\"\"SELECT id, name, city\n        FROM customers WHERE city IS NULL ORDER BY id\"\"\",\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:29",
      "kind": "block",
      "title": "Join customers to existing orders",
      "path": "src/store_sql/queries.py",
      "blockId": "src/store_sql/queries.py#block5",
      "phase": "03 · Read and combine rows",
      "snapshot": "QUERIES: dict[str, str] = {\n    \"customers\": \"\"\"SELECT id, name, city\n        FROM customers ORDER BY id\"\"\",\n    \"city\": \"\"\"SELECT id, name\n        FROM customers WHERE city = ? ORDER BY id\"\"\",\n    \"recent\": \"\"\"SELECT id, ordered_on\n        FROM orders ORDER BY ordered_on DESC, id\n        LIMIT 2\"\"\",\n    \"unknown-city\": \"\"\"SELECT id, name, city\n        FROM customers WHERE city IS NULL ORDER BY id\"\"\",\n    \"orders\": \"\"\"SELECT c.name, o.id AS order_id, o.ordered_on\n        FROM customers AS c\n        INNER JOIN orders AS o ON c.id = o.customer_id\n        ORDER BY o.id\"\"\",\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:30",
      "kind": "block",
      "title": "Keep customers with no matching order",
      "path": "src/store_sql/queries.py",
      "blockId": "src/store_sql/queries.py#block6",
      "phase": "03 · Read and combine rows",
      "snapshot": "QUERIES: dict[str, str] = {\n    \"customers\": \"\"\"SELECT id, name, city\n        FROM customers ORDER BY id\"\"\",\n    \"city\": \"\"\"SELECT id, name\n        FROM customers WHERE city = ? ORDER BY id\"\"\",\n    \"recent\": \"\"\"SELECT id, ordered_on\n        FROM orders ORDER BY ordered_on DESC, id\n        LIMIT 2\"\"\",\n    \"unknown-city\": \"\"\"SELECT id, name, city\n        FROM customers WHERE city IS NULL ORDER BY id\"\"\",\n    \"orders\": \"\"\"SELECT c.name, o.id AS order_id, o.ordered_on\n        FROM customers AS c\n        INNER JOIN orders AS o ON c.id = o.customer_id\n        ORDER BY o.id\"\"\",\n    \"left-join\": \"\"\"SELECT c.name, o.id AS order_id\n        FROM customers AS c\n        LEFT JOIN orders AS o ON c.id = o.customer_id\n        ORDER BY c.id, o.id\"\"\",\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:31",
      "kind": "block",
      "title": "Group and count matching orders",
      "path": "src/store_sql/queries.py",
      "blockId": "src/store_sql/queries.py#block7",
      "phase": "04 · Aggregate and bind values",
      "snapshot": "QUERIES: dict[str, str] = {\n    \"customers\": \"\"\"SELECT id, name, city\n        FROM customers ORDER BY id\"\"\",\n    \"city\": \"\"\"SELECT id, name\n        FROM customers WHERE city = ? ORDER BY id\"\"\",\n    \"recent\": \"\"\"SELECT id, ordered_on\n        FROM orders ORDER BY ordered_on DESC, id\n        LIMIT 2\"\"\",\n    \"unknown-city\": \"\"\"SELECT id, name, city\n        FROM customers WHERE city IS NULL ORDER BY id\"\"\",\n    \"orders\": \"\"\"SELECT c.name, o.id AS order_id, o.ordered_on\n        FROM customers AS c\n        INNER JOIN orders AS o ON c.id = o.customer_id\n        ORDER BY o.id\"\"\",\n    \"left-join\": \"\"\"SELECT c.name, o.id AS order_id\n        FROM customers AS c\n        LEFT JOIN orders AS o ON c.id = o.customer_id\n        ORDER BY c.id, o.id\"\"\",\n    \"counts\": \"\"\"SELECT c.name, COUNT(o.id) AS order_count\n        FROM customers AS c\n        LEFT JOIN orders AS o ON c.id = o.customer_id\n        GROUP BY c.id, c.name ORDER BY c.id\"\"\",\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:32",
      "kind": "block",
      "title": "Calculate revenue across three tables",
      "path": "src/store_sql/queries.py",
      "blockId": "src/store_sql/queries.py#block8",
      "phase": "04 · Aggregate and bind values",
      "snapshot": "QUERIES: dict[str, str] = {\n    \"customers\": \"\"\"SELECT id, name, city\n        FROM customers ORDER BY id\"\"\",\n    \"city\": \"\"\"SELECT id, name\n        FROM customers WHERE city = ? ORDER BY id\"\"\",\n    \"recent\": \"\"\"SELECT id, ordered_on\n        FROM orders ORDER BY ordered_on DESC, id\n        LIMIT 2\"\"\",\n    \"unknown-city\": \"\"\"SELECT id, name, city\n        FROM customers WHERE city IS NULL ORDER BY id\"\"\",\n    \"orders\": \"\"\"SELECT c.name, o.id AS order_id, o.ordered_on\n        FROM customers AS c\n        INNER JOIN orders AS o ON c.id = o.customer_id\n        ORDER BY o.id\"\"\",\n    \"left-join\": \"\"\"SELECT c.name, o.id AS order_id\n        FROM customers AS c\n        LEFT JOIN orders AS o ON c.id = o.customer_id\n        ORDER BY c.id, o.id\"\"\",\n    \"counts\": \"\"\"SELECT c.name, COUNT(o.id) AS order_count\n        FROM customers AS c\n        LEFT JOIN orders AS o ON c.id = o.customer_id\n        GROUP BY c.id, c.name ORDER BY c.id\"\"\",\n    \"revenue\": \"\"\"SELECT c.name,\n        COALESCE(SUM(i.quantity * i.unit_price_cents), 0) AS revenue_cents\n        FROM customers AS c\n        LEFT JOIN orders AS o ON c.id = o.customer_id\n        LEFT JOIN order_items AS i ON o.id = i.order_id\n        GROUP BY c.id, c.name ORDER BY c.id\"\"\",\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:33",
      "kind": "block",
      "title": "Filter aggregated revenue using HAVING",
      "path": "src/store_sql/queries.py",
      "blockId": "src/store_sql/queries.py#block9",
      "phase": "04 · Aggregate and bind values",
      "snapshot": "QUERIES: dict[str, str] = {\n    \"customers\": \"\"\"SELECT id, name, city\n        FROM customers ORDER BY id\"\"\",\n    \"city\": \"\"\"SELECT id, name\n        FROM customers WHERE city = ? ORDER BY id\"\"\",\n    \"recent\": \"\"\"SELECT id, ordered_on\n        FROM orders ORDER BY ordered_on DESC, id\n        LIMIT 2\"\"\",\n    \"unknown-city\": \"\"\"SELECT id, name, city\n        FROM customers WHERE city IS NULL ORDER BY id\"\"\",\n    \"orders\": \"\"\"SELECT c.name, o.id AS order_id, o.ordered_on\n        FROM customers AS c\n        INNER JOIN orders AS o ON c.id = o.customer_id\n        ORDER BY o.id\"\"\",\n    \"left-join\": \"\"\"SELECT c.name, o.id AS order_id\n        FROM customers AS c\n        LEFT JOIN orders AS o ON c.id = o.customer_id\n        ORDER BY c.id, o.id\"\"\",\n    \"counts\": \"\"\"SELECT c.name, COUNT(o.id) AS order_count\n        FROM customers AS c\n        LEFT JOIN orders AS o ON c.id = o.customer_id\n        GROUP BY c.id, c.name ORDER BY c.id\"\"\",\n    \"revenue\": \"\"\"SELECT c.name,\n        COALESCE(SUM(i.quantity * i.unit_price_cents), 0) AS revenue_cents\n        FROM customers AS c\n        LEFT JOIN orders AS o ON c.id = o.customer_id\n        LEFT JOIN order_items AS i ON o.id = i.order_id\n        GROUP BY c.id, c.name ORDER BY c.id\"\"\",\n    \"high-revenue\": \"\"\"SELECT c.name,\n        SUM(i.quantity * i.unit_price_cents) AS revenue_cents\n        FROM customers AS c\n        INNER JOIN orders AS o ON c.id = o.customer_id\n        INNER JOIN order_items AS i ON o.id = i.order_id\n        GROUP BY c.id, c.name\n        HAVING SUM(i.quantity * i.unit_price_cents) >= 2000\n        ORDER BY c.id\"\"\",\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:34",
      "kind": "block",
      "title": "Filter order dates before summing",
      "path": "src/store_sql/queries.py",
      "blockId": "src/store_sql/queries.py#block10",
      "phase": "04 · Aggregate and bind values",
      "snapshot": "QUERIES: dict[str, str] = {\n    \"customers\": \"\"\"SELECT id, name, city\n        FROM customers ORDER BY id\"\"\",\n    \"city\": \"\"\"SELECT id, name\n        FROM customers WHERE city = ? ORDER BY id\"\"\",\n    \"recent\": \"\"\"SELECT id, ordered_on\n        FROM orders ORDER BY ordered_on DESC, id\n        LIMIT 2\"\"\",\n    \"unknown-city\": \"\"\"SELECT id, name, city\n        FROM customers WHERE city IS NULL ORDER BY id\"\"\",\n    \"orders\": \"\"\"SELECT c.name, o.id AS order_id, o.ordered_on\n        FROM customers AS c\n        INNER JOIN orders AS o ON c.id = o.customer_id\n        ORDER BY o.id\"\"\",\n    \"left-join\": \"\"\"SELECT c.name, o.id AS order_id\n        FROM customers AS c\n        LEFT JOIN orders AS o ON c.id = o.customer_id\n        ORDER BY c.id, o.id\"\"\",\n    \"counts\": \"\"\"SELECT c.name, COUNT(o.id) AS order_count\n        FROM customers AS c\n        LEFT JOIN orders AS o ON c.id = o.customer_id\n        GROUP BY c.id, c.name ORDER BY c.id\"\"\",\n    \"revenue\": \"\"\"SELECT c.name,\n        COALESCE(SUM(i.quantity * i.unit_price_cents), 0) AS revenue_cents\n        FROM customers AS c\n        LEFT JOIN orders AS o ON c.id = o.customer_id\n        LEFT JOIN order_items AS i ON o.id = i.order_id\n        GROUP BY c.id, c.name ORDER BY c.id\"\"\",\n    \"high-revenue\": \"\"\"SELECT c.name,\n        SUM(i.quantity * i.unit_price_cents) AS revenue_cents\n        FROM customers AS c\n        INNER JOIN orders AS o ON c.id = o.customer_id\n        INNER JOIN order_items AS i ON o.id = i.order_id\n        GROUP BY c.id, c.name\n        HAVING SUM(i.quantity * i.unit_price_cents) >= 2000\n        ORDER BY c.id\"\"\",\n    \"date-revenue\": \"\"\"SELECT c.name,\n        SUM(i.quantity * i.unit_price_cents) AS revenue_cents\n        FROM customers AS c\n        INNER JOIN orders AS o ON c.id = o.customer_id\n        INNER JOIN order_items AS i ON o.id = i.order_id\n        WHERE o.ordered_on >= ? AND o.ordered_on < ?\n        GROUP BY c.id, c.name ORDER BY c.id\"\"\",\n}\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/store_sql/database.py",
      "kind": "file",
      "title": "Create the database access module",
      "path": "src/store_sql/database.py",
      "blockId": null,
      "phase": "05 · Connect the Python CLI",
      "snapshot": "",
      "command": "touch src/store_sql/database.py",
      "output": "Expected: empty src/store_sql/database.py created."
    },
    {
      "id": "step:36",
      "kind": "block",
      "title": "Import local database helpers",
      "path": "src/store_sql/database.py",
      "blockId": "src/store_sql/database.py#block1",
      "phase": "05 · Connect the Python CLI",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import dataclass\nfrom importlib.resources import files\nfrom pathlib import Path\n\nfrom .queries import QUERIES\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:37",
      "kind": "block",
      "title": "Define a typed query result",
      "path": "src/store_sql/database.py",
      "blockId": "src/store_sql/database.py#block2",
      "phase": "05 · Connect the Python CLI",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import dataclass\nfrom importlib.resources import files\nfrom pathlib import Path\n\nfrom .queries import QUERIES\n\n\nSqlValue = int | str | None\n\n\n@dataclass(frozen=True)\nclass QueryResult:\n    columns: tuple[str, ...]\n    rows: list[tuple[SqlValue, ...]]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:38",
      "kind": "block",
      "title": "Create a new database file",
      "path": "src/store_sql/database.py",
      "blockId": "src/store_sql/database.py#block3",
      "phase": "05 · Connect the Python CLI",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import dataclass\nfrom importlib.resources import files\nfrom pathlib import Path\n\nfrom .queries import QUERIES\n\n\nSqlValue = int | str | None\n\n\n@dataclass(frozen=True)\nclass QueryResult:\n    columns: tuple[str, ...]\n    rows: list[tuple[SqlValue, ...]]\n\n\ndef initialize(path: Path) -> None:\n    with path.open(\"xb\"):\n        pass\n    try:\n        with closing(sqlite3.connect(path)) as conn:\n            conn.execute(\"PRAGMA foreign_keys = ON\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:39",
      "kind": "block",
      "title": "Execute the schema and seed scripts",
      "path": "src/store_sql/database.py",
      "blockId": "src/store_sql/database.py#block4",
      "phase": "05 · Connect the Python CLI",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import dataclass\nfrom importlib.resources import files\nfrom pathlib import Path\n\nfrom .queries import QUERIES\n\n\nSqlValue = int | str | None\n\n\n@dataclass(frozen=True)\nclass QueryResult:\n    columns: tuple[str, ...]\n    rows: list[tuple[SqlValue, ...]]\n\n\ndef initialize(path: Path) -> None:\n    with path.open(\"xb\"):\n        pass\n    try:\n        with closing(sqlite3.connect(path)) as conn:\n            conn.execute(\"PRAGMA foreign_keys = ON\")\n            for name in (\"schema.sql\", \"seed.sql\"):\n                script = files(\"store_sql\").joinpath(name).read_text(encoding=\"utf-8\")\n                conn.executescript(script)\n    except (OSError, sqlite3.Error):\n        path.unlink(missing_ok=True)\n        raise\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:40",
      "kind": "block",
      "title": "Open existing data in read-only mode",
      "path": "src/store_sql/database.py",
      "blockId": "src/store_sql/database.py#block5",
      "phase": "05 · Connect the Python CLI",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import dataclass\nfrom importlib.resources import files\nfrom pathlib import Path\n\nfrom .queries import QUERIES\n\n\nSqlValue = int | str | None\n\n\n@dataclass(frozen=True)\nclass QueryResult:\n    columns: tuple[str, ...]\n    rows: list[tuple[SqlValue, ...]]\n\n\ndef initialize(path: Path) -> None:\n    with path.open(\"xb\"):\n        pass\n    try:\n        with closing(sqlite3.connect(path)) as conn:\n            conn.execute(\"PRAGMA foreign_keys = ON\")\n            for name in (\"schema.sql\", \"seed.sql\"):\n                script = files(\"store_sql\").joinpath(name).read_text(encoding=\"utf-8\")\n                conn.executescript(script)\n    except (OSError, sqlite3.Error):\n        path.unlink(missing_ok=True)\n        raise\n\n\ndef open_readonly(path: Path) -> sqlite3.Connection:\n    uri = path.resolve().as_uri() + \"?mode=ro\"\n    return sqlite3.connect(uri, uri=True)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:41",
      "kind": "block",
      "title": "Choose a known query and bind parameters",
      "path": "src/store_sql/database.py",
      "blockId": "src/store_sql/database.py#block6",
      "phase": "05 · Connect the Python CLI",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import dataclass\nfrom importlib.resources import files\nfrom pathlib import Path\n\nfrom .queries import QUERIES\n\n\nSqlValue = int | str | None\n\n\n@dataclass(frozen=True)\nclass QueryResult:\n    columns: tuple[str, ...]\n    rows: list[tuple[SqlValue, ...]]\n\n\ndef initialize(path: Path) -> None:\n    with path.open(\"xb\"):\n        pass\n    try:\n        with closing(sqlite3.connect(path)) as conn:\n            conn.execute(\"PRAGMA foreign_keys = ON\")\n            for name in (\"schema.sql\", \"seed.sql\"):\n                script = files(\"store_sql\").joinpath(name).read_text(encoding=\"utf-8\")\n                conn.executescript(script)\n    except (OSError, sqlite3.Error):\n        path.unlink(missing_ok=True)\n        raise\n\n\ndef open_readonly(path: Path) -> sqlite3.Connection:\n    uri = path.resolve().as_uri() + \"?mode=ro\"\n    return sqlite3.connect(uri, uri=True)\n\n\ndef run_query(path: Path, name: str, params: tuple[str, ...] = ()) -> QueryResult:\n    if name not in QUERIES:\n        raise ValueError(\"Unknown query.\")\n    with closing(open_readonly(path)) as conn:\n        cursor = conn.execute(QUERIES[name], params)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:42",
      "kind": "block",
      "title": "Collect column names and actual result rows",
      "path": "src/store_sql/database.py",
      "blockId": "src/store_sql/database.py#block7",
      "phase": "05 · Connect the Python CLI",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import dataclass\nfrom importlib.resources import files\nfrom pathlib import Path\n\nfrom .queries import QUERIES\n\n\nSqlValue = int | str | None\n\n\n@dataclass(frozen=True)\nclass QueryResult:\n    columns: tuple[str, ...]\n    rows: list[tuple[SqlValue, ...]]\n\n\ndef initialize(path: Path) -> None:\n    with path.open(\"xb\"):\n        pass\n    try:\n        with closing(sqlite3.connect(path)) as conn:\n            conn.execute(\"PRAGMA foreign_keys = ON\")\n            for name in (\"schema.sql\", \"seed.sql\"):\n                script = files(\"store_sql\").joinpath(name).read_text(encoding=\"utf-8\")\n                conn.executescript(script)\n    except (OSError, sqlite3.Error):\n        path.unlink(missing_ok=True)\n        raise\n\n\ndef open_readonly(path: Path) -> sqlite3.Connection:\n    uri = path.resolve().as_uri() + \"?mode=ro\"\n    return sqlite3.connect(uri, uri=True)\n\n\ndef run_query(path: Path, name: str, params: tuple[str, ...] = ()) -> QueryResult:\n    if name not in QUERIES:\n        raise ValueError(\"Unknown query.\")\n    with closing(open_readonly(path)) as conn:\n        cursor = conn.execute(QUERIES[name], params)\n        columns = tuple(item[0] for item in cursor.description)\n        rows = cursor.fetchall()\n        return QueryResult(columns, rows)\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/store_sql/cli.py",
      "kind": "file",
      "title": "Create the terminal interface",
      "path": "src/store_sql/cli.py",
      "blockId": null,
      "phase": "05 · Connect the Python CLI",
      "snapshot": "",
      "command": "touch src/store_sql/cli.py",
      "output": "Expected: empty src/store_sql/cli.py created."
    },
    {
      "id": "step:44",
      "kind": "block",
      "title": "Import command parsing and JSON tools",
      "path": "src/store_sql/cli.py",
      "blockId": "src/store_sql/cli.py#block1",
      "phase": "05 · Connect the Python CLI",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom .database import initialize, run_query\nfrom .queries import QUERIES\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:45",
      "kind": "block",
      "title": "Declare init and query subcommands",
      "path": "src/store_sql/cli.py",
      "blockId": "src/store_sql/cli.py#block2",
      "phase": "05 · Connect the Python CLI",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom .database import initialize, run_query\nfrom .queries import QUERIES\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Explore a tiny SQLite store.\")\n    actions = parser.add_subparsers(dest=\"action\", required=True)\n    init = actions.add_parser(\"init\")\n    init.add_argument(\"db\", type=Path)\n    query = actions.add_parser(\"query\")\n    query.add_argument(\"db\", type=Path)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:46",
      "kind": "block",
      "title": "Restrict query names and accept values",
      "path": "src/store_sql/cli.py",
      "blockId": "src/store_sql/cli.py#block3",
      "phase": "05 · Connect the Python CLI",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom .database import initialize, run_query\nfrom .queries import QUERIES\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Explore a tiny SQLite store.\")\n    actions = parser.add_subparsers(dest=\"action\", required=True)\n    init = actions.add_parser(\"init\")\n    init.add_argument(\"db\", type=Path)\n    query = actions.add_parser(\"query\")\n    query.add_argument(\"db\", type=Path)\n    query.add_argument(\"name\", choices=QUERIES)\n    query.add_argument(\"params\", nargs=\"*\")\n    args = parser.parse_args()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:47",
      "kind": "block",
      "title": "Run the requested database operation",
      "path": "src/store_sql/cli.py",
      "blockId": "src/store_sql/cli.py#block4",
      "phase": "05 · Connect the Python CLI",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom .database import initialize, run_query\nfrom .queries import QUERIES\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Explore a tiny SQLite store.\")\n    actions = parser.add_subparsers(dest=\"action\", required=True)\n    init = actions.add_parser(\"init\")\n    init.add_argument(\"db\", type=Path)\n    query = actions.add_parser(\"query\")\n    query.add_argument(\"db\", type=Path)\n    query.add_argument(\"name\", choices=QUERIES)\n    query.add_argument(\"params\", nargs=\"*\")\n    args = parser.parse_args()\n    try:\n        if args.action == \"init\":\n            initialize(args.db)\n            print(\"Created synthetic store database.\")\n        else:\n            result = run_query(args.db, args.name, tuple(args.params))\n            print(json.dumps(asdict(result)))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:48",
      "kind": "block",
      "title": "Return controlled errors and status codes",
      "path": "src/store_sql/cli.py",
      "blockId": "src/store_sql/cli.py#block5",
      "phase": "05 · Connect the Python CLI",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom .database import initialize, run_query\nfrom .queries import QUERIES\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Explore a tiny SQLite store.\")\n    actions = parser.add_subparsers(dest=\"action\", required=True)\n    init = actions.add_parser(\"init\")\n    init.add_argument(\"db\", type=Path)\n    query = actions.add_parser(\"query\")\n    query.add_argument(\"db\", type=Path)\n    query.add_argument(\"name\", choices=QUERIES)\n    query.add_argument(\"params\", nargs=\"*\")\n    args = parser.parse_args()\n    try:\n        if args.action == \"init\":\n            initialize(args.db)\n            print(\"Created synthetic store database.\")\n        else:\n            result = run_query(args.db, args.name, tuple(args.params))\n            print(json.dumps(asdict(result)))\n    except (OSError, ValueError, sqlite3.Error) as error:\n        print(f\"Error: {error}\", file=sys.stderr)\n        return 1\n    return 0\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:tests/test_store.py",
      "kind": "file",
      "title": "Create the SQLite tests",
      "path": "tests/test_store.py",
      "blockId": null,
      "phase": "06 · Verify the SQL contract",
      "snapshot": "",
      "command": "touch tests/test_store.py",
      "output": "Expected: empty tests/test_store.py created."
    },
    {
      "id": "step:50",
      "kind": "block",
      "title": "Import pytest and database operations",
      "path": "tests/test_store.py",
      "blockId": "tests/test_store.py#block1",
      "phase": "06 · Verify the SQL contract",
      "snapshot": "import sqlite3\nfrom contextlib import closing\n\nimport pytest\n\nfrom store_sql.database import initialize, open_readonly, run_query\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:51",
      "kind": "block",
      "title": "Create an isolated database for each test",
      "path": "tests/test_store.py",
      "blockId": "tests/test_store.py#block2",
      "phase": "06 · Verify the SQL contract",
      "snapshot": "import sqlite3\nfrom contextlib import closing\n\nimport pytest\n\nfrom store_sql.database import initialize, open_readonly, run_query\n\n\n@pytest.fixture\ndef db(tmp_path):\n    path = tmp_path / \"store.db\"\n    initialize(path)\n    return path\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:52",
      "kind": "block",
      "title": "Verify SELECT columns and rows",
      "path": "tests/test_store.py",
      "blockId": "tests/test_store.py#block3",
      "phase": "06 · Verify the SQL contract",
      "snapshot": "import sqlite3\nfrom contextlib import closing\n\nimport pytest\n\nfrom store_sql.database import initialize, open_readonly, run_query\n\n\n@pytest.fixture\ndef db(tmp_path):\n    path = tmp_path / \"store.db\"\n    initialize(path)\n    return path\n\n\ndef test_customers(db):\n    result = run_query(db, \"customers\")\n    assert result.columns == (\"id\", \"name\", \"city\")\n    assert result.rows == [(1, \"Ada\", \"Austin\"), (2, \"Ben\", None), (3, \"Cy\", \"Austin\")]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:53",
      "kind": "block",
      "title": "Verify filtering and safe parameter binding",
      "path": "tests/test_store.py",
      "blockId": "tests/test_store.py#block4",
      "phase": "06 · Verify the SQL contract",
      "snapshot": "import sqlite3\nfrom contextlib import closing\n\nimport pytest\n\nfrom store_sql.database import initialize, open_readonly, run_query\n\n\n@pytest.fixture\ndef db(tmp_path):\n    path = tmp_path / \"store.db\"\n    initialize(path)\n    return path\n\n\ndef test_customers(db):\n    result = run_query(db, \"customers\")\n    assert result.columns == (\"id\", \"name\", \"city\")\n    assert result.rows == [(1, \"Ada\", \"Austin\"), (2, \"Ben\", None), (3, \"Cy\", \"Austin\")]\n\n\ndef test_city_filter(db):\n    assert run_query(db, \"city\", (\"Austin\",)).rows == [(1, \"Ada\"), (3, \"Cy\")]\n    assert run_query(db, \"city\", (\"Elsewhere\",)).rows == []\n    assert run_query(db, \"city\", (\"Austin' OR 1=1 --\",)).rows == []\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:54",
      "kind": "block",
      "title": "Verify ordering, limits and NULL",
      "path": "tests/test_store.py",
      "blockId": "tests/test_store.py#block5",
      "phase": "06 · Verify the SQL contract",
      "snapshot": "import sqlite3\nfrom contextlib import closing\n\nimport pytest\n\nfrom store_sql.database import initialize, open_readonly, run_query\n\n\n@pytest.fixture\ndef db(tmp_path):\n    path = tmp_path / \"store.db\"\n    initialize(path)\n    return path\n\n\ndef test_customers(db):\n    result = run_query(db, \"customers\")\n    assert result.columns == (\"id\", \"name\", \"city\")\n    assert result.rows == [(1, \"Ada\", \"Austin\"), (2, \"Ben\", None), (3, \"Cy\", \"Austin\")]\n\n\ndef test_city_filter(db):\n    assert run_query(db, \"city\", (\"Austin\",)).rows == [(1, \"Ada\"), (3, \"Cy\")]\n    assert run_query(db, \"city\", (\"Elsewhere\",)).rows == []\n    assert run_query(db, \"city\", (\"Austin' OR 1=1 --\",)).rows == []\n\n\ndef test_recent_orders(db):\n    assert run_query(db, \"recent\").rows == [(12, \"2025-02-10\"), (11, \"2025-02-01\")]\n\n\ndef test_unknown_city(db):\n    assert run_query(db, \"unknown-city\").rows == [(2, \"Ben\", None)]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:55",
      "kind": "block",
      "title": "Compare inner and left join results",
      "path": "tests/test_store.py",
      "blockId": "tests/test_store.py#block6",
      "phase": "06 · Verify the SQL contract",
      "snapshot": "import sqlite3\nfrom contextlib import closing\n\nimport pytest\n\nfrom store_sql.database import initialize, open_readonly, run_query\n\n\n@pytest.fixture\ndef db(tmp_path):\n    path = tmp_path / \"store.db\"\n    initialize(path)\n    return path\n\n\ndef test_customers(db):\n    result = run_query(db, \"customers\")\n    assert result.columns == (\"id\", \"name\", \"city\")\n    assert result.rows == [(1, \"Ada\", \"Austin\"), (2, \"Ben\", None), (3, \"Cy\", \"Austin\")]\n\n\ndef test_city_filter(db):\n    assert run_query(db, \"city\", (\"Austin\",)).rows == [(1, \"Ada\"), (3, \"Cy\")]\n    assert run_query(db, \"city\", (\"Elsewhere\",)).rows == []\n    assert run_query(db, \"city\", (\"Austin' OR 1=1 --\",)).rows == []\n\n\ndef test_recent_orders(db):\n    assert run_query(db, \"recent\").rows == [(12, \"2025-02-10\"), (11, \"2025-02-01\")]\n\n\ndef test_unknown_city(db):\n    assert run_query(db, \"unknown-city\").rows == [(2, \"Ben\", None)]\n\n\ndef test_inner_join(db):\n    assert run_query(db, \"orders\").rows == [\n        (\"Ada\", 10, \"2025-01-15\"), (\"Ada\", 11, \"2025-02-01\"), (\"Ben\", 12, \"2025-02-10\")]\n\n\ndef test_left_join(db):\n    assert run_query(db, \"left-join\").rows == [(\"Ada\", 10), (\"Ada\", 11), (\"Ben\", 12), (\"Cy\", None)]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:56",
      "kind": "block",
      "title": "Verify order counts and integer revenue",
      "path": "tests/test_store.py",
      "blockId": "tests/test_store.py#block7",
      "phase": "06 · Verify the SQL contract",
      "snapshot": "import sqlite3\nfrom contextlib import closing\n\nimport pytest\n\nfrom store_sql.database import initialize, open_readonly, run_query\n\n\n@pytest.fixture\ndef db(tmp_path):\n    path = tmp_path / \"store.db\"\n    initialize(path)\n    return path\n\n\ndef test_customers(db):\n    result = run_query(db, \"customers\")\n    assert result.columns == (\"id\", \"name\", \"city\")\n    assert result.rows == [(1, \"Ada\", \"Austin\"), (2, \"Ben\", None), (3, \"Cy\", \"Austin\")]\n\n\ndef test_city_filter(db):\n    assert run_query(db, \"city\", (\"Austin\",)).rows == [(1, \"Ada\"), (3, \"Cy\")]\n    assert run_query(db, \"city\", (\"Elsewhere\",)).rows == []\n    assert run_query(db, \"city\", (\"Austin' OR 1=1 --\",)).rows == []\n\n\ndef test_recent_orders(db):\n    assert run_query(db, \"recent\").rows == [(12, \"2025-02-10\"), (11, \"2025-02-01\")]\n\n\ndef test_unknown_city(db):\n    assert run_query(db, \"unknown-city\").rows == [(2, \"Ben\", None)]\n\n\ndef test_inner_join(db):\n    assert run_query(db, \"orders\").rows == [\n        (\"Ada\", 10, \"2025-01-15\"), (\"Ada\", 11, \"2025-02-01\"), (\"Ben\", 12, \"2025-02-10\")]\n\n\ndef test_left_join(db):\n    assert run_query(db, \"left-join\").rows == [(\"Ada\", 10), (\"Ada\", 11), (\"Ben\", 12), (\"Cy\", None)]\n\n\ndef test_counts(db):\n    assert run_query(db, \"counts\").rows == [(\"Ada\", 2), (\"Ben\", 1), (\"Cy\", 0)]\n\n\ndef test_revenue(db):\n    assert run_query(db, \"revenue\").rows == [(\"Ada\", 3800), (\"Ben\", 900), (\"Cy\", 0)]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:57",
      "kind": "block",
      "title": "Verify HAVING and date boundaries",
      "path": "tests/test_store.py",
      "blockId": "tests/test_store.py#block8",
      "phase": "06 · Verify the SQL contract",
      "snapshot": "import sqlite3\nfrom contextlib import closing\n\nimport pytest\n\nfrom store_sql.database import initialize, open_readonly, run_query\n\n\n@pytest.fixture\ndef db(tmp_path):\n    path = tmp_path / \"store.db\"\n    initialize(path)\n    return path\n\n\ndef test_customers(db):\n    result = run_query(db, \"customers\")\n    assert result.columns == (\"id\", \"name\", \"city\")\n    assert result.rows == [(1, \"Ada\", \"Austin\"), (2, \"Ben\", None), (3, \"Cy\", \"Austin\")]\n\n\ndef test_city_filter(db):\n    assert run_query(db, \"city\", (\"Austin\",)).rows == [(1, \"Ada\"), (3, \"Cy\")]\n    assert run_query(db, \"city\", (\"Elsewhere\",)).rows == []\n    assert run_query(db, \"city\", (\"Austin' OR 1=1 --\",)).rows == []\n\n\ndef test_recent_orders(db):\n    assert run_query(db, \"recent\").rows == [(12, \"2025-02-10\"), (11, \"2025-02-01\")]\n\n\ndef test_unknown_city(db):\n    assert run_query(db, \"unknown-city\").rows == [(2, \"Ben\", None)]\n\n\ndef test_inner_join(db):\n    assert run_query(db, \"orders\").rows == [\n        (\"Ada\", 10, \"2025-01-15\"), (\"Ada\", 11, \"2025-02-01\"), (\"Ben\", 12, \"2025-02-10\")]\n\n\ndef test_left_join(db):\n    assert run_query(db, \"left-join\").rows == [(\"Ada\", 10), (\"Ada\", 11), (\"Ben\", 12), (\"Cy\", None)]\n\n\ndef test_counts(db):\n    assert run_query(db, \"counts\").rows == [(\"Ada\", 2), (\"Ben\", 1), (\"Cy\", 0)]\n\n\ndef test_revenue(db):\n    assert run_query(db, \"revenue\").rows == [(\"Ada\", 3800), (\"Ben\", 900), (\"Cy\", 0)]\n\n\ndef test_high_revenue(db):\n    assert run_query(db, \"high-revenue\").rows == [(\"Ada\", 3800)]\n\n\ndef test_date_revenue(db):\n    assert run_query(db, \"date-revenue\", (\"2025-02-01\", \"2025-03-01\")).rows == [(\"Ada\", 2500), (\"Ben\", 900)]\n    assert run_query(db, \"date-revenue\", (\"2025-01-01\", \"2025-02-01\")).rows == [(\"Ada\", 1300)]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:58",
      "kind": "block",
      "title": "Verify the database cannot be written through the read connection",
      "path": "tests/test_store.py",
      "blockId": "tests/test_store.py#block9",
      "phase": "06 · Verify the SQL contract",
      "snapshot": "import sqlite3\nfrom contextlib import closing\n\nimport pytest\n\nfrom store_sql.database import initialize, open_readonly, run_query\n\n\n@pytest.fixture\ndef db(tmp_path):\n    path = tmp_path / \"store.db\"\n    initialize(path)\n    return path\n\n\ndef test_customers(db):\n    result = run_query(db, \"customers\")\n    assert result.columns == (\"id\", \"name\", \"city\")\n    assert result.rows == [(1, \"Ada\", \"Austin\"), (2, \"Ben\", None), (3, \"Cy\", \"Austin\")]\n\n\ndef test_city_filter(db):\n    assert run_query(db, \"city\", (\"Austin\",)).rows == [(1, \"Ada\"), (3, \"Cy\")]\n    assert run_query(db, \"city\", (\"Elsewhere\",)).rows == []\n    assert run_query(db, \"city\", (\"Austin' OR 1=1 --\",)).rows == []\n\n\ndef test_recent_orders(db):\n    assert run_query(db, \"recent\").rows == [(12, \"2025-02-10\"), (11, \"2025-02-01\")]\n\n\ndef test_unknown_city(db):\n    assert run_query(db, \"unknown-city\").rows == [(2, \"Ben\", None)]\n\n\ndef test_inner_join(db):\n    assert run_query(db, \"orders\").rows == [\n        (\"Ada\", 10, \"2025-01-15\"), (\"Ada\", 11, \"2025-02-01\"), (\"Ben\", 12, \"2025-02-10\")]\n\n\ndef test_left_join(db):\n    assert run_query(db, \"left-join\").rows == [(\"Ada\", 10), (\"Ada\", 11), (\"Ben\", 12), (\"Cy\", None)]\n\n\ndef test_counts(db):\n    assert run_query(db, \"counts\").rows == [(\"Ada\", 2), (\"Ben\", 1), (\"Cy\", 0)]\n\n\ndef test_revenue(db):\n    assert run_query(db, \"revenue\").rows == [(\"Ada\", 3800), (\"Ben\", 900), (\"Cy\", 0)]\n\n\ndef test_high_revenue(db):\n    assert run_query(db, \"high-revenue\").rows == [(\"Ada\", 3800)]\n\n\ndef test_date_revenue(db):\n    assert run_query(db, \"date-revenue\", (\"2025-02-01\", \"2025-03-01\")).rows == [(\"Ada\", 2500), (\"Ben\", 900)]\n    assert run_query(db, \"date-revenue\", (\"2025-01-01\", \"2025-02-01\")).rows == [(\"Ada\", 1300)]\n\n\ndef test_readonly(db):\n    with closing(open_readonly(db)) as conn:\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE customers SET city = 'Test'\")\n    assert run_query(db, \"customers\").rows[0] == (1, \"Ada\", \"Austin\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:59",
      "kind": "block",
      "title": "Verify declared relational integrity",
      "path": "tests/test_store.py",
      "blockId": "tests/test_store.py#block10",
      "phase": "06 · Verify the SQL contract",
      "snapshot": "import sqlite3\nfrom contextlib import closing\n\nimport pytest\n\nfrom store_sql.database import initialize, open_readonly, run_query\n\n\n@pytest.fixture\ndef db(tmp_path):\n    path = tmp_path / \"store.db\"\n    initialize(path)\n    return path\n\n\ndef test_customers(db):\n    result = run_query(db, \"customers\")\n    assert result.columns == (\"id\", \"name\", \"city\")\n    assert result.rows == [(1, \"Ada\", \"Austin\"), (2, \"Ben\", None), (3, \"Cy\", \"Austin\")]\n\n\ndef test_city_filter(db):\n    assert run_query(db, \"city\", (\"Austin\",)).rows == [(1, \"Ada\"), (3, \"Cy\")]\n    assert run_query(db, \"city\", (\"Elsewhere\",)).rows == []\n    assert run_query(db, \"city\", (\"Austin' OR 1=1 --\",)).rows == []\n\n\ndef test_recent_orders(db):\n    assert run_query(db, \"recent\").rows == [(12, \"2025-02-10\"), (11, \"2025-02-01\")]\n\n\ndef test_unknown_city(db):\n    assert run_query(db, \"unknown-city\").rows == [(2, \"Ben\", None)]\n\n\ndef test_inner_join(db):\n    assert run_query(db, \"orders\").rows == [\n        (\"Ada\", 10, \"2025-01-15\"), (\"Ada\", 11, \"2025-02-01\"), (\"Ben\", 12, \"2025-02-10\")]\n\n\ndef test_left_join(db):\n    assert run_query(db, \"left-join\").rows == [(\"Ada\", 10), (\"Ada\", 11), (\"Ben\", 12), (\"Cy\", None)]\n\n\ndef test_counts(db):\n    assert run_query(db, \"counts\").rows == [(\"Ada\", 2), (\"Ben\", 1), (\"Cy\", 0)]\n\n\ndef test_revenue(db):\n    assert run_query(db, \"revenue\").rows == [(\"Ada\", 3800), (\"Ben\", 900), (\"Cy\", 0)]\n\n\ndef test_high_revenue(db):\n    assert run_query(db, \"high-revenue\").rows == [(\"Ada\", 3800)]\n\n\ndef test_date_revenue(db):\n    assert run_query(db, \"date-revenue\", (\"2025-02-01\", \"2025-03-01\")).rows == [(\"Ada\", 2500), (\"Ben\", 900)]\n    assert run_query(db, \"date-revenue\", (\"2025-01-01\", \"2025-02-01\")).rows == [(\"Ada\", 1300)]\n\n\ndef test_readonly(db):\n    with closing(open_readonly(db)) as conn:\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE customers SET city = 'Test'\")\n    assert run_query(db, \"customers\").rows[0] == (1, \"Ada\", \"Austin\")\n\n\ndef test_foreign_key(db):\n    with closing(sqlite3.connect(db)) as conn:\n        conn.execute(\"PRAGMA foreign_keys = ON\")\n        with pytest.raises(sqlite3.IntegrityError):\n            conn.execute(\"INSERT INTO orders VALUES (99, 999, '2025-02-01')\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:60",
      "kind": "block",
      "title": "Verify invalid names and parameter counts",
      "path": "tests/test_store.py",
      "blockId": "tests/test_store.py#block11",
      "phase": "06 · Verify the SQL contract",
      "snapshot": "import sqlite3\nfrom contextlib import closing\n\nimport pytest\n\nfrom store_sql.database import initialize, open_readonly, run_query\n\n\n@pytest.fixture\ndef db(tmp_path):\n    path = tmp_path / \"store.db\"\n    initialize(path)\n    return path\n\n\ndef test_customers(db):\n    result = run_query(db, \"customers\")\n    assert result.columns == (\"id\", \"name\", \"city\")\n    assert result.rows == [(1, \"Ada\", \"Austin\"), (2, \"Ben\", None), (3, \"Cy\", \"Austin\")]\n\n\ndef test_city_filter(db):\n    assert run_query(db, \"city\", (\"Austin\",)).rows == [(1, \"Ada\"), (3, \"Cy\")]\n    assert run_query(db, \"city\", (\"Elsewhere\",)).rows == []\n    assert run_query(db, \"city\", (\"Austin' OR 1=1 --\",)).rows == []\n\n\ndef test_recent_orders(db):\n    assert run_query(db, \"recent\").rows == [(12, \"2025-02-10\"), (11, \"2025-02-01\")]\n\n\ndef test_unknown_city(db):\n    assert run_query(db, \"unknown-city\").rows == [(2, \"Ben\", None)]\n\n\ndef test_inner_join(db):\n    assert run_query(db, \"orders\").rows == [\n        (\"Ada\", 10, \"2025-01-15\"), (\"Ada\", 11, \"2025-02-01\"), (\"Ben\", 12, \"2025-02-10\")]\n\n\ndef test_left_join(db):\n    assert run_query(db, \"left-join\").rows == [(\"Ada\", 10), (\"Ada\", 11), (\"Ben\", 12), (\"Cy\", None)]\n\n\ndef test_counts(db):\n    assert run_query(db, \"counts\").rows == [(\"Ada\", 2), (\"Ben\", 1), (\"Cy\", 0)]\n\n\ndef test_revenue(db):\n    assert run_query(db, \"revenue\").rows == [(\"Ada\", 3800), (\"Ben\", 900), (\"Cy\", 0)]\n\n\ndef test_high_revenue(db):\n    assert run_query(db, \"high-revenue\").rows == [(\"Ada\", 3800)]\n\n\ndef test_date_revenue(db):\n    assert run_query(db, \"date-revenue\", (\"2025-02-01\", \"2025-03-01\")).rows == [(\"Ada\", 2500), (\"Ben\", 900)]\n    assert run_query(db, \"date-revenue\", (\"2025-01-01\", \"2025-02-01\")).rows == [(\"Ada\", 1300)]\n\n\ndef test_readonly(db):\n    with closing(open_readonly(db)) as conn:\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE customers SET city = 'Test'\")\n    assert run_query(db, \"customers\").rows[0] == (1, \"Ada\", \"Austin\")\n\n\ndef test_foreign_key(db):\n    with closing(sqlite3.connect(db)) as conn:\n        conn.execute(\"PRAGMA foreign_keys = ON\")\n        with pytest.raises(sqlite3.IntegrityError):\n            conn.execute(\"INSERT INTO orders VALUES (99, 999, '2025-02-01')\")\n\n\ndef test_unknown_query(db):\n    with pytest.raises(ValueError, match=\"Unknown query\"):\n        run_query(db, \"invented\")\n\n\ndef test_missing_parameter(db):\n    with pytest.raises(sqlite3.ProgrammingError):\n        run_query(db, \"city\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:61",
      "kind": "block",
      "title": "Verify initialization and missing file safeguards",
      "path": "tests/test_store.py",
      "blockId": "tests/test_store.py#block12",
      "phase": "06 · Verify the SQL contract",
      "snapshot": "import sqlite3\nfrom contextlib import closing\n\nimport pytest\n\nfrom store_sql.database import initialize, open_readonly, run_query\n\n\n@pytest.fixture\ndef db(tmp_path):\n    path = tmp_path / \"store.db\"\n    initialize(path)\n    return path\n\n\ndef test_customers(db):\n    result = run_query(db, \"customers\")\n    assert result.columns == (\"id\", \"name\", \"city\")\n    assert result.rows == [(1, \"Ada\", \"Austin\"), (2, \"Ben\", None), (3, \"Cy\", \"Austin\")]\n\n\ndef test_city_filter(db):\n    assert run_query(db, \"city\", (\"Austin\",)).rows == [(1, \"Ada\"), (3, \"Cy\")]\n    assert run_query(db, \"city\", (\"Elsewhere\",)).rows == []\n    assert run_query(db, \"city\", (\"Austin' OR 1=1 --\",)).rows == []\n\n\ndef test_recent_orders(db):\n    assert run_query(db, \"recent\").rows == [(12, \"2025-02-10\"), (11, \"2025-02-01\")]\n\n\ndef test_unknown_city(db):\n    assert run_query(db, \"unknown-city\").rows == [(2, \"Ben\", None)]\n\n\ndef test_inner_join(db):\n    assert run_query(db, \"orders\").rows == [\n        (\"Ada\", 10, \"2025-01-15\"), (\"Ada\", 11, \"2025-02-01\"), (\"Ben\", 12, \"2025-02-10\")]\n\n\ndef test_left_join(db):\n    assert run_query(db, \"left-join\").rows == [(\"Ada\", 10), (\"Ada\", 11), (\"Ben\", 12), (\"Cy\", None)]\n\n\ndef test_counts(db):\n    assert run_query(db, \"counts\").rows == [(\"Ada\", 2), (\"Ben\", 1), (\"Cy\", 0)]\n\n\ndef test_revenue(db):\n    assert run_query(db, \"revenue\").rows == [(\"Ada\", 3800), (\"Ben\", 900), (\"Cy\", 0)]\n\n\ndef test_high_revenue(db):\n    assert run_query(db, \"high-revenue\").rows == [(\"Ada\", 3800)]\n\n\ndef test_date_revenue(db):\n    assert run_query(db, \"date-revenue\", (\"2025-02-01\", \"2025-03-01\")).rows == [(\"Ada\", 2500), (\"Ben\", 900)]\n    assert run_query(db, \"date-revenue\", (\"2025-01-01\", \"2025-02-01\")).rows == [(\"Ada\", 1300)]\n\n\ndef test_readonly(db):\n    with closing(open_readonly(db)) as conn:\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE customers SET city = 'Test'\")\n    assert run_query(db, \"customers\").rows[0] == (1, \"Ada\", \"Austin\")\n\n\ndef test_foreign_key(db):\n    with closing(sqlite3.connect(db)) as conn:\n        conn.execute(\"PRAGMA foreign_keys = ON\")\n        with pytest.raises(sqlite3.IntegrityError):\n            conn.execute(\"INSERT INTO orders VALUES (99, 999, '2025-02-01')\")\n\n\ndef test_unknown_query(db):\n    with pytest.raises(ValueError, match=\"Unknown query\"):\n        run_query(db, \"invented\")\n\n\ndef test_missing_parameter(db):\n    with pytest.raises(sqlite3.ProgrammingError):\n        run_query(db, \"city\")\n\n\ndef test_no_overwrite(db):\n    with pytest.raises(FileExistsError):\n        initialize(db)\n    assert run_query(db, \"customers\").rows[0][1] == \"Ada\"\n\n\ndef test_missing_db(tmp_path):\n    with pytest.raises(sqlite3.OperationalError):\n        run_query(tmp_path / \"missing.db\", \"customers\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:62",
      "kind": "setup",
      "title": "Inspect the project directory",
      "path": null,
      "blockId": null,
      "phase": "06 · Verify the SQL contract",
      "snapshot": null,
      "command": "ls",
      "output": "Expected: pyproject.toml  src  tests (order may vary)."
    },
    {
      "id": "step:63",
      "kind": "setup",
      "title": "Read the fixture statements",
      "path": null,
      "blockId": null,
      "phase": "06 · Verify the SQL contract",
      "snapshot": null,
      "command": "cat src/store_sql/seed.sql",
      "output": "INSERT INTO customers (id, name, city) VALUES\n    (1, 'Ada', 'Austin'),\n    (2, 'Ben', NULL),\n    (3, 'Cy', 'Austin');\n\nINSERT INTO orders (id, customer_id, ordered_on) VALUES\n    (10, 1, '2025-01-15'),\n    (11, 1, '2025-02-01'),\n    (12, 2, '2025-02-10');\n\nINSERT INTO order_items (id, order_id, product, quantity, unit_price_cents) VALUES\n    (100, 10, 'Notebook', 2, 500),\n    (101, 10, 'Pen', 1, 300),\n    (102, 11, 'Bag', 1, 2500),\n    (103, 12, 'Pen', 3, 300);"
    },
    {
      "id": "step:64",
      "kind": "setup",
      "title": "Inspect the complete source tree",
      "path": null,
      "blockId": null,
      "phase": "06 · Verify the SQL contract",
      "snapshot": null,
      "command": "find src/store_sql tests -type f \\( -name '*.py' -o -name '*.sql' \\) | sort",
      "output": "src/store_sql/__init__.py\nsrc/store_sql/cli.py\nsrc/store_sql/database.py\nsrc/store_sql/queries.py\nsrc/store_sql/schema.sql\nsrc/store_sql/seed.sql\ntests/test_store.py"
    },
    {
      "id": "step:65",
      "kind": "setup",
      "title": "Generate the dependency lockfile",
      "path": null,
      "blockId": null,
      "phase": "06 · Verify the SQL contract",
      "snapshot": null,
      "command": "uv lock --python 3.12",
      "output": "Expected: uv.lock generated with the resolved development dependencies."
    },
    {
      "id": "step:66",
      "kind": "setup",
      "title": "Install the locked project",
      "path": null,
      "blockId": null,
      "phase": "06 · Verify the SQL contract",
      "snapshot": null,
      "command": "uv sync --locked --python 3.12",
      "output": "Expected: virtual environment, installed store-sql package and pinned pytest."
    },
    {
      "id": "step:67",
      "kind": "setup",
      "title": "Create the synthetic store database",
      "path": null,
      "blockId": null,
      "phase": "06 · Verify the SQL contract",
      "snapshot": null,
      "command": "uv run --locked store-query init store.db",
      "output": "Verified stdout:\nCreated synthetic store database.\nExit 0."
    },
    {
      "id": "step:68",
      "kind": "setup",
      "title": "Read the three customer rows",
      "path": null,
      "blockId": null,
      "phase": "06 · Verify the SQL contract",
      "snapshot": null,
      "command": "uv run --locked store-query query store.db customers",
      "output": "Verified stdout:\n{\"columns\": [\"id\", \"name\", \"city\"], \"rows\": [[1, \"Ada\", \"Austin\"], [2, \"Ben\", null], [3, \"Cy\", \"Austin\"]]}\nExit 0."
    },
    {
      "id": "step:69",
      "kind": "setup",
      "title": "Filter for Austin customers",
      "path": null,
      "blockId": null,
      "phase": "06 · Verify the SQL contract",
      "snapshot": null,
      "command": "uv run --locked store-query query store.db city Austin",
      "output": "Verified stdout:\n{\"columns\": [\"id\", \"name\"], \"rows\": [[1, \"Ada\"], [3, \"Cy\"]]}\nExit 0."
    },
    {
      "id": "step:70",
      "kind": "setup",
      "title": "Retrieve only the two newest orders",
      "path": null,
      "blockId": null,
      "phase": "06 · Verify the SQL contract",
      "snapshot": null,
      "command": "uv run --locked store-query query store.db recent",
      "output": "Verified stdout:\n{\"columns\": [\"id\", \"ordered_on\"], \"rows\": [[12, \"2025-02-10\"], [11, \"2025-02-01\"]]}\nExit 0."
    },
    {
      "id": "step:71",
      "kind": "setup",
      "title": "Find the missing city",
      "path": null,
      "blockId": null,
      "phase": "06 · Verify the SQL contract",
      "snapshot": null,
      "command": "uv run --locked store-query query store.db unknown-city",
      "output": "Verified stdout:\n{\"columns\": [\"id\", \"name\", \"city\"], \"rows\": [[2, \"Ben\", null]]}\nExit 0."
    },
    {
      "id": "step:72",
      "kind": "setup",
      "title": "Show orders with matching customers",
      "path": null,
      "blockId": null,
      "phase": "06 · Verify the SQL contract",
      "snapshot": null,
      "command": "uv run --locked store-query query store.db orders",
      "output": "Verified stdout:\n{\"columns\": [\"name\", \"order_id\", \"ordered_on\"], \"rows\": [[\"Ada\", 10, \"2025-01-15\"], [\"Ada\", 11, \"2025-02-01\"], [\"Ben\", 12, \"2025-02-10\"]]}\nExit 0."
    },
    {
      "id": "step:73",
      "kind": "setup",
      "title": "Preserve customers with no orders",
      "path": null,
      "blockId": null,
      "phase": "06 · Verify the SQL contract",
      "snapshot": null,
      "command": "uv run --locked store-query query store.db left-join",
      "output": "Verified stdout:\n{\"columns\": [\"name\", \"order_id\"], \"rows\": [[\"Ada\", 10], [\"Ada\", 11], [\"Ben\", 12], [\"Cy\", null]]}\nExit 0."
    },
    {
      "id": "step:74",
      "kind": "setup",
      "title": "Count orders per customer",
      "path": null,
      "blockId": null,
      "phase": "06 · Verify the SQL contract",
      "snapshot": null,
      "command": "uv run --locked store-query query store.db counts",
      "output": "Verified stdout:\n{\"columns\": [\"name\", \"order_count\"], \"rows\": [[\"Ada\", 2], [\"Ben\", 1], [\"Cy\", 0]]}\nExit 0."
    },
    {
      "id": "step:75",
      "kind": "setup",
      "title": "Calculate total revenue per customer",
      "path": null,
      "blockId": null,
      "phase": "06 · Verify the SQL contract",
      "snapshot": null,
      "command": "uv run --locked store-query query store.db revenue",
      "output": "Verified stdout:\n{\"columns\": [\"name\", \"revenue_cents\"], \"rows\": [[\"Ada\", 3800], [\"Ben\", 900], [\"Cy\", 0]]}\nExit 0."
    },
    {
      "id": "step:76",
      "kind": "setup",
      "title": "Keep groups above the revenue threshold",
      "path": null,
      "blockId": null,
      "phase": "06 · Verify the SQL contract",
      "snapshot": null,
      "command": "uv run --locked store-query query store.db high-revenue",
      "output": "Verified stdout:\n{\"columns\": [\"name\", \"revenue_cents\"], \"rows\": [[\"Ada\", 3800]]}\nExit 0."
    },
    {
      "id": "step:77",
      "kind": "setup",
      "title": "Calculate February revenue",
      "path": null,
      "blockId": null,
      "phase": "06 · Verify the SQL contract",
      "snapshot": null,
      "command": "uv run --locked store-query query store.db date-revenue 2025-02-01 2025-03-01",
      "output": "Verified stdout:\n{\"columns\": [\"name\", \"revenue_cents\"], \"rows\": [[\"Ada\", 2500], [\"Ben\", 900]]}\nExit 0."
    },
    {
      "id": "step:78",
      "kind": "setup",
      "title": "Bind SQL-looking text as a city value",
      "path": null,
      "blockId": null,
      "phase": "06 · Verify the SQL contract",
      "snapshot": null,
      "command": "uv run --locked store-query query store.db city 'Austin'\"'\"' OR 1=1 --'",
      "output": "Verified stdout:\n{\"columns\": [\"id\", \"name\"], \"rows\": []}\nExit 0."
    },
    {
      "id": "step:79",
      "kind": "setup",
      "title": "Reject a missing city parameter",
      "path": null,
      "blockId": null,
      "phase": "06 · Verify the SQL contract",
      "snapshot": null,
      "command": "uv run --locked store-query query store.db city",
      "output": "Verified stderr:\nError: Incorrect number of bindings supplied. The current statement uses 1, and there are 0 supplied.\nExit 1."
    },
    {
      "id": "step:80",
      "kind": "setup",
      "title": "Run all real SQLite tests",
      "path": null,
      "blockId": null,
      "phase": "06 · Verify the SQL contract",
      "snapshot": null,
      "command": "uv run --locked pytest -q",
      "output": "Verified: 16 passed."
    },
    {
      "id": "step:81",
      "kind": "result",
      "title": "Your finished SQLite store in action",
      "path": null,
      "blockId": null,
      "phase": "07 · Final output",
      "snapshot": null,
      "command": null,
      "output": null
    },
    {
      "id": "step:82",
      "kind": "review",
      "title": "Learning and confidence checklist",
      "path": null,
      "blockId": null,
      "phase": "07 · Learning review",
      "snapshot": null,
      "command": null,
      "output": null
    }
  ],
  "edges": [
    {
      "to": "src/store_sql/schema.sql#block1",
      "evidence": "orders.customer_id REFERENCES customers(id).",
      "from": "src/store_sql/schema.sql#block2"
    },
    {
      "to": "src/store_sql/schema.sql#block2",
      "evidence": "order_items.order_id REFERENCES orders(id).",
      "from": "src/store_sql/schema.sql#block3"
    },
    {
      "to": "src/store_sql/schema.sql#block1",
      "evidence": "INSERT targets customers.",
      "from": "src/store_sql/seed.sql#block1"
    },
    {
      "to": "src/store_sql/schema.sql#block2",
      "evidence": "INSERT targets orders.",
      "from": "src/store_sql/seed.sql#block2"
    },
    {
      "to": "src/store_sql/schema.sql#block3",
      "evidence": "INSERT targets order_items.",
      "from": "src/store_sql/seed.sql#block3"
    },
    {
      "to": "src/store_sql/schema.sql#block1",
      "evidence": "SELECT FROM customers.",
      "from": "src/store_sql/queries.py#block1"
    },
    {
      "to": "src/store_sql/schema.sql#block1",
      "evidence": "Filters the customers.city column.",
      "from": "src/store_sql/queries.py#block2"
    },
    {
      "to": "src/store_sql/schema.sql#block2",
      "evidence": "Reads and sorts orders.ordered_on.",
      "from": "src/store_sql/queries.py#block3"
    },
    {
      "to": "src/store_sql/schema.sql#block1",
      "evidence": "Reads customers.city IS NULL.",
      "from": "src/store_sql/queries.py#block4"
    },
    {
      "to": "src/store_sql/schema.sql#block2",
      "evidence": "JOIN orders by customer_id.",
      "from": "src/store_sql/queries.py#block5"
    },
    {
      "to": "src/store_sql/schema.sql#block1",
      "evidence": "FROM customers as c.",
      "from": "src/store_sql/queries.py#block5"
    },
    {
      "to": "src/store_sql/schema.sql#block2",
      "evidence": "LEFT JOIN orders on customer_id.",
      "from": "src/store_sql/queries.py#block6"
    },
    {
      "to": "src/store_sql/schema.sql#block1",
      "evidence": "Starts from all customers.",
      "from": "src/store_sql/queries.py#block6"
    },
    {
      "to": "src/store_sql/queries.py#block6",
      "evidence": "COUNT(o.id) aggregates a customer-preserving join.",
      "from": "src/store_sql/queries.py#block7"
    },
    {
      "to": "src/store_sql/schema.sql#block2",
      "evidence": "Counts order primary keys.",
      "from": "src/store_sql/queries.py#block7"
    },
    {
      "to": "src/store_sql/schema.sql#block1",
      "evidence": "Starts with the customers table.",
      "from": "src/store_sql/queries.py#block8"
    },
    {
      "to": "src/store_sql/schema.sql#block2",
      "evidence": "First join connects customers to orders.",
      "from": "src/store_sql/queries.py#block8"
    },
    {
      "to": "src/store_sql/schema.sql#block3",
      "evidence": "Second join and SUM use the item fields.",
      "from": "src/store_sql/queries.py#block8"
    },
    {
      "to": "src/store_sql/schema.sql#block3",
      "evidence": "HAVING sums quantity multiplied by unit_price_cents.",
      "from": "src/store_sql/queries.py#block9"
    },
    {
      "to": "src/store_sql/schema.sql#block2",
      "evidence": "WHERE binds orders.ordered_on.",
      "from": "src/store_sql/queries.py#block10"
    },
    {
      "to": "src/store_sql/schema.sql#block3",
      "evidence": "SUM references the order item fields.",
      "from": "src/store_sql/queries.py#block10"
    },
    {
      "to": "src/store_sql/schema.sql#block1",
      "evidence": "Loads schema.sql as a package resource.",
      "from": "src/store_sql/database.py#block4"
    },
    {
      "to": "src/store_sql/seed.sql#block1",
      "evidence": "Loads seed.sql after schema.sql.",
      "from": "src/store_sql/database.py#block4"
    },
    {
      "to": "pyproject.toml#block4",
      "evidence": "SQL scripts are included by package-data.",
      "from": "src/store_sql/database.py#block4"
    },
    {
      "to": "src/store_sql/database.py#block5",
      "evidence": "Calls open_readonly(path).",
      "from": "src/store_sql/database.py#block6"
    },
    {
      "to": "src/store_sql/queries.py#block1",
      "evidence": "Executes an entry from the QUERIES dictionary.",
      "from": "src/store_sql/database.py#block6"
    },
    {
      "to": "src/store_sql/database.py#block2",
      "evidence": "Constructs QueryResult from cursor metadata and rows.",
      "from": "src/store_sql/database.py#block7"
    },
    {
      "to": "src/store_sql/database.py#block3",
      "evidence": "Calls initialize for the init action.",
      "from": "src/store_sql/cli.py#block4"
    },
    {
      "to": "src/store_sql/database.py#block6",
      "evidence": "Calls run_query and serializes its result.",
      "from": "src/store_sql/cli.py#block4"
    },
    {
      "to": "src/store_sql/cli.py#block2",
      "evidence": "Installed store-query entry point maps to main.",
      "from": "pyproject.toml#block3"
    },
    {
      "to": "src/store_sql/queries.py#block1",
      "evidence": "Restricts names to QUERIES keys.",
      "from": "src/store_sql/cli.py#block3"
    },
    {
      "to": "src/store_sql/database.py#block3",
      "evidence": "Fixture initializes a disposable database.",
      "from": "tests/test_store.py#block2"
    },
    {
      "to": "src/store_sql/queries.py#block1",
      "evidence": "Asserts the customers result.",
      "from": "tests/test_store.py#block3"
    },
    {
      "to": "src/store_sql/queries.py#block2",
      "evidence": "Exercises city placeholder binding.",
      "from": "tests/test_store.py#block4"
    },
    {
      "to": "src/store_sql/queries.py#block3",
      "evidence": "Asserts recent ordered rows.",
      "from": "tests/test_store.py#block5"
    },
    {
      "to": "src/store_sql/queries.py#block4",
      "evidence": "Asserts unknown-city results.",
      "from": "tests/test_store.py#block5"
    },
    {
      "to": "src/store_sql/queries.py#block5",
      "evidence": "Verifies matched order rows.",
      "from": "tests/test_store.py#block6"
    },
    {
      "to": "src/store_sql/queries.py#block6",
      "evidence": "Verifies Cy remains present.",
      "from": "tests/test_store.py#block6"
    },
    {
      "to": "src/store_sql/queries.py#block7",
      "evidence": "Verifies grouped order counts.",
      "from": "tests/test_store.py#block7"
    },
    {
      "to": "src/store_sql/queries.py#block8",
      "evidence": "Verifies integer cents.",
      "from": "tests/test_store.py#block7"
    },
    {
      "to": "src/store_sql/queries.py#block9",
      "evidence": "Checks grouped threshold.",
      "from": "tests/test_store.py#block8"
    },
    {
      "to": "src/store_sql/queries.py#block10",
      "evidence": "Checks date interval boundaries.",
      "from": "tests/test_store.py#block8"
    },
    {
      "to": "src/store_sql/database.py#block5",
      "evidence": "Uses open_readonly and attempts a rejected update.",
      "from": "tests/test_store.py#block9"
    },
    {
      "to": "src/store_sql/schema.sql#block2",
      "evidence": "Asserts the foreign key constraint.",
      "from": "tests/test_store.py#block10"
    },
    {
      "to": "src/store_sql/database.py#block6",
      "evidence": "Exercises invalid query names and missing bindings.",
      "from": "tests/test_store.py#block11"
    },
    {
      "to": "src/store_sql/database.py#block3",
      "evidence": "Asserts initialization never overwrites an existing database.",
      "from": "tests/test_store.py#block12"
    },
    {
      "to": "src/store_sql/database.py#block5",
      "evidence": "Asserts a missing database cannot be created by a query.",
      "from": "tests/test_store.py#block12"
    }
  ],
  "replayVersion": 2,
  "previousReplayEvents": [],
  "legacyReplayEvents": {
    "1": []
  },
  "legacyIdMap": {}
};
