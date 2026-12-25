globalThis.MINI_PROJECT = {
  "title": "Read-Only Chinook Explorer and Gold SQL Dataset",
  "projectId": "ai-d04-m02-chinook-gold-dataset",
  "stack": "Python 3.12 · SQLite · Chinook v1.4.5 · uv · pytest",
  "files": [
    "pyproject.toml",
    "src/chinook_gold/__init__.py",
    "src/chinook_gold/database.py",
    "src/chinook_gold/cases.py",
    "src/chinook_gold/gold.py",
    "src/chinook_gold/cli.py",
    "tests/test_gold.py"
  ],
  "intro": {
    "id": 0,
    "title": "Introduction — define correct SQL answers before using an agent",
    "phase": "Before you write code",
    "path": null,
    "snapshot": null,
    "highlight": [],
    "goal": "Build a real read-only Chinook benchmark with 30 independently authored evaluation questions.",
    "mentor": [
      "Before teaching an AI agent to translate business questions into SQL, build an independent reference benchmark. Load the official Chinook v1.4.5 sample database, explore its 11 tables read-only, and author 30 evaluation questions with actual reference results or clarification targets. The dataset has catalog and synthetic billing metadata only; no music playback, external model, database server or paid API is used.",
      "Complete D04-M01 first. Reuse its actual store-sql 0.1.0 package through the local repository path, including open_readonly and QueryResult. Work from the Mini-Projects checkout with Python 3.12, uv and Bash/Git Bash. The upstream Chinook SQL script and license are supplied, unchanged, as resources; uv.lock and the committed gold JSONL are generated artifacts. The replay is static; run the installed command locally for actual SQLite execution."
    ],
    "check": "Why do we establish the correct reference results before testing model-generated SQL?",
    "links": [],
    "command": null,
    "output": null,
    "overview": {
      "headline": "Read-Only Chinook Explorer and Gold SQL Dataset",
      "description": "Before teaching an AI agent to translate business questions into SQL, build an independent reference benchmark. Load the official Chinook v1.4.5 sample database, explore its 11 tables read-only, and author 30 evaluation questions with actual reference results or clarification targets. The dataset has catalog and synthetic billing metadata only; no music playback, external model, database server or paid API is used.",
      "flow": [
        {
          "label": "Pinned Chinook data",
          "detail": "11 relational tables · official v1.4.5"
        },
        {
          "label": "30 human-written cases",
          "detail": "10 single · 12 join · 5 time · 3 ambiguous"
        },
        {
          "label": "Read-only SQLite",
          "detail": "Execute trusted SQL with bound data date"
        },
        {
          "label": "Gold JSONL",
          "detail": "27 primary row sets + 3 clarification targets"
        }
      ],
      "examples": [
        {
          "request": "chinook-gold case chinook.db S01",
          "status": "Exit 0",
          "body": "track_count = 3503"
        },
        {
          "request": "chinook-gold case chinook.db A01",
          "status": "Clarification",
          "body": "Highest total line revenue or most invoices?"
        },
        {
          "request": "chinook-gold build-gold chinook.db evals/local_gold.jsonl",
          "status": "Exit 0",
          "body": "30 records · 27 answerable · 3 ambiguous"
        }
      ],
      "prerequisites": "Complete D04-M01 first. Reuse its actual store-sql 0.1.0 package through the local repository path, including open_readonly and QueryResult. Work from the Mini-Projects checkout with Python 3.12, uv and Bash/Git Bash. The upstream Chinook SQL script and license are supplied, unchanged, as resources; uv.lock and the committed gold JSONL are generated artifacts. The replay is static; run the installed command locally for actual SQLite execution.",
      "roadmap": [
        "Install a separate package linked to the previous project's public SQL interface.",
        "Verify and load the pinned Chinook release into a new local database.",
        "Inspect tables and columns read-only; derive the latest invoice date.",
        "Author ten single-table, twelve join/aggregate, five time and three clarification cases.",
        "Execute and export reference rows, compare the committed gold dataset and test the read-only boundary."
      ],
      "concepts": [
        {
          "name": "Gold SQL",
          "description": "A human-authored query that defines a reference answer before model evaluation."
        },
        {
          "name": "Gold rows",
          "description": "Actual SQLite result rows and column names saved for comparison."
        },
        {
          "name": "Read-only connection",
          "description": "A database-level open mode that rejects ordinary writes."
        },
        {
          "name": "Dataset-relative time",
          "description": "Use the latest invoice date in the data instead of today's clock."
        },
        {
          "name": "Ambiguous question",
          "description": "A question that needs clarification before a unique SQL meaning exists."
        },
        {
          "name": "JSON Lines",
          "description": "One complete JSON object per line, with stable case IDs and result fields."
        }
      ],
      "metadata": [
        [
          "Difficulty",
          "Beginner · AI 04",
          "After explicit SQLite query fundamentals."
        ],
        [
          "Programming language",
          "Python 3.12",
          "Typed local query and benchmark functions."
        ],
        [
          "Database",
          "SQLite · Chinook v1.4.5",
          "Official local relational dataset."
        ],
        [
          "Build tool",
          "uv 0.13.15 + setuptools 80.9.0",
          "Install both the explorer and prior SQL package."
        ],
        [
          "Reusable component",
          "store-sql 0.1.0",
          "Use the verified read-only connection and result type."
        ],
        [
          "Interface",
          "Installed local CLI + JSONL",
          "Inspect database and export evaluation records."
        ],
        [
          "Testing",
          "pytest 8.3.5",
          "Test actual reference rows and integrity."
        ],
        [
          "Infrastructure",
          "Local SQLite file",
          "No paid API or external process needed at runtime."
        ]
      ]
    }
  },
  "steps": [
    {
      "id": 1,
      "title": "Locate the repository workspace",
      "phase": "Package and dataset foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Locate the repository workspace",
      "mentor": [
        "Start from the repository root because this project reuses the completed SQLite package directly. The local path dependency will point to that earlier project."
      ],
      "check": "Why start at the repository root?",
      "links": [],
      "command": "pwd",
      "output": "Expected: Mini-Projects repository root.",
      "focus": null,
      "eventId": "step:1"
    },
    {
      "id": 2,
      "title": "Create an independent project directory",
      "phase": "Package and dataset foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create an independent project directory",
      "mentor": [
        "Create a separate application directory for the Chinook explorer, while leaving the SQL fundamentals project intact. Its separately installed package will provide the read only connection."
      ],
      "check": "Does this command overwrite the previous project?",
      "links": [],
      "command": "mkdir -p ai-d04-m02-chinook-gold-dataset/project",
      "output": "Expected: project directory created.",
      "focus": null,
      "eventId": "step:2"
    },
    {
      "id": 3,
      "title": "Enter the Chinook application directory",
      "phase": "Package and dataset foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Enter the Chinook application directory",
      "mentor": [
        "Enter the new application folder before declaring package metadata. All commands use this directory unless noted, so the relative dependency and database paths remain predictable."
      ],
      "check": "Where will the local chinook.db file be created?",
      "links": [],
      "command": "cd ai-d04-m02-chinook-gold-dataset/project",
      "output": "Expected: inside this project's application directory.",
      "focus": null,
      "eventId": "step:3"
    },
    {
      "id": 4,
      "title": "Confirm Python",
      "phase": "Package and dataset foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Confirm Python",
      "mentor": [
        "The previous project used Python's built in SQLite support. Confirm the same interpreter version before reusing its package and building a new offline evaluation tool."
      ],
      "check": "Does this project require a separate database server?",
      "links": [],
      "command": "python --version",
      "output": "Expected: Python 3.12.x",
      "focus": null,
      "eventId": "step:4"
    },
    {
      "id": 5,
      "title": "Confirm uv",
      "phase": "Package and dataset foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Confirm uv",
      "mentor": [
        "Confirm the package manager that resolves the earlier local package and our pinned test dependency. A generated lockfile will make the development environment reproducible."
      ],
      "check": "What does uv lock record?",
      "links": [],
      "command": "uv --version",
      "output": "Expected: uv 0.13.15",
      "focus": null,
      "eventId": "step:5"
    },
    {
      "id": 6,
      "title": "Create source and resource folders",
      "phase": "Package and dataset foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create source and resource folders",
      "mentor": [
        "Create the importable package directory and its vendor folder. The licensed upstream SQL script will be a supplied resource rather than a manually retyped database dump."
      ],
      "check": "Why is the SQL dump a resource?",
      "links": [],
      "command": "mkdir -p src/chinook_gold/vendor",
      "output": "Expected: src/chinook_gold/vendor created.",
      "focus": null,
      "eventId": "step:6"
    },
    {
      "id": 7,
      "title": "Create the test folder",
      "phase": "Package and dataset foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the test folder",
      "mentor": [
        "Separate tests from the application as in the preceding lesson. They will construct temporary Chinook databases and compare actual results against the saved reference dataset."
      ],
      "check": "Why use temporary databases for tests?",
      "links": [],
      "command": "mkdir -p tests",
      "output": "Expected: tests created.",
      "focus": null,
      "eventId": "step:7"
    },
    {
      "id": 8,
      "title": "Create the benchmark output folder",
      "phase": "Package and dataset foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the benchmark output folder",
      "mentor": [
        "The gold dataset will be generated by executing the questions we author. Create an output folder for the committed JSON Lines benchmark and future evaluation tools."
      ],
      "check": "What is a gold result?",
      "links": [],
      "command": "mkdir -p evals",
      "output": "Expected: evals created.",
      "focus": null,
      "eventId": "step:8"
    },
    {
      "id": 9,
      "title": "Create package metadata",
      "phase": "Package and dataset foundations",
      "path": "pyproject.toml",
      "snapshot": "",
      "highlight": [],
      "goal": "Create package metadata",
      "mentor": [
        "Begin with an empty package configuration file. Declare this explorer's own identity, include the upstream resource, and reuse the previous package by its real interface."
      ],
      "check": "Why declare a separate package?",
      "links": [],
      "command": "touch pyproject.toml",
      "output": "Expected: empty pyproject.toml created.",
      "focus": null,
      "eventId": "file:pyproject.toml"
    },
    {
      "id": 10,
      "title": "Pin the build configuration",
      "phase": "Package and dataset foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n",
      "highlight": [
        [
          1,
          3
        ]
      ],
      "goal": "Pin the build configuration",
      "mentor": [
        "Reuse the established setuptools build backend instead of introducing another packaging system. This configuration keeps the source installable as an independent Python command line application."
      ],
      "check": "Why use the same backend as D04-M01?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:10"
    },
    {
      "id": 11,
      "title": "Declare project identity and its dependency",
      "phase": "Package and dataset foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"chinook-gold\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"store-sql==0.1.0\"]\n",
      "highlight": [
        [
          5,
          9
        ]
      ],
      "goal": "Declare project identity and its dependency",
      "mentor": [
        "Give the application its own version and require the completed store SQL package. The earlier package supplies the real typed query result and read only connection."
      ],
      "check": "Which dependency is reused directly?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:11"
    },
    {
      "id": 12,
      "title": "Resolve the completed local package",
      "phase": "Package and dataset foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"chinook-gold\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"store-sql==0.1.0\"]\n\n[tool.uv.sources]\nstore-sql = { path = \"../../ai-d04-m01-sql-query-fundamentals/project\" }\n",
      "highlight": [
        [
          11,
          12
        ]
      ],
      "goal": "Resolve the completed local package",
      "mentor": [
        "The dependency is present in this repository rather than a public package registry. Point uv to the actual preceding project so installation tests the reused implementation."
      ],
      "check": "What does the path point to?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:12"
    },
    {
      "id": 13,
      "title": "Register the command and resource files",
      "phase": "Package and dataset foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"chinook-gold\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"store-sql==0.1.0\"]\n\n[tool.uv.sources]\nstore-sql = { path = \"../../ai-d04-m01-sql-query-fundamentals/project\" }\n\n[project.scripts]\nchinook-gold = \"chinook_gold.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.setuptools.package-data]\nchinook_gold = [\"vendor/*.sql\", \"vendor/*.md\"]\n",
      "highlight": [
        [
          14,
          21
        ]
      ],
      "goal": "Register the command and resource files",
      "mentor": [
        "Expose the Chinook explorer as an installed command. Include the original SQL script and license as package resources so initialization also works from another directory."
      ],
      "check": "Why include the vendor license?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:13"
    },
    {
      "id": 14,
      "title": "Pin pytest for reproducible tests",
      "phase": "Package and dataset foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"chinook-gold\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"store-sql==0.1.0\"]\n\n[tool.uv.sources]\nstore-sql = { path = \"../../ai-d04-m01-sql-query-fundamentals/project\" }\n\n[project.scripts]\nchinook-gold = \"chinook_gold.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.setuptools.package-data]\nchinook_gold = [\"vendor/*.sql\", \"vendor/*.md\"]\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]\n",
      "highlight": [
        [
          23,
          24
        ]
      ],
      "goal": "Pin pytest for reproducible tests",
      "mentor": [
        "Keep the existing test framework in a development dependency group. The runtime uses only the Python standard library and the preceding project's installed package interface."
      ],
      "check": "Is pytest needed to execute gold queries?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:14"
    },
    {
      "id": 15,
      "title": "Create the Python package marker",
      "phase": "Package and dataset foundations",
      "path": "src/chinook_gold/__init__.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the Python package marker",
      "mentor": [
        "Create the initializer before adding version metadata. Future lessons can import the package and distinguish this reference benchmark from a later model generated SQL system."
      ],
      "check": "What does an initializer enable?",
      "links": [],
      "command": "touch src/chinook_gold/__init__.py",
      "output": "Expected: empty src/chinook_gold/__init__.py created.",
      "focus": null,
      "eventId": "file:src/chinook_gold/__init__.py"
    },
    {
      "id": 16,
      "title": "Identify the explorer version",
      "phase": "Package and dataset foundations",
      "path": "src/chinook_gold/__init__.py",
      "snapshot": "__version__ = \"0.1.0\"\n",
      "highlight": [
        [
          1,
          1
        ]
      ],
      "goal": "Identify the explorer version",
      "mentor": [
        "Declare the first version of the new module. The fixture release and benchmark data version will be tracked separately from this application's own package version."
      ],
      "check": "Is the application version the Chinook data version?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:16"
    },
    {
      "id": 17,
      "title": "Inspect the supplied Chinook resources",
      "phase": "Package and dataset foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the supplied Chinook resources",
      "mentor": [
        "The repository supplies the original Chinook release script and its MIT license. Inspect these resources rather than retyping hundreds of kilobytes of upstream database statements."
      ],
      "check": "Where did the fixture come from?",
      "links": [],
      "command": "ls src/chinook_gold/vendor",
      "output": "Chinook_Sqlite.sql\nLICENSE.md",
      "focus": null,
      "eventId": "step:17"
    },
    {
      "id": 18,
      "title": "Verify the imported SQL resource",
      "phase": "Package and dataset foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Verify the imported SQL resource",
      "mentor": [
        "Pin the exact upstream resource before executing it. A SHA256 digest is a fingerprint of these bytes, which lets the initializer reject a changed script."
      ],
      "check": "Why check the source digest before loading data?",
      "links": [],
      "command": "sha256sum src/chinook_gold/vendor/Chinook_Sqlite.sql",
      "output": "fdcb271b3e9c840216b09168752bddca973ed3917b40e49b603b15831114aea1  src/chinook_gold/vendor/Chinook_Sqlite.sql",
      "focus": null,
      "eventId": "step:18"
    },
    {
      "id": 19,
      "title": "Create the database explorer module",
      "phase": "Explore the read-only database",
      "path": "src/chinook_gold/database.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the database explorer module",
      "mentor": [
        "The vendor script is available but must only execute during controlled initialization. Reuse the verified read only connection helper for later exploration and reference query execution."
      ],
      "check": "Which operation may write the database?",
      "links": [],
      "command": "touch src/chinook_gold/database.py",
      "output": "Expected: empty src/chinook_gold/database.py created.",
      "focus": null,
      "eventId": "file:src/chinook_gold/database.py"
    },
    {
      "id": 20,
      "title": "Import the prior SQL contract and local resources",
      "phase": "Explore the read-only database",
      "path": "src/chinook_gold/database.py",
      "snapshot": "import hashlib\nimport sqlite3\nfrom contextlib import closing\nfrom importlib.resources import files\nfrom pathlib import Path\n\nfrom store_sql.database import QueryResult, open_readonly\n",
      "highlight": [
        [
          1,
          7
        ]
      ],
      "goal": "Import the prior SQL contract and local resources",
      "mentor": [
        "Import the actual read only helper and result record from D04-M01 instead of creating another version. The additional standard library tools handle the pinned resource."
      ],
      "check": "Which functions or types come from the previous project?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:20"
    },
    {
      "id": 21,
      "title": "Record the fixture version and checksum",
      "phase": "Explore the read-only database",
      "path": "src/chinook_gold/database.py",
      "snapshot": "import hashlib\nimport sqlite3\nfrom contextlib import closing\nfrom importlib.resources import files\nfrom pathlib import Path\n\nfrom store_sql.database import QueryResult, open_readonly\n\n\nDATASET_VERSION = \"Chinook v1.4.5\"\nSOURCE_SHA256 = \"fdcb271b3e9c840216b09168752bddca973ed3917b40e49b603b15831114aea1\"\n",
      "highlight": [
        [
          10,
          11
        ]
      ],
      "goal": "Record the fixture version and checksum",
      "mentor": [
        "Assign the official release label and exact SHA256 hash so every gold result can identify its input. Do not rely on the latest release changing over time."
      ],
      "check": "What identifies the dataset reproducibly?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:21"
    },
    {
      "id": 22,
      "title": "Verify the bundled script before initialization",
      "phase": "Explore the read-only database",
      "path": "src/chinook_gold/database.py",
      "snapshot": "import hashlib\nimport sqlite3\nfrom contextlib import closing\nfrom importlib.resources import files\nfrom pathlib import Path\n\nfrom store_sql.database import QueryResult, open_readonly\n\n\nDATASET_VERSION = \"Chinook v1.4.5\"\nSOURCE_SHA256 = \"fdcb271b3e9c840216b09168752bddca973ed3917b40e49b603b15831114aea1\"\n\n\ndef initialize(path: Path) -> None:\n    raw = files(\"chinook_gold\").joinpath(\"vendor/Chinook_Sqlite.sql\").read_bytes()\n    if hashlib.sha256(raw).hexdigest() != SOURCE_SHA256:\n        raise ValueError(\"Unexpected Chinook source checksum.\")\n    with path.open(\"xb\"):\n        pass\n",
      "highlight": [
        [
          14,
          19
        ]
      ],
      "goal": "Verify the bundled script before initialization",
      "mentor": [
        "Load the SQL file from the installed package and compare its digest with the pinned value. Refuse to initialize from unexpected data instead of silently changing the benchmark."
      ],
      "check": "What happens if the bundled SQL bytes change?",
      "links": [
        21
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:22"
    },
    {
      "id": 23,
      "title": "Execute trusted setup only in a new database",
      "phase": "Explore the read-only database",
      "path": "src/chinook_gold/database.py",
      "snapshot": "import hashlib\nimport sqlite3\nfrom contextlib import closing\nfrom importlib.resources import files\nfrom pathlib import Path\n\nfrom store_sql.database import QueryResult, open_readonly\n\n\nDATASET_VERSION = \"Chinook v1.4.5\"\nSOURCE_SHA256 = \"fdcb271b3e9c840216b09168752bddca973ed3917b40e49b603b15831114aea1\"\n\n\ndef initialize(path: Path) -> None:\n    raw = files(\"chinook_gold\").joinpath(\"vendor/Chinook_Sqlite.sql\").read_bytes()\n    if hashlib.sha256(raw).hexdigest() != SOURCE_SHA256:\n        raise ValueError(\"Unexpected Chinook source checksum.\")\n    with path.open(\"xb\"):\n        pass\n    try:\n        with closing(sqlite3.connect(path)) as conn:\n            conn.executescript(raw.decode(\"utf-8-sig\"))\n            if conn.execute(\"PRAGMA foreign_key_check\").fetchone():\n                raise ValueError(\"Chinook foreign key check failed.\")\n    except (OSError, sqlite3.Error, ValueError):\n        path.unlink(missing_ok=True)\n        raise\n",
      "highlight": [
        [
          20,
          27
        ]
      ],
      "goal": "Execute trusted setup only in a new database",
      "mentor": [
        "The upstream script includes table creation and seed inserts. It also has drop statements, so execute it only on the new file that exclusively belongs to this setup."
      ],
      "check": "Why use exclusive creation before executescript?",
      "links": [
        22
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:23"
    },
    {
      "id": 24,
      "title": "Inspect tables through the read-only connection",
      "phase": "Explore the read-only database",
      "path": "src/chinook_gold/database.py",
      "snapshot": "import hashlib\nimport sqlite3\nfrom contextlib import closing\nfrom importlib.resources import files\nfrom pathlib import Path\n\nfrom store_sql.database import QueryResult, open_readonly\n\n\nDATASET_VERSION = \"Chinook v1.4.5\"\nSOURCE_SHA256 = \"fdcb271b3e9c840216b09168752bddca973ed3917b40e49b603b15831114aea1\"\n\n\ndef initialize(path: Path) -> None:\n    raw = files(\"chinook_gold\").joinpath(\"vendor/Chinook_Sqlite.sql\").read_bytes()\n    if hashlib.sha256(raw).hexdigest() != SOURCE_SHA256:\n        raise ValueError(\"Unexpected Chinook source checksum.\")\n    with path.open(\"xb\"):\n        pass\n    try:\n        with closing(sqlite3.connect(path)) as conn:\n            conn.executescript(raw.decode(\"utf-8-sig\"))\n            if conn.execute(\"PRAGMA foreign_key_check\").fetchone():\n                raise ValueError(\"Chinook foreign key check failed.\")\n    except (OSError, sqlite3.Error, ValueError):\n        path.unlink(missing_ok=True)\n        raise\n\n\ndef list_tables(path: Path) -> list[str]:\n    with closing(open_readonly(path)) as conn:\n        sql = \"SELECT name FROM sqlite_master WHERE type = 'table' ORDER BY name\"\n        return [row[0] for row in conn.execute(sql)]\n",
      "highlight": [
        [
          30,
          33
        ]
      ],
      "goal": "Inspect tables through the read-only connection",
      "mentor": [
        "After initialization, explore the database through the preceding project's real connection helper. SQLite exposes table names in sqlite_master, a catalog of its own schema objects."
      ],
      "check": "What is sqlite_master used for?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:24"
    },
    {
      "id": 25,
      "title": "Inspect column metadata with a bound table name",
      "phase": "Explore the read-only database",
      "path": "src/chinook_gold/database.py",
      "snapshot": "import hashlib\nimport sqlite3\nfrom contextlib import closing\nfrom importlib.resources import files\nfrom pathlib import Path\n\nfrom store_sql.database import QueryResult, open_readonly\n\n\nDATASET_VERSION = \"Chinook v1.4.5\"\nSOURCE_SHA256 = \"fdcb271b3e9c840216b09168752bddca973ed3917b40e49b603b15831114aea1\"\n\n\ndef initialize(path: Path) -> None:\n    raw = files(\"chinook_gold\").joinpath(\"vendor/Chinook_Sqlite.sql\").read_bytes()\n    if hashlib.sha256(raw).hexdigest() != SOURCE_SHA256:\n        raise ValueError(\"Unexpected Chinook source checksum.\")\n    with path.open(\"xb\"):\n        pass\n    try:\n        with closing(sqlite3.connect(path)) as conn:\n            conn.executescript(raw.decode(\"utf-8-sig\"))\n            if conn.execute(\"PRAGMA foreign_key_check\").fetchone():\n                raise ValueError(\"Chinook foreign key check failed.\")\n    except (OSError, sqlite3.Error, ValueError):\n        path.unlink(missing_ok=True)\n        raise\n\n\ndef list_tables(path: Path) -> list[str]:\n    with closing(open_readonly(path)) as conn:\n        sql = \"SELECT name FROM sqlite_master WHERE type = 'table' ORDER BY name\"\n        return [row[0] for row in conn.execute(sql)]\n\n\ndef describe_table(path: Path, table: str) -> QueryResult:\n    if table not in list_tables(path):\n        raise ValueError(\"Unknown table.\")\n    with closing(open_readonly(path)) as conn:\n        sql = \"SELECT name, type, pk FROM pragma_table_info(?) ORDER BY cid\"\n        return fetch_result(conn, sql, (table,))\n",
      "highlight": [
        [
          36,
          41
        ]
      ],
      "goal": "Inspect column metadata with a bound table name",
      "mentor": [
        "When a learner chooses a table, check that it exists before asking SQLite for its columns. Bind the verified table name through the table valued metadata function."
      ],
      "check": "Why bind the table name here?",
      "links": [
        24
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:25"
    },
    {
      "id": 26,
      "title": "Read the most recent date from the dataset",
      "phase": "Explore the read-only database",
      "path": "src/chinook_gold/database.py",
      "snapshot": "import hashlib\nimport sqlite3\nfrom contextlib import closing\nfrom importlib.resources import files\nfrom pathlib import Path\n\nfrom store_sql.database import QueryResult, open_readonly\n\n\nDATASET_VERSION = \"Chinook v1.4.5\"\nSOURCE_SHA256 = \"fdcb271b3e9c840216b09168752bddca973ed3917b40e49b603b15831114aea1\"\n\n\ndef initialize(path: Path) -> None:\n    raw = files(\"chinook_gold\").joinpath(\"vendor/Chinook_Sqlite.sql\").read_bytes()\n    if hashlib.sha256(raw).hexdigest() != SOURCE_SHA256:\n        raise ValueError(\"Unexpected Chinook source checksum.\")\n    with path.open(\"xb\"):\n        pass\n    try:\n        with closing(sqlite3.connect(path)) as conn:\n            conn.executescript(raw.decode(\"utf-8-sig\"))\n            if conn.execute(\"PRAGMA foreign_key_check\").fetchone():\n                raise ValueError(\"Chinook foreign key check failed.\")\n    except (OSError, sqlite3.Error, ValueError):\n        path.unlink(missing_ok=True)\n        raise\n\n\ndef list_tables(path: Path) -> list[str]:\n    with closing(open_readonly(path)) as conn:\n        sql = \"SELECT name FROM sqlite_master WHERE type = 'table' ORDER BY name\"\n        return [row[0] for row in conn.execute(sql)]\n\n\ndef describe_table(path: Path, table: str) -> QueryResult:\n    if table not in list_tables(path):\n        raise ValueError(\"Unknown table.\")\n    with closing(open_readonly(path)) as conn:\n        sql = \"SELECT name, type, pk FROM pragma_table_info(?) ORDER BY cid\"\n        return fetch_result(conn, sql, (table,))\n\n\ndef latest_date(conn: sqlite3.Connection) -> str:\n    value = conn.execute(\"SELECT MAX(date(InvoiceDate)) FROM Invoice\").fetchone()[0]\n    if value is None:\n        raise ValueError(\"Invoice dates are missing.\")\n    return value\n",
      "highlight": [
        [
          44,
          48
        ]
      ],
      "goal": "Read the most recent date from the dataset",
      "mentor": [
        "Time comparisons must use the latest invoice date rather than today's computer clock. Read the maximum normalized date once from the actual invoices and reject empty data."
      ],
      "check": "Why use the latest date from Invoice?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:26"
    },
    {
      "id": 27,
      "title": "Return actual columns and rows",
      "phase": "Explore the read-only database",
      "path": "src/chinook_gold/database.py",
      "snapshot": "import hashlib\nimport sqlite3\nfrom contextlib import closing\nfrom importlib.resources import files\nfrom pathlib import Path\n\nfrom store_sql.database import QueryResult, open_readonly\n\n\nDATASET_VERSION = \"Chinook v1.4.5\"\nSOURCE_SHA256 = \"fdcb271b3e9c840216b09168752bddca973ed3917b40e49b603b15831114aea1\"\n\n\ndef initialize(path: Path) -> None:\n    raw = files(\"chinook_gold\").joinpath(\"vendor/Chinook_Sqlite.sql\").read_bytes()\n    if hashlib.sha256(raw).hexdigest() != SOURCE_SHA256:\n        raise ValueError(\"Unexpected Chinook source checksum.\")\n    with path.open(\"xb\"):\n        pass\n    try:\n        with closing(sqlite3.connect(path)) as conn:\n            conn.executescript(raw.decode(\"utf-8-sig\"))\n            if conn.execute(\"PRAGMA foreign_key_check\").fetchone():\n                raise ValueError(\"Chinook foreign key check failed.\")\n    except (OSError, sqlite3.Error, ValueError):\n        path.unlink(missing_ok=True)\n        raise\n\n\ndef list_tables(path: Path) -> list[str]:\n    with closing(open_readonly(path)) as conn:\n        sql = \"SELECT name FROM sqlite_master WHERE type = 'table' ORDER BY name\"\n        return [row[0] for row in conn.execute(sql)]\n\n\ndef describe_table(path: Path, table: str) -> QueryResult:\n    if table not in list_tables(path):\n        raise ValueError(\"Unknown table.\")\n    with closing(open_readonly(path)) as conn:\n        sql = \"SELECT name, type, pk FROM pragma_table_info(?) ORDER BY cid\"\n        return fetch_result(conn, sql, (table,))\n\n\ndef latest_date(conn: sqlite3.Connection) -> str:\n    value = conn.execute(\"SELECT MAX(date(InvoiceDate)) FROM Invoice\").fetchone()[0]\n    if value is None:\n        raise ValueError(\"Invoice dates are missing.\")\n    return value\n\n\ndef fetch_result(conn: sqlite3.Connection, sql: str, params=()) -> QueryResult:\n    cursor = conn.execute(sql, params)\n    columns = tuple(item[0] for item in cursor.description)\n    return QueryResult(columns, cursor.fetchall())\n",
      "highlight": [
        [
          51,
          54
        ]
      ],
      "goal": "Return actual columns and rows",
      "mentor": [
        "The previous project established a typed result containing column names and row tuples. Wrap execution in a small helper for trusted reference SQL and bound values."
      ],
      "check": "Does this helper validate arbitrary generated SQL?",
      "links": [
        20
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:27"
    },
    {
      "id": 28,
      "title": "Create the reference question module",
      "phase": "Define single-table cases",
      "path": "src/chinook_gold/cases.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the reference question module",
      "mentor": [
        "The database is ready to inspect. Build a fixed catalogue of question and SQL pairs before involving a model, starting with simple single table evaluation cases."
      ],
      "check": "Why write reference SQL before model evaluation?",
      "links": [],
      "command": "touch src/chinook_gold/cases.py",
      "output": "Expected: empty src/chinook_gold/cases.py created.",
      "focus": null,
      "eventId": "file:src/chinook_gold/cases.py"
    },
    {
      "id": 29,
      "title": "Import a typed record constructor",
      "phase": "Define single-table cases",
      "path": "src/chinook_gold/cases.py",
      "snapshot": "from dataclasses import dataclass\n",
      "highlight": [
        [
          1,
          1
        ]
      ],
      "goal": "Import a typed record constructor",
      "mentor": [
        "Use the dataclass pattern from the typed records lesson to keep each benchmark question, category, reference statement and clarification together in one explicitly defined record."
      ],
      "check": "What is a dataclass useful for here?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:29"
    },
    {
      "id": 30,
      "title": "Define the core benchmark case fields",
      "phase": "Define single-table cases",
      "path": "src/chinook_gold/cases.py",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n",
      "highlight": [
        [
          4,
          10
        ]
      ],
      "goal": "Define the core benchmark case fields",
      "mentor": [
        "Create a record with a stable identifier, category, natural language question and optional gold SQL. An ambiguous question has no primary gold query until its meaning is resolved."
      ],
      "check": "Why can gold_sql be None?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:30"
    },
    {
      "id": 31,
      "title": "Describe clarification and resolved SQL",
      "phase": "Define single-table cases",
      "path": "src/chinook_gold/cases.py",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n",
      "highlight": [
        [
          11,
          13
        ]
      ],
      "goal": "Describe clarification and resolved SQL",
      "mentor": [
        "Extend the same record with three optional fields used only for ambiguity cases. Keep the proposed follow up question separate from the eventual explicitly resolved query."
      ],
      "check": "Why store clarified SQL separately?",
      "links": [
        30
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:31"
    },
    {
      "id": 32,
      "title": "Start the ordered evaluation catalog",
      "phase": "Define single-table cases",
      "path": "src/chinook_gold/cases.py",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n\nCASES: tuple[Case, ...] = (\n",
      "highlight": [
        [
          16,
          16
        ]
      ],
      "goal": "Start the ordered evaluation catalog",
      "mentor": [
        "Group cases by learning complexity so learners can inspect simple queries first, then joins, time comparisons and ambiguous questions. Stable identifiers will survive future dataset versions."
      ],
      "check": "How many categories will the catalog contain?",
      "links": [
        30
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:32"
    },
    {
      "id": 33,
      "title": "Count tracks in the catalog",
      "phase": "Define single-table cases",
      "path": "src/chinook_gold/cases.py",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n\nCASES: tuple[Case, ...] = (\n    Case(\"S01\", \"single_table\",\n        \"How many tracks are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\"\"\"),\n",
      "highlight": [
        [
          17,
          19
        ]
      ],
      "goal": "Count tracks in the catalog",
      "mentor": [
        "Begin with a single table count rather than returning every track. Keep the human question beside its reference statement so we can execute it and check the resulting rows."
      ],
      "check": "What does COUNT(*) count in Track?",
      "links": [
        30
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:33"
    },
    {
      "id": 34,
      "title": "Count customers in the dataset",
      "phase": "Define single-table cases",
      "path": "src/chinook_gold/cases.py",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n\nCASES: tuple[Case, ...] = (\n    Case(\"S01\", \"single_table\",\n        \"How many tracks are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\"\"\"),\n    Case(\"S02\", \"single_table\",\n        \"How many customer records are there?\",\n        \"\"\"SELECT COUNT(*) AS customer_count FROM Customer\"\"\"),\n",
      "highlight": [
        [
          20,
          22
        ]
      ],
      "goal": "Count customers in the dataset",
      "mentor": [
        "Next measure the number of customer rows without exposing names or contact information. Keep the human question beside its reference statement so we can execute it and check the resulting rows."
      ],
      "check": "Why count rows instead of reading customer email addresses?",
      "links": [
        30
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:34"
    },
    {
      "id": 35,
      "title": "List five genres in identifier order",
      "phase": "Define single-table cases",
      "path": "src/chinook_gold/cases.py",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n\nCASES: tuple[Case, ...] = (\n    Case(\"S01\", \"single_table\",\n        \"How many tracks are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\"\"\"),\n    Case(\"S02\", \"single_table\",\n        \"How many customer records are there?\",\n        \"\"\"SELECT COUNT(*) AS customer_count FROM Customer\"\"\"),\n    Case(\"S03\", \"single_table\",\n        \"List the first five genres by genre ID.\",\n        \"\"\"SELECT GenreId, Name FROM Genre\n           ORDER BY GenreId LIMIT 5\"\"\", True),\n",
      "highlight": [
        [
          23,
          26
        ]
      ],
      "goal": "List five genres in identifier order",
      "mentor": [
        "A limited metadata query lets us see a small predictable sample of genres. Keep the human question beside its reference statement so we can execute it and check the resulting rows."
      ],
      "check": "What makes the five returned genres deterministic?",
      "links": [
        30
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:35"
    },
    {
      "id": 36,
      "title": "Inspect the five latest invoices",
      "phase": "Define single-table cases",
      "path": "src/chinook_gold/cases.py",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n\nCASES: tuple[Case, ...] = (\n    Case(\"S01\", \"single_table\",\n        \"How many tracks are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\"\"\"),\n    Case(\"S02\", \"single_table\",\n        \"How many customer records are there?\",\n        \"\"\"SELECT COUNT(*) AS customer_count FROM Customer\"\"\"),\n    Case(\"S03\", \"single_table\",\n        \"List the first five genres by genre ID.\",\n        \"\"\"SELECT GenreId, Name FROM Genre\n           ORDER BY GenreId LIMIT 5\"\"\", True),\n    Case(\"S04\", \"single_table\",\n        \"List the five latest invoice IDs and dates, newest first; break ties by ID.\",\n        \"\"\"SELECT InvoiceId, date(InvoiceDate) AS invoice_date FROM Invoice\n           ORDER BY InvoiceDate DESC, InvoiceId LIMIT 5\"\"\", True),\n",
      "highlight": [
        [
          27,
          30
        ]
      ],
      "goal": "Inspect the five latest invoices",
      "mentor": [
        "Use a date sort with a unique identifier tie breaker for repeatable invoice rankings. Keep the human question beside its reference statement so we can execute it and check the resulting rows."
      ],
      "check": "Why include InvoiceId after InvoiceDate?",
      "links": [
        30
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:36"
    },
    {
      "id": 37,
      "title": "Count long tracks",
      "phase": "Define single-table cases",
      "path": "src/chinook_gold/cases.py",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n\nCASES: tuple[Case, ...] = (\n    Case(\"S01\", \"single_table\",\n        \"How many tracks are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\"\"\"),\n    Case(\"S02\", \"single_table\",\n        \"How many customer records are there?\",\n        \"\"\"SELECT COUNT(*) AS customer_count FROM Customer\"\"\"),\n    Case(\"S03\", \"single_table\",\n        \"List the first five genres by genre ID.\",\n        \"\"\"SELECT GenreId, Name FROM Genre\n           ORDER BY GenreId LIMIT 5\"\"\", True),\n    Case(\"S04\", \"single_table\",\n        \"List the five latest invoice IDs and dates, newest first; break ties by ID.\",\n        \"\"\"SELECT InvoiceId, date(InvoiceDate) AS invoice_date FROM Invoice\n           ORDER BY InvoiceDate DESC, InvoiceId LIMIT 5\"\"\", True),\n    Case(\"S05\", \"single_table\",\n        \"How many tracks last more than ten minutes?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\n           WHERE Milliseconds > 600000\"\"\"),\n",
      "highlight": [
        [
          31,
          34
        ]
      ],
      "goal": "Count long tracks",
      "mentor": [
        "Convert ten minutes to six hundred thousand milliseconds before filtering track duration values. Keep the human question beside its reference statement so we can execute it and check the resulting rows."
      ],
      "check": "Why compare against 600000?",
      "links": [
        30
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:37"
    },
    {
      "id": 38,
      "title": "Count distinct customer countries",
      "phase": "Define single-table cases",
      "path": "src/chinook_gold/cases.py",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n\nCASES: tuple[Case, ...] = (\n    Case(\"S01\", \"single_table\",\n        \"How many tracks are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\"\"\"),\n    Case(\"S02\", \"single_table\",\n        \"How many customer records are there?\",\n        \"\"\"SELECT COUNT(*) AS customer_count FROM Customer\"\"\"),\n    Case(\"S03\", \"single_table\",\n        \"List the first five genres by genre ID.\",\n        \"\"\"SELECT GenreId, Name FROM Genre\n           ORDER BY GenreId LIMIT 5\"\"\", True),\n    Case(\"S04\", \"single_table\",\n        \"List the five latest invoice IDs and dates, newest first; break ties by ID.\",\n        \"\"\"SELECT InvoiceId, date(InvoiceDate) AS invoice_date FROM Invoice\n           ORDER BY InvoiceDate DESC, InvoiceId LIMIT 5\"\"\", True),\n    Case(\"S05\", \"single_table\",\n        \"How many tracks last more than ten minutes?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\n           WHERE Milliseconds > 600000\"\"\"),\n    Case(\"S06\", \"single_table\",\n        \"How many distinct known customer countries exist?\",\n        \"\"\"SELECT COUNT(DISTINCT Country) AS country_count FROM Customer\"\"\"),\n",
      "highlight": [
        [
          35,
          37
        ]
      ],
      "goal": "Count distinct customer countries",
      "mentor": [
        "A distinct count measures different country values rather than individual customers with repeated countries. Keep the human question beside its reference statement so we can execute it and check the resulting rows."
      ],
      "check": "How does COUNT(DISTINCT Country) treat duplicates?",
      "links": [
        30
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:38"
    },
    {
      "id": 39,
      "title": "Count missing composer metadata",
      "phase": "Define single-table cases",
      "path": "src/chinook_gold/cases.py",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n\nCASES: tuple[Case, ...] = (\n    Case(\"S01\", \"single_table\",\n        \"How many tracks are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\"\"\"),\n    Case(\"S02\", \"single_table\",\n        \"How many customer records are there?\",\n        \"\"\"SELECT COUNT(*) AS customer_count FROM Customer\"\"\"),\n    Case(\"S03\", \"single_table\",\n        \"List the first five genres by genre ID.\",\n        \"\"\"SELECT GenreId, Name FROM Genre\n           ORDER BY GenreId LIMIT 5\"\"\", True),\n    Case(\"S04\", \"single_table\",\n        \"List the five latest invoice IDs and dates, newest first; break ties by ID.\",\n        \"\"\"SELECT InvoiceId, date(InvoiceDate) AS invoice_date FROM Invoice\n           ORDER BY InvoiceDate DESC, InvoiceId LIMIT 5\"\"\", True),\n    Case(\"S05\", \"single_table\",\n        \"How many tracks last more than ten minutes?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\n           WHERE Milliseconds > 600000\"\"\"),\n    Case(\"S06\", \"single_table\",\n        \"How many distinct known customer countries exist?\",\n        \"\"\"SELECT COUNT(DISTINCT Country) AS country_count FROM Customer\"\"\"),\n    Case(\"S07\", \"single_table\",\n        \"How many tracks have no composer value?\",\n        \"\"\"SELECT COUNT(*) AS missing_composer_count FROM Track\n           WHERE Composer IS NULL\"\"\"),\n",
      "highlight": [
        [
          38,
          41
        ]
      ],
      "goal": "Count missing composer metadata",
      "mentor": [
        "Use a missing value predicate to measure catalog records without an assigned composer. Keep the human question beside its reference statement so we can execute it and check the resulting rows."
      ],
      "check": "Why use IS NULL for unknown composers?",
      "links": [
        30
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:39"
    },
    {
      "id": 40,
      "title": "Filter Canadian invoice rows",
      "phase": "Define single-table cases",
      "path": "src/chinook_gold/cases.py",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n\nCASES: tuple[Case, ...] = (\n    Case(\"S01\", \"single_table\",\n        \"How many tracks are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\"\"\"),\n    Case(\"S02\", \"single_table\",\n        \"How many customer records are there?\",\n        \"\"\"SELECT COUNT(*) AS customer_count FROM Customer\"\"\"),\n    Case(\"S03\", \"single_table\",\n        \"List the first five genres by genre ID.\",\n        \"\"\"SELECT GenreId, Name FROM Genre\n           ORDER BY GenreId LIMIT 5\"\"\", True),\n    Case(\"S04\", \"single_table\",\n        \"List the five latest invoice IDs and dates, newest first; break ties by ID.\",\n        \"\"\"SELECT InvoiceId, date(InvoiceDate) AS invoice_date FROM Invoice\n           ORDER BY InvoiceDate DESC, InvoiceId LIMIT 5\"\"\", True),\n    Case(\"S05\", \"single_table\",\n        \"How many tracks last more than ten minutes?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\n           WHERE Milliseconds > 600000\"\"\"),\n    Case(\"S06\", \"single_table\",\n        \"How many distinct known customer countries exist?\",\n        \"\"\"SELECT COUNT(DISTINCT Country) AS country_count FROM Customer\"\"\"),\n    Case(\"S07\", \"single_table\",\n        \"How many tracks have no composer value?\",\n        \"\"\"SELECT COUNT(*) AS missing_composer_count FROM Track\n           WHERE Composer IS NULL\"\"\"),\n    Case(\"S08\", \"single_table\",\n        \"How many invoices have Canada as their billing country?\",\n        \"\"\"SELECT COUNT(*) AS invoice_count FROM Invoice\n           WHERE BillingCountry = 'Canada'\"\"\"),\n",
      "highlight": [
        [
          42,
          45
        ]
      ],
      "goal": "Filter Canadian invoice rows",
      "mentor": [
        "Filter a known billing country on the invoice itself rather than inferring a customer's country. Keep the human question beside its reference statement so we can execute it and check the resulting rows."
      ],
      "check": "Which field determines this count?",
      "links": [
        30
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:40"
    },
    {
      "id": 41,
      "title": "Count available albums",
      "phase": "Define single-table cases",
      "path": "src/chinook_gold/cases.py",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n\nCASES: tuple[Case, ...] = (\n    Case(\"S01\", \"single_table\",\n        \"How many tracks are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\"\"\"),\n    Case(\"S02\", \"single_table\",\n        \"How many customer records are there?\",\n        \"\"\"SELECT COUNT(*) AS customer_count FROM Customer\"\"\"),\n    Case(\"S03\", \"single_table\",\n        \"List the first five genres by genre ID.\",\n        \"\"\"SELECT GenreId, Name FROM Genre\n           ORDER BY GenreId LIMIT 5\"\"\", True),\n    Case(\"S04\", \"single_table\",\n        \"List the five latest invoice IDs and dates, newest first; break ties by ID.\",\n        \"\"\"SELECT InvoiceId, date(InvoiceDate) AS invoice_date FROM Invoice\n           ORDER BY InvoiceDate DESC, InvoiceId LIMIT 5\"\"\", True),\n    Case(\"S05\", \"single_table\",\n        \"How many tracks last more than ten minutes?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\n           WHERE Milliseconds > 600000\"\"\"),\n    Case(\"S06\", \"single_table\",\n        \"How many distinct known customer countries exist?\",\n        \"\"\"SELECT COUNT(DISTINCT Country) AS country_count FROM Customer\"\"\"),\n    Case(\"S07\", \"single_table\",\n        \"How many tracks have no composer value?\",\n        \"\"\"SELECT COUNT(*) AS missing_composer_count FROM Track\n           WHERE Composer IS NULL\"\"\"),\n    Case(\"S08\", \"single_table\",\n        \"How many invoices have Canada as their billing country?\",\n        \"\"\"SELECT COUNT(*) AS invoice_count FROM Invoice\n           WHERE BillingCountry = 'Canada'\"\"\"),\n    Case(\"S09\", \"single_table\",\n        \"How many albums are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS album_count FROM Album\"\"\"),\n",
      "highlight": [
        [
          46,
          48
        ]
      ],
      "goal": "Count available albums",
      "mentor": [
        "Complete another simple count to establish the size of the available album catalog. Keep the human question beside its reference statement so we can execute it and check the resulting rows."
      ],
      "check": "Does counting albums require joining Track?",
      "links": [
        30
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:41"
    },
    {
      "id": 42,
      "title": "Sum the billed invoice totals in cents",
      "phase": "Define single-table cases",
      "path": "src/chinook_gold/cases.py",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n\nCASES: tuple[Case, ...] = (\n    Case(\"S01\", \"single_table\",\n        \"How many tracks are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\"\"\"),\n    Case(\"S02\", \"single_table\",\n        \"How many customer records are there?\",\n        \"\"\"SELECT COUNT(*) AS customer_count FROM Customer\"\"\"),\n    Case(\"S03\", \"single_table\",\n        \"List the first five genres by genre ID.\",\n        \"\"\"SELECT GenreId, Name FROM Genre\n           ORDER BY GenreId LIMIT 5\"\"\", True),\n    Case(\"S04\", \"single_table\",\n        \"List the five latest invoice IDs and dates, newest first; break ties by ID.\",\n        \"\"\"SELECT InvoiceId, date(InvoiceDate) AS invoice_date FROM Invoice\n           ORDER BY InvoiceDate DESC, InvoiceId LIMIT 5\"\"\", True),\n    Case(\"S05\", \"single_table\",\n        \"How many tracks last more than ten minutes?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\n           WHERE Milliseconds > 600000\"\"\"),\n    Case(\"S06\", \"single_table\",\n        \"How many distinct known customer countries exist?\",\n        \"\"\"SELECT COUNT(DISTINCT Country) AS country_count FROM Customer\"\"\"),\n    Case(\"S07\", \"single_table\",\n        \"How many tracks have no composer value?\",\n        \"\"\"SELECT COUNT(*) AS missing_composer_count FROM Track\n           WHERE Composer IS NULL\"\"\"),\n    Case(\"S08\", \"single_table\",\n        \"How many invoices have Canada as their billing country?\",\n        \"\"\"SELECT COUNT(*) AS invoice_count FROM Invoice\n           WHERE BillingCountry = 'Canada'\"\"\"),\n    Case(\"S09\", \"single_table\",\n        \"How many albums are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS album_count FROM Album\"\"\"),\n    Case(\"S10\", \"single_table\",\n        \"What is the sum of billed invoice totals in integer cents?\",\n        \"\"\"SELECT SUM(CAST(ROUND(Total * 100) AS INTEGER)) AS billed_cents\n           FROM Invoice\"\"\"),\n",
      "highlight": [
        [
          49,
          52
        ]
      ],
      "goal": "Sum the billed invoice totals in cents",
      "mentor": [
        "Convert every two decimal invoice total to integer cents before summing exact monetary values. Keep the human question beside its reference statement so we can execute it and check the resulting rows."
      ],
      "check": "Why round and cast after multiplying by 100?",
      "links": [
        30
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:42"
    },
    {
      "id": 43,
      "title": "Rank customer countries",
      "phase": "Define join and aggregate cases",
      "path": "src/chinook_gold/cases.py",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n\nCASES: tuple[Case, ...] = (\n    Case(\"S01\", \"single_table\",\n        \"How many tracks are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\"\"\"),\n    Case(\"S02\", \"single_table\",\n        \"How many customer records are there?\",\n        \"\"\"SELECT COUNT(*) AS customer_count FROM Customer\"\"\"),\n    Case(\"S03\", \"single_table\",\n        \"List the first five genres by genre ID.\",\n        \"\"\"SELECT GenreId, Name FROM Genre\n           ORDER BY GenreId LIMIT 5\"\"\", True),\n    Case(\"S04\", \"single_table\",\n        \"List the five latest invoice IDs and dates, newest first; break ties by ID.\",\n        \"\"\"SELECT InvoiceId, date(InvoiceDate) AS invoice_date FROM Invoice\n           ORDER BY InvoiceDate DESC, InvoiceId LIMIT 5\"\"\", True),\n    Case(\"S05\", \"single_table\",\n        \"How many tracks last more than ten minutes?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\n           WHERE Milliseconds > 600000\"\"\"),\n    Case(\"S06\", \"single_table\",\n        \"How many distinct known customer countries exist?\",\n        \"\"\"SELECT COUNT(DISTINCT Country) AS country_count FROM Customer\"\"\"),\n    Case(\"S07\", \"single_table\",\n        \"How many tracks have no composer value?\",\n        \"\"\"SELECT COUNT(*) AS missing_composer_count FROM Track\n           WHERE Composer IS NULL\"\"\"),\n    Case(\"S08\", \"single_table\",\n        \"How many invoices have Canada as their billing country?\",\n        \"\"\"SELECT COUNT(*) AS invoice_count FROM Invoice\n           WHERE BillingCountry = 'Canada'\"\"\"),\n    Case(\"S09\", \"single_table\",\n        \"How many albums are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS album_count FROM Album\"\"\"),\n    Case(\"S10\", \"single_table\",\n        \"What is the sum of billed invoice totals in integer cents?\",\n        \"\"\"SELECT SUM(CAST(ROUND(Total * 100) AS INTEGER)) AS billed_cents\n           FROM Invoice\"\"\"),\n    Case(\"J01\", \"join_aggregation\",\n        \"Which five customer countries have the most customers? Break ties alphabetically.\",\n        \"\"\"SELECT Country, COUNT(*) AS customer_count FROM Customer\n           GROUP BY Country ORDER BY customer_count DESC, Country LIMIT 5\"\"\", True),\n",
      "highlight": [
        [
          53,
          56
        ]
      ],
      "goal": "Rank customer countries",
      "mentor": [
        "Move from a distinct country count to grouped counts and rank the largest groups. Keep the human question beside its reference statement so we can execute it and check the resulting rows."
      ],
      "check": "What does GROUP BY Country do?",
      "links": [
        30
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:43"
    },
    {
      "id": 44,
      "title": "Rank genres by catalog track count",
      "phase": "Define join and aggregate cases",
      "path": "src/chinook_gold/cases.py",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n\nCASES: tuple[Case, ...] = (\n    Case(\"S01\", \"single_table\",\n        \"How many tracks are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\"\"\"),\n    Case(\"S02\", \"single_table\",\n        \"How many customer records are there?\",\n        \"\"\"SELECT COUNT(*) AS customer_count FROM Customer\"\"\"),\n    Case(\"S03\", \"single_table\",\n        \"List the first five genres by genre ID.\",\n        \"\"\"SELECT GenreId, Name FROM Genre\n           ORDER BY GenreId LIMIT 5\"\"\", True),\n    Case(\"S04\", \"single_table\",\n        \"List the five latest invoice IDs and dates, newest first; break ties by ID.\",\n        \"\"\"SELECT InvoiceId, date(InvoiceDate) AS invoice_date FROM Invoice\n           ORDER BY InvoiceDate DESC, InvoiceId LIMIT 5\"\"\", True),\n    Case(\"S05\", \"single_table\",\n        \"How many tracks last more than ten minutes?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\n           WHERE Milliseconds > 600000\"\"\"),\n    Case(\"S06\", \"single_table\",\n        \"How many distinct known customer countries exist?\",\n        \"\"\"SELECT COUNT(DISTINCT Country) AS country_count FROM Customer\"\"\"),\n    Case(\"S07\", \"single_table\",\n        \"How many tracks have no composer value?\",\n        \"\"\"SELECT COUNT(*) AS missing_composer_count FROM Track\n           WHERE Composer IS NULL\"\"\"),\n    Case(\"S08\", \"single_table\",\n        \"How many invoices have Canada as their billing country?\",\n        \"\"\"SELECT COUNT(*) AS invoice_count FROM Invoice\n           WHERE BillingCountry = 'Canada'\"\"\"),\n    Case(\"S09\", \"single_table\",\n        \"How many albums are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS album_count FROM Album\"\"\"),\n    Case(\"S10\", \"single_table\",\n        \"What is the sum of billed invoice totals in integer cents?\",\n        \"\"\"SELECT SUM(CAST(ROUND(Total * 100) AS INTEGER)) AS billed_cents\n           FROM Invoice\"\"\"),\n    Case(\"J01\", \"join_aggregation\",\n        \"Which five customer countries have the most customers? Break ties alphabetically.\",\n        \"\"\"SELECT Country, COUNT(*) AS customer_count FROM Customer\n           GROUP BY Country ORDER BY customer_count DESC, Country LIMIT 5\"\"\", True),\n    Case(\"J02\", \"join_aggregation\",\n        \"Which five genres contain the most tracks? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, COUNT(t.TrackId) AS track_count\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           GROUP BY g.GenreId, g.Name ORDER BY track_count DESC, genre LIMIT 5\"\"\", True),\n",
      "highlight": [
        [
          57,
          61
        ]
      ],
      "goal": "Rank genres by catalog track count",
      "mentor": [
        "Join genre names to track records and rank each genre by its catalog size. Keep the human question beside its reference statement so we can execute it and check the resulting rows."
      ],
      "check": "Why group by both genre ID and name?",
      "links": [
        30
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:44"
    },
    {
      "id": 45,
      "title": "Rank artists by album count",
      "phase": "Define join and aggregate cases",
      "path": "src/chinook_gold/cases.py",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n\nCASES: tuple[Case, ...] = (\n    Case(\"S01\", \"single_table\",\n        \"How many tracks are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\"\"\"),\n    Case(\"S02\", \"single_table\",\n        \"How many customer records are there?\",\n        \"\"\"SELECT COUNT(*) AS customer_count FROM Customer\"\"\"),\n    Case(\"S03\", \"single_table\",\n        \"List the first five genres by genre ID.\",\n        \"\"\"SELECT GenreId, Name FROM Genre\n           ORDER BY GenreId LIMIT 5\"\"\", True),\n    Case(\"S04\", \"single_table\",\n        \"List the five latest invoice IDs and dates, newest first; break ties by ID.\",\n        \"\"\"SELECT InvoiceId, date(InvoiceDate) AS invoice_date FROM Invoice\n           ORDER BY InvoiceDate DESC, InvoiceId LIMIT 5\"\"\", True),\n    Case(\"S05\", \"single_table\",\n        \"How many tracks last more than ten minutes?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\n           WHERE Milliseconds > 600000\"\"\"),\n    Case(\"S06\", \"single_table\",\n        \"How many distinct known customer countries exist?\",\n        \"\"\"SELECT COUNT(DISTINCT Country) AS country_count FROM Customer\"\"\"),\n    Case(\"S07\", \"single_table\",\n        \"How many tracks have no composer value?\",\n        \"\"\"SELECT COUNT(*) AS missing_composer_count FROM Track\n           WHERE Composer IS NULL\"\"\"),\n    Case(\"S08\", \"single_table\",\n        \"How many invoices have Canada as their billing country?\",\n        \"\"\"SELECT COUNT(*) AS invoice_count FROM Invoice\n           WHERE BillingCountry = 'Canada'\"\"\"),\n    Case(\"S09\", \"single_table\",\n        \"How many albums are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS album_count FROM Album\"\"\"),\n    Case(\"S10\", \"single_table\",\n        \"What is the sum of billed invoice totals in integer cents?\",\n        \"\"\"SELECT SUM(CAST(ROUND(Total * 100) AS INTEGER)) AS billed_cents\n           FROM Invoice\"\"\"),\n    Case(\"J01\", \"join_aggregation\",\n        \"Which five customer countries have the most customers? Break ties alphabetically.\",\n        \"\"\"SELECT Country, COUNT(*) AS customer_count FROM Customer\n           GROUP BY Country ORDER BY customer_count DESC, Country LIMIT 5\"\"\", True),\n    Case(\"J02\", \"join_aggregation\",\n        \"Which five genres contain the most tracks? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, COUNT(t.TrackId) AS track_count\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           GROUP BY g.GenreId, g.Name ORDER BY track_count DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J03\", \"join_aggregation\",\n        \"Which five artist IDs have the most albums? Break ties by ID.\",\n        \"\"\"SELECT a.ArtistId, COUNT(al.AlbumId) AS album_count\n           FROM Artist AS a INNER JOIN Album AS al ON a.ArtistId = al.ArtistId\n           GROUP BY a.ArtistId ORDER BY album_count DESC, a.ArtistId LIMIT 5\"\"\", True),\n",
      "highlight": [
        [
          62,
          66
        ]
      ],
      "goal": "Rank artists by album count",
      "mentor": [
        "Connect artists to albums through their foreign key, then count albums for each artist. Keep the human question beside its reference statement so we can execute it and check the resulting rows."
      ],
      "check": "What identifies an artist group here?",
      "links": [
        30
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:45"
    },
    {
      "id": 46,
      "title": "Count tracks by media format",
      "phase": "Define join and aggregate cases",
      "path": "src/chinook_gold/cases.py",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n\nCASES: tuple[Case, ...] = (\n    Case(\"S01\", \"single_table\",\n        \"How many tracks are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\"\"\"),\n    Case(\"S02\", \"single_table\",\n        \"How many customer records are there?\",\n        \"\"\"SELECT COUNT(*) AS customer_count FROM Customer\"\"\"),\n    Case(\"S03\", \"single_table\",\n        \"List the first five genres by genre ID.\",\n        \"\"\"SELECT GenreId, Name FROM Genre\n           ORDER BY GenreId LIMIT 5\"\"\", True),\n    Case(\"S04\", \"single_table\",\n        \"List the five latest invoice IDs and dates, newest first; break ties by ID.\",\n        \"\"\"SELECT InvoiceId, date(InvoiceDate) AS invoice_date FROM Invoice\n           ORDER BY InvoiceDate DESC, InvoiceId LIMIT 5\"\"\", True),\n    Case(\"S05\", \"single_table\",\n        \"How many tracks last more than ten minutes?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\n           WHERE Milliseconds > 600000\"\"\"),\n    Case(\"S06\", \"single_table\",\n        \"How many distinct known customer countries exist?\",\n        \"\"\"SELECT COUNT(DISTINCT Country) AS country_count FROM Customer\"\"\"),\n    Case(\"S07\", \"single_table\",\n        \"How many tracks have no composer value?\",\n        \"\"\"SELECT COUNT(*) AS missing_composer_count FROM Track\n           WHERE Composer IS NULL\"\"\"),\n    Case(\"S08\", \"single_table\",\n        \"How many invoices have Canada as their billing country?\",\n        \"\"\"SELECT COUNT(*) AS invoice_count FROM Invoice\n           WHERE BillingCountry = 'Canada'\"\"\"),\n    Case(\"S09\", \"single_table\",\n        \"How many albums are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS album_count FROM Album\"\"\"),\n    Case(\"S10\", \"single_table\",\n        \"What is the sum of billed invoice totals in integer cents?\",\n        \"\"\"SELECT SUM(CAST(ROUND(Total * 100) AS INTEGER)) AS billed_cents\n           FROM Invoice\"\"\"),\n    Case(\"J01\", \"join_aggregation\",\n        \"Which five customer countries have the most customers? Break ties alphabetically.\",\n        \"\"\"SELECT Country, COUNT(*) AS customer_count FROM Customer\n           GROUP BY Country ORDER BY customer_count DESC, Country LIMIT 5\"\"\", True),\n    Case(\"J02\", \"join_aggregation\",\n        \"Which five genres contain the most tracks? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, COUNT(t.TrackId) AS track_count\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           GROUP BY g.GenreId, g.Name ORDER BY track_count DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J03\", \"join_aggregation\",\n        \"Which five artist IDs have the most albums? Break ties by ID.\",\n        \"\"\"SELECT a.ArtistId, COUNT(al.AlbumId) AS album_count\n           FROM Artist AS a INNER JOIN Album AS al ON a.ArtistId = al.ArtistId\n           GROUP BY a.ArtistId ORDER BY album_count DESC, a.ArtistId LIMIT 5\"\"\", True),\n    Case(\"J04\", \"join_aggregation\",\n        \"How many tracks belong to each media type? List by media type ID.\",\n        \"\"\"SELECT m.Name AS media_type, COUNT(t.TrackId) AS track_count\n           FROM MediaType AS m LEFT JOIN Track AS t ON m.MediaTypeId = t.MediaTypeId\n           GROUP BY m.MediaTypeId, m.Name ORDER BY m.MediaTypeId\"\"\", True),\n",
      "highlight": [
        [
          67,
          71
        ]
      ],
      "goal": "Count tracks by media format",
      "mentor": [
        "Preserve each media type even if no track references it, using the left join pattern. Keep the human question beside its reference statement so we can execute it and check the resulting rows."
      ],
      "check": "Why count TrackId rather than COUNT(*)?",
      "links": [
        30
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:46"
    },
    {
      "id": 47,
      "title": "Rank customers by invoice count",
      "phase": "Define join and aggregate cases",
      "path": "src/chinook_gold/cases.py",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n\nCASES: tuple[Case, ...] = (\n    Case(\"S01\", \"single_table\",\n        \"How many tracks are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\"\"\"),\n    Case(\"S02\", \"single_table\",\n        \"How many customer records are there?\",\n        \"\"\"SELECT COUNT(*) AS customer_count FROM Customer\"\"\"),\n    Case(\"S03\", \"single_table\",\n        \"List the first five genres by genre ID.\",\n        \"\"\"SELECT GenreId, Name FROM Genre\n           ORDER BY GenreId LIMIT 5\"\"\", True),\n    Case(\"S04\", \"single_table\",\n        \"List the five latest invoice IDs and dates, newest first; break ties by ID.\",\n        \"\"\"SELECT InvoiceId, date(InvoiceDate) AS invoice_date FROM Invoice\n           ORDER BY InvoiceDate DESC, InvoiceId LIMIT 5\"\"\", True),\n    Case(\"S05\", \"single_table\",\n        \"How many tracks last more than ten minutes?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\n           WHERE Milliseconds > 600000\"\"\"),\n    Case(\"S06\", \"single_table\",\n        \"How many distinct known customer countries exist?\",\n        \"\"\"SELECT COUNT(DISTINCT Country) AS country_count FROM Customer\"\"\"),\n    Case(\"S07\", \"single_table\",\n        \"How many tracks have no composer value?\",\n        \"\"\"SELECT COUNT(*) AS missing_composer_count FROM Track\n           WHERE Composer IS NULL\"\"\"),\n    Case(\"S08\", \"single_table\",\n        \"How many invoices have Canada as their billing country?\",\n        \"\"\"SELECT COUNT(*) AS invoice_count FROM Invoice\n           WHERE BillingCountry = 'Canada'\"\"\"),\n    Case(\"S09\", \"single_table\",\n        \"How many albums are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS album_count FROM Album\"\"\"),\n    Case(\"S10\", \"single_table\",\n        \"What is the sum of billed invoice totals in integer cents?\",\n        \"\"\"SELECT SUM(CAST(ROUND(Total * 100) AS INTEGER)) AS billed_cents\n           FROM Invoice\"\"\"),\n    Case(\"J01\", \"join_aggregation\",\n        \"Which five customer countries have the most customers? Break ties alphabetically.\",\n        \"\"\"SELECT Country, COUNT(*) AS customer_count FROM Customer\n           GROUP BY Country ORDER BY customer_count DESC, Country LIMIT 5\"\"\", True),\n    Case(\"J02\", \"join_aggregation\",\n        \"Which five genres contain the most tracks? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, COUNT(t.TrackId) AS track_count\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           GROUP BY g.GenreId, g.Name ORDER BY track_count DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J03\", \"join_aggregation\",\n        \"Which five artist IDs have the most albums? Break ties by ID.\",\n        \"\"\"SELECT a.ArtistId, COUNT(al.AlbumId) AS album_count\n           FROM Artist AS a INNER JOIN Album AS al ON a.ArtistId = al.ArtistId\n           GROUP BY a.ArtistId ORDER BY album_count DESC, a.ArtistId LIMIT 5\"\"\", True),\n    Case(\"J04\", \"join_aggregation\",\n        \"How many tracks belong to each media type? List by media type ID.\",\n        \"\"\"SELECT m.Name AS media_type, COUNT(t.TrackId) AS track_count\n           FROM MediaType AS m LEFT JOIN Track AS t ON m.MediaTypeId = t.MediaTypeId\n           GROUP BY m.MediaTypeId, m.Name ORDER BY m.MediaTypeId\"\"\", True),\n    Case(\"J05\", \"join_aggregation\",\n        \"Which five customer IDs have the most invoices? Break ties by ID.\",\n        \"\"\"SELECT c.CustomerId, COUNT(i.InvoiceId) AS invoice_count\n           FROM Customer AS c LEFT JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           GROUP BY c.CustomerId ORDER BY invoice_count DESC, c.CustomerId LIMIT 5\"\"\", True),\n",
      "highlight": [
        [
          72,
          76
        ]
      ],
      "goal": "Rank customers by invoice count",
      "mentor": [
        "Count customer purchases by invoice identifier, without confusing the number of line items with invoices. Keep the human question beside its reference statement so we can execute it and check the resulting rows."
      ],
      "check": "What is counted as a purchase in this case?",
      "links": [
        30
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:47"
    },
    {
      "id": 48,
      "title": "Rank countries by line revenue",
      "phase": "Define join and aggregate cases",
      "path": "src/chinook_gold/cases.py",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n\nCASES: tuple[Case, ...] = (\n    Case(\"S01\", \"single_table\",\n        \"How many tracks are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\"\"\"),\n    Case(\"S02\", \"single_table\",\n        \"How many customer records are there?\",\n        \"\"\"SELECT COUNT(*) AS customer_count FROM Customer\"\"\"),\n    Case(\"S03\", \"single_table\",\n        \"List the first five genres by genre ID.\",\n        \"\"\"SELECT GenreId, Name FROM Genre\n           ORDER BY GenreId LIMIT 5\"\"\", True),\n    Case(\"S04\", \"single_table\",\n        \"List the five latest invoice IDs and dates, newest first; break ties by ID.\",\n        \"\"\"SELECT InvoiceId, date(InvoiceDate) AS invoice_date FROM Invoice\n           ORDER BY InvoiceDate DESC, InvoiceId LIMIT 5\"\"\", True),\n    Case(\"S05\", \"single_table\",\n        \"How many tracks last more than ten minutes?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\n           WHERE Milliseconds > 600000\"\"\"),\n    Case(\"S06\", \"single_table\",\n        \"How many distinct known customer countries exist?\",\n        \"\"\"SELECT COUNT(DISTINCT Country) AS country_count FROM Customer\"\"\"),\n    Case(\"S07\", \"single_table\",\n        \"How many tracks have no composer value?\",\n        \"\"\"SELECT COUNT(*) AS missing_composer_count FROM Track\n           WHERE Composer IS NULL\"\"\"),\n    Case(\"S08\", \"single_table\",\n        \"How many invoices have Canada as their billing country?\",\n        \"\"\"SELECT COUNT(*) AS invoice_count FROM Invoice\n           WHERE BillingCountry = 'Canada'\"\"\"),\n    Case(\"S09\", \"single_table\",\n        \"How many albums are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS album_count FROM Album\"\"\"),\n    Case(\"S10\", \"single_table\",\n        \"What is the sum of billed invoice totals in integer cents?\",\n        \"\"\"SELECT SUM(CAST(ROUND(Total * 100) AS INTEGER)) AS billed_cents\n           FROM Invoice\"\"\"),\n    Case(\"J01\", \"join_aggregation\",\n        \"Which five customer countries have the most customers? Break ties alphabetically.\",\n        \"\"\"SELECT Country, COUNT(*) AS customer_count FROM Customer\n           GROUP BY Country ORDER BY customer_count DESC, Country LIMIT 5\"\"\", True),\n    Case(\"J02\", \"join_aggregation\",\n        \"Which five genres contain the most tracks? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, COUNT(t.TrackId) AS track_count\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           GROUP BY g.GenreId, g.Name ORDER BY track_count DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J03\", \"join_aggregation\",\n        \"Which five artist IDs have the most albums? Break ties by ID.\",\n        \"\"\"SELECT a.ArtistId, COUNT(al.AlbumId) AS album_count\n           FROM Artist AS a INNER JOIN Album AS al ON a.ArtistId = al.ArtistId\n           GROUP BY a.ArtistId ORDER BY album_count DESC, a.ArtistId LIMIT 5\"\"\", True),\n    Case(\"J04\", \"join_aggregation\",\n        \"How many tracks belong to each media type? List by media type ID.\",\n        \"\"\"SELECT m.Name AS media_type, COUNT(t.TrackId) AS track_count\n           FROM MediaType AS m LEFT JOIN Track AS t ON m.MediaTypeId = t.MediaTypeId\n           GROUP BY m.MediaTypeId, m.Name ORDER BY m.MediaTypeId\"\"\", True),\n    Case(\"J05\", \"join_aggregation\",\n        \"Which five customer IDs have the most invoices? Break ties by ID.\",\n        \"\"\"SELECT c.CustomerId, COUNT(i.InvoiceId) AS invoice_count\n           FROM Customer AS c LEFT JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           GROUP BY c.CustomerId ORDER BY invoice_count DESC, c.CustomerId LIMIT 5\"\"\", True),\n    Case(\"J06\", \"join_aggregation\",\n        \"Which five customer countries generate the highest line revenue in cents? Break ties alphabetically.\",\n        \"\"\"SELECT c.Country, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Customer AS c INNER JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           GROUP BY c.Country ORDER BY revenue_cents DESC, c.Country LIMIT 5\"\"\", True),\n",
      "highlight": [
        [
          77,
          82
        ]
      ],
      "goal": "Rank countries by line revenue",
      "mentor": [
        "Bridge customers to invoices and line items to calculate actual spend by customer country. Keep the human question beside its reference statement so we can execute it and check the resulting rows."
      ],
      "check": "Why multiply unit price by quantity?",
      "links": [
        30
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:48"
    },
    {
      "id": 49,
      "title": "Rank genres by revenue",
      "phase": "Define join and aggregate cases",
      "path": "src/chinook_gold/cases.py",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n\nCASES: tuple[Case, ...] = (\n    Case(\"S01\", \"single_table\",\n        \"How many tracks are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\"\"\"),\n    Case(\"S02\", \"single_table\",\n        \"How many customer records are there?\",\n        \"\"\"SELECT COUNT(*) AS customer_count FROM Customer\"\"\"),\n    Case(\"S03\", \"single_table\",\n        \"List the first five genres by genre ID.\",\n        \"\"\"SELECT GenreId, Name FROM Genre\n           ORDER BY GenreId LIMIT 5\"\"\", True),\n    Case(\"S04\", \"single_table\",\n        \"List the five latest invoice IDs and dates, newest first; break ties by ID.\",\n        \"\"\"SELECT InvoiceId, date(InvoiceDate) AS invoice_date FROM Invoice\n           ORDER BY InvoiceDate DESC, InvoiceId LIMIT 5\"\"\", True),\n    Case(\"S05\", \"single_table\",\n        \"How many tracks last more than ten minutes?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\n           WHERE Milliseconds > 600000\"\"\"),\n    Case(\"S06\", \"single_table\",\n        \"How many distinct known customer countries exist?\",\n        \"\"\"SELECT COUNT(DISTINCT Country) AS country_count FROM Customer\"\"\"),\n    Case(\"S07\", \"single_table\",\n        \"How many tracks have no composer value?\",\n        \"\"\"SELECT COUNT(*) AS missing_composer_count FROM Track\n           WHERE Composer IS NULL\"\"\"),\n    Case(\"S08\", \"single_table\",\n        \"How many invoices have Canada as their billing country?\",\n        \"\"\"SELECT COUNT(*) AS invoice_count FROM Invoice\n           WHERE BillingCountry = 'Canada'\"\"\"),\n    Case(\"S09\", \"single_table\",\n        \"How many albums are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS album_count FROM Album\"\"\"),\n    Case(\"S10\", \"single_table\",\n        \"What is the sum of billed invoice totals in integer cents?\",\n        \"\"\"SELECT SUM(CAST(ROUND(Total * 100) AS INTEGER)) AS billed_cents\n           FROM Invoice\"\"\"),\n    Case(\"J01\", \"join_aggregation\",\n        \"Which five customer countries have the most customers? Break ties alphabetically.\",\n        \"\"\"SELECT Country, COUNT(*) AS customer_count FROM Customer\n           GROUP BY Country ORDER BY customer_count DESC, Country LIMIT 5\"\"\", True),\n    Case(\"J02\", \"join_aggregation\",\n        \"Which five genres contain the most tracks? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, COUNT(t.TrackId) AS track_count\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           GROUP BY g.GenreId, g.Name ORDER BY track_count DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J03\", \"join_aggregation\",\n        \"Which five artist IDs have the most albums? Break ties by ID.\",\n        \"\"\"SELECT a.ArtistId, COUNT(al.AlbumId) AS album_count\n           FROM Artist AS a INNER JOIN Album AS al ON a.ArtistId = al.ArtistId\n           GROUP BY a.ArtistId ORDER BY album_count DESC, a.ArtistId LIMIT 5\"\"\", True),\n    Case(\"J04\", \"join_aggregation\",\n        \"How many tracks belong to each media type? List by media type ID.\",\n        \"\"\"SELECT m.Name AS media_type, COUNT(t.TrackId) AS track_count\n           FROM MediaType AS m LEFT JOIN Track AS t ON m.MediaTypeId = t.MediaTypeId\n           GROUP BY m.MediaTypeId, m.Name ORDER BY m.MediaTypeId\"\"\", True),\n    Case(\"J05\", \"join_aggregation\",\n        \"Which five customer IDs have the most invoices? Break ties by ID.\",\n        \"\"\"SELECT c.CustomerId, COUNT(i.InvoiceId) AS invoice_count\n           FROM Customer AS c LEFT JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           GROUP BY c.CustomerId ORDER BY invoice_count DESC, c.CustomerId LIMIT 5\"\"\", True),\n    Case(\"J06\", \"join_aggregation\",\n        \"Which five customer countries generate the highest line revenue in cents? Break ties alphabetically.\",\n        \"\"\"SELECT c.Country, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Customer AS c INNER JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           GROUP BY c.Country ORDER BY revenue_cents DESC, c.Country LIMIT 5\"\"\", True),\n    Case(\"J07\", \"join_aggregation\",\n        \"Which five genres generate the most line revenue in cents? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           GROUP BY g.GenreId, g.Name ORDER BY revenue_cents DESC, genre LIMIT 5\"\"\", True),\n",
      "highlight": [
        [
          83,
          88
        ]
      ],
      "goal": "Rank genres by revenue",
      "mentor": [
        "Follow the genre to track relationship, then connect sales lines to compute revenue for each genre. Keep the human question beside its reference statement so we can execute it and check the resulting rows."
      ],
      "check": "Which table contains the price and quantity actually sold?",
      "links": [
        30
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:49"
    },
    {
      "id": 50,
      "title": "Rank tracks by units sold",
      "phase": "Define join and aggregate cases",
      "path": "src/chinook_gold/cases.py",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n\nCASES: tuple[Case, ...] = (\n    Case(\"S01\", \"single_table\",\n        \"How many tracks are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\"\"\"),\n    Case(\"S02\", \"single_table\",\n        \"How many customer records are there?\",\n        \"\"\"SELECT COUNT(*) AS customer_count FROM Customer\"\"\"),\n    Case(\"S03\", \"single_table\",\n        \"List the first five genres by genre ID.\",\n        \"\"\"SELECT GenreId, Name FROM Genre\n           ORDER BY GenreId LIMIT 5\"\"\", True),\n    Case(\"S04\", \"single_table\",\n        \"List the five latest invoice IDs and dates, newest first; break ties by ID.\",\n        \"\"\"SELECT InvoiceId, date(InvoiceDate) AS invoice_date FROM Invoice\n           ORDER BY InvoiceDate DESC, InvoiceId LIMIT 5\"\"\", True),\n    Case(\"S05\", \"single_table\",\n        \"How many tracks last more than ten minutes?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\n           WHERE Milliseconds > 600000\"\"\"),\n    Case(\"S06\", \"single_table\",\n        \"How many distinct known customer countries exist?\",\n        \"\"\"SELECT COUNT(DISTINCT Country) AS country_count FROM Customer\"\"\"),\n    Case(\"S07\", \"single_table\",\n        \"How many tracks have no composer value?\",\n        \"\"\"SELECT COUNT(*) AS missing_composer_count FROM Track\n           WHERE Composer IS NULL\"\"\"),\n    Case(\"S08\", \"single_table\",\n        \"How many invoices have Canada as their billing country?\",\n        \"\"\"SELECT COUNT(*) AS invoice_count FROM Invoice\n           WHERE BillingCountry = 'Canada'\"\"\"),\n    Case(\"S09\", \"single_table\",\n        \"How many albums are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS album_count FROM Album\"\"\"),\n    Case(\"S10\", \"single_table\",\n        \"What is the sum of billed invoice totals in integer cents?\",\n        \"\"\"SELECT SUM(CAST(ROUND(Total * 100) AS INTEGER)) AS billed_cents\n           FROM Invoice\"\"\"),\n    Case(\"J01\", \"join_aggregation\",\n        \"Which five customer countries have the most customers? Break ties alphabetically.\",\n        \"\"\"SELECT Country, COUNT(*) AS customer_count FROM Customer\n           GROUP BY Country ORDER BY customer_count DESC, Country LIMIT 5\"\"\", True),\n    Case(\"J02\", \"join_aggregation\",\n        \"Which five genres contain the most tracks? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, COUNT(t.TrackId) AS track_count\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           GROUP BY g.GenreId, g.Name ORDER BY track_count DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J03\", \"join_aggregation\",\n        \"Which five artist IDs have the most albums? Break ties by ID.\",\n        \"\"\"SELECT a.ArtistId, COUNT(al.AlbumId) AS album_count\n           FROM Artist AS a INNER JOIN Album AS al ON a.ArtistId = al.ArtistId\n           GROUP BY a.ArtistId ORDER BY album_count DESC, a.ArtistId LIMIT 5\"\"\", True),\n    Case(\"J04\", \"join_aggregation\",\n        \"How many tracks belong to each media type? List by media type ID.\",\n        \"\"\"SELECT m.Name AS media_type, COUNT(t.TrackId) AS track_count\n           FROM MediaType AS m LEFT JOIN Track AS t ON m.MediaTypeId = t.MediaTypeId\n           GROUP BY m.MediaTypeId, m.Name ORDER BY m.MediaTypeId\"\"\", True),\n    Case(\"J05\", \"join_aggregation\",\n        \"Which five customer IDs have the most invoices? Break ties by ID.\",\n        \"\"\"SELECT c.CustomerId, COUNT(i.InvoiceId) AS invoice_count\n           FROM Customer AS c LEFT JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           GROUP BY c.CustomerId ORDER BY invoice_count DESC, c.CustomerId LIMIT 5\"\"\", True),\n    Case(\"J06\", \"join_aggregation\",\n        \"Which five customer countries generate the highest line revenue in cents? Break ties alphabetically.\",\n        \"\"\"SELECT c.Country, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Customer AS c INNER JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           GROUP BY c.Country ORDER BY revenue_cents DESC, c.Country LIMIT 5\"\"\", True),\n    Case(\"J07\", \"join_aggregation\",\n        \"Which five genres generate the most line revenue in cents? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           GROUP BY g.GenreId, g.Name ORDER BY revenue_cents DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J08\", \"join_aggregation\",\n        \"Which five track IDs sold the most units? Break ties by track ID.\",\n        \"\"\"SELECT t.TrackId, SUM(l.Quantity) AS units_sold\n           FROM Track AS t INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           GROUP BY t.TrackId ORDER BY units_sold DESC, t.TrackId LIMIT 5\"\"\", True),\n",
      "highlight": [
        [
          89,
          93
        ]
      ],
      "goal": "Rank tracks by units sold",
      "mentor": [
        "A ranking by quantity answers a different question from revenue, even though both use sales lines. Keep the human question beside its reference statement so we can execute it and check the resulting rows."
      ],
      "check": "Does units_sold include price?",
      "links": [
        30
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:50"
    },
    {
      "id": 51,
      "title": "Count catalog tracks never sold",
      "phase": "Define join and aggregate cases",
      "path": "src/chinook_gold/cases.py",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n\nCASES: tuple[Case, ...] = (\n    Case(\"S01\", \"single_table\",\n        \"How many tracks are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\"\"\"),\n    Case(\"S02\", \"single_table\",\n        \"How many customer records are there?\",\n        \"\"\"SELECT COUNT(*) AS customer_count FROM Customer\"\"\"),\n    Case(\"S03\", \"single_table\",\n        \"List the first five genres by genre ID.\",\n        \"\"\"SELECT GenreId, Name FROM Genre\n           ORDER BY GenreId LIMIT 5\"\"\", True),\n    Case(\"S04\", \"single_table\",\n        \"List the five latest invoice IDs and dates, newest first; break ties by ID.\",\n        \"\"\"SELECT InvoiceId, date(InvoiceDate) AS invoice_date FROM Invoice\n           ORDER BY InvoiceDate DESC, InvoiceId LIMIT 5\"\"\", True),\n    Case(\"S05\", \"single_table\",\n        \"How many tracks last more than ten minutes?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\n           WHERE Milliseconds > 600000\"\"\"),\n    Case(\"S06\", \"single_table\",\n        \"How many distinct known customer countries exist?\",\n        \"\"\"SELECT COUNT(DISTINCT Country) AS country_count FROM Customer\"\"\"),\n    Case(\"S07\", \"single_table\",\n        \"How many tracks have no composer value?\",\n        \"\"\"SELECT COUNT(*) AS missing_composer_count FROM Track\n           WHERE Composer IS NULL\"\"\"),\n    Case(\"S08\", \"single_table\",\n        \"How many invoices have Canada as their billing country?\",\n        \"\"\"SELECT COUNT(*) AS invoice_count FROM Invoice\n           WHERE BillingCountry = 'Canada'\"\"\"),\n    Case(\"S09\", \"single_table\",\n        \"How many albums are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS album_count FROM Album\"\"\"),\n    Case(\"S10\", \"single_table\",\n        \"What is the sum of billed invoice totals in integer cents?\",\n        \"\"\"SELECT SUM(CAST(ROUND(Total * 100) AS INTEGER)) AS billed_cents\n           FROM Invoice\"\"\"),\n    Case(\"J01\", \"join_aggregation\",\n        \"Which five customer countries have the most customers? Break ties alphabetically.\",\n        \"\"\"SELECT Country, COUNT(*) AS customer_count FROM Customer\n           GROUP BY Country ORDER BY customer_count DESC, Country LIMIT 5\"\"\", True),\n    Case(\"J02\", \"join_aggregation\",\n        \"Which five genres contain the most tracks? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, COUNT(t.TrackId) AS track_count\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           GROUP BY g.GenreId, g.Name ORDER BY track_count DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J03\", \"join_aggregation\",\n        \"Which five artist IDs have the most albums? Break ties by ID.\",\n        \"\"\"SELECT a.ArtistId, COUNT(al.AlbumId) AS album_count\n           FROM Artist AS a INNER JOIN Album AS al ON a.ArtistId = al.ArtistId\n           GROUP BY a.ArtistId ORDER BY album_count DESC, a.ArtistId LIMIT 5\"\"\", True),\n    Case(\"J04\", \"join_aggregation\",\n        \"How many tracks belong to each media type? List by media type ID.\",\n        \"\"\"SELECT m.Name AS media_type, COUNT(t.TrackId) AS track_count\n           FROM MediaType AS m LEFT JOIN Track AS t ON m.MediaTypeId = t.MediaTypeId\n           GROUP BY m.MediaTypeId, m.Name ORDER BY m.MediaTypeId\"\"\", True),\n    Case(\"J05\", \"join_aggregation\",\n        \"Which five customer IDs have the most invoices? Break ties by ID.\",\n        \"\"\"SELECT c.CustomerId, COUNT(i.InvoiceId) AS invoice_count\n           FROM Customer AS c LEFT JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           GROUP BY c.CustomerId ORDER BY invoice_count DESC, c.CustomerId LIMIT 5\"\"\", True),\n    Case(\"J06\", \"join_aggregation\",\n        \"Which five customer countries generate the highest line revenue in cents? Break ties alphabetically.\",\n        \"\"\"SELECT c.Country, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Customer AS c INNER JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           GROUP BY c.Country ORDER BY revenue_cents DESC, c.Country LIMIT 5\"\"\", True),\n    Case(\"J07\", \"join_aggregation\",\n        \"Which five genres generate the most line revenue in cents? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           GROUP BY g.GenreId, g.Name ORDER BY revenue_cents DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J08\", \"join_aggregation\",\n        \"Which five track IDs sold the most units? Break ties by track ID.\",\n        \"\"\"SELECT t.TrackId, SUM(l.Quantity) AS units_sold\n           FROM Track AS t INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           GROUP BY t.TrackId ORDER BY units_sold DESC, t.TrackId LIMIT 5\"\"\", True),\n    Case(\"J09\", \"join_aggregation\",\n        \"How many catalog tracks have no invoice line?\",\n        \"\"\"SELECT COUNT(*) AS unsold_tracks\n           FROM Track AS t LEFT JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           WHERE l.InvoiceLineId IS NULL\"\"\"),\n",
      "highlight": [
        [
          94,
          98
        ]
      ],
      "goal": "Count catalog tracks never sold",
      "mentor": [
        "Use a left join and a missing matched key to find catalog records without sales. Keep the human question beside its reference statement so we can execute it and check the resulting rows."
      ],
      "check": "Why does this query use LEFT JOIN?",
      "links": [
        30
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:51"
    },
    {
      "id": 52,
      "title": "Filter customers by grouped purchase count",
      "phase": "Define join and aggregate cases",
      "path": "src/chinook_gold/cases.py",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n\nCASES: tuple[Case, ...] = (\n    Case(\"S01\", \"single_table\",\n        \"How many tracks are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\"\"\"),\n    Case(\"S02\", \"single_table\",\n        \"How many customer records are there?\",\n        \"\"\"SELECT COUNT(*) AS customer_count FROM Customer\"\"\"),\n    Case(\"S03\", \"single_table\",\n        \"List the first five genres by genre ID.\",\n        \"\"\"SELECT GenreId, Name FROM Genre\n           ORDER BY GenreId LIMIT 5\"\"\", True),\n    Case(\"S04\", \"single_table\",\n        \"List the five latest invoice IDs and dates, newest first; break ties by ID.\",\n        \"\"\"SELECT InvoiceId, date(InvoiceDate) AS invoice_date FROM Invoice\n           ORDER BY InvoiceDate DESC, InvoiceId LIMIT 5\"\"\", True),\n    Case(\"S05\", \"single_table\",\n        \"How many tracks last more than ten minutes?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\n           WHERE Milliseconds > 600000\"\"\"),\n    Case(\"S06\", \"single_table\",\n        \"How many distinct known customer countries exist?\",\n        \"\"\"SELECT COUNT(DISTINCT Country) AS country_count FROM Customer\"\"\"),\n    Case(\"S07\", \"single_table\",\n        \"How many tracks have no composer value?\",\n        \"\"\"SELECT COUNT(*) AS missing_composer_count FROM Track\n           WHERE Composer IS NULL\"\"\"),\n    Case(\"S08\", \"single_table\",\n        \"How many invoices have Canada as their billing country?\",\n        \"\"\"SELECT COUNT(*) AS invoice_count FROM Invoice\n           WHERE BillingCountry = 'Canada'\"\"\"),\n    Case(\"S09\", \"single_table\",\n        \"How many albums are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS album_count FROM Album\"\"\"),\n    Case(\"S10\", \"single_table\",\n        \"What is the sum of billed invoice totals in integer cents?\",\n        \"\"\"SELECT SUM(CAST(ROUND(Total * 100) AS INTEGER)) AS billed_cents\n           FROM Invoice\"\"\"),\n    Case(\"J01\", \"join_aggregation\",\n        \"Which five customer countries have the most customers? Break ties alphabetically.\",\n        \"\"\"SELECT Country, COUNT(*) AS customer_count FROM Customer\n           GROUP BY Country ORDER BY customer_count DESC, Country LIMIT 5\"\"\", True),\n    Case(\"J02\", \"join_aggregation\",\n        \"Which five genres contain the most tracks? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, COUNT(t.TrackId) AS track_count\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           GROUP BY g.GenreId, g.Name ORDER BY track_count DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J03\", \"join_aggregation\",\n        \"Which five artist IDs have the most albums? Break ties by ID.\",\n        \"\"\"SELECT a.ArtistId, COUNT(al.AlbumId) AS album_count\n           FROM Artist AS a INNER JOIN Album AS al ON a.ArtistId = al.ArtistId\n           GROUP BY a.ArtistId ORDER BY album_count DESC, a.ArtistId LIMIT 5\"\"\", True),\n    Case(\"J04\", \"join_aggregation\",\n        \"How many tracks belong to each media type? List by media type ID.\",\n        \"\"\"SELECT m.Name AS media_type, COUNT(t.TrackId) AS track_count\n           FROM MediaType AS m LEFT JOIN Track AS t ON m.MediaTypeId = t.MediaTypeId\n           GROUP BY m.MediaTypeId, m.Name ORDER BY m.MediaTypeId\"\"\", True),\n    Case(\"J05\", \"join_aggregation\",\n        \"Which five customer IDs have the most invoices? Break ties by ID.\",\n        \"\"\"SELECT c.CustomerId, COUNT(i.InvoiceId) AS invoice_count\n           FROM Customer AS c LEFT JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           GROUP BY c.CustomerId ORDER BY invoice_count DESC, c.CustomerId LIMIT 5\"\"\", True),\n    Case(\"J06\", \"join_aggregation\",\n        \"Which five customer countries generate the highest line revenue in cents? Break ties alphabetically.\",\n        \"\"\"SELECT c.Country, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Customer AS c INNER JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           GROUP BY c.Country ORDER BY revenue_cents DESC, c.Country LIMIT 5\"\"\", True),\n    Case(\"J07\", \"join_aggregation\",\n        \"Which five genres generate the most line revenue in cents? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           GROUP BY g.GenreId, g.Name ORDER BY revenue_cents DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J08\", \"join_aggregation\",\n        \"Which five track IDs sold the most units? Break ties by track ID.\",\n        \"\"\"SELECT t.TrackId, SUM(l.Quantity) AS units_sold\n           FROM Track AS t INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           GROUP BY t.TrackId ORDER BY units_sold DESC, t.TrackId LIMIT 5\"\"\", True),\n    Case(\"J09\", \"join_aggregation\",\n        \"How many catalog tracks have no invoice line?\",\n        \"\"\"SELECT COUNT(*) AS unsold_tracks\n           FROM Track AS t LEFT JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           WHERE l.InvoiceLineId IS NULL\"\"\"),\n    Case(\"J10\", \"join_aggregation\",\n        \"Which customer IDs have at least eight invoices? List by customer ID.\",\n        \"\"\"SELECT c.CustomerId, COUNT(i.InvoiceId) AS invoice_count\n           FROM Customer AS c INNER JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           GROUP BY c.CustomerId HAVING COUNT(i.InvoiceId) >= 8 ORDER BY c.CustomerId\"\"\", True),\n",
      "highlight": [
        [
          99,
          103
        ]
      ],
      "goal": "Filter customers by grouped purchase count",
      "mentor": [
        "Use HAVING to restrict customers by the invoice count computed for their whole group. Keep the human question beside its reference statement so we can execute it and check the resulting rows."
      ],
      "check": "Could WHERE directly filter the grouped COUNT?",
      "links": [
        30
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:52"
    },
    {
      "id": 53,
      "title": "Compare invoice bills with line totals",
      "phase": "Define join and aggregate cases",
      "path": "src/chinook_gold/cases.py",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n\nCASES: tuple[Case, ...] = (\n    Case(\"S01\", \"single_table\",\n        \"How many tracks are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\"\"\"),\n    Case(\"S02\", \"single_table\",\n        \"How many customer records are there?\",\n        \"\"\"SELECT COUNT(*) AS customer_count FROM Customer\"\"\"),\n    Case(\"S03\", \"single_table\",\n        \"List the first five genres by genre ID.\",\n        \"\"\"SELECT GenreId, Name FROM Genre\n           ORDER BY GenreId LIMIT 5\"\"\", True),\n    Case(\"S04\", \"single_table\",\n        \"List the five latest invoice IDs and dates, newest first; break ties by ID.\",\n        \"\"\"SELECT InvoiceId, date(InvoiceDate) AS invoice_date FROM Invoice\n           ORDER BY InvoiceDate DESC, InvoiceId LIMIT 5\"\"\", True),\n    Case(\"S05\", \"single_table\",\n        \"How many tracks last more than ten minutes?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\n           WHERE Milliseconds > 600000\"\"\"),\n    Case(\"S06\", \"single_table\",\n        \"How many distinct known customer countries exist?\",\n        \"\"\"SELECT COUNT(DISTINCT Country) AS country_count FROM Customer\"\"\"),\n    Case(\"S07\", \"single_table\",\n        \"How many tracks have no composer value?\",\n        \"\"\"SELECT COUNT(*) AS missing_composer_count FROM Track\n           WHERE Composer IS NULL\"\"\"),\n    Case(\"S08\", \"single_table\",\n        \"How many invoices have Canada as their billing country?\",\n        \"\"\"SELECT COUNT(*) AS invoice_count FROM Invoice\n           WHERE BillingCountry = 'Canada'\"\"\"),\n    Case(\"S09\", \"single_table\",\n        \"How many albums are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS album_count FROM Album\"\"\"),\n    Case(\"S10\", \"single_table\",\n        \"What is the sum of billed invoice totals in integer cents?\",\n        \"\"\"SELECT SUM(CAST(ROUND(Total * 100) AS INTEGER)) AS billed_cents\n           FROM Invoice\"\"\"),\n    Case(\"J01\", \"join_aggregation\",\n        \"Which five customer countries have the most customers? Break ties alphabetically.\",\n        \"\"\"SELECT Country, COUNT(*) AS customer_count FROM Customer\n           GROUP BY Country ORDER BY customer_count DESC, Country LIMIT 5\"\"\", True),\n    Case(\"J02\", \"join_aggregation\",\n        \"Which five genres contain the most tracks? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, COUNT(t.TrackId) AS track_count\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           GROUP BY g.GenreId, g.Name ORDER BY track_count DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J03\", \"join_aggregation\",\n        \"Which five artist IDs have the most albums? Break ties by ID.\",\n        \"\"\"SELECT a.ArtistId, COUNT(al.AlbumId) AS album_count\n           FROM Artist AS a INNER JOIN Album AS al ON a.ArtistId = al.ArtistId\n           GROUP BY a.ArtistId ORDER BY album_count DESC, a.ArtistId LIMIT 5\"\"\", True),\n    Case(\"J04\", \"join_aggregation\",\n        \"How many tracks belong to each media type? List by media type ID.\",\n        \"\"\"SELECT m.Name AS media_type, COUNT(t.TrackId) AS track_count\n           FROM MediaType AS m LEFT JOIN Track AS t ON m.MediaTypeId = t.MediaTypeId\n           GROUP BY m.MediaTypeId, m.Name ORDER BY m.MediaTypeId\"\"\", True),\n    Case(\"J05\", \"join_aggregation\",\n        \"Which five customer IDs have the most invoices? Break ties by ID.\",\n        \"\"\"SELECT c.CustomerId, COUNT(i.InvoiceId) AS invoice_count\n           FROM Customer AS c LEFT JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           GROUP BY c.CustomerId ORDER BY invoice_count DESC, c.CustomerId LIMIT 5\"\"\", True),\n    Case(\"J06\", \"join_aggregation\",\n        \"Which five customer countries generate the highest line revenue in cents? Break ties alphabetically.\",\n        \"\"\"SELECT c.Country, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Customer AS c INNER JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           GROUP BY c.Country ORDER BY revenue_cents DESC, c.Country LIMIT 5\"\"\", True),\n    Case(\"J07\", \"join_aggregation\",\n        \"Which five genres generate the most line revenue in cents? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           GROUP BY g.GenreId, g.Name ORDER BY revenue_cents DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J08\", \"join_aggregation\",\n        \"Which five track IDs sold the most units? Break ties by track ID.\",\n        \"\"\"SELECT t.TrackId, SUM(l.Quantity) AS units_sold\n           FROM Track AS t INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           GROUP BY t.TrackId ORDER BY units_sold DESC, t.TrackId LIMIT 5\"\"\", True),\n    Case(\"J09\", \"join_aggregation\",\n        \"How many catalog tracks have no invoice line?\",\n        \"\"\"SELECT COUNT(*) AS unsold_tracks\n           FROM Track AS t LEFT JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           WHERE l.InvoiceLineId IS NULL\"\"\"),\n    Case(\"J10\", \"join_aggregation\",\n        \"Which customer IDs have at least eight invoices? List by customer ID.\",\n        \"\"\"SELECT c.CustomerId, COUNT(i.InvoiceId) AS invoice_count\n           FROM Customer AS c INNER JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           GROUP BY c.CustomerId HAVING COUNT(i.InvoiceId) >= 8 ORDER BY c.CustomerId\"\"\", True),\n    Case(\"J11\", \"join_aggregation\",\n        \"How many invoice totals differ from their summed line revenue in cents?\",\n        \"\"\"SELECT COUNT(*) AS mismatch_count FROM (\n           SELECT i.InvoiceId FROM Invoice AS i INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           GROUP BY i.InvoiceId, i.Total\n           HAVING CAST(ROUND(i.Total * 100) AS INTEGER) != SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity))\"\"\"),\n",
      "highlight": [
        [
          104,
          109
        ]
      ],
      "goal": "Compare invoice bills with line totals",
      "mentor": [
        "Check financial consistency by computing each invoice's line total and counting any differences from recorded bills. Keep the human question beside its reference statement so we can execute it and check the resulting rows."
      ],
      "check": "What does an outer COUNT of zero mean?",
      "links": [
        30
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:53"
    },
    {
      "id": 54,
      "title": "Count customers by support employee",
      "phase": "Define join and aggregate cases",
      "path": "src/chinook_gold/cases.py",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n\nCASES: tuple[Case, ...] = (\n    Case(\"S01\", \"single_table\",\n        \"How many tracks are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\"\"\"),\n    Case(\"S02\", \"single_table\",\n        \"How many customer records are there?\",\n        \"\"\"SELECT COUNT(*) AS customer_count FROM Customer\"\"\"),\n    Case(\"S03\", \"single_table\",\n        \"List the first five genres by genre ID.\",\n        \"\"\"SELECT GenreId, Name FROM Genre\n           ORDER BY GenreId LIMIT 5\"\"\", True),\n    Case(\"S04\", \"single_table\",\n        \"List the five latest invoice IDs and dates, newest first; break ties by ID.\",\n        \"\"\"SELECT InvoiceId, date(InvoiceDate) AS invoice_date FROM Invoice\n           ORDER BY InvoiceDate DESC, InvoiceId LIMIT 5\"\"\", True),\n    Case(\"S05\", \"single_table\",\n        \"How many tracks last more than ten minutes?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\n           WHERE Milliseconds > 600000\"\"\"),\n    Case(\"S06\", \"single_table\",\n        \"How many distinct known customer countries exist?\",\n        \"\"\"SELECT COUNT(DISTINCT Country) AS country_count FROM Customer\"\"\"),\n    Case(\"S07\", \"single_table\",\n        \"How many tracks have no composer value?\",\n        \"\"\"SELECT COUNT(*) AS missing_composer_count FROM Track\n           WHERE Composer IS NULL\"\"\"),\n    Case(\"S08\", \"single_table\",\n        \"How many invoices have Canada as their billing country?\",\n        \"\"\"SELECT COUNT(*) AS invoice_count FROM Invoice\n           WHERE BillingCountry = 'Canada'\"\"\"),\n    Case(\"S09\", \"single_table\",\n        \"How many albums are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS album_count FROM Album\"\"\"),\n    Case(\"S10\", \"single_table\",\n        \"What is the sum of billed invoice totals in integer cents?\",\n        \"\"\"SELECT SUM(CAST(ROUND(Total * 100) AS INTEGER)) AS billed_cents\n           FROM Invoice\"\"\"),\n    Case(\"J01\", \"join_aggregation\",\n        \"Which five customer countries have the most customers? Break ties alphabetically.\",\n        \"\"\"SELECT Country, COUNT(*) AS customer_count FROM Customer\n           GROUP BY Country ORDER BY customer_count DESC, Country LIMIT 5\"\"\", True),\n    Case(\"J02\", \"join_aggregation\",\n        \"Which five genres contain the most tracks? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, COUNT(t.TrackId) AS track_count\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           GROUP BY g.GenreId, g.Name ORDER BY track_count DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J03\", \"join_aggregation\",\n        \"Which five artist IDs have the most albums? Break ties by ID.\",\n        \"\"\"SELECT a.ArtistId, COUNT(al.AlbumId) AS album_count\n           FROM Artist AS a INNER JOIN Album AS al ON a.ArtistId = al.ArtistId\n           GROUP BY a.ArtistId ORDER BY album_count DESC, a.ArtistId LIMIT 5\"\"\", True),\n    Case(\"J04\", \"join_aggregation\",\n        \"How many tracks belong to each media type? List by media type ID.\",\n        \"\"\"SELECT m.Name AS media_type, COUNT(t.TrackId) AS track_count\n           FROM MediaType AS m LEFT JOIN Track AS t ON m.MediaTypeId = t.MediaTypeId\n           GROUP BY m.MediaTypeId, m.Name ORDER BY m.MediaTypeId\"\"\", True),\n    Case(\"J05\", \"join_aggregation\",\n        \"Which five customer IDs have the most invoices? Break ties by ID.\",\n        \"\"\"SELECT c.CustomerId, COUNT(i.InvoiceId) AS invoice_count\n           FROM Customer AS c LEFT JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           GROUP BY c.CustomerId ORDER BY invoice_count DESC, c.CustomerId LIMIT 5\"\"\", True),\n    Case(\"J06\", \"join_aggregation\",\n        \"Which five customer countries generate the highest line revenue in cents? Break ties alphabetically.\",\n        \"\"\"SELECT c.Country, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Customer AS c INNER JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           GROUP BY c.Country ORDER BY revenue_cents DESC, c.Country LIMIT 5\"\"\", True),\n    Case(\"J07\", \"join_aggregation\",\n        \"Which five genres generate the most line revenue in cents? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           GROUP BY g.GenreId, g.Name ORDER BY revenue_cents DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J08\", \"join_aggregation\",\n        \"Which five track IDs sold the most units? Break ties by track ID.\",\n        \"\"\"SELECT t.TrackId, SUM(l.Quantity) AS units_sold\n           FROM Track AS t INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           GROUP BY t.TrackId ORDER BY units_sold DESC, t.TrackId LIMIT 5\"\"\", True),\n    Case(\"J09\", \"join_aggregation\",\n        \"How many catalog tracks have no invoice line?\",\n        \"\"\"SELECT COUNT(*) AS unsold_tracks\n           FROM Track AS t LEFT JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           WHERE l.InvoiceLineId IS NULL\"\"\"),\n    Case(\"J10\", \"join_aggregation\",\n        \"Which customer IDs have at least eight invoices? List by customer ID.\",\n        \"\"\"SELECT c.CustomerId, COUNT(i.InvoiceId) AS invoice_count\n           FROM Customer AS c INNER JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           GROUP BY c.CustomerId HAVING COUNT(i.InvoiceId) >= 8 ORDER BY c.CustomerId\"\"\", True),\n    Case(\"J11\", \"join_aggregation\",\n        \"How many invoice totals differ from their summed line revenue in cents?\",\n        \"\"\"SELECT COUNT(*) AS mismatch_count FROM (\n           SELECT i.InvoiceId FROM Invoice AS i INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           GROUP BY i.InvoiceId, i.Total\n           HAVING CAST(ROUND(i.Total * 100) AS INTEGER) != SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity))\"\"\"),\n    Case(\"J12\", \"join_aggregation\",\n        \"How many customers are assigned to each employee? List by employee ID.\",\n        \"\"\"SELECT e.EmployeeId, COUNT(c.CustomerId) AS customer_count\n           FROM Employee AS e LEFT JOIN Customer AS c ON e.EmployeeId = c.SupportRepId\n           GROUP BY e.EmployeeId ORDER BY e.EmployeeId\"\"\", True),\n",
      "highlight": [
        [
          110,
          114
        ]
      ],
      "goal": "Count customers by support employee",
      "mentor": [
        "Use an employee to customer relationship to count assigned records, including employees without assignments. Keep the human question beside its reference statement so we can execute it and check the resulting rows."
      ],
      "check": "Why is the left table Employee?",
      "links": [
        30
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:54"
    },
    {
      "id": 55,
      "title": "Compare latest and previous calendar year invoice counts",
      "phase": "Define time and clarification cases",
      "path": "src/chinook_gold/cases.py",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n\nCASES: tuple[Case, ...] = (\n    Case(\"S01\", \"single_table\",\n        \"How many tracks are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\"\"\"),\n    Case(\"S02\", \"single_table\",\n        \"How many customer records are there?\",\n        \"\"\"SELECT COUNT(*) AS customer_count FROM Customer\"\"\"),\n    Case(\"S03\", \"single_table\",\n        \"List the first five genres by genre ID.\",\n        \"\"\"SELECT GenreId, Name FROM Genre\n           ORDER BY GenreId LIMIT 5\"\"\", True),\n    Case(\"S04\", \"single_table\",\n        \"List the five latest invoice IDs and dates, newest first; break ties by ID.\",\n        \"\"\"SELECT InvoiceId, date(InvoiceDate) AS invoice_date FROM Invoice\n           ORDER BY InvoiceDate DESC, InvoiceId LIMIT 5\"\"\", True),\n    Case(\"S05\", \"single_table\",\n        \"How many tracks last more than ten minutes?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\n           WHERE Milliseconds > 600000\"\"\"),\n    Case(\"S06\", \"single_table\",\n        \"How many distinct known customer countries exist?\",\n        \"\"\"SELECT COUNT(DISTINCT Country) AS country_count FROM Customer\"\"\"),\n    Case(\"S07\", \"single_table\",\n        \"How many tracks have no composer value?\",\n        \"\"\"SELECT COUNT(*) AS missing_composer_count FROM Track\n           WHERE Composer IS NULL\"\"\"),\n    Case(\"S08\", \"single_table\",\n        \"How many invoices have Canada as their billing country?\",\n        \"\"\"SELECT COUNT(*) AS invoice_count FROM Invoice\n           WHERE BillingCountry = 'Canada'\"\"\"),\n    Case(\"S09\", \"single_table\",\n        \"How many albums are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS album_count FROM Album\"\"\"),\n    Case(\"S10\", \"single_table\",\n        \"What is the sum of billed invoice totals in integer cents?\",\n        \"\"\"SELECT SUM(CAST(ROUND(Total * 100) AS INTEGER)) AS billed_cents\n           FROM Invoice\"\"\"),\n    Case(\"J01\", \"join_aggregation\",\n        \"Which five customer countries have the most customers? Break ties alphabetically.\",\n        \"\"\"SELECT Country, COUNT(*) AS customer_count FROM Customer\n           GROUP BY Country ORDER BY customer_count DESC, Country LIMIT 5\"\"\", True),\n    Case(\"J02\", \"join_aggregation\",\n        \"Which five genres contain the most tracks? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, COUNT(t.TrackId) AS track_count\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           GROUP BY g.GenreId, g.Name ORDER BY track_count DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J03\", \"join_aggregation\",\n        \"Which five artist IDs have the most albums? Break ties by ID.\",\n        \"\"\"SELECT a.ArtistId, COUNT(al.AlbumId) AS album_count\n           FROM Artist AS a INNER JOIN Album AS al ON a.ArtistId = al.ArtistId\n           GROUP BY a.ArtistId ORDER BY album_count DESC, a.ArtistId LIMIT 5\"\"\", True),\n    Case(\"J04\", \"join_aggregation\",\n        \"How many tracks belong to each media type? List by media type ID.\",\n        \"\"\"SELECT m.Name AS media_type, COUNT(t.TrackId) AS track_count\n           FROM MediaType AS m LEFT JOIN Track AS t ON m.MediaTypeId = t.MediaTypeId\n           GROUP BY m.MediaTypeId, m.Name ORDER BY m.MediaTypeId\"\"\", True),\n    Case(\"J05\", \"join_aggregation\",\n        \"Which five customer IDs have the most invoices? Break ties by ID.\",\n        \"\"\"SELECT c.CustomerId, COUNT(i.InvoiceId) AS invoice_count\n           FROM Customer AS c LEFT JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           GROUP BY c.CustomerId ORDER BY invoice_count DESC, c.CustomerId LIMIT 5\"\"\", True),\n    Case(\"J06\", \"join_aggregation\",\n        \"Which five customer countries generate the highest line revenue in cents? Break ties alphabetically.\",\n        \"\"\"SELECT c.Country, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Customer AS c INNER JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           GROUP BY c.Country ORDER BY revenue_cents DESC, c.Country LIMIT 5\"\"\", True),\n    Case(\"J07\", \"join_aggregation\",\n        \"Which five genres generate the most line revenue in cents? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           GROUP BY g.GenreId, g.Name ORDER BY revenue_cents DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J08\", \"join_aggregation\",\n        \"Which five track IDs sold the most units? Break ties by track ID.\",\n        \"\"\"SELECT t.TrackId, SUM(l.Quantity) AS units_sold\n           FROM Track AS t INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           GROUP BY t.TrackId ORDER BY units_sold DESC, t.TrackId LIMIT 5\"\"\", True),\n    Case(\"J09\", \"join_aggregation\",\n        \"How many catalog tracks have no invoice line?\",\n        \"\"\"SELECT COUNT(*) AS unsold_tracks\n           FROM Track AS t LEFT JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           WHERE l.InvoiceLineId IS NULL\"\"\"),\n    Case(\"J10\", \"join_aggregation\",\n        \"Which customer IDs have at least eight invoices? List by customer ID.\",\n        \"\"\"SELECT c.CustomerId, COUNT(i.InvoiceId) AS invoice_count\n           FROM Customer AS c INNER JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           GROUP BY c.CustomerId HAVING COUNT(i.InvoiceId) >= 8 ORDER BY c.CustomerId\"\"\", True),\n    Case(\"J11\", \"join_aggregation\",\n        \"How many invoice totals differ from their summed line revenue in cents?\",\n        \"\"\"SELECT COUNT(*) AS mismatch_count FROM (\n           SELECT i.InvoiceId FROM Invoice AS i INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           GROUP BY i.InvoiceId, i.Total\n           HAVING CAST(ROUND(i.Total * 100) AS INTEGER) != SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity))\"\"\"),\n    Case(\"J12\", \"join_aggregation\",\n        \"How many customers are assigned to each employee? List by employee ID.\",\n        \"\"\"SELECT e.EmployeeId, COUNT(c.CustomerId) AS customer_count\n           FROM Employee AS e LEFT JOIN Customer AS c ON e.EmployeeId = c.SupportRepId\n           GROUP BY e.EmployeeId ORDER BY e.EmployeeId\"\"\", True),\n    Case(\"T01\", \"time_comparison\",\n        \"Compare invoice counts for the dataset's latest calendar year and previous year, ordered by year.\",\n        \"\"\"SELECT strftime('%Y', InvoiceDate) AS year, COUNT(*) AS invoice_count\n           FROM Invoice WHERE strftime('%Y', InvoiceDate) IN\n           (strftime('%Y', :latest_date), strftime('%Y', date(:latest_date, '-1 year')))\n           GROUP BY year ORDER BY year\"\"\", True),\n",
      "highlight": [
        [
          115,
          120
        ]
      ],
      "goal": "Compare latest and previous calendar year invoice counts",
      "mentor": [
        "Use the bound latest invoice date to select two calendar years without depending on today's clock. Keep the human question beside its reference statement so we can execute it and check the resulting rows."
      ],
      "check": "What is :latest_date?",
      "links": [
        30
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:55"
    },
    {
      "id": 56,
      "title": "Compare revenue across two calendar years",
      "phase": "Define time and clarification cases",
      "path": "src/chinook_gold/cases.py",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n\nCASES: tuple[Case, ...] = (\n    Case(\"S01\", \"single_table\",\n        \"How many tracks are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\"\"\"),\n    Case(\"S02\", \"single_table\",\n        \"How many customer records are there?\",\n        \"\"\"SELECT COUNT(*) AS customer_count FROM Customer\"\"\"),\n    Case(\"S03\", \"single_table\",\n        \"List the first five genres by genre ID.\",\n        \"\"\"SELECT GenreId, Name FROM Genre\n           ORDER BY GenreId LIMIT 5\"\"\", True),\n    Case(\"S04\", \"single_table\",\n        \"List the five latest invoice IDs and dates, newest first; break ties by ID.\",\n        \"\"\"SELECT InvoiceId, date(InvoiceDate) AS invoice_date FROM Invoice\n           ORDER BY InvoiceDate DESC, InvoiceId LIMIT 5\"\"\", True),\n    Case(\"S05\", \"single_table\",\n        \"How many tracks last more than ten minutes?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\n           WHERE Milliseconds > 600000\"\"\"),\n    Case(\"S06\", \"single_table\",\n        \"How many distinct known customer countries exist?\",\n        \"\"\"SELECT COUNT(DISTINCT Country) AS country_count FROM Customer\"\"\"),\n    Case(\"S07\", \"single_table\",\n        \"How many tracks have no composer value?\",\n        \"\"\"SELECT COUNT(*) AS missing_composer_count FROM Track\n           WHERE Composer IS NULL\"\"\"),\n    Case(\"S08\", \"single_table\",\n        \"How many invoices have Canada as their billing country?\",\n        \"\"\"SELECT COUNT(*) AS invoice_count FROM Invoice\n           WHERE BillingCountry = 'Canada'\"\"\"),\n    Case(\"S09\", \"single_table\",\n        \"How many albums are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS album_count FROM Album\"\"\"),\n    Case(\"S10\", \"single_table\",\n        \"What is the sum of billed invoice totals in integer cents?\",\n        \"\"\"SELECT SUM(CAST(ROUND(Total * 100) AS INTEGER)) AS billed_cents\n           FROM Invoice\"\"\"),\n    Case(\"J01\", \"join_aggregation\",\n        \"Which five customer countries have the most customers? Break ties alphabetically.\",\n        \"\"\"SELECT Country, COUNT(*) AS customer_count FROM Customer\n           GROUP BY Country ORDER BY customer_count DESC, Country LIMIT 5\"\"\", True),\n    Case(\"J02\", \"join_aggregation\",\n        \"Which five genres contain the most tracks? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, COUNT(t.TrackId) AS track_count\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           GROUP BY g.GenreId, g.Name ORDER BY track_count DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J03\", \"join_aggregation\",\n        \"Which five artist IDs have the most albums? Break ties by ID.\",\n        \"\"\"SELECT a.ArtistId, COUNT(al.AlbumId) AS album_count\n           FROM Artist AS a INNER JOIN Album AS al ON a.ArtistId = al.ArtistId\n           GROUP BY a.ArtistId ORDER BY album_count DESC, a.ArtistId LIMIT 5\"\"\", True),\n    Case(\"J04\", \"join_aggregation\",\n        \"How many tracks belong to each media type? List by media type ID.\",\n        \"\"\"SELECT m.Name AS media_type, COUNT(t.TrackId) AS track_count\n           FROM MediaType AS m LEFT JOIN Track AS t ON m.MediaTypeId = t.MediaTypeId\n           GROUP BY m.MediaTypeId, m.Name ORDER BY m.MediaTypeId\"\"\", True),\n    Case(\"J05\", \"join_aggregation\",\n        \"Which five customer IDs have the most invoices? Break ties by ID.\",\n        \"\"\"SELECT c.CustomerId, COUNT(i.InvoiceId) AS invoice_count\n           FROM Customer AS c LEFT JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           GROUP BY c.CustomerId ORDER BY invoice_count DESC, c.CustomerId LIMIT 5\"\"\", True),\n    Case(\"J06\", \"join_aggregation\",\n        \"Which five customer countries generate the highest line revenue in cents? Break ties alphabetically.\",\n        \"\"\"SELECT c.Country, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Customer AS c INNER JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           GROUP BY c.Country ORDER BY revenue_cents DESC, c.Country LIMIT 5\"\"\", True),\n    Case(\"J07\", \"join_aggregation\",\n        \"Which five genres generate the most line revenue in cents? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           GROUP BY g.GenreId, g.Name ORDER BY revenue_cents DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J08\", \"join_aggregation\",\n        \"Which five track IDs sold the most units? Break ties by track ID.\",\n        \"\"\"SELECT t.TrackId, SUM(l.Quantity) AS units_sold\n           FROM Track AS t INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           GROUP BY t.TrackId ORDER BY units_sold DESC, t.TrackId LIMIT 5\"\"\", True),\n    Case(\"J09\", \"join_aggregation\",\n        \"How many catalog tracks have no invoice line?\",\n        \"\"\"SELECT COUNT(*) AS unsold_tracks\n           FROM Track AS t LEFT JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           WHERE l.InvoiceLineId IS NULL\"\"\"),\n    Case(\"J10\", \"join_aggregation\",\n        \"Which customer IDs have at least eight invoices? List by customer ID.\",\n        \"\"\"SELECT c.CustomerId, COUNT(i.InvoiceId) AS invoice_count\n           FROM Customer AS c INNER JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           GROUP BY c.CustomerId HAVING COUNT(i.InvoiceId) >= 8 ORDER BY c.CustomerId\"\"\", True),\n    Case(\"J11\", \"join_aggregation\",\n        \"How many invoice totals differ from their summed line revenue in cents?\",\n        \"\"\"SELECT COUNT(*) AS mismatch_count FROM (\n           SELECT i.InvoiceId FROM Invoice AS i INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           GROUP BY i.InvoiceId, i.Total\n           HAVING CAST(ROUND(i.Total * 100) AS INTEGER) != SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity))\"\"\"),\n    Case(\"J12\", \"join_aggregation\",\n        \"How many customers are assigned to each employee? List by employee ID.\",\n        \"\"\"SELECT e.EmployeeId, COUNT(c.CustomerId) AS customer_count\n           FROM Employee AS e LEFT JOIN Customer AS c ON e.EmployeeId = c.SupportRepId\n           GROUP BY e.EmployeeId ORDER BY e.EmployeeId\"\"\", True),\n    Case(\"T01\", \"time_comparison\",\n        \"Compare invoice counts for the dataset's latest calendar year and previous year, ordered by year.\",\n        \"\"\"SELECT strftime('%Y', InvoiceDate) AS year, COUNT(*) AS invoice_count\n           FROM Invoice WHERE strftime('%Y', InvoiceDate) IN\n           (strftime('%Y', :latest_date), strftime('%Y', date(:latest_date, '-1 year')))\n           GROUP BY year ORDER BY year\"\"\", True),\n    Case(\"T02\", \"time_comparison\",\n        \"Compare line revenue in cents for the dataset's latest and previous calendar years, ordered by year.\",\n        \"\"\"SELECT strftime('%Y', i.InvoiceDate) AS year, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Invoice AS i INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           WHERE strftime('%Y', i.InvoiceDate) IN (strftime('%Y', :latest_date), strftime('%Y', date(:latest_date, '-1 year')))\n           GROUP BY year ORDER BY year\"\"\", True),\n",
      "highlight": [
        [
          121,
          126
        ]
      ],
      "goal": "Compare revenue across two calendar years",
      "mentor": [
        "Apply the same anchored year comparison to revenue, joining invoices and line items instead of counting invoices. Keep the human question beside its reference statement so we can execute it and check the resulting rows."
      ],
      "check": "Where does the year come from in this query?",
      "links": [
        30
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:56"
    },
    {
      "id": 57,
      "title": "Compare latest and preceding calendar months",
      "phase": "Define time and clarification cases",
      "path": "src/chinook_gold/cases.py",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n\nCASES: tuple[Case, ...] = (\n    Case(\"S01\", \"single_table\",\n        \"How many tracks are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\"\"\"),\n    Case(\"S02\", \"single_table\",\n        \"How many customer records are there?\",\n        \"\"\"SELECT COUNT(*) AS customer_count FROM Customer\"\"\"),\n    Case(\"S03\", \"single_table\",\n        \"List the first five genres by genre ID.\",\n        \"\"\"SELECT GenreId, Name FROM Genre\n           ORDER BY GenreId LIMIT 5\"\"\", True),\n    Case(\"S04\", \"single_table\",\n        \"List the five latest invoice IDs and dates, newest first; break ties by ID.\",\n        \"\"\"SELECT InvoiceId, date(InvoiceDate) AS invoice_date FROM Invoice\n           ORDER BY InvoiceDate DESC, InvoiceId LIMIT 5\"\"\", True),\n    Case(\"S05\", \"single_table\",\n        \"How many tracks last more than ten minutes?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\n           WHERE Milliseconds > 600000\"\"\"),\n    Case(\"S06\", \"single_table\",\n        \"How many distinct known customer countries exist?\",\n        \"\"\"SELECT COUNT(DISTINCT Country) AS country_count FROM Customer\"\"\"),\n    Case(\"S07\", \"single_table\",\n        \"How many tracks have no composer value?\",\n        \"\"\"SELECT COUNT(*) AS missing_composer_count FROM Track\n           WHERE Composer IS NULL\"\"\"),\n    Case(\"S08\", \"single_table\",\n        \"How many invoices have Canada as their billing country?\",\n        \"\"\"SELECT COUNT(*) AS invoice_count FROM Invoice\n           WHERE BillingCountry = 'Canada'\"\"\"),\n    Case(\"S09\", \"single_table\",\n        \"How many albums are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS album_count FROM Album\"\"\"),\n    Case(\"S10\", \"single_table\",\n        \"What is the sum of billed invoice totals in integer cents?\",\n        \"\"\"SELECT SUM(CAST(ROUND(Total * 100) AS INTEGER)) AS billed_cents\n           FROM Invoice\"\"\"),\n    Case(\"J01\", \"join_aggregation\",\n        \"Which five customer countries have the most customers? Break ties alphabetically.\",\n        \"\"\"SELECT Country, COUNT(*) AS customer_count FROM Customer\n           GROUP BY Country ORDER BY customer_count DESC, Country LIMIT 5\"\"\", True),\n    Case(\"J02\", \"join_aggregation\",\n        \"Which five genres contain the most tracks? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, COUNT(t.TrackId) AS track_count\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           GROUP BY g.GenreId, g.Name ORDER BY track_count DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J03\", \"join_aggregation\",\n        \"Which five artist IDs have the most albums? Break ties by ID.\",\n        \"\"\"SELECT a.ArtistId, COUNT(al.AlbumId) AS album_count\n           FROM Artist AS a INNER JOIN Album AS al ON a.ArtistId = al.ArtistId\n           GROUP BY a.ArtistId ORDER BY album_count DESC, a.ArtistId LIMIT 5\"\"\", True),\n    Case(\"J04\", \"join_aggregation\",\n        \"How many tracks belong to each media type? List by media type ID.\",\n        \"\"\"SELECT m.Name AS media_type, COUNT(t.TrackId) AS track_count\n           FROM MediaType AS m LEFT JOIN Track AS t ON m.MediaTypeId = t.MediaTypeId\n           GROUP BY m.MediaTypeId, m.Name ORDER BY m.MediaTypeId\"\"\", True),\n    Case(\"J05\", \"join_aggregation\",\n        \"Which five customer IDs have the most invoices? Break ties by ID.\",\n        \"\"\"SELECT c.CustomerId, COUNT(i.InvoiceId) AS invoice_count\n           FROM Customer AS c LEFT JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           GROUP BY c.CustomerId ORDER BY invoice_count DESC, c.CustomerId LIMIT 5\"\"\", True),\n    Case(\"J06\", \"join_aggregation\",\n        \"Which five customer countries generate the highest line revenue in cents? Break ties alphabetically.\",\n        \"\"\"SELECT c.Country, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Customer AS c INNER JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           GROUP BY c.Country ORDER BY revenue_cents DESC, c.Country LIMIT 5\"\"\", True),\n    Case(\"J07\", \"join_aggregation\",\n        \"Which five genres generate the most line revenue in cents? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           GROUP BY g.GenreId, g.Name ORDER BY revenue_cents DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J08\", \"join_aggregation\",\n        \"Which five track IDs sold the most units? Break ties by track ID.\",\n        \"\"\"SELECT t.TrackId, SUM(l.Quantity) AS units_sold\n           FROM Track AS t INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           GROUP BY t.TrackId ORDER BY units_sold DESC, t.TrackId LIMIT 5\"\"\", True),\n    Case(\"J09\", \"join_aggregation\",\n        \"How many catalog tracks have no invoice line?\",\n        \"\"\"SELECT COUNT(*) AS unsold_tracks\n           FROM Track AS t LEFT JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           WHERE l.InvoiceLineId IS NULL\"\"\"),\n    Case(\"J10\", \"join_aggregation\",\n        \"Which customer IDs have at least eight invoices? List by customer ID.\",\n        \"\"\"SELECT c.CustomerId, COUNT(i.InvoiceId) AS invoice_count\n           FROM Customer AS c INNER JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           GROUP BY c.CustomerId HAVING COUNT(i.InvoiceId) >= 8 ORDER BY c.CustomerId\"\"\", True),\n    Case(\"J11\", \"join_aggregation\",\n        \"How many invoice totals differ from their summed line revenue in cents?\",\n        \"\"\"SELECT COUNT(*) AS mismatch_count FROM (\n           SELECT i.InvoiceId FROM Invoice AS i INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           GROUP BY i.InvoiceId, i.Total\n           HAVING CAST(ROUND(i.Total * 100) AS INTEGER) != SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity))\"\"\"),\n    Case(\"J12\", \"join_aggregation\",\n        \"How many customers are assigned to each employee? List by employee ID.\",\n        \"\"\"SELECT e.EmployeeId, COUNT(c.CustomerId) AS customer_count\n           FROM Employee AS e LEFT JOIN Customer AS c ON e.EmployeeId = c.SupportRepId\n           GROUP BY e.EmployeeId ORDER BY e.EmployeeId\"\"\", True),\n    Case(\"T01\", \"time_comparison\",\n        \"Compare invoice counts for the dataset's latest calendar year and previous year, ordered by year.\",\n        \"\"\"SELECT strftime('%Y', InvoiceDate) AS year, COUNT(*) AS invoice_count\n           FROM Invoice WHERE strftime('%Y', InvoiceDate) IN\n           (strftime('%Y', :latest_date), strftime('%Y', date(:latest_date, '-1 year')))\n           GROUP BY year ORDER BY year\"\"\", True),\n    Case(\"T02\", \"time_comparison\",\n        \"Compare line revenue in cents for the dataset's latest and previous calendar years, ordered by year.\",\n        \"\"\"SELECT strftime('%Y', i.InvoiceDate) AS year, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Invoice AS i INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           WHERE strftime('%Y', i.InvoiceDate) IN (strftime('%Y', :latest_date), strftime('%Y', date(:latest_date, '-1 year')))\n           GROUP BY year ORDER BY year\"\"\", True),\n    Case(\"T03\", \"time_comparison\",\n        \"Compare invoice counts for the latest and preceding calendar months in the data, ordered by month.\",\n        \"\"\"SELECT strftime('%Y-%m', InvoiceDate) AS month, COUNT(*) AS invoice_count\n           FROM Invoice WHERE date(InvoiceDate) >= date(:latest_date, 'start of month', '-1 month')\n           AND date(InvoiceDate) < date(:latest_date, 'start of month', '+1 month')\n           GROUP BY month ORDER BY month\"\"\", True),\n",
      "highlight": [
        [
          127,
          132
        ]
      ],
      "goal": "Compare latest and preceding calendar months",
      "mentor": [
        "Use month boundaries derived from the anchor to compare consecutive months rather than fixed month literals. Keep the human question beside its reference statement so we can execute it and check the resulting rows."
      ],
      "check": "Why use an exclusive next-month boundary?",
      "links": [
        30
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:57"
    },
    {
      "id": 58,
      "title": "Compare genre revenue in the latest year against the prior year",
      "phase": "Define time and clarification cases",
      "path": "src/chinook_gold/cases.py",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n\nCASES: tuple[Case, ...] = (\n    Case(\"S01\", \"single_table\",\n        \"How many tracks are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\"\"\"),\n    Case(\"S02\", \"single_table\",\n        \"How many customer records are there?\",\n        \"\"\"SELECT COUNT(*) AS customer_count FROM Customer\"\"\"),\n    Case(\"S03\", \"single_table\",\n        \"List the first five genres by genre ID.\",\n        \"\"\"SELECT GenreId, Name FROM Genre\n           ORDER BY GenreId LIMIT 5\"\"\", True),\n    Case(\"S04\", \"single_table\",\n        \"List the five latest invoice IDs and dates, newest first; break ties by ID.\",\n        \"\"\"SELECT InvoiceId, date(InvoiceDate) AS invoice_date FROM Invoice\n           ORDER BY InvoiceDate DESC, InvoiceId LIMIT 5\"\"\", True),\n    Case(\"S05\", \"single_table\",\n        \"How many tracks last more than ten minutes?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\n           WHERE Milliseconds > 600000\"\"\"),\n    Case(\"S06\", \"single_table\",\n        \"How many distinct known customer countries exist?\",\n        \"\"\"SELECT COUNT(DISTINCT Country) AS country_count FROM Customer\"\"\"),\n    Case(\"S07\", \"single_table\",\n        \"How many tracks have no composer value?\",\n        \"\"\"SELECT COUNT(*) AS missing_composer_count FROM Track\n           WHERE Composer IS NULL\"\"\"),\n    Case(\"S08\", \"single_table\",\n        \"How many invoices have Canada as their billing country?\",\n        \"\"\"SELECT COUNT(*) AS invoice_count FROM Invoice\n           WHERE BillingCountry = 'Canada'\"\"\"),\n    Case(\"S09\", \"single_table\",\n        \"How many albums are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS album_count FROM Album\"\"\"),\n    Case(\"S10\", \"single_table\",\n        \"What is the sum of billed invoice totals in integer cents?\",\n        \"\"\"SELECT SUM(CAST(ROUND(Total * 100) AS INTEGER)) AS billed_cents\n           FROM Invoice\"\"\"),\n    Case(\"J01\", \"join_aggregation\",\n        \"Which five customer countries have the most customers? Break ties alphabetically.\",\n        \"\"\"SELECT Country, COUNT(*) AS customer_count FROM Customer\n           GROUP BY Country ORDER BY customer_count DESC, Country LIMIT 5\"\"\", True),\n    Case(\"J02\", \"join_aggregation\",\n        \"Which five genres contain the most tracks? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, COUNT(t.TrackId) AS track_count\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           GROUP BY g.GenreId, g.Name ORDER BY track_count DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J03\", \"join_aggregation\",\n        \"Which five artist IDs have the most albums? Break ties by ID.\",\n        \"\"\"SELECT a.ArtistId, COUNT(al.AlbumId) AS album_count\n           FROM Artist AS a INNER JOIN Album AS al ON a.ArtistId = al.ArtistId\n           GROUP BY a.ArtistId ORDER BY album_count DESC, a.ArtistId LIMIT 5\"\"\", True),\n    Case(\"J04\", \"join_aggregation\",\n        \"How many tracks belong to each media type? List by media type ID.\",\n        \"\"\"SELECT m.Name AS media_type, COUNT(t.TrackId) AS track_count\n           FROM MediaType AS m LEFT JOIN Track AS t ON m.MediaTypeId = t.MediaTypeId\n           GROUP BY m.MediaTypeId, m.Name ORDER BY m.MediaTypeId\"\"\", True),\n    Case(\"J05\", \"join_aggregation\",\n        \"Which five customer IDs have the most invoices? Break ties by ID.\",\n        \"\"\"SELECT c.CustomerId, COUNT(i.InvoiceId) AS invoice_count\n           FROM Customer AS c LEFT JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           GROUP BY c.CustomerId ORDER BY invoice_count DESC, c.CustomerId LIMIT 5\"\"\", True),\n    Case(\"J06\", \"join_aggregation\",\n        \"Which five customer countries generate the highest line revenue in cents? Break ties alphabetically.\",\n        \"\"\"SELECT c.Country, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Customer AS c INNER JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           GROUP BY c.Country ORDER BY revenue_cents DESC, c.Country LIMIT 5\"\"\", True),\n    Case(\"J07\", \"join_aggregation\",\n        \"Which five genres generate the most line revenue in cents? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           GROUP BY g.GenreId, g.Name ORDER BY revenue_cents DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J08\", \"join_aggregation\",\n        \"Which five track IDs sold the most units? Break ties by track ID.\",\n        \"\"\"SELECT t.TrackId, SUM(l.Quantity) AS units_sold\n           FROM Track AS t INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           GROUP BY t.TrackId ORDER BY units_sold DESC, t.TrackId LIMIT 5\"\"\", True),\n    Case(\"J09\", \"join_aggregation\",\n        \"How many catalog tracks have no invoice line?\",\n        \"\"\"SELECT COUNT(*) AS unsold_tracks\n           FROM Track AS t LEFT JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           WHERE l.InvoiceLineId IS NULL\"\"\"),\n    Case(\"J10\", \"join_aggregation\",\n        \"Which customer IDs have at least eight invoices? List by customer ID.\",\n        \"\"\"SELECT c.CustomerId, COUNT(i.InvoiceId) AS invoice_count\n           FROM Customer AS c INNER JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           GROUP BY c.CustomerId HAVING COUNT(i.InvoiceId) >= 8 ORDER BY c.CustomerId\"\"\", True),\n    Case(\"J11\", \"join_aggregation\",\n        \"How many invoice totals differ from their summed line revenue in cents?\",\n        \"\"\"SELECT COUNT(*) AS mismatch_count FROM (\n           SELECT i.InvoiceId FROM Invoice AS i INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           GROUP BY i.InvoiceId, i.Total\n           HAVING CAST(ROUND(i.Total * 100) AS INTEGER) != SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity))\"\"\"),\n    Case(\"J12\", \"join_aggregation\",\n        \"How many customers are assigned to each employee? List by employee ID.\",\n        \"\"\"SELECT e.EmployeeId, COUNT(c.CustomerId) AS customer_count\n           FROM Employee AS e LEFT JOIN Customer AS c ON e.EmployeeId = c.SupportRepId\n           GROUP BY e.EmployeeId ORDER BY e.EmployeeId\"\"\", True),\n    Case(\"T01\", \"time_comparison\",\n        \"Compare invoice counts for the dataset's latest calendar year and previous year, ordered by year.\",\n        \"\"\"SELECT strftime('%Y', InvoiceDate) AS year, COUNT(*) AS invoice_count\n           FROM Invoice WHERE strftime('%Y', InvoiceDate) IN\n           (strftime('%Y', :latest_date), strftime('%Y', date(:latest_date, '-1 year')))\n           GROUP BY year ORDER BY year\"\"\", True),\n    Case(\"T02\", \"time_comparison\",\n        \"Compare line revenue in cents for the dataset's latest and previous calendar years, ordered by year.\",\n        \"\"\"SELECT strftime('%Y', i.InvoiceDate) AS year, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Invoice AS i INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           WHERE strftime('%Y', i.InvoiceDate) IN (strftime('%Y', :latest_date), strftime('%Y', date(:latest_date, '-1 year')))\n           GROUP BY year ORDER BY year\"\"\", True),\n    Case(\"T03\", \"time_comparison\",\n        \"Compare invoice counts for the latest and preceding calendar months in the data, ordered by month.\",\n        \"\"\"SELECT strftime('%Y-%m', InvoiceDate) AS month, COUNT(*) AS invoice_count\n           FROM Invoice WHERE date(InvoiceDate) >= date(:latest_date, 'start of month', '-1 month')\n           AND date(InvoiceDate) < date(:latest_date, 'start of month', '+1 month')\n           GROUP BY month ORDER BY month\"\"\", True),\n    Case(\"T04\", \"time_comparison\",\n        \"Which five genres led line revenue in the latest calendar year, with prior-year cents for comparison? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre,\n           SUM(CASE WHEN strftime('%Y', i.InvoiceDate) = strftime('%Y', :latest_date) THEN CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity ELSE 0 END) AS latest_cents,\n           SUM(CASE WHEN strftime('%Y', i.InvoiceDate) = strftime('%Y', date(:latest_date, '-1 year')) THEN CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity ELSE 0 END) AS previous_cents\n           FROM Genre AS g JOIN Track AS t ON g.GenreId = t.GenreId\n           JOIN InvoiceLine AS l ON t.TrackId = l.TrackId JOIN Invoice AS i ON l.InvoiceId = i.InvoiceId\n           GROUP BY g.GenreId, g.Name ORDER BY latest_cents DESC, genre LIMIT 5\"\"\", True),\n",
      "highlight": [
        [
          133,
          140
        ]
      ],
      "goal": "Compare genre revenue in the latest year against the prior year",
      "mentor": [
        "Use conditional sums to compare each genre across two years while ranking by the latest year's revenue. Keep the human question beside its reference statement so we can execute it and check the resulting rows."
      ],
      "check": "What does CASE WHEN contribute to each SUM?",
      "links": [
        30
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:58"
    },
    {
      "id": 59,
      "title": "Compare active customer counts across twelve-month windows",
      "phase": "Define time and clarification cases",
      "path": "src/chinook_gold/cases.py",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n\nCASES: tuple[Case, ...] = (\n    Case(\"S01\", \"single_table\",\n        \"How many tracks are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\"\"\"),\n    Case(\"S02\", \"single_table\",\n        \"How many customer records are there?\",\n        \"\"\"SELECT COUNT(*) AS customer_count FROM Customer\"\"\"),\n    Case(\"S03\", \"single_table\",\n        \"List the first five genres by genre ID.\",\n        \"\"\"SELECT GenreId, Name FROM Genre\n           ORDER BY GenreId LIMIT 5\"\"\", True),\n    Case(\"S04\", \"single_table\",\n        \"List the five latest invoice IDs and dates, newest first; break ties by ID.\",\n        \"\"\"SELECT InvoiceId, date(InvoiceDate) AS invoice_date FROM Invoice\n           ORDER BY InvoiceDate DESC, InvoiceId LIMIT 5\"\"\", True),\n    Case(\"S05\", \"single_table\",\n        \"How many tracks last more than ten minutes?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\n           WHERE Milliseconds > 600000\"\"\"),\n    Case(\"S06\", \"single_table\",\n        \"How many distinct known customer countries exist?\",\n        \"\"\"SELECT COUNT(DISTINCT Country) AS country_count FROM Customer\"\"\"),\n    Case(\"S07\", \"single_table\",\n        \"How many tracks have no composer value?\",\n        \"\"\"SELECT COUNT(*) AS missing_composer_count FROM Track\n           WHERE Composer IS NULL\"\"\"),\n    Case(\"S08\", \"single_table\",\n        \"How many invoices have Canada as their billing country?\",\n        \"\"\"SELECT COUNT(*) AS invoice_count FROM Invoice\n           WHERE BillingCountry = 'Canada'\"\"\"),\n    Case(\"S09\", \"single_table\",\n        \"How many albums are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS album_count FROM Album\"\"\"),\n    Case(\"S10\", \"single_table\",\n        \"What is the sum of billed invoice totals in integer cents?\",\n        \"\"\"SELECT SUM(CAST(ROUND(Total * 100) AS INTEGER)) AS billed_cents\n           FROM Invoice\"\"\"),\n    Case(\"J01\", \"join_aggregation\",\n        \"Which five customer countries have the most customers? Break ties alphabetically.\",\n        \"\"\"SELECT Country, COUNT(*) AS customer_count FROM Customer\n           GROUP BY Country ORDER BY customer_count DESC, Country LIMIT 5\"\"\", True),\n    Case(\"J02\", \"join_aggregation\",\n        \"Which five genres contain the most tracks? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, COUNT(t.TrackId) AS track_count\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           GROUP BY g.GenreId, g.Name ORDER BY track_count DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J03\", \"join_aggregation\",\n        \"Which five artist IDs have the most albums? Break ties by ID.\",\n        \"\"\"SELECT a.ArtistId, COUNT(al.AlbumId) AS album_count\n           FROM Artist AS a INNER JOIN Album AS al ON a.ArtistId = al.ArtistId\n           GROUP BY a.ArtistId ORDER BY album_count DESC, a.ArtistId LIMIT 5\"\"\", True),\n    Case(\"J04\", \"join_aggregation\",\n        \"How many tracks belong to each media type? List by media type ID.\",\n        \"\"\"SELECT m.Name AS media_type, COUNT(t.TrackId) AS track_count\n           FROM MediaType AS m LEFT JOIN Track AS t ON m.MediaTypeId = t.MediaTypeId\n           GROUP BY m.MediaTypeId, m.Name ORDER BY m.MediaTypeId\"\"\", True),\n    Case(\"J05\", \"join_aggregation\",\n        \"Which five customer IDs have the most invoices? Break ties by ID.\",\n        \"\"\"SELECT c.CustomerId, COUNT(i.InvoiceId) AS invoice_count\n           FROM Customer AS c LEFT JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           GROUP BY c.CustomerId ORDER BY invoice_count DESC, c.CustomerId LIMIT 5\"\"\", True),\n    Case(\"J06\", \"join_aggregation\",\n        \"Which five customer countries generate the highest line revenue in cents? Break ties alphabetically.\",\n        \"\"\"SELECT c.Country, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Customer AS c INNER JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           GROUP BY c.Country ORDER BY revenue_cents DESC, c.Country LIMIT 5\"\"\", True),\n    Case(\"J07\", \"join_aggregation\",\n        \"Which five genres generate the most line revenue in cents? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           GROUP BY g.GenreId, g.Name ORDER BY revenue_cents DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J08\", \"join_aggregation\",\n        \"Which five track IDs sold the most units? Break ties by track ID.\",\n        \"\"\"SELECT t.TrackId, SUM(l.Quantity) AS units_sold\n           FROM Track AS t INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           GROUP BY t.TrackId ORDER BY units_sold DESC, t.TrackId LIMIT 5\"\"\", True),\n    Case(\"J09\", \"join_aggregation\",\n        \"How many catalog tracks have no invoice line?\",\n        \"\"\"SELECT COUNT(*) AS unsold_tracks\n           FROM Track AS t LEFT JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           WHERE l.InvoiceLineId IS NULL\"\"\"),\n    Case(\"J10\", \"join_aggregation\",\n        \"Which customer IDs have at least eight invoices? List by customer ID.\",\n        \"\"\"SELECT c.CustomerId, COUNT(i.InvoiceId) AS invoice_count\n           FROM Customer AS c INNER JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           GROUP BY c.CustomerId HAVING COUNT(i.InvoiceId) >= 8 ORDER BY c.CustomerId\"\"\", True),\n    Case(\"J11\", \"join_aggregation\",\n        \"How many invoice totals differ from their summed line revenue in cents?\",\n        \"\"\"SELECT COUNT(*) AS mismatch_count FROM (\n           SELECT i.InvoiceId FROM Invoice AS i INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           GROUP BY i.InvoiceId, i.Total\n           HAVING CAST(ROUND(i.Total * 100) AS INTEGER) != SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity))\"\"\"),\n    Case(\"J12\", \"join_aggregation\",\n        \"How many customers are assigned to each employee? List by employee ID.\",\n        \"\"\"SELECT e.EmployeeId, COUNT(c.CustomerId) AS customer_count\n           FROM Employee AS e LEFT JOIN Customer AS c ON e.EmployeeId = c.SupportRepId\n           GROUP BY e.EmployeeId ORDER BY e.EmployeeId\"\"\", True),\n    Case(\"T01\", \"time_comparison\",\n        \"Compare invoice counts for the dataset's latest calendar year and previous year, ordered by year.\",\n        \"\"\"SELECT strftime('%Y', InvoiceDate) AS year, COUNT(*) AS invoice_count\n           FROM Invoice WHERE strftime('%Y', InvoiceDate) IN\n           (strftime('%Y', :latest_date), strftime('%Y', date(:latest_date, '-1 year')))\n           GROUP BY year ORDER BY year\"\"\", True),\n    Case(\"T02\", \"time_comparison\",\n        \"Compare line revenue in cents for the dataset's latest and previous calendar years, ordered by year.\",\n        \"\"\"SELECT strftime('%Y', i.InvoiceDate) AS year, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Invoice AS i INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           WHERE strftime('%Y', i.InvoiceDate) IN (strftime('%Y', :latest_date), strftime('%Y', date(:latest_date, '-1 year')))\n           GROUP BY year ORDER BY year\"\"\", True),\n    Case(\"T03\", \"time_comparison\",\n        \"Compare invoice counts for the latest and preceding calendar months in the data, ordered by month.\",\n        \"\"\"SELECT strftime('%Y-%m', InvoiceDate) AS month, COUNT(*) AS invoice_count\n           FROM Invoice WHERE date(InvoiceDate) >= date(:latest_date, 'start of month', '-1 month')\n           AND date(InvoiceDate) < date(:latest_date, 'start of month', '+1 month')\n           GROUP BY month ORDER BY month\"\"\", True),\n    Case(\"T04\", \"time_comparison\",\n        \"Which five genres led line revenue in the latest calendar year, with prior-year cents for comparison? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre,\n           SUM(CASE WHEN strftime('%Y', i.InvoiceDate) = strftime('%Y', :latest_date) THEN CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity ELSE 0 END) AS latest_cents,\n           SUM(CASE WHEN strftime('%Y', i.InvoiceDate) = strftime('%Y', date(:latest_date, '-1 year')) THEN CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity ELSE 0 END) AS previous_cents\n           FROM Genre AS g JOIN Track AS t ON g.GenreId = t.GenreId\n           JOIN InvoiceLine AS l ON t.TrackId = l.TrackId JOIN Invoice AS i ON l.InvoiceId = i.InvoiceId\n           GROUP BY g.GenreId, g.Name ORDER BY latest_cents DESC, genre LIMIT 5\"\"\", True),\n    Case(\"T05\", \"time_comparison\",\n        \"Compare distinct purchasing customers in the latest 12-month window and preceding 12-month window, using dataset dates.\",\n        \"\"\"SELECT 'latest_12_months' AS period, COUNT(DISTINCT CustomerId) AS active_customers FROM Invoice\n           WHERE date(InvoiceDate) > date(:latest_date, '-12 months') AND date(InvoiceDate) <= date(:latest_date)\n           UNION ALL\n           SELECT 'previous_12_months', COUNT(DISTINCT CustomerId) FROM Invoice\n           WHERE date(InvoiceDate) > date(:latest_date, '-24 months') AND date(InvoiceDate) <= date(:latest_date, '-12 months')\"\"\"),\n",
      "highlight": [
        [
          141,
          147
        ]
      ],
      "goal": "Compare active customer counts across twelve-month windows",
      "mentor": [
        "Compare nonoverlapping trailing windows, counting each purchasing customer once rather than counting repeated invoice rows. Keep the human question beside its reference statement so we can execute it and check the resulting rows."
      ],
      "check": "Why use exclusive starts and inclusive ends?",
      "links": [
        30
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:59"
    },
    {
      "id": 60,
      "title": "Clarify what best customers means",
      "phase": "Define time and clarification cases",
      "path": "src/chinook_gold/cases.py",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n\nCASES: tuple[Case, ...] = (\n    Case(\"S01\", \"single_table\",\n        \"How many tracks are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\"\"\"),\n    Case(\"S02\", \"single_table\",\n        \"How many customer records are there?\",\n        \"\"\"SELECT COUNT(*) AS customer_count FROM Customer\"\"\"),\n    Case(\"S03\", \"single_table\",\n        \"List the first five genres by genre ID.\",\n        \"\"\"SELECT GenreId, Name FROM Genre\n           ORDER BY GenreId LIMIT 5\"\"\", True),\n    Case(\"S04\", \"single_table\",\n        \"List the five latest invoice IDs and dates, newest first; break ties by ID.\",\n        \"\"\"SELECT InvoiceId, date(InvoiceDate) AS invoice_date FROM Invoice\n           ORDER BY InvoiceDate DESC, InvoiceId LIMIT 5\"\"\", True),\n    Case(\"S05\", \"single_table\",\n        \"How many tracks last more than ten minutes?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\n           WHERE Milliseconds > 600000\"\"\"),\n    Case(\"S06\", \"single_table\",\n        \"How many distinct known customer countries exist?\",\n        \"\"\"SELECT COUNT(DISTINCT Country) AS country_count FROM Customer\"\"\"),\n    Case(\"S07\", \"single_table\",\n        \"How many tracks have no composer value?\",\n        \"\"\"SELECT COUNT(*) AS missing_composer_count FROM Track\n           WHERE Composer IS NULL\"\"\"),\n    Case(\"S08\", \"single_table\",\n        \"How many invoices have Canada as their billing country?\",\n        \"\"\"SELECT COUNT(*) AS invoice_count FROM Invoice\n           WHERE BillingCountry = 'Canada'\"\"\"),\n    Case(\"S09\", \"single_table\",\n        \"How many albums are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS album_count FROM Album\"\"\"),\n    Case(\"S10\", \"single_table\",\n        \"What is the sum of billed invoice totals in integer cents?\",\n        \"\"\"SELECT SUM(CAST(ROUND(Total * 100) AS INTEGER)) AS billed_cents\n           FROM Invoice\"\"\"),\n    Case(\"J01\", \"join_aggregation\",\n        \"Which five customer countries have the most customers? Break ties alphabetically.\",\n        \"\"\"SELECT Country, COUNT(*) AS customer_count FROM Customer\n           GROUP BY Country ORDER BY customer_count DESC, Country LIMIT 5\"\"\", True),\n    Case(\"J02\", \"join_aggregation\",\n        \"Which five genres contain the most tracks? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, COUNT(t.TrackId) AS track_count\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           GROUP BY g.GenreId, g.Name ORDER BY track_count DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J03\", \"join_aggregation\",\n        \"Which five artist IDs have the most albums? Break ties by ID.\",\n        \"\"\"SELECT a.ArtistId, COUNT(al.AlbumId) AS album_count\n           FROM Artist AS a INNER JOIN Album AS al ON a.ArtistId = al.ArtistId\n           GROUP BY a.ArtistId ORDER BY album_count DESC, a.ArtistId LIMIT 5\"\"\", True),\n    Case(\"J04\", \"join_aggregation\",\n        \"How many tracks belong to each media type? List by media type ID.\",\n        \"\"\"SELECT m.Name AS media_type, COUNT(t.TrackId) AS track_count\n           FROM MediaType AS m LEFT JOIN Track AS t ON m.MediaTypeId = t.MediaTypeId\n           GROUP BY m.MediaTypeId, m.Name ORDER BY m.MediaTypeId\"\"\", True),\n    Case(\"J05\", \"join_aggregation\",\n        \"Which five customer IDs have the most invoices? Break ties by ID.\",\n        \"\"\"SELECT c.CustomerId, COUNT(i.InvoiceId) AS invoice_count\n           FROM Customer AS c LEFT JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           GROUP BY c.CustomerId ORDER BY invoice_count DESC, c.CustomerId LIMIT 5\"\"\", True),\n    Case(\"J06\", \"join_aggregation\",\n        \"Which five customer countries generate the highest line revenue in cents? Break ties alphabetically.\",\n        \"\"\"SELECT c.Country, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Customer AS c INNER JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           GROUP BY c.Country ORDER BY revenue_cents DESC, c.Country LIMIT 5\"\"\", True),\n    Case(\"J07\", \"join_aggregation\",\n        \"Which five genres generate the most line revenue in cents? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           GROUP BY g.GenreId, g.Name ORDER BY revenue_cents DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J08\", \"join_aggregation\",\n        \"Which five track IDs sold the most units? Break ties by track ID.\",\n        \"\"\"SELECT t.TrackId, SUM(l.Quantity) AS units_sold\n           FROM Track AS t INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           GROUP BY t.TrackId ORDER BY units_sold DESC, t.TrackId LIMIT 5\"\"\", True),\n    Case(\"J09\", \"join_aggregation\",\n        \"How many catalog tracks have no invoice line?\",\n        \"\"\"SELECT COUNT(*) AS unsold_tracks\n           FROM Track AS t LEFT JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           WHERE l.InvoiceLineId IS NULL\"\"\"),\n    Case(\"J10\", \"join_aggregation\",\n        \"Which customer IDs have at least eight invoices? List by customer ID.\",\n        \"\"\"SELECT c.CustomerId, COUNT(i.InvoiceId) AS invoice_count\n           FROM Customer AS c INNER JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           GROUP BY c.CustomerId HAVING COUNT(i.InvoiceId) >= 8 ORDER BY c.CustomerId\"\"\", True),\n    Case(\"J11\", \"join_aggregation\",\n        \"How many invoice totals differ from their summed line revenue in cents?\",\n        \"\"\"SELECT COUNT(*) AS mismatch_count FROM (\n           SELECT i.InvoiceId FROM Invoice AS i INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           GROUP BY i.InvoiceId, i.Total\n           HAVING CAST(ROUND(i.Total * 100) AS INTEGER) != SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity))\"\"\"),\n    Case(\"J12\", \"join_aggregation\",\n        \"How many customers are assigned to each employee? List by employee ID.\",\n        \"\"\"SELECT e.EmployeeId, COUNT(c.CustomerId) AS customer_count\n           FROM Employee AS e LEFT JOIN Customer AS c ON e.EmployeeId = c.SupportRepId\n           GROUP BY e.EmployeeId ORDER BY e.EmployeeId\"\"\", True),\n    Case(\"T01\", \"time_comparison\",\n        \"Compare invoice counts for the dataset's latest calendar year and previous year, ordered by year.\",\n        \"\"\"SELECT strftime('%Y', InvoiceDate) AS year, COUNT(*) AS invoice_count\n           FROM Invoice WHERE strftime('%Y', InvoiceDate) IN\n           (strftime('%Y', :latest_date), strftime('%Y', date(:latest_date, '-1 year')))\n           GROUP BY year ORDER BY year\"\"\", True),\n    Case(\"T02\", \"time_comparison\",\n        \"Compare line revenue in cents for the dataset's latest and previous calendar years, ordered by year.\",\n        \"\"\"SELECT strftime('%Y', i.InvoiceDate) AS year, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Invoice AS i INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           WHERE strftime('%Y', i.InvoiceDate) IN (strftime('%Y', :latest_date), strftime('%Y', date(:latest_date, '-1 year')))\n           GROUP BY year ORDER BY year\"\"\", True),\n    Case(\"T03\", \"time_comparison\",\n        \"Compare invoice counts for the latest and preceding calendar months in the data, ordered by month.\",\n        \"\"\"SELECT strftime('%Y-%m', InvoiceDate) AS month, COUNT(*) AS invoice_count\n           FROM Invoice WHERE date(InvoiceDate) >= date(:latest_date, 'start of month', '-1 month')\n           AND date(InvoiceDate) < date(:latest_date, 'start of month', '+1 month')\n           GROUP BY month ORDER BY month\"\"\", True),\n    Case(\"T04\", \"time_comparison\",\n        \"Which five genres led line revenue in the latest calendar year, with prior-year cents for comparison? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre,\n           SUM(CASE WHEN strftime('%Y', i.InvoiceDate) = strftime('%Y', :latest_date) THEN CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity ELSE 0 END) AS latest_cents,\n           SUM(CASE WHEN strftime('%Y', i.InvoiceDate) = strftime('%Y', date(:latest_date, '-1 year')) THEN CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity ELSE 0 END) AS previous_cents\n           FROM Genre AS g JOIN Track AS t ON g.GenreId = t.GenreId\n           JOIN InvoiceLine AS l ON t.TrackId = l.TrackId JOIN Invoice AS i ON l.InvoiceId = i.InvoiceId\n           GROUP BY g.GenreId, g.Name ORDER BY latest_cents DESC, genre LIMIT 5\"\"\", True),\n    Case(\"T05\", \"time_comparison\",\n        \"Compare distinct purchasing customers in the latest 12-month window and preceding 12-month window, using dataset dates.\",\n        \"\"\"SELECT 'latest_12_months' AS period, COUNT(DISTINCT CustomerId) AS active_customers FROM Invoice\n           WHERE date(InvoiceDate) > date(:latest_date, '-12 months') AND date(InvoiceDate) <= date(:latest_date)\n           UNION ALL\n           SELECT 'previous_12_months', COUNT(DISTINCT CustomerId) FROM Invoice\n           WHERE date(InvoiceDate) > date(:latest_date, '-24 months') AND date(InvoiceDate) <= date(:latest_date, '-12 months')\"\"\"),\n    Case(\"A01\", \"ambiguous\", \"Who are our best customers?\", None, True,\n        clarification=\"Do you mean highest total line revenue or most invoices?\",\n        clarified_question=\"Which five customer IDs have the highest total line revenue in cents? Break ties by ID.\",\n        resolved_gold_sql=\"\"\"SELECT i.CustomerId, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Invoice AS i INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           GROUP BY i.CustomerId ORDER BY revenue_cents DESC, i.CustomerId LIMIT 5\"\"\"),\n",
      "highlight": [
        [
          148,
          153
        ]
      ],
      "goal": "Clarify what best customers means",
      "mentor": [
        "Best could mean spending or number of purchases, so avoid choosing a metric silently. Keep the original unresolved and record an explicitly clarified interpretation for later evaluation."
      ],
      "check": "Why is the initial gold SQL absent?",
      "links": [
        30,
        31
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:60"
    },
    {
      "id": 61,
      "title": "Clarify what makes a genre popular",
      "phase": "Define time and clarification cases",
      "path": "src/chinook_gold/cases.py",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n\nCASES: tuple[Case, ...] = (\n    Case(\"S01\", \"single_table\",\n        \"How many tracks are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\"\"\"),\n    Case(\"S02\", \"single_table\",\n        \"How many customer records are there?\",\n        \"\"\"SELECT COUNT(*) AS customer_count FROM Customer\"\"\"),\n    Case(\"S03\", \"single_table\",\n        \"List the first five genres by genre ID.\",\n        \"\"\"SELECT GenreId, Name FROM Genre\n           ORDER BY GenreId LIMIT 5\"\"\", True),\n    Case(\"S04\", \"single_table\",\n        \"List the five latest invoice IDs and dates, newest first; break ties by ID.\",\n        \"\"\"SELECT InvoiceId, date(InvoiceDate) AS invoice_date FROM Invoice\n           ORDER BY InvoiceDate DESC, InvoiceId LIMIT 5\"\"\", True),\n    Case(\"S05\", \"single_table\",\n        \"How many tracks last more than ten minutes?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\n           WHERE Milliseconds > 600000\"\"\"),\n    Case(\"S06\", \"single_table\",\n        \"How many distinct known customer countries exist?\",\n        \"\"\"SELECT COUNT(DISTINCT Country) AS country_count FROM Customer\"\"\"),\n    Case(\"S07\", \"single_table\",\n        \"How many tracks have no composer value?\",\n        \"\"\"SELECT COUNT(*) AS missing_composer_count FROM Track\n           WHERE Composer IS NULL\"\"\"),\n    Case(\"S08\", \"single_table\",\n        \"How many invoices have Canada as their billing country?\",\n        \"\"\"SELECT COUNT(*) AS invoice_count FROM Invoice\n           WHERE BillingCountry = 'Canada'\"\"\"),\n    Case(\"S09\", \"single_table\",\n        \"How many albums are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS album_count FROM Album\"\"\"),\n    Case(\"S10\", \"single_table\",\n        \"What is the sum of billed invoice totals in integer cents?\",\n        \"\"\"SELECT SUM(CAST(ROUND(Total * 100) AS INTEGER)) AS billed_cents\n           FROM Invoice\"\"\"),\n    Case(\"J01\", \"join_aggregation\",\n        \"Which five customer countries have the most customers? Break ties alphabetically.\",\n        \"\"\"SELECT Country, COUNT(*) AS customer_count FROM Customer\n           GROUP BY Country ORDER BY customer_count DESC, Country LIMIT 5\"\"\", True),\n    Case(\"J02\", \"join_aggregation\",\n        \"Which five genres contain the most tracks? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, COUNT(t.TrackId) AS track_count\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           GROUP BY g.GenreId, g.Name ORDER BY track_count DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J03\", \"join_aggregation\",\n        \"Which five artist IDs have the most albums? Break ties by ID.\",\n        \"\"\"SELECT a.ArtistId, COUNT(al.AlbumId) AS album_count\n           FROM Artist AS a INNER JOIN Album AS al ON a.ArtistId = al.ArtistId\n           GROUP BY a.ArtistId ORDER BY album_count DESC, a.ArtistId LIMIT 5\"\"\", True),\n    Case(\"J04\", \"join_aggregation\",\n        \"How many tracks belong to each media type? List by media type ID.\",\n        \"\"\"SELECT m.Name AS media_type, COUNT(t.TrackId) AS track_count\n           FROM MediaType AS m LEFT JOIN Track AS t ON m.MediaTypeId = t.MediaTypeId\n           GROUP BY m.MediaTypeId, m.Name ORDER BY m.MediaTypeId\"\"\", True),\n    Case(\"J05\", \"join_aggregation\",\n        \"Which five customer IDs have the most invoices? Break ties by ID.\",\n        \"\"\"SELECT c.CustomerId, COUNT(i.InvoiceId) AS invoice_count\n           FROM Customer AS c LEFT JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           GROUP BY c.CustomerId ORDER BY invoice_count DESC, c.CustomerId LIMIT 5\"\"\", True),\n    Case(\"J06\", \"join_aggregation\",\n        \"Which five customer countries generate the highest line revenue in cents? Break ties alphabetically.\",\n        \"\"\"SELECT c.Country, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Customer AS c INNER JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           GROUP BY c.Country ORDER BY revenue_cents DESC, c.Country LIMIT 5\"\"\", True),\n    Case(\"J07\", \"join_aggregation\",\n        \"Which five genres generate the most line revenue in cents? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           GROUP BY g.GenreId, g.Name ORDER BY revenue_cents DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J08\", \"join_aggregation\",\n        \"Which five track IDs sold the most units? Break ties by track ID.\",\n        \"\"\"SELECT t.TrackId, SUM(l.Quantity) AS units_sold\n           FROM Track AS t INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           GROUP BY t.TrackId ORDER BY units_sold DESC, t.TrackId LIMIT 5\"\"\", True),\n    Case(\"J09\", \"join_aggregation\",\n        \"How many catalog tracks have no invoice line?\",\n        \"\"\"SELECT COUNT(*) AS unsold_tracks\n           FROM Track AS t LEFT JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           WHERE l.InvoiceLineId IS NULL\"\"\"),\n    Case(\"J10\", \"join_aggregation\",\n        \"Which customer IDs have at least eight invoices? List by customer ID.\",\n        \"\"\"SELECT c.CustomerId, COUNT(i.InvoiceId) AS invoice_count\n           FROM Customer AS c INNER JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           GROUP BY c.CustomerId HAVING COUNT(i.InvoiceId) >= 8 ORDER BY c.CustomerId\"\"\", True),\n    Case(\"J11\", \"join_aggregation\",\n        \"How many invoice totals differ from their summed line revenue in cents?\",\n        \"\"\"SELECT COUNT(*) AS mismatch_count FROM (\n           SELECT i.InvoiceId FROM Invoice AS i INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           GROUP BY i.InvoiceId, i.Total\n           HAVING CAST(ROUND(i.Total * 100) AS INTEGER) != SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity))\"\"\"),\n    Case(\"J12\", \"join_aggregation\",\n        \"How many customers are assigned to each employee? List by employee ID.\",\n        \"\"\"SELECT e.EmployeeId, COUNT(c.CustomerId) AS customer_count\n           FROM Employee AS e LEFT JOIN Customer AS c ON e.EmployeeId = c.SupportRepId\n           GROUP BY e.EmployeeId ORDER BY e.EmployeeId\"\"\", True),\n    Case(\"T01\", \"time_comparison\",\n        \"Compare invoice counts for the dataset's latest calendar year and previous year, ordered by year.\",\n        \"\"\"SELECT strftime('%Y', InvoiceDate) AS year, COUNT(*) AS invoice_count\n           FROM Invoice WHERE strftime('%Y', InvoiceDate) IN\n           (strftime('%Y', :latest_date), strftime('%Y', date(:latest_date, '-1 year')))\n           GROUP BY year ORDER BY year\"\"\", True),\n    Case(\"T02\", \"time_comparison\",\n        \"Compare line revenue in cents for the dataset's latest and previous calendar years, ordered by year.\",\n        \"\"\"SELECT strftime('%Y', i.InvoiceDate) AS year, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Invoice AS i INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           WHERE strftime('%Y', i.InvoiceDate) IN (strftime('%Y', :latest_date), strftime('%Y', date(:latest_date, '-1 year')))\n           GROUP BY year ORDER BY year\"\"\", True),\n    Case(\"T03\", \"time_comparison\",\n        \"Compare invoice counts for the latest and preceding calendar months in the data, ordered by month.\",\n        \"\"\"SELECT strftime('%Y-%m', InvoiceDate) AS month, COUNT(*) AS invoice_count\n           FROM Invoice WHERE date(InvoiceDate) >= date(:latest_date, 'start of month', '-1 month')\n           AND date(InvoiceDate) < date(:latest_date, 'start of month', '+1 month')\n           GROUP BY month ORDER BY month\"\"\", True),\n    Case(\"T04\", \"time_comparison\",\n        \"Which five genres led line revenue in the latest calendar year, with prior-year cents for comparison? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre,\n           SUM(CASE WHEN strftime('%Y', i.InvoiceDate) = strftime('%Y', :latest_date) THEN CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity ELSE 0 END) AS latest_cents,\n           SUM(CASE WHEN strftime('%Y', i.InvoiceDate) = strftime('%Y', date(:latest_date, '-1 year')) THEN CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity ELSE 0 END) AS previous_cents\n           FROM Genre AS g JOIN Track AS t ON g.GenreId = t.GenreId\n           JOIN InvoiceLine AS l ON t.TrackId = l.TrackId JOIN Invoice AS i ON l.InvoiceId = i.InvoiceId\n           GROUP BY g.GenreId, g.Name ORDER BY latest_cents DESC, genre LIMIT 5\"\"\", True),\n    Case(\"T05\", \"time_comparison\",\n        \"Compare distinct purchasing customers in the latest 12-month window and preceding 12-month window, using dataset dates.\",\n        \"\"\"SELECT 'latest_12_months' AS period, COUNT(DISTINCT CustomerId) AS active_customers FROM Invoice\n           WHERE date(InvoiceDate) > date(:latest_date, '-12 months') AND date(InvoiceDate) <= date(:latest_date)\n           UNION ALL\n           SELECT 'previous_12_months', COUNT(DISTINCT CustomerId) FROM Invoice\n           WHERE date(InvoiceDate) > date(:latest_date, '-24 months') AND date(InvoiceDate) <= date(:latest_date, '-12 months')\"\"\"),\n    Case(\"A01\", \"ambiguous\", \"Who are our best customers?\", None, True,\n        clarification=\"Do you mean highest total line revenue or most invoices?\",\n        clarified_question=\"Which five customer IDs have the highest total line revenue in cents? Break ties by ID.\",\n        resolved_gold_sql=\"\"\"SELECT i.CustomerId, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Invoice AS i INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           GROUP BY i.CustomerId ORDER BY revenue_cents DESC, i.CustomerId LIMIT 5\"\"\"),\n    Case(\"A02\", \"ambiguous\", \"What are our most popular genres?\", None, True,\n        clarification=\"Do you mean the most catalog tracks or the most units sold?\",\n        clarified_question=\"Which five genres sold the most units? Break ties by genre name.\",\n        resolved_gold_sql=\"\"\"SELECT g.Name AS genre, SUM(l.Quantity) AS units_sold\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           GROUP BY g.GenreId, g.Name ORDER BY units_sold DESC, genre LIMIT 5\"\"\"),\n",
      "highlight": [
        [
          154,
          160
        ]
      ],
      "goal": "Clarify what makes a genre popular",
      "mentor": [
        "Popularity might describe catalog size or sales volume rather than a single universal metric. Keep the original unresolved and record an explicitly clarified interpretation for later evaluation."
      ],
      "check": "What metric does the clarified question select?",
      "links": [
        30,
        31
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:61"
    },
    {
      "id": 62,
      "title": "Clarify recent sales period and metric",
      "phase": "Define time and clarification cases",
      "path": "src/chinook_gold/cases.py",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n\nCASES: tuple[Case, ...] = (\n    Case(\"S01\", \"single_table\",\n        \"How many tracks are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\"\"\"),\n    Case(\"S02\", \"single_table\",\n        \"How many customer records are there?\",\n        \"\"\"SELECT COUNT(*) AS customer_count FROM Customer\"\"\"),\n    Case(\"S03\", \"single_table\",\n        \"List the first five genres by genre ID.\",\n        \"\"\"SELECT GenreId, Name FROM Genre\n           ORDER BY GenreId LIMIT 5\"\"\", True),\n    Case(\"S04\", \"single_table\",\n        \"List the five latest invoice IDs and dates, newest first; break ties by ID.\",\n        \"\"\"SELECT InvoiceId, date(InvoiceDate) AS invoice_date FROM Invoice\n           ORDER BY InvoiceDate DESC, InvoiceId LIMIT 5\"\"\", True),\n    Case(\"S05\", \"single_table\",\n        \"How many tracks last more than ten minutes?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\n           WHERE Milliseconds > 600000\"\"\"),\n    Case(\"S06\", \"single_table\",\n        \"How many distinct known customer countries exist?\",\n        \"\"\"SELECT COUNT(DISTINCT Country) AS country_count FROM Customer\"\"\"),\n    Case(\"S07\", \"single_table\",\n        \"How many tracks have no composer value?\",\n        \"\"\"SELECT COUNT(*) AS missing_composer_count FROM Track\n           WHERE Composer IS NULL\"\"\"),\n    Case(\"S08\", \"single_table\",\n        \"How many invoices have Canada as their billing country?\",\n        \"\"\"SELECT COUNT(*) AS invoice_count FROM Invoice\n           WHERE BillingCountry = 'Canada'\"\"\"),\n    Case(\"S09\", \"single_table\",\n        \"How many albums are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS album_count FROM Album\"\"\"),\n    Case(\"S10\", \"single_table\",\n        \"What is the sum of billed invoice totals in integer cents?\",\n        \"\"\"SELECT SUM(CAST(ROUND(Total * 100) AS INTEGER)) AS billed_cents\n           FROM Invoice\"\"\"),\n    Case(\"J01\", \"join_aggregation\",\n        \"Which five customer countries have the most customers? Break ties alphabetically.\",\n        \"\"\"SELECT Country, COUNT(*) AS customer_count FROM Customer\n           GROUP BY Country ORDER BY customer_count DESC, Country LIMIT 5\"\"\", True),\n    Case(\"J02\", \"join_aggregation\",\n        \"Which five genres contain the most tracks? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, COUNT(t.TrackId) AS track_count\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           GROUP BY g.GenreId, g.Name ORDER BY track_count DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J03\", \"join_aggregation\",\n        \"Which five artist IDs have the most albums? Break ties by ID.\",\n        \"\"\"SELECT a.ArtistId, COUNT(al.AlbumId) AS album_count\n           FROM Artist AS a INNER JOIN Album AS al ON a.ArtistId = al.ArtistId\n           GROUP BY a.ArtistId ORDER BY album_count DESC, a.ArtistId LIMIT 5\"\"\", True),\n    Case(\"J04\", \"join_aggregation\",\n        \"How many tracks belong to each media type? List by media type ID.\",\n        \"\"\"SELECT m.Name AS media_type, COUNT(t.TrackId) AS track_count\n           FROM MediaType AS m LEFT JOIN Track AS t ON m.MediaTypeId = t.MediaTypeId\n           GROUP BY m.MediaTypeId, m.Name ORDER BY m.MediaTypeId\"\"\", True),\n    Case(\"J05\", \"join_aggregation\",\n        \"Which five customer IDs have the most invoices? Break ties by ID.\",\n        \"\"\"SELECT c.CustomerId, COUNT(i.InvoiceId) AS invoice_count\n           FROM Customer AS c LEFT JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           GROUP BY c.CustomerId ORDER BY invoice_count DESC, c.CustomerId LIMIT 5\"\"\", True),\n    Case(\"J06\", \"join_aggregation\",\n        \"Which five customer countries generate the highest line revenue in cents? Break ties alphabetically.\",\n        \"\"\"SELECT c.Country, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Customer AS c INNER JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           GROUP BY c.Country ORDER BY revenue_cents DESC, c.Country LIMIT 5\"\"\", True),\n    Case(\"J07\", \"join_aggregation\",\n        \"Which five genres generate the most line revenue in cents? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           GROUP BY g.GenreId, g.Name ORDER BY revenue_cents DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J08\", \"join_aggregation\",\n        \"Which five track IDs sold the most units? Break ties by track ID.\",\n        \"\"\"SELECT t.TrackId, SUM(l.Quantity) AS units_sold\n           FROM Track AS t INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           GROUP BY t.TrackId ORDER BY units_sold DESC, t.TrackId LIMIT 5\"\"\", True),\n    Case(\"J09\", \"join_aggregation\",\n        \"How many catalog tracks have no invoice line?\",\n        \"\"\"SELECT COUNT(*) AS unsold_tracks\n           FROM Track AS t LEFT JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           WHERE l.InvoiceLineId IS NULL\"\"\"),\n    Case(\"J10\", \"join_aggregation\",\n        \"Which customer IDs have at least eight invoices? List by customer ID.\",\n        \"\"\"SELECT c.CustomerId, COUNT(i.InvoiceId) AS invoice_count\n           FROM Customer AS c INNER JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           GROUP BY c.CustomerId HAVING COUNT(i.InvoiceId) >= 8 ORDER BY c.CustomerId\"\"\", True),\n    Case(\"J11\", \"join_aggregation\",\n        \"How many invoice totals differ from their summed line revenue in cents?\",\n        \"\"\"SELECT COUNT(*) AS mismatch_count FROM (\n           SELECT i.InvoiceId FROM Invoice AS i INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           GROUP BY i.InvoiceId, i.Total\n           HAVING CAST(ROUND(i.Total * 100) AS INTEGER) != SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity))\"\"\"),\n    Case(\"J12\", \"join_aggregation\",\n        \"How many customers are assigned to each employee? List by employee ID.\",\n        \"\"\"SELECT e.EmployeeId, COUNT(c.CustomerId) AS customer_count\n           FROM Employee AS e LEFT JOIN Customer AS c ON e.EmployeeId = c.SupportRepId\n           GROUP BY e.EmployeeId ORDER BY e.EmployeeId\"\"\", True),\n    Case(\"T01\", \"time_comparison\",\n        \"Compare invoice counts for the dataset's latest calendar year and previous year, ordered by year.\",\n        \"\"\"SELECT strftime('%Y', InvoiceDate) AS year, COUNT(*) AS invoice_count\n           FROM Invoice WHERE strftime('%Y', InvoiceDate) IN\n           (strftime('%Y', :latest_date), strftime('%Y', date(:latest_date, '-1 year')))\n           GROUP BY year ORDER BY year\"\"\", True),\n    Case(\"T02\", \"time_comparison\",\n        \"Compare line revenue in cents for the dataset's latest and previous calendar years, ordered by year.\",\n        \"\"\"SELECT strftime('%Y', i.InvoiceDate) AS year, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Invoice AS i INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           WHERE strftime('%Y', i.InvoiceDate) IN (strftime('%Y', :latest_date), strftime('%Y', date(:latest_date, '-1 year')))\n           GROUP BY year ORDER BY year\"\"\", True),\n    Case(\"T03\", \"time_comparison\",\n        \"Compare invoice counts for the latest and preceding calendar months in the data, ordered by month.\",\n        \"\"\"SELECT strftime('%Y-%m', InvoiceDate) AS month, COUNT(*) AS invoice_count\n           FROM Invoice WHERE date(InvoiceDate) >= date(:latest_date, 'start of month', '-1 month')\n           AND date(InvoiceDate) < date(:latest_date, 'start of month', '+1 month')\n           GROUP BY month ORDER BY month\"\"\", True),\n    Case(\"T04\", \"time_comparison\",\n        \"Which five genres led line revenue in the latest calendar year, with prior-year cents for comparison? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre,\n           SUM(CASE WHEN strftime('%Y', i.InvoiceDate) = strftime('%Y', :latest_date) THEN CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity ELSE 0 END) AS latest_cents,\n           SUM(CASE WHEN strftime('%Y', i.InvoiceDate) = strftime('%Y', date(:latest_date, '-1 year')) THEN CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity ELSE 0 END) AS previous_cents\n           FROM Genre AS g JOIN Track AS t ON g.GenreId = t.GenreId\n           JOIN InvoiceLine AS l ON t.TrackId = l.TrackId JOIN Invoice AS i ON l.InvoiceId = i.InvoiceId\n           GROUP BY g.GenreId, g.Name ORDER BY latest_cents DESC, genre LIMIT 5\"\"\", True),\n    Case(\"T05\", \"time_comparison\",\n        \"Compare distinct purchasing customers in the latest 12-month window and preceding 12-month window, using dataset dates.\",\n        \"\"\"SELECT 'latest_12_months' AS period, COUNT(DISTINCT CustomerId) AS active_customers FROM Invoice\n           WHERE date(InvoiceDate) > date(:latest_date, '-12 months') AND date(InvoiceDate) <= date(:latest_date)\n           UNION ALL\n           SELECT 'previous_12_months', COUNT(DISTINCT CustomerId) FROM Invoice\n           WHERE date(InvoiceDate) > date(:latest_date, '-24 months') AND date(InvoiceDate) <= date(:latest_date, '-12 months')\"\"\"),\n    Case(\"A01\", \"ambiguous\", \"Who are our best customers?\", None, True,\n        clarification=\"Do you mean highest total line revenue or most invoices?\",\n        clarified_question=\"Which five customer IDs have the highest total line revenue in cents? Break ties by ID.\",\n        resolved_gold_sql=\"\"\"SELECT i.CustomerId, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Invoice AS i INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           GROUP BY i.CustomerId ORDER BY revenue_cents DESC, i.CustomerId LIMIT 5\"\"\"),\n    Case(\"A02\", \"ambiguous\", \"What are our most popular genres?\", None, True,\n        clarification=\"Do you mean the most catalog tracks or the most units sold?\",\n        clarified_question=\"Which five genres sold the most units? Break ties by genre name.\",\n        resolved_gold_sql=\"\"\"SELECT g.Name AS genre, SUM(l.Quantity) AS units_sold\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           GROUP BY g.GenreId, g.Name ORDER BY units_sold DESC, genre LIMIT 5\"\"\"),\n    Case(\"A03\", \"ambiguous\", \"How are recent sales doing?\", None, True,\n        clarification=\"What period and metric should I use: last 30 dataset days revenue, or another interval or invoice count?\",\n        clarified_question=\"What was line revenue in cents during the last 30 dataset days, including the latest date?\",\n        resolved_gold_sql=\"\"\"SELECT SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Invoice AS i INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           WHERE date(i.InvoiceDate) > date(:latest_date, '-30 days') AND date(i.InvoiceDate) <= date(:latest_date)\"\"\"),\n",
      "highlight": [
        [
          161,
          166
        ]
      ],
      "goal": "Clarify recent sales period and metric",
      "mentor": [
        "Recent sales leaves both the interval and sales measure uncertain, so ask for clarification first. Keep the original unresolved and record an explicitly clarified interpretation for later evaluation."
      ],
      "check": "What anchors the resolved time interval?",
      "links": [
        30,
        31
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:62"
    },
    {
      "id": 63,
      "title": "Close the ordered case catalog",
      "phase": "Define time and clarification cases",
      "path": "src/chinook_gold/cases.py",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n\nCASES: tuple[Case, ...] = (\n    Case(\"S01\", \"single_table\",\n        \"How many tracks are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\"\"\"),\n    Case(\"S02\", \"single_table\",\n        \"How many customer records are there?\",\n        \"\"\"SELECT COUNT(*) AS customer_count FROM Customer\"\"\"),\n    Case(\"S03\", \"single_table\",\n        \"List the first five genres by genre ID.\",\n        \"\"\"SELECT GenreId, Name FROM Genre\n           ORDER BY GenreId LIMIT 5\"\"\", True),\n    Case(\"S04\", \"single_table\",\n        \"List the five latest invoice IDs and dates, newest first; break ties by ID.\",\n        \"\"\"SELECT InvoiceId, date(InvoiceDate) AS invoice_date FROM Invoice\n           ORDER BY InvoiceDate DESC, InvoiceId LIMIT 5\"\"\", True),\n    Case(\"S05\", \"single_table\",\n        \"How many tracks last more than ten minutes?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\n           WHERE Milliseconds > 600000\"\"\"),\n    Case(\"S06\", \"single_table\",\n        \"How many distinct known customer countries exist?\",\n        \"\"\"SELECT COUNT(DISTINCT Country) AS country_count FROM Customer\"\"\"),\n    Case(\"S07\", \"single_table\",\n        \"How many tracks have no composer value?\",\n        \"\"\"SELECT COUNT(*) AS missing_composer_count FROM Track\n           WHERE Composer IS NULL\"\"\"),\n    Case(\"S08\", \"single_table\",\n        \"How many invoices have Canada as their billing country?\",\n        \"\"\"SELECT COUNT(*) AS invoice_count FROM Invoice\n           WHERE BillingCountry = 'Canada'\"\"\"),\n    Case(\"S09\", \"single_table\",\n        \"How many albums are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS album_count FROM Album\"\"\"),\n    Case(\"S10\", \"single_table\",\n        \"What is the sum of billed invoice totals in integer cents?\",\n        \"\"\"SELECT SUM(CAST(ROUND(Total * 100) AS INTEGER)) AS billed_cents\n           FROM Invoice\"\"\"),\n    Case(\"J01\", \"join_aggregation\",\n        \"Which five customer countries have the most customers? Break ties alphabetically.\",\n        \"\"\"SELECT Country, COUNT(*) AS customer_count FROM Customer\n           GROUP BY Country ORDER BY customer_count DESC, Country LIMIT 5\"\"\", True),\n    Case(\"J02\", \"join_aggregation\",\n        \"Which five genres contain the most tracks? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, COUNT(t.TrackId) AS track_count\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           GROUP BY g.GenreId, g.Name ORDER BY track_count DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J03\", \"join_aggregation\",\n        \"Which five artist IDs have the most albums? Break ties by ID.\",\n        \"\"\"SELECT a.ArtistId, COUNT(al.AlbumId) AS album_count\n           FROM Artist AS a INNER JOIN Album AS al ON a.ArtistId = al.ArtistId\n           GROUP BY a.ArtistId ORDER BY album_count DESC, a.ArtistId LIMIT 5\"\"\", True),\n    Case(\"J04\", \"join_aggregation\",\n        \"How many tracks belong to each media type? List by media type ID.\",\n        \"\"\"SELECT m.Name AS media_type, COUNT(t.TrackId) AS track_count\n           FROM MediaType AS m LEFT JOIN Track AS t ON m.MediaTypeId = t.MediaTypeId\n           GROUP BY m.MediaTypeId, m.Name ORDER BY m.MediaTypeId\"\"\", True),\n    Case(\"J05\", \"join_aggregation\",\n        \"Which five customer IDs have the most invoices? Break ties by ID.\",\n        \"\"\"SELECT c.CustomerId, COUNT(i.InvoiceId) AS invoice_count\n           FROM Customer AS c LEFT JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           GROUP BY c.CustomerId ORDER BY invoice_count DESC, c.CustomerId LIMIT 5\"\"\", True),\n    Case(\"J06\", \"join_aggregation\",\n        \"Which five customer countries generate the highest line revenue in cents? Break ties alphabetically.\",\n        \"\"\"SELECT c.Country, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Customer AS c INNER JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           GROUP BY c.Country ORDER BY revenue_cents DESC, c.Country LIMIT 5\"\"\", True),\n    Case(\"J07\", \"join_aggregation\",\n        \"Which five genres generate the most line revenue in cents? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           GROUP BY g.GenreId, g.Name ORDER BY revenue_cents DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J08\", \"join_aggregation\",\n        \"Which five track IDs sold the most units? Break ties by track ID.\",\n        \"\"\"SELECT t.TrackId, SUM(l.Quantity) AS units_sold\n           FROM Track AS t INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           GROUP BY t.TrackId ORDER BY units_sold DESC, t.TrackId LIMIT 5\"\"\", True),\n    Case(\"J09\", \"join_aggregation\",\n        \"How many catalog tracks have no invoice line?\",\n        \"\"\"SELECT COUNT(*) AS unsold_tracks\n           FROM Track AS t LEFT JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           WHERE l.InvoiceLineId IS NULL\"\"\"),\n    Case(\"J10\", \"join_aggregation\",\n        \"Which customer IDs have at least eight invoices? List by customer ID.\",\n        \"\"\"SELECT c.CustomerId, COUNT(i.InvoiceId) AS invoice_count\n           FROM Customer AS c INNER JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           GROUP BY c.CustomerId HAVING COUNT(i.InvoiceId) >= 8 ORDER BY c.CustomerId\"\"\", True),\n    Case(\"J11\", \"join_aggregation\",\n        \"How many invoice totals differ from their summed line revenue in cents?\",\n        \"\"\"SELECT COUNT(*) AS mismatch_count FROM (\n           SELECT i.InvoiceId FROM Invoice AS i INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           GROUP BY i.InvoiceId, i.Total\n           HAVING CAST(ROUND(i.Total * 100) AS INTEGER) != SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity))\"\"\"),\n    Case(\"J12\", \"join_aggregation\",\n        \"How many customers are assigned to each employee? List by employee ID.\",\n        \"\"\"SELECT e.EmployeeId, COUNT(c.CustomerId) AS customer_count\n           FROM Employee AS e LEFT JOIN Customer AS c ON e.EmployeeId = c.SupportRepId\n           GROUP BY e.EmployeeId ORDER BY e.EmployeeId\"\"\", True),\n    Case(\"T01\", \"time_comparison\",\n        \"Compare invoice counts for the dataset's latest calendar year and previous year, ordered by year.\",\n        \"\"\"SELECT strftime('%Y', InvoiceDate) AS year, COUNT(*) AS invoice_count\n           FROM Invoice WHERE strftime('%Y', InvoiceDate) IN\n           (strftime('%Y', :latest_date), strftime('%Y', date(:latest_date, '-1 year')))\n           GROUP BY year ORDER BY year\"\"\", True),\n    Case(\"T02\", \"time_comparison\",\n        \"Compare line revenue in cents for the dataset's latest and previous calendar years, ordered by year.\",\n        \"\"\"SELECT strftime('%Y', i.InvoiceDate) AS year, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Invoice AS i INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           WHERE strftime('%Y', i.InvoiceDate) IN (strftime('%Y', :latest_date), strftime('%Y', date(:latest_date, '-1 year')))\n           GROUP BY year ORDER BY year\"\"\", True),\n    Case(\"T03\", \"time_comparison\",\n        \"Compare invoice counts for the latest and preceding calendar months in the data, ordered by month.\",\n        \"\"\"SELECT strftime('%Y-%m', InvoiceDate) AS month, COUNT(*) AS invoice_count\n           FROM Invoice WHERE date(InvoiceDate) >= date(:latest_date, 'start of month', '-1 month')\n           AND date(InvoiceDate) < date(:latest_date, 'start of month', '+1 month')\n           GROUP BY month ORDER BY month\"\"\", True),\n    Case(\"T04\", \"time_comparison\",\n        \"Which five genres led line revenue in the latest calendar year, with prior-year cents for comparison? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre,\n           SUM(CASE WHEN strftime('%Y', i.InvoiceDate) = strftime('%Y', :latest_date) THEN CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity ELSE 0 END) AS latest_cents,\n           SUM(CASE WHEN strftime('%Y', i.InvoiceDate) = strftime('%Y', date(:latest_date, '-1 year')) THEN CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity ELSE 0 END) AS previous_cents\n           FROM Genre AS g JOIN Track AS t ON g.GenreId = t.GenreId\n           JOIN InvoiceLine AS l ON t.TrackId = l.TrackId JOIN Invoice AS i ON l.InvoiceId = i.InvoiceId\n           GROUP BY g.GenreId, g.Name ORDER BY latest_cents DESC, genre LIMIT 5\"\"\", True),\n    Case(\"T05\", \"time_comparison\",\n        \"Compare distinct purchasing customers in the latest 12-month window and preceding 12-month window, using dataset dates.\",\n        \"\"\"SELECT 'latest_12_months' AS period, COUNT(DISTINCT CustomerId) AS active_customers FROM Invoice\n           WHERE date(InvoiceDate) > date(:latest_date, '-12 months') AND date(InvoiceDate) <= date(:latest_date)\n           UNION ALL\n           SELECT 'previous_12_months', COUNT(DISTINCT CustomerId) FROM Invoice\n           WHERE date(InvoiceDate) > date(:latest_date, '-24 months') AND date(InvoiceDate) <= date(:latest_date, '-12 months')\"\"\"),\n    Case(\"A01\", \"ambiguous\", \"Who are our best customers?\", None, True,\n        clarification=\"Do you mean highest total line revenue or most invoices?\",\n        clarified_question=\"Which five customer IDs have the highest total line revenue in cents? Break ties by ID.\",\n        resolved_gold_sql=\"\"\"SELECT i.CustomerId, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Invoice AS i INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           GROUP BY i.CustomerId ORDER BY revenue_cents DESC, i.CustomerId LIMIT 5\"\"\"),\n    Case(\"A02\", \"ambiguous\", \"What are our most popular genres?\", None, True,\n        clarification=\"Do you mean the most catalog tracks or the most units sold?\",\n        clarified_question=\"Which five genres sold the most units? Break ties by genre name.\",\n        resolved_gold_sql=\"\"\"SELECT g.Name AS genre, SUM(l.Quantity) AS units_sold\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           GROUP BY g.GenreId, g.Name ORDER BY units_sold DESC, genre LIMIT 5\"\"\"),\n    Case(\"A03\", \"ambiguous\", \"How are recent sales doing?\", None, True,\n        clarification=\"What period and metric should I use: last 30 dataset days revenue, or another interval or invoice count?\",\n        clarified_question=\"What was line revenue in cents during the last 30 dataset days, including the latest date?\",\n        resolved_gold_sql=\"\"\"SELECT SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Invoice AS i INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           WHERE date(i.InvoiceDate) > date(:latest_date, '-30 days') AND date(i.InvoiceDate) <= date(:latest_date)\"\"\"),\n)\n",
      "highlight": [
        [
          167,
          167
        ]
      ],
      "goal": "Close the ordered case catalog",
      "mentor": [
        "The complete list now contains ten simple cases, twelve joins or aggregates, five time comparisons and three ambiguous cases. Close the tuple before executing any reference SQL."
      ],
      "check": "How many original questions are answerable without clarification?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:63"
    },
    {
      "id": 64,
      "title": "Create the gold execution module",
      "phase": "Execute and export gold results",
      "path": "src/chinook_gold/gold.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the gold execution module",
      "mentor": [
        "The catalogue now defines precise SQL and unresolved clarification cases. Build the execution layer that runs the trusted reference queries and records their actual result columns and rows."
      ],
      "check": "What distinguishes reference execution from SQL generation?",
      "links": [],
      "command": "touch src/chinook_gold/gold.py",
      "output": "Expected: empty src/chinook_gold/gold.py created.",
      "focus": null,
      "eventId": "file:src/chinook_gold/gold.py"
    },
    {
      "id": 65,
      "title": "Import case records and the reused database helpers",
      "phase": "Execute and export gold results",
      "path": "src/chinook_gold/gold.py",
      "snapshot": "import json\nfrom contextlib import closing\nfrom pathlib import Path\n\nfrom store_sql.database import open_readonly\nfrom .cases import CASES, Case\nfrom .database import DATASET_VERSION, SOURCE_SHA256, fetch_result, latest_date\n",
      "highlight": [
        [
          1,
          7
        ]
      ],
      "goal": "Import case records and the reused database helpers",
      "mentor": [
        "Connect the typed catalogue to the existing read only database interface. Import JSON serialization and dataclass conversion to produce a portable reference dataset for later agents."
      ],
      "check": "Why import open_readonly from store_sql?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:65"
    },
    {
      "id": 66,
      "title": "Find exactly one authored case by stable ID",
      "phase": "Execute and export gold results",
      "path": "src/chinook_gold/gold.py",
      "snapshot": "import json\nfrom contextlib import closing\nfrom pathlib import Path\n\nfrom store_sql.database import open_readonly\nfrom .cases import CASES, Case\nfrom .database import DATASET_VERSION, SOURCE_SHA256, fetch_result, latest_date\n\n\ndef case_by_id(case_id: str) -> Case:\n    for case in CASES:\n        if case.id == case_id:\n            return case\n    raise ValueError(\"Unknown case ID.\")\n",
      "highlight": [
        [
          10,
          14
        ]
      ],
      "goal": "Find exactly one authored case by stable ID",
      "mentor": [
        "The terminal will accept an identifier rather than arbitrary SQL. Search the fixed catalogue and reject unknown IDs so only an explicitly authored reference case is selected."
      ],
      "check": "What happens for an invented case ID?",
      "links": [
        32
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:66"
    },
    {
      "id": 67,
      "title": "Bind the date anchor for time-aware SQL",
      "phase": "Execute and export gold results",
      "path": "src/chinook_gold/gold.py",
      "snapshot": "import json\nfrom contextlib import closing\nfrom pathlib import Path\n\nfrom store_sql.database import open_readonly\nfrom .cases import CASES, Case\nfrom .database import DATASET_VERSION, SOURCE_SHA256, fetch_result, latest_date\n\n\ndef case_by_id(case_id: str) -> Case:\n    for case in CASES:\n        if case.id == case_id:\n            return case\n    raise ValueError(\"Unknown case ID.\")\n\n\ndef parameters(sql: str, anchor: str) -> dict[str, str]:\n    return {\"latest_date\": anchor} if \":latest_date\" in sql else {}\n",
      "highlight": [
        [
          17,
          18
        ]
      ],
      "goal": "Bind the date anchor for time-aware SQL",
      "mentor": [
        "Most reference cases need no parameters, while time queries contain a named placeholder. Supply the dataset date only when the trusted statement declares that placeholder."
      ],
      "check": "Why not replace the parameter with string concatenation?",
      "links": [
        55,
        56,
        57,
        58,
        59
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:67"
    },
    {
      "id": 68,
      "title": "Execute a reference query and preserve its result shape",
      "phase": "Execute and export gold results",
      "path": "src/chinook_gold/gold.py",
      "snapshot": "import json\nfrom contextlib import closing\nfrom pathlib import Path\n\nfrom store_sql.database import open_readonly\nfrom .cases import CASES, Case\nfrom .database import DATASET_VERSION, SOURCE_SHA256, fetch_result, latest_date\n\n\ndef case_by_id(case_id: str) -> Case:\n    for case in CASES:\n        if case.id == case_id:\n            return case\n    raise ValueError(\"Unknown case ID.\")\n\n\ndef parameters(sql: str, anchor: str) -> dict[str, str]:\n    return {\"latest_date\": anchor} if \":latest_date\" in sql else {}\n\n\ndef execute_reference(conn, sql: str, anchor: str) -> dict:\n    params = parameters(sql, anchor)\n    result = fetch_result(conn, sql, params)\n    return {\"gold_sql\": sql, \"params\": params,\n            \"expected_columns\": result.columns, \"expected_rows\": result.rows}\n",
      "highlight": [
        [
          21,
          25
        ]
      ],
      "goal": "Execute a reference query and preserve its result shape",
      "mentor": [
        "Execute one manually authored query on the open database connection. Convert the typed result into a record with its SQL, bound parameters, column names and actual rows."
      ],
      "check": "Why record the parameters beside gold_sql?",
      "links": [
        67,
        27
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:68"
    },
    {
      "id": 69,
      "title": "Record stable benchmark identity and provenance",
      "phase": "Execute and export gold results",
      "path": "src/chinook_gold/gold.py",
      "snapshot": "import json\nfrom contextlib import closing\nfrom pathlib import Path\n\nfrom store_sql.database import open_readonly\nfrom .cases import CASES, Case\nfrom .database import DATASET_VERSION, SOURCE_SHA256, fetch_result, latest_date\n\n\ndef case_by_id(case_id: str) -> Case:\n    for case in CASES:\n        if case.id == case_id:\n            return case\n    raise ValueError(\"Unknown case ID.\")\n\n\ndef parameters(sql: str, anchor: str) -> dict[str, str]:\n    return {\"latest_date\": anchor} if \":latest_date\" in sql else {}\n\n\ndef execute_reference(conn, sql: str, anchor: str) -> dict:\n    params = parameters(sql, anchor)\n    result = fetch_result(conn, sql, params)\n    return {\"gold_sql\": sql, \"params\": params,\n            \"expected_columns\": result.columns, \"expected_rows\": result.rows}\n\n\ndef record_for_case(conn, case: Case, anchor: str, *, resolve: bool = False) -> dict:\n    record = {\"id\": case.id, \"type\": case.category, \"question\": case.question,\n              \"order_sensitive\": case.order_sensitive, \"dataset_version\": DATASET_VERSION,\n              \"source_sha256\": SOURCE_SHA256, \"latest_date\": anchor}\n",
      "highlight": [
        [
          28,
          31
        ]
      ],
      "goal": "Record stable benchmark identity and provenance",
      "mentor": [
        "Every exported record should identify both the question and its source dataset. Include category, order semantics, source version and invoice date so future evaluation remains reproducible."
      ],
      "check": "Why preserve order_sensitive?",
      "links": [
        21
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:69"
    },
    {
      "id": 70,
      "title": "Store executed gold for answerable cases",
      "phase": "Execute and export gold results",
      "path": "src/chinook_gold/gold.py",
      "snapshot": "import json\nfrom contextlib import closing\nfrom pathlib import Path\n\nfrom store_sql.database import open_readonly\nfrom .cases import CASES, Case\nfrom .database import DATASET_VERSION, SOURCE_SHA256, fetch_result, latest_date\n\n\ndef case_by_id(case_id: str) -> Case:\n    for case in CASES:\n        if case.id == case_id:\n            return case\n    raise ValueError(\"Unknown case ID.\")\n\n\ndef parameters(sql: str, anchor: str) -> dict[str, str]:\n    return {\"latest_date\": anchor} if \":latest_date\" in sql else {}\n\n\ndef execute_reference(conn, sql: str, anchor: str) -> dict:\n    params = parameters(sql, anchor)\n    result = fetch_result(conn, sql, params)\n    return {\"gold_sql\": sql, \"params\": params,\n            \"expected_columns\": result.columns, \"expected_rows\": result.rows}\n\n\ndef record_for_case(conn, case: Case, anchor: str, *, resolve: bool = False) -> dict:\n    record = {\"id\": case.id, \"type\": case.category, \"question\": case.question,\n              \"order_sensitive\": case.order_sensitive, \"dataset_version\": DATASET_VERSION,\n              \"source_sha256\": SOURCE_SHA256, \"latest_date\": anchor}\n    if case.gold_sql is not None:\n        record.update(execute_reference(conn, case.gold_sql, anchor))\n        return record\n",
      "highlight": [
        [
          32,
          34
        ]
      ],
      "goal": "Store executed gold for answerable cases",
      "mentor": [
        "When the original question has a reference statement, its gold results are obtained from actual SQLite execution. Return the completed record directly without adding clarification fields to it."
      ],
      "check": "How is an answerable case populated?",
      "links": [
        68
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:70"
    },
    {
      "id": 71,
      "title": "Represent unresolved questions without pretending to answer them",
      "phase": "Execute and export gold results",
      "path": "src/chinook_gold/gold.py",
      "snapshot": "import json\nfrom contextlib import closing\nfrom pathlib import Path\n\nfrom store_sql.database import open_readonly\nfrom .cases import CASES, Case\nfrom .database import DATASET_VERSION, SOURCE_SHA256, fetch_result, latest_date\n\n\ndef case_by_id(case_id: str) -> Case:\n    for case in CASES:\n        if case.id == case_id:\n            return case\n    raise ValueError(\"Unknown case ID.\")\n\n\ndef parameters(sql: str, anchor: str) -> dict[str, str]:\n    return {\"latest_date\": anchor} if \":latest_date\" in sql else {}\n\n\ndef execute_reference(conn, sql: str, anchor: str) -> dict:\n    params = parameters(sql, anchor)\n    result = fetch_result(conn, sql, params)\n    return {\"gold_sql\": sql, \"params\": params,\n            \"expected_columns\": result.columns, \"expected_rows\": result.rows}\n\n\ndef record_for_case(conn, case: Case, anchor: str, *, resolve: bool = False) -> dict:\n    record = {\"id\": case.id, \"type\": case.category, \"question\": case.question,\n              \"order_sensitive\": case.order_sensitive, \"dataset_version\": DATASET_VERSION,\n              \"source_sha256\": SOURCE_SHA256, \"latest_date\": anchor}\n    if case.gold_sql is not None:\n        record.update(execute_reference(conn, case.gold_sql, anchor))\n        return record\n    record.update({\"gold_sql\": None, \"params\": None,\n                   \"expected_columns\": None, \"expected_rows\": None,\n                   \"expected_clarification\": case.clarification,\n                   \"clarified_question\": case.clarified_question,\n                   \"resolved_gold_sql\": case.resolved_gold_sql,\n                   \"resolved_params\": parameters(case.resolved_gold_sql, anchor)})\n",
      "highlight": [
        [
          35,
          40
        ]
      ],
      "goal": "Represent unresolved questions without pretending to answer them",
      "mentor": [
        "For an ambiguous original question, keep primary SQL and primary expected results absent. Provide the clarification target and the reference interpretation that may be used after an explicit answer."
      ],
      "check": "Should an ambiguous original have expected SQL result rows?",
      "links": [
        31
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:71"
    },
    {
      "id": 72,
      "title": "Execute resolved SQL only in explicit gold-building mode",
      "phase": "Execute and export gold results",
      "path": "src/chinook_gold/gold.py",
      "snapshot": "import json\nfrom contextlib import closing\nfrom pathlib import Path\n\nfrom store_sql.database import open_readonly\nfrom .cases import CASES, Case\nfrom .database import DATASET_VERSION, SOURCE_SHA256, fetch_result, latest_date\n\n\ndef case_by_id(case_id: str) -> Case:\n    for case in CASES:\n        if case.id == case_id:\n            return case\n    raise ValueError(\"Unknown case ID.\")\n\n\ndef parameters(sql: str, anchor: str) -> dict[str, str]:\n    return {\"latest_date\": anchor} if \":latest_date\" in sql else {}\n\n\ndef execute_reference(conn, sql: str, anchor: str) -> dict:\n    params = parameters(sql, anchor)\n    result = fetch_result(conn, sql, params)\n    return {\"gold_sql\": sql, \"params\": params,\n            \"expected_columns\": result.columns, \"expected_rows\": result.rows}\n\n\ndef record_for_case(conn, case: Case, anchor: str, *, resolve: bool = False) -> dict:\n    record = {\"id\": case.id, \"type\": case.category, \"question\": case.question,\n              \"order_sensitive\": case.order_sensitive, \"dataset_version\": DATASET_VERSION,\n              \"source_sha256\": SOURCE_SHA256, \"latest_date\": anchor}\n    if case.gold_sql is not None:\n        record.update(execute_reference(conn, case.gold_sql, anchor))\n        return record\n    record.update({\"gold_sql\": None, \"params\": None,\n                   \"expected_columns\": None, \"expected_rows\": None,\n                   \"expected_clarification\": case.clarification,\n                   \"clarified_question\": case.clarified_question,\n                   \"resolved_gold_sql\": case.resolved_gold_sql,\n                   \"resolved_params\": parameters(case.resolved_gold_sql, anchor)})\n    if resolve:\n        resolved = execute_reference(conn, case.resolved_gold_sql, anchor)\n        record[\"resolved_expected_columns\"] = resolved[\"expected_columns\"]\n        record[\"resolved_expected_rows\"] = resolved[\"expected_rows\"]\n    return record\n",
      "highlight": [
        [
          41,
          45
        ]
      ],
      "goal": "Execute resolved SQL only in explicit gold-building mode",
      "mentor": [
        "The benchmark also needs the known result after the sample clarification is answered. Execute that resolved query only while authoring gold data, never in the uncertain case preview."
      ],
      "check": "When does resolved SQL actually execute?",
      "links": [
        68
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:72"
    },
    {
      "id": 73,
      "title": "Preview one case without resolving ambiguity",
      "phase": "Execute and export gold results",
      "path": "src/chinook_gold/gold.py",
      "snapshot": "import json\nfrom contextlib import closing\nfrom pathlib import Path\n\nfrom store_sql.database import open_readonly\nfrom .cases import CASES, Case\nfrom .database import DATASET_VERSION, SOURCE_SHA256, fetch_result, latest_date\n\n\ndef case_by_id(case_id: str) -> Case:\n    for case in CASES:\n        if case.id == case_id:\n            return case\n    raise ValueError(\"Unknown case ID.\")\n\n\ndef parameters(sql: str, anchor: str) -> dict[str, str]:\n    return {\"latest_date\": anchor} if \":latest_date\" in sql else {}\n\n\ndef execute_reference(conn, sql: str, anchor: str) -> dict:\n    params = parameters(sql, anchor)\n    result = fetch_result(conn, sql, params)\n    return {\"gold_sql\": sql, \"params\": params,\n            \"expected_columns\": result.columns, \"expected_rows\": result.rows}\n\n\ndef record_for_case(conn, case: Case, anchor: str, *, resolve: bool = False) -> dict:\n    record = {\"id\": case.id, \"type\": case.category, \"question\": case.question,\n              \"order_sensitive\": case.order_sensitive, \"dataset_version\": DATASET_VERSION,\n              \"source_sha256\": SOURCE_SHA256, \"latest_date\": anchor}\n    if case.gold_sql is not None:\n        record.update(execute_reference(conn, case.gold_sql, anchor))\n        return record\n    record.update({\"gold_sql\": None, \"params\": None,\n                   \"expected_columns\": None, \"expected_rows\": None,\n                   \"expected_clarification\": case.clarification,\n                   \"clarified_question\": case.clarified_question,\n                   \"resolved_gold_sql\": case.resolved_gold_sql,\n                   \"resolved_params\": parameters(case.resolved_gold_sql, anchor)})\n    if resolve:\n        resolved = execute_reference(conn, case.resolved_gold_sql, anchor)\n        record[\"resolved_expected_columns\"] = resolved[\"expected_columns\"]\n        record[\"resolved_expected_rows\"] = resolved[\"expected_rows\"]\n    return record\n\n\ndef preview_case(path: Path, case_id: str) -> dict:\n    case = case_by_id(case_id)\n    with closing(open_readonly(path)) as conn:\n        return record_for_case(conn, case, latest_date(conn))\n",
      "highlight": [
        [
          48,
          51
        ]
      ],
      "goal": "Preview one case without resolving ambiguity",
      "mentor": [
        "A learner can inspect any case by ID from the installed command. Open the same read only connection, obtain the actual date anchor and preserve unresolved clarification behavior."
      ],
      "check": "Does previewing A01 execute a spend ranking?",
      "links": [
        66,
        26,
        69
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:73"
    },
    {
      "id": 74,
      "title": "Build all records against one date anchor",
      "phase": "Execute and export gold results",
      "path": "src/chinook_gold/gold.py",
      "snapshot": "import json\nfrom contextlib import closing\nfrom pathlib import Path\n\nfrom store_sql.database import open_readonly\nfrom .cases import CASES, Case\nfrom .database import DATASET_VERSION, SOURCE_SHA256, fetch_result, latest_date\n\n\ndef case_by_id(case_id: str) -> Case:\n    for case in CASES:\n        if case.id == case_id:\n            return case\n    raise ValueError(\"Unknown case ID.\")\n\n\ndef parameters(sql: str, anchor: str) -> dict[str, str]:\n    return {\"latest_date\": anchor} if \":latest_date\" in sql else {}\n\n\ndef execute_reference(conn, sql: str, anchor: str) -> dict:\n    params = parameters(sql, anchor)\n    result = fetch_result(conn, sql, params)\n    return {\"gold_sql\": sql, \"params\": params,\n            \"expected_columns\": result.columns, \"expected_rows\": result.rows}\n\n\ndef record_for_case(conn, case: Case, anchor: str, *, resolve: bool = False) -> dict:\n    record = {\"id\": case.id, \"type\": case.category, \"question\": case.question,\n              \"order_sensitive\": case.order_sensitive, \"dataset_version\": DATASET_VERSION,\n              \"source_sha256\": SOURCE_SHA256, \"latest_date\": anchor}\n    if case.gold_sql is not None:\n        record.update(execute_reference(conn, case.gold_sql, anchor))\n        return record\n    record.update({\"gold_sql\": None, \"params\": None,\n                   \"expected_columns\": None, \"expected_rows\": None,\n                   \"expected_clarification\": case.clarification,\n                   \"clarified_question\": case.clarified_question,\n                   \"resolved_gold_sql\": case.resolved_gold_sql,\n                   \"resolved_params\": parameters(case.resolved_gold_sql, anchor)})\n    if resolve:\n        resolved = execute_reference(conn, case.resolved_gold_sql, anchor)\n        record[\"resolved_expected_columns\"] = resolved[\"expected_columns\"]\n        record[\"resolved_expected_rows\"] = resolved[\"expected_rows\"]\n    return record\n\n\ndef preview_case(path: Path, case_id: str) -> dict:\n    case = case_by_id(case_id)\n    with closing(open_readonly(path)) as conn:\n        return record_for_case(conn, case, latest_date(conn))\n\n\ndef build_records(path: Path) -> list[dict]:\n    with closing(open_readonly(path)) as conn:\n        conn.execute(\"BEGIN\")\n        anchor = latest_date(conn)\n        return [record_for_case(conn, case, anchor, resolve=True) for case in CASES]\n",
      "highlight": [
        [
          54,
          58
        ]
      ],
      "goal": "Build all records against one date anchor",
      "mentor": [
        "Generate the complete reference dataset on one read only connection. Obtain its latest date once so all time questions use consistent boundaries while executing the authored statements."
      ],
      "check": "Why compute the latest date once during export?",
      "links": [
        26,
        69
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:74"
    },
    {
      "id": 75,
      "title": "Write the benchmark as JSON Lines without overwriting",
      "phase": "Execute and export gold results",
      "path": "src/chinook_gold/gold.py",
      "snapshot": "import json\nfrom contextlib import closing\nfrom pathlib import Path\n\nfrom store_sql.database import open_readonly\nfrom .cases import CASES, Case\nfrom .database import DATASET_VERSION, SOURCE_SHA256, fetch_result, latest_date\n\n\ndef case_by_id(case_id: str) -> Case:\n    for case in CASES:\n        if case.id == case_id:\n            return case\n    raise ValueError(\"Unknown case ID.\")\n\n\ndef parameters(sql: str, anchor: str) -> dict[str, str]:\n    return {\"latest_date\": anchor} if \":latest_date\" in sql else {}\n\n\ndef execute_reference(conn, sql: str, anchor: str) -> dict:\n    params = parameters(sql, anchor)\n    result = fetch_result(conn, sql, params)\n    return {\"gold_sql\": sql, \"params\": params,\n            \"expected_columns\": result.columns, \"expected_rows\": result.rows}\n\n\ndef record_for_case(conn, case: Case, anchor: str, *, resolve: bool = False) -> dict:\n    record = {\"id\": case.id, \"type\": case.category, \"question\": case.question,\n              \"order_sensitive\": case.order_sensitive, \"dataset_version\": DATASET_VERSION,\n              \"source_sha256\": SOURCE_SHA256, \"latest_date\": anchor}\n    if case.gold_sql is not None:\n        record.update(execute_reference(conn, case.gold_sql, anchor))\n        return record\n    record.update({\"gold_sql\": None, \"params\": None,\n                   \"expected_columns\": None, \"expected_rows\": None,\n                   \"expected_clarification\": case.clarification,\n                   \"clarified_question\": case.clarified_question,\n                   \"resolved_gold_sql\": case.resolved_gold_sql,\n                   \"resolved_params\": parameters(case.resolved_gold_sql, anchor)})\n    if resolve:\n        resolved = execute_reference(conn, case.resolved_gold_sql, anchor)\n        record[\"resolved_expected_columns\"] = resolved[\"expected_columns\"]\n        record[\"resolved_expected_rows\"] = resolved[\"expected_rows\"]\n    return record\n\n\ndef preview_case(path: Path, case_id: str) -> dict:\n    case = case_by_id(case_id)\n    with closing(open_readonly(path)) as conn:\n        return record_for_case(conn, case, latest_date(conn))\n\n\ndef build_records(path: Path) -> list[dict]:\n    with closing(open_readonly(path)) as conn:\n        conn.execute(\"BEGIN\")\n        anchor = latest_date(conn)\n        return [record_for_case(conn, case, anchor, resolve=True) for case in CASES]\n\n\ndef write_gold(path: Path, output: Path) -> dict:\n    records = build_records(path)\n    with output.open(\"x\", encoding=\"utf-8\") as handle:\n        for record in records:\n            handle.write(json.dumps(record, ensure_ascii=False) + \"\\n\")\n",
      "highlight": [
        [
          61,
          65
        ]
      ],
      "goal": "Write the benchmark as JSON Lines without overwriting",
      "mentor": [
        "A JSON Lines file stores one complete JSON object per line, making cases easy to process independently. Build all records first and create the output file exclusively."
      ],
      "check": "Why use open mode x for the benchmark output?",
      "links": [
        74
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:75"
    },
    {
      "id": 76,
      "title": "Summarize counts from actual generated records",
      "phase": "Execute and export gold results",
      "path": "src/chinook_gold/gold.py",
      "snapshot": "import json\nfrom contextlib import closing\nfrom pathlib import Path\n\nfrom store_sql.database import open_readonly\nfrom .cases import CASES, Case\nfrom .database import DATASET_VERSION, SOURCE_SHA256, fetch_result, latest_date\n\n\ndef case_by_id(case_id: str) -> Case:\n    for case in CASES:\n        if case.id == case_id:\n            return case\n    raise ValueError(\"Unknown case ID.\")\n\n\ndef parameters(sql: str, anchor: str) -> dict[str, str]:\n    return {\"latest_date\": anchor} if \":latest_date\" in sql else {}\n\n\ndef execute_reference(conn, sql: str, anchor: str) -> dict:\n    params = parameters(sql, anchor)\n    result = fetch_result(conn, sql, params)\n    return {\"gold_sql\": sql, \"params\": params,\n            \"expected_columns\": result.columns, \"expected_rows\": result.rows}\n\n\ndef record_for_case(conn, case: Case, anchor: str, *, resolve: bool = False) -> dict:\n    record = {\"id\": case.id, \"type\": case.category, \"question\": case.question,\n              \"order_sensitive\": case.order_sensitive, \"dataset_version\": DATASET_VERSION,\n              \"source_sha256\": SOURCE_SHA256, \"latest_date\": anchor}\n    if case.gold_sql is not None:\n        record.update(execute_reference(conn, case.gold_sql, anchor))\n        return record\n    record.update({\"gold_sql\": None, \"params\": None,\n                   \"expected_columns\": None, \"expected_rows\": None,\n                   \"expected_clarification\": case.clarification,\n                   \"clarified_question\": case.clarified_question,\n                   \"resolved_gold_sql\": case.resolved_gold_sql,\n                   \"resolved_params\": parameters(case.resolved_gold_sql, anchor)})\n    if resolve:\n        resolved = execute_reference(conn, case.resolved_gold_sql, anchor)\n        record[\"resolved_expected_columns\"] = resolved[\"expected_columns\"]\n        record[\"resolved_expected_rows\"] = resolved[\"expected_rows\"]\n    return record\n\n\ndef preview_case(path: Path, case_id: str) -> dict:\n    case = case_by_id(case_id)\n    with closing(open_readonly(path)) as conn:\n        return record_for_case(conn, case, latest_date(conn))\n\n\ndef build_records(path: Path) -> list[dict]:\n    with closing(open_readonly(path)) as conn:\n        conn.execute(\"BEGIN\")\n        anchor = latest_date(conn)\n        return [record_for_case(conn, case, anchor, resolve=True) for case in CASES]\n\n\ndef write_gold(path: Path, output: Path) -> dict:\n    records = build_records(path)\n    with output.open(\"x\", encoding=\"utf-8\") as handle:\n        for record in records:\n            handle.write(json.dumps(record, ensure_ascii=False) + \"\\n\")\n    counts = {category: sum(r[\"type\"] == category for r in records)\n              for category in (\"single_table\", \"join_aggregation\", \"time_comparison\", \"ambiguous\")}\n    return {\"total\": len(records),\n            \"answerable\": sum(r[\"gold_sql\"] is not None for r in records),\n            \"categories\": counts, \"latest_date\": records[0][\"latest_date\"]}\n",
      "highlight": [
        [
          66,
          70
        ]
      ],
      "goal": "Summarize counts from actual generated records",
      "mentor": [
        "Provide a concise terminal summary derived from the emitted records rather than hardcoded success claims. Count answerable questions, each category and the common dataset anchor."
      ],
      "check": "How many answerable records should this export derive?",
      "links": [
        32
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:76"
    },
    {
      "id": 77,
      "title": "Create the installed explorer command",
      "phase": "Execute and export gold results",
      "path": "src/chinook_gold/cli.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the installed explorer command",
      "mentor": [
        "The source catalog and gold execution logic now exist. Connect a simple terminal interface to initialization, schema exploration, case preview and benchmark export for an independent local run."
      ],
      "check": "Which actions will the terminal expose?",
      "links": [],
      "command": "touch src/chinook_gold/cli.py",
      "output": "Expected: empty src/chinook_gold/cli.py created.",
      "focus": null,
      "eventId": "file:src/chinook_gold/cli.py"
    },
    {
      "id": 78,
      "title": "Import command handling and database operations",
      "phase": "Execute and export gold results",
      "path": "src/chinook_gold/cli.py",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom contextlib import closing\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom store_sql.database import open_readonly\n",
      "highlight": [
        [
          1,
          9
        ]
      ],
      "goal": "Import command handling and database operations",
      "mentor": [
        "Bring in the parser and the real local database functions. The terminal will serialize result records and handle expected file or SQLite errors with clear exit codes."
      ],
      "check": "What format will the CLI print?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:78"
    },
    {
      "id": 79,
      "title": "Connect the explorer and gold modules",
      "phase": "Execute and export gold results",
      "path": "src/chinook_gold/cli.py",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom contextlib import closing\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom store_sql.database import open_readonly\nfrom .database import initialize, list_tables, describe_table, latest_date\nfrom .gold import preview_case, write_gold\n",
      "highlight": [
        [
          10,
          11
        ]
      ],
      "goal": "Connect the explorer and gold modules",
      "mentor": [
        "Import our new modules rather than duplicating their queries or data management. Each CLI action delegates to a specific function with a focused responsibility."
      ],
      "check": "What function handles schema inspection?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:79"
    },
    {
      "id": 80,
      "title": "Define required actions and database paths",
      "phase": "Execute and export gold results",
      "path": "src/chinook_gold/cli.py",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom contextlib import closing\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom store_sql.database import open_readonly\nfrom .database import initialize, list_tables, describe_table, latest_date\nfrom .gold import preview_case, write_gold\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Explore Chinook and execute authored gold cases.\")\n    actions = parser.add_subparsers(dest=\"action\", required=True)\n    for action in (\"init\", \"explore\", \"schema\", \"case\", \"build-gold\"):\n        sub = actions.add_parser(action)\n        sub.add_argument(\"db\", type=Path)\n",
      "highlight": [
        [
          14,
          19
        ]
      ],
      "goal": "Define required actions and database paths",
      "mentor": [
        "Create required subcommands with a database argument for each. Use the same path contract established in the fundamentals lesson while exposing new benchmark-specific operations."
      ],
      "check": "Why make subcommands required?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:80"
    },
    {
      "id": 81,
      "title": "Add action-specific arguments",
      "phase": "Execute and export gold results",
      "path": "src/chinook_gold/cli.py",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom contextlib import closing\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom store_sql.database import open_readonly\nfrom .database import initialize, list_tables, describe_table, latest_date\nfrom .gold import preview_case, write_gold\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Explore Chinook and execute authored gold cases.\")\n    actions = parser.add_subparsers(dest=\"action\", required=True)\n    for action in (\"init\", \"explore\", \"schema\", \"case\", \"build-gold\"):\n        sub = actions.add_parser(action)\n        sub.add_argument(\"db\", type=Path)\n        if action == \"schema\":\n            sub.add_argument(\"table\")\n        if action == \"case\":\n            sub.add_argument(\"case_id\")\n        if action == \"build-gold\":\n            sub.add_argument(\"output\", type=Path)\n    args = parser.parse_args()\n",
      "highlight": [
        [
          20,
          26
        ]
      ],
      "goal": "Add action-specific arguments",
      "mentor": [
        "Schema inspection needs a table name, case preview needs a stable ID, and gold export needs a new file path. Attach only those arguments to their respective commands."
      ],
      "check": "Why does build-gold need an output path?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:81"
    },
    {
      "id": 82,
      "title": "Dispatch initialization and read-only exploration",
      "phase": "Execute and export gold results",
      "path": "src/chinook_gold/cli.py",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom contextlib import closing\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom store_sql.database import open_readonly\nfrom .database import initialize, list_tables, describe_table, latest_date\nfrom .gold import preview_case, write_gold\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Explore Chinook and execute authored gold cases.\")\n    actions = parser.add_subparsers(dest=\"action\", required=True)\n    for action in (\"init\", \"explore\", \"schema\", \"case\", \"build-gold\"):\n        sub = actions.add_parser(action)\n        sub.add_argument(\"db\", type=Path)\n        if action == \"schema\":\n            sub.add_argument(\"table\")\n        if action == \"case\":\n            sub.add_argument(\"case_id\")\n        if action == \"build-gold\":\n            sub.add_argument(\"output\", type=Path)\n    args = parser.parse_args()\n    try:\n        if args.action == \"init\":\n            initialize(args.db)\n            result = {\"created\": True, \"tables\": len(list_tables(args.db))}\n        elif args.action == \"explore\":\n            with closing(open_readonly(args.db)) as conn:\n                result = {\"tables\": list_tables(args.db), \"latest_date\": latest_date(conn)}\n",
      "highlight": [
        [
          27,
          33
        ]
      ],
      "goal": "Dispatch initialization and read-only exploration",
      "mentor": [
        "Setup explicitly creates the fixture and returns its table count. Exploration instead opens the existing database read only and returns the schema catalogue and actual latest invoice date."
      ],
      "check": "What extra information does explore return?",
      "links": [
        22,
        24,
        26
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:82"
    },
    {
      "id": 83,
      "title": "Dispatch schema, case preview and export",
      "phase": "Execute and export gold results",
      "path": "src/chinook_gold/cli.py",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom contextlib import closing\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom store_sql.database import open_readonly\nfrom .database import initialize, list_tables, describe_table, latest_date\nfrom .gold import preview_case, write_gold\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Explore Chinook and execute authored gold cases.\")\n    actions = parser.add_subparsers(dest=\"action\", required=True)\n    for action in (\"init\", \"explore\", \"schema\", \"case\", \"build-gold\"):\n        sub = actions.add_parser(action)\n        sub.add_argument(\"db\", type=Path)\n        if action == \"schema\":\n            sub.add_argument(\"table\")\n        if action == \"case\":\n            sub.add_argument(\"case_id\")\n        if action == \"build-gold\":\n            sub.add_argument(\"output\", type=Path)\n    args = parser.parse_args()\n    try:\n        if args.action == \"init\":\n            initialize(args.db)\n            result = {\"created\": True, \"tables\": len(list_tables(args.db))}\n        elif args.action == \"explore\":\n            with closing(open_readonly(args.db)) as conn:\n                result = {\"tables\": list_tables(args.db), \"latest_date\": latest_date(conn)}\n        elif args.action == \"schema\":\n            result = asdict(describe_table(args.db, args.table))\n        elif args.action == \"case\":\n            result = preview_case(args.db, args.case_id)\n        else:\n            result = write_gold(args.db, args.output)\n        print(json.dumps(result, ensure_ascii=False))\n",
      "highlight": [
        [
          34,
          40
        ]
      ],
      "goal": "Dispatch schema, case preview and export",
      "mentor": [
        "Route the remaining actions to focused functions. A case preview never assumes an ambiguous interpretation, while explicit export deliberately computes the separate resolved reference rows."
      ],
      "check": "Which action generates all thirty records?",
      "links": [
        25,
        73,
        75
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:83"
    },
    {
      "id": 84,
      "title": "Report controlled operation failures",
      "phase": "Execute and export gold results",
      "path": "src/chinook_gold/cli.py",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom contextlib import closing\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom store_sql.database import open_readonly\nfrom .database import initialize, list_tables, describe_table, latest_date\nfrom .gold import preview_case, write_gold\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Explore Chinook and execute authored gold cases.\")\n    actions = parser.add_subparsers(dest=\"action\", required=True)\n    for action in (\"init\", \"explore\", \"schema\", \"case\", \"build-gold\"):\n        sub = actions.add_parser(action)\n        sub.add_argument(\"db\", type=Path)\n        if action == \"schema\":\n            sub.add_argument(\"table\")\n        if action == \"case\":\n            sub.add_argument(\"case_id\")\n        if action == \"build-gold\":\n            sub.add_argument(\"output\", type=Path)\n    args = parser.parse_args()\n    try:\n        if args.action == \"init\":\n            initialize(args.db)\n            result = {\"created\": True, \"tables\": len(list_tables(args.db))}\n        elif args.action == \"explore\":\n            with closing(open_readonly(args.db)) as conn:\n                result = {\"tables\": list_tables(args.db), \"latest_date\": latest_date(conn)}\n        elif args.action == \"schema\":\n            result = asdict(describe_table(args.db, args.table))\n        elif args.action == \"case\":\n            result = preview_case(args.db, args.case_id)\n        else:\n            result = write_gold(args.db, args.output)\n        print(json.dumps(result, ensure_ascii=False))\n    except (OSError, ValueError, sqlite3.Error) as error:\n        print(f\"Error: {error}\", file=sys.stderr)\n        return 1\n    return 0\n",
      "highlight": [
        [
          41,
          44
        ]
      ],
      "goal": "Report controlled operation failures",
      "mentor": [
        "Finish with a consistent failure status. A missing database, unknown case, invalid metadata request or existing export file must produce an explicit message rather than a fabricated result."
      ],
      "check": "What does exit code one indicate?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:84"
    },
    {
      "id": 85,
      "title": "Create independent benchmark tests",
      "phase": "Verify the benchmark",
      "path": "tests/test_gold.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create independent benchmark tests",
      "mentor": [
        "Now that the installed command has real functionality, add tests for dataset provenance, query counts, ambiguity, date anchoring and the connection boundary using actual SQLite files."
      ],
      "check": "Why test the exported records as well as SQL functions?",
      "links": [],
      "command": "touch tests/test_gold.py",
      "output": "Expected: empty tests/test_gold.py created.",
      "focus": null,
      "eventId": "file:tests/test_gold.py"
    },
    {
      "id": 86,
      "title": "Import actual upstream and benchmark interfaces",
      "phase": "Verify the benchmark",
      "path": "tests/test_gold.py",
      "snapshot": "import json\nimport sqlite3\nfrom collections import Counter\nfrom contextlib import closing\nfrom pathlib import Path\n\nimport pytest\nfrom store_sql.database import open_readonly\nfrom chinook_gold.cases import CASES\n",
      "highlight": [
        [
          1,
          9
        ]
      ],
      "goal": "Import actual upstream and benchmark interfaces",
      "mentor": [
        "Tests will invoke the same real installed database and gold functions used in the CLI. Import pytest, SQLite and file tools to exercise real data and controlled failures."
      ],
      "check": "Do these tests require a language model?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:86"
    },
    {
      "id": 87,
      "title": "Import actual initialization and gold functions",
      "phase": "Verify the benchmark",
      "path": "tests/test_gold.py",
      "snapshot": "import json\nimport sqlite3\nfrom collections import Counter\nfrom contextlib import closing\nfrom pathlib import Path\n\nimport pytest\nfrom store_sql.database import open_readonly\nfrom chinook_gold.cases import CASES\nfrom chinook_gold.database import initialize, list_tables, describe_table, latest_date\nfrom chinook_gold.gold import build_records, preview_case, write_gold\n",
      "highlight": [
        [
          10,
          11
        ]
      ],
      "goal": "Import actual initialization and gold functions",
      "mentor": [
        "Use the public functions directly rather than mock results. Their contracts distinguish source metadata, unresolved previews and executed records, all of which the tests need to verify."
      ],
      "check": "Where is the benchmark generation logic tested?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:87"
    },
    {
      "id": 88,
      "title": "Initialize the pinned fixture for isolated tests",
      "phase": "Verify the benchmark",
      "path": "tests/test_gold.py",
      "snapshot": "import json\nimport sqlite3\nfrom collections import Counter\nfrom contextlib import closing\nfrom pathlib import Path\n\nimport pytest\nfrom store_sql.database import open_readonly\nfrom chinook_gold.cases import CASES\nfrom chinook_gold.database import initialize, list_tables, describe_table, latest_date\nfrom chinook_gold.gold import build_records, preview_case, write_gold\n\n\n@pytest.fixture(scope=\"session\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n",
      "highlight": [
        [
          14,
          18
        ]
      ],
      "goal": "Initialize the pinned fixture for isolated tests",
      "mentor": [
        "Use a session scoped temporary directory because loading the original dataset is shared setup for these read only checks. Individual mutation tests will use disposable separate files."
      ],
      "check": "Why use a fresh database in a temporary directory?",
      "links": [
        22
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:88"
    },
    {
      "id": 89,
      "title": "Verify real table and schema metadata",
      "phase": "Verify the benchmark",
      "path": "tests/test_gold.py",
      "snapshot": "import json\nimport sqlite3\nfrom collections import Counter\nfrom contextlib import closing\nfrom pathlib import Path\n\nimport pytest\nfrom store_sql.database import open_readonly\nfrom chinook_gold.cases import CASES\nfrom chinook_gold.database import initialize, list_tables, describe_table, latest_date\nfrom chinook_gold.gold import build_records, preview_case, write_gold\n\n\n@pytest.fixture(scope=\"session\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_schema(db):\n    assert len(list_tables(db)) == 11\n    assert {\"Customer\", \"Invoice\", \"InvoiceLine\", \"Track\", \"Genre\"} <= set(list_tables(db))\n    info = describe_table(db, \"InvoiceLine\")\n    assert info.rows[0][0] == \"InvoiceLineId\"\n    assert info.rows[0][2] == 1\n",
      "highlight": [
        [
          21,
          26
        ]
      ],
      "goal": "Verify real table and schema metadata",
      "mentor": [
        "Assert the exact official table count and key names, then inspect the InvoiceLine column metadata. The result should come from SQLite itself rather than hardcoded display data."
      ],
      "check": "Which table connects invoices to tracks?",
      "links": [
        25
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:89"
    },
    {
      "id": 90,
      "title": "Verify the exact category mix and case IDs",
      "phase": "Verify the benchmark",
      "path": "tests/test_gold.py",
      "snapshot": "import json\nimport sqlite3\nfrom collections import Counter\nfrom contextlib import closing\nfrom pathlib import Path\n\nimport pytest\nfrom store_sql.database import open_readonly\nfrom chinook_gold.cases import CASES\nfrom chinook_gold.database import initialize, list_tables, describe_table, latest_date\nfrom chinook_gold.gold import build_records, preview_case, write_gold\n\n\n@pytest.fixture(scope=\"session\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_schema(db):\n    assert len(list_tables(db)) == 11\n    assert {\"Customer\", \"Invoice\", \"InvoiceLine\", \"Track\", \"Genre\"} <= set(list_tables(db))\n    info = describe_table(db, \"InvoiceLine\")\n    assert info.rows[0][0] == \"InvoiceLineId\"\n    assert info.rows[0][2] == 1\n\n\ndef test_case_mix():\n    assert len(CASES) == 30\n    assert len({c.id for c in CASES}) == 30\n    assert Counter(c.category for c in CASES) == {\n        \"single_table\": 10, \"join_aggregation\": 12, \"time_comparison\": 5, \"ambiguous\": 3}\n",
      "highlight": [
        [
          29,
          33
        ]
      ],
      "goal": "Verify the exact category mix and case IDs",
      "mentor": [
        "Every expected category must occur the specified number of times. Check IDs for uniqueness so downstream comparisons cannot accidentally collapse or confuse two separate questions."
      ],
      "check": "What mix must the benchmark preserve?",
      "links": [
        32
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:90"
    },
    {
      "id": 91,
      "title": "Verify independent known single-table and aggregate totals",
      "phase": "Verify the benchmark",
      "path": "tests/test_gold.py",
      "snapshot": "import json\nimport sqlite3\nfrom collections import Counter\nfrom contextlib import closing\nfrom pathlib import Path\n\nimport pytest\nfrom store_sql.database import open_readonly\nfrom chinook_gold.cases import CASES\nfrom chinook_gold.database import initialize, list_tables, describe_table, latest_date\nfrom chinook_gold.gold import build_records, preview_case, write_gold\n\n\n@pytest.fixture(scope=\"session\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_schema(db):\n    assert len(list_tables(db)) == 11\n    assert {\"Customer\", \"Invoice\", \"InvoiceLine\", \"Track\", \"Genre\"} <= set(list_tables(db))\n    info = describe_table(db, \"InvoiceLine\")\n    assert info.rows[0][0] == \"InvoiceLineId\"\n    assert info.rows[0][2] == 1\n\n\ndef test_case_mix():\n    assert len(CASES) == 30\n    assert len({c.id for c in CASES}) == 30\n    assert Counter(c.category for c in CASES) == {\n        \"single_table\": 10, \"join_aggregation\": 12, \"time_comparison\": 5, \"ambiguous\": 3}\n\n\ndef test_known_totals(db):\n    assert preview_case(db, \"S01\")[\"expected_rows\"] == [(3503,)]\n    assert preview_case(db, \"S02\")[\"expected_rows\"] == [(59,)]\n    assert preview_case(db, \"S10\")[\"expected_rows\"] == [(232860,)]\n    assert preview_case(db, \"J11\")[\"expected_rows\"] == [(0,)]\n",
      "highlight": [
        [
          36,
          40
        ]
      ],
      "goal": "Verify independent known single-table and aggregate totals",
      "mentor": [
        "Compare selected query results with fixed known facts from the actual Chinook release. Independent assertions establish that the fixture and reference execution are not merely returning plausible numbers."
      ],
      "check": "How many tracks are in this official fixture?",
      "links": [
        33,
        34,
        42,
        53
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:91"
    },
    {
      "id": 92,
      "title": "Verify an actual grouped rank with stable tie-breaking",
      "phase": "Verify the benchmark",
      "path": "tests/test_gold.py",
      "snapshot": "import json\nimport sqlite3\nfrom collections import Counter\nfrom contextlib import closing\nfrom pathlib import Path\n\nimport pytest\nfrom store_sql.database import open_readonly\nfrom chinook_gold.cases import CASES\nfrom chinook_gold.database import initialize, list_tables, describe_table, latest_date\nfrom chinook_gold.gold import build_records, preview_case, write_gold\n\n\n@pytest.fixture(scope=\"session\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_schema(db):\n    assert len(list_tables(db)) == 11\n    assert {\"Customer\", \"Invoice\", \"InvoiceLine\", \"Track\", \"Genre\"} <= set(list_tables(db))\n    info = describe_table(db, \"InvoiceLine\")\n    assert info.rows[0][0] == \"InvoiceLineId\"\n    assert info.rows[0][2] == 1\n\n\ndef test_case_mix():\n    assert len(CASES) == 30\n    assert len({c.id for c in CASES}) == 30\n    assert Counter(c.category for c in CASES) == {\n        \"single_table\": 10, \"join_aggregation\": 12, \"time_comparison\": 5, \"ambiguous\": 3}\n\n\ndef test_known_totals(db):\n    assert preview_case(db, \"S01\")[\"expected_rows\"] == [(3503,)]\n    assert preview_case(db, \"S02\")[\"expected_rows\"] == [(59,)]\n    assert preview_case(db, \"S10\")[\"expected_rows\"] == [(232860,)]\n    assert preview_case(db, \"J11\")[\"expected_rows\"] == [(0,)]\n\n\ndef test_country_rank(db):\n    rows = preview_case(db, \"J01\")[\"expected_rows\"]\n    assert rows == [(\"USA\", 13), (\"Canada\", 8), (\"Brazil\", 5), (\"France\", 5), (\"Germany\", 4)]\n    assert preview_case(db, \"J01\")[\"order_sensitive\"] is True\n",
      "highlight": [
        [
          43,
          46
        ]
      ],
      "goal": "Verify an actual grouped rank with stable tie-breaking",
      "mentor": [
        "Select the leading customer countries by count and compare the exact result list. This check tests aggregation, deterministic ordering and the declared tie rule together."
      ],
      "check": "Which country has the highest customer count in Chinook?",
      "links": [
        43
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:92"
    },
    {
      "id": 93,
      "title": "Verify unresolved previews never return answer rows",
      "phase": "Verify the benchmark",
      "path": "tests/test_gold.py",
      "snapshot": "import json\nimport sqlite3\nfrom collections import Counter\nfrom contextlib import closing\nfrom pathlib import Path\n\nimport pytest\nfrom store_sql.database import open_readonly\nfrom chinook_gold.cases import CASES\nfrom chinook_gold.database import initialize, list_tables, describe_table, latest_date\nfrom chinook_gold.gold import build_records, preview_case, write_gold\n\n\n@pytest.fixture(scope=\"session\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_schema(db):\n    assert len(list_tables(db)) == 11\n    assert {\"Customer\", \"Invoice\", \"InvoiceLine\", \"Track\", \"Genre\"} <= set(list_tables(db))\n    info = describe_table(db, \"InvoiceLine\")\n    assert info.rows[0][0] == \"InvoiceLineId\"\n    assert info.rows[0][2] == 1\n\n\ndef test_case_mix():\n    assert len(CASES) == 30\n    assert len({c.id for c in CASES}) == 30\n    assert Counter(c.category for c in CASES) == {\n        \"single_table\": 10, \"join_aggregation\": 12, \"time_comparison\": 5, \"ambiguous\": 3}\n\n\ndef test_known_totals(db):\n    assert preview_case(db, \"S01\")[\"expected_rows\"] == [(3503,)]\n    assert preview_case(db, \"S02\")[\"expected_rows\"] == [(59,)]\n    assert preview_case(db, \"S10\")[\"expected_rows\"] == [(232860,)]\n    assert preview_case(db, \"J11\")[\"expected_rows\"] == [(0,)]\n\n\ndef test_country_rank(db):\n    rows = preview_case(db, \"J01\")[\"expected_rows\"]\n    assert rows == [(\"USA\", 13), (\"Canada\", 8), (\"Brazil\", 5), (\"France\", 5), (\"Germany\", 4)]\n    assert preview_case(db, \"J01\")[\"order_sensitive\"] is True\n\n\n@pytest.mark.parametrize(\"case_id\", [\"A01\", \"A02\", \"A03\"])\ndef test_ambiguous_preview(db, case_id):\n    record = preview_case(db, case_id)\n    assert record[\"gold_sql\"] is None and record[\"expected_rows\"] is None\n    assert record[\"expected_clarification\"] and record[\"resolved_gold_sql\"]\n    assert \"resolved_expected_rows\" not in record\n",
      "highlight": [
        [
          49,
          54
        ]
      ],
      "goal": "Verify unresolved previews never return answer rows",
      "mentor": [
        "For every ambiguous case, preview the original question without resolving it. Assert absent primary SQL and rows, a concrete clarification and a separate eventual reference statement."
      ],
      "check": "What should the original ambiguous results contain?",
      "links": [
        73
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:93"
    },
    {
      "id": 94,
      "title": "Verify all thirty executed and unresolved records",
      "phase": "Verify the benchmark",
      "path": "tests/test_gold.py",
      "snapshot": "import json\nimport sqlite3\nfrom collections import Counter\nfrom contextlib import closing\nfrom pathlib import Path\n\nimport pytest\nfrom store_sql.database import open_readonly\nfrom chinook_gold.cases import CASES\nfrom chinook_gold.database import initialize, list_tables, describe_table, latest_date\nfrom chinook_gold.gold import build_records, preview_case, write_gold\n\n\n@pytest.fixture(scope=\"session\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_schema(db):\n    assert len(list_tables(db)) == 11\n    assert {\"Customer\", \"Invoice\", \"InvoiceLine\", \"Track\", \"Genre\"} <= set(list_tables(db))\n    info = describe_table(db, \"InvoiceLine\")\n    assert info.rows[0][0] == \"InvoiceLineId\"\n    assert info.rows[0][2] == 1\n\n\ndef test_case_mix():\n    assert len(CASES) == 30\n    assert len({c.id for c in CASES}) == 30\n    assert Counter(c.category for c in CASES) == {\n        \"single_table\": 10, \"join_aggregation\": 12, \"time_comparison\": 5, \"ambiguous\": 3}\n\n\ndef test_known_totals(db):\n    assert preview_case(db, \"S01\")[\"expected_rows\"] == [(3503,)]\n    assert preview_case(db, \"S02\")[\"expected_rows\"] == [(59,)]\n    assert preview_case(db, \"S10\")[\"expected_rows\"] == [(232860,)]\n    assert preview_case(db, \"J11\")[\"expected_rows\"] == [(0,)]\n\n\ndef test_country_rank(db):\n    rows = preview_case(db, \"J01\")[\"expected_rows\"]\n    assert rows == [(\"USA\", 13), (\"Canada\", 8), (\"Brazil\", 5), (\"France\", 5), (\"Germany\", 4)]\n    assert preview_case(db, \"J01\")[\"order_sensitive\"] is True\n\n\n@pytest.mark.parametrize(\"case_id\", [\"A01\", \"A02\", \"A03\"])\ndef test_ambiguous_preview(db, case_id):\n    record = preview_case(db, case_id)\n    assert record[\"gold_sql\"] is None and record[\"expected_rows\"] is None\n    assert record[\"expected_clarification\"] and record[\"resolved_gold_sql\"]\n    assert \"resolved_expected_rows\" not in record\n\n\ndef test_build_records(db):\n    records = build_records(db)\n    assert sum(r[\"gold_sql\"] is not None for r in records) == 27\n    assert all(r[\"expected_columns\"] is not None for r in records[:27])\n    assert all(r[\"expected_rows\"] is None and r[\"resolved_expected_rows\"] is not None\n               for r in records[27:])\n    assert {r[\"latest_date\"] for r in records} == {\"2025-12-22\"}\n",
      "highlight": [
        [
          57,
          63
        ]
      ],
      "goal": "Verify all thirty executed and unresolved records",
      "mentor": [
        "Build the full gold dataset against actual SQLite. Separate answerable cases from unresolved records and check the resolved results only in their own fields, never primary answers."
      ],
      "check": "How are resolved results distinguished in the export?",
      "links": [
        74
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:94"
    },
    {
      "id": 95,
      "title": "Verify time queries bind the observed latest date",
      "phase": "Verify the benchmark",
      "path": "tests/test_gold.py",
      "snapshot": "import json\nimport sqlite3\nfrom collections import Counter\nfrom contextlib import closing\nfrom pathlib import Path\n\nimport pytest\nfrom store_sql.database import open_readonly\nfrom chinook_gold.cases import CASES\nfrom chinook_gold.database import initialize, list_tables, describe_table, latest_date\nfrom chinook_gold.gold import build_records, preview_case, write_gold\n\n\n@pytest.fixture(scope=\"session\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_schema(db):\n    assert len(list_tables(db)) == 11\n    assert {\"Customer\", \"Invoice\", \"InvoiceLine\", \"Track\", \"Genre\"} <= set(list_tables(db))\n    info = describe_table(db, \"InvoiceLine\")\n    assert info.rows[0][0] == \"InvoiceLineId\"\n    assert info.rows[0][2] == 1\n\n\ndef test_case_mix():\n    assert len(CASES) == 30\n    assert len({c.id for c in CASES}) == 30\n    assert Counter(c.category for c in CASES) == {\n        \"single_table\": 10, \"join_aggregation\": 12, \"time_comparison\": 5, \"ambiguous\": 3}\n\n\ndef test_known_totals(db):\n    assert preview_case(db, \"S01\")[\"expected_rows\"] == [(3503,)]\n    assert preview_case(db, \"S02\")[\"expected_rows\"] == [(59,)]\n    assert preview_case(db, \"S10\")[\"expected_rows\"] == [(232860,)]\n    assert preview_case(db, \"J11\")[\"expected_rows\"] == [(0,)]\n\n\ndef test_country_rank(db):\n    rows = preview_case(db, \"J01\")[\"expected_rows\"]\n    assert rows == [(\"USA\", 13), (\"Canada\", 8), (\"Brazil\", 5), (\"France\", 5), (\"Germany\", 4)]\n    assert preview_case(db, \"J01\")[\"order_sensitive\"] is True\n\n\n@pytest.mark.parametrize(\"case_id\", [\"A01\", \"A02\", \"A03\"])\ndef test_ambiguous_preview(db, case_id):\n    record = preview_case(db, case_id)\n    assert record[\"gold_sql\"] is None and record[\"expected_rows\"] is None\n    assert record[\"expected_clarification\"] and record[\"resolved_gold_sql\"]\n    assert \"resolved_expected_rows\" not in record\n\n\ndef test_build_records(db):\n    records = build_records(db)\n    assert sum(r[\"gold_sql\"] is not None for r in records) == 27\n    assert all(r[\"expected_columns\"] is not None for r in records[:27])\n    assert all(r[\"expected_rows\"] is None and r[\"resolved_expected_rows\"] is not None\n               for r in records[27:])\n    assert {r[\"latest_date\"] for r in records} == {\"2025-12-22\"}\n\n\ndef test_time_anchor(db):\n    with closing(open_readonly(db)) as conn:\n        assert latest_date(conn) == \"2025-12-22\"\n    for case in CASES:\n        if case.category == \"time_comparison\":\n            record = preview_case(db, case.id)\n            assert record[\"params\"] == {\"latest_date\": \"2025-12-22\"}\n",
      "highlight": [
        [
          66,
          72
        ]
      ],
      "goal": "Verify time queries bind the observed latest date",
      "mentor": [
        "Read the maximum date from SQLite, then check the five time cases use it as a bound parameter. This guards against accidental reliance on the wall clock."
      ],
      "check": "What date is the actual end of this data?",
      "links": [
        67
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:95"
    },
    {
      "id": 96,
      "title": "Prove the anchor changes when the data changes",
      "phase": "Verify the benchmark",
      "path": "tests/test_gold.py",
      "snapshot": "import json\nimport sqlite3\nfrom collections import Counter\nfrom contextlib import closing\nfrom pathlib import Path\n\nimport pytest\nfrom store_sql.database import open_readonly\nfrom chinook_gold.cases import CASES\nfrom chinook_gold.database import initialize, list_tables, describe_table, latest_date\nfrom chinook_gold.gold import build_records, preview_case, write_gold\n\n\n@pytest.fixture(scope=\"session\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_schema(db):\n    assert len(list_tables(db)) == 11\n    assert {\"Customer\", \"Invoice\", \"InvoiceLine\", \"Track\", \"Genre\"} <= set(list_tables(db))\n    info = describe_table(db, \"InvoiceLine\")\n    assert info.rows[0][0] == \"InvoiceLineId\"\n    assert info.rows[0][2] == 1\n\n\ndef test_case_mix():\n    assert len(CASES) == 30\n    assert len({c.id for c in CASES}) == 30\n    assert Counter(c.category for c in CASES) == {\n        \"single_table\": 10, \"join_aggregation\": 12, \"time_comparison\": 5, \"ambiguous\": 3}\n\n\ndef test_known_totals(db):\n    assert preview_case(db, \"S01\")[\"expected_rows\"] == [(3503,)]\n    assert preview_case(db, \"S02\")[\"expected_rows\"] == [(59,)]\n    assert preview_case(db, \"S10\")[\"expected_rows\"] == [(232860,)]\n    assert preview_case(db, \"J11\")[\"expected_rows\"] == [(0,)]\n\n\ndef test_country_rank(db):\n    rows = preview_case(db, \"J01\")[\"expected_rows\"]\n    assert rows == [(\"USA\", 13), (\"Canada\", 8), (\"Brazil\", 5), (\"France\", 5), (\"Germany\", 4)]\n    assert preview_case(db, \"J01\")[\"order_sensitive\"] is True\n\n\n@pytest.mark.parametrize(\"case_id\", [\"A01\", \"A02\", \"A03\"])\ndef test_ambiguous_preview(db, case_id):\n    record = preview_case(db, case_id)\n    assert record[\"gold_sql\"] is None and record[\"expected_rows\"] is None\n    assert record[\"expected_clarification\"] and record[\"resolved_gold_sql\"]\n    assert \"resolved_expected_rows\" not in record\n\n\ndef test_build_records(db):\n    records = build_records(db)\n    assert sum(r[\"gold_sql\"] is not None for r in records) == 27\n    assert all(r[\"expected_columns\"] is not None for r in records[:27])\n    assert all(r[\"expected_rows\"] is None and r[\"resolved_expected_rows\"] is not None\n               for r in records[27:])\n    assert {r[\"latest_date\"] for r in records} == {\"2025-12-22\"}\n\n\ndef test_time_anchor(db):\n    with closing(open_readonly(db)) as conn:\n        assert latest_date(conn) == \"2025-12-22\"\n    for case in CASES:\n        if case.category == \"time_comparison\":\n            record = preview_case(db, case.id)\n            assert record[\"params\"] == {\"latest_date\": \"2025-12-22\"}\n\n\ndef test_changed_date_anchor(tmp_path):\n    path = tmp_path / \"shifted.db\"\n    initialize(path)\n    with closing(sqlite3.connect(path)) as conn:\n        conn.execute(\"UPDATE Invoice SET InvoiceDate = '2030-01-15 00:00:00' WHERE InvoiceId = 1\")\n        conn.commit()\n    assert preview_case(path, \"T01\")[\"params\"] == {\"latest_date\": \"2030-01-15\"}\n",
      "highlight": [
        [
          75,
          81
        ]
      ],
      "goal": "Prove the anchor changes when the data changes",
      "mentor": [
        "Create a separate fixture and move one invoice date forward only in that disposable file. Check the time question binds the changed latest date without using a fixed date literal."
      ],
      "check": "What does changing the latest invoice date demonstrate?",
      "links": [
        26
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:96"
    },
    {
      "id": 97,
      "title": "Prove read-only writes fail and preserve source rows",
      "phase": "Verify the benchmark",
      "path": "tests/test_gold.py",
      "snapshot": "import json\nimport sqlite3\nfrom collections import Counter\nfrom contextlib import closing\nfrom pathlib import Path\n\nimport pytest\nfrom store_sql.database import open_readonly\nfrom chinook_gold.cases import CASES\nfrom chinook_gold.database import initialize, list_tables, describe_table, latest_date\nfrom chinook_gold.gold import build_records, preview_case, write_gold\n\n\n@pytest.fixture(scope=\"session\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_schema(db):\n    assert len(list_tables(db)) == 11\n    assert {\"Customer\", \"Invoice\", \"InvoiceLine\", \"Track\", \"Genre\"} <= set(list_tables(db))\n    info = describe_table(db, \"InvoiceLine\")\n    assert info.rows[0][0] == \"InvoiceLineId\"\n    assert info.rows[0][2] == 1\n\n\ndef test_case_mix():\n    assert len(CASES) == 30\n    assert len({c.id for c in CASES}) == 30\n    assert Counter(c.category for c in CASES) == {\n        \"single_table\": 10, \"join_aggregation\": 12, \"time_comparison\": 5, \"ambiguous\": 3}\n\n\ndef test_known_totals(db):\n    assert preview_case(db, \"S01\")[\"expected_rows\"] == [(3503,)]\n    assert preview_case(db, \"S02\")[\"expected_rows\"] == [(59,)]\n    assert preview_case(db, \"S10\")[\"expected_rows\"] == [(232860,)]\n    assert preview_case(db, \"J11\")[\"expected_rows\"] == [(0,)]\n\n\ndef test_country_rank(db):\n    rows = preview_case(db, \"J01\")[\"expected_rows\"]\n    assert rows == [(\"USA\", 13), (\"Canada\", 8), (\"Brazil\", 5), (\"France\", 5), (\"Germany\", 4)]\n    assert preview_case(db, \"J01\")[\"order_sensitive\"] is True\n\n\n@pytest.mark.parametrize(\"case_id\", [\"A01\", \"A02\", \"A03\"])\ndef test_ambiguous_preview(db, case_id):\n    record = preview_case(db, case_id)\n    assert record[\"gold_sql\"] is None and record[\"expected_rows\"] is None\n    assert record[\"expected_clarification\"] and record[\"resolved_gold_sql\"]\n    assert \"resolved_expected_rows\" not in record\n\n\ndef test_build_records(db):\n    records = build_records(db)\n    assert sum(r[\"gold_sql\"] is not None for r in records) == 27\n    assert all(r[\"expected_columns\"] is not None for r in records[:27])\n    assert all(r[\"expected_rows\"] is None and r[\"resolved_expected_rows\"] is not None\n               for r in records[27:])\n    assert {r[\"latest_date\"] for r in records} == {\"2025-12-22\"}\n\n\ndef test_time_anchor(db):\n    with closing(open_readonly(db)) as conn:\n        assert latest_date(conn) == \"2025-12-22\"\n    for case in CASES:\n        if case.category == \"time_comparison\":\n            record = preview_case(db, case.id)\n            assert record[\"params\"] == {\"latest_date\": \"2025-12-22\"}\n\n\ndef test_changed_date_anchor(tmp_path):\n    path = tmp_path / \"shifted.db\"\n    initialize(path)\n    with closing(sqlite3.connect(path)) as conn:\n        conn.execute(\"UPDATE Invoice SET InvoiceDate = '2030-01-15 00:00:00' WHERE InvoiceId = 1\")\n        conn.commit()\n    assert preview_case(path, \"T01\")[\"params\"] == {\"latest_date\": \"2030-01-15\"}\n\n\ndef test_readonly(db):\n    before = db.read_bytes()\n    with closing(open_readonly(db)) as conn:\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE Genre SET Name = 'test' WHERE GenreId = 1\")\n    assert db.read_bytes() == before\n",
      "highlight": [
        [
          84,
          89
        ]
      ],
      "goal": "Prove read-only writes fail and preserve source rows",
      "mentor": [
        "Use the reused database connection on the real fixture and attempt a harmless update inside the test. SQLite should reject the write before any row changes occur."
      ],
      "check": "Which lower-level guard rejects the write?",
      "links": [
        20
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:97"
    },
    {
      "id": 98,
      "title": "Verify unknown identifiers and table names fail",
      "phase": "Verify the benchmark",
      "path": "tests/test_gold.py",
      "snapshot": "import json\nimport sqlite3\nfrom collections import Counter\nfrom contextlib import closing\nfrom pathlib import Path\n\nimport pytest\nfrom store_sql.database import open_readonly\nfrom chinook_gold.cases import CASES\nfrom chinook_gold.database import initialize, list_tables, describe_table, latest_date\nfrom chinook_gold.gold import build_records, preview_case, write_gold\n\n\n@pytest.fixture(scope=\"session\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_schema(db):\n    assert len(list_tables(db)) == 11\n    assert {\"Customer\", \"Invoice\", \"InvoiceLine\", \"Track\", \"Genre\"} <= set(list_tables(db))\n    info = describe_table(db, \"InvoiceLine\")\n    assert info.rows[0][0] == \"InvoiceLineId\"\n    assert info.rows[0][2] == 1\n\n\ndef test_case_mix():\n    assert len(CASES) == 30\n    assert len({c.id for c in CASES}) == 30\n    assert Counter(c.category for c in CASES) == {\n        \"single_table\": 10, \"join_aggregation\": 12, \"time_comparison\": 5, \"ambiguous\": 3}\n\n\ndef test_known_totals(db):\n    assert preview_case(db, \"S01\")[\"expected_rows\"] == [(3503,)]\n    assert preview_case(db, \"S02\")[\"expected_rows\"] == [(59,)]\n    assert preview_case(db, \"S10\")[\"expected_rows\"] == [(232860,)]\n    assert preview_case(db, \"J11\")[\"expected_rows\"] == [(0,)]\n\n\ndef test_country_rank(db):\n    rows = preview_case(db, \"J01\")[\"expected_rows\"]\n    assert rows == [(\"USA\", 13), (\"Canada\", 8), (\"Brazil\", 5), (\"France\", 5), (\"Germany\", 4)]\n    assert preview_case(db, \"J01\")[\"order_sensitive\"] is True\n\n\n@pytest.mark.parametrize(\"case_id\", [\"A01\", \"A02\", \"A03\"])\ndef test_ambiguous_preview(db, case_id):\n    record = preview_case(db, case_id)\n    assert record[\"gold_sql\"] is None and record[\"expected_rows\"] is None\n    assert record[\"expected_clarification\"] and record[\"resolved_gold_sql\"]\n    assert \"resolved_expected_rows\" not in record\n\n\ndef test_build_records(db):\n    records = build_records(db)\n    assert sum(r[\"gold_sql\"] is not None for r in records) == 27\n    assert all(r[\"expected_columns\"] is not None for r in records[:27])\n    assert all(r[\"expected_rows\"] is None and r[\"resolved_expected_rows\"] is not None\n               for r in records[27:])\n    assert {r[\"latest_date\"] for r in records} == {\"2025-12-22\"}\n\n\ndef test_time_anchor(db):\n    with closing(open_readonly(db)) as conn:\n        assert latest_date(conn) == \"2025-12-22\"\n    for case in CASES:\n        if case.category == \"time_comparison\":\n            record = preview_case(db, case.id)\n            assert record[\"params\"] == {\"latest_date\": \"2025-12-22\"}\n\n\ndef test_changed_date_anchor(tmp_path):\n    path = tmp_path / \"shifted.db\"\n    initialize(path)\n    with closing(sqlite3.connect(path)) as conn:\n        conn.execute(\"UPDATE Invoice SET InvoiceDate = '2030-01-15 00:00:00' WHERE InvoiceId = 1\")\n        conn.commit()\n    assert preview_case(path, \"T01\")[\"params\"] == {\"latest_date\": \"2030-01-15\"}\n\n\ndef test_readonly(db):\n    before = db.read_bytes()\n    with closing(open_readonly(db)) as conn:\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE Genre SET Name = 'test' WHERE GenreId = 1\")\n    assert db.read_bytes() == before\n\n\ndef test_unknown_case(db):\n    with pytest.raises(ValueError, match=\"Unknown case\"):\n        preview_case(db, \"invented\")\n\n\ndef test_unknown_table(db):\n    with pytest.raises(ValueError, match=\"Unknown table\"):\n        describe_table(db, \"invented\")\n",
      "highlight": [
        [
          92,
          99
        ]
      ],
      "goal": "Verify unknown identifiers and table names fail",
      "mentor": [
        "The CLI and source functions accept authored case IDs and observed table names, not arbitrary SQL text. Check unknown values stop with a clear input error."
      ],
      "check": "What happens if a table name is not present?",
      "links": [
        66,
        25
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:98"
    },
    {
      "id": 99,
      "title": "Verify setup and exported dataset are not overwritten",
      "phase": "Verify the benchmark",
      "path": "tests/test_gold.py",
      "snapshot": "import json\nimport sqlite3\nfrom collections import Counter\nfrom contextlib import closing\nfrom pathlib import Path\n\nimport pytest\nfrom store_sql.database import open_readonly\nfrom chinook_gold.cases import CASES\nfrom chinook_gold.database import initialize, list_tables, describe_table, latest_date\nfrom chinook_gold.gold import build_records, preview_case, write_gold\n\n\n@pytest.fixture(scope=\"session\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_schema(db):\n    assert len(list_tables(db)) == 11\n    assert {\"Customer\", \"Invoice\", \"InvoiceLine\", \"Track\", \"Genre\"} <= set(list_tables(db))\n    info = describe_table(db, \"InvoiceLine\")\n    assert info.rows[0][0] == \"InvoiceLineId\"\n    assert info.rows[0][2] == 1\n\n\ndef test_case_mix():\n    assert len(CASES) == 30\n    assert len({c.id for c in CASES}) == 30\n    assert Counter(c.category for c in CASES) == {\n        \"single_table\": 10, \"join_aggregation\": 12, \"time_comparison\": 5, \"ambiguous\": 3}\n\n\ndef test_known_totals(db):\n    assert preview_case(db, \"S01\")[\"expected_rows\"] == [(3503,)]\n    assert preview_case(db, \"S02\")[\"expected_rows\"] == [(59,)]\n    assert preview_case(db, \"S10\")[\"expected_rows\"] == [(232860,)]\n    assert preview_case(db, \"J11\")[\"expected_rows\"] == [(0,)]\n\n\ndef test_country_rank(db):\n    rows = preview_case(db, \"J01\")[\"expected_rows\"]\n    assert rows == [(\"USA\", 13), (\"Canada\", 8), (\"Brazil\", 5), (\"France\", 5), (\"Germany\", 4)]\n    assert preview_case(db, \"J01\")[\"order_sensitive\"] is True\n\n\n@pytest.mark.parametrize(\"case_id\", [\"A01\", \"A02\", \"A03\"])\ndef test_ambiguous_preview(db, case_id):\n    record = preview_case(db, case_id)\n    assert record[\"gold_sql\"] is None and record[\"expected_rows\"] is None\n    assert record[\"expected_clarification\"] and record[\"resolved_gold_sql\"]\n    assert \"resolved_expected_rows\" not in record\n\n\ndef test_build_records(db):\n    records = build_records(db)\n    assert sum(r[\"gold_sql\"] is not None for r in records) == 27\n    assert all(r[\"expected_columns\"] is not None for r in records[:27])\n    assert all(r[\"expected_rows\"] is None and r[\"resolved_expected_rows\"] is not None\n               for r in records[27:])\n    assert {r[\"latest_date\"] for r in records} == {\"2025-12-22\"}\n\n\ndef test_time_anchor(db):\n    with closing(open_readonly(db)) as conn:\n        assert latest_date(conn) == \"2025-12-22\"\n    for case in CASES:\n        if case.category == \"time_comparison\":\n            record = preview_case(db, case.id)\n            assert record[\"params\"] == {\"latest_date\": \"2025-12-22\"}\n\n\ndef test_changed_date_anchor(tmp_path):\n    path = tmp_path / \"shifted.db\"\n    initialize(path)\n    with closing(sqlite3.connect(path)) as conn:\n        conn.execute(\"UPDATE Invoice SET InvoiceDate = '2030-01-15 00:00:00' WHERE InvoiceId = 1\")\n        conn.commit()\n    assert preview_case(path, \"T01\")[\"params\"] == {\"latest_date\": \"2030-01-15\"}\n\n\ndef test_readonly(db):\n    before = db.read_bytes()\n    with closing(open_readonly(db)) as conn:\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE Genre SET Name = 'test' WHERE GenreId = 1\")\n    assert db.read_bytes() == before\n\n\ndef test_unknown_case(db):\n    with pytest.raises(ValueError, match=\"Unknown case\"):\n        preview_case(db, \"invented\")\n\n\ndef test_unknown_table(db):\n    with pytest.raises(ValueError, match=\"Unknown table\"):\n        describe_table(db, \"invented\")\n\n\ndef test_no_overwrite(db, tmp_path):\n    before = db.read_bytes()\n    with pytest.raises(FileExistsError):\n        initialize(db)\n    assert db.read_bytes() == before\n    output = tmp_path / \"gold.jsonl\"\n    write_gold(db, output)\n    original = output.read_bytes()\n",
      "highlight": [
        [
          102,
          109
        ]
      ],
      "goal": "Verify setup and exported dataset are not overwritten",
      "mentor": [
        "Both database initialization and gold writing are intentionally exclusive. Test that rerunning setup cannot replace an existing database and rerunning export cannot overwrite a saved dataset."
      ],
      "check": "What is exclusive output creation protecting?",
      "links": [
        22
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:99"
    },
    {
      "id": 100,
      "title": "Verify exclusive gold export retains its original bytes",
      "phase": "Verify the benchmark",
      "path": "tests/test_gold.py",
      "snapshot": "import json\nimport sqlite3\nfrom collections import Counter\nfrom contextlib import closing\nfrom pathlib import Path\n\nimport pytest\nfrom store_sql.database import open_readonly\nfrom chinook_gold.cases import CASES\nfrom chinook_gold.database import initialize, list_tables, describe_table, latest_date\nfrom chinook_gold.gold import build_records, preview_case, write_gold\n\n\n@pytest.fixture(scope=\"session\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_schema(db):\n    assert len(list_tables(db)) == 11\n    assert {\"Customer\", \"Invoice\", \"InvoiceLine\", \"Track\", \"Genre\"} <= set(list_tables(db))\n    info = describe_table(db, \"InvoiceLine\")\n    assert info.rows[0][0] == \"InvoiceLineId\"\n    assert info.rows[0][2] == 1\n\n\ndef test_case_mix():\n    assert len(CASES) == 30\n    assert len({c.id for c in CASES}) == 30\n    assert Counter(c.category for c in CASES) == {\n        \"single_table\": 10, \"join_aggregation\": 12, \"time_comparison\": 5, \"ambiguous\": 3}\n\n\ndef test_known_totals(db):\n    assert preview_case(db, \"S01\")[\"expected_rows\"] == [(3503,)]\n    assert preview_case(db, \"S02\")[\"expected_rows\"] == [(59,)]\n    assert preview_case(db, \"S10\")[\"expected_rows\"] == [(232860,)]\n    assert preview_case(db, \"J11\")[\"expected_rows\"] == [(0,)]\n\n\ndef test_country_rank(db):\n    rows = preview_case(db, \"J01\")[\"expected_rows\"]\n    assert rows == [(\"USA\", 13), (\"Canada\", 8), (\"Brazil\", 5), (\"France\", 5), (\"Germany\", 4)]\n    assert preview_case(db, \"J01\")[\"order_sensitive\"] is True\n\n\n@pytest.mark.parametrize(\"case_id\", [\"A01\", \"A02\", \"A03\"])\ndef test_ambiguous_preview(db, case_id):\n    record = preview_case(db, case_id)\n    assert record[\"gold_sql\"] is None and record[\"expected_rows\"] is None\n    assert record[\"expected_clarification\"] and record[\"resolved_gold_sql\"]\n    assert \"resolved_expected_rows\" not in record\n\n\ndef test_build_records(db):\n    records = build_records(db)\n    assert sum(r[\"gold_sql\"] is not None for r in records) == 27\n    assert all(r[\"expected_columns\"] is not None for r in records[:27])\n    assert all(r[\"expected_rows\"] is None and r[\"resolved_expected_rows\"] is not None\n               for r in records[27:])\n    assert {r[\"latest_date\"] for r in records} == {\"2025-12-22\"}\n\n\ndef test_time_anchor(db):\n    with closing(open_readonly(db)) as conn:\n        assert latest_date(conn) == \"2025-12-22\"\n    for case in CASES:\n        if case.category == \"time_comparison\":\n            record = preview_case(db, case.id)\n            assert record[\"params\"] == {\"latest_date\": \"2025-12-22\"}\n\n\ndef test_changed_date_anchor(tmp_path):\n    path = tmp_path / \"shifted.db\"\n    initialize(path)\n    with closing(sqlite3.connect(path)) as conn:\n        conn.execute(\"UPDATE Invoice SET InvoiceDate = '2030-01-15 00:00:00' WHERE InvoiceId = 1\")\n        conn.commit()\n    assert preview_case(path, \"T01\")[\"params\"] == {\"latest_date\": \"2030-01-15\"}\n\n\ndef test_readonly(db):\n    before = db.read_bytes()\n    with closing(open_readonly(db)) as conn:\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE Genre SET Name = 'test' WHERE GenreId = 1\")\n    assert db.read_bytes() == before\n\n\ndef test_unknown_case(db):\n    with pytest.raises(ValueError, match=\"Unknown case\"):\n        preview_case(db, \"invented\")\n\n\ndef test_unknown_table(db):\n    with pytest.raises(ValueError, match=\"Unknown table\"):\n        describe_table(db, \"invented\")\n\n\ndef test_no_overwrite(db, tmp_path):\n    before = db.read_bytes()\n    with pytest.raises(FileExistsError):\n        initialize(db)\n    assert db.read_bytes() == before\n    output = tmp_path / \"gold.jsonl\"\n    write_gold(db, output)\n    original = output.read_bytes()\n    with pytest.raises(FileExistsError):\n        write_gold(db, output)\n    assert output.read_bytes() == original\n",
      "highlight": [
        [
          110,
          112
        ]
      ],
      "goal": "Verify exclusive gold export retains its original bytes",
      "mentor": [
        "The first export succeeded and its bytes are recorded. Attempt a second export using the same filename and verify the saved reference data remains exactly as before."
      ],
      "check": "What should a repeated export to the same path do?",
      "links": [
        75
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:100"
    },
    {
      "id": 101,
      "title": "Regenerate and compare the committed gold JSONL",
      "phase": "Verify the benchmark",
      "path": "tests/test_gold.py",
      "snapshot": "import json\nimport sqlite3\nfrom collections import Counter\nfrom contextlib import closing\nfrom pathlib import Path\n\nimport pytest\nfrom store_sql.database import open_readonly\nfrom chinook_gold.cases import CASES\nfrom chinook_gold.database import initialize, list_tables, describe_table, latest_date\nfrom chinook_gold.gold import build_records, preview_case, write_gold\n\n\n@pytest.fixture(scope=\"session\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_schema(db):\n    assert len(list_tables(db)) == 11\n    assert {\"Customer\", \"Invoice\", \"InvoiceLine\", \"Track\", \"Genre\"} <= set(list_tables(db))\n    info = describe_table(db, \"InvoiceLine\")\n    assert info.rows[0][0] == \"InvoiceLineId\"\n    assert info.rows[0][2] == 1\n\n\ndef test_case_mix():\n    assert len(CASES) == 30\n    assert len({c.id for c in CASES}) == 30\n    assert Counter(c.category for c in CASES) == {\n        \"single_table\": 10, \"join_aggregation\": 12, \"time_comparison\": 5, \"ambiguous\": 3}\n\n\ndef test_known_totals(db):\n    assert preview_case(db, \"S01\")[\"expected_rows\"] == [(3503,)]\n    assert preview_case(db, \"S02\")[\"expected_rows\"] == [(59,)]\n    assert preview_case(db, \"S10\")[\"expected_rows\"] == [(232860,)]\n    assert preview_case(db, \"J11\")[\"expected_rows\"] == [(0,)]\n\n\ndef test_country_rank(db):\n    rows = preview_case(db, \"J01\")[\"expected_rows\"]\n    assert rows == [(\"USA\", 13), (\"Canada\", 8), (\"Brazil\", 5), (\"France\", 5), (\"Germany\", 4)]\n    assert preview_case(db, \"J01\")[\"order_sensitive\"] is True\n\n\n@pytest.mark.parametrize(\"case_id\", [\"A01\", \"A02\", \"A03\"])\ndef test_ambiguous_preview(db, case_id):\n    record = preview_case(db, case_id)\n    assert record[\"gold_sql\"] is None and record[\"expected_rows\"] is None\n    assert record[\"expected_clarification\"] and record[\"resolved_gold_sql\"]\n    assert \"resolved_expected_rows\" not in record\n\n\ndef test_build_records(db):\n    records = build_records(db)\n    assert sum(r[\"gold_sql\"] is not None for r in records) == 27\n    assert all(r[\"expected_columns\"] is not None for r in records[:27])\n    assert all(r[\"expected_rows\"] is None and r[\"resolved_expected_rows\"] is not None\n               for r in records[27:])\n    assert {r[\"latest_date\"] for r in records} == {\"2025-12-22\"}\n\n\ndef test_time_anchor(db):\n    with closing(open_readonly(db)) as conn:\n        assert latest_date(conn) == \"2025-12-22\"\n    for case in CASES:\n        if case.category == \"time_comparison\":\n            record = preview_case(db, case.id)\n            assert record[\"params\"] == {\"latest_date\": \"2025-12-22\"}\n\n\ndef test_changed_date_anchor(tmp_path):\n    path = tmp_path / \"shifted.db\"\n    initialize(path)\n    with closing(sqlite3.connect(path)) as conn:\n        conn.execute(\"UPDATE Invoice SET InvoiceDate = '2030-01-15 00:00:00' WHERE InvoiceId = 1\")\n        conn.commit()\n    assert preview_case(path, \"T01\")[\"params\"] == {\"latest_date\": \"2030-01-15\"}\n\n\ndef test_readonly(db):\n    before = db.read_bytes()\n    with closing(open_readonly(db)) as conn:\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE Genre SET Name = 'test' WHERE GenreId = 1\")\n    assert db.read_bytes() == before\n\n\ndef test_unknown_case(db):\n    with pytest.raises(ValueError, match=\"Unknown case\"):\n        preview_case(db, \"invented\")\n\n\ndef test_unknown_table(db):\n    with pytest.raises(ValueError, match=\"Unknown table\"):\n        describe_table(db, \"invented\")\n\n\ndef test_no_overwrite(db, tmp_path):\n    before = db.read_bytes()\n    with pytest.raises(FileExistsError):\n        initialize(db)\n    assert db.read_bytes() == before\n    output = tmp_path / \"gold.jsonl\"\n    write_gold(db, output)\n    original = output.read_bytes()\n    with pytest.raises(FileExistsError):\n        write_gold(db, output)\n    assert output.read_bytes() == original\n\n\ndef test_committed_gold_matches(db, tmp_path):\n    saved = Path(__file__).resolve().parents[1] / \"evals/sql_eval.jsonl\"\n    generated = tmp_path / \"regenerated.jsonl\"\n    summary = write_gold(db, generated)\n    assert summary[\"answerable\"] == 27 and summary[\"total\"] == 30\n    read = lambda path: [json.loads(line) for line in path.read_text(encoding=\"utf-8\").splitlines()]\n    assert read(generated) == read(saved)\n",
      "highlight": [
        [
          115,
          121
        ]
      ],
      "goal": "Regenerate and compare the committed gold JSONL",
      "mentor": [
        "The saved gold dataset is a reference artifact for future evaluation, not just a code example. Recompute it and compare its exact parsed records to the committed file."
      ],
      "check": "Why compare parsed JSON rather than timing or formatted output?",
      "links": [
        75
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:101"
    },
    {
      "id": 102,
      "title": "Verify read-only mode does not create missing files",
      "phase": "Verify the benchmark",
      "path": "tests/test_gold.py",
      "snapshot": "import json\nimport sqlite3\nfrom collections import Counter\nfrom contextlib import closing\nfrom pathlib import Path\n\nimport pytest\nfrom store_sql.database import open_readonly\nfrom chinook_gold.cases import CASES\nfrom chinook_gold.database import initialize, list_tables, describe_table, latest_date\nfrom chinook_gold.gold import build_records, preview_case, write_gold\n\n\n@pytest.fixture(scope=\"session\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_schema(db):\n    assert len(list_tables(db)) == 11\n    assert {\"Customer\", \"Invoice\", \"InvoiceLine\", \"Track\", \"Genre\"} <= set(list_tables(db))\n    info = describe_table(db, \"InvoiceLine\")\n    assert info.rows[0][0] == \"InvoiceLineId\"\n    assert info.rows[0][2] == 1\n\n\ndef test_case_mix():\n    assert len(CASES) == 30\n    assert len({c.id for c in CASES}) == 30\n    assert Counter(c.category for c in CASES) == {\n        \"single_table\": 10, \"join_aggregation\": 12, \"time_comparison\": 5, \"ambiguous\": 3}\n\n\ndef test_known_totals(db):\n    assert preview_case(db, \"S01\")[\"expected_rows\"] == [(3503,)]\n    assert preview_case(db, \"S02\")[\"expected_rows\"] == [(59,)]\n    assert preview_case(db, \"S10\")[\"expected_rows\"] == [(232860,)]\n    assert preview_case(db, \"J11\")[\"expected_rows\"] == [(0,)]\n\n\ndef test_country_rank(db):\n    rows = preview_case(db, \"J01\")[\"expected_rows\"]\n    assert rows == [(\"USA\", 13), (\"Canada\", 8), (\"Brazil\", 5), (\"France\", 5), (\"Germany\", 4)]\n    assert preview_case(db, \"J01\")[\"order_sensitive\"] is True\n\n\n@pytest.mark.parametrize(\"case_id\", [\"A01\", \"A02\", \"A03\"])\ndef test_ambiguous_preview(db, case_id):\n    record = preview_case(db, case_id)\n    assert record[\"gold_sql\"] is None and record[\"expected_rows\"] is None\n    assert record[\"expected_clarification\"] and record[\"resolved_gold_sql\"]\n    assert \"resolved_expected_rows\" not in record\n\n\ndef test_build_records(db):\n    records = build_records(db)\n    assert sum(r[\"gold_sql\"] is not None for r in records) == 27\n    assert all(r[\"expected_columns\"] is not None for r in records[:27])\n    assert all(r[\"expected_rows\"] is None and r[\"resolved_expected_rows\"] is not None\n               for r in records[27:])\n    assert {r[\"latest_date\"] for r in records} == {\"2025-12-22\"}\n\n\ndef test_time_anchor(db):\n    with closing(open_readonly(db)) as conn:\n        assert latest_date(conn) == \"2025-12-22\"\n    for case in CASES:\n        if case.category == \"time_comparison\":\n            record = preview_case(db, case.id)\n            assert record[\"params\"] == {\"latest_date\": \"2025-12-22\"}\n\n\ndef test_changed_date_anchor(tmp_path):\n    path = tmp_path / \"shifted.db\"\n    initialize(path)\n    with closing(sqlite3.connect(path)) as conn:\n        conn.execute(\"UPDATE Invoice SET InvoiceDate = '2030-01-15 00:00:00' WHERE InvoiceId = 1\")\n        conn.commit()\n    assert preview_case(path, \"T01\")[\"params\"] == {\"latest_date\": \"2030-01-15\"}\n\n\ndef test_readonly(db):\n    before = db.read_bytes()\n    with closing(open_readonly(db)) as conn:\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE Genre SET Name = 'test' WHERE GenreId = 1\")\n    assert db.read_bytes() == before\n\n\ndef test_unknown_case(db):\n    with pytest.raises(ValueError, match=\"Unknown case\"):\n        preview_case(db, \"invented\")\n\n\ndef test_unknown_table(db):\n    with pytest.raises(ValueError, match=\"Unknown table\"):\n        describe_table(db, \"invented\")\n\n\ndef test_no_overwrite(db, tmp_path):\n    before = db.read_bytes()\n    with pytest.raises(FileExistsError):\n        initialize(db)\n    assert db.read_bytes() == before\n    output = tmp_path / \"gold.jsonl\"\n    write_gold(db, output)\n    original = output.read_bytes()\n    with pytest.raises(FileExistsError):\n        write_gold(db, output)\n    assert output.read_bytes() == original\n\n\ndef test_committed_gold_matches(db, tmp_path):\n    saved = Path(__file__).resolve().parents[1] / \"evals/sql_eval.jsonl\"\n    generated = tmp_path / \"regenerated.jsonl\"\n    summary = write_gold(db, generated)\n    assert summary[\"answerable\"] == 27 and summary[\"total\"] == 30\n    read = lambda path: [json.loads(line) for line in path.read_text(encoding=\"utf-8\").splitlines()]\n    assert read(generated) == read(saved)\n\n\ndef test_missing_database(tmp_path):\n    path = tmp_path / \"missing.db\"\n    with pytest.raises(sqlite3.OperationalError):\n        preview_case(path, \"S01\")\n    assert not path.exists()\n",
      "highlight": [
        [
          124,
          128
        ]
      ],
      "goal": "Verify read-only mode does not create missing files",
      "mentor": [
        "A learner might accidentally refer to a database that has not been initialized. Confirm that the underlying read only connection fails and does not create an empty database."
      ],
      "check": "What should a missing database path produce?",
      "links": [
        73
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:102"
    },
    {
      "id": 103,
      "title": "Prove unresolved preview never executes reference SQL",
      "phase": "Verify the benchmark",
      "path": "tests/test_gold.py",
      "snapshot": "import json\nimport sqlite3\nfrom collections import Counter\nfrom contextlib import closing\nfrom pathlib import Path\n\nimport pytest\nfrom store_sql.database import open_readonly\nfrom chinook_gold.cases import CASES\nfrom chinook_gold.database import initialize, list_tables, describe_table, latest_date\nfrom chinook_gold.gold import build_records, preview_case, write_gold\n\n\n@pytest.fixture(scope=\"session\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_schema(db):\n    assert len(list_tables(db)) == 11\n    assert {\"Customer\", \"Invoice\", \"InvoiceLine\", \"Track\", \"Genre\"} <= set(list_tables(db))\n    info = describe_table(db, \"InvoiceLine\")\n    assert info.rows[0][0] == \"InvoiceLineId\"\n    assert info.rows[0][2] == 1\n\n\ndef test_case_mix():\n    assert len(CASES) == 30\n    assert len({c.id for c in CASES}) == 30\n    assert Counter(c.category for c in CASES) == {\n        \"single_table\": 10, \"join_aggregation\": 12, \"time_comparison\": 5, \"ambiguous\": 3}\n\n\ndef test_known_totals(db):\n    assert preview_case(db, \"S01\")[\"expected_rows\"] == [(3503,)]\n    assert preview_case(db, \"S02\")[\"expected_rows\"] == [(59,)]\n    assert preview_case(db, \"S10\")[\"expected_rows\"] == [(232860,)]\n    assert preview_case(db, \"J11\")[\"expected_rows\"] == [(0,)]\n\n\ndef test_country_rank(db):\n    rows = preview_case(db, \"J01\")[\"expected_rows\"]\n    assert rows == [(\"USA\", 13), (\"Canada\", 8), (\"Brazil\", 5), (\"France\", 5), (\"Germany\", 4)]\n    assert preview_case(db, \"J01\")[\"order_sensitive\"] is True\n\n\n@pytest.mark.parametrize(\"case_id\", [\"A01\", \"A02\", \"A03\"])\ndef test_ambiguous_preview(db, case_id):\n    record = preview_case(db, case_id)\n    assert record[\"gold_sql\"] is None and record[\"expected_rows\"] is None\n    assert record[\"expected_clarification\"] and record[\"resolved_gold_sql\"]\n    assert \"resolved_expected_rows\" not in record\n\n\ndef test_build_records(db):\n    records = build_records(db)\n    assert sum(r[\"gold_sql\"] is not None for r in records) == 27\n    assert all(r[\"expected_columns\"] is not None for r in records[:27])\n    assert all(r[\"expected_rows\"] is None and r[\"resolved_expected_rows\"] is not None\n               for r in records[27:])\n    assert {r[\"latest_date\"] for r in records} == {\"2025-12-22\"}\n\n\ndef test_time_anchor(db):\n    with closing(open_readonly(db)) as conn:\n        assert latest_date(conn) == \"2025-12-22\"\n    for case in CASES:\n        if case.category == \"time_comparison\":\n            record = preview_case(db, case.id)\n            assert record[\"params\"] == {\"latest_date\": \"2025-12-22\"}\n\n\ndef test_changed_date_anchor(tmp_path):\n    path = tmp_path / \"shifted.db\"\n    initialize(path)\n    with closing(sqlite3.connect(path)) as conn:\n        conn.execute(\"UPDATE Invoice SET InvoiceDate = '2030-01-15 00:00:00' WHERE InvoiceId = 1\")\n        conn.commit()\n    assert preview_case(path, \"T01\")[\"params\"] == {\"latest_date\": \"2030-01-15\"}\n\n\ndef test_readonly(db):\n    before = db.read_bytes()\n    with closing(open_readonly(db)) as conn:\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE Genre SET Name = 'test' WHERE GenreId = 1\")\n    assert db.read_bytes() == before\n\n\ndef test_unknown_case(db):\n    with pytest.raises(ValueError, match=\"Unknown case\"):\n        preview_case(db, \"invented\")\n\n\ndef test_unknown_table(db):\n    with pytest.raises(ValueError, match=\"Unknown table\"):\n        describe_table(db, \"invented\")\n\n\ndef test_no_overwrite(db, tmp_path):\n    before = db.read_bytes()\n    with pytest.raises(FileExistsError):\n        initialize(db)\n    assert db.read_bytes() == before\n    output = tmp_path / \"gold.jsonl\"\n    write_gold(db, output)\n    original = output.read_bytes()\n    with pytest.raises(FileExistsError):\n        write_gold(db, output)\n    assert output.read_bytes() == original\n\n\ndef test_committed_gold_matches(db, tmp_path):\n    saved = Path(__file__).resolve().parents[1] / \"evals/sql_eval.jsonl\"\n    generated = tmp_path / \"regenerated.jsonl\"\n    summary = write_gold(db, generated)\n    assert summary[\"answerable\"] == 27 and summary[\"total\"] == 30\n    read = lambda path: [json.loads(line) for line in path.read_text(encoding=\"utf-8\").splitlines()]\n    assert read(generated) == read(saved)\n\n\ndef test_missing_database(tmp_path):\n    path = tmp_path / \"missing.db\"\n    with pytest.raises(sqlite3.OperationalError):\n        preview_case(path, \"S01\")\n    assert not path.exists()\n\n\ndef test_ambiguous_does_not_execute(db, monkeypatch):\n    def unexpected(*args, **kwargs):\n        raise AssertionError(\"Reference SQL executed for unresolved question.\")\n    monkeypatch.setattr(\"chinook_gold.gold.execute_reference\", unexpected)\n    assert preview_case(db, \"A01\")[\"expected_clarification\"]\n",
      "highlight": [
        [
          131,
          135
        ]
      ],
      "goal": "Prove unresolved preview never executes reference SQL",
      "mentor": [
        "An unresolved preview must not silently run a guessed query. Temporarily replace the reference executor with a failing test function and verify the original still returns clarification."
      ],
      "check": "What does this test prove beyond absent result fields?",
      "links": [
        68
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:103"
    },
    {
      "id": 104,
      "title": "Verify independently checkable temporal and empty results",
      "phase": "Verify the benchmark",
      "path": "tests/test_gold.py",
      "snapshot": "import json\nimport sqlite3\nfrom collections import Counter\nfrom contextlib import closing\nfrom pathlib import Path\n\nimport pytest\nfrom store_sql.database import open_readonly\nfrom chinook_gold.cases import CASES\nfrom chinook_gold.database import initialize, list_tables, describe_table, latest_date\nfrom chinook_gold.gold import build_records, preview_case, write_gold\n\n\n@pytest.fixture(scope=\"session\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_schema(db):\n    assert len(list_tables(db)) == 11\n    assert {\"Customer\", \"Invoice\", \"InvoiceLine\", \"Track\", \"Genre\"} <= set(list_tables(db))\n    info = describe_table(db, \"InvoiceLine\")\n    assert info.rows[0][0] == \"InvoiceLineId\"\n    assert info.rows[0][2] == 1\n\n\ndef test_case_mix():\n    assert len(CASES) == 30\n    assert len({c.id for c in CASES}) == 30\n    assert Counter(c.category for c in CASES) == {\n        \"single_table\": 10, \"join_aggregation\": 12, \"time_comparison\": 5, \"ambiguous\": 3}\n\n\ndef test_known_totals(db):\n    assert preview_case(db, \"S01\")[\"expected_rows\"] == [(3503,)]\n    assert preview_case(db, \"S02\")[\"expected_rows\"] == [(59,)]\n    assert preview_case(db, \"S10\")[\"expected_rows\"] == [(232860,)]\n    assert preview_case(db, \"J11\")[\"expected_rows\"] == [(0,)]\n\n\ndef test_country_rank(db):\n    rows = preview_case(db, \"J01\")[\"expected_rows\"]\n    assert rows == [(\"USA\", 13), (\"Canada\", 8), (\"Brazil\", 5), (\"France\", 5), (\"Germany\", 4)]\n    assert preview_case(db, \"J01\")[\"order_sensitive\"] is True\n\n\n@pytest.mark.parametrize(\"case_id\", [\"A01\", \"A02\", \"A03\"])\ndef test_ambiguous_preview(db, case_id):\n    record = preview_case(db, case_id)\n    assert record[\"gold_sql\"] is None and record[\"expected_rows\"] is None\n    assert record[\"expected_clarification\"] and record[\"resolved_gold_sql\"]\n    assert \"resolved_expected_rows\" not in record\n\n\ndef test_build_records(db):\n    records = build_records(db)\n    assert sum(r[\"gold_sql\"] is not None for r in records) == 27\n    assert all(r[\"expected_columns\"] is not None for r in records[:27])\n    assert all(r[\"expected_rows\"] is None and r[\"resolved_expected_rows\"] is not None\n               for r in records[27:])\n    assert {r[\"latest_date\"] for r in records} == {\"2025-12-22\"}\n\n\ndef test_time_anchor(db):\n    with closing(open_readonly(db)) as conn:\n        assert latest_date(conn) == \"2025-12-22\"\n    for case in CASES:\n        if case.category == \"time_comparison\":\n            record = preview_case(db, case.id)\n            assert record[\"params\"] == {\"latest_date\": \"2025-12-22\"}\n\n\ndef test_changed_date_anchor(tmp_path):\n    path = tmp_path / \"shifted.db\"\n    initialize(path)\n    with closing(sqlite3.connect(path)) as conn:\n        conn.execute(\"UPDATE Invoice SET InvoiceDate = '2030-01-15 00:00:00' WHERE InvoiceId = 1\")\n        conn.commit()\n    assert preview_case(path, \"T01\")[\"params\"] == {\"latest_date\": \"2030-01-15\"}\n\n\ndef test_readonly(db):\n    before = db.read_bytes()\n    with closing(open_readonly(db)) as conn:\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE Genre SET Name = 'test' WHERE GenreId = 1\")\n    assert db.read_bytes() == before\n\n\ndef test_unknown_case(db):\n    with pytest.raises(ValueError, match=\"Unknown case\"):\n        preview_case(db, \"invented\")\n\n\ndef test_unknown_table(db):\n    with pytest.raises(ValueError, match=\"Unknown table\"):\n        describe_table(db, \"invented\")\n\n\ndef test_no_overwrite(db, tmp_path):\n    before = db.read_bytes()\n    with pytest.raises(FileExistsError):\n        initialize(db)\n    assert db.read_bytes() == before\n    output = tmp_path / \"gold.jsonl\"\n    write_gold(db, output)\n    original = output.read_bytes()\n    with pytest.raises(FileExistsError):\n        write_gold(db, output)\n    assert output.read_bytes() == original\n\n\ndef test_committed_gold_matches(db, tmp_path):\n    saved = Path(__file__).resolve().parents[1] / \"evals/sql_eval.jsonl\"\n    generated = tmp_path / \"regenerated.jsonl\"\n    summary = write_gold(db, generated)\n    assert summary[\"answerable\"] == 27 and summary[\"total\"] == 30\n    read = lambda path: [json.loads(line) for line in path.read_text(encoding=\"utf-8\").splitlines()]\n    assert read(generated) == read(saved)\n\n\ndef test_missing_database(tmp_path):\n    path = tmp_path / \"missing.db\"\n    with pytest.raises(sqlite3.OperationalError):\n        preview_case(path, \"S01\")\n    assert not path.exists()\n\n\ndef test_ambiguous_does_not_execute(db, monkeypatch):\n    def unexpected(*args, **kwargs):\n        raise AssertionError(\"Reference SQL executed for unresolved question.\")\n    monkeypatch.setattr(\"chinook_gold.gold.execute_reference\", unexpected)\n    assert preview_case(db, \"A01\")[\"expected_clarification\"]\n\n\ndef test_exact_time_and_empty_results(db):\n    assert preview_case(db, \"T01\")[\"expected_rows\"] == [(\"2024\", 83), (\"2025\", 80)]\n    assert preview_case(db, \"T02\")[\"expected_rows\"] == [(\"2024\", 47753), (\"2025\", 45058)]\n    assert preview_case(db, \"J10\")[\"expected_rows\"] == []\n",
      "highlight": [
        [
          138,
          141
        ]
      ],
      "goal": "Verify independently checkable temporal and empty results",
      "mentor": [
        "Assert exact counts and revenue for the observed calendar years, and retain an empty result for the grouped threshold case. These are legitimate benchmark results, not failures."
      ],
      "check": "Is an empty SQL result necessarily an error?",
      "links": [
        55,
        56,
        52
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:104"
    },
    {
      "id": 105,
      "title": "Inspect the application directory",
      "phase": "Verify the benchmark",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the application directory",
      "mentor": [
        "Review the project root after authoring the application and tests. The evals directory stores the generated reference dataset, while src contains the reusable installed implementation."
      ],
      "check": "Which directory holds the saved reference records?",
      "links": [],
      "command": "ls",
      "output": "Expected: evals  pyproject.toml  src  tests (plus generated uv.lock when installed).",
      "focus": null,
      "eventId": "step:105"
    },
    {
      "id": 106,
      "title": "Inspect the authored case source",
      "phase": "Verify the benchmark",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the authored case source",
      "mentor": [
        "Inspect the record definition at the top of the case file before running gold queries. It distinguishes a primary answer from separately recorded clarification and resolution fields."
      ],
      "check": "Does the case record alone execute any SQL?",
      "links": [],
      "command": "head -n 15 src/chinook_gold/cases.py",
      "output": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n",
      "focus": null,
      "eventId": "step:106"
    },
    {
      "id": 107,
      "title": "Inspect local source and test files",
      "phase": "Verify the benchmark",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect local source and test files",
      "mentor": [
        "List the Python source and imported SQL recursively, separating our authored implementation from the pinned upstream fixture. This also confirms the test module is present."
      ],
      "check": "Why keep vendor SQL separate from authored code?",
      "links": [],
      "command": "find src tests -type f \\( -name '*.py' -o -name '*.sql' \\) | sort",
      "output": "Expected: the seven authored/source/test paths and supplied Chinook_Sqlite.sql (generated package files may also appear).",
      "focus": null,
      "eventId": "step:107"
    },
    {
      "id": 108,
      "title": "Inspect the installed entry point declaration",
      "phase": "Verify the benchmark",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the installed entry point declaration",
      "mentor": [
        "Review package settings before installation. The path source references the actual completed SQL package, the entry point names the explorer, and packaged resources include the vendor files."
      ],
      "check": "Which setting causes the previous project to be installed locally?",
      "links": [],
      "command": "cat pyproject.toml",
      "output": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"chinook-gold\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"store-sql==0.1.0\"]\n\n[tool.uv.sources]\nstore-sql = { path = \"../../ai-d04-m01-sql-query-fundamentals/project\" }\n\n[project.scripts]\nchinook-gold = \"chinook_gold.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.setuptools.package-data]\nchinook_gold = [\"vendor/*.sql\", \"vendor/*.md\"]\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]",
      "focus": null,
      "eventId": "step:108"
    },
    {
      "id": 109,
      "title": "Generate the dependency lockfile",
      "phase": "Verify the benchmark",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Generate the dependency lockfile",
      "mentor": [
        "Resolve the declared dependencies and record their selected versions. The generated lockfile includes the local prior project path and the pinned development test framework."
      ],
      "check": "Does the lockfile replace the source checkout?",
      "links": [],
      "command": "uv lock --python 3.12",
      "output": "Expected: uv.lock generated, including the local store-sql dependency.",
      "focus": null,
      "eventId": "step:109"
    },
    {
      "id": 110,
      "title": "Install both locked application packages",
      "phase": "Verify the benchmark",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Install both locked application packages",
      "mentor": [
        "Synchronize the locked environment to install both our package and its actual dependency. The official SQL script is included as an installed package resource for initialization."
      ],
      "check": "What does the installed dependency give us?",
      "links": [],
      "command": "uv sync --locked --python 3.12",
      "output": "Expected: virtual environment with installed chinook-gold, store-sql and pytest.",
      "focus": null,
      "eventId": "step:110"
    },
    {
      "id": 111,
      "title": "Create the official local Chinook database",
      "phase": "Verify the benchmark",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the official local Chinook database",
      "mentor": [
        "Run initialization on a new file using the verified vendor resource. The installed command loads the official dataset and reports its actual number of database tables."
      ],
      "check": "How many tables were initialized?",
      "links": [],
      "command": "uv run --locked chinook-gold init chinook.db",
      "output": "Verified stdout:\n{\"created\": true, \"tables\": 11}\nExit 0.",
      "focus": null,
      "eventId": "step:111"
    },
    {
      "id": 112,
      "title": "Inspect all tables and the actual latest date",
      "phase": "Verify the benchmark",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect all tables and the actual latest date",
      "mentor": [
        "Explore the existing database without reopening it for writes. The observed table names and most recent invoice date establish the exact dataset used by every reference case."
      ],
      "check": "What is the latest invoice date in this release?",
      "links": [],
      "command": "uv run --locked chinook-gold explore chinook.db",
      "output": "Verified stdout:\n{\"tables\": [\"Album\", \"Artist\", \"Customer\", \"Employee\", \"Genre\", \"Invoice\", \"InvoiceLine\", \"MediaType\", \"Playlist\", \"PlaylistTrack\", \"Track\"], \"latest_date\": \"2025-12-22\"}\nExit 0.",
      "focus": null,
      "eventId": "step:112"
    },
    {
      "id": 113,
      "title": "Inspect the invoice-line columns",
      "phase": "Verify the benchmark",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the invoice-line columns",
      "mentor": [
        "Inspect the table that connects invoices to tracks and stores sold price and quantity. SQLite reports each column name, declared type and primary key indicator directly."
      ],
      "check": "Which columns determine a line's revenue?",
      "links": [],
      "command": "uv run --locked chinook-gold schema chinook.db InvoiceLine",
      "output": "Verified stdout:\n{\"columns\": [\"name\", \"type\", \"pk\"], \"rows\": [[\"InvoiceLineId\", \"INTEGER\", 1], [\"InvoiceId\", \"INTEGER\", 0], [\"TrackId\", \"INTEGER\", 0], [\"UnitPrice\", \"NUMERIC(10,2)\", 0], [\"Quantity\", \"INTEGER\", 0]]}\nExit 0.",
      "focus": null,
      "eventId": "step:113"
    },
    {
      "id": 114,
      "title": "Execute a basic reference count",
      "phase": "Verify the benchmark",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Execute a basic reference count",
      "mentor": [
        "Preview the first single-table reference question and run it against the real fixture. The result record contains actual SQL, columns and rows plus its dataset identity."
      ],
      "check": "What is S01's reference result?",
      "links": [],
      "command": "uv run --locked chinook-gold case chinook.db S01",
      "output": "Verified stdout:\n{\"id\": \"S01\", \"type\": \"single_table\", \"question\": \"How many tracks are in the catalog?\", \"order_sensitive\": false, \"dataset_version\": \"Chinook v1.4.5\", \"source_sha256\": \"fdcb271b3e9c840216b09168752bddca973ed3917b40e49b603b15831114aea1\", \"latest_date\": \"2025-12-22\", \"gold_sql\": \"SELECT COUNT(*) AS track_count FROM Track\", \"params\": {}, \"expected_columns\": [\"track_count\"], \"expected_rows\": [[3503]]}\nExit 0.",
      "focus": null,
      "eventId": "step:114"
    },
    {
      "id": 115,
      "title": "Execute a customer-country revenue ranking",
      "phase": "Verify the benchmark",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Execute a customer-country revenue ranking",
      "mentor": [
        "Move from single-table counting to a three-table revenue comparison. Inspect the returned country ranking and exact integer cents, including the stable gold SQL and ordering flag."
      ],
      "check": "Which country has the largest line revenue?",
      "links": [],
      "command": "uv run --locked chinook-gold case chinook.db J06",
      "output": "Verified stdout:\n{\"id\": \"J06\", \"type\": \"join_aggregation\", \"question\": \"Which five customer countries generate the highest line revenue in cents? Break ties alphabetically.\", \"order_sensitive\": true, \"dataset_version\": \"Chinook v1.4.5\", \"source_sha256\": \"fdcb271b3e9c840216b09168752bddca973ed3917b40e49b603b15831114aea1\", \"latest_date\": \"2025-12-22\", \"gold_sql\": \"SELECT c.Country, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\\n           FROM Customer AS c INNER JOIN Invoice AS i ON c.CustomerId = i.CustomerId\\n           INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\\n           GROUP BY c.Country ORDER BY revenue_cents DESC, c.Country LIMIT 5\", \"params\": {}, \"expected_columns\": [\"Country\", \"revenue_cents\"], \"expected_rows\": [[\"USA\", 52306], [\"Canada\", 30396], [\"France\", 19510], [\"Brazil\", 19010], [\"Germany\", 15648]]}\nExit 0.",
      "focus": null,
      "eventId": "step:115"
    },
    {
      "id": 116,
      "title": "Inspect a legitimate empty result",
      "phase": "Verify the benchmark",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect a legitimate empty result",
      "mentor": [
        "Run the grouped threshold question against the actual fixture. No customer meets this threshold, so the expected rows are empty; do not turn an empty result into an error."
      ],
      "check": "What should an empty result remain in JSON?",
      "links": [],
      "command": "uv run --locked chinook-gold case chinook.db J10",
      "output": "Verified stdout:\n{\"id\": \"J10\", \"type\": \"join_aggregation\", \"question\": \"Which customer IDs have at least eight invoices? List by customer ID.\", \"order_sensitive\": true, \"dataset_version\": \"Chinook v1.4.5\", \"source_sha256\": \"fdcb271b3e9c840216b09168752bddca973ed3917b40e49b603b15831114aea1\", \"latest_date\": \"2025-12-22\", \"gold_sql\": \"SELECT c.CustomerId, COUNT(i.InvoiceId) AS invoice_count\\n           FROM Customer AS c INNER JOIN Invoice AS i ON c.CustomerId = i.CustomerId\\n           GROUP BY c.CustomerId HAVING COUNT(i.InvoiceId) >= 8 ORDER BY c.CustomerId\", \"params\": {}, \"expected_columns\": [\"CustomerId\", \"invoice_count\"], \"expected_rows\": []}\nExit 0.",
      "focus": null,
      "eventId": "step:116"
    },
    {
      "id": 117,
      "title": "Compare revenue in the two dataset calendar years",
      "phase": "Verify the benchmark",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Compare revenue in the two dataset calendar years",
      "mentor": [
        "Execute the time-aware revenue case and inspect its explicit bound latest date. The reference dataset ends in December 2025, so the comparison uses 2024 and 2025."
      ],
      "check": "Does this compare today's calendar year?",
      "links": [],
      "command": "uv run --locked chinook-gold case chinook.db T02",
      "output": "Verified stdout:\n{\"id\": \"T02\", \"type\": \"time_comparison\", \"question\": \"Compare line revenue in cents for the dataset's latest and previous calendar years, ordered by year.\", \"order_sensitive\": true, \"dataset_version\": \"Chinook v1.4.5\", \"source_sha256\": \"fdcb271b3e9c840216b09168752bddca973ed3917b40e49b603b15831114aea1\", \"latest_date\": \"2025-12-22\", \"gold_sql\": \"SELECT strftime('%Y', i.InvoiceDate) AS year, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\\n           FROM Invoice AS i INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\\n           WHERE strftime('%Y', i.InvoiceDate) IN (strftime('%Y', :latest_date), strftime('%Y', date(:latest_date, '-1 year')))\\n           GROUP BY year ORDER BY year\", \"params\": {\"latest_date\": \"2025-12-22\"}, \"expected_columns\": [\"year\", \"revenue_cents\"], \"expected_rows\": [[\"2024\", 47753], [\"2025\", 45058]]}\nExit 0.",
      "focus": null,
      "eventId": "step:117"
    },
    {
      "id": 118,
      "title": "Preview an ambiguous customer question",
      "phase": "Verify the benchmark",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Preview an ambiguous customer question",
      "mentor": [
        "Preview the question about best customers without assuming what best means. The CLI returns a concrete clarification, null primary SQL and rows, and an explicitly resolved reference definition."
      ],
      "check": "Are resolved rows returned by this unresolved preview?",
      "links": [],
      "command": "uv run --locked chinook-gold case chinook.db A01",
      "output": "Verified stdout:\n{\"id\": \"A01\", \"type\": \"ambiguous\", \"question\": \"Who are our best customers?\", \"order_sensitive\": true, \"dataset_version\": \"Chinook v1.4.5\", \"source_sha256\": \"fdcb271b3e9c840216b09168752bddca973ed3917b40e49b603b15831114aea1\", \"latest_date\": \"2025-12-22\", \"gold_sql\": null, \"params\": null, \"expected_columns\": null, \"expected_rows\": null, \"expected_clarification\": \"Do you mean highest total line revenue or most invoices?\", \"clarified_question\": \"Which five customer IDs have the highest total line revenue in cents? Break ties by ID.\", \"resolved_gold_sql\": \"SELECT i.CustomerId, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\\n           FROM Invoice AS i INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\\n           GROUP BY i.CustomerId ORDER BY revenue_cents DESC, i.CustomerId LIMIT 5\", \"resolved_params\": {}}\nExit 0.",
      "focus": null,
      "eventId": "step:118"
    },
    {
      "id": 119,
      "title": "Generate the full local gold benchmark",
      "phase": "Verify the benchmark",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Generate the full local gold benchmark",
      "mentor": [
        "Execute every authored answerable reference on the same read only snapshot. Save all thirty JSON Lines records, preserving unresolved primary questions and separately computing explicitly resolved reference results."
      ],
      "check": "How many original questions have executed gold SQL?",
      "links": [],
      "command": "uv run --locked chinook-gold build-gold chinook.db evals/local_gold.jsonl",
      "output": "Verified stdout:\n{\"total\": 30, \"answerable\": 27, \"categories\": {\"single_table\": 10, \"join_aggregation\": 12, \"time_comparison\": 5, \"ambiguous\": 3}, \"latest_date\": \"2025-12-22\"}\nExit 0.",
      "focus": null,
      "eventId": "step:119"
    },
    {
      "id": 120,
      "title": "Count the records in the generated benchmark",
      "phase": "Verify the benchmark",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Count the records in the generated benchmark",
      "mentor": [
        "Check the saved file separately from the summary. JSON Lines places each complete record on its own line, so thirty lines correspond to thirty exported case records."
      ],
      "check": "What should the line count be?",
      "links": [],
      "command": "wc -l evals/local_gold.jsonl",
      "output": "30 evals/local_gold.jsonl",
      "focus": null,
      "eventId": "step:120"
    },
    {
      "id": 121,
      "title": "Reject a nonexistent reference case",
      "phase": "Verify the benchmark",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Reject a nonexistent reference case",
      "mentor": [
        "Test a reference identifier that does not exist. The program reports a controlled failure and never interprets that identifier as an arbitrary SQL statement or invented answer."
      ],
      "check": "What does an unknown ID produce?",
      "links": [],
      "command": "uv run --locked chinook-gold case chinook.db invented",
      "output": "Verified stderr:\nError: Unknown case ID.\nExit 1.",
      "focus": null,
      "eventId": "step:121"
    },
    {
      "id": 122,
      "title": "Run the actual Chinook verification suite",
      "phase": "Verify the benchmark",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Run the actual Chinook verification suite",
      "mentor": [
        "Execute the tests against real temporary databases. Verify category counts, exact rows, date anchoring, clarification without execution, read only write rejection and reproducibility of the saved artifact."
      ],
      "check": "Does the browser run this test suite?",
      "links": [],
      "command": "uv run --locked pytest -q",
      "output": "Verified: 18 passed.",
      "focus": null,
      "eventId": "step:122"
    }
  ],
  "result": {
    "id": 123,
    "title": "Your finished Chinook gold benchmark",
    "description": "These examples are captured from the installed CLI running against the pinned official Chinook database. The committed JSON Lines file contains the actual reference results for future evaluation.",
    "examples": [
      {
        "title": "Inspect all tables and the actual latest date",
        "url": "uv run --locked chinook-gold explore chinook.db",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\"tables\": [\"Album\", \"Artist\", \"Customer\", \"Employee\", \"Genre\", \"Invoice\", \"InvoiceLine\", \"MediaType\", \"Playlist\", \"PlaylistTrack\", \"Track\"], \"latest_date\": \"2025-12-22\"}",
        "bodyLabel": "stdout · JSON",
        "step": 112
      },
      {
        "title": "Inspect the invoice-line columns",
        "url": "uv run --locked chinook-gold schema chinook.db InvoiceLine",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\"columns\": [\"name\", \"type\", \"pk\"], \"rows\": [[\"InvoiceLineId\", \"INTEGER\", 1], [\"InvoiceId\", \"INTEGER\", 0], [\"TrackId\", \"INTEGER\", 0], [\"UnitPrice\", \"NUMERIC(10,2)\", 0], [\"Quantity\", \"INTEGER\", 0]]}",
        "bodyLabel": "stdout · JSON",
        "step": 113
      },
      {
        "title": "Execute a basic reference count",
        "url": "uv run --locked chinook-gold case chinook.db S01",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\"id\": \"S01\", \"type\": \"single_table\", \"question\": \"How many tracks are in the catalog?\", \"order_sensitive\": false, \"dataset_version\": \"Chinook v1.4.5\", \"source_sha256\": \"fdcb271b3e9c840216b09168752bddca973ed3917b40e49b603b15831114aea1\", \"latest_date\": \"2025-12-22\", \"gold_sql\": \"SELECT COUNT(*) AS track_count FROM Track\", \"params\": {}, \"expected_columns\": [\"track_count\"], \"expected_rows\": [[3503]]}",
        "bodyLabel": "stdout · JSON",
        "step": 114
      },
      {
        "title": "Execute a customer-country revenue ranking",
        "url": "uv run --locked chinook-gold case chinook.db J06",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\"id\": \"J06\", \"type\": \"join_aggregation\", \"question\": \"Which five customer countries generate the highest line revenue in cents? Break ties alphabetically.\", \"order_sensitive\": true, \"dataset_version\": \"Chinook v1.4.5\", \"source_sha256\": \"fdcb271b3e9c840216b09168752bddca973ed3917b40e49b603b15831114aea1\", \"latest_date\": \"2025-12-22\", \"gold_sql\": \"SELECT c.Country, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\\n           FROM Customer AS c INNER JOIN Invoice AS i ON c.CustomerId = i.CustomerId\\n           INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\\n           GROUP BY c.Country ORDER BY revenue_cents DESC, c.Country LIMIT 5\", \"params\": {}, \"expected_columns\": [\"Country\", \"revenue_cents\"], \"expected_rows\": [[\"USA\", 52306], [\"Canada\", 30396], [\"France\", 19510], [\"Brazil\", 19010], [\"Germany\", 15648]]}",
        "bodyLabel": "stdout · JSON",
        "step": 115
      },
      {
        "title": "Compare revenue in the two dataset calendar years",
        "url": "uv run --locked chinook-gold case chinook.db T02",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\"id\": \"T02\", \"type\": \"time_comparison\", \"question\": \"Compare line revenue in cents for the dataset's latest and previous calendar years, ordered by year.\", \"order_sensitive\": true, \"dataset_version\": \"Chinook v1.4.5\", \"source_sha256\": \"fdcb271b3e9c840216b09168752bddca973ed3917b40e49b603b15831114aea1\", \"latest_date\": \"2025-12-22\", \"gold_sql\": \"SELECT strftime('%Y', i.InvoiceDate) AS year, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\\n           FROM Invoice AS i INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\\n           WHERE strftime('%Y', i.InvoiceDate) IN (strftime('%Y', :latest_date), strftime('%Y', date(:latest_date, '-1 year')))\\n           GROUP BY year ORDER BY year\", \"params\": {\"latest_date\": \"2025-12-22\"}, \"expected_columns\": [\"year\", \"revenue_cents\"], \"expected_rows\": [[\"2024\", 47753], [\"2025\", 45058]]}",
        "bodyLabel": "stdout · JSON",
        "step": 117
      },
      {
        "title": "Preview an ambiguous customer question",
        "url": "uv run --locked chinook-gold case chinook.db A01",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\"id\": \"A01\", \"type\": \"ambiguous\", \"question\": \"Who are our best customers?\", \"order_sensitive\": true, \"dataset_version\": \"Chinook v1.4.5\", \"source_sha256\": \"fdcb271b3e9c840216b09168752bddca973ed3917b40e49b603b15831114aea1\", \"latest_date\": \"2025-12-22\", \"gold_sql\": null, \"params\": null, \"expected_columns\": null, \"expected_rows\": null, \"expected_clarification\": \"Do you mean highest total line revenue or most invoices?\", \"clarified_question\": \"Which five customer IDs have the highest total line revenue in cents? Break ties by ID.\", \"resolved_gold_sql\": \"SELECT i.CustomerId, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\\n           FROM Invoice AS i INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\\n           GROUP BY i.CustomerId ORDER BY revenue_cents DESC, i.CustomerId LIMIT 5\", \"resolved_params\": {}}",
        "bodyLabel": "stdout · JSON",
        "step": 118
      },
      {
        "title": "Generate the full local gold benchmark",
        "url": "uv run --locked chinook-gold build-gold chinook.db evals/local_gold.jsonl",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\"total\": 30, \"answerable\": 27, \"categories\": {\"single_table\": 10, \"join_aggregation\": 12, \"time_comparison\": 5, \"ambiguous\": 3}, \"latest_date\": \"2025-12-22\"}",
        "bodyLabel": "stdout · JSON",
        "step": 119
      },
      {
        "title": "Reject a nonexistent reference case",
        "url": "uv run --locked chinook-gold case chinook.db invented",
        "method": "CLI",
        "status": "Exit 1",
        "body": "Error: Unknown case ID.",
        "bodyLabel": "stderr",
        "step": 121
      }
    ],
    "tests": {
      "command": "uv run --locked pytest -q",
      "total": 18,
      "failures": 0,
      "errors": 0,
      "result": "18 passed",
      "step": 122
    },
    "note": "Fixture: official Chinook v1.4.5. Latest invoice date: 2025-12-22, not today's date. The latest calendar year contains data only through that date. Money is integer cents; rows and bound SQL are recorded exactly. The three unresolved questions have null primary SQL/rows and separately executed clarified examples only in the generated dataset. No agent or model is evaluated here."
  },
  "review": {
    "id": 124,
    "title": "Learning and confidence checklist",
    "description": "Check only skills you can explain and reproduce independently. This is self-assessment, not measured mastery.",
    "items": [
      {
        "id": "pin",
        "label": "I can verify an imported dataset using its source checksum.",
        "step": 21
      },
      {
        "id": "reuse",
        "label": "I can reuse a tested local Python dependency without copying its code.",
        "step": 12
      },
      {
        "id": "setup",
        "label": "I can initialize a new SQLite file without overwriting an existing one.",
        "step": 111
      },
      {
        "id": "schema",
        "label": "I can inspect the actual tables and column metadata read-only.",
        "step": 113
      },
      {
        "id": "single",
        "label": "I can write a deterministic single-table reference question and SQL.",
        "step": 114
      },
      {
        "id": "join",
        "label": "I can join invoice and line records to compute revenue in cents.",
        "step": 115
      },
      {
        "id": "rank",
        "label": "I can define stable ordering and tie-breaking for ranked results.",
        "step": 49
      },
      {
        "id": "empty",
        "label": "I can preserve an empty result rather than label it an error.",
        "step": 116
      },
      {
        "id": "anchor",
        "label": "I can derive the latest invoice date from the database.",
        "step": 26
      },
      {
        "id": "time",
        "label": "I can bind a date parameter for a dataset-relative comparison.",
        "step": 117
      },
      {
        "id": "clarify",
        "label": "I can distinguish an unresolved question from its clarified SQL.",
        "step": 118
      },
      {
        "id": "gold",
        "label": "I can export thirty reference records as JSON Lines.",
        "step": 119
      },
      {
        "id": "mix",
        "label": "I can check the benchmark category distribution.",
        "step": 90
      },
      {
        "id": "readonly",
        "label": "I can prove SQLite rejects writes through the reused read-only connection.",
        "step": 97
      },
      {
        "id": "reproduce",
        "label": "I can regenerate and compare the committed reference data.",
        "step": 101
      },
      {
        "id": "testing",
        "label": "I can run the actual benchmark test suite.",
        "step": 122
      }
    ]
  }
};
