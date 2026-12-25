globalThis.MINI_PROJECT = {
  "title": "Read-Only SQL Executor with Timeout",
  "projectId": "ai-d04-m08-read-only-sql-executor-with-timeout",
  "stack": "Python 3.12 · sqlite3 · sql-validator · uv · pytest",
  "files": [
    "pyproject.toml",
    "src/sql_executor/__init__.py",
    "src/sql_executor/contract.py",
    "src/sql_executor/budget.py",
    "src/sql_executor/guard.py",
    "src/sql_executor/rows.py",
    "src/sql_executor/executor.py",
    "src/sql_executor/cli.py",
    "tests/test_executor.py"
  ],
  "intro": {
    "id": 0,
    "title": "Introduction — execute approved SQL with independent guards",
    "phase": "Before you write code",
    "path": null,
    "snapshot": null,
    "highlight": [],
    "goal": "Run only approved SQL and return safe bounded results.",
    "mentor": [
      "Execute SQL only after deterministic validation and exact approval rechecking. Open the official local Chinook database read only, independently authorize physical table and column reads with SQLite, disable extension loading, apply a cooperative five-second query budget, collect at most 200 rows and return typed JSON with actual data or a sanitized failure.",
      "Complete D04-M02, D04-M04 and D04-M07 first. Use Python 3.12, uv 0.13.15 and Bash/Git Bash with a SQLite build supporting required connection flags. The browser is a static learning replay; actual SQLite execution is in the installed Python application. Use only the trusted local fixture. The progress handler provides cooperative interruption, not a hard OS-level wall-clock guarantee."
    ],
    "check": "Why is a successful AST validation insufficient by itself?",
    "links": [],
    "command": null,
    "output": null,
    "overview": {
      "headline": "Read-Only SQL Executor with Timeout",
      "description": "Execute SQL only after deterministic validation and exact approval rechecking. Open the official local Chinook database read only, independently authorize physical table and column reads with SQLite, disable extension loading, apply a cooperative five-second query budget, collect at most 200 rows and return typed JSON with actual data or a sanitized failure.",
      "flow": [
        {
          "label": "Validated draft",
          "detail": "D04-M07 · exact approval record"
        },
        {
          "label": "Recheck policy",
          "detail": "Canonical query, trusted table selection and limit ≤200"
        },
        {
          "label": "Read-only SQLite",
          "detail": "Authorizer · disabled extensions · progress deadline"
        },
        {
          "label": "Bounded outcome",
          "detail": "Actual columns, rows, timing or sanitized failure"
        }
      ],
      "examples": [
        {
          "request": "Count customers",
          "status": "OK · 1 row",
          "body": "customers: 59"
        },
        {
          "request": "Read a restricted Email field",
          "status": "COLUMN · denied",
          "body": "No columns or rows."
        },
        {
          "request": "Expensive authorized aggregate",
          "status": "TIMEOUT · interrupted",
          "body": "No partial results."
        }
      ],
      "prerequisites": "Complete D04-M02, D04-M04 and D04-M07 first. Use Python 3.12, uv 0.13.15 and Bash/Git Bash with a SQLite build supporting required connection flags. The browser is a static learning replay; actual SQLite execution is in the installed Python application. Use only the trusted local fixture. The progress handler provides cooperative interruption, not a hard OS-level wall-clock guarantee.",
      "roadmap": [
        "Install the actual earlier validator and Chinook packages.",
        "Define structured outcomes and one monotonic query budget.",
        "Open a read-only connection and enforce independent data permissions.",
        "Collect results with row and byte limits.",
        "Recheck upstream approval and expose an installed CLI.",
        "Verify real reads, denials, cancellation, timeout and unchanged bytes."
      ],
      "concepts": [
        {
          "name": "Read-only connection",
          "description": "Open an existing local file with a read-only SQLite URI and verify query-only mode."
        },
        {
          "name": "Authorizer",
          "description": "SQLite checks actual table and column access during preparation, independently of the AST validator."
        },
        {
          "name": "Progress handler",
          "description": "SQLite periodically calls a callback that signals cancellation or a spent deadline."
        },
        {
          "name": "Result cap",
          "description": "Both the validated SQL limit and an independent collector constrain returned rows."
        },
        {
          "name": "Structured outcome",
          "description": "Stable status, code, message, measured elapsed time, columns and rows."
        },
        {
          "name": "Defense in depth",
          "description": "Revalidation, read-only mode, explicit data authorization, resource checks and sanitized failures complement one another."
        }
      ],
      "metadata": [
        [
          "Difficulty",
          "Beginner · AI Day 04",
          "After deterministic SQL validation."
        ],
        [
          "Programming language",
          "Python 3.12",
          "Typed contracts and sqlite3 configuration."
        ],
        [
          "Database",
          "Chinook v1.4.5 · SQLite",
          "Official pinned local fixture."
        ],
        [
          "Budget",
          "Default 5 seconds · maximum 200 rows",
          "Cooperative time checks and independent result bounds."
        ],
        [
          "Build tool",
          "uv 0.13.15 + setuptools 80.9.0",
          "Locked prior local packages."
        ],
        [
          "Reusable component",
          "sql-validator 0.1.0",
          "Rechecks the actual approved SQL."
        ],
        [
          "Interface",
          "Installed CLI · JSON / Python API",
          "Actual structured execution results."
        ],
        [
          "Testing",
          "pytest 8.3.5",
          "58 real regression checks."
        ]
      ]
    }
  },
  "steps": [
    {
      "id": 1,
      "title": "Locate the repository workspace",
      "phase": "Package foundation",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Locate the repository workspace",
      "mentor": [
        "Start inside the existing repository so the new executor can install the real prior SQL validator. This project will add database execution behind its deterministic boundary."
      ],
      "check": "Why start from the repository checkout?",
      "links": [],
      "command": "pwd",
      "output": "Expected: Mini-Projects repository root.",
      "focus": null,
      "eventId": "step:1"
    },
    {
      "id": 2,
      "title": "Create the independent executor application",
      "phase": "Package foundation",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the independent executor application",
      "mentor": [
        "Create a separate application for bounded read only execution rather than modifying generation or validation. Keep the previous mini projects available as independent learning examples."
      ],
      "check": "What new responsibility belongs to this project?",
      "links": [],
      "command": "mkdir -p ai-d04-m08-read-only-sql-executor-with-timeout/project",
      "output": "Expected: executor project directory created.",
      "focus": null,
      "eventId": "step:2"
    },
    {
      "id": 3,
      "title": "Enter the executor project",
      "phase": "Package foundation",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Enter the executor project",
      "mentor": [
        "Enter the new directory before writing package configuration and source. Subsequent commands install the executor and run its own local tests from this application directory."
      ],
      "check": "Where will the virtual environment be created?",
      "links": [],
      "command": "cd ai-d04-m08-read-only-sql-executor-with-timeout/project",
      "output": "Expected: inside the executor application.",
      "focus": null,
      "eventId": "step:3"
    },
    {
      "id": 4,
      "title": "Confirm Python 3.12",
      "phase": "Package foundation",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Confirm Python 3.12",
      "mentor": [
        "Check Python's version before using its SQLite database configuration API. The executor reuses the same interpreter release as earlier projects and needs no external database server."
      ],
      "check": "Which Python release provides the tested SQLite configuration interface?",
      "links": [],
      "command": "python --version",
      "output": "Expected: Python 3.12.x.",
      "focus": null,
      "eventId": "step:4"
    },
    {
      "id": 5,
      "title": "Confirm the tested package manager",
      "phase": "Package foundation",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Confirm the tested package manager",
      "mentor": [
        "Check the package manager used by the previous validator before creating dependency metadata. A generated lockfile will reproduce the installed packages for local and automated checks."
      ],
      "check": "What does uv sync install?",
      "links": [],
      "command": "uv --version",
      "output": "Expected: uv 0.13.15.",
      "focus": null,
      "eventId": "step:5"
    },
    {
      "id": 6,
      "title": "Create the executor source directory",
      "phase": "Package foundation",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the executor source directory",
      "mentor": [
        "Create the importable source directory before implementing the executor. Separate runtime deadlines, connection guards, row collection and public orchestration so each stage has one responsibility."
      ],
      "check": "Why separate connection guards from result handling?",
      "links": [],
      "command": "mkdir -p src/sql_executor",
      "output": "Expected: src/sql_executor created.",
      "focus": null,
      "eventId": "step:6"
    },
    {
      "id": 7,
      "title": "Create the regression test directory",
      "phase": "Package foundation",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the regression test directory",
      "mentor": [
        "Create a test folder before implementing the application. The regression suite will run actual SQLite queries against the pinned Chinook fixture and check independent database protections."
      ],
      "check": "Which dataset will supply the real execution examples?",
      "links": [],
      "command": "mkdir -p tests",
      "output": "Expected: tests created.",
      "focus": null,
      "eventId": "step:7"
    },
    {
      "id": 8,
      "title": "Create the package configuration",
      "phase": "Package foundation",
      "path": "pyproject.toml",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the package configuration",
      "mentor": [
        "Create an empty package configuration before declaring its backend and dependencies. The executor will reuse the real validated draft contract instead of rebuilding an alternative parser."
      ],
      "check": "What does pyproject.toml describe?",
      "links": [],
      "command": "touch pyproject.toml",
      "output": "Expected: empty pyproject.toml created.",
      "focus": null,
      "eventId": "file:pyproject.toml"
    },
    {
      "id": 9,
      "title": "Pin the existing build backend",
      "phase": "Package foundation",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n",
      "highlight": [
        [
          1,
          3
        ]
      ],
      "goal": "Pin the existing build backend",
      "mentor": [
        "Use the same setuptools build backend as earlier Python mini projects. Pin the version so the small executor package installs consistently in the tested local environment."
      ],
      "check": "Which build backend do we use?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:9"
    },
    {
      "id": 10,
      "title": "Declare actual prior application dependencies",
      "phase": "Package foundation",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"sql-executor\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"sql-validator==0.1.0\", \"chinook-gold==0.1.0\"]\n",
      "highlight": [
        [
          5,
          9
        ]
      ],
      "goal": "Declare actual prior application dependencies",
      "mentor": [
        "Name the new distribution and depend on the actual prior validator and Chinook package. Generation and clarification interfaces are installed transitively for genuine integration tests."
      ],
      "check": "Which package supplies the already validated SQL contract?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:10"
    },
    {
      "id": 11,
      "title": "Locate the real validator and SQL pipeline",
      "phase": "Package foundation",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"sql-executor\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"sql-validator==0.1.0\", \"chinook-gold==0.1.0\"]\n\n[tool.uv.sources]\nsql-validator = { path = \"../../ai-d04-m07-sql-ast-and-data-access-validator/project\" }\nsql-clarify = { path = \"../../ai-d04-m06-ambiguous-question-clarification/project\" }\nsql-draft = { path = \"../../ai-d04-m05-text-to-sql-generator/project\" }\nschema-link = { path = \"../../ai-d04-m04-schema-linking/project\" }\nbusiness-glossary = { path = \"../../ai-d04-m03-business-glossary/project\" }\n",
      "highlight": [
        [
          11,
          16
        ]
      ],
      "goal": "Locate the real validator and SQL pipeline",
      "mentor": [
        "Specify the local repository paths used by the validator and its upstream packages. This preserves their existing implementations and makes the previous generation contract directly reusable."
      ],
      "check": "Why point uv at earlier project directories?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:11"
    },
    {
      "id": 12,
      "title": "Resolve the remaining pinned local packages",
      "phase": "Package foundation",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"sql-executor\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"sql-validator==0.1.0\", \"chinook-gold==0.1.0\"]\n\n[tool.uv.sources]\nsql-validator = { path = \"../../ai-d04-m07-sql-ast-and-data-access-validator/project\" }\nsql-clarify = { path = \"../../ai-d04-m06-ambiguous-question-clarification/project\" }\nsql-draft = { path = \"../../ai-d04-m05-text-to-sql-generator/project\" }\nschema-link = { path = \"../../ai-d04-m04-schema-linking/project\" }\nbusiness-glossary = { path = \"../../ai-d04-m03-business-glossary/project\" }\nchinook-gold = { path = \"../../ai-d04-m02-chinook-gold-dataset/project\" }\nstore-sql = { path = \"../../ai-d04-m01-sql-query-fundamentals/project\" }\nstructured-output-generator = { path = \"../../ai-d01-m02-structured-output-generator/project\" }\nprompt-controls = { path = \"../../ai-d01-m26-model-messages-and-prompts/project\" }\n",
      "highlight": [
        [
          17,
          20
        ]
      ],
      "goal": "Resolve the remaining pinned local packages",
      "mentor": [
        "Complete the local source mappings so the actual SQL pipeline and official fixture install together. The executor uses the standard sqlite3 module rather than another database client."
      ],
      "check": "Does SQLite execution require a paid service?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:12"
    },
    {
      "id": 13,
      "title": "Register the installed executor command",
      "phase": "Package foundation",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"sql-executor\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"sql-validator==0.1.0\", \"chinook-gold==0.1.0\"]\n\n[tool.uv.sources]\nsql-validator = { path = \"../../ai-d04-m07-sql-ast-and-data-access-validator/project\" }\nsql-clarify = { path = \"../../ai-d04-m06-ambiguous-question-clarification/project\" }\nsql-draft = { path = \"../../ai-d04-m05-text-to-sql-generator/project\" }\nschema-link = { path = \"../../ai-d04-m04-schema-linking/project\" }\nbusiness-glossary = { path = \"../../ai-d04-m03-business-glossary/project\" }\nchinook-gold = { path = \"../../ai-d04-m02-chinook-gold-dataset/project\" }\nstore-sql = { path = \"../../ai-d04-m01-sql-query-fundamentals/project\" }\nstructured-output-generator = { path = \"../../ai-d01-m02-structured-output-generator/project\" }\nprompt-controls = { path = \"../../ai-d01-m26-model-messages-and-prompts/project\" }\n\n[project.scripts]\nsql-executor = \"sql_executor.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]\n",
      "highlight": [
        [
          22,
          29
        ]
      ],
      "goal": "Register the installed executor command",
      "mentor": [
        "Expose a local console command for validating and executing SQL against a supplied database path. Configure source discovery and pin pytest for the actual runtime tests."
      ],
      "check": "Which function is called by sql-executor?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:13"
    },
    {
      "id": 14,
      "title": "Create the executor package initializer",
      "phase": "Package foundation",
      "path": "src/sql_executor/__init__.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the executor package initializer",
      "mentor": [
        "Create the empty initializer before assigning the public module version. A separate package allows later agent graphs to import this bounded execution boundary without changing earlier projects."
      ],
      "check": "Why give the executor a separate package?",
      "links": [],
      "command": "touch src/sql_executor/__init__.py",
      "output": "Expected: empty src/sql_executor/__init__.py created.",
      "focus": null,
      "eventId": "file:src/sql_executor/__init__.py"
    },
    {
      "id": 15,
      "title": "Expose the executor version",
      "phase": "Package foundation",
      "path": "src/sql_executor/__init__.py",
      "snapshot": "__version__ = \"0.1.0\"\n",
      "highlight": [
        [
          1,
          1
        ]
      ],
      "goal": "Expose the executor version",
      "mentor": [
        "Declare the initial module version matching the installed distribution. Subsequent projects can rely on this public contract while the prior SQL AST validator remains unchanged."
      ],
      "check": "What is the version of sql_executor?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:15"
    },
    {
      "id": 16,
      "title": "Create the structured execution result",
      "phase": "Bound execution and results",
      "path": "src/sql_executor/contract.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the structured execution result",
      "mentor": [
        "Define the result contract before connecting to SQLite. A caller needs to distinguish successful rows, validation denial, database error, cancellation and timeout without reading raw exceptions."
      ],
      "check": "Why use a structured result?",
      "links": [],
      "command": "touch src/sql_executor/contract.py",
      "output": "Expected: empty src/sql_executor/contract.py created.",
      "focus": null,
      "eventId": "file:src/sql_executor/contract.py"
    },
    {
      "id": 17,
      "title": "Define supported SQLite return values",
      "phase": "Bound execution and results",
      "path": "src/sql_executor/contract.py",
      "snapshot": "from dataclasses import asdict, dataclass\nfrom time import monotonic\n\n\nSqlValue = int | float | str | None\n",
      "highlight": [
        [
          1,
          5
        ]
      ],
      "goal": "Define supported SQLite return values",
      "mentor": [
        "Import the immutable record and monotonic clock utilities. SQLite results can contain nulls, integers, floating point values and strings; the public contract will reject unsupported binary values."
      ],
      "check": "Which four value types are supported?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:17"
    },
    {
      "id": 18,
      "title": "Define immutable outcome and latency fields",
      "phase": "Bound execution and results",
      "path": "src/sql_executor/contract.py",
      "snapshot": "from dataclasses import asdict, dataclass\nfrom time import monotonic\n\n\nSqlValue = int | float | str | None\n\n\n@dataclass(frozen=True)\nclass Execution:\n    status: str\n    code: str\n    message: str\n    elapsed_ms: float\n    columns: tuple[str, ...] = ()\n    rows: tuple[tuple[SqlValue, ...], ...] = ()\n",
      "highlight": [
        [
          8,
          15
        ]
      ],
      "goal": "Define immutable outcome and latency fields",
      "mentor": [
        "Create a frozen result record with an explicit execution status and stable code. Measured elapsed milliseconds are included for successful queries and for controlled failed outcomes."
      ],
      "check": "What distinguishes an approved validator result from an execution result?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:18"
    },
    {
      "id": 19,
      "title": "Serialize rows and derive the row count",
      "phase": "Bound execution and results",
      "path": "src/sql_executor/contract.py",
      "snapshot": "from dataclasses import asdict, dataclass\nfrom time import monotonic\n\n\nSqlValue = int | float | str | None\n\n\n@dataclass(frozen=True)\nclass Execution:\n    status: str\n    code: str\n    message: str\n    elapsed_ms: float\n    columns: tuple[str, ...] = ()\n    rows: tuple[tuple[SqlValue, ...], ...] = ()\n    @property\n    def row_count(self) -> int:\n        return len(self.rows)\n\n    def to_dict(self) -> dict:\n        return {**asdict(self), \"row_count\": self.row_count}\n",
      "highlight": [
        [
          16,
          21
        ]
      ],
      "goal": "Serialize rows and derive the row count",
      "mentor": [
        "Derive row count from the actual completed rows instead of accepting an independent count that could disagree. Convert the immutable record into a JSON friendly dictionary."
      ],
      "check": "How is row_count computed?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:19"
    },
    {
      "id": 20,
      "title": "Define fixed messages for rejected execution",
      "phase": "Bound execution and results",
      "path": "src/sql_executor/contract.py",
      "snapshot": "from dataclasses import asdict, dataclass\nfrom time import monotonic\n\n\nSqlValue = int | float | str | None\n\n\n@dataclass(frozen=True)\nclass Execution:\n    status: str\n    code: str\n    message: str\n    elapsed_ms: float\n    columns: tuple[str, ...] = ()\n    rows: tuple[tuple[SqlValue, ...], ...] = ()\n    @property\n    def row_count(self) -> int:\n        return len(self.rows)\n\n    def to_dict(self) -> dict:\n        return {**asdict(self), \"row_count\": self.row_count}\n\n\nERRORS = {\n    \"ARGUMENT\": (\"denied\", \"Use a local database Path, a timeout above zero and at most five seconds, and an optional Event.\"),\n    \"VALIDATION_REQUIRED\": (\"denied\", \"Submit a successfully validated SQL draft.\"),\n    \"VALIDATION_CHANGED\": (\"denied\", \"Revalidate the exact SQL under the trusted table selection.\"),\n    \"ACCESS\": (\"denied\", \"The database denied an unapproved operation or data reference.\"),\n    \"SCHEMA\": (\"denied\", \"Use the expected ordinary tables and approved columns of the trusted fixture.\"),\n",
      "highlight": [
        [
          24,
          29
        ]
      ],
      "goal": "Define fixed messages for rejected execution",
      "mentor": [
        "Create controlled outcomes for invalid arguments, missing or altered approval, forbidden database access and schema mismatch. Never copy potentially sensitive SQLite error text to the result."
      ],
      "check": "Why not return the raw database exception?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:20"
    },
    {
      "id": 21,
      "title": "Define timeout and resource-limit outcomes",
      "phase": "Bound execution and results",
      "path": "src/sql_executor/contract.py",
      "snapshot": "from dataclasses import asdict, dataclass\nfrom time import monotonic\n\n\nSqlValue = int | float | str | None\n\n\n@dataclass(frozen=True)\nclass Execution:\n    status: str\n    code: str\n    message: str\n    elapsed_ms: float\n    columns: tuple[str, ...] = ()\n    rows: tuple[tuple[SqlValue, ...], ...] = ()\n    @property\n    def row_count(self) -> int:\n        return len(self.rows)\n\n    def to_dict(self) -> dict:\n        return {**asdict(self), \"row_count\": self.row_count}\n\n\nERRORS = {\n    \"ARGUMENT\": (\"denied\", \"Use a local database Path, a timeout above zero and at most five seconds, and an optional Event.\"),\n    \"VALIDATION_REQUIRED\": (\"denied\", \"Submit a successfully validated SQL draft.\"),\n    \"VALIDATION_CHANGED\": (\"denied\", \"Revalidate the exact SQL under the trusted table selection.\"),\n    \"ACCESS\": (\"denied\", \"The database denied an unapproved operation or data reference.\"),\n    \"SCHEMA\": (\"denied\", \"Use the expected ordinary tables and approved columns of the trusted fixture.\"),\n    \"RESULT_LIMIT\": (\"error\", \"The result exceeded its permitted row bound.\"),\n    \"RESULT_SIZE\": (\"error\", \"The result exceeded its supported size or value types.\"),\n    \"CONFIG\": (\"error\", \"Use a SQLite build supporting the required read-only connection guards.\"),\n    \"DATABASE\": (\"error\", \"SQLite could not complete the authorized query; check the fixture and SQL.\"),\n    \"DATABASE_BUSY\": (\"error\", \"The database is busy; try again after the other operation finishes.\"),\n    \"TIMEOUT\": (\"timeout\", \"The query exceeded its execution time budget.\"),\n    \"CANCELLED\": (\"cancelled\", \"The query was cancelled.\"),\n}\n",
      "highlight": [
        [
          30,
          37
        ]
      ],
      "goal": "Define timeout and resource-limit outcomes",
      "mentor": [
        "Add explicit result size, runtime configuration, busy database and interruption outcomes. A stopped query never reports the partially collected rows as a successful execution result."
      ],
      "check": "What status identifies an expired query budget?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:21"
    },
    {
      "id": 22,
      "title": "Create a controlled internal failure signal",
      "phase": "Bound execution and results",
      "path": "src/sql_executor/contract.py",
      "snapshot": "from dataclasses import asdict, dataclass\nfrom time import monotonic\n\n\nSqlValue = int | float | str | None\n\n\n@dataclass(frozen=True)\nclass Execution:\n    status: str\n    code: str\n    message: str\n    elapsed_ms: float\n    columns: tuple[str, ...] = ()\n    rows: tuple[tuple[SqlValue, ...], ...] = ()\n    @property\n    def row_count(self) -> int:\n        return len(self.rows)\n\n    def to_dict(self) -> dict:\n        return {**asdict(self), \"row_count\": self.row_count}\n\n\nERRORS = {\n    \"ARGUMENT\": (\"denied\", \"Use a local database Path, a timeout above zero and at most five seconds, and an optional Event.\"),\n    \"VALIDATION_REQUIRED\": (\"denied\", \"Submit a successfully validated SQL draft.\"),\n    \"VALIDATION_CHANGED\": (\"denied\", \"Revalidate the exact SQL under the trusted table selection.\"),\n    \"ACCESS\": (\"denied\", \"The database denied an unapproved operation or data reference.\"),\n    \"SCHEMA\": (\"denied\", \"Use the expected ordinary tables and approved columns of the trusted fixture.\"),\n    \"RESULT_LIMIT\": (\"error\", \"The result exceeded its permitted row bound.\"),\n    \"RESULT_SIZE\": (\"error\", \"The result exceeded its supported size or value types.\"),\n    \"CONFIG\": (\"error\", \"Use a SQLite build supporting the required read-only connection guards.\"),\n    \"DATABASE\": (\"error\", \"SQLite could not complete the authorized query; check the fixture and SQL.\"),\n    \"DATABASE_BUSY\": (\"error\", \"The database is busy; try again after the other operation finishes.\"),\n    \"TIMEOUT\": (\"timeout\", \"The query exceeded its execution time budget.\"),\n    \"CANCELLED\": (\"cancelled\", \"The query was cancelled.\"),\n}\n\n\nclass Failure(Exception):\n    def __init__(self, code: str):\n        super().__init__(code)\n        self.code = code\n",
      "highlight": [
        [
          40,
          43
        ]
      ],
      "goal": "Create a controlled internal failure signal",
      "mentor": [
        "Raise a small internal exception carrying just a known stable error code. The public executor will turn this signal into the corresponding sanitized structured failure result."
      ],
      "check": "What does a controlled Failure carry?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:22"
    },
    {
      "id": 23,
      "title": "Measure elapsed time and produce empty failure results",
      "phase": "Bound execution and results",
      "path": "src/sql_executor/contract.py",
      "snapshot": "from dataclasses import asdict, dataclass\nfrom time import monotonic\n\n\nSqlValue = int | float | str | None\n\n\n@dataclass(frozen=True)\nclass Execution:\n    status: str\n    code: str\n    message: str\n    elapsed_ms: float\n    columns: tuple[str, ...] = ()\n    rows: tuple[tuple[SqlValue, ...], ...] = ()\n    @property\n    def row_count(self) -> int:\n        return len(self.rows)\n\n    def to_dict(self) -> dict:\n        return {**asdict(self), \"row_count\": self.row_count}\n\n\nERRORS = {\n    \"ARGUMENT\": (\"denied\", \"Use a local database Path, a timeout above zero and at most five seconds, and an optional Event.\"),\n    \"VALIDATION_REQUIRED\": (\"denied\", \"Submit a successfully validated SQL draft.\"),\n    \"VALIDATION_CHANGED\": (\"denied\", \"Revalidate the exact SQL under the trusted table selection.\"),\n    \"ACCESS\": (\"denied\", \"The database denied an unapproved operation or data reference.\"),\n    \"SCHEMA\": (\"denied\", \"Use the expected ordinary tables and approved columns of the trusted fixture.\"),\n    \"RESULT_LIMIT\": (\"error\", \"The result exceeded its permitted row bound.\"),\n    \"RESULT_SIZE\": (\"error\", \"The result exceeded its supported size or value types.\"),\n    \"CONFIG\": (\"error\", \"Use a SQLite build supporting the required read-only connection guards.\"),\n    \"DATABASE\": (\"error\", \"SQLite could not complete the authorized query; check the fixture and SQL.\"),\n    \"DATABASE_BUSY\": (\"error\", \"The database is busy; try again after the other operation finishes.\"),\n    \"TIMEOUT\": (\"timeout\", \"The query exceeded its execution time budget.\"),\n    \"CANCELLED\": (\"cancelled\", \"The query was cancelled.\"),\n}\n\n\nclass Failure(Exception):\n    def __init__(self, code: str):\n        super().__init__(code)\n        self.code = code\n\n\ndef elapsed(started: float) -> float:\n    return round(max(0.0, monotonic() - started) * 1000, 3)\n\n\ndef failure(code: str, started: float) -> Execution:\n    status, message = ERRORS[code]\n    return Execution(status, code, message, elapsed(started))\n",
      "highlight": [
        [
          46,
          52
        ]
      ],
      "goal": "Measure elapsed time and produce empty failure results",
      "mentor": [
        "Use the monotonic clock to measure time from the start of an attempt. Every controlled failure constructs a result without returning any columns or partial rows."
      ],
      "check": "What is returned in rows when a query times out?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:23"
    },
    {
      "id": 24,
      "title": "Create the query deadline and cancellation state",
      "phase": "Bound execution and results",
      "path": "src/sql_executor/budget.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the query deadline and cancellation state",
      "mentor": [
        "Define one shared runtime budget for the entire approved execution attempt. SQLite will call its progress function repeatedly during costly queries to detect timeout or cancellation."
      ],
      "check": "Why use a monotonic clock for deadlines?",
      "links": [],
      "command": "touch src/sql_executor/budget.py",
      "output": "Expected: empty src/sql_executor/budget.py created.",
      "focus": null,
      "eventId": "file:src/sql_executor/budget.py"
    },
    {
      "id": 25,
      "title": "Define the default five second query budget",
      "phase": "Bound execution and results",
      "path": "src/sql_executor/budget.py",
      "snapshot": "from threading import Event\nfrom time import monotonic\n\nfrom .contract import Failure\n\n\nMAX_SECONDS = 5.0\nPROGRESS_STEPS = 1000\n",
      "highlight": [
        [
          1,
          8
        ]
      ],
      "goal": "Define the default five second query budget",
      "mentor": [
        "Import the cancellation event and monotonic clock used by the runtime controller. The SQLite progress callback will run every thousand virtual machine instructions during execution."
      ],
      "check": "How often does SQLite request a deadline check?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:25"
    },
    {
      "id": 26,
      "title": "Validate the time budget and cancellation argument",
      "phase": "Bound execution and results",
      "path": "src/sql_executor/budget.py",
      "snapshot": "from threading import Event\nfrom time import monotonic\n\nfrom .contract import Failure\n\n\nMAX_SECONDS = 5.0\nPROGRESS_STEPS = 1000\n\n\nclass Budget:\n    def __init__(self, started: float, seconds: float, cancel: Event | None):\n        if type(seconds) not in (int, float) or not 0 < seconds <= MAX_SECONDS:\n            raise Failure(\"ARGUMENT\")\n        if cancel is not None and not isinstance(cancel, Event):\n            raise Failure(\"ARGUMENT\")\n",
      "highlight": [
        [
          11,
          16
        ]
      ],
      "goal": "Validate the time budget and cancellation argument",
      "mentor": [
        "Require a positive numeric timeout no greater than five seconds. Reject Boolean values, nonfinite numbers and invalid cancellation objects before any database connection is opened."
      ],
      "check": "Can a caller increase the query budget to ten seconds?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:26"
    },
    {
      "id": 27,
      "title": "Store a single absolute deadline",
      "phase": "Bound execution and results",
      "path": "src/sql_executor/budget.py",
      "snapshot": "from threading import Event\nfrom time import monotonic\n\nfrom .contract import Failure\n\n\nMAX_SECONDS = 5.0\nPROGRESS_STEPS = 1000\n\n\nclass Budget:\n    def __init__(self, started: float, seconds: float, cancel: Event | None):\n        if type(seconds) not in (int, float) or not 0 < seconds <= MAX_SECONDS:\n            raise Failure(\"ARGUMENT\")\n        if cancel is not None and not isinstance(cancel, Event):\n            raise Failure(\"ARGUMENT\")\n        self.deadline = started + seconds\n        self.cancel = cancel\n        self.reason: str | None = None\n        self.progress_calls = 0\n",
      "highlight": [
        [
          17,
          20
        ]
      ],
      "goal": "Store a single absolute deadline",
      "mentor": [
        "Calculate one absolute monotonic deadline instead of restarting the timeout for each query step. Keep a latched stop reason and count progress callbacks for runtime verification."
      ],
      "check": "Why use one deadline across preparation and fetching?",
      "links": [
        26
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:27"
    },
    {
      "id": 28,
      "title": "Detect and latch cancellation or expiry",
      "phase": "Bound execution and results",
      "path": "src/sql_executor/budget.py",
      "snapshot": "from threading import Event\nfrom time import monotonic\n\nfrom .contract import Failure\n\n\nMAX_SECONDS = 5.0\nPROGRESS_STEPS = 1000\n\n\nclass Budget:\n    def __init__(self, started: float, seconds: float, cancel: Event | None):\n        if type(seconds) not in (int, float) or not 0 < seconds <= MAX_SECONDS:\n            raise Failure(\"ARGUMENT\")\n        if cancel is not None and not isinstance(cancel, Event):\n            raise Failure(\"ARGUMENT\")\n        self.deadline = started + seconds\n        self.cancel = cancel\n        self.reason: str | None = None\n        self.progress_calls = 0\n\n    def poll(self) -> str | None:\n        if self.reason is None:\n            if self.cancel is not None and self.cancel.is_set():\n                self.reason = \"CANCELLED\"\n            elif monotonic() >= self.deadline:\n                self.reason = \"TIMEOUT\"\n        return self.reason\n",
      "highlight": [
        [
          22,
          28
        ]
      ],
      "goal": "Detect and latch cancellation or expiry",
      "mentor": [
        "Check whether the caller has set its cancellation event, then compare the current monotonic time to the deadline. Preserve the first observed reason for interruption classification."
      ],
      "check": "Why preserve the first observed interruption reason?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:28"
    },
    {
      "id": 29,
      "title": "Return a stop signal to the SQLite virtual machine",
      "phase": "Bound execution and results",
      "path": "src/sql_executor/budget.py",
      "snapshot": "from threading import Event\nfrom time import monotonic\n\nfrom .contract import Failure\n\n\nMAX_SECONDS = 5.0\nPROGRESS_STEPS = 1000\n\n\nclass Budget:\n    def __init__(self, started: float, seconds: float, cancel: Event | None):\n        if type(seconds) not in (int, float) or not 0 < seconds <= MAX_SECONDS:\n            raise Failure(\"ARGUMENT\")\n        if cancel is not None and not isinstance(cancel, Event):\n            raise Failure(\"ARGUMENT\")\n        self.deadline = started + seconds\n        self.cancel = cancel\n        self.reason: str | None = None\n        self.progress_calls = 0\n\n    def poll(self) -> str | None:\n        if self.reason is None:\n            if self.cancel is not None and self.cancel.is_set():\n                self.reason = \"CANCELLED\"\n            elif monotonic() >= self.deadline:\n                self.reason = \"TIMEOUT\"\n        return self.reason\n\n    def progress(self) -> int:\n        self.progress_calls += 1\n        return int(self.poll() is not None)\n",
      "highlight": [
        [
          30,
          32
        ]
      ],
      "goal": "Return a stop signal to the SQLite virtual machine",
      "mentor": [
        "SQLite calls the progress handler during statement processing. Returning a nonzero integer requests an interruption; the executor later classifies that interruption using the latched reason."
      ],
      "check": "What value interrupts an ongoing SQLite query?",
      "links": [
        28
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:29"
    },
    {
      "id": 30,
      "title": "Check the deadline between database operations",
      "phase": "Bound execution and results",
      "path": "src/sql_executor/budget.py",
      "snapshot": "from threading import Event\nfrom time import monotonic\n\nfrom .contract import Failure\n\n\nMAX_SECONDS = 5.0\nPROGRESS_STEPS = 1000\n\n\nclass Budget:\n    def __init__(self, started: float, seconds: float, cancel: Event | None):\n        if type(seconds) not in (int, float) or not 0 < seconds <= MAX_SECONDS:\n            raise Failure(\"ARGUMENT\")\n        if cancel is not None and not isinstance(cancel, Event):\n            raise Failure(\"ARGUMENT\")\n        self.deadline = started + seconds\n        self.cancel = cancel\n        self.reason: str | None = None\n        self.progress_calls = 0\n\n    def poll(self) -> str | None:\n        if self.reason is None:\n            if self.cancel is not None and self.cancel.is_set():\n                self.reason = \"CANCELLED\"\n            elif monotonic() >= self.deadline:\n                self.reason = \"TIMEOUT\"\n        return self.reason\n\n    def progress(self) -> int:\n        self.progress_calls += 1\n        return int(self.poll() is not None)\n\n    def ensure(self) -> None:\n        reason = self.poll()\n        if reason is not None:\n            raise Failure(reason)\n",
      "highlight": [
        [
          34,
          37
        ]
      ],
      "goal": "Check the deadline between database operations",
      "mentor": [
        "Add an explicit check outside the SQLite callback so connection setup and row collection also respect the same shared deadline. A stopped attempt raises a controlled failure."
      ],
      "check": "Why check the budget outside the progress callback too?",
      "links": [
        28
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:30"
    },
    {
      "id": 31,
      "title": "Create a guarded read-only SQLite connection",
      "phase": "Guard the SQLite connection",
      "path": "src/sql_executor/guard.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create a guarded read-only SQLite connection",
      "mentor": [
        "Use a fresh connection for each approved attempt and configure its safety policies before accepting any generated query. The database authorizer will independently check real SQLite operations."
      ],
      "check": "Why use a fresh connection per execution?",
      "links": [],
      "command": "touch src/sql_executor/guard.py",
      "output": "Expected: empty src/sql_executor/guard.py created.",
      "focus": null,
      "eventId": "file:src/sql_executor/guard.py"
    },
    {
      "id": 32,
      "title": "Import standard SQLite and the execution policy",
      "phase": "Guard the SQLite connection",
      "path": "src/sql_executor/guard.py",
      "snapshot": "import sqlite3\nfrom pathlib import Path\n\nfrom sql_validator.policy import MAX_SQL_BYTES\nfrom .budget import Budget, PROGRESS_STEPS\nfrom .contract import Failure\n\n\nMAX_COLUMNS = 64\nMAX_VALUE_BYTES = 256_000\n",
      "highlight": [
        [
          1,
          10
        ]
      ],
      "goal": "Import standard SQLite and the execution policy",
      "mentor": [
        "Import SQLite's database configuration interface and the shared deadline. Reuse the prior validator's SQL byte cap, while defining independent maximum result size and column count."
      ],
      "check": "Which library opens and guards the database?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:32"
    },
    {
      "id": 33,
      "title": "Open an existing database with read-only URI mode",
      "phase": "Guard the SQLite connection",
      "path": "src/sql_executor/guard.py",
      "snapshot": "import sqlite3\nfrom pathlib import Path\n\nfrom sql_validator.policy import MAX_SQL_BYTES\nfrom .budget import Budget, PROGRESS_STEPS\nfrom .contract import Failure\n\n\nMAX_COLUMNS = 64\nMAX_VALUE_BYTES = 256_000\n\n\ndef open_readonly(path: Path) -> sqlite3.Connection:\n    if not isinstance(path, Path):\n        raise Failure(\"ARGUMENT\")\n    target = path.resolve(strict=True)\n    if not target.is_file():\n        raise Failure(\"DATABASE\")\n    return sqlite3.connect(target.as_uri() + \"?mode=ro\", uri=True, timeout=0, cached_statements=0)\n",
      "highlight": [
        [
          13,
          19
        ]
      ],
      "goal": "Open an existing database with read-only URI mode",
      "mentor": [
        "Resolve a trusted local path and use a file URI whose mode explicitly prohibits writes. Disable connection lock waiting and statement caching for this short single attempt."
      ],
      "check": "Why use mode=ro instead of a normal SQLite path?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:33"
    },
    {
      "id": 34,
      "title": "Define required SQLite connection configuration",
      "phase": "Guard the SQLite connection",
      "path": "src/sql_executor/guard.py",
      "snapshot": "import sqlite3\nfrom pathlib import Path\n\nfrom sql_validator.policy import MAX_SQL_BYTES\nfrom .budget import Budget, PROGRESS_STEPS\nfrom .contract import Failure\n\n\nMAX_COLUMNS = 64\nMAX_VALUE_BYTES = 256_000\n\n\ndef open_readonly(path: Path) -> sqlite3.Connection:\n    if not isinstance(path, Path):\n        raise Failure(\"ARGUMENT\")\n    target = path.resolve(strict=True)\n    if not target.is_file():\n        raise Failure(\"DATABASE\")\n    return sqlite3.connect(target.as_uri() + \"?mode=ro\", uri=True, timeout=0, cached_statements=0)\n\n\nFLAGS = {\n    \"SQLITE_DBCONFIG_ENABLE_LOAD_EXTENSION\": False,\n    \"SQLITE_DBCONFIG_TRUSTED_SCHEMA\": False,\n    \"SQLITE_DBCONFIG_DEFENSIVE\": True,\n    \"SQLITE_DBCONFIG_DQS_DML\": False,\n    \"SQLITE_DBCONFIG_ENABLE_VIEW\": False,\n    \"SQLITE_DBCONFIG_ENABLE_TRIGGER\": False,\n}\n",
      "highlight": [
        [
          22,
          29
        ]
      ],
      "goal": "Define required SQLite connection configuration",
      "mentor": [
        "List the connection settings used to reduce database level attack surface. Disable extension loading, views, triggers, trusted schema and double quoted string fallback; enable defensive mode."
      ],
      "check": "Why disable double quoted string fallback?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:34"
    },
    {
      "id": 35,
      "title": "Set and verify every required connection flag",
      "phase": "Guard the SQLite connection",
      "path": "src/sql_executor/guard.py",
      "snapshot": "import sqlite3\nfrom pathlib import Path\n\nfrom sql_validator.policy import MAX_SQL_BYTES\nfrom .budget import Budget, PROGRESS_STEPS\nfrom .contract import Failure\n\n\nMAX_COLUMNS = 64\nMAX_VALUE_BYTES = 256_000\n\n\ndef open_readonly(path: Path) -> sqlite3.Connection:\n    if not isinstance(path, Path):\n        raise Failure(\"ARGUMENT\")\n    target = path.resolve(strict=True)\n    if not target.is_file():\n        raise Failure(\"DATABASE\")\n    return sqlite3.connect(target.as_uri() + \"?mode=ro\", uri=True, timeout=0, cached_statements=0)\n\n\nFLAGS = {\n    \"SQLITE_DBCONFIG_ENABLE_LOAD_EXTENSION\": False,\n    \"SQLITE_DBCONFIG_TRUSTED_SCHEMA\": False,\n    \"SQLITE_DBCONFIG_DEFENSIVE\": True,\n    \"SQLITE_DBCONFIG_DQS_DML\": False,\n    \"SQLITE_DBCONFIG_ENABLE_VIEW\": False,\n    \"SQLITE_DBCONFIG_ENABLE_TRIGGER\": False,\n}\n\n\ndef configure(conn: sqlite3.Connection) -> None:\n    try:\n        for name, enabled in FLAGS.items():\n            flag = getattr(sqlite3, name)\n            conn.setconfig(flag, enabled)\n            if conn.getconfig(flag) != enabled:\n                raise Failure(\"CONFIG\")\n",
      "highlight": [
        [
          32,
          38
        ]
      ],
      "goal": "Set and verify every required connection flag",
      "mentor": [
        "Apply each reviewed SQLite configuration flag and read its value back. If the Python SQLite build lacks a required setting, stop safely rather than silently reduce protection."
      ],
      "check": "What happens if a required connection flag cannot be set?",
      "links": [
        34
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:35"
    },
    {
      "id": 36,
      "title": "Disable extension loading and apply SQLite runtime limits",
      "phase": "Guard the SQLite connection",
      "path": "src/sql_executor/guard.py",
      "snapshot": "import sqlite3\nfrom pathlib import Path\n\nfrom sql_validator.policy import MAX_SQL_BYTES\nfrom .budget import Budget, PROGRESS_STEPS\nfrom .contract import Failure\n\n\nMAX_COLUMNS = 64\nMAX_VALUE_BYTES = 256_000\n\n\ndef open_readonly(path: Path) -> sqlite3.Connection:\n    if not isinstance(path, Path):\n        raise Failure(\"ARGUMENT\")\n    target = path.resolve(strict=True)\n    if not target.is_file():\n        raise Failure(\"DATABASE\")\n    return sqlite3.connect(target.as_uri() + \"?mode=ro\", uri=True, timeout=0, cached_statements=0)\n\n\nFLAGS = {\n    \"SQLITE_DBCONFIG_ENABLE_LOAD_EXTENSION\": False,\n    \"SQLITE_DBCONFIG_TRUSTED_SCHEMA\": False,\n    \"SQLITE_DBCONFIG_DEFENSIVE\": True,\n    \"SQLITE_DBCONFIG_DQS_DML\": False,\n    \"SQLITE_DBCONFIG_ENABLE_VIEW\": False,\n    \"SQLITE_DBCONFIG_ENABLE_TRIGGER\": False,\n}\n\n\ndef configure(conn: sqlite3.Connection) -> None:\n    try:\n        for name, enabled in FLAGS.items():\n            flag = getattr(sqlite3, name)\n            conn.setconfig(flag, enabled)\n            if conn.getconfig(flag) != enabled:\n                raise Failure(\"CONFIG\")\n        if hasattr(conn, \"enable_load_extension\"):\n            conn.enable_load_extension(False)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_ATTACHED, 0)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_SQL_LENGTH, MAX_SQL_BYTES)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_COLUMN, MAX_COLUMNS)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_LENGTH, MAX_VALUE_BYTES)\n",
      "highlight": [
        [
          39,
          44
        ]
      ],
      "goal": "Disable extension loading and apply SQLite runtime limits",
      "mentor": [
        "Explicitly disable extension loading through the driver when that interface exists. Also lower SQLite runtime limits for attachment count, SQL text, column count and value sizes."
      ],
      "check": "Why enforce SQLite limits in addition to AST validation?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:36"
    },
    {
      "id": 37,
      "title": "Enable independent read-only query mode",
      "phase": "Guard the SQLite connection",
      "path": "src/sql_executor/guard.py",
      "snapshot": "import sqlite3\nfrom pathlib import Path\n\nfrom sql_validator.policy import MAX_SQL_BYTES\nfrom .budget import Budget, PROGRESS_STEPS\nfrom .contract import Failure\n\n\nMAX_COLUMNS = 64\nMAX_VALUE_BYTES = 256_000\n\n\ndef open_readonly(path: Path) -> sqlite3.Connection:\n    if not isinstance(path, Path):\n        raise Failure(\"ARGUMENT\")\n    target = path.resolve(strict=True)\n    if not target.is_file():\n        raise Failure(\"DATABASE\")\n    return sqlite3.connect(target.as_uri() + \"?mode=ro\", uri=True, timeout=0, cached_statements=0)\n\n\nFLAGS = {\n    \"SQLITE_DBCONFIG_ENABLE_LOAD_EXTENSION\": False,\n    \"SQLITE_DBCONFIG_TRUSTED_SCHEMA\": False,\n    \"SQLITE_DBCONFIG_DEFENSIVE\": True,\n    \"SQLITE_DBCONFIG_DQS_DML\": False,\n    \"SQLITE_DBCONFIG_ENABLE_VIEW\": False,\n    \"SQLITE_DBCONFIG_ENABLE_TRIGGER\": False,\n}\n\n\ndef configure(conn: sqlite3.Connection) -> None:\n    try:\n        for name, enabled in FLAGS.items():\n            flag = getattr(sqlite3, name)\n            conn.setconfig(flag, enabled)\n            if conn.getconfig(flag) != enabled:\n                raise Failure(\"CONFIG\")\n        if hasattr(conn, \"enable_load_extension\"):\n            conn.enable_load_extension(False)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_ATTACHED, 0)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_SQL_LENGTH, MAX_SQL_BYTES)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_COLUMN, MAX_COLUMNS)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_LENGTH, MAX_VALUE_BYTES)\n        conn.execute(\"PRAGMA query_only=ON\")\n        conn.execute(\"PRAGMA temp_store=MEMORY\")\n        if conn.execute(\"PRAGMA query_only\").fetchone() != (1,):\n            raise Failure(\"CONFIG\")\n    except (AttributeError, sqlite3.Error):\n        raise Failure(\"CONFIG\") from None\n",
      "highlight": [
        [
          45,
          50
        ]
      ],
      "goal": "Enable independent read-only query mode",
      "mentor": [
        "Enable SQLite query only mode in addition to the read-only file URI. Store temporary structures in memory and confirm query only mode was actually enabled before proceeding."
      ],
      "check": "Does query_only replace the read-only file mode?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:37"
    },
    {
      "id": 38,
      "title": "Verify physical tables before user SQL preparation",
      "phase": "Guard the SQLite connection",
      "path": "src/sql_executor/guard.py",
      "snapshot": "import sqlite3\nfrom pathlib import Path\n\nfrom sql_validator.policy import MAX_SQL_BYTES\nfrom .budget import Budget, PROGRESS_STEPS\nfrom .contract import Failure\n\n\nMAX_COLUMNS = 64\nMAX_VALUE_BYTES = 256_000\n\n\ndef open_readonly(path: Path) -> sqlite3.Connection:\n    if not isinstance(path, Path):\n        raise Failure(\"ARGUMENT\")\n    target = path.resolve(strict=True)\n    if not target.is_file():\n        raise Failure(\"DATABASE\")\n    return sqlite3.connect(target.as_uri() + \"?mode=ro\", uri=True, timeout=0, cached_statements=0)\n\n\nFLAGS = {\n    \"SQLITE_DBCONFIG_ENABLE_LOAD_EXTENSION\": False,\n    \"SQLITE_DBCONFIG_TRUSTED_SCHEMA\": False,\n    \"SQLITE_DBCONFIG_DEFENSIVE\": True,\n    \"SQLITE_DBCONFIG_DQS_DML\": False,\n    \"SQLITE_DBCONFIG_ENABLE_VIEW\": False,\n    \"SQLITE_DBCONFIG_ENABLE_TRIGGER\": False,\n}\n\n\ndef configure(conn: sqlite3.Connection) -> None:\n    try:\n        for name, enabled in FLAGS.items():\n            flag = getattr(sqlite3, name)\n            conn.setconfig(flag, enabled)\n            if conn.getconfig(flag) != enabled:\n                raise Failure(\"CONFIG\")\n        if hasattr(conn, \"enable_load_extension\"):\n            conn.enable_load_extension(False)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_ATTACHED, 0)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_SQL_LENGTH, MAX_SQL_BYTES)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_COLUMN, MAX_COLUMNS)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_LENGTH, MAX_VALUE_BYTES)\n        conn.execute(\"PRAGMA query_only=ON\")\n        conn.execute(\"PRAGMA temp_store=MEMORY\")\n        if conn.execute(\"PRAGMA query_only\").fetchone() != (1,):\n            raise Failure(\"CONFIG\")\n    except (AttributeError, sqlite3.Error):\n        raise Failure(\"CONFIG\") from None\n\n\ndef verify_schema(conn: sqlite3.Connection, schema: dict, budget: Budget) -> None:\n    if not schema:\n        return\n    ordinary = set()\n    for row in conn.execute(\"PRAGMA main.table_list\"):\n        budget.ensure()\n        if row[0] == \"main\" and row[2] == \"table\":\n            ordinary.add(row[1].lower())\n",
      "highlight": [
        [
          53,
          60
        ]
      ],
      "goal": "Verify physical tables before user SQL preparation",
      "mentor": [
        "Inspect only the database's metadata using fixed internal statements. Require every table referenced by the approved query to be an ordinary main table, not a view."
      ],
      "check": "Why check the runtime table type?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:38"
    },
    {
      "id": 39,
      "title": "Reject missing tables and generated approved fields",
      "phase": "Guard the SQLite connection",
      "path": "src/sql_executor/guard.py",
      "snapshot": "import sqlite3\nfrom pathlib import Path\n\nfrom sql_validator.policy import MAX_SQL_BYTES\nfrom .budget import Budget, PROGRESS_STEPS\nfrom .contract import Failure\n\n\nMAX_COLUMNS = 64\nMAX_VALUE_BYTES = 256_000\n\n\ndef open_readonly(path: Path) -> sqlite3.Connection:\n    if not isinstance(path, Path):\n        raise Failure(\"ARGUMENT\")\n    target = path.resolve(strict=True)\n    if not target.is_file():\n        raise Failure(\"DATABASE\")\n    return sqlite3.connect(target.as_uri() + \"?mode=ro\", uri=True, timeout=0, cached_statements=0)\n\n\nFLAGS = {\n    \"SQLITE_DBCONFIG_ENABLE_LOAD_EXTENSION\": False,\n    \"SQLITE_DBCONFIG_TRUSTED_SCHEMA\": False,\n    \"SQLITE_DBCONFIG_DEFENSIVE\": True,\n    \"SQLITE_DBCONFIG_DQS_DML\": False,\n    \"SQLITE_DBCONFIG_ENABLE_VIEW\": False,\n    \"SQLITE_DBCONFIG_ENABLE_TRIGGER\": False,\n}\n\n\ndef configure(conn: sqlite3.Connection) -> None:\n    try:\n        for name, enabled in FLAGS.items():\n            flag = getattr(sqlite3, name)\n            conn.setconfig(flag, enabled)\n            if conn.getconfig(flag) != enabled:\n                raise Failure(\"CONFIG\")\n        if hasattr(conn, \"enable_load_extension\"):\n            conn.enable_load_extension(False)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_ATTACHED, 0)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_SQL_LENGTH, MAX_SQL_BYTES)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_COLUMN, MAX_COLUMNS)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_LENGTH, MAX_VALUE_BYTES)\n        conn.execute(\"PRAGMA query_only=ON\")\n        conn.execute(\"PRAGMA temp_store=MEMORY\")\n        if conn.execute(\"PRAGMA query_only\").fetchone() != (1,):\n            raise Failure(\"CONFIG\")\n    except (AttributeError, sqlite3.Error):\n        raise Failure(\"CONFIG\") from None\n\n\ndef verify_schema(conn: sqlite3.Connection, schema: dict, budget: Budget) -> None:\n    if not schema:\n        return\n    ordinary = set()\n    for row in conn.execute(\"PRAGMA main.table_list\"):\n        budget.ensure()\n        if row[0] == \"main\" and row[2] == \"table\":\n            ordinary.add(row[1].lower())\n    if not schema.keys() <= ordinary:\n        raise Failure(\"SCHEMA\")\n    for table, allowed in schema.items():\n        budget.ensure()\n        rows = conn.execute(\"SELECT name, hidden FROM pragma_table_xinfo(?, 'main')\", (table,))\n        normal = {name.lower() for name, hidden in rows if hidden == 0}\n        if not allowed <= normal:\n            raise Failure(\"SCHEMA\")\n",
      "highlight": [
        [
          61,
          68
        ]
      ],
      "goal": "Reject missing tables and generated approved fields",
      "mentor": [
        "Check all approved columns on the referenced ordinary tables before enabling user query preparation. A generated or hidden column is not accepted as a normal trusted field."
      ],
      "check": "Why reject a generated column substituted for an approved name?",
      "links": [
        38
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:39"
    },
    {
      "id": 40,
      "title": "Declare the reviewed runtime function allowlist",
      "phase": "Guard the SQLite connection",
      "path": "src/sql_executor/guard.py",
      "snapshot": "import sqlite3\nfrom pathlib import Path\n\nfrom sql_validator.policy import MAX_SQL_BYTES\nfrom .budget import Budget, PROGRESS_STEPS\nfrom .contract import Failure\n\n\nMAX_COLUMNS = 64\nMAX_VALUE_BYTES = 256_000\n\n\ndef open_readonly(path: Path) -> sqlite3.Connection:\n    if not isinstance(path, Path):\n        raise Failure(\"ARGUMENT\")\n    target = path.resolve(strict=True)\n    if not target.is_file():\n        raise Failure(\"DATABASE\")\n    return sqlite3.connect(target.as_uri() + \"?mode=ro\", uri=True, timeout=0, cached_statements=0)\n\n\nFLAGS = {\n    \"SQLITE_DBCONFIG_ENABLE_LOAD_EXTENSION\": False,\n    \"SQLITE_DBCONFIG_TRUSTED_SCHEMA\": False,\n    \"SQLITE_DBCONFIG_DEFENSIVE\": True,\n    \"SQLITE_DBCONFIG_DQS_DML\": False,\n    \"SQLITE_DBCONFIG_ENABLE_VIEW\": False,\n    \"SQLITE_DBCONFIG_ENABLE_TRIGGER\": False,\n}\n\n\ndef configure(conn: sqlite3.Connection) -> None:\n    try:\n        for name, enabled in FLAGS.items():\n            flag = getattr(sqlite3, name)\n            conn.setconfig(flag, enabled)\n            if conn.getconfig(flag) != enabled:\n                raise Failure(\"CONFIG\")\n        if hasattr(conn, \"enable_load_extension\"):\n            conn.enable_load_extension(False)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_ATTACHED, 0)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_SQL_LENGTH, MAX_SQL_BYTES)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_COLUMN, MAX_COLUMNS)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_LENGTH, MAX_VALUE_BYTES)\n        conn.execute(\"PRAGMA query_only=ON\")\n        conn.execute(\"PRAGMA temp_store=MEMORY\")\n        if conn.execute(\"PRAGMA query_only\").fetchone() != (1,):\n            raise Failure(\"CONFIG\")\n    except (AttributeError, sqlite3.Error):\n        raise Failure(\"CONFIG\") from None\n\n\ndef verify_schema(conn: sqlite3.Connection, schema: dict, budget: Budget) -> None:\n    if not schema:\n        return\n    ordinary = set()\n    for row in conn.execute(\"PRAGMA main.table_list\"):\n        budget.ensure()\n        if row[0] == \"main\" and row[2] == \"table\":\n            ordinary.add(row[1].lower())\n    if not schema.keys() <= ordinary:\n        raise Failure(\"SCHEMA\")\n    for table, allowed in schema.items():\n        budget.ensure()\n        rows = conn.execute(\"SELECT name, hidden FROM pragma_table_xinfo(?, 'main')\", (table,))\n        normal = {name.lower() for name, hidden in rows if hidden == 0}\n        if not allowed <= normal:\n            raise Failure(\"SCHEMA\")\n\n\nFUNCTIONS = frozenset({\n    \"count\", \"sum\", \"avg\", \"min\", \"max\", \"round\", \"nullif\", \"coalesce\",\n    \"abs\", \"lower\", \"upper\", \"length\", \"substr\", \"substring\",\n    \"date\", \"datetime\", \"like\", \"iif\",\n})\n",
      "highlight": [
        [
          71,
          75
        ]
      ],
      "goal": "Declare the reviewed runtime function allowlist",
      "mentor": [
        "List actual SQLite function names accepted by the preceding validator's supported expression policy. Database function calls not listed here are denied even if a draft somehow passed validation."
      ],
      "check": "Can arbitrary named SQL functions be executed?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:40"
    },
    {
      "id": 41,
      "title": "Create a deny-by-default SQLite authorizer",
      "phase": "Guard the SQLite connection",
      "path": "src/sql_executor/guard.py",
      "snapshot": "import sqlite3\nfrom pathlib import Path\n\nfrom sql_validator.policy import MAX_SQL_BYTES\nfrom .budget import Budget, PROGRESS_STEPS\nfrom .contract import Failure\n\n\nMAX_COLUMNS = 64\nMAX_VALUE_BYTES = 256_000\n\n\ndef open_readonly(path: Path) -> sqlite3.Connection:\n    if not isinstance(path, Path):\n        raise Failure(\"ARGUMENT\")\n    target = path.resolve(strict=True)\n    if not target.is_file():\n        raise Failure(\"DATABASE\")\n    return sqlite3.connect(target.as_uri() + \"?mode=ro\", uri=True, timeout=0, cached_statements=0)\n\n\nFLAGS = {\n    \"SQLITE_DBCONFIG_ENABLE_LOAD_EXTENSION\": False,\n    \"SQLITE_DBCONFIG_TRUSTED_SCHEMA\": False,\n    \"SQLITE_DBCONFIG_DEFENSIVE\": True,\n    \"SQLITE_DBCONFIG_DQS_DML\": False,\n    \"SQLITE_DBCONFIG_ENABLE_VIEW\": False,\n    \"SQLITE_DBCONFIG_ENABLE_TRIGGER\": False,\n}\n\n\ndef configure(conn: sqlite3.Connection) -> None:\n    try:\n        for name, enabled in FLAGS.items():\n            flag = getattr(sqlite3, name)\n            conn.setconfig(flag, enabled)\n            if conn.getconfig(flag) != enabled:\n                raise Failure(\"CONFIG\")\n        if hasattr(conn, \"enable_load_extension\"):\n            conn.enable_load_extension(False)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_ATTACHED, 0)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_SQL_LENGTH, MAX_SQL_BYTES)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_COLUMN, MAX_COLUMNS)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_LENGTH, MAX_VALUE_BYTES)\n        conn.execute(\"PRAGMA query_only=ON\")\n        conn.execute(\"PRAGMA temp_store=MEMORY\")\n        if conn.execute(\"PRAGMA query_only\").fetchone() != (1,):\n            raise Failure(\"CONFIG\")\n    except (AttributeError, sqlite3.Error):\n        raise Failure(\"CONFIG\") from None\n\n\ndef verify_schema(conn: sqlite3.Connection, schema: dict, budget: Budget) -> None:\n    if not schema:\n        return\n    ordinary = set()\n    for row in conn.execute(\"PRAGMA main.table_list\"):\n        budget.ensure()\n        if row[0] == \"main\" and row[2] == \"table\":\n            ordinary.add(row[1].lower())\n    if not schema.keys() <= ordinary:\n        raise Failure(\"SCHEMA\")\n    for table, allowed in schema.items():\n        budget.ensure()\n        rows = conn.execute(\"SELECT name, hidden FROM pragma_table_xinfo(?, 'main')\", (table,))\n        normal = {name.lower() for name, hidden in rows if hidden == 0}\n        if not allowed <= normal:\n            raise Failure(\"SCHEMA\")\n\n\nFUNCTIONS = frozenset({\n    \"count\", \"sum\", \"avg\", \"min\", \"max\", \"round\", \"nullif\", \"coalesce\",\n    \"abs\", \"lower\", \"upper\", \"length\", \"substr\", \"substring\",\n    \"date\", \"datetime\", \"like\", \"iif\",\n})\n\n\nclass AccessPolicy:\n    def __init__(self, schema: dict[str, frozenset[str]]):\n        self.schema = schema\n        self.denied = False\n\n    def deny(self) -> int:\n        self.denied = True\n        return sqlite3.SQLITE_DENY\n",
      "highlight": [
        [
          78,
          85
        ]
      ],
      "goal": "Create a deny-by-default SQLite authorizer",
      "mentor": [
        "An authorizer is a callback invoked while SQLite prepares statements. Store the approved tables and columns, and track whether a real database operation was explicitly denied."
      ],
      "check": "Which SQLite return code refuses a whole statement?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:41"
    },
    {
      "id": 42,
      "title": "Authorize actual physical table and column reads",
      "phase": "Guard the SQLite connection",
      "path": "src/sql_executor/guard.py",
      "snapshot": "import sqlite3\nfrom pathlib import Path\n\nfrom sql_validator.policy import MAX_SQL_BYTES\nfrom .budget import Budget, PROGRESS_STEPS\nfrom .contract import Failure\n\n\nMAX_COLUMNS = 64\nMAX_VALUE_BYTES = 256_000\n\n\ndef open_readonly(path: Path) -> sqlite3.Connection:\n    if not isinstance(path, Path):\n        raise Failure(\"ARGUMENT\")\n    target = path.resolve(strict=True)\n    if not target.is_file():\n        raise Failure(\"DATABASE\")\n    return sqlite3.connect(target.as_uri() + \"?mode=ro\", uri=True, timeout=0, cached_statements=0)\n\n\nFLAGS = {\n    \"SQLITE_DBCONFIG_ENABLE_LOAD_EXTENSION\": False,\n    \"SQLITE_DBCONFIG_TRUSTED_SCHEMA\": False,\n    \"SQLITE_DBCONFIG_DEFENSIVE\": True,\n    \"SQLITE_DBCONFIG_DQS_DML\": False,\n    \"SQLITE_DBCONFIG_ENABLE_VIEW\": False,\n    \"SQLITE_DBCONFIG_ENABLE_TRIGGER\": False,\n}\n\n\ndef configure(conn: sqlite3.Connection) -> None:\n    try:\n        for name, enabled in FLAGS.items():\n            flag = getattr(sqlite3, name)\n            conn.setconfig(flag, enabled)\n            if conn.getconfig(flag) != enabled:\n                raise Failure(\"CONFIG\")\n        if hasattr(conn, \"enable_load_extension\"):\n            conn.enable_load_extension(False)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_ATTACHED, 0)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_SQL_LENGTH, MAX_SQL_BYTES)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_COLUMN, MAX_COLUMNS)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_LENGTH, MAX_VALUE_BYTES)\n        conn.execute(\"PRAGMA query_only=ON\")\n        conn.execute(\"PRAGMA temp_store=MEMORY\")\n        if conn.execute(\"PRAGMA query_only\").fetchone() != (1,):\n            raise Failure(\"CONFIG\")\n    except (AttributeError, sqlite3.Error):\n        raise Failure(\"CONFIG\") from None\n\n\ndef verify_schema(conn: sqlite3.Connection, schema: dict, budget: Budget) -> None:\n    if not schema:\n        return\n    ordinary = set()\n    for row in conn.execute(\"PRAGMA main.table_list\"):\n        budget.ensure()\n        if row[0] == \"main\" and row[2] == \"table\":\n            ordinary.add(row[1].lower())\n    if not schema.keys() <= ordinary:\n        raise Failure(\"SCHEMA\")\n    for table, allowed in schema.items():\n        budget.ensure()\n        rows = conn.execute(\"SELECT name, hidden FROM pragma_table_xinfo(?, 'main')\", (table,))\n        normal = {name.lower() for name, hidden in rows if hidden == 0}\n        if not allowed <= normal:\n            raise Failure(\"SCHEMA\")\n\n\nFUNCTIONS = frozenset({\n    \"count\", \"sum\", \"avg\", \"min\", \"max\", \"round\", \"nullif\", \"coalesce\",\n    \"abs\", \"lower\", \"upper\", \"length\", \"substr\", \"substring\",\n    \"date\", \"datetime\", \"like\", \"iif\",\n})\n\n\nclass AccessPolicy:\n    def __init__(self, schema: dict[str, frozenset[str]]):\n        self.schema = schema\n        self.denied = False\n\n    def deny(self) -> int:\n        self.denied = True\n        return sqlite3.SQLITE_DENY\n\n    def read_allowed(self, table: str | None, column: str | None, database: str | None) -> bool:\n        name = (table or \"\").lower()\n        if name not in self.schema:\n            return False\n        if column == \"\":\n            return database in (None, \"main\")\n        return database == \"main\" and column is not None and column.lower() in self.schema[name]\n",
      "highlight": [
        [
          87,
          93
        ]
      ],
      "goal": "Authorize actual physical table and column reads",
      "mentor": [
        "Check that the table is part of the approved physical selection. SQLite uses an empty column name when it reads only row presence for counts or constants."
      ],
      "check": "How does SQLite report a row-only read such as COUNT(*)?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:42"
    },
    {
      "id": 43,
      "title": "Allow only SELECT, reviewed reads and reviewed functions",
      "phase": "Guard the SQLite connection",
      "path": "src/sql_executor/guard.py",
      "snapshot": "import sqlite3\nfrom pathlib import Path\n\nfrom sql_validator.policy import MAX_SQL_BYTES\nfrom .budget import Budget, PROGRESS_STEPS\nfrom .contract import Failure\n\n\nMAX_COLUMNS = 64\nMAX_VALUE_BYTES = 256_000\n\n\ndef open_readonly(path: Path) -> sqlite3.Connection:\n    if not isinstance(path, Path):\n        raise Failure(\"ARGUMENT\")\n    target = path.resolve(strict=True)\n    if not target.is_file():\n        raise Failure(\"DATABASE\")\n    return sqlite3.connect(target.as_uri() + \"?mode=ro\", uri=True, timeout=0, cached_statements=0)\n\n\nFLAGS = {\n    \"SQLITE_DBCONFIG_ENABLE_LOAD_EXTENSION\": False,\n    \"SQLITE_DBCONFIG_TRUSTED_SCHEMA\": False,\n    \"SQLITE_DBCONFIG_DEFENSIVE\": True,\n    \"SQLITE_DBCONFIG_DQS_DML\": False,\n    \"SQLITE_DBCONFIG_ENABLE_VIEW\": False,\n    \"SQLITE_DBCONFIG_ENABLE_TRIGGER\": False,\n}\n\n\ndef configure(conn: sqlite3.Connection) -> None:\n    try:\n        for name, enabled in FLAGS.items():\n            flag = getattr(sqlite3, name)\n            conn.setconfig(flag, enabled)\n            if conn.getconfig(flag) != enabled:\n                raise Failure(\"CONFIG\")\n        if hasattr(conn, \"enable_load_extension\"):\n            conn.enable_load_extension(False)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_ATTACHED, 0)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_SQL_LENGTH, MAX_SQL_BYTES)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_COLUMN, MAX_COLUMNS)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_LENGTH, MAX_VALUE_BYTES)\n        conn.execute(\"PRAGMA query_only=ON\")\n        conn.execute(\"PRAGMA temp_store=MEMORY\")\n        if conn.execute(\"PRAGMA query_only\").fetchone() != (1,):\n            raise Failure(\"CONFIG\")\n    except (AttributeError, sqlite3.Error):\n        raise Failure(\"CONFIG\") from None\n\n\ndef verify_schema(conn: sqlite3.Connection, schema: dict, budget: Budget) -> None:\n    if not schema:\n        return\n    ordinary = set()\n    for row in conn.execute(\"PRAGMA main.table_list\"):\n        budget.ensure()\n        if row[0] == \"main\" and row[2] == \"table\":\n            ordinary.add(row[1].lower())\n    if not schema.keys() <= ordinary:\n        raise Failure(\"SCHEMA\")\n    for table, allowed in schema.items():\n        budget.ensure()\n        rows = conn.execute(\"SELECT name, hidden FROM pragma_table_xinfo(?, 'main')\", (table,))\n        normal = {name.lower() for name, hidden in rows if hidden == 0}\n        if not allowed <= normal:\n            raise Failure(\"SCHEMA\")\n\n\nFUNCTIONS = frozenset({\n    \"count\", \"sum\", \"avg\", \"min\", \"max\", \"round\", \"nullif\", \"coalesce\",\n    \"abs\", \"lower\", \"upper\", \"length\", \"substr\", \"substring\",\n    \"date\", \"datetime\", \"like\", \"iif\",\n})\n\n\nclass AccessPolicy:\n    def __init__(self, schema: dict[str, frozenset[str]]):\n        self.schema = schema\n        self.denied = False\n\n    def deny(self) -> int:\n        self.denied = True\n        return sqlite3.SQLITE_DENY\n\n    def read_allowed(self, table: str | None, column: str | None, database: str | None) -> bool:\n        name = (table or \"\").lower()\n        if name not in self.schema:\n            return False\n        if column == \"\":\n            return database in (None, \"main\")\n        return database == \"main\" and column is not None and column.lower() in self.schema[name]\n\n    def __call__(self, action, first, second, database, source) -> int:\n        if action == sqlite3.SQLITE_SELECT:\n            return sqlite3.SQLITE_OK\n        if action == sqlite3.SQLITE_READ and self.read_allowed(first, second, database):\n            return sqlite3.SQLITE_OK\n        if action == sqlite3.SQLITE_FUNCTION and (second or \"\").lower() in FUNCTIONS:\n            return sqlite3.SQLITE_OK\n        return self.deny()\n",
      "highlight": [
        [
          95,
          102
        ]
      ],
      "goal": "Allow only SELECT, reviewed reads and reviewed functions",
      "mentor": [
        "Dispatch real SQLite action codes rather than inspecting SQL text again. All other operations, including writes, pragmas, attaching databases and unapproved functions fall through to denial."
      ],
      "check": "Are SQLite write or PRAGMA actions ever permitted here?",
      "links": [
        42,
        40
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:43"
    },
    {
      "id": 44,
      "title": "Install guards before preparing approved SQL",
      "phase": "Guard the SQLite connection",
      "path": "src/sql_executor/guard.py",
      "snapshot": "import sqlite3\nfrom pathlib import Path\n\nfrom sql_validator.policy import MAX_SQL_BYTES\nfrom .budget import Budget, PROGRESS_STEPS\nfrom .contract import Failure\n\n\nMAX_COLUMNS = 64\nMAX_VALUE_BYTES = 256_000\n\n\ndef open_readonly(path: Path) -> sqlite3.Connection:\n    if not isinstance(path, Path):\n        raise Failure(\"ARGUMENT\")\n    target = path.resolve(strict=True)\n    if not target.is_file():\n        raise Failure(\"DATABASE\")\n    return sqlite3.connect(target.as_uri() + \"?mode=ro\", uri=True, timeout=0, cached_statements=0)\n\n\nFLAGS = {\n    \"SQLITE_DBCONFIG_ENABLE_LOAD_EXTENSION\": False,\n    \"SQLITE_DBCONFIG_TRUSTED_SCHEMA\": False,\n    \"SQLITE_DBCONFIG_DEFENSIVE\": True,\n    \"SQLITE_DBCONFIG_DQS_DML\": False,\n    \"SQLITE_DBCONFIG_ENABLE_VIEW\": False,\n    \"SQLITE_DBCONFIG_ENABLE_TRIGGER\": False,\n}\n\n\ndef configure(conn: sqlite3.Connection) -> None:\n    try:\n        for name, enabled in FLAGS.items():\n            flag = getattr(sqlite3, name)\n            conn.setconfig(flag, enabled)\n            if conn.getconfig(flag) != enabled:\n                raise Failure(\"CONFIG\")\n        if hasattr(conn, \"enable_load_extension\"):\n            conn.enable_load_extension(False)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_ATTACHED, 0)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_SQL_LENGTH, MAX_SQL_BYTES)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_COLUMN, MAX_COLUMNS)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_LENGTH, MAX_VALUE_BYTES)\n        conn.execute(\"PRAGMA query_only=ON\")\n        conn.execute(\"PRAGMA temp_store=MEMORY\")\n        if conn.execute(\"PRAGMA query_only\").fetchone() != (1,):\n            raise Failure(\"CONFIG\")\n    except (AttributeError, sqlite3.Error):\n        raise Failure(\"CONFIG\") from None\n\n\ndef verify_schema(conn: sqlite3.Connection, schema: dict, budget: Budget) -> None:\n    if not schema:\n        return\n    ordinary = set()\n    for row in conn.execute(\"PRAGMA main.table_list\"):\n        budget.ensure()\n        if row[0] == \"main\" and row[2] == \"table\":\n            ordinary.add(row[1].lower())\n    if not schema.keys() <= ordinary:\n        raise Failure(\"SCHEMA\")\n    for table, allowed in schema.items():\n        budget.ensure()\n        rows = conn.execute(\"SELECT name, hidden FROM pragma_table_xinfo(?, 'main')\", (table,))\n        normal = {name.lower() for name, hidden in rows if hidden == 0}\n        if not allowed <= normal:\n            raise Failure(\"SCHEMA\")\n\n\nFUNCTIONS = frozenset({\n    \"count\", \"sum\", \"avg\", \"min\", \"max\", \"round\", \"nullif\", \"coalesce\",\n    \"abs\", \"lower\", \"upper\", \"length\", \"substr\", \"substring\",\n    \"date\", \"datetime\", \"like\", \"iif\",\n})\n\n\nclass AccessPolicy:\n    def __init__(self, schema: dict[str, frozenset[str]]):\n        self.schema = schema\n        self.denied = False\n\n    def deny(self) -> int:\n        self.denied = True\n        return sqlite3.SQLITE_DENY\n\n    def read_allowed(self, table: str | None, column: str | None, database: str | None) -> bool:\n        name = (table or \"\").lower()\n        if name not in self.schema:\n            return False\n        if column == \"\":\n            return database in (None, \"main\")\n        return database == \"main\" and column is not None and column.lower() in self.schema[name]\n\n    def __call__(self, action, first, second, database, source) -> int:\n        if action == sqlite3.SQLITE_SELECT:\n            return sqlite3.SQLITE_OK\n        if action == sqlite3.SQLITE_READ and self.read_allowed(first, second, database):\n            return sqlite3.SQLITE_OK\n        if action == sqlite3.SQLITE_FUNCTION and (second or \"\").lower() in FUNCTIONS:\n            return sqlite3.SQLITE_OK\n        return self.deny()\n\n\ndef install_guards(conn: sqlite3.Connection, access: AccessPolicy, budget: Budget) -> None:\n    configure(conn)\n    conn.set_progress_handler(budget.progress, PROGRESS_STEPS)\n    budget.ensure()\n    conn.execute(\"BEGIN\")\n    verify_schema(conn, access.schema, budget)\n    budget.ensure()\n    conn.set_authorizer(access)\n",
      "highlight": [
        [
          105,
          112
        ]
      ],
      "goal": "Install guards before preparing approved SQL",
      "mentor": [
        "Configure the connection, start the progress handler and open a read transaction. Check physical schema on that snapshot, then install the database authorizer before user SQL preparation."
      ],
      "check": "Why install the authorizer after fixed setup statements?",
      "links": [
        35,
        39,
        43,
        29
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:44"
    },
    {
      "id": 45,
      "title": "Create bounded row collection",
      "phase": "Fetch bounded results",
      "path": "src/sql_executor/rows.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create bounded row collection",
      "mentor": [
        "Collect only completed structured results from the guarded cursor. Apply an independent row and byte bound while fetching and preserve column metadata even for empty successful results."
      ],
      "check": "Why independently cap fetching after SQL LIMIT validation?",
      "links": [],
      "command": "touch src/sql_executor/rows.py",
      "output": "Expected: empty src/sql_executor/rows.py created.",
      "focus": null,
      "eventId": "file:src/sql_executor/rows.py"
    },
    {
      "id": 46,
      "title": "Import the safe result and resource bounds",
      "phase": "Fetch bounded results",
      "path": "src/sql_executor/rows.py",
      "snapshot": "import json\nimport sqlite3\n\nfrom sql_validator.policy import MAX_LIMIT\nfrom .budget import Budget\nfrom .contract import Failure, SqlValue\nfrom .guard import MAX_COLUMNS\n\n\nMAX_RESULT_BYTES = 512_000\n",
      "highlight": [
        [
          1,
          10
        ]
      ],
      "goal": "Import the safe result and resource bounds",
      "mentor": [
        "Use JSON encoding to measure the actual representable result data size. The row collector shares the existing query deadline and independent SQLite column count bound."
      ],
      "check": "What is the maximum supported result-data byte budget?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:46"
    },
    {
      "id": 47,
      "title": "Measure only JSON-compatible result data",
      "phase": "Fetch bounded results",
      "path": "src/sql_executor/rows.py",
      "snapshot": "import json\nimport sqlite3\n\nfrom sql_validator.policy import MAX_LIMIT\nfrom .budget import Budget\nfrom .contract import Failure, SqlValue\nfrom .guard import MAX_COLUMNS\n\n\nMAX_RESULT_BYTES = 512_000\n\n\ndef encoded_size(values: tuple[SqlValue, ...]) -> int:\n    if any(type(value) not in (str, int, float, type(None)) for value in values):\n        raise Failure(\"RESULT_SIZE\")\n    try:\n        return len(json.dumps(values, ensure_ascii=True, allow_nan=False, separators=(\",\", \":\")))\n    except (TypeError, ValueError):\n        raise Failure(\"RESULT_SIZE\") from None\n",
      "highlight": [
        [
          13,
          19
        ]
      ],
      "goal": "Measure only JSON-compatible result data",
      "mentor": [
        "Check that result values are supported primitive types and measure their JSON encoded length. Nonfinite floats and binary values are rejected rather than returned as invalid JSON."
      ],
      "check": "Why reject nonfinite floating point results?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:47"
    },
    {
      "id": 48,
      "title": "Read column metadata and initialize bounded collection",
      "phase": "Fetch bounded results",
      "path": "src/sql_executor/rows.py",
      "snapshot": "import json\nimport sqlite3\n\nfrom sql_validator.policy import MAX_LIMIT\nfrom .budget import Budget\nfrom .contract import Failure, SqlValue\nfrom .guard import MAX_COLUMNS\n\n\nMAX_RESULT_BYTES = 512_000\n\n\ndef encoded_size(values: tuple[SqlValue, ...]) -> int:\n    if any(type(value) not in (str, int, float, type(None)) for value in values):\n        raise Failure(\"RESULT_SIZE\")\n    try:\n        return len(json.dumps(values, ensure_ascii=True, allow_nan=False, separators=(\",\", \":\")))\n    except (TypeError, ValueError):\n        raise Failure(\"RESULT_SIZE\") from None\n\n\ndef collect(cursor: sqlite3.Cursor, limit: int, budget: Budget) -> tuple[tuple[str, ...], tuple]:\n    if cursor.description is None:\n        raise Failure(\"DATABASE\")\n    columns = tuple(item[0] for item in cursor.description)\n    if not 0 < len(columns) <= MAX_COLUMNS:\n        raise Failure(\"RESULT_SIZE\")\n    size = encoded_size(columns) + 2\n    rows: list[tuple[SqlValue, ...]] = []\n",
      "highlight": [
        [
          22,
          29
        ]
      ],
      "goal": "Read column metadata and initialize bounded collection",
      "mentor": [
        "Even an empty successful SELECT has column labels. Capture those labels from the actual cursor and reject missing or excessive column metadata before collecting row values."
      ],
      "check": "Where do the output column labels come from?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:48"
    },
    {
      "id": 49,
      "title": "Fetch one row at a time under the same deadline",
      "phase": "Fetch bounded results",
      "path": "src/sql_executor/rows.py",
      "snapshot": "import json\nimport sqlite3\n\nfrom sql_validator.policy import MAX_LIMIT\nfrom .budget import Budget\nfrom .contract import Failure, SqlValue\nfrom .guard import MAX_COLUMNS\n\n\nMAX_RESULT_BYTES = 512_000\n\n\ndef encoded_size(values: tuple[SqlValue, ...]) -> int:\n    if any(type(value) not in (str, int, float, type(None)) for value in values):\n        raise Failure(\"RESULT_SIZE\")\n    try:\n        return len(json.dumps(values, ensure_ascii=True, allow_nan=False, separators=(\",\", \":\")))\n    except (TypeError, ValueError):\n        raise Failure(\"RESULT_SIZE\") from None\n\n\ndef collect(cursor: sqlite3.Cursor, limit: int, budget: Budget) -> tuple[tuple[str, ...], tuple]:\n    if cursor.description is None:\n        raise Failure(\"DATABASE\")\n    columns = tuple(item[0] for item in cursor.description)\n    if not 0 < len(columns) <= MAX_COLUMNS:\n        raise Failure(\"RESULT_SIZE\")\n    size = encoded_size(columns) + 2\n    rows: list[tuple[SqlValue, ...]] = []\n    while True:\n        budget.ensure()\n        row = cursor.fetchone()\n        budget.ensure()\n        if row is None:\n            return columns, tuple(rows)\n        if len(rows) >= min(limit, MAX_LIMIT):\n            raise Failure(\"RESULT_LIMIT\")\n",
      "highlight": [
        [
          30,
          37
        ]
      ],
      "goal": "Fetch one row at a time under the same deadline",
      "mentor": [
        "Before and after each fetch, check the shared monotonic budget. When there is no next row, finish without inventing data; even zero rows retain columns."
      ],
      "check": "Why check again after fetching a row?",
      "links": [
        48
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:49"
    },
    {
      "id": 50,
      "title": "Apply the result-data byte limit before storing rows",
      "phase": "Fetch bounded results",
      "path": "src/sql_executor/rows.py",
      "snapshot": "import json\nimport sqlite3\n\nfrom sql_validator.policy import MAX_LIMIT\nfrom .budget import Budget\nfrom .contract import Failure, SqlValue\nfrom .guard import MAX_COLUMNS\n\n\nMAX_RESULT_BYTES = 512_000\n\n\ndef encoded_size(values: tuple[SqlValue, ...]) -> int:\n    if any(type(value) not in (str, int, float, type(None)) for value in values):\n        raise Failure(\"RESULT_SIZE\")\n    try:\n        return len(json.dumps(values, ensure_ascii=True, allow_nan=False, separators=(\",\", \":\")))\n    except (TypeError, ValueError):\n        raise Failure(\"RESULT_SIZE\") from None\n\n\ndef collect(cursor: sqlite3.Cursor, limit: int, budget: Budget) -> tuple[tuple[str, ...], tuple]:\n    if cursor.description is None:\n        raise Failure(\"DATABASE\")\n    columns = tuple(item[0] for item in cursor.description)\n    if not 0 < len(columns) <= MAX_COLUMNS:\n        raise Failure(\"RESULT_SIZE\")\n    size = encoded_size(columns) + 2\n    rows: list[tuple[SqlValue, ...]] = []\n    while True:\n        budget.ensure()\n        row = cursor.fetchone()\n        budget.ensure()\n        if row is None:\n            return columns, tuple(rows)\n        if len(rows) >= min(limit, MAX_LIMIT):\n            raise Failure(\"RESULT_LIMIT\")\n        size += encoded_size(row) + (1 if rows else 0)\n        if size > MAX_RESULT_BYTES:\n            raise Failure(\"RESULT_SIZE\")\n        rows.append(row)\n",
      "highlight": [
        [
          38,
          41
        ]
      ],
      "goal": "Apply the result-data byte limit before storing rows",
      "mentor": [
        "Measure the actual newly fetched values before adding them to private row storage. Reject excessive output as a controlled failure rather than returning a truncated partial result."
      ],
      "check": "Does a result-size failure return the previously collected rows?",
      "links": [
        47
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:50"
    },
    {
      "id": 51,
      "title": "Connect validation to guarded execution",
      "phase": "Connect validator and CLI",
      "path": "src/sql_executor/executor.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Connect validation to guarded execution",
      "mentor": [
        "Integrate the existing deterministic validator with the new runtime guards. Only exact successfully approved SQL may be prepared, and every approval record is independently revalidated first."
      ],
      "check": "Is a frozen Validation record a permission token by itself?",
      "links": [],
      "command": "touch src/sql_executor/executor.py",
      "output": "Expected: empty src/sql_executor/executor.py created.",
      "focus": null,
      "eventId": "file:src/sql_executor/executor.py"
    },
    {
      "id": 52,
      "title": "Import the previous approval record and validator",
      "phase": "Connect validator and CLI",
      "path": "src/sql_executor/executor.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom pathlib import Path\nfrom threading import Event\nfrom time import monotonic\n\nfrom sql_validator.contract import Validation\nfrom sql_validator.validator import validate_sql\n",
      "highlight": [
        [
          1,
          8
        ]
      ],
      "goal": "Import the previous approval record and validator",
      "mentor": [
        "Use the real typed validation contract and function from D04-M07. The executor will compare the original approval with a newly checked decision using trusted selected tables."
      ],
      "check": "Which prior function rechecks the canonical SQL?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:52"
    },
    {
      "id": 53,
      "title": "Import the shared execution boundaries",
      "phase": "Connect validator and CLI",
      "path": "src/sql_executor/executor.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom pathlib import Path\nfrom threading import Event\nfrom time import monotonic\n\nfrom sql_validator.contract import Validation\nfrom sql_validator.validator import validate_sql\nfrom sql_validator.policy import MAX_LIMIT, allowed_schema\nfrom .budget import Budget, MAX_SECONDS\nfrom .contract import Execution, Failure, elapsed, failure\nfrom .guard import AccessPolicy, open_readonly, install_guards\nfrom .rows import collect\n",
      "highlight": [
        [
          9,
          13
        ]
      ],
      "goal": "Import the shared execution boundaries",
      "mentor": [
        "Compose the execution contract, deadline controller, guarded connection and row collector. Reuse the validator's authorized schema policy to limit runtime permissions to actual physical sources."
      ],
      "check": "Do all globally approved tables become readable for this execution?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:53"
    },
    {
      "id": 54,
      "title": "Require a genuine successful validation record",
      "phase": "Connect validator and CLI",
      "path": "src/sql_executor/executor.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom pathlib import Path\nfrom threading import Event\nfrom time import monotonic\n\nfrom sql_validator.contract import Validation\nfrom sql_validator.validator import validate_sql\nfrom sql_validator.policy import MAX_LIMIT, allowed_schema\nfrom .budget import Budget, MAX_SECONDS\nfrom .contract import Execution, Failure, elapsed, failure\nfrom .guard import AccessPolicy, open_readonly, install_guards\nfrom .rows import collect\n\n\ndef recheck(decision: Validation, selected_tables: tuple[str, ...] | None) -> Validation:\n    if type(decision) is not Validation or decision.allowed is not True or decision.code != \"OK\":\n        raise Failure(\"VALIDATION_REQUIRED\")\n    if type(decision.sql) is not str or type(decision.limit) is not int or not 0 <= decision.limit <= MAX_LIMIT:\n        raise Failure(\"VALIDATION_REQUIRED\")\n    fresh = validate_sql(decision.sql, selected_tables)\n",
      "highlight": [
        [
          16,
          21
        ]
      ],
      "goal": "Require a genuine successful validation record",
      "mentor": [
        "Before SQLite is opened, reject missing, denied or malformed approvals. Check the result type, exact successful status and valid literal bound rather than trusting a Boolean alone."
      ],
      "check": "What if a rejected Validation record is supplied?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:54"
    },
    {
      "id": 55,
      "title": "Compare the exact fresh approval before execution",
      "phase": "Connect validator and CLI",
      "path": "src/sql_executor/executor.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom pathlib import Path\nfrom threading import Event\nfrom time import monotonic\n\nfrom sql_validator.contract import Validation\nfrom sql_validator.validator import validate_sql\nfrom sql_validator.policy import MAX_LIMIT, allowed_schema\nfrom .budget import Budget, MAX_SECONDS\nfrom .contract import Execution, Failure, elapsed, failure\nfrom .guard import AccessPolicy, open_readonly, install_guards\nfrom .rows import collect\n\n\ndef recheck(decision: Validation, selected_tables: tuple[str, ...] | None) -> Validation:\n    if type(decision) is not Validation or decision.allowed is not True or decision.code != \"OK\":\n        raise Failure(\"VALIDATION_REQUIRED\")\n    if type(decision.sql) is not str or type(decision.limit) is not int or not 0 <= decision.limit <= MAX_LIMIT:\n        raise Failure(\"VALIDATION_REQUIRED\")\n    fresh = validate_sql(decision.sql, selected_tables)\n    if not fresh.allowed or fresh != decision:\n        raise Failure(\"VALIDATION_CHANGED\")\n    return fresh\n",
      "highlight": [
        [
          22,
          24
        ]
      ],
      "goal": "Compare the exact fresh approval before execution",
      "mentor": [
        "Compare the entire newly validated record to the submitted approval. Any changed statement, physical table list or row bound is rejected, including an approval valid under another policy."
      ],
      "check": "Why require the fresh record to equal the approval?",
      "links": [
        54
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:55"
    },
    {
      "id": 56,
      "title": "Classify SQLite failures without echoing raw errors",
      "phase": "Connect validator and CLI",
      "path": "src/sql_executor/executor.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom pathlib import Path\nfrom threading import Event\nfrom time import monotonic\n\nfrom sql_validator.contract import Validation\nfrom sql_validator.validator import validate_sql\nfrom sql_validator.policy import MAX_LIMIT, allowed_schema\nfrom .budget import Budget, MAX_SECONDS\nfrom .contract import Execution, Failure, elapsed, failure\nfrom .guard import AccessPolicy, open_readonly, install_guards\nfrom .rows import collect\n\n\ndef recheck(decision: Validation, selected_tables: tuple[str, ...] | None) -> Validation:\n    if type(decision) is not Validation or decision.allowed is not True or decision.code != \"OK\":\n        raise Failure(\"VALIDATION_REQUIRED\")\n    if type(decision.sql) is not str or type(decision.limit) is not int or not 0 <= decision.limit <= MAX_LIMIT:\n        raise Failure(\"VALIDATION_REQUIRED\")\n    fresh = validate_sql(decision.sql, selected_tables)\n    if not fresh.allowed or fresh != decision:\n        raise Failure(\"VALIDATION_CHANGED\")\n    return fresh\n\n\ndef classify(exc: sqlite3.Error, access: AccessPolicy | None, budget: Budget | None) -> str:\n    if access is not None and access.denied:\n        return \"ACCESS\"\n    reason = budget.poll() if budget is not None else None\n    if reason is not None:\n        return reason\n    code = (getattr(exc, \"sqlite_errorcode\", 0) or 0) & 255\n",
      "highlight": [
        [
          27,
          33
        ]
      ],
      "goal": "Classify SQLite failures without echoing raw errors",
      "mentor": [
        "Use the authorizer denial marker and the shared latched stop reason first. SQLite error codes also identify lock conflicts and oversized values without exposing raw exception text."
      ],
      "check": "How does the executor identify a database authorizer denial?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:56"
    },
    {
      "id": 57,
      "title": "Map busy and oversized database results",
      "phase": "Connect validator and CLI",
      "path": "src/sql_executor/executor.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom pathlib import Path\nfrom threading import Event\nfrom time import monotonic\n\nfrom sql_validator.contract import Validation\nfrom sql_validator.validator import validate_sql\nfrom sql_validator.policy import MAX_LIMIT, allowed_schema\nfrom .budget import Budget, MAX_SECONDS\nfrom .contract import Execution, Failure, elapsed, failure\nfrom .guard import AccessPolicy, open_readonly, install_guards\nfrom .rows import collect\n\n\ndef recheck(decision: Validation, selected_tables: tuple[str, ...] | None) -> Validation:\n    if type(decision) is not Validation or decision.allowed is not True or decision.code != \"OK\":\n        raise Failure(\"VALIDATION_REQUIRED\")\n    if type(decision.sql) is not str or type(decision.limit) is not int or not 0 <= decision.limit <= MAX_LIMIT:\n        raise Failure(\"VALIDATION_REQUIRED\")\n    fresh = validate_sql(decision.sql, selected_tables)\n    if not fresh.allowed or fresh != decision:\n        raise Failure(\"VALIDATION_CHANGED\")\n    return fresh\n\n\ndef classify(exc: sqlite3.Error, access: AccessPolicy | None, budget: Budget | None) -> str:\n    if access is not None and access.denied:\n        return \"ACCESS\"\n    reason = budget.poll() if budget is not None else None\n    if reason is not None:\n        return reason\n    code = (getattr(exc, \"sqlite_errorcode\", 0) or 0) & 255\n    if code in (sqlite3.SQLITE_BUSY, sqlite3.SQLITE_LOCKED):\n        return \"DATABASE_BUSY\"\n    if code == sqlite3.SQLITE_TOOBIG:\n        return \"RESULT_SIZE\"\n    return \"DATABASE\"\n",
      "highlight": [
        [
          34,
          38
        ]
      ],
      "goal": "Map busy and oversized database results",
      "mentor": [
        "Recognize database locks separately because the connection does not wait for other operations. Oversized values are mapped to a resource failure, while all other errors stay generic."
      ],
      "check": "What is returned for a locked database?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:57"
    },
    {
      "id": 58,
      "title": "Start a single bounded validated execution attempt",
      "phase": "Connect validator and CLI",
      "path": "src/sql_executor/executor.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom pathlib import Path\nfrom threading import Event\nfrom time import monotonic\n\nfrom sql_validator.contract import Validation\nfrom sql_validator.validator import validate_sql\nfrom sql_validator.policy import MAX_LIMIT, allowed_schema\nfrom .budget import Budget, MAX_SECONDS\nfrom .contract import Execution, Failure, elapsed, failure\nfrom .guard import AccessPolicy, open_readonly, install_guards\nfrom .rows import collect\n\n\ndef recheck(decision: Validation, selected_tables: tuple[str, ...] | None) -> Validation:\n    if type(decision) is not Validation or decision.allowed is not True or decision.code != \"OK\":\n        raise Failure(\"VALIDATION_REQUIRED\")\n    if type(decision.sql) is not str or type(decision.limit) is not int or not 0 <= decision.limit <= MAX_LIMIT:\n        raise Failure(\"VALIDATION_REQUIRED\")\n    fresh = validate_sql(decision.sql, selected_tables)\n    if not fresh.allowed or fresh != decision:\n        raise Failure(\"VALIDATION_CHANGED\")\n    return fresh\n\n\ndef classify(exc: sqlite3.Error, access: AccessPolicy | None, budget: Budget | None) -> str:\n    if access is not None and access.denied:\n        return \"ACCESS\"\n    reason = budget.poll() if budget is not None else None\n    if reason is not None:\n        return reason\n    code = (getattr(exc, \"sqlite_errorcode\", 0) or 0) & 255\n    if code in (sqlite3.SQLITE_BUSY, sqlite3.SQLITE_LOCKED):\n        return \"DATABASE_BUSY\"\n    if code == sqlite3.SQLITE_TOOBIG:\n        return \"RESULT_SIZE\"\n    return \"DATABASE\"\n\n\ndef execute_validated(path: Path, decision: Validation, selected_tables: tuple[str, ...] | None = None,\n                      *, timeout_seconds: float = MAX_SECONDS, cancel: Event | None = None) -> Execution:\n    started = monotonic()\n    access = None\n    budget = None\n    try:\n",
      "highlight": [
        [
          41,
          46
        ]
      ],
      "goal": "Start a single bounded validated execution attempt",
      "mentor": [
        "Create the public entry point for an approved SQL record and trusted selection. Start a monotonic timer and initialize references needed to classify failures even during setup."
      ],
      "check": "What is the maximum default query duration?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:58"
    },
    {
      "id": 59,
      "title": "Check the budget and revalidate before connecting",
      "phase": "Connect validator and CLI",
      "path": "src/sql_executor/executor.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom pathlib import Path\nfrom threading import Event\nfrom time import monotonic\n\nfrom sql_validator.contract import Validation\nfrom sql_validator.validator import validate_sql\nfrom sql_validator.policy import MAX_LIMIT, allowed_schema\nfrom .budget import Budget, MAX_SECONDS\nfrom .contract import Execution, Failure, elapsed, failure\nfrom .guard import AccessPolicy, open_readonly, install_guards\nfrom .rows import collect\n\n\ndef recheck(decision: Validation, selected_tables: tuple[str, ...] | None) -> Validation:\n    if type(decision) is not Validation or decision.allowed is not True or decision.code != \"OK\":\n        raise Failure(\"VALIDATION_REQUIRED\")\n    if type(decision.sql) is not str or type(decision.limit) is not int or not 0 <= decision.limit <= MAX_LIMIT:\n        raise Failure(\"VALIDATION_REQUIRED\")\n    fresh = validate_sql(decision.sql, selected_tables)\n    if not fresh.allowed or fresh != decision:\n        raise Failure(\"VALIDATION_CHANGED\")\n    return fresh\n\n\ndef classify(exc: sqlite3.Error, access: AccessPolicy | None, budget: Budget | None) -> str:\n    if access is not None and access.denied:\n        return \"ACCESS\"\n    reason = budget.poll() if budget is not None else None\n    if reason is not None:\n        return reason\n    code = (getattr(exc, \"sqlite_errorcode\", 0) or 0) & 255\n    if code in (sqlite3.SQLITE_BUSY, sqlite3.SQLITE_LOCKED):\n        return \"DATABASE_BUSY\"\n    if code == sqlite3.SQLITE_TOOBIG:\n        return \"RESULT_SIZE\"\n    return \"DATABASE\"\n\n\ndef execute_validated(path: Path, decision: Validation, selected_tables: tuple[str, ...] | None = None,\n                      *, timeout_seconds: float = MAX_SECONDS, cancel: Event | None = None) -> Execution:\n    started = monotonic()\n    access = None\n    budget = None\n    try:\n        budget = Budget(started, timeout_seconds, cancel)\n        budget.ensure()\n        fresh = recheck(decision, selected_tables)\n        budget.ensure()\n        access = AccessPolicy(allowed_schema(fresh.tables))\n",
      "highlight": [
        [
          47,
          51
        ]
      ],
      "goal": "Check the budget and revalidate before connecting",
      "mentor": [
        "Create the single absolute query budget and check it immediately. Revalidate the exact canonical approval using the trusted selection, then narrow the database authorizer's permissions."
      ],
      "check": "Can a cancelled attempt open the database before checking its event?",
      "links": [
        55,
        26
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:59"
    },
    {
      "id": 60,
      "title": "Prepare and execute only exact revalidated SQL",
      "phase": "Connect validator and CLI",
      "path": "src/sql_executor/executor.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom pathlib import Path\nfrom threading import Event\nfrom time import monotonic\n\nfrom sql_validator.contract import Validation\nfrom sql_validator.validator import validate_sql\nfrom sql_validator.policy import MAX_LIMIT, allowed_schema\nfrom .budget import Budget, MAX_SECONDS\nfrom .contract import Execution, Failure, elapsed, failure\nfrom .guard import AccessPolicy, open_readonly, install_guards\nfrom .rows import collect\n\n\ndef recheck(decision: Validation, selected_tables: tuple[str, ...] | None) -> Validation:\n    if type(decision) is not Validation or decision.allowed is not True or decision.code != \"OK\":\n        raise Failure(\"VALIDATION_REQUIRED\")\n    if type(decision.sql) is not str or type(decision.limit) is not int or not 0 <= decision.limit <= MAX_LIMIT:\n        raise Failure(\"VALIDATION_REQUIRED\")\n    fresh = validate_sql(decision.sql, selected_tables)\n    if not fresh.allowed or fresh != decision:\n        raise Failure(\"VALIDATION_CHANGED\")\n    return fresh\n\n\ndef classify(exc: sqlite3.Error, access: AccessPolicy | None, budget: Budget | None) -> str:\n    if access is not None and access.denied:\n        return \"ACCESS\"\n    reason = budget.poll() if budget is not None else None\n    if reason is not None:\n        return reason\n    code = (getattr(exc, \"sqlite_errorcode\", 0) or 0) & 255\n    if code in (sqlite3.SQLITE_BUSY, sqlite3.SQLITE_LOCKED):\n        return \"DATABASE_BUSY\"\n    if code == sqlite3.SQLITE_TOOBIG:\n        return \"RESULT_SIZE\"\n    return \"DATABASE\"\n\n\ndef execute_validated(path: Path, decision: Validation, selected_tables: tuple[str, ...] | None = None,\n                      *, timeout_seconds: float = MAX_SECONDS, cancel: Event | None = None) -> Execution:\n    started = monotonic()\n    access = None\n    budget = None\n    try:\n        budget = Budget(started, timeout_seconds, cancel)\n        budget.ensure()\n        fresh = recheck(decision, selected_tables)\n        budget.ensure()\n        access = AccessPolicy(allowed_schema(fresh.tables))\n        with closing(open_readonly(path)) as conn:\n            install_guards(conn, access, budget)\n            budget.ensure()\n            cursor = conn.execute(fresh.sql)\n            columns, rows = collect(cursor, fresh.limit, budget)\n        budget.ensure()\n",
      "highlight": [
        [
          52,
          57
        ]
      ],
      "goal": "Prepare and execute only exact revalidated SQL",
      "mentor": [
        "Open a fresh read-only connection and install the reviewed guards before preparing SQL. The actual cursor executes precisely the canonical string returned by fresh validation."
      ],
      "check": "Which SQL string is submitted to SQLite?",
      "links": [
        33,
        44,
        50
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:60"
    },
    {
      "id": 61,
      "title": "Return completed results or sanitized failure",
      "phase": "Connect validator and CLI",
      "path": "src/sql_executor/executor.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom pathlib import Path\nfrom threading import Event\nfrom time import monotonic\n\nfrom sql_validator.contract import Validation\nfrom sql_validator.validator import validate_sql\nfrom sql_validator.policy import MAX_LIMIT, allowed_schema\nfrom .budget import Budget, MAX_SECONDS\nfrom .contract import Execution, Failure, elapsed, failure\nfrom .guard import AccessPolicy, open_readonly, install_guards\nfrom .rows import collect\n\n\ndef recheck(decision: Validation, selected_tables: tuple[str, ...] | None) -> Validation:\n    if type(decision) is not Validation or decision.allowed is not True or decision.code != \"OK\":\n        raise Failure(\"VALIDATION_REQUIRED\")\n    if type(decision.sql) is not str or type(decision.limit) is not int or not 0 <= decision.limit <= MAX_LIMIT:\n        raise Failure(\"VALIDATION_REQUIRED\")\n    fresh = validate_sql(decision.sql, selected_tables)\n    if not fresh.allowed or fresh != decision:\n        raise Failure(\"VALIDATION_CHANGED\")\n    return fresh\n\n\ndef classify(exc: sqlite3.Error, access: AccessPolicy | None, budget: Budget | None) -> str:\n    if access is not None and access.denied:\n        return \"ACCESS\"\n    reason = budget.poll() if budget is not None else None\n    if reason is not None:\n        return reason\n    code = (getattr(exc, \"sqlite_errorcode\", 0) or 0) & 255\n    if code in (sqlite3.SQLITE_BUSY, sqlite3.SQLITE_LOCKED):\n        return \"DATABASE_BUSY\"\n    if code == sqlite3.SQLITE_TOOBIG:\n        return \"RESULT_SIZE\"\n    return \"DATABASE\"\n\n\ndef execute_validated(path: Path, decision: Validation, selected_tables: tuple[str, ...] | None = None,\n                      *, timeout_seconds: float = MAX_SECONDS, cancel: Event | None = None) -> Execution:\n    started = monotonic()\n    access = None\n    budget = None\n    try:\n        budget = Budget(started, timeout_seconds, cancel)\n        budget.ensure()\n        fresh = recheck(decision, selected_tables)\n        budget.ensure()\n        access = AccessPolicy(allowed_schema(fresh.tables))\n        with closing(open_readonly(path)) as conn:\n            install_guards(conn, access, budget)\n            budget.ensure()\n            cursor = conn.execute(fresh.sql)\n            columns, rows = collect(cursor, fresh.limit, budget)\n        budget.ensure()\n        return Execution(\"ok\", \"OK\", \"Query completed.\", elapsed(started), columns, rows)\n    except Failure as exc:\n        return failure(exc.code, started)\n    except sqlite3.Error as exc:\n        return failure(classify(exc, access, budget), started)\n    except KeyboardInterrupt:\n        return failure(\"CANCELLED\", started)\n",
      "highlight": [
        [
          58,
          64
        ]
      ],
      "goal": "Return completed results or sanitized failure",
      "mentor": [
        "Only construct a successful result after the guarded cursor has finished and the connection is closed. Classify controlled interruption and database exceptions without publishing partial rows."
      ],
      "check": "Can a timeout return partial data as success?",
      "links": [
        18,
        56
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:61"
    },
    {
      "id": 62,
      "title": "Sanitize filesystem and argument failures",
      "phase": "Connect validator and CLI",
      "path": "src/sql_executor/executor.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom pathlib import Path\nfrom threading import Event\nfrom time import monotonic\n\nfrom sql_validator.contract import Validation\nfrom sql_validator.validator import validate_sql\nfrom sql_validator.policy import MAX_LIMIT, allowed_schema\nfrom .budget import Budget, MAX_SECONDS\nfrom .contract import Execution, Failure, elapsed, failure\nfrom .guard import AccessPolicy, open_readonly, install_guards\nfrom .rows import collect\n\n\ndef recheck(decision: Validation, selected_tables: tuple[str, ...] | None) -> Validation:\n    if type(decision) is not Validation or decision.allowed is not True or decision.code != \"OK\":\n        raise Failure(\"VALIDATION_REQUIRED\")\n    if type(decision.sql) is not str or type(decision.limit) is not int or not 0 <= decision.limit <= MAX_LIMIT:\n        raise Failure(\"VALIDATION_REQUIRED\")\n    fresh = validate_sql(decision.sql, selected_tables)\n    if not fresh.allowed or fresh != decision:\n        raise Failure(\"VALIDATION_CHANGED\")\n    return fresh\n\n\ndef classify(exc: sqlite3.Error, access: AccessPolicy | None, budget: Budget | None) -> str:\n    if access is not None and access.denied:\n        return \"ACCESS\"\n    reason = budget.poll() if budget is not None else None\n    if reason is not None:\n        return reason\n    code = (getattr(exc, \"sqlite_errorcode\", 0) or 0) & 255\n    if code in (sqlite3.SQLITE_BUSY, sqlite3.SQLITE_LOCKED):\n        return \"DATABASE_BUSY\"\n    if code == sqlite3.SQLITE_TOOBIG:\n        return \"RESULT_SIZE\"\n    return \"DATABASE\"\n\n\ndef execute_validated(path: Path, decision: Validation, selected_tables: tuple[str, ...] | None = None,\n                      *, timeout_seconds: float = MAX_SECONDS, cancel: Event | None = None) -> Execution:\n    started = monotonic()\n    access = None\n    budget = None\n    try:\n        budget = Budget(started, timeout_seconds, cancel)\n        budget.ensure()\n        fresh = recheck(decision, selected_tables)\n        budget.ensure()\n        access = AccessPolicy(allowed_schema(fresh.tables))\n        with closing(open_readonly(path)) as conn:\n            install_guards(conn, access, budget)\n            budget.ensure()\n            cursor = conn.execute(fresh.sql)\n            columns, rows = collect(cursor, fresh.limit, budget)\n        budget.ensure()\n        return Execution(\"ok\", \"OK\", \"Query completed.\", elapsed(started), columns, rows)\n    except Failure as exc:\n        return failure(exc.code, started)\n    except sqlite3.Error as exc:\n        return failure(classify(exc, access, budget), started)\n    except KeyboardInterrupt:\n        return failure(\"CANCELLED\", started)\n    except (OSError, ValueError):\n        return failure(\"DATABASE\", started)\n",
      "highlight": [
        [
          65,
          66
        ]
      ],
      "goal": "Sanitize filesystem and argument failures",
      "mentor": [
        "Handle missing, unreadable or invalid local file paths with the same structured database error. No raw path or SQLite exception is exposed in the returned result."
      ],
      "check": "Will a missing database path be included in the error text?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:62"
    },
    {
      "id": 63,
      "title": "Provide a convenient raw-SQL entry that cannot bypass validation",
      "phase": "Connect validator and CLI",
      "path": "src/sql_executor/executor.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom pathlib import Path\nfrom threading import Event\nfrom time import monotonic\n\nfrom sql_validator.contract import Validation\nfrom sql_validator.validator import validate_sql\nfrom sql_validator.policy import MAX_LIMIT, allowed_schema\nfrom .budget import Budget, MAX_SECONDS\nfrom .contract import Execution, Failure, elapsed, failure\nfrom .guard import AccessPolicy, open_readonly, install_guards\nfrom .rows import collect\n\n\ndef recheck(decision: Validation, selected_tables: tuple[str, ...] | None) -> Validation:\n    if type(decision) is not Validation or decision.allowed is not True or decision.code != \"OK\":\n        raise Failure(\"VALIDATION_REQUIRED\")\n    if type(decision.sql) is not str or type(decision.limit) is not int or not 0 <= decision.limit <= MAX_LIMIT:\n        raise Failure(\"VALIDATION_REQUIRED\")\n    fresh = validate_sql(decision.sql, selected_tables)\n    if not fresh.allowed or fresh != decision:\n        raise Failure(\"VALIDATION_CHANGED\")\n    return fresh\n\n\ndef classify(exc: sqlite3.Error, access: AccessPolicy | None, budget: Budget | None) -> str:\n    if access is not None and access.denied:\n        return \"ACCESS\"\n    reason = budget.poll() if budget is not None else None\n    if reason is not None:\n        return reason\n    code = (getattr(exc, \"sqlite_errorcode\", 0) or 0) & 255\n    if code in (sqlite3.SQLITE_BUSY, sqlite3.SQLITE_LOCKED):\n        return \"DATABASE_BUSY\"\n    if code == sqlite3.SQLITE_TOOBIG:\n        return \"RESULT_SIZE\"\n    return \"DATABASE\"\n\n\ndef execute_validated(path: Path, decision: Validation, selected_tables: tuple[str, ...] | None = None,\n                      *, timeout_seconds: float = MAX_SECONDS, cancel: Event | None = None) -> Execution:\n    started = monotonic()\n    access = None\n    budget = None\n    try:\n        budget = Budget(started, timeout_seconds, cancel)\n        budget.ensure()\n        fresh = recheck(decision, selected_tables)\n        budget.ensure()\n        access = AccessPolicy(allowed_schema(fresh.tables))\n        with closing(open_readonly(path)) as conn:\n            install_guards(conn, access, budget)\n            budget.ensure()\n            cursor = conn.execute(fresh.sql)\n            columns, rows = collect(cursor, fresh.limit, budget)\n        budget.ensure()\n        return Execution(\"ok\", \"OK\", \"Query completed.\", elapsed(started), columns, rows)\n    except Failure as exc:\n        return failure(exc.code, started)\n    except sqlite3.Error as exc:\n        return failure(classify(exc, access, budget), started)\n    except KeyboardInterrupt:\n        return failure(\"CANCELLED\", started)\n    except (OSError, ValueError):\n        return failure(\"DATABASE\", started)\n\n\ndef execute_sql(path: Path, sql: str, selected_tables: tuple[str, ...] | None = None,\n                *, timeout_seconds: float = MAX_SECONDS, cancel: Event | None = None) -> Execution:\n    started = monotonic()\n    decision = validate_sql(sql, selected_tables)\n    if not decision.allowed:\n        return Execution(\"denied\", decision.code, decision.message, elapsed(started))\n    return execute_validated(path, decision, selected_tables, timeout_seconds=timeout_seconds, cancel=cancel)\n",
      "highlight": [
        [
          69,
          75
        ]
      ],
      "goal": "Provide a convenient raw-SQL entry that cannot bypass validation",
      "mentor": [
        "Allow the installed CLI to accept an ordinary SQL string while preserving the same validated execution boundary. Initial validation denials return trusted sanitized validator codes directly."
      ],
      "check": "Can execute_sql send unvalidated text directly to SQLite?",
      "links": [
        58
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:63"
    },
    {
      "id": 64,
      "title": "Create the installed JSON command",
      "phase": "Connect validator and CLI",
      "path": "src/sql_executor/cli.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the installed JSON command",
      "mentor": [
        "Expose the guarded executor with a database path, a SQL argument and optional table selection. Default to the five second budget and allow only shorter overrides."
      ],
      "check": "What does the command print to stdout?",
      "links": [],
      "command": "touch src/sql_executor/cli.py",
      "output": "Expected: empty src/sql_executor/cli.py created.",
      "focus": null,
      "eventId": "file:src/sql_executor/cli.py"
    },
    {
      "id": 65,
      "title": "Import command parsing and the guarded entry point",
      "phase": "Connect validator and CLI",
      "path": "src/sql_executor/cli.py",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\n\nfrom .budget import MAX_SECONDS\nfrom .executor import execute_sql\n",
      "highlight": [
        [
          1,
          6
        ]
      ],
      "goal": "Import command parsing and the guarded entry point",
      "mentor": [
        "Use standard command line argument parsing, typed database paths and JSON encoding. Keep application logic inside the already implemented execution boundary instead of duplicating validation."
      ],
      "check": "Which executor function does the CLI call?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:65"
    },
    {
      "id": 66,
      "title": "Read database, SQL and trusted narrowing options",
      "phase": "Connect validator and CLI",
      "path": "src/sql_executor/cli.py",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\n\nfrom .budget import MAX_SECONDS\nfrom .executor import execute_sql\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Validate and execute a bounded read-only SQLite SELECT.\")\n    parser.add_argument(\"database\", type=Path)\n    parser.add_argument(\"sql\")\n    parser.add_argument(\"--table\", action=\"append\")\n    parser.add_argument(\"--timeout-seconds\", type=float, default=MAX_SECONDS)\n    args = parser.parse_args()\n",
      "highlight": [
        [
          9,
          15
        ]
      ],
      "goal": "Read database, SQL and trusted narrowing options",
      "mentor": [
        "Define the installed command's arguments explicitly. A repeatable table option narrows trusted schema selection, while the timeout option may choose a shorter positive query duration."
      ],
      "check": "How can a learner select only Customer as the allowed table?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:66"
    },
    {
      "id": 67,
      "title": "Serialize the real execution result and status code",
      "phase": "Connect validator and CLI",
      "path": "src/sql_executor/cli.py",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\n\nfrom .budget import MAX_SECONDS\nfrom .executor import execute_sql\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Validate and execute a bounded read-only SQLite SELECT.\")\n    parser.add_argument(\"database\", type=Path)\n    parser.add_argument(\"sql\")\n    parser.add_argument(\"--table\", action=\"append\")\n    parser.add_argument(\"--timeout-seconds\", type=float, default=MAX_SECONDS)\n    args = parser.parse_args()\n    selected = tuple(args.table) if args.table is not None else None\n    result = execute_sql(args.database, args.sql, selected, timeout_seconds=args.timeout_seconds)\n    print(json.dumps(result.to_dict(), indent=2, allow_nan=False))\n    return 0 if result.status == \"ok\" else 1\n",
      "highlight": [
        [
          16,
          19
        ]
      ],
      "goal": "Serialize the real execution result and status code",
      "mentor": [
        "Call the guarded executor with the parsed inputs and print the actual structured outcome. Use a nonzero exit status for every denial, timeout or database error."
      ],
      "check": "Which exit code means a completed query?",
      "links": [
        63
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:67"
    },
    {
      "id": 68,
      "title": "Create actual SQLite execution regressions",
      "phase": "Verify execution boundaries",
      "path": "tests/test_executor.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create actual SQLite execution regressions",
      "mentor": [
        "Create tests for the full validated execution boundary, its physical read-only controls and actual query interruption. Use the official fixture rather than a simulated database cursor."
      ],
      "check": "What distinguishes these tests from the previous validator tests?",
      "links": [],
      "command": "touch tests/test_executor.py",
      "output": "Expected: empty tests/test_executor.py created.",
      "focus": null,
      "eventId": "file:tests/test_executor.py"
    },
    {
      "id": 69,
      "title": "Import actual runtime controls and pytest",
      "phase": "Verify execution boundaries",
      "path": "tests/test_executor.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\n",
      "highlight": [
        [
          1,
          8
        ]
      ],
      "goal": "Import actual runtime controls and pytest",
      "mentor": [
        "Use Python's SQLite driver, a real thread-safe event and the monotonic clock to exercise runtime behavior. The tests can inspect guard configuration independently from the public executor."
      ],
      "check": "Which standard library object supplies cooperative cancellation?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:69"
    },
    {
      "id": 70,
      "title": "Import the actual guard and validator interfaces",
      "phase": "Verify execution boundaries",
      "path": "tests/test_executor.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\n",
      "highlight": [
        [
          9,
          16
        ]
      ],
      "goal": "Import the actual guard and validator interfaces",
      "mentor": [
        "Import the real budget, result collector and connection guard functions so independent runtime protections can be tested directly. The actual previous validator provides every ordinary approval."
      ],
      "check": "Why test the authorizer independently of validation?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:70"
    },
    {
      "id": 71,
      "title": "Import upstream generation and clarification fixtures",
      "phase": "Verify execution boundaries",
      "path": "tests/test_executor.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n",
      "highlight": [
        [
          17,
          23
        ]
      ],
      "goal": "Import upstream generation and clarification fixtures",
      "mentor": [
        "Use the exact earlier packages to create drafts and obtain independent trusted selections from the actual schema linker. These are real integration tests, not fabricated approval records."
      ],
      "check": "Which package initializes the official pinned dataset?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:71"
    },
    {
      "id": 72,
      "title": "Initialize the real dataset and verify final byte integrity",
      "phase": "Verify execution boundaries",
      "path": "tests/test_executor.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n",
      "highlight": [
        [
          26,
          32
        ]
      ],
      "goal": "Initialize the real dataset and verify final byte integrity",
      "mentor": [
        "Create the pinned official Chinook database once for the test module. Save its original bytes and compare them after all fixture tests to detect any write."
      ],
      "check": "What must happen to the original fixture bytes?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:72"
    },
    {
      "id": 73,
      "title": "Define an approved but expensive timeout fixture",
      "phase": "Verify execution boundaries",
      "path": "tests/test_executor.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n",
      "highlight": [
        [
          35,
          39
        ]
      ],
      "goal": "Define an approved but expensive timeout fixture",
      "mentor": [
        "Use a genuine bounded SELECT with several explicit Track joins. Its aggregate requires substantial work even though it returns one row, demonstrating why output limits alone are insufficient."
      ],
      "check": "Why can an aggregate with LIMIT 200 still time out?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:73"
    },
    {
      "id": 74,
      "title": "Execute a real count and ordered rows",
      "phase": "Verify execution boundaries",
      "path": "tests/test_executor.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n\n\ndef test_actual_results(db):\n    approved = validate_sql(\"SELECT COUNT(*) AS customers FROM Customer\", (\"Customer\",))\n    result = execute_validated(db, approved, (\"Customer\",))\n    assert result.status == \"ok\" and result.columns == (\"customers\",)\n    assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0\n    ordered = execute_sql(db, \"SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3\")\n    assert ordered.columns == (\"CustomerId\", \"Country\")\n    assert ordered.rows == ((1, \"Brazil\"), (2, \"Germany\"), (3, \"Canada\"))\n",
      "highlight": [
        [
          42,
          49
        ]
      ],
      "goal": "Execute a real count and ordered rows",
      "mentor": [
        "Validate actual approved SQL and execute it against the official fixture. Check the known customer count and confirm measured latency and actual ordered row values."
      ],
      "check": "How many registered customers are in this pinned Chinook fixture?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:74"
    },
    {
      "id": 75,
      "title": "Verify excess and smaller SQL limits on actual rows",
      "phase": "Verify execution boundaries",
      "path": "tests/test_executor.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n\n\ndef test_actual_results(db):\n    approved = validate_sql(\"SELECT COUNT(*) AS customers FROM Customer\", (\"Customer\",))\n    result = execute_validated(db, approved, (\"Customer\",))\n    assert result.status == \"ok\" and result.columns == (\"customers\",)\n    assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0\n    ordered = execute_sql(db, \"SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3\")\n    assert ordered.columns == (\"CustomerId\", \"Country\")\n    assert ordered.rows == ((1, \"Brazil\"), (2, \"Germany\"), (3, \"Canada\"))\n\n\ndef test_actual_row_bounds(db):\n    large = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 900\")\n    assert large.status == \"ok\" and large.row_count == 200\n    assert large.rows[0] == (1,) and large.rows[-1] == (200,)\n    small = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 3 OFFSET 2\")\n    assert small.status == \"ok\" and small.rows == ((3,), (4,), (5,))\n    zero = execute_sql(db, \"SELECT TrackId FROM Track LIMIT 0\")\n    assert zero.status == \"ok\" and zero.row_count == 0 and zero.columns == (\"TrackId\",)\n",
      "highlight": [
        [
          52,
          59
        ]
      ],
      "goal": "Verify excess and smaller SQL limits on actual rows",
      "mentor": [
        "Execute a query whose requested limit exceeds the allowed maximum, then inspect the real number of returned rows. A smaller existing limit and zero are preserved."
      ],
      "check": "What happens to a requested limit of 900?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:75"
    },
    {
      "id": 76,
      "title": "Distinguish empty successful results from denial",
      "phase": "Verify execution boundaries",
      "path": "tests/test_executor.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n\n\ndef test_actual_results(db):\n    approved = validate_sql(\"SELECT COUNT(*) AS customers FROM Customer\", (\"Customer\",))\n    result = execute_validated(db, approved, (\"Customer\",))\n    assert result.status == \"ok\" and result.columns == (\"customers\",)\n    assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0\n    ordered = execute_sql(db, \"SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3\")\n    assert ordered.columns == (\"CustomerId\", \"Country\")\n    assert ordered.rows == ((1, \"Brazil\"), (2, \"Germany\"), (3, \"Canada\"))\n\n\ndef test_actual_row_bounds(db):\n    large = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 900\")\n    assert large.status == \"ok\" and large.row_count == 200\n    assert large.rows[0] == (1,) and large.rows[-1] == (200,)\n    small = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 3 OFFSET 2\")\n    assert small.status == \"ok\" and small.rows == ((3,), (4,), (5,))\n    zero = execute_sql(db, \"SELECT TrackId FROM Track LIMIT 0\")\n    assert zero.status == \"ok\" and zero.row_count == 0 and zero.columns == (\"TrackId\",)\n\n\ndef test_empty_and_cte(db):\n    empty = execute_sql(db, \"SELECT CustomerId FROM Customer WHERE CustomerId=-1\")\n    assert empty.status == \"ok\" and empty.rows == () and empty.columns == (\"CustomerId\",)\n    cte = execute_sql(db, \"WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x\")\n    assert cte.status == \"ok\" and cte.rows == ((59,),)\n",
      "highlight": [
        [
          62,
          66
        ]
      ],
      "goal": "Distinguish empty successful results from denial",
      "mentor": [
        "Run a valid filter that matches no rows and check the returned columns still exist. Also execute a nonrecursive CTE and count its authorized derived rows."
      ],
      "check": "Does an empty SELECT result indicate an error?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:76"
    },
    {
      "id": 77,
      "title": "Verify denied and malformed inputs never open a connection",
      "phase": "Verify execution boundaries",
      "path": "tests/test_executor.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n\n\ndef test_actual_results(db):\n    approved = validate_sql(\"SELECT COUNT(*) AS customers FROM Customer\", (\"Customer\",))\n    result = execute_validated(db, approved, (\"Customer\",))\n    assert result.status == \"ok\" and result.columns == (\"customers\",)\n    assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0\n    ordered = execute_sql(db, \"SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3\")\n    assert ordered.columns == (\"CustomerId\", \"Country\")\n    assert ordered.rows == ((1, \"Brazil\"), (2, \"Germany\"), (3, \"Canada\"))\n\n\ndef test_actual_row_bounds(db):\n    large = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 900\")\n    assert large.status == \"ok\" and large.row_count == 200\n    assert large.rows[0] == (1,) and large.rows[-1] == (200,)\n    small = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 3 OFFSET 2\")\n    assert small.status == \"ok\" and small.rows == ((3,), (4,), (5,))\n    zero = execute_sql(db, \"SELECT TrackId FROM Track LIMIT 0\")\n    assert zero.status == \"ok\" and zero.row_count == 0 and zero.columns == (\"TrackId\",)\n\n\ndef test_empty_and_cte(db):\n    empty = execute_sql(db, \"SELECT CustomerId FROM Customer WHERE CustomerId=-1\")\n    assert empty.status == \"ok\" and empty.rows == () and empty.columns == (\"CustomerId\",)\n    cte = execute_sql(db, \"WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x\")\n    assert cte.status == \"ok\" and cte.rows == ((59,),)\n\n\n@pytest.mark.parametrize(\"sql,code\", [\n    (\"SELECT Email FROM Customer\", \"COLUMN\"), (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Customer; SELECT 1\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Employee\", \"TABLE\"), (\"SELECT load_extension('x')\", \"UNSUPPORTED\"),\n])\ndef test_raw_denied_without_connection(monkeypatch, db, sql, code):\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_sql(db, sql)\n",
      "highlight": [
        [
          69,
          76
        ]
      ],
      "goal": "Verify denied and malformed inputs never open a connection",
      "mentor": [
        "Parameterize unsafe or unknown raw SQL including a restricted field, mutation and multi statement. Replace the connection helper with a failure trap during these validation tests."
      ],
      "check": "Why should a denied raw query never reach SQLite?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:77"
    },
    {
      "id": 78,
      "title": "Require empty sanitized denial results",
      "phase": "Verify execution boundaries",
      "path": "tests/test_executor.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n\n\ndef test_actual_results(db):\n    approved = validate_sql(\"SELECT COUNT(*) AS customers FROM Customer\", (\"Customer\",))\n    result = execute_validated(db, approved, (\"Customer\",))\n    assert result.status == \"ok\" and result.columns == (\"customers\",)\n    assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0\n    ordered = execute_sql(db, \"SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3\")\n    assert ordered.columns == (\"CustomerId\", \"Country\")\n    assert ordered.rows == ((1, \"Brazil\"), (2, \"Germany\"), (3, \"Canada\"))\n\n\ndef test_actual_row_bounds(db):\n    large = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 900\")\n    assert large.status == \"ok\" and large.row_count == 200\n    assert large.rows[0] == (1,) and large.rows[-1] == (200,)\n    small = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 3 OFFSET 2\")\n    assert small.status == \"ok\" and small.rows == ((3,), (4,), (5,))\n    zero = execute_sql(db, \"SELECT TrackId FROM Track LIMIT 0\")\n    assert zero.status == \"ok\" and zero.row_count == 0 and zero.columns == (\"TrackId\",)\n\n\ndef test_empty_and_cte(db):\n    empty = execute_sql(db, \"SELECT CustomerId FROM Customer WHERE CustomerId=-1\")\n    assert empty.status == \"ok\" and empty.rows == () and empty.columns == (\"CustomerId\",)\n    cte = execute_sql(db, \"WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x\")\n    assert cte.status == \"ok\" and cte.rows == ((59,),)\n\n\n@pytest.mark.parametrize(\"sql,code\", [\n    (\"SELECT Email FROM Customer\", \"COLUMN\"), (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Customer; SELECT 1\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Employee\", \"TABLE\"), (\"SELECT load_extension('x')\", \"UNSUPPORTED\"),\n])\ndef test_raw_denied_without_connection(monkeypatch, db, sql, code):\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_sql(db, sql)\n    assert result.status == \"denied\" and result.code == code\n    assert result.row_count == 0 and result.columns == () and result.rows == ()\n",
      "highlight": [
        [
          77,
          78
        ]
      ],
      "goal": "Require empty sanitized denial results",
      "mentor": [
        "Check each denied wrapper result after the connection trap. Its status and code must match the preceding validator, and no columns or rows should be returned."
      ],
      "check": "What row count does a denied statement return?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:78"
    },
    {
      "id": 79,
      "title": "Reject manipulated and stale approval records",
      "phase": "Verify execution boundaries",
      "path": "tests/test_executor.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n\n\ndef test_actual_results(db):\n    approved = validate_sql(\"SELECT COUNT(*) AS customers FROM Customer\", (\"Customer\",))\n    result = execute_validated(db, approved, (\"Customer\",))\n    assert result.status == \"ok\" and result.columns == (\"customers\",)\n    assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0\n    ordered = execute_sql(db, \"SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3\")\n    assert ordered.columns == (\"CustomerId\", \"Country\")\n    assert ordered.rows == ((1, \"Brazil\"), (2, \"Germany\"), (3, \"Canada\"))\n\n\ndef test_actual_row_bounds(db):\n    large = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 900\")\n    assert large.status == \"ok\" and large.row_count == 200\n    assert large.rows[0] == (1,) and large.rows[-1] == (200,)\n    small = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 3 OFFSET 2\")\n    assert small.status == \"ok\" and small.rows == ((3,), (4,), (5,))\n    zero = execute_sql(db, \"SELECT TrackId FROM Track LIMIT 0\")\n    assert zero.status == \"ok\" and zero.row_count == 0 and zero.columns == (\"TrackId\",)\n\n\ndef test_empty_and_cte(db):\n    empty = execute_sql(db, \"SELECT CustomerId FROM Customer WHERE CustomerId=-1\")\n    assert empty.status == \"ok\" and empty.rows == () and empty.columns == (\"CustomerId\",)\n    cte = execute_sql(db, \"WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x\")\n    assert cte.status == \"ok\" and cte.rows == ((59,),)\n\n\n@pytest.mark.parametrize(\"sql,code\", [\n    (\"SELECT Email FROM Customer\", \"COLUMN\"), (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Customer; SELECT 1\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Employee\", \"TABLE\"), (\"SELECT load_extension('x')\", \"UNSUPPORTED\"),\n])\ndef test_raw_denied_without_connection(monkeypatch, db, sql, code):\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_sql(db, sql)\n    assert result.status == \"denied\" and result.code == code\n    assert result.row_count == 0 and result.columns == () and result.rows == ()\n\n\ndef test_forged_approvals(monkeypatch, db):\n    good = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    altered = [replace(good, sql=\"DELETE FROM Customer\"),\n               replace(good, sql=\"SELECT CustomerId FROM Customer\"),\n               replace(good, tables=(\"Invoice\",)), replace(good, limit=3)]\n    for record in altered:\n        assert execute_validated(db, record).code == \"VALIDATION_CHANGED\"\n",
      "highlight": [
        [
          81,
          88
        ]
      ],
      "goal": "Reject manipulated and stale approval records",
      "mentor": [
        "Create a real approved record, then alter its SQL, declared tables or row bound for separate tests. Such records must fail the revalidation boundary before connecting."
      ],
      "check": "Can a caller change SQL after validation and still execute it?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:79"
    },
    {
      "id": 80,
      "title": "Reject denied records and mismatched trusted policy",
      "phase": "Verify execution boundaries",
      "path": "tests/test_executor.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n\n\ndef test_actual_results(db):\n    approved = validate_sql(\"SELECT COUNT(*) AS customers FROM Customer\", (\"Customer\",))\n    result = execute_validated(db, approved, (\"Customer\",))\n    assert result.status == \"ok\" and result.columns == (\"customers\",)\n    assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0\n    ordered = execute_sql(db, \"SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3\")\n    assert ordered.columns == (\"CustomerId\", \"Country\")\n    assert ordered.rows == ((1, \"Brazil\"), (2, \"Germany\"), (3, \"Canada\"))\n\n\ndef test_actual_row_bounds(db):\n    large = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 900\")\n    assert large.status == \"ok\" and large.row_count == 200\n    assert large.rows[0] == (1,) and large.rows[-1] == (200,)\n    small = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 3 OFFSET 2\")\n    assert small.status == \"ok\" and small.rows == ((3,), (4,), (5,))\n    zero = execute_sql(db, \"SELECT TrackId FROM Track LIMIT 0\")\n    assert zero.status == \"ok\" and zero.row_count == 0 and zero.columns == (\"TrackId\",)\n\n\ndef test_empty_and_cte(db):\n    empty = execute_sql(db, \"SELECT CustomerId FROM Customer WHERE CustomerId=-1\")\n    assert empty.status == \"ok\" and empty.rows == () and empty.columns == (\"CustomerId\",)\n    cte = execute_sql(db, \"WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x\")\n    assert cte.status == \"ok\" and cte.rows == ((59,),)\n\n\n@pytest.mark.parametrize(\"sql,code\", [\n    (\"SELECT Email FROM Customer\", \"COLUMN\"), (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Customer; SELECT 1\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Employee\", \"TABLE\"), (\"SELECT load_extension('x')\", \"UNSUPPORTED\"),\n])\ndef test_raw_denied_without_connection(monkeypatch, db, sql, code):\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_sql(db, sql)\n    assert result.status == \"denied\" and result.code == code\n    assert result.row_count == 0 and result.columns == () and result.rows == ()\n\n\ndef test_forged_approvals(monkeypatch, db):\n    good = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    altered = [replace(good, sql=\"DELETE FROM Customer\"),\n               replace(good, sql=\"SELECT CustomerId FROM Customer\"),\n               replace(good, tables=(\"Invoice\",)), replace(good, limit=3)]\n    for record in altered:\n        assert execute_validated(db, record).code == \"VALIDATION_CHANGED\"\n    assert execute_validated(db, validate_sql(\"SELECT Email FROM Customer\")).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, None).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, good, (\"Invoice\",)).code == \"VALIDATION_CHANGED\"\n",
      "highlight": [
        [
          89,
          91
        ]
      ],
      "goal": "Reject denied records and mismatched trusted policy",
      "mentor": [
        "Also test an earlier denied approval, a missing record and a valid draft under an incompatible trusted table policy. Each returns a controlled preexecution error."
      ],
      "check": "What happens to an approved Customer query under Invoice-only policy?",
      "links": [
        55
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:80"
    },
    {
      "id": 81,
      "title": "Verify actual read-only and configuration settings",
      "phase": "Verify execution boundaries",
      "path": "tests/test_executor.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n\n\ndef test_actual_results(db):\n    approved = validate_sql(\"SELECT COUNT(*) AS customers FROM Customer\", (\"Customer\",))\n    result = execute_validated(db, approved, (\"Customer\",))\n    assert result.status == \"ok\" and result.columns == (\"customers\",)\n    assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0\n    ordered = execute_sql(db, \"SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3\")\n    assert ordered.columns == (\"CustomerId\", \"Country\")\n    assert ordered.rows == ((1, \"Brazil\"), (2, \"Germany\"), (3, \"Canada\"))\n\n\ndef test_actual_row_bounds(db):\n    large = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 900\")\n    assert large.status == \"ok\" and large.row_count == 200\n    assert large.rows[0] == (1,) and large.rows[-1] == (200,)\n    small = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 3 OFFSET 2\")\n    assert small.status == \"ok\" and small.rows == ((3,), (4,), (5,))\n    zero = execute_sql(db, \"SELECT TrackId FROM Track LIMIT 0\")\n    assert zero.status == \"ok\" and zero.row_count == 0 and zero.columns == (\"TrackId\",)\n\n\ndef test_empty_and_cte(db):\n    empty = execute_sql(db, \"SELECT CustomerId FROM Customer WHERE CustomerId=-1\")\n    assert empty.status == \"ok\" and empty.rows == () and empty.columns == (\"CustomerId\",)\n    cte = execute_sql(db, \"WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x\")\n    assert cte.status == \"ok\" and cte.rows == ((59,),)\n\n\n@pytest.mark.parametrize(\"sql,code\", [\n    (\"SELECT Email FROM Customer\", \"COLUMN\"), (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Customer; SELECT 1\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Employee\", \"TABLE\"), (\"SELECT load_extension('x')\", \"UNSUPPORTED\"),\n])\ndef test_raw_denied_without_connection(monkeypatch, db, sql, code):\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_sql(db, sql)\n    assert result.status == \"denied\" and result.code == code\n    assert result.row_count == 0 and result.columns == () and result.rows == ()\n\n\ndef test_forged_approvals(monkeypatch, db):\n    good = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    altered = [replace(good, sql=\"DELETE FROM Customer\"),\n               replace(good, sql=\"SELECT CustomerId FROM Customer\"),\n               replace(good, tables=(\"Invoice\",)), replace(good, limit=3)]\n    for record in altered:\n        assert execute_validated(db, record).code == \"VALIDATION_CHANGED\"\n    assert execute_validated(db, validate_sql(\"SELECT Email FROM Customer\")).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, None).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, good, (\"Invoice\",)).code == \"VALIDATION_CHANGED\"\n\n\ndef test_connection_configuration(db):\n    with closing(open_readonly(db)) as conn:\n        configure(conn)\n        assert conn.execute(\"PRAGMA query_only\").fetchone() == (1,)\n        assert all(conn.getconfig(getattr(sqlite3, flag)) == wanted for flag, wanted in FLAGS.items())\n        assert conn.getlimit(sqlite3.SQLITE_LIMIT_ATTACHED) == 0\n",
      "highlight": [
        [
          94,
          99
        ]
      ],
      "goal": "Verify actual read-only and configuration settings",
      "mentor": [
        "Open a real file URI using the connection helper and apply required settings. Read back the configuration flags and confirm the connection permits no attached databases."
      ],
      "check": "How can tests verify extension loading is disabled?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:81"
    },
    {
      "id": 82,
      "title": "Prove file URI mode independently prohibits writes",
      "phase": "Verify execution boundaries",
      "path": "tests/test_executor.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n\n\ndef test_actual_results(db):\n    approved = validate_sql(\"SELECT COUNT(*) AS customers FROM Customer\", (\"Customer\",))\n    result = execute_validated(db, approved, (\"Customer\",))\n    assert result.status == \"ok\" and result.columns == (\"customers\",)\n    assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0\n    ordered = execute_sql(db, \"SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3\")\n    assert ordered.columns == (\"CustomerId\", \"Country\")\n    assert ordered.rows == ((1, \"Brazil\"), (2, \"Germany\"), (3, \"Canada\"))\n\n\ndef test_actual_row_bounds(db):\n    large = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 900\")\n    assert large.status == \"ok\" and large.row_count == 200\n    assert large.rows[0] == (1,) and large.rows[-1] == (200,)\n    small = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 3 OFFSET 2\")\n    assert small.status == \"ok\" and small.rows == ((3,), (4,), (5,))\n    zero = execute_sql(db, \"SELECT TrackId FROM Track LIMIT 0\")\n    assert zero.status == \"ok\" and zero.row_count == 0 and zero.columns == (\"TrackId\",)\n\n\ndef test_empty_and_cte(db):\n    empty = execute_sql(db, \"SELECT CustomerId FROM Customer WHERE CustomerId=-1\")\n    assert empty.status == \"ok\" and empty.rows == () and empty.columns == (\"CustomerId\",)\n    cte = execute_sql(db, \"WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x\")\n    assert cte.status == \"ok\" and cte.rows == ((59,),)\n\n\n@pytest.mark.parametrize(\"sql,code\", [\n    (\"SELECT Email FROM Customer\", \"COLUMN\"), (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Customer; SELECT 1\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Employee\", \"TABLE\"), (\"SELECT load_extension('x')\", \"UNSUPPORTED\"),\n])\ndef test_raw_denied_without_connection(monkeypatch, db, sql, code):\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_sql(db, sql)\n    assert result.status == \"denied\" and result.code == code\n    assert result.row_count == 0 and result.columns == () and result.rows == ()\n\n\ndef test_forged_approvals(monkeypatch, db):\n    good = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    altered = [replace(good, sql=\"DELETE FROM Customer\"),\n               replace(good, sql=\"SELECT CustomerId FROM Customer\"),\n               replace(good, tables=(\"Invoice\",)), replace(good, limit=3)]\n    for record in altered:\n        assert execute_validated(db, record).code == \"VALIDATION_CHANGED\"\n    assert execute_validated(db, validate_sql(\"SELECT Email FROM Customer\")).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, None).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, good, (\"Invoice\",)).code == \"VALIDATION_CHANGED\"\n\n\ndef test_connection_configuration(db):\n    with closing(open_readonly(db)) as conn:\n        configure(conn)\n        assert conn.execute(\"PRAGMA query_only\").fetchone() == (1,)\n        assert all(conn.getconfig(getattr(sqlite3, flag)) == wanted for flag, wanted in FLAGS.items())\n        assert conn.getlimit(sqlite3.SQLITE_LIMIT_ATTACHED) == 0\n        conn.execute(\"PRAGMA query_only=OFF\")\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE Customer SET Country=Country WHERE CustomerId=-1\")\n",
      "highlight": [
        [
          100,
          102
        ]
      ],
      "goal": "Prove file URI mode independently prohibits writes",
      "mentor": [
        "In this trusted test only, disable the extra query only setting to isolate the underlying read-only file mode. A no-match mutation must still fail without altering data."
      ],
      "check": "What independent protection remains if query_only is disabled?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:82"
    },
    {
      "id": 83,
      "title": "Define independent SQLite authorizer rejection cases",
      "phase": "Verify execution boundaries",
      "path": "tests/test_executor.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n\n\ndef test_actual_results(db):\n    approved = validate_sql(\"SELECT COUNT(*) AS customers FROM Customer\", (\"Customer\",))\n    result = execute_validated(db, approved, (\"Customer\",))\n    assert result.status == \"ok\" and result.columns == (\"customers\",)\n    assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0\n    ordered = execute_sql(db, \"SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3\")\n    assert ordered.columns == (\"CustomerId\", \"Country\")\n    assert ordered.rows == ((1, \"Brazil\"), (2, \"Germany\"), (3, \"Canada\"))\n\n\ndef test_actual_row_bounds(db):\n    large = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 900\")\n    assert large.status == \"ok\" and large.row_count == 200\n    assert large.rows[0] == (1,) and large.rows[-1] == (200,)\n    small = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 3 OFFSET 2\")\n    assert small.status == \"ok\" and small.rows == ((3,), (4,), (5,))\n    zero = execute_sql(db, \"SELECT TrackId FROM Track LIMIT 0\")\n    assert zero.status == \"ok\" and zero.row_count == 0 and zero.columns == (\"TrackId\",)\n\n\ndef test_empty_and_cte(db):\n    empty = execute_sql(db, \"SELECT CustomerId FROM Customer WHERE CustomerId=-1\")\n    assert empty.status == \"ok\" and empty.rows == () and empty.columns == (\"CustomerId\",)\n    cte = execute_sql(db, \"WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x\")\n    assert cte.status == \"ok\" and cte.rows == ((59,),)\n\n\n@pytest.mark.parametrize(\"sql,code\", [\n    (\"SELECT Email FROM Customer\", \"COLUMN\"), (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Customer; SELECT 1\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Employee\", \"TABLE\"), (\"SELECT load_extension('x')\", \"UNSUPPORTED\"),\n])\ndef test_raw_denied_without_connection(monkeypatch, db, sql, code):\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_sql(db, sql)\n    assert result.status == \"denied\" and result.code == code\n    assert result.row_count == 0 and result.columns == () and result.rows == ()\n\n\ndef test_forged_approvals(monkeypatch, db):\n    good = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    altered = [replace(good, sql=\"DELETE FROM Customer\"),\n               replace(good, sql=\"SELECT CustomerId FROM Customer\"),\n               replace(good, tables=(\"Invoice\",)), replace(good, limit=3)]\n    for record in altered:\n        assert execute_validated(db, record).code == \"VALIDATION_CHANGED\"\n    assert execute_validated(db, validate_sql(\"SELECT Email FROM Customer\")).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, None).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, good, (\"Invoice\",)).code == \"VALIDATION_CHANGED\"\n\n\ndef test_connection_configuration(db):\n    with closing(open_readonly(db)) as conn:\n        configure(conn)\n        assert conn.execute(\"PRAGMA query_only\").fetchone() == (1,)\n        assert all(conn.getconfig(getattr(sqlite3, flag)) == wanted for flag, wanted in FLAGS.items())\n        assert conn.getlimit(sqlite3.SQLITE_LIMIT_ATTACHED) == 0\n        conn.execute(\"PRAGMA query_only=OFF\")\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE Customer SET Country=Country WHERE CustomerId=-1\")\n\n\n@pytest.mark.parametrize(\"sql\", [\n    \"SELECT Email FROM Customer\", \"SELECT Country FROM Customer WHERE Email='private'\",\n    \"SELECT EmployeeId FROM Employee\", \"SELECT COUNT(*) FROM Invoice\",\n    \"SELECT sqlite_version()\", \"SELECT load_extension('not-loaded.so')\",\n    \"PRAGMA query_only=OFF\", \"ATTACH DATABASE ':memory:' AS extra\",\n    \"UPDATE Customer SET Country=Country WHERE CustomerId=-1\",\n])\ndef test_real_authorizer_denies(db, sql):\n",
      "highlight": [
        [
          105,
          112
        ]
      ],
      "goal": "Define independent SQLite authorizer rejection cases",
      "mentor": [
        "Exercise the real authorizer directly on a guarded test connection, independently of the parser. These deliberately unapproved operations must be refused by the actual database engine."
      ],
      "check": "Why include COUNT(*) FROM an unapproved table?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:83"
    },
    {
      "id": 84,
      "title": "Prepare each prohibited statement under the actual authorizer",
      "phase": "Verify execution boundaries",
      "path": "tests/test_executor.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n\n\ndef test_actual_results(db):\n    approved = validate_sql(\"SELECT COUNT(*) AS customers FROM Customer\", (\"Customer\",))\n    result = execute_validated(db, approved, (\"Customer\",))\n    assert result.status == \"ok\" and result.columns == (\"customers\",)\n    assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0\n    ordered = execute_sql(db, \"SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3\")\n    assert ordered.columns == (\"CustomerId\", \"Country\")\n    assert ordered.rows == ((1, \"Brazil\"), (2, \"Germany\"), (3, \"Canada\"))\n\n\ndef test_actual_row_bounds(db):\n    large = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 900\")\n    assert large.status == \"ok\" and large.row_count == 200\n    assert large.rows[0] == (1,) and large.rows[-1] == (200,)\n    small = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 3 OFFSET 2\")\n    assert small.status == \"ok\" and small.rows == ((3,), (4,), (5,))\n    zero = execute_sql(db, \"SELECT TrackId FROM Track LIMIT 0\")\n    assert zero.status == \"ok\" and zero.row_count == 0 and zero.columns == (\"TrackId\",)\n\n\ndef test_empty_and_cte(db):\n    empty = execute_sql(db, \"SELECT CustomerId FROM Customer WHERE CustomerId=-1\")\n    assert empty.status == \"ok\" and empty.rows == () and empty.columns == (\"CustomerId\",)\n    cte = execute_sql(db, \"WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x\")\n    assert cte.status == \"ok\" and cte.rows == ((59,),)\n\n\n@pytest.mark.parametrize(\"sql,code\", [\n    (\"SELECT Email FROM Customer\", \"COLUMN\"), (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Customer; SELECT 1\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Employee\", \"TABLE\"), (\"SELECT load_extension('x')\", \"UNSUPPORTED\"),\n])\ndef test_raw_denied_without_connection(monkeypatch, db, sql, code):\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_sql(db, sql)\n    assert result.status == \"denied\" and result.code == code\n    assert result.row_count == 0 and result.columns == () and result.rows == ()\n\n\ndef test_forged_approvals(monkeypatch, db):\n    good = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    altered = [replace(good, sql=\"DELETE FROM Customer\"),\n               replace(good, sql=\"SELECT CustomerId FROM Customer\"),\n               replace(good, tables=(\"Invoice\",)), replace(good, limit=3)]\n    for record in altered:\n        assert execute_validated(db, record).code == \"VALIDATION_CHANGED\"\n    assert execute_validated(db, validate_sql(\"SELECT Email FROM Customer\")).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, None).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, good, (\"Invoice\",)).code == \"VALIDATION_CHANGED\"\n\n\ndef test_connection_configuration(db):\n    with closing(open_readonly(db)) as conn:\n        configure(conn)\n        assert conn.execute(\"PRAGMA query_only\").fetchone() == (1,)\n        assert all(conn.getconfig(getattr(sqlite3, flag)) == wanted for flag, wanted in FLAGS.items())\n        assert conn.getlimit(sqlite3.SQLITE_LIMIT_ATTACHED) == 0\n        conn.execute(\"PRAGMA query_only=OFF\")\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE Customer SET Country=Country WHERE CustomerId=-1\")\n\n\n@pytest.mark.parametrize(\"sql\", [\n    \"SELECT Email FROM Customer\", \"SELECT Country FROM Customer WHERE Email='private'\",\n    \"SELECT EmployeeId FROM Employee\", \"SELECT COUNT(*) FROM Invoice\",\n    \"SELECT sqlite_version()\", \"SELECT load_extension('not-loaded.so')\",\n    \"PRAGMA query_only=OFF\", \"ATTACH DATABASE ':memory:' AS extra\",\n    \"UPDATE Customer SET Country=Country WHERE CustomerId=-1\",\n])\ndef test_real_authorizer_denies(db, sql):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        with pytest.raises(sqlite3.DatabaseError):\n            conn.execute(sql)\n        assert access.denied\n",
      "highlight": [
        [
          113,
          119
        ]
      ],
      "goal": "Prepare each prohibited statement under the actual authorizer",
      "mentor": [
        "Install the runtime guard using a trusted Customer-only schema and a real budget. Check SQLite refuses the operation and records a database authorization denial."
      ],
      "check": "Does this test depend on the AST validator rejecting the statement?",
      "links": [
        43
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:84"
    },
    {
      "id": 85,
      "title": "Permit authorized actual reads and reviewed functions",
      "phase": "Verify execution boundaries",
      "path": "tests/test_executor.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n\n\ndef test_actual_results(db):\n    approved = validate_sql(\"SELECT COUNT(*) AS customers FROM Customer\", (\"Customer\",))\n    result = execute_validated(db, approved, (\"Customer\",))\n    assert result.status == \"ok\" and result.columns == (\"customers\",)\n    assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0\n    ordered = execute_sql(db, \"SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3\")\n    assert ordered.columns == (\"CustomerId\", \"Country\")\n    assert ordered.rows == ((1, \"Brazil\"), (2, \"Germany\"), (3, \"Canada\"))\n\n\ndef test_actual_row_bounds(db):\n    large = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 900\")\n    assert large.status == \"ok\" and large.row_count == 200\n    assert large.rows[0] == (1,) and large.rows[-1] == (200,)\n    small = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 3 OFFSET 2\")\n    assert small.status == \"ok\" and small.rows == ((3,), (4,), (5,))\n    zero = execute_sql(db, \"SELECT TrackId FROM Track LIMIT 0\")\n    assert zero.status == \"ok\" and zero.row_count == 0 and zero.columns == (\"TrackId\",)\n\n\ndef test_empty_and_cte(db):\n    empty = execute_sql(db, \"SELECT CustomerId FROM Customer WHERE CustomerId=-1\")\n    assert empty.status == \"ok\" and empty.rows == () and empty.columns == (\"CustomerId\",)\n    cte = execute_sql(db, \"WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x\")\n    assert cte.status == \"ok\" and cte.rows == ((59,),)\n\n\n@pytest.mark.parametrize(\"sql,code\", [\n    (\"SELECT Email FROM Customer\", \"COLUMN\"), (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Customer; SELECT 1\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Employee\", \"TABLE\"), (\"SELECT load_extension('x')\", \"UNSUPPORTED\"),\n])\ndef test_raw_denied_without_connection(monkeypatch, db, sql, code):\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_sql(db, sql)\n    assert result.status == \"denied\" and result.code == code\n    assert result.row_count == 0 and result.columns == () and result.rows == ()\n\n\ndef test_forged_approvals(monkeypatch, db):\n    good = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    altered = [replace(good, sql=\"DELETE FROM Customer\"),\n               replace(good, sql=\"SELECT CustomerId FROM Customer\"),\n               replace(good, tables=(\"Invoice\",)), replace(good, limit=3)]\n    for record in altered:\n        assert execute_validated(db, record).code == \"VALIDATION_CHANGED\"\n    assert execute_validated(db, validate_sql(\"SELECT Email FROM Customer\")).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, None).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, good, (\"Invoice\",)).code == \"VALIDATION_CHANGED\"\n\n\ndef test_connection_configuration(db):\n    with closing(open_readonly(db)) as conn:\n        configure(conn)\n        assert conn.execute(\"PRAGMA query_only\").fetchone() == (1,)\n        assert all(conn.getconfig(getattr(sqlite3, flag)) == wanted for flag, wanted in FLAGS.items())\n        assert conn.getlimit(sqlite3.SQLITE_LIMIT_ATTACHED) == 0\n        conn.execute(\"PRAGMA query_only=OFF\")\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE Customer SET Country=Country WHERE CustomerId=-1\")\n\n\n@pytest.mark.parametrize(\"sql\", [\n    \"SELECT Email FROM Customer\", \"SELECT Country FROM Customer WHERE Email='private'\",\n    \"SELECT EmployeeId FROM Employee\", \"SELECT COUNT(*) FROM Invoice\",\n    \"SELECT sqlite_version()\", \"SELECT load_extension('not-loaded.so')\",\n    \"PRAGMA query_only=OFF\", \"ATTACH DATABASE ':memory:' AS extra\",\n    \"UPDATE Customer SET Country=Country WHERE CustomerId=-1\",\n])\ndef test_real_authorizer_denies(db, sql):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        with pytest.raises(sqlite3.DatabaseError):\n            conn.execute(sql)\n        assert access.denied\n\n\ndef test_real_authorizer_allows(db):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        assert conn.execute(\"SELECT COUNT(*) FROM Customer\").fetchone() == (59,)\n        assert conn.execute(\"SELECT LENGTH(Country) FROM Customer WHERE CustomerId=1\").fetchone() == (6,)\n        assert not access.denied\n",
      "highlight": [
        [
          122,
          129
        ]
      ],
      "goal": "Permit authorized actual reads and reviewed functions",
      "mentor": [
        "Confirm the same guarded connection can still run approved column reads, row counts and supported functions. The authorizer must not simply deny every database operation."
      ],
      "check": "Can the authorizer allow COUNT(*) on an approved table?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:85"
    },
    {
      "id": 86,
      "title": "Simulate an upstream validator defect in a controlled test",
      "phase": "Verify execution boundaries",
      "path": "tests/test_executor.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n\n\ndef test_actual_results(db):\n    approved = validate_sql(\"SELECT COUNT(*) AS customers FROM Customer\", (\"Customer\",))\n    result = execute_validated(db, approved, (\"Customer\",))\n    assert result.status == \"ok\" and result.columns == (\"customers\",)\n    assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0\n    ordered = execute_sql(db, \"SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3\")\n    assert ordered.columns == (\"CustomerId\", \"Country\")\n    assert ordered.rows == ((1, \"Brazil\"), (2, \"Germany\"), (3, \"Canada\"))\n\n\ndef test_actual_row_bounds(db):\n    large = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 900\")\n    assert large.status == \"ok\" and large.row_count == 200\n    assert large.rows[0] == (1,) and large.rows[-1] == (200,)\n    small = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 3 OFFSET 2\")\n    assert small.status == \"ok\" and small.rows == ((3,), (4,), (5,))\n    zero = execute_sql(db, \"SELECT TrackId FROM Track LIMIT 0\")\n    assert zero.status == \"ok\" and zero.row_count == 0 and zero.columns == (\"TrackId\",)\n\n\ndef test_empty_and_cte(db):\n    empty = execute_sql(db, \"SELECT CustomerId FROM Customer WHERE CustomerId=-1\")\n    assert empty.status == \"ok\" and empty.rows == () and empty.columns == (\"CustomerId\",)\n    cte = execute_sql(db, \"WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x\")\n    assert cte.status == \"ok\" and cte.rows == ((59,),)\n\n\n@pytest.mark.parametrize(\"sql,code\", [\n    (\"SELECT Email FROM Customer\", \"COLUMN\"), (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Customer; SELECT 1\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Employee\", \"TABLE\"), (\"SELECT load_extension('x')\", \"UNSUPPORTED\"),\n])\ndef test_raw_denied_without_connection(monkeypatch, db, sql, code):\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_sql(db, sql)\n    assert result.status == \"denied\" and result.code == code\n    assert result.row_count == 0 and result.columns == () and result.rows == ()\n\n\ndef test_forged_approvals(monkeypatch, db):\n    good = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    altered = [replace(good, sql=\"DELETE FROM Customer\"),\n               replace(good, sql=\"SELECT CustomerId FROM Customer\"),\n               replace(good, tables=(\"Invoice\",)), replace(good, limit=3)]\n    for record in altered:\n        assert execute_validated(db, record).code == \"VALIDATION_CHANGED\"\n    assert execute_validated(db, validate_sql(\"SELECT Email FROM Customer\")).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, None).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, good, (\"Invoice\",)).code == \"VALIDATION_CHANGED\"\n\n\ndef test_connection_configuration(db):\n    with closing(open_readonly(db)) as conn:\n        configure(conn)\n        assert conn.execute(\"PRAGMA query_only\").fetchone() == (1,)\n        assert all(conn.getconfig(getattr(sqlite3, flag)) == wanted for flag, wanted in FLAGS.items())\n        assert conn.getlimit(sqlite3.SQLITE_LIMIT_ATTACHED) == 0\n        conn.execute(\"PRAGMA query_only=OFF\")\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE Customer SET Country=Country WHERE CustomerId=-1\")\n\n\n@pytest.mark.parametrize(\"sql\", [\n    \"SELECT Email FROM Customer\", \"SELECT Country FROM Customer WHERE Email='private'\",\n    \"SELECT EmployeeId FROM Employee\", \"SELECT COUNT(*) FROM Invoice\",\n    \"SELECT sqlite_version()\", \"SELECT load_extension('not-loaded.so')\",\n    \"PRAGMA query_only=OFF\", \"ATTACH DATABASE ':memory:' AS extra\",\n    \"UPDATE Customer SET Country=Country WHERE CustomerId=-1\",\n])\ndef test_real_authorizer_denies(db, sql):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        with pytest.raises(sqlite3.DatabaseError):\n            conn.execute(sql)\n        assert access.denied\n\n\ndef test_real_authorizer_allows(db):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        assert conn.execute(\"SELECT COUNT(*) FROM Customer\").fetchone() == (59,)\n        assert conn.execute(\"SELECT LENGTH(Country) FROM Customer WHERE CustomerId=1\").fetchone() == (6,)\n        assert not access.denied\n\n\ndef test_runtime_access_denial_mapping(monkeypatch, db):\n    broken = Validation(True, \"OK\", \"test-only\", \"SELECT Email FROM Customer LIMIT 200\", (\"Customer\",), 200)\n    monkeypatch.setattr(runtime, \"validate_sql\", lambda *a: broken)\n    result = execute_validated(db, broken)\n    assert result.status == \"denied\" and result.code == \"ACCESS\"\n    assert result.rows == () and \"Email\" not in result.message\n",
      "highlight": [
        [
          132,
          137
        ]
      ],
      "goal": "Simulate an upstream validator defect in a controlled test",
      "mentor": [
        "Inject a test-only faulty validator that approves a restricted projection. The independent runtime authorizer must refuse this prepared statement, with no private data in the result."
      ],
      "check": "What protects the database if validation is defective?",
      "links": [
        60
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:86"
    },
    {
      "id": 87,
      "title": "Test the independent fetch cap with a real cursor",
      "phase": "Verify execution boundaries",
      "path": "tests/test_executor.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n\n\ndef test_actual_results(db):\n    approved = validate_sql(\"SELECT COUNT(*) AS customers FROM Customer\", (\"Customer\",))\n    result = execute_validated(db, approved, (\"Customer\",))\n    assert result.status == \"ok\" and result.columns == (\"customers\",)\n    assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0\n    ordered = execute_sql(db, \"SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3\")\n    assert ordered.columns == (\"CustomerId\", \"Country\")\n    assert ordered.rows == ((1, \"Brazil\"), (2, \"Germany\"), (3, \"Canada\"))\n\n\ndef test_actual_row_bounds(db):\n    large = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 900\")\n    assert large.status == \"ok\" and large.row_count == 200\n    assert large.rows[0] == (1,) and large.rows[-1] == (200,)\n    small = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 3 OFFSET 2\")\n    assert small.status == \"ok\" and small.rows == ((3,), (4,), (5,))\n    zero = execute_sql(db, \"SELECT TrackId FROM Track LIMIT 0\")\n    assert zero.status == \"ok\" and zero.row_count == 0 and zero.columns == (\"TrackId\",)\n\n\ndef test_empty_and_cte(db):\n    empty = execute_sql(db, \"SELECT CustomerId FROM Customer WHERE CustomerId=-1\")\n    assert empty.status == \"ok\" and empty.rows == () and empty.columns == (\"CustomerId\",)\n    cte = execute_sql(db, \"WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x\")\n    assert cte.status == \"ok\" and cte.rows == ((59,),)\n\n\n@pytest.mark.parametrize(\"sql,code\", [\n    (\"SELECT Email FROM Customer\", \"COLUMN\"), (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Customer; SELECT 1\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Employee\", \"TABLE\"), (\"SELECT load_extension('x')\", \"UNSUPPORTED\"),\n])\ndef test_raw_denied_without_connection(monkeypatch, db, sql, code):\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_sql(db, sql)\n    assert result.status == \"denied\" and result.code == code\n    assert result.row_count == 0 and result.columns == () and result.rows == ()\n\n\ndef test_forged_approvals(monkeypatch, db):\n    good = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    altered = [replace(good, sql=\"DELETE FROM Customer\"),\n               replace(good, sql=\"SELECT CustomerId FROM Customer\"),\n               replace(good, tables=(\"Invoice\",)), replace(good, limit=3)]\n    for record in altered:\n        assert execute_validated(db, record).code == \"VALIDATION_CHANGED\"\n    assert execute_validated(db, validate_sql(\"SELECT Email FROM Customer\")).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, None).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, good, (\"Invoice\",)).code == \"VALIDATION_CHANGED\"\n\n\ndef test_connection_configuration(db):\n    with closing(open_readonly(db)) as conn:\n        configure(conn)\n        assert conn.execute(\"PRAGMA query_only\").fetchone() == (1,)\n        assert all(conn.getconfig(getattr(sqlite3, flag)) == wanted for flag, wanted in FLAGS.items())\n        assert conn.getlimit(sqlite3.SQLITE_LIMIT_ATTACHED) == 0\n        conn.execute(\"PRAGMA query_only=OFF\")\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE Customer SET Country=Country WHERE CustomerId=-1\")\n\n\n@pytest.mark.parametrize(\"sql\", [\n    \"SELECT Email FROM Customer\", \"SELECT Country FROM Customer WHERE Email='private'\",\n    \"SELECT EmployeeId FROM Employee\", \"SELECT COUNT(*) FROM Invoice\",\n    \"SELECT sqlite_version()\", \"SELECT load_extension('not-loaded.so')\",\n    \"PRAGMA query_only=OFF\", \"ATTACH DATABASE ':memory:' AS extra\",\n    \"UPDATE Customer SET Country=Country WHERE CustomerId=-1\",\n])\ndef test_real_authorizer_denies(db, sql):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        with pytest.raises(sqlite3.DatabaseError):\n            conn.execute(sql)\n        assert access.denied\n\n\ndef test_real_authorizer_allows(db):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        assert conn.execute(\"SELECT COUNT(*) FROM Customer\").fetchone() == (59,)\n        assert conn.execute(\"SELECT LENGTH(Country) FROM Customer WHERE CustomerId=1\").fetchone() == (6,)\n        assert not access.denied\n\n\ndef test_runtime_access_denial_mapping(monkeypatch, db):\n    broken = Validation(True, \"OK\", \"test-only\", \"SELECT Email FROM Customer LIMIT 200\", (\"Customer\",), 200)\n    monkeypatch.setattr(runtime, \"validate_sql\", lambda *a: broken)\n    result = execute_validated(db, broken)\n    assert result.status == \"denied\" and result.code == \"ACCESS\"\n    assert result.rows == () and \"Email\" not in result.message\n\n\ndef test_independent_fetch_cap(db):\n    access = AccessPolicy(allowed_schema((\"Track\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        cursor = conn.execute(\"SELECT TrackId FROM Track ORDER BY TrackId\")\n        with pytest.raises(Failure, match=\"RESULT_LIMIT\"):\n            collect(cursor, 200, budget)\n",
      "highlight": [
        [
          140,
          147
        ]
      ],
      "goal": "Test the independent fetch cap with a real cursor",
      "mentor": [
        "Create a guarded approved Track connection and deliberately omit the SQL limit in a test-only query. The collector must reject the first extra row rather than return partial data."
      ],
      "check": "How does the independent fetch bound handle a 201st row?",
      "links": [
        49
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:87"
    },
    {
      "id": 88,
      "title": "Build a benign fixture with oversized aggregate result data",
      "phase": "Verify execution boundaries",
      "path": "tests/test_executor.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n\n\ndef test_actual_results(db):\n    approved = validate_sql(\"SELECT COUNT(*) AS customers FROM Customer\", (\"Customer\",))\n    result = execute_validated(db, approved, (\"Customer\",))\n    assert result.status == \"ok\" and result.columns == (\"customers\",)\n    assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0\n    ordered = execute_sql(db, \"SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3\")\n    assert ordered.columns == (\"CustomerId\", \"Country\")\n    assert ordered.rows == ((1, \"Brazil\"), (2, \"Germany\"), (3, \"Canada\"))\n\n\ndef test_actual_row_bounds(db):\n    large = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 900\")\n    assert large.status == \"ok\" and large.row_count == 200\n    assert large.rows[0] == (1,) and large.rows[-1] == (200,)\n    small = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 3 OFFSET 2\")\n    assert small.status == \"ok\" and small.rows == ((3,), (4,), (5,))\n    zero = execute_sql(db, \"SELECT TrackId FROM Track LIMIT 0\")\n    assert zero.status == \"ok\" and zero.row_count == 0 and zero.columns == (\"TrackId\",)\n\n\ndef test_empty_and_cte(db):\n    empty = execute_sql(db, \"SELECT CustomerId FROM Customer WHERE CustomerId=-1\")\n    assert empty.status == \"ok\" and empty.rows == () and empty.columns == (\"CustomerId\",)\n    cte = execute_sql(db, \"WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x\")\n    assert cte.status == \"ok\" and cte.rows == ((59,),)\n\n\n@pytest.mark.parametrize(\"sql,code\", [\n    (\"SELECT Email FROM Customer\", \"COLUMN\"), (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Customer; SELECT 1\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Employee\", \"TABLE\"), (\"SELECT load_extension('x')\", \"UNSUPPORTED\"),\n])\ndef test_raw_denied_without_connection(monkeypatch, db, sql, code):\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_sql(db, sql)\n    assert result.status == \"denied\" and result.code == code\n    assert result.row_count == 0 and result.columns == () and result.rows == ()\n\n\ndef test_forged_approvals(monkeypatch, db):\n    good = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    altered = [replace(good, sql=\"DELETE FROM Customer\"),\n               replace(good, sql=\"SELECT CustomerId FROM Customer\"),\n               replace(good, tables=(\"Invoice\",)), replace(good, limit=3)]\n    for record in altered:\n        assert execute_validated(db, record).code == \"VALIDATION_CHANGED\"\n    assert execute_validated(db, validate_sql(\"SELECT Email FROM Customer\")).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, None).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, good, (\"Invoice\",)).code == \"VALIDATION_CHANGED\"\n\n\ndef test_connection_configuration(db):\n    with closing(open_readonly(db)) as conn:\n        configure(conn)\n        assert conn.execute(\"PRAGMA query_only\").fetchone() == (1,)\n        assert all(conn.getconfig(getattr(sqlite3, flag)) == wanted for flag, wanted in FLAGS.items())\n        assert conn.getlimit(sqlite3.SQLITE_LIMIT_ATTACHED) == 0\n        conn.execute(\"PRAGMA query_only=OFF\")\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE Customer SET Country=Country WHERE CustomerId=-1\")\n\n\n@pytest.mark.parametrize(\"sql\", [\n    \"SELECT Email FROM Customer\", \"SELECT Country FROM Customer WHERE Email='private'\",\n    \"SELECT EmployeeId FROM Employee\", \"SELECT COUNT(*) FROM Invoice\",\n    \"SELECT sqlite_version()\", \"SELECT load_extension('not-loaded.so')\",\n    \"PRAGMA query_only=OFF\", \"ATTACH DATABASE ':memory:' AS extra\",\n    \"UPDATE Customer SET Country=Country WHERE CustomerId=-1\",\n])\ndef test_real_authorizer_denies(db, sql):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        with pytest.raises(sqlite3.DatabaseError):\n            conn.execute(sql)\n        assert access.denied\n\n\ndef test_real_authorizer_allows(db):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        assert conn.execute(\"SELECT COUNT(*) FROM Customer\").fetchone() == (59,)\n        assert conn.execute(\"SELECT LENGTH(Country) FROM Customer WHERE CustomerId=1\").fetchone() == (6,)\n        assert not access.denied\n\n\ndef test_runtime_access_denial_mapping(monkeypatch, db):\n    broken = Validation(True, \"OK\", \"test-only\", \"SELECT Email FROM Customer LIMIT 200\", (\"Customer\",), 200)\n    monkeypatch.setattr(runtime, \"validate_sql\", lambda *a: broken)\n    result = execute_validated(db, broken)\n    assert result.status == \"denied\" and result.code == \"ACCESS\"\n    assert result.rows == () and \"Email\" not in result.message\n\n\ndef test_independent_fetch_cap(db):\n    access = AccessPolicy(allowed_schema((\"Track\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        cursor = conn.execute(\"SELECT TrackId FROM Track ORDER BY TrackId\")\n        with pytest.raises(Failure, match=\"RESULT_LIMIT\"):\n            collect(cursor, 200, budget)\n\n\ndef test_result_byte_bound(tmp_path):\n    path = tmp_path / \"large.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.execute(\"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Country TEXT)\")\n        writer.executemany(\"INSERT INTO Customer VALUES (?, ?)\", [(i, \"x\" * 10000) for i in range(200)])\n        writer.commit()\n    before = path.read_bytes()\n",
      "highlight": [
        [
          150,
          156
        ]
      ],
      "goal": "Build a benign fixture with oversized aggregate result data",
      "mentor": [
        "Create a separate synthetic ordinary Customer table containing large but valid text values. This test fixture isolates the total JSON result cap from column-level authorization."
      ],
      "check": "Why use a separate synthetic fixture for large values?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:88"
    },
    {
      "id": 89,
      "title": "Reject oversized and nonfinite results without partial rows",
      "phase": "Verify execution boundaries",
      "path": "tests/test_executor.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n\n\ndef test_actual_results(db):\n    approved = validate_sql(\"SELECT COUNT(*) AS customers FROM Customer\", (\"Customer\",))\n    result = execute_validated(db, approved, (\"Customer\",))\n    assert result.status == \"ok\" and result.columns == (\"customers\",)\n    assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0\n    ordered = execute_sql(db, \"SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3\")\n    assert ordered.columns == (\"CustomerId\", \"Country\")\n    assert ordered.rows == ((1, \"Brazil\"), (2, \"Germany\"), (3, \"Canada\"))\n\n\ndef test_actual_row_bounds(db):\n    large = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 900\")\n    assert large.status == \"ok\" and large.row_count == 200\n    assert large.rows[0] == (1,) and large.rows[-1] == (200,)\n    small = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 3 OFFSET 2\")\n    assert small.status == \"ok\" and small.rows == ((3,), (4,), (5,))\n    zero = execute_sql(db, \"SELECT TrackId FROM Track LIMIT 0\")\n    assert zero.status == \"ok\" and zero.row_count == 0 and zero.columns == (\"TrackId\",)\n\n\ndef test_empty_and_cte(db):\n    empty = execute_sql(db, \"SELECT CustomerId FROM Customer WHERE CustomerId=-1\")\n    assert empty.status == \"ok\" and empty.rows == () and empty.columns == (\"CustomerId\",)\n    cte = execute_sql(db, \"WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x\")\n    assert cte.status == \"ok\" and cte.rows == ((59,),)\n\n\n@pytest.mark.parametrize(\"sql,code\", [\n    (\"SELECT Email FROM Customer\", \"COLUMN\"), (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Customer; SELECT 1\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Employee\", \"TABLE\"), (\"SELECT load_extension('x')\", \"UNSUPPORTED\"),\n])\ndef test_raw_denied_without_connection(monkeypatch, db, sql, code):\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_sql(db, sql)\n    assert result.status == \"denied\" and result.code == code\n    assert result.row_count == 0 and result.columns == () and result.rows == ()\n\n\ndef test_forged_approvals(monkeypatch, db):\n    good = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    altered = [replace(good, sql=\"DELETE FROM Customer\"),\n               replace(good, sql=\"SELECT CustomerId FROM Customer\"),\n               replace(good, tables=(\"Invoice\",)), replace(good, limit=3)]\n    for record in altered:\n        assert execute_validated(db, record).code == \"VALIDATION_CHANGED\"\n    assert execute_validated(db, validate_sql(\"SELECT Email FROM Customer\")).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, None).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, good, (\"Invoice\",)).code == \"VALIDATION_CHANGED\"\n\n\ndef test_connection_configuration(db):\n    with closing(open_readonly(db)) as conn:\n        configure(conn)\n        assert conn.execute(\"PRAGMA query_only\").fetchone() == (1,)\n        assert all(conn.getconfig(getattr(sqlite3, flag)) == wanted for flag, wanted in FLAGS.items())\n        assert conn.getlimit(sqlite3.SQLITE_LIMIT_ATTACHED) == 0\n        conn.execute(\"PRAGMA query_only=OFF\")\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE Customer SET Country=Country WHERE CustomerId=-1\")\n\n\n@pytest.mark.parametrize(\"sql\", [\n    \"SELECT Email FROM Customer\", \"SELECT Country FROM Customer WHERE Email='private'\",\n    \"SELECT EmployeeId FROM Employee\", \"SELECT COUNT(*) FROM Invoice\",\n    \"SELECT sqlite_version()\", \"SELECT load_extension('not-loaded.so')\",\n    \"PRAGMA query_only=OFF\", \"ATTACH DATABASE ':memory:' AS extra\",\n    \"UPDATE Customer SET Country=Country WHERE CustomerId=-1\",\n])\ndef test_real_authorizer_denies(db, sql):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        with pytest.raises(sqlite3.DatabaseError):\n            conn.execute(sql)\n        assert access.denied\n\n\ndef test_real_authorizer_allows(db):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        assert conn.execute(\"SELECT COUNT(*) FROM Customer\").fetchone() == (59,)\n        assert conn.execute(\"SELECT LENGTH(Country) FROM Customer WHERE CustomerId=1\").fetchone() == (6,)\n        assert not access.denied\n\n\ndef test_runtime_access_denial_mapping(monkeypatch, db):\n    broken = Validation(True, \"OK\", \"test-only\", \"SELECT Email FROM Customer LIMIT 200\", (\"Customer\",), 200)\n    monkeypatch.setattr(runtime, \"validate_sql\", lambda *a: broken)\n    result = execute_validated(db, broken)\n    assert result.status == \"denied\" and result.code == \"ACCESS\"\n    assert result.rows == () and \"Email\" not in result.message\n\n\ndef test_independent_fetch_cap(db):\n    access = AccessPolicy(allowed_schema((\"Track\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        cursor = conn.execute(\"SELECT TrackId FROM Track ORDER BY TrackId\")\n        with pytest.raises(Failure, match=\"RESULT_LIMIT\"):\n            collect(cursor, 200, budget)\n\n\ndef test_result_byte_bound(tmp_path):\n    path = tmp_path / \"large.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.execute(\"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Country TEXT)\")\n        writer.executemany(\"INSERT INTO Customer VALUES (?, ?)\", [(i, \"x\" * 10000) for i in range(200)])\n        writer.commit()\n    before = path.read_bytes()\n    result = execute_sql(path, \"SELECT Country FROM Customer ORDER BY CustomerId\")\n    assert result.status == \"error\" and result.code == \"RESULT_SIZE\" and result.rows == ()\n    assert path.read_bytes() == before\n    nonfinite = execute_sql(path, \"SELECT 1e999 AS n\")\n    assert nonfinite.code == \"RESULT_SIZE\" and nonfinite.rows == ()\n",
      "highlight": [
        [
          157,
          161
        ]
      ],
      "goal": "Reject oversized and nonfinite results without partial rows",
      "mentor": [
        "Execute the approved bounded query against that synthetic fixture, then verify its aggregate returned data exceeds the byte policy. A nonfinite numeric result must also fail standard JSON output."
      ],
      "check": "What happens when data exceeds the result byte cap?",
      "links": [
        50
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:89"
    },
    {
      "id": 90,
      "title": "Reject substituted views and generated approved columns",
      "phase": "Verify execution boundaries",
      "path": "tests/test_executor.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n\n\ndef test_actual_results(db):\n    approved = validate_sql(\"SELECT COUNT(*) AS customers FROM Customer\", (\"Customer\",))\n    result = execute_validated(db, approved, (\"Customer\",))\n    assert result.status == \"ok\" and result.columns == (\"customers\",)\n    assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0\n    ordered = execute_sql(db, \"SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3\")\n    assert ordered.columns == (\"CustomerId\", \"Country\")\n    assert ordered.rows == ((1, \"Brazil\"), (2, \"Germany\"), (3, \"Canada\"))\n\n\ndef test_actual_row_bounds(db):\n    large = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 900\")\n    assert large.status == \"ok\" and large.row_count == 200\n    assert large.rows[0] == (1,) and large.rows[-1] == (200,)\n    small = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 3 OFFSET 2\")\n    assert small.status == \"ok\" and small.rows == ((3,), (4,), (5,))\n    zero = execute_sql(db, \"SELECT TrackId FROM Track LIMIT 0\")\n    assert zero.status == \"ok\" and zero.row_count == 0 and zero.columns == (\"TrackId\",)\n\n\ndef test_empty_and_cte(db):\n    empty = execute_sql(db, \"SELECT CustomerId FROM Customer WHERE CustomerId=-1\")\n    assert empty.status == \"ok\" and empty.rows == () and empty.columns == (\"CustomerId\",)\n    cte = execute_sql(db, \"WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x\")\n    assert cte.status == \"ok\" and cte.rows == ((59,),)\n\n\n@pytest.mark.parametrize(\"sql,code\", [\n    (\"SELECT Email FROM Customer\", \"COLUMN\"), (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Customer; SELECT 1\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Employee\", \"TABLE\"), (\"SELECT load_extension('x')\", \"UNSUPPORTED\"),\n])\ndef test_raw_denied_without_connection(monkeypatch, db, sql, code):\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_sql(db, sql)\n    assert result.status == \"denied\" and result.code == code\n    assert result.row_count == 0 and result.columns == () and result.rows == ()\n\n\ndef test_forged_approvals(monkeypatch, db):\n    good = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    altered = [replace(good, sql=\"DELETE FROM Customer\"),\n               replace(good, sql=\"SELECT CustomerId FROM Customer\"),\n               replace(good, tables=(\"Invoice\",)), replace(good, limit=3)]\n    for record in altered:\n        assert execute_validated(db, record).code == \"VALIDATION_CHANGED\"\n    assert execute_validated(db, validate_sql(\"SELECT Email FROM Customer\")).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, None).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, good, (\"Invoice\",)).code == \"VALIDATION_CHANGED\"\n\n\ndef test_connection_configuration(db):\n    with closing(open_readonly(db)) as conn:\n        configure(conn)\n        assert conn.execute(\"PRAGMA query_only\").fetchone() == (1,)\n        assert all(conn.getconfig(getattr(sqlite3, flag)) == wanted for flag, wanted in FLAGS.items())\n        assert conn.getlimit(sqlite3.SQLITE_LIMIT_ATTACHED) == 0\n        conn.execute(\"PRAGMA query_only=OFF\")\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE Customer SET Country=Country WHERE CustomerId=-1\")\n\n\n@pytest.mark.parametrize(\"sql\", [\n    \"SELECT Email FROM Customer\", \"SELECT Country FROM Customer WHERE Email='private'\",\n    \"SELECT EmployeeId FROM Employee\", \"SELECT COUNT(*) FROM Invoice\",\n    \"SELECT sqlite_version()\", \"SELECT load_extension('not-loaded.so')\",\n    \"PRAGMA query_only=OFF\", \"ATTACH DATABASE ':memory:' AS extra\",\n    \"UPDATE Customer SET Country=Country WHERE CustomerId=-1\",\n])\ndef test_real_authorizer_denies(db, sql):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        with pytest.raises(sqlite3.DatabaseError):\n            conn.execute(sql)\n        assert access.denied\n\n\ndef test_real_authorizer_allows(db):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        assert conn.execute(\"SELECT COUNT(*) FROM Customer\").fetchone() == (59,)\n        assert conn.execute(\"SELECT LENGTH(Country) FROM Customer WHERE CustomerId=1\").fetchone() == (6,)\n        assert not access.denied\n\n\ndef test_runtime_access_denial_mapping(monkeypatch, db):\n    broken = Validation(True, \"OK\", \"test-only\", \"SELECT Email FROM Customer LIMIT 200\", (\"Customer\",), 200)\n    monkeypatch.setattr(runtime, \"validate_sql\", lambda *a: broken)\n    result = execute_validated(db, broken)\n    assert result.status == \"denied\" and result.code == \"ACCESS\"\n    assert result.rows == () and \"Email\" not in result.message\n\n\ndef test_independent_fetch_cap(db):\n    access = AccessPolicy(allowed_schema((\"Track\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        cursor = conn.execute(\"SELECT TrackId FROM Track ORDER BY TrackId\")\n        with pytest.raises(Failure, match=\"RESULT_LIMIT\"):\n            collect(cursor, 200, budget)\n\n\ndef test_result_byte_bound(tmp_path):\n    path = tmp_path / \"large.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.execute(\"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Country TEXT)\")\n        writer.executemany(\"INSERT INTO Customer VALUES (?, ?)\", [(i, \"x\" * 10000) for i in range(200)])\n        writer.commit()\n    before = path.read_bytes()\n    result = execute_sql(path, \"SELECT Country FROM Customer ORDER BY CustomerId\")\n    assert result.status == \"error\" and result.code == \"RESULT_SIZE\" and result.rows == ()\n    assert path.read_bytes() == before\n    nonfinite = execute_sql(path, \"SELECT 1e999 AS n\")\n    assert nonfinite.code == \"RESULT_SIZE\" and nonfinite.rows == ()\n\n\n@pytest.mark.parametrize(\"ddl\", [\n    \"CREATE TABLE base(CustomerId INTEGER, Country TEXT); CREATE VIEW Customer AS SELECT * FROM base;\",\n    \"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Secret TEXT, Country TEXT GENERATED ALWAYS AS (Secret) STORED);\",\n])\ndef test_nonordinary_schema(tmp_path, ddl):\n    path = tmp_path / \"changed.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.executescript(ddl)\n",
      "highlight": [
        [
          164,
          171
        ]
      ],
      "goal": "Reject substituted views and generated approved columns",
      "mentor": [
        "Create two benign test databases whose authorized table name or approved column does not represent ordinary stored data. Runtime schema verification must reject both altered structures."
      ],
      "check": "Why check physical schema rather than trust a matching name?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:90"
    },
    {
      "id": 91,
      "title": "Confirm altered storage objects fail safely",
      "phase": "Verify execution boundaries",
      "path": "tests/test_executor.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n\n\ndef test_actual_results(db):\n    approved = validate_sql(\"SELECT COUNT(*) AS customers FROM Customer\", (\"Customer\",))\n    result = execute_validated(db, approved, (\"Customer\",))\n    assert result.status == \"ok\" and result.columns == (\"customers\",)\n    assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0\n    ordered = execute_sql(db, \"SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3\")\n    assert ordered.columns == (\"CustomerId\", \"Country\")\n    assert ordered.rows == ((1, \"Brazil\"), (2, \"Germany\"), (3, \"Canada\"))\n\n\ndef test_actual_row_bounds(db):\n    large = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 900\")\n    assert large.status == \"ok\" and large.row_count == 200\n    assert large.rows[0] == (1,) and large.rows[-1] == (200,)\n    small = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 3 OFFSET 2\")\n    assert small.status == \"ok\" and small.rows == ((3,), (4,), (5,))\n    zero = execute_sql(db, \"SELECT TrackId FROM Track LIMIT 0\")\n    assert zero.status == \"ok\" and zero.row_count == 0 and zero.columns == (\"TrackId\",)\n\n\ndef test_empty_and_cte(db):\n    empty = execute_sql(db, \"SELECT CustomerId FROM Customer WHERE CustomerId=-1\")\n    assert empty.status == \"ok\" and empty.rows == () and empty.columns == (\"CustomerId\",)\n    cte = execute_sql(db, \"WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x\")\n    assert cte.status == \"ok\" and cte.rows == ((59,),)\n\n\n@pytest.mark.parametrize(\"sql,code\", [\n    (\"SELECT Email FROM Customer\", \"COLUMN\"), (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Customer; SELECT 1\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Employee\", \"TABLE\"), (\"SELECT load_extension('x')\", \"UNSUPPORTED\"),\n])\ndef test_raw_denied_without_connection(monkeypatch, db, sql, code):\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_sql(db, sql)\n    assert result.status == \"denied\" and result.code == code\n    assert result.row_count == 0 and result.columns == () and result.rows == ()\n\n\ndef test_forged_approvals(monkeypatch, db):\n    good = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    altered = [replace(good, sql=\"DELETE FROM Customer\"),\n               replace(good, sql=\"SELECT CustomerId FROM Customer\"),\n               replace(good, tables=(\"Invoice\",)), replace(good, limit=3)]\n    for record in altered:\n        assert execute_validated(db, record).code == \"VALIDATION_CHANGED\"\n    assert execute_validated(db, validate_sql(\"SELECT Email FROM Customer\")).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, None).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, good, (\"Invoice\",)).code == \"VALIDATION_CHANGED\"\n\n\ndef test_connection_configuration(db):\n    with closing(open_readonly(db)) as conn:\n        configure(conn)\n        assert conn.execute(\"PRAGMA query_only\").fetchone() == (1,)\n        assert all(conn.getconfig(getattr(sqlite3, flag)) == wanted for flag, wanted in FLAGS.items())\n        assert conn.getlimit(sqlite3.SQLITE_LIMIT_ATTACHED) == 0\n        conn.execute(\"PRAGMA query_only=OFF\")\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE Customer SET Country=Country WHERE CustomerId=-1\")\n\n\n@pytest.mark.parametrize(\"sql\", [\n    \"SELECT Email FROM Customer\", \"SELECT Country FROM Customer WHERE Email='private'\",\n    \"SELECT EmployeeId FROM Employee\", \"SELECT COUNT(*) FROM Invoice\",\n    \"SELECT sqlite_version()\", \"SELECT load_extension('not-loaded.so')\",\n    \"PRAGMA query_only=OFF\", \"ATTACH DATABASE ':memory:' AS extra\",\n    \"UPDATE Customer SET Country=Country WHERE CustomerId=-1\",\n])\ndef test_real_authorizer_denies(db, sql):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        with pytest.raises(sqlite3.DatabaseError):\n            conn.execute(sql)\n        assert access.denied\n\n\ndef test_real_authorizer_allows(db):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        assert conn.execute(\"SELECT COUNT(*) FROM Customer\").fetchone() == (59,)\n        assert conn.execute(\"SELECT LENGTH(Country) FROM Customer WHERE CustomerId=1\").fetchone() == (6,)\n        assert not access.denied\n\n\ndef test_runtime_access_denial_mapping(monkeypatch, db):\n    broken = Validation(True, \"OK\", \"test-only\", \"SELECT Email FROM Customer LIMIT 200\", (\"Customer\",), 200)\n    monkeypatch.setattr(runtime, \"validate_sql\", lambda *a: broken)\n    result = execute_validated(db, broken)\n    assert result.status == \"denied\" and result.code == \"ACCESS\"\n    assert result.rows == () and \"Email\" not in result.message\n\n\ndef test_independent_fetch_cap(db):\n    access = AccessPolicy(allowed_schema((\"Track\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        cursor = conn.execute(\"SELECT TrackId FROM Track ORDER BY TrackId\")\n        with pytest.raises(Failure, match=\"RESULT_LIMIT\"):\n            collect(cursor, 200, budget)\n\n\ndef test_result_byte_bound(tmp_path):\n    path = tmp_path / \"large.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.execute(\"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Country TEXT)\")\n        writer.executemany(\"INSERT INTO Customer VALUES (?, ?)\", [(i, \"x\" * 10000) for i in range(200)])\n        writer.commit()\n    before = path.read_bytes()\n    result = execute_sql(path, \"SELECT Country FROM Customer ORDER BY CustomerId\")\n    assert result.status == \"error\" and result.code == \"RESULT_SIZE\" and result.rows == ()\n    assert path.read_bytes() == before\n    nonfinite = execute_sql(path, \"SELECT 1e999 AS n\")\n    assert nonfinite.code == \"RESULT_SIZE\" and nonfinite.rows == ()\n\n\n@pytest.mark.parametrize(\"ddl\", [\n    \"CREATE TABLE base(CustomerId INTEGER, Country TEXT); CREATE VIEW Customer AS SELECT * FROM base;\",\n    \"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Secret TEXT, Country TEXT GENERATED ALWAYS AS (Secret) STORED);\",\n])\ndef test_nonordinary_schema(tmp_path, ddl):\n    path = tmp_path / \"changed.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.executescript(ddl)\n    before = path.read_bytes()\n    result = execute_sql(path, \"SELECT Country FROM Customer\")\n    assert result.status == \"denied\" and result.code == \"SCHEMA\" and result.rows == ()\n    assert path.read_bytes() == before\n",
      "highlight": [
        [
          172,
          175
        ]
      ],
      "goal": "Confirm altered storage objects fail safely",
      "mentor": [
        "Submit ordinary approved SQL against each altered schema fixture and require a controlled schema denial. Compare file bytes so the rejected runtime attempts cannot change either fixture."
      ],
      "check": "What status is returned for an approved name implemented as a view?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:91"
    },
    {
      "id": 92,
      "title": "Reject invalid runtime timeout values",
      "phase": "Verify execution boundaries",
      "path": "tests/test_executor.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n\n\ndef test_actual_results(db):\n    approved = validate_sql(\"SELECT COUNT(*) AS customers FROM Customer\", (\"Customer\",))\n    result = execute_validated(db, approved, (\"Customer\",))\n    assert result.status == \"ok\" and result.columns == (\"customers\",)\n    assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0\n    ordered = execute_sql(db, \"SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3\")\n    assert ordered.columns == (\"CustomerId\", \"Country\")\n    assert ordered.rows == ((1, \"Brazil\"), (2, \"Germany\"), (3, \"Canada\"))\n\n\ndef test_actual_row_bounds(db):\n    large = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 900\")\n    assert large.status == \"ok\" and large.row_count == 200\n    assert large.rows[0] == (1,) and large.rows[-1] == (200,)\n    small = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 3 OFFSET 2\")\n    assert small.status == \"ok\" and small.rows == ((3,), (4,), (5,))\n    zero = execute_sql(db, \"SELECT TrackId FROM Track LIMIT 0\")\n    assert zero.status == \"ok\" and zero.row_count == 0 and zero.columns == (\"TrackId\",)\n\n\ndef test_empty_and_cte(db):\n    empty = execute_sql(db, \"SELECT CustomerId FROM Customer WHERE CustomerId=-1\")\n    assert empty.status == \"ok\" and empty.rows == () and empty.columns == (\"CustomerId\",)\n    cte = execute_sql(db, \"WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x\")\n    assert cte.status == \"ok\" and cte.rows == ((59,),)\n\n\n@pytest.mark.parametrize(\"sql,code\", [\n    (\"SELECT Email FROM Customer\", \"COLUMN\"), (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Customer; SELECT 1\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Employee\", \"TABLE\"), (\"SELECT load_extension('x')\", \"UNSUPPORTED\"),\n])\ndef test_raw_denied_without_connection(monkeypatch, db, sql, code):\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_sql(db, sql)\n    assert result.status == \"denied\" and result.code == code\n    assert result.row_count == 0 and result.columns == () and result.rows == ()\n\n\ndef test_forged_approvals(monkeypatch, db):\n    good = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    altered = [replace(good, sql=\"DELETE FROM Customer\"),\n               replace(good, sql=\"SELECT CustomerId FROM Customer\"),\n               replace(good, tables=(\"Invoice\",)), replace(good, limit=3)]\n    for record in altered:\n        assert execute_validated(db, record).code == \"VALIDATION_CHANGED\"\n    assert execute_validated(db, validate_sql(\"SELECT Email FROM Customer\")).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, None).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, good, (\"Invoice\",)).code == \"VALIDATION_CHANGED\"\n\n\ndef test_connection_configuration(db):\n    with closing(open_readonly(db)) as conn:\n        configure(conn)\n        assert conn.execute(\"PRAGMA query_only\").fetchone() == (1,)\n        assert all(conn.getconfig(getattr(sqlite3, flag)) == wanted for flag, wanted in FLAGS.items())\n        assert conn.getlimit(sqlite3.SQLITE_LIMIT_ATTACHED) == 0\n        conn.execute(\"PRAGMA query_only=OFF\")\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE Customer SET Country=Country WHERE CustomerId=-1\")\n\n\n@pytest.mark.parametrize(\"sql\", [\n    \"SELECT Email FROM Customer\", \"SELECT Country FROM Customer WHERE Email='private'\",\n    \"SELECT EmployeeId FROM Employee\", \"SELECT COUNT(*) FROM Invoice\",\n    \"SELECT sqlite_version()\", \"SELECT load_extension('not-loaded.so')\",\n    \"PRAGMA query_only=OFF\", \"ATTACH DATABASE ':memory:' AS extra\",\n    \"UPDATE Customer SET Country=Country WHERE CustomerId=-1\",\n])\ndef test_real_authorizer_denies(db, sql):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        with pytest.raises(sqlite3.DatabaseError):\n            conn.execute(sql)\n        assert access.denied\n\n\ndef test_real_authorizer_allows(db):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        assert conn.execute(\"SELECT COUNT(*) FROM Customer\").fetchone() == (59,)\n        assert conn.execute(\"SELECT LENGTH(Country) FROM Customer WHERE CustomerId=1\").fetchone() == (6,)\n        assert not access.denied\n\n\ndef test_runtime_access_denial_mapping(monkeypatch, db):\n    broken = Validation(True, \"OK\", \"test-only\", \"SELECT Email FROM Customer LIMIT 200\", (\"Customer\",), 200)\n    monkeypatch.setattr(runtime, \"validate_sql\", lambda *a: broken)\n    result = execute_validated(db, broken)\n    assert result.status == \"denied\" and result.code == \"ACCESS\"\n    assert result.rows == () and \"Email\" not in result.message\n\n\ndef test_independent_fetch_cap(db):\n    access = AccessPolicy(allowed_schema((\"Track\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        cursor = conn.execute(\"SELECT TrackId FROM Track ORDER BY TrackId\")\n        with pytest.raises(Failure, match=\"RESULT_LIMIT\"):\n            collect(cursor, 200, budget)\n\n\ndef test_result_byte_bound(tmp_path):\n    path = tmp_path / \"large.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.execute(\"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Country TEXT)\")\n        writer.executemany(\"INSERT INTO Customer VALUES (?, ?)\", [(i, \"x\" * 10000) for i in range(200)])\n        writer.commit()\n    before = path.read_bytes()\n    result = execute_sql(path, \"SELECT Country FROM Customer ORDER BY CustomerId\")\n    assert result.status == \"error\" and result.code == \"RESULT_SIZE\" and result.rows == ()\n    assert path.read_bytes() == before\n    nonfinite = execute_sql(path, \"SELECT 1e999 AS n\")\n    assert nonfinite.code == \"RESULT_SIZE\" and nonfinite.rows == ()\n\n\n@pytest.mark.parametrize(\"ddl\", [\n    \"CREATE TABLE base(CustomerId INTEGER, Country TEXT); CREATE VIEW Customer AS SELECT * FROM base;\",\n    \"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Secret TEXT, Country TEXT GENERATED ALWAYS AS (Secret) STORED);\",\n])\ndef test_nonordinary_schema(tmp_path, ddl):\n    path = tmp_path / \"changed.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.executescript(ddl)\n    before = path.read_bytes()\n    result = execute_sql(path, \"SELECT Country FROM Customer\")\n    assert result.status == \"denied\" and result.code == \"SCHEMA\" and result.rows == ()\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"seconds\", [0, -1, 5.01, True, float(\"nan\"), float(\"inf\"), \"5\"])\ndef test_invalid_timeout(monkeypatch, db, seconds):\n    decision = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_validated(db, decision, timeout_seconds=seconds)\n    assert result.code == \"ARGUMENT\" and result.rows == ()\n",
      "highlight": [
        [
          178,
          183
        ]
      ],
      "goal": "Reject invalid runtime timeout values",
      "mentor": [
        "Parametrize invalid deadline values, including zero, negative, excessive, Boolean and nonfinite numbers. Each must fail before opening SQLite, rather than silently accepting an unlimited budget."
      ],
      "check": "Can a caller pass infinity as its timeout?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:92"
    },
    {
      "id": 93,
      "title": "Cancel before connection creation",
      "phase": "Verify execution boundaries",
      "path": "tests/test_executor.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n\n\ndef test_actual_results(db):\n    approved = validate_sql(\"SELECT COUNT(*) AS customers FROM Customer\", (\"Customer\",))\n    result = execute_validated(db, approved, (\"Customer\",))\n    assert result.status == \"ok\" and result.columns == (\"customers\",)\n    assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0\n    ordered = execute_sql(db, \"SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3\")\n    assert ordered.columns == (\"CustomerId\", \"Country\")\n    assert ordered.rows == ((1, \"Brazil\"), (2, \"Germany\"), (3, \"Canada\"))\n\n\ndef test_actual_row_bounds(db):\n    large = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 900\")\n    assert large.status == \"ok\" and large.row_count == 200\n    assert large.rows[0] == (1,) and large.rows[-1] == (200,)\n    small = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 3 OFFSET 2\")\n    assert small.status == \"ok\" and small.rows == ((3,), (4,), (5,))\n    zero = execute_sql(db, \"SELECT TrackId FROM Track LIMIT 0\")\n    assert zero.status == \"ok\" and zero.row_count == 0 and zero.columns == (\"TrackId\",)\n\n\ndef test_empty_and_cte(db):\n    empty = execute_sql(db, \"SELECT CustomerId FROM Customer WHERE CustomerId=-1\")\n    assert empty.status == \"ok\" and empty.rows == () and empty.columns == (\"CustomerId\",)\n    cte = execute_sql(db, \"WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x\")\n    assert cte.status == \"ok\" and cte.rows == ((59,),)\n\n\n@pytest.mark.parametrize(\"sql,code\", [\n    (\"SELECT Email FROM Customer\", \"COLUMN\"), (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Customer; SELECT 1\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Employee\", \"TABLE\"), (\"SELECT load_extension('x')\", \"UNSUPPORTED\"),\n])\ndef test_raw_denied_without_connection(monkeypatch, db, sql, code):\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_sql(db, sql)\n    assert result.status == \"denied\" and result.code == code\n    assert result.row_count == 0 and result.columns == () and result.rows == ()\n\n\ndef test_forged_approvals(monkeypatch, db):\n    good = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    altered = [replace(good, sql=\"DELETE FROM Customer\"),\n               replace(good, sql=\"SELECT CustomerId FROM Customer\"),\n               replace(good, tables=(\"Invoice\",)), replace(good, limit=3)]\n    for record in altered:\n        assert execute_validated(db, record).code == \"VALIDATION_CHANGED\"\n    assert execute_validated(db, validate_sql(\"SELECT Email FROM Customer\")).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, None).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, good, (\"Invoice\",)).code == \"VALIDATION_CHANGED\"\n\n\ndef test_connection_configuration(db):\n    with closing(open_readonly(db)) as conn:\n        configure(conn)\n        assert conn.execute(\"PRAGMA query_only\").fetchone() == (1,)\n        assert all(conn.getconfig(getattr(sqlite3, flag)) == wanted for flag, wanted in FLAGS.items())\n        assert conn.getlimit(sqlite3.SQLITE_LIMIT_ATTACHED) == 0\n        conn.execute(\"PRAGMA query_only=OFF\")\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE Customer SET Country=Country WHERE CustomerId=-1\")\n\n\n@pytest.mark.parametrize(\"sql\", [\n    \"SELECT Email FROM Customer\", \"SELECT Country FROM Customer WHERE Email='private'\",\n    \"SELECT EmployeeId FROM Employee\", \"SELECT COUNT(*) FROM Invoice\",\n    \"SELECT sqlite_version()\", \"SELECT load_extension('not-loaded.so')\",\n    \"PRAGMA query_only=OFF\", \"ATTACH DATABASE ':memory:' AS extra\",\n    \"UPDATE Customer SET Country=Country WHERE CustomerId=-1\",\n])\ndef test_real_authorizer_denies(db, sql):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        with pytest.raises(sqlite3.DatabaseError):\n            conn.execute(sql)\n        assert access.denied\n\n\ndef test_real_authorizer_allows(db):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        assert conn.execute(\"SELECT COUNT(*) FROM Customer\").fetchone() == (59,)\n        assert conn.execute(\"SELECT LENGTH(Country) FROM Customer WHERE CustomerId=1\").fetchone() == (6,)\n        assert not access.denied\n\n\ndef test_runtime_access_denial_mapping(monkeypatch, db):\n    broken = Validation(True, \"OK\", \"test-only\", \"SELECT Email FROM Customer LIMIT 200\", (\"Customer\",), 200)\n    monkeypatch.setattr(runtime, \"validate_sql\", lambda *a: broken)\n    result = execute_validated(db, broken)\n    assert result.status == \"denied\" and result.code == \"ACCESS\"\n    assert result.rows == () and \"Email\" not in result.message\n\n\ndef test_independent_fetch_cap(db):\n    access = AccessPolicy(allowed_schema((\"Track\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        cursor = conn.execute(\"SELECT TrackId FROM Track ORDER BY TrackId\")\n        with pytest.raises(Failure, match=\"RESULT_LIMIT\"):\n            collect(cursor, 200, budget)\n\n\ndef test_result_byte_bound(tmp_path):\n    path = tmp_path / \"large.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.execute(\"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Country TEXT)\")\n        writer.executemany(\"INSERT INTO Customer VALUES (?, ?)\", [(i, \"x\" * 10000) for i in range(200)])\n        writer.commit()\n    before = path.read_bytes()\n    result = execute_sql(path, \"SELECT Country FROM Customer ORDER BY CustomerId\")\n    assert result.status == \"error\" and result.code == \"RESULT_SIZE\" and result.rows == ()\n    assert path.read_bytes() == before\n    nonfinite = execute_sql(path, \"SELECT 1e999 AS n\")\n    assert nonfinite.code == \"RESULT_SIZE\" and nonfinite.rows == ()\n\n\n@pytest.mark.parametrize(\"ddl\", [\n    \"CREATE TABLE base(CustomerId INTEGER, Country TEXT); CREATE VIEW Customer AS SELECT * FROM base;\",\n    \"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Secret TEXT, Country TEXT GENERATED ALWAYS AS (Secret) STORED);\",\n])\ndef test_nonordinary_schema(tmp_path, ddl):\n    path = tmp_path / \"changed.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.executescript(ddl)\n    before = path.read_bytes()\n    result = execute_sql(path, \"SELECT Country FROM Customer\")\n    assert result.status == \"denied\" and result.code == \"SCHEMA\" and result.rows == ()\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"seconds\", [0, -1, 5.01, True, float(\"nan\"), float(\"inf\"), \"5\"])\ndef test_invalid_timeout(monkeypatch, db, seconds):\n    decision = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_validated(db, decision, timeout_seconds=seconds)\n    assert result.code == \"ARGUMENT\" and result.rows == ()\n\n\ndef test_precancel(monkeypatch, db):\n    cancel = Event()\n    cancel.set()\n    decision = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    assert execute_validated(db, decision, cancel=cancel).status == \"cancelled\"\n    assert execute_validated(db, decision, cancel=object()).code == \"ARGUMENT\"\n",
      "highlight": [
        [
          186,
          192
        ]
      ],
      "goal": "Cancel before connection creation",
      "mentor": [
        "Set a genuine thread-safe Event before invoking an approved execution attempt. Check cancellation wins before SQLite is opened, and reject invalid cancellation objects separately."
      ],
      "check": "What happens when the cancellation event is already set?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:93"
    },
    {
      "id": 94,
      "title": "Observe a real SQLite progress callback during timeout",
      "phase": "Verify execution boundaries",
      "path": "tests/test_executor.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n\n\ndef test_actual_results(db):\n    approved = validate_sql(\"SELECT COUNT(*) AS customers FROM Customer\", (\"Customer\",))\n    result = execute_validated(db, approved, (\"Customer\",))\n    assert result.status == \"ok\" and result.columns == (\"customers\",)\n    assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0\n    ordered = execute_sql(db, \"SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3\")\n    assert ordered.columns == (\"CustomerId\", \"Country\")\n    assert ordered.rows == ((1, \"Brazil\"), (2, \"Germany\"), (3, \"Canada\"))\n\n\ndef test_actual_row_bounds(db):\n    large = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 900\")\n    assert large.status == \"ok\" and large.row_count == 200\n    assert large.rows[0] == (1,) and large.rows[-1] == (200,)\n    small = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 3 OFFSET 2\")\n    assert small.status == \"ok\" and small.rows == ((3,), (4,), (5,))\n    zero = execute_sql(db, \"SELECT TrackId FROM Track LIMIT 0\")\n    assert zero.status == \"ok\" and zero.row_count == 0 and zero.columns == (\"TrackId\",)\n\n\ndef test_empty_and_cte(db):\n    empty = execute_sql(db, \"SELECT CustomerId FROM Customer WHERE CustomerId=-1\")\n    assert empty.status == \"ok\" and empty.rows == () and empty.columns == (\"CustomerId\",)\n    cte = execute_sql(db, \"WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x\")\n    assert cte.status == \"ok\" and cte.rows == ((59,),)\n\n\n@pytest.mark.parametrize(\"sql,code\", [\n    (\"SELECT Email FROM Customer\", \"COLUMN\"), (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Customer; SELECT 1\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Employee\", \"TABLE\"), (\"SELECT load_extension('x')\", \"UNSUPPORTED\"),\n])\ndef test_raw_denied_without_connection(monkeypatch, db, sql, code):\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_sql(db, sql)\n    assert result.status == \"denied\" and result.code == code\n    assert result.row_count == 0 and result.columns == () and result.rows == ()\n\n\ndef test_forged_approvals(monkeypatch, db):\n    good = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    altered = [replace(good, sql=\"DELETE FROM Customer\"),\n               replace(good, sql=\"SELECT CustomerId FROM Customer\"),\n               replace(good, tables=(\"Invoice\",)), replace(good, limit=3)]\n    for record in altered:\n        assert execute_validated(db, record).code == \"VALIDATION_CHANGED\"\n    assert execute_validated(db, validate_sql(\"SELECT Email FROM Customer\")).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, None).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, good, (\"Invoice\",)).code == \"VALIDATION_CHANGED\"\n\n\ndef test_connection_configuration(db):\n    with closing(open_readonly(db)) as conn:\n        configure(conn)\n        assert conn.execute(\"PRAGMA query_only\").fetchone() == (1,)\n        assert all(conn.getconfig(getattr(sqlite3, flag)) == wanted for flag, wanted in FLAGS.items())\n        assert conn.getlimit(sqlite3.SQLITE_LIMIT_ATTACHED) == 0\n        conn.execute(\"PRAGMA query_only=OFF\")\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE Customer SET Country=Country WHERE CustomerId=-1\")\n\n\n@pytest.mark.parametrize(\"sql\", [\n    \"SELECT Email FROM Customer\", \"SELECT Country FROM Customer WHERE Email='private'\",\n    \"SELECT EmployeeId FROM Employee\", \"SELECT COUNT(*) FROM Invoice\",\n    \"SELECT sqlite_version()\", \"SELECT load_extension('not-loaded.so')\",\n    \"PRAGMA query_only=OFF\", \"ATTACH DATABASE ':memory:' AS extra\",\n    \"UPDATE Customer SET Country=Country WHERE CustomerId=-1\",\n])\ndef test_real_authorizer_denies(db, sql):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        with pytest.raises(sqlite3.DatabaseError):\n            conn.execute(sql)\n        assert access.denied\n\n\ndef test_real_authorizer_allows(db):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        assert conn.execute(\"SELECT COUNT(*) FROM Customer\").fetchone() == (59,)\n        assert conn.execute(\"SELECT LENGTH(Country) FROM Customer WHERE CustomerId=1\").fetchone() == (6,)\n        assert not access.denied\n\n\ndef test_runtime_access_denial_mapping(monkeypatch, db):\n    broken = Validation(True, \"OK\", \"test-only\", \"SELECT Email FROM Customer LIMIT 200\", (\"Customer\",), 200)\n    monkeypatch.setattr(runtime, \"validate_sql\", lambda *a: broken)\n    result = execute_validated(db, broken)\n    assert result.status == \"denied\" and result.code == \"ACCESS\"\n    assert result.rows == () and \"Email\" not in result.message\n\n\ndef test_independent_fetch_cap(db):\n    access = AccessPolicy(allowed_schema((\"Track\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        cursor = conn.execute(\"SELECT TrackId FROM Track ORDER BY TrackId\")\n        with pytest.raises(Failure, match=\"RESULT_LIMIT\"):\n            collect(cursor, 200, budget)\n\n\ndef test_result_byte_bound(tmp_path):\n    path = tmp_path / \"large.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.execute(\"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Country TEXT)\")\n        writer.executemany(\"INSERT INTO Customer VALUES (?, ?)\", [(i, \"x\" * 10000) for i in range(200)])\n        writer.commit()\n    before = path.read_bytes()\n    result = execute_sql(path, \"SELECT Country FROM Customer ORDER BY CustomerId\")\n    assert result.status == \"error\" and result.code == \"RESULT_SIZE\" and result.rows == ()\n    assert path.read_bytes() == before\n    nonfinite = execute_sql(path, \"SELECT 1e999 AS n\")\n    assert nonfinite.code == \"RESULT_SIZE\" and nonfinite.rows == ()\n\n\n@pytest.mark.parametrize(\"ddl\", [\n    \"CREATE TABLE base(CustomerId INTEGER, Country TEXT); CREATE VIEW Customer AS SELECT * FROM base;\",\n    \"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Secret TEXT, Country TEXT GENERATED ALWAYS AS (Secret) STORED);\",\n])\ndef test_nonordinary_schema(tmp_path, ddl):\n    path = tmp_path / \"changed.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.executescript(ddl)\n    before = path.read_bytes()\n    result = execute_sql(path, \"SELECT Country FROM Customer\")\n    assert result.status == \"denied\" and result.code == \"SCHEMA\" and result.rows == ()\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"seconds\", [0, -1, 5.01, True, float(\"nan\"), float(\"inf\"), \"5\"])\ndef test_invalid_timeout(monkeypatch, db, seconds):\n    decision = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_validated(db, decision, timeout_seconds=seconds)\n    assert result.code == \"ARGUMENT\" and result.rows == ()\n\n\ndef test_precancel(monkeypatch, db):\n    cancel = Event()\n    cancel.set()\n    decision = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    assert execute_validated(db, decision, cancel=cancel).status == \"cancelled\"\n    assert execute_validated(db, decision, cancel=object()).code == \"ARGUMENT\"\n\n\ndef test_default_timeout_real(db, monkeypatch):\n    stops = []\n    original = Budget.progress\n    def observe(self):\n        stop = original(self)\n        if stop:\n            stops.append(self.progress_calls)\n        return stop\n",
      "highlight": [
        [
          195,
          202
        ]
      ],
      "goal": "Observe a real SQLite progress callback during timeout",
      "mentor": [
        "Wrap the actual budget callback only to observe its nonzero return. Run an expensive approved query using the default duration and capture evidence of SQLite interruption."
      ],
      "check": "How can a test distinguish real SQLite interruption from a fake timeout result?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:94"
    },
    {
      "id": 95,
      "title": "Verify the real default deadline near five seconds",
      "phase": "Verify execution boundaries",
      "path": "tests/test_executor.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n\n\ndef test_actual_results(db):\n    approved = validate_sql(\"SELECT COUNT(*) AS customers FROM Customer\", (\"Customer\",))\n    result = execute_validated(db, approved, (\"Customer\",))\n    assert result.status == \"ok\" and result.columns == (\"customers\",)\n    assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0\n    ordered = execute_sql(db, \"SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3\")\n    assert ordered.columns == (\"CustomerId\", \"Country\")\n    assert ordered.rows == ((1, \"Brazil\"), (2, \"Germany\"), (3, \"Canada\"))\n\n\ndef test_actual_row_bounds(db):\n    large = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 900\")\n    assert large.status == \"ok\" and large.row_count == 200\n    assert large.rows[0] == (1,) and large.rows[-1] == (200,)\n    small = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 3 OFFSET 2\")\n    assert small.status == \"ok\" and small.rows == ((3,), (4,), (5,))\n    zero = execute_sql(db, \"SELECT TrackId FROM Track LIMIT 0\")\n    assert zero.status == \"ok\" and zero.row_count == 0 and zero.columns == (\"TrackId\",)\n\n\ndef test_empty_and_cte(db):\n    empty = execute_sql(db, \"SELECT CustomerId FROM Customer WHERE CustomerId=-1\")\n    assert empty.status == \"ok\" and empty.rows == () and empty.columns == (\"CustomerId\",)\n    cte = execute_sql(db, \"WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x\")\n    assert cte.status == \"ok\" and cte.rows == ((59,),)\n\n\n@pytest.mark.parametrize(\"sql,code\", [\n    (\"SELECT Email FROM Customer\", \"COLUMN\"), (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Customer; SELECT 1\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Employee\", \"TABLE\"), (\"SELECT load_extension('x')\", \"UNSUPPORTED\"),\n])\ndef test_raw_denied_without_connection(monkeypatch, db, sql, code):\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_sql(db, sql)\n    assert result.status == \"denied\" and result.code == code\n    assert result.row_count == 0 and result.columns == () and result.rows == ()\n\n\ndef test_forged_approvals(monkeypatch, db):\n    good = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    altered = [replace(good, sql=\"DELETE FROM Customer\"),\n               replace(good, sql=\"SELECT CustomerId FROM Customer\"),\n               replace(good, tables=(\"Invoice\",)), replace(good, limit=3)]\n    for record in altered:\n        assert execute_validated(db, record).code == \"VALIDATION_CHANGED\"\n    assert execute_validated(db, validate_sql(\"SELECT Email FROM Customer\")).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, None).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, good, (\"Invoice\",)).code == \"VALIDATION_CHANGED\"\n\n\ndef test_connection_configuration(db):\n    with closing(open_readonly(db)) as conn:\n        configure(conn)\n        assert conn.execute(\"PRAGMA query_only\").fetchone() == (1,)\n        assert all(conn.getconfig(getattr(sqlite3, flag)) == wanted for flag, wanted in FLAGS.items())\n        assert conn.getlimit(sqlite3.SQLITE_LIMIT_ATTACHED) == 0\n        conn.execute(\"PRAGMA query_only=OFF\")\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE Customer SET Country=Country WHERE CustomerId=-1\")\n\n\n@pytest.mark.parametrize(\"sql\", [\n    \"SELECT Email FROM Customer\", \"SELECT Country FROM Customer WHERE Email='private'\",\n    \"SELECT EmployeeId FROM Employee\", \"SELECT COUNT(*) FROM Invoice\",\n    \"SELECT sqlite_version()\", \"SELECT load_extension('not-loaded.so')\",\n    \"PRAGMA query_only=OFF\", \"ATTACH DATABASE ':memory:' AS extra\",\n    \"UPDATE Customer SET Country=Country WHERE CustomerId=-1\",\n])\ndef test_real_authorizer_denies(db, sql):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        with pytest.raises(sqlite3.DatabaseError):\n            conn.execute(sql)\n        assert access.denied\n\n\ndef test_real_authorizer_allows(db):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        assert conn.execute(\"SELECT COUNT(*) FROM Customer\").fetchone() == (59,)\n        assert conn.execute(\"SELECT LENGTH(Country) FROM Customer WHERE CustomerId=1\").fetchone() == (6,)\n        assert not access.denied\n\n\ndef test_runtime_access_denial_mapping(monkeypatch, db):\n    broken = Validation(True, \"OK\", \"test-only\", \"SELECT Email FROM Customer LIMIT 200\", (\"Customer\",), 200)\n    monkeypatch.setattr(runtime, \"validate_sql\", lambda *a: broken)\n    result = execute_validated(db, broken)\n    assert result.status == \"denied\" and result.code == \"ACCESS\"\n    assert result.rows == () and \"Email\" not in result.message\n\n\ndef test_independent_fetch_cap(db):\n    access = AccessPolicy(allowed_schema((\"Track\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        cursor = conn.execute(\"SELECT TrackId FROM Track ORDER BY TrackId\")\n        with pytest.raises(Failure, match=\"RESULT_LIMIT\"):\n            collect(cursor, 200, budget)\n\n\ndef test_result_byte_bound(tmp_path):\n    path = tmp_path / \"large.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.execute(\"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Country TEXT)\")\n        writer.executemany(\"INSERT INTO Customer VALUES (?, ?)\", [(i, \"x\" * 10000) for i in range(200)])\n        writer.commit()\n    before = path.read_bytes()\n    result = execute_sql(path, \"SELECT Country FROM Customer ORDER BY CustomerId\")\n    assert result.status == \"error\" and result.code == \"RESULT_SIZE\" and result.rows == ()\n    assert path.read_bytes() == before\n    nonfinite = execute_sql(path, \"SELECT 1e999 AS n\")\n    assert nonfinite.code == \"RESULT_SIZE\" and nonfinite.rows == ()\n\n\n@pytest.mark.parametrize(\"ddl\", [\n    \"CREATE TABLE base(CustomerId INTEGER, Country TEXT); CREATE VIEW Customer AS SELECT * FROM base;\",\n    \"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Secret TEXT, Country TEXT GENERATED ALWAYS AS (Secret) STORED);\",\n])\ndef test_nonordinary_schema(tmp_path, ddl):\n    path = tmp_path / \"changed.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.executescript(ddl)\n    before = path.read_bytes()\n    result = execute_sql(path, \"SELECT Country FROM Customer\")\n    assert result.status == \"denied\" and result.code == \"SCHEMA\" and result.rows == ()\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"seconds\", [0, -1, 5.01, True, float(\"nan\"), float(\"inf\"), \"5\"])\ndef test_invalid_timeout(monkeypatch, db, seconds):\n    decision = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_validated(db, decision, timeout_seconds=seconds)\n    assert result.code == \"ARGUMENT\" and result.rows == ()\n\n\ndef test_precancel(monkeypatch, db):\n    cancel = Event()\n    cancel.set()\n    decision = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    assert execute_validated(db, decision, cancel=cancel).status == \"cancelled\"\n    assert execute_validated(db, decision, cancel=object()).code == \"ARGUMENT\"\n\n\ndef test_default_timeout_real(db, monkeypatch):\n    stops = []\n    original = Budget.progress\n    def observe(self):\n        stop = original(self)\n        if stop:\n            stops.append(self.progress_calls)\n        return stop\n    monkeypatch.setattr(Budget, \"progress\", observe)\n    decision = validate_sql(HEAVY, (\"Track\",))\n    assert decision.allowed\n    result = execute_validated(db, decision, (\"Track\",))\n    assert result.status == \"timeout\" and result.code == \"TIMEOUT\"\n    assert stops and 4500 <= result.elapsed_ms < 15000\n    assert result.rows == () and result.columns == ()\n",
      "highlight": [
        [
          203,
          209
        ]
      ],
      "goal": "Verify the real default deadline near five seconds",
      "mentor": [
        "Run the approved expensive aggregate on actual SQLite with no deadline override. Require an observed progress interruption near the five second default and no returned data."
      ],
      "check": "What evidence verifies the default deadline?",
      "links": [
        29
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:95"
    },
    {
      "id": 96,
      "title": "Coordinate a real in-flight cancellation event",
      "phase": "Verify execution boundaries",
      "path": "tests/test_executor.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n\n\ndef test_actual_results(db):\n    approved = validate_sql(\"SELECT COUNT(*) AS customers FROM Customer\", (\"Customer\",))\n    result = execute_validated(db, approved, (\"Customer\",))\n    assert result.status == \"ok\" and result.columns == (\"customers\",)\n    assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0\n    ordered = execute_sql(db, \"SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3\")\n    assert ordered.columns == (\"CustomerId\", \"Country\")\n    assert ordered.rows == ((1, \"Brazil\"), (2, \"Germany\"), (3, \"Canada\"))\n\n\ndef test_actual_row_bounds(db):\n    large = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 900\")\n    assert large.status == \"ok\" and large.row_count == 200\n    assert large.rows[0] == (1,) and large.rows[-1] == (200,)\n    small = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 3 OFFSET 2\")\n    assert small.status == \"ok\" and small.rows == ((3,), (4,), (5,))\n    zero = execute_sql(db, \"SELECT TrackId FROM Track LIMIT 0\")\n    assert zero.status == \"ok\" and zero.row_count == 0 and zero.columns == (\"TrackId\",)\n\n\ndef test_empty_and_cte(db):\n    empty = execute_sql(db, \"SELECT CustomerId FROM Customer WHERE CustomerId=-1\")\n    assert empty.status == \"ok\" and empty.rows == () and empty.columns == (\"CustomerId\",)\n    cte = execute_sql(db, \"WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x\")\n    assert cte.status == \"ok\" and cte.rows == ((59,),)\n\n\n@pytest.mark.parametrize(\"sql,code\", [\n    (\"SELECT Email FROM Customer\", \"COLUMN\"), (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Customer; SELECT 1\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Employee\", \"TABLE\"), (\"SELECT load_extension('x')\", \"UNSUPPORTED\"),\n])\ndef test_raw_denied_without_connection(monkeypatch, db, sql, code):\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_sql(db, sql)\n    assert result.status == \"denied\" and result.code == code\n    assert result.row_count == 0 and result.columns == () and result.rows == ()\n\n\ndef test_forged_approvals(monkeypatch, db):\n    good = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    altered = [replace(good, sql=\"DELETE FROM Customer\"),\n               replace(good, sql=\"SELECT CustomerId FROM Customer\"),\n               replace(good, tables=(\"Invoice\",)), replace(good, limit=3)]\n    for record in altered:\n        assert execute_validated(db, record).code == \"VALIDATION_CHANGED\"\n    assert execute_validated(db, validate_sql(\"SELECT Email FROM Customer\")).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, None).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, good, (\"Invoice\",)).code == \"VALIDATION_CHANGED\"\n\n\ndef test_connection_configuration(db):\n    with closing(open_readonly(db)) as conn:\n        configure(conn)\n        assert conn.execute(\"PRAGMA query_only\").fetchone() == (1,)\n        assert all(conn.getconfig(getattr(sqlite3, flag)) == wanted for flag, wanted in FLAGS.items())\n        assert conn.getlimit(sqlite3.SQLITE_LIMIT_ATTACHED) == 0\n        conn.execute(\"PRAGMA query_only=OFF\")\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE Customer SET Country=Country WHERE CustomerId=-1\")\n\n\n@pytest.mark.parametrize(\"sql\", [\n    \"SELECT Email FROM Customer\", \"SELECT Country FROM Customer WHERE Email='private'\",\n    \"SELECT EmployeeId FROM Employee\", \"SELECT COUNT(*) FROM Invoice\",\n    \"SELECT sqlite_version()\", \"SELECT load_extension('not-loaded.so')\",\n    \"PRAGMA query_only=OFF\", \"ATTACH DATABASE ':memory:' AS extra\",\n    \"UPDATE Customer SET Country=Country WHERE CustomerId=-1\",\n])\ndef test_real_authorizer_denies(db, sql):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        with pytest.raises(sqlite3.DatabaseError):\n            conn.execute(sql)\n        assert access.denied\n\n\ndef test_real_authorizer_allows(db):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        assert conn.execute(\"SELECT COUNT(*) FROM Customer\").fetchone() == (59,)\n        assert conn.execute(\"SELECT LENGTH(Country) FROM Customer WHERE CustomerId=1\").fetchone() == (6,)\n        assert not access.denied\n\n\ndef test_runtime_access_denial_mapping(monkeypatch, db):\n    broken = Validation(True, \"OK\", \"test-only\", \"SELECT Email FROM Customer LIMIT 200\", (\"Customer\",), 200)\n    monkeypatch.setattr(runtime, \"validate_sql\", lambda *a: broken)\n    result = execute_validated(db, broken)\n    assert result.status == \"denied\" and result.code == \"ACCESS\"\n    assert result.rows == () and \"Email\" not in result.message\n\n\ndef test_independent_fetch_cap(db):\n    access = AccessPolicy(allowed_schema((\"Track\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        cursor = conn.execute(\"SELECT TrackId FROM Track ORDER BY TrackId\")\n        with pytest.raises(Failure, match=\"RESULT_LIMIT\"):\n            collect(cursor, 200, budget)\n\n\ndef test_result_byte_bound(tmp_path):\n    path = tmp_path / \"large.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.execute(\"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Country TEXT)\")\n        writer.executemany(\"INSERT INTO Customer VALUES (?, ?)\", [(i, \"x\" * 10000) for i in range(200)])\n        writer.commit()\n    before = path.read_bytes()\n    result = execute_sql(path, \"SELECT Country FROM Customer ORDER BY CustomerId\")\n    assert result.status == \"error\" and result.code == \"RESULT_SIZE\" and result.rows == ()\n    assert path.read_bytes() == before\n    nonfinite = execute_sql(path, \"SELECT 1e999 AS n\")\n    assert nonfinite.code == \"RESULT_SIZE\" and nonfinite.rows == ()\n\n\n@pytest.mark.parametrize(\"ddl\", [\n    \"CREATE TABLE base(CustomerId INTEGER, Country TEXT); CREATE VIEW Customer AS SELECT * FROM base;\",\n    \"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Secret TEXT, Country TEXT GENERATED ALWAYS AS (Secret) STORED);\",\n])\ndef test_nonordinary_schema(tmp_path, ddl):\n    path = tmp_path / \"changed.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.executescript(ddl)\n    before = path.read_bytes()\n    result = execute_sql(path, \"SELECT Country FROM Customer\")\n    assert result.status == \"denied\" and result.code == \"SCHEMA\" and result.rows == ()\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"seconds\", [0, -1, 5.01, True, float(\"nan\"), float(\"inf\"), \"5\"])\ndef test_invalid_timeout(monkeypatch, db, seconds):\n    decision = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_validated(db, decision, timeout_seconds=seconds)\n    assert result.code == \"ARGUMENT\" and result.rows == ()\n\n\ndef test_precancel(monkeypatch, db):\n    cancel = Event()\n    cancel.set()\n    decision = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    assert execute_validated(db, decision, cancel=cancel).status == \"cancelled\"\n    assert execute_validated(db, decision, cancel=object()).code == \"ARGUMENT\"\n\n\ndef test_default_timeout_real(db, monkeypatch):\n    stops = []\n    original = Budget.progress\n    def observe(self):\n        stop = original(self)\n        if stop:\n            stops.append(self.progress_calls)\n        return stop\n    monkeypatch.setattr(Budget, \"progress\", observe)\n    decision = validate_sql(HEAVY, (\"Track\",))\n    assert decision.allowed\n    result = execute_validated(db, decision, (\"Track\",))\n    assert result.status == \"timeout\" and result.code == \"TIMEOUT\"\n    assert stops and 4500 <= result.elapsed_ms < 15000\n    assert result.rows == () and result.columns == ()\n\n\ndef test_cancel_inflight(db, monkeypatch):\n    entered, cancel = Event(), Event()\n    stops = []\n    original = Budget.progress\n    def observe(self):\n        if self.progress_calls >= 10:\n            entered.set()\n        stop = original(self)\n",
      "highlight": [
        [
          212,
          219
        ]
      ],
      "goal": "Coordinate a real in-flight cancellation event",
      "mentor": [
        "Observe the real progress callback as an expensive query begins processing instructions. Signal an independent helper thread so it can request cancellation while SQLite is executing."
      ],
      "check": "Why signal after several progress callbacks?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:96"
    },
    {
      "id": 97,
      "title": "Request cancellation from another thread",
      "phase": "Verify execution boundaries",
      "path": "tests/test_executor.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n\n\ndef test_actual_results(db):\n    approved = validate_sql(\"SELECT COUNT(*) AS customers FROM Customer\", (\"Customer\",))\n    result = execute_validated(db, approved, (\"Customer\",))\n    assert result.status == \"ok\" and result.columns == (\"customers\",)\n    assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0\n    ordered = execute_sql(db, \"SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3\")\n    assert ordered.columns == (\"CustomerId\", \"Country\")\n    assert ordered.rows == ((1, \"Brazil\"), (2, \"Germany\"), (3, \"Canada\"))\n\n\ndef test_actual_row_bounds(db):\n    large = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 900\")\n    assert large.status == \"ok\" and large.row_count == 200\n    assert large.rows[0] == (1,) and large.rows[-1] == (200,)\n    small = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 3 OFFSET 2\")\n    assert small.status == \"ok\" and small.rows == ((3,), (4,), (5,))\n    zero = execute_sql(db, \"SELECT TrackId FROM Track LIMIT 0\")\n    assert zero.status == \"ok\" and zero.row_count == 0 and zero.columns == (\"TrackId\",)\n\n\ndef test_empty_and_cte(db):\n    empty = execute_sql(db, \"SELECT CustomerId FROM Customer WHERE CustomerId=-1\")\n    assert empty.status == \"ok\" and empty.rows == () and empty.columns == (\"CustomerId\",)\n    cte = execute_sql(db, \"WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x\")\n    assert cte.status == \"ok\" and cte.rows == ((59,),)\n\n\n@pytest.mark.parametrize(\"sql,code\", [\n    (\"SELECT Email FROM Customer\", \"COLUMN\"), (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Customer; SELECT 1\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Employee\", \"TABLE\"), (\"SELECT load_extension('x')\", \"UNSUPPORTED\"),\n])\ndef test_raw_denied_without_connection(monkeypatch, db, sql, code):\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_sql(db, sql)\n    assert result.status == \"denied\" and result.code == code\n    assert result.row_count == 0 and result.columns == () and result.rows == ()\n\n\ndef test_forged_approvals(monkeypatch, db):\n    good = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    altered = [replace(good, sql=\"DELETE FROM Customer\"),\n               replace(good, sql=\"SELECT CustomerId FROM Customer\"),\n               replace(good, tables=(\"Invoice\",)), replace(good, limit=3)]\n    for record in altered:\n        assert execute_validated(db, record).code == \"VALIDATION_CHANGED\"\n    assert execute_validated(db, validate_sql(\"SELECT Email FROM Customer\")).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, None).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, good, (\"Invoice\",)).code == \"VALIDATION_CHANGED\"\n\n\ndef test_connection_configuration(db):\n    with closing(open_readonly(db)) as conn:\n        configure(conn)\n        assert conn.execute(\"PRAGMA query_only\").fetchone() == (1,)\n        assert all(conn.getconfig(getattr(sqlite3, flag)) == wanted for flag, wanted in FLAGS.items())\n        assert conn.getlimit(sqlite3.SQLITE_LIMIT_ATTACHED) == 0\n        conn.execute(\"PRAGMA query_only=OFF\")\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE Customer SET Country=Country WHERE CustomerId=-1\")\n\n\n@pytest.mark.parametrize(\"sql\", [\n    \"SELECT Email FROM Customer\", \"SELECT Country FROM Customer WHERE Email='private'\",\n    \"SELECT EmployeeId FROM Employee\", \"SELECT COUNT(*) FROM Invoice\",\n    \"SELECT sqlite_version()\", \"SELECT load_extension('not-loaded.so')\",\n    \"PRAGMA query_only=OFF\", \"ATTACH DATABASE ':memory:' AS extra\",\n    \"UPDATE Customer SET Country=Country WHERE CustomerId=-1\",\n])\ndef test_real_authorizer_denies(db, sql):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        with pytest.raises(sqlite3.DatabaseError):\n            conn.execute(sql)\n        assert access.denied\n\n\ndef test_real_authorizer_allows(db):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        assert conn.execute(\"SELECT COUNT(*) FROM Customer\").fetchone() == (59,)\n        assert conn.execute(\"SELECT LENGTH(Country) FROM Customer WHERE CustomerId=1\").fetchone() == (6,)\n        assert not access.denied\n\n\ndef test_runtime_access_denial_mapping(monkeypatch, db):\n    broken = Validation(True, \"OK\", \"test-only\", \"SELECT Email FROM Customer LIMIT 200\", (\"Customer\",), 200)\n    monkeypatch.setattr(runtime, \"validate_sql\", lambda *a: broken)\n    result = execute_validated(db, broken)\n    assert result.status == \"denied\" and result.code == \"ACCESS\"\n    assert result.rows == () and \"Email\" not in result.message\n\n\ndef test_independent_fetch_cap(db):\n    access = AccessPolicy(allowed_schema((\"Track\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        cursor = conn.execute(\"SELECT TrackId FROM Track ORDER BY TrackId\")\n        with pytest.raises(Failure, match=\"RESULT_LIMIT\"):\n            collect(cursor, 200, budget)\n\n\ndef test_result_byte_bound(tmp_path):\n    path = tmp_path / \"large.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.execute(\"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Country TEXT)\")\n        writer.executemany(\"INSERT INTO Customer VALUES (?, ?)\", [(i, \"x\" * 10000) for i in range(200)])\n        writer.commit()\n    before = path.read_bytes()\n    result = execute_sql(path, \"SELECT Country FROM Customer ORDER BY CustomerId\")\n    assert result.status == \"error\" and result.code == \"RESULT_SIZE\" and result.rows == ()\n    assert path.read_bytes() == before\n    nonfinite = execute_sql(path, \"SELECT 1e999 AS n\")\n    assert nonfinite.code == \"RESULT_SIZE\" and nonfinite.rows == ()\n\n\n@pytest.mark.parametrize(\"ddl\", [\n    \"CREATE TABLE base(CustomerId INTEGER, Country TEXT); CREATE VIEW Customer AS SELECT * FROM base;\",\n    \"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Secret TEXT, Country TEXT GENERATED ALWAYS AS (Secret) STORED);\",\n])\ndef test_nonordinary_schema(tmp_path, ddl):\n    path = tmp_path / \"changed.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.executescript(ddl)\n    before = path.read_bytes()\n    result = execute_sql(path, \"SELECT Country FROM Customer\")\n    assert result.status == \"denied\" and result.code == \"SCHEMA\" and result.rows == ()\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"seconds\", [0, -1, 5.01, True, float(\"nan\"), float(\"inf\"), \"5\"])\ndef test_invalid_timeout(monkeypatch, db, seconds):\n    decision = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_validated(db, decision, timeout_seconds=seconds)\n    assert result.code == \"ARGUMENT\" and result.rows == ()\n\n\ndef test_precancel(monkeypatch, db):\n    cancel = Event()\n    cancel.set()\n    decision = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    assert execute_validated(db, decision, cancel=cancel).status == \"cancelled\"\n    assert execute_validated(db, decision, cancel=object()).code == \"ARGUMENT\"\n\n\ndef test_default_timeout_real(db, monkeypatch):\n    stops = []\n    original = Budget.progress\n    def observe(self):\n        stop = original(self)\n        if stop:\n            stops.append(self.progress_calls)\n        return stop\n    monkeypatch.setattr(Budget, \"progress\", observe)\n    decision = validate_sql(HEAVY, (\"Track\",))\n    assert decision.allowed\n    result = execute_validated(db, decision, (\"Track\",))\n    assert result.status == \"timeout\" and result.code == \"TIMEOUT\"\n    assert stops and 4500 <= result.elapsed_ms < 15000\n    assert result.rows == () and result.columns == ()\n\n\ndef test_cancel_inflight(db, monkeypatch):\n    entered, cancel = Event(), Event()\n    stops = []\n    original = Budget.progress\n    def observe(self):\n        if self.progress_calls >= 10:\n            entered.set()\n        stop = original(self)\n        if stop:\n            stops.append(stop)\n        return stop\n    def request_cancel():\n        if entered.wait(4):\n            cancel.set()\n    monkeypatch.setattr(Budget, \"progress\", observe)\n    worker = Thread(target=request_cancel)\n",
      "highlight": [
        [
          220,
          227
        ]
      ],
      "goal": "Request cancellation from another thread",
      "mentor": [
        "Start a helper thread waiting for actual query progress, then set the cancellation event. It does not use the SQLite connection itself; communication occurs only through events."
      ],
      "check": "Why should the cancellation thread avoid using the connection?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:97"
    },
    {
      "id": 98,
      "title": "Verify actual in-flight cancellation and cleanup",
      "phase": "Verify execution boundaries",
      "path": "tests/test_executor.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n\n\ndef test_actual_results(db):\n    approved = validate_sql(\"SELECT COUNT(*) AS customers FROM Customer\", (\"Customer\",))\n    result = execute_validated(db, approved, (\"Customer\",))\n    assert result.status == \"ok\" and result.columns == (\"customers\",)\n    assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0\n    ordered = execute_sql(db, \"SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3\")\n    assert ordered.columns == (\"CustomerId\", \"Country\")\n    assert ordered.rows == ((1, \"Brazil\"), (2, \"Germany\"), (3, \"Canada\"))\n\n\ndef test_actual_row_bounds(db):\n    large = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 900\")\n    assert large.status == \"ok\" and large.row_count == 200\n    assert large.rows[0] == (1,) and large.rows[-1] == (200,)\n    small = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 3 OFFSET 2\")\n    assert small.status == \"ok\" and small.rows == ((3,), (4,), (5,))\n    zero = execute_sql(db, \"SELECT TrackId FROM Track LIMIT 0\")\n    assert zero.status == \"ok\" and zero.row_count == 0 and zero.columns == (\"TrackId\",)\n\n\ndef test_empty_and_cte(db):\n    empty = execute_sql(db, \"SELECT CustomerId FROM Customer WHERE CustomerId=-1\")\n    assert empty.status == \"ok\" and empty.rows == () and empty.columns == (\"CustomerId\",)\n    cte = execute_sql(db, \"WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x\")\n    assert cte.status == \"ok\" and cte.rows == ((59,),)\n\n\n@pytest.mark.parametrize(\"sql,code\", [\n    (\"SELECT Email FROM Customer\", \"COLUMN\"), (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Customer; SELECT 1\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Employee\", \"TABLE\"), (\"SELECT load_extension('x')\", \"UNSUPPORTED\"),\n])\ndef test_raw_denied_without_connection(monkeypatch, db, sql, code):\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_sql(db, sql)\n    assert result.status == \"denied\" and result.code == code\n    assert result.row_count == 0 and result.columns == () and result.rows == ()\n\n\ndef test_forged_approvals(monkeypatch, db):\n    good = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    altered = [replace(good, sql=\"DELETE FROM Customer\"),\n               replace(good, sql=\"SELECT CustomerId FROM Customer\"),\n               replace(good, tables=(\"Invoice\",)), replace(good, limit=3)]\n    for record in altered:\n        assert execute_validated(db, record).code == \"VALIDATION_CHANGED\"\n    assert execute_validated(db, validate_sql(\"SELECT Email FROM Customer\")).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, None).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, good, (\"Invoice\",)).code == \"VALIDATION_CHANGED\"\n\n\ndef test_connection_configuration(db):\n    with closing(open_readonly(db)) as conn:\n        configure(conn)\n        assert conn.execute(\"PRAGMA query_only\").fetchone() == (1,)\n        assert all(conn.getconfig(getattr(sqlite3, flag)) == wanted for flag, wanted in FLAGS.items())\n        assert conn.getlimit(sqlite3.SQLITE_LIMIT_ATTACHED) == 0\n        conn.execute(\"PRAGMA query_only=OFF\")\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE Customer SET Country=Country WHERE CustomerId=-1\")\n\n\n@pytest.mark.parametrize(\"sql\", [\n    \"SELECT Email FROM Customer\", \"SELECT Country FROM Customer WHERE Email='private'\",\n    \"SELECT EmployeeId FROM Employee\", \"SELECT COUNT(*) FROM Invoice\",\n    \"SELECT sqlite_version()\", \"SELECT load_extension('not-loaded.so')\",\n    \"PRAGMA query_only=OFF\", \"ATTACH DATABASE ':memory:' AS extra\",\n    \"UPDATE Customer SET Country=Country WHERE CustomerId=-1\",\n])\ndef test_real_authorizer_denies(db, sql):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        with pytest.raises(sqlite3.DatabaseError):\n            conn.execute(sql)\n        assert access.denied\n\n\ndef test_real_authorizer_allows(db):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        assert conn.execute(\"SELECT COUNT(*) FROM Customer\").fetchone() == (59,)\n        assert conn.execute(\"SELECT LENGTH(Country) FROM Customer WHERE CustomerId=1\").fetchone() == (6,)\n        assert not access.denied\n\n\ndef test_runtime_access_denial_mapping(monkeypatch, db):\n    broken = Validation(True, \"OK\", \"test-only\", \"SELECT Email FROM Customer LIMIT 200\", (\"Customer\",), 200)\n    monkeypatch.setattr(runtime, \"validate_sql\", lambda *a: broken)\n    result = execute_validated(db, broken)\n    assert result.status == \"denied\" and result.code == \"ACCESS\"\n    assert result.rows == () and \"Email\" not in result.message\n\n\ndef test_independent_fetch_cap(db):\n    access = AccessPolicy(allowed_schema((\"Track\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        cursor = conn.execute(\"SELECT TrackId FROM Track ORDER BY TrackId\")\n        with pytest.raises(Failure, match=\"RESULT_LIMIT\"):\n            collect(cursor, 200, budget)\n\n\ndef test_result_byte_bound(tmp_path):\n    path = tmp_path / \"large.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.execute(\"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Country TEXT)\")\n        writer.executemany(\"INSERT INTO Customer VALUES (?, ?)\", [(i, \"x\" * 10000) for i in range(200)])\n        writer.commit()\n    before = path.read_bytes()\n    result = execute_sql(path, \"SELECT Country FROM Customer ORDER BY CustomerId\")\n    assert result.status == \"error\" and result.code == \"RESULT_SIZE\" and result.rows == ()\n    assert path.read_bytes() == before\n    nonfinite = execute_sql(path, \"SELECT 1e999 AS n\")\n    assert nonfinite.code == \"RESULT_SIZE\" and nonfinite.rows == ()\n\n\n@pytest.mark.parametrize(\"ddl\", [\n    \"CREATE TABLE base(CustomerId INTEGER, Country TEXT); CREATE VIEW Customer AS SELECT * FROM base;\",\n    \"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Secret TEXT, Country TEXT GENERATED ALWAYS AS (Secret) STORED);\",\n])\ndef test_nonordinary_schema(tmp_path, ddl):\n    path = tmp_path / \"changed.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.executescript(ddl)\n    before = path.read_bytes()\n    result = execute_sql(path, \"SELECT Country FROM Customer\")\n    assert result.status == \"denied\" and result.code == \"SCHEMA\" and result.rows == ()\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"seconds\", [0, -1, 5.01, True, float(\"nan\"), float(\"inf\"), \"5\"])\ndef test_invalid_timeout(monkeypatch, db, seconds):\n    decision = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_validated(db, decision, timeout_seconds=seconds)\n    assert result.code == \"ARGUMENT\" and result.rows == ()\n\n\ndef test_precancel(monkeypatch, db):\n    cancel = Event()\n    cancel.set()\n    decision = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    assert execute_validated(db, decision, cancel=cancel).status == \"cancelled\"\n    assert execute_validated(db, decision, cancel=object()).code == \"ARGUMENT\"\n\n\ndef test_default_timeout_real(db, monkeypatch):\n    stops = []\n    original = Budget.progress\n    def observe(self):\n        stop = original(self)\n        if stop:\n            stops.append(self.progress_calls)\n        return stop\n    monkeypatch.setattr(Budget, \"progress\", observe)\n    decision = validate_sql(HEAVY, (\"Track\",))\n    assert decision.allowed\n    result = execute_validated(db, decision, (\"Track\",))\n    assert result.status == \"timeout\" and result.code == \"TIMEOUT\"\n    assert stops and 4500 <= result.elapsed_ms < 15000\n    assert result.rows == () and result.columns == ()\n\n\ndef test_cancel_inflight(db, monkeypatch):\n    entered, cancel = Event(), Event()\n    stops = []\n    original = Budget.progress\n    def observe(self):\n        if self.progress_calls >= 10:\n            entered.set()\n        stop = original(self)\n        if stop:\n            stops.append(stop)\n        return stop\n    def request_cancel():\n        if entered.wait(4):\n            cancel.set()\n    monkeypatch.setattr(Budget, \"progress\", observe)\n    worker = Thread(target=request_cancel)\n    worker.start()\n    try:\n        result = execute_sql(db, HEAVY, (\"Track\",), cancel=cancel)\n    finally:\n        worker.join(5)\n    assert entered.is_set() and stops and not worker.is_alive()\n    assert result.status == \"cancelled\" and result.code == \"CANCELLED\"\n    assert result.rows == () and result.columns == ()\n",
      "highlight": [
        [
          228,
          235
        ]
      ],
      "goal": "Verify actual in-flight cancellation and cleanup",
      "mentor": [
        "Execute the approved costly query while the helper thread waits for real progress. Join the helper afterward and require a distinct cancelled outcome without returning partial data."
      ],
      "check": "How does cancellation differ from timeout in the result?",
      "links": [
        29
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:98"
    },
    {
      "id": 99,
      "title": "Verify sanitized path and semantic database errors",
      "phase": "Verify execution boundaries",
      "path": "tests/test_executor.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n\n\ndef test_actual_results(db):\n    approved = validate_sql(\"SELECT COUNT(*) AS customers FROM Customer\", (\"Customer\",))\n    result = execute_validated(db, approved, (\"Customer\",))\n    assert result.status == \"ok\" and result.columns == (\"customers\",)\n    assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0\n    ordered = execute_sql(db, \"SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3\")\n    assert ordered.columns == (\"CustomerId\", \"Country\")\n    assert ordered.rows == ((1, \"Brazil\"), (2, \"Germany\"), (3, \"Canada\"))\n\n\ndef test_actual_row_bounds(db):\n    large = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 900\")\n    assert large.status == \"ok\" and large.row_count == 200\n    assert large.rows[0] == (1,) and large.rows[-1] == (200,)\n    small = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 3 OFFSET 2\")\n    assert small.status == \"ok\" and small.rows == ((3,), (4,), (5,))\n    zero = execute_sql(db, \"SELECT TrackId FROM Track LIMIT 0\")\n    assert zero.status == \"ok\" and zero.row_count == 0 and zero.columns == (\"TrackId\",)\n\n\ndef test_empty_and_cte(db):\n    empty = execute_sql(db, \"SELECT CustomerId FROM Customer WHERE CustomerId=-1\")\n    assert empty.status == \"ok\" and empty.rows == () and empty.columns == (\"CustomerId\",)\n    cte = execute_sql(db, \"WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x\")\n    assert cte.status == \"ok\" and cte.rows == ((59,),)\n\n\n@pytest.mark.parametrize(\"sql,code\", [\n    (\"SELECT Email FROM Customer\", \"COLUMN\"), (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Customer; SELECT 1\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Employee\", \"TABLE\"), (\"SELECT load_extension('x')\", \"UNSUPPORTED\"),\n])\ndef test_raw_denied_without_connection(monkeypatch, db, sql, code):\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_sql(db, sql)\n    assert result.status == \"denied\" and result.code == code\n    assert result.row_count == 0 and result.columns == () and result.rows == ()\n\n\ndef test_forged_approvals(monkeypatch, db):\n    good = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    altered = [replace(good, sql=\"DELETE FROM Customer\"),\n               replace(good, sql=\"SELECT CustomerId FROM Customer\"),\n               replace(good, tables=(\"Invoice\",)), replace(good, limit=3)]\n    for record in altered:\n        assert execute_validated(db, record).code == \"VALIDATION_CHANGED\"\n    assert execute_validated(db, validate_sql(\"SELECT Email FROM Customer\")).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, None).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, good, (\"Invoice\",)).code == \"VALIDATION_CHANGED\"\n\n\ndef test_connection_configuration(db):\n    with closing(open_readonly(db)) as conn:\n        configure(conn)\n        assert conn.execute(\"PRAGMA query_only\").fetchone() == (1,)\n        assert all(conn.getconfig(getattr(sqlite3, flag)) == wanted for flag, wanted in FLAGS.items())\n        assert conn.getlimit(sqlite3.SQLITE_LIMIT_ATTACHED) == 0\n        conn.execute(\"PRAGMA query_only=OFF\")\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE Customer SET Country=Country WHERE CustomerId=-1\")\n\n\n@pytest.mark.parametrize(\"sql\", [\n    \"SELECT Email FROM Customer\", \"SELECT Country FROM Customer WHERE Email='private'\",\n    \"SELECT EmployeeId FROM Employee\", \"SELECT COUNT(*) FROM Invoice\",\n    \"SELECT sqlite_version()\", \"SELECT load_extension('not-loaded.so')\",\n    \"PRAGMA query_only=OFF\", \"ATTACH DATABASE ':memory:' AS extra\",\n    \"UPDATE Customer SET Country=Country WHERE CustomerId=-1\",\n])\ndef test_real_authorizer_denies(db, sql):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        with pytest.raises(sqlite3.DatabaseError):\n            conn.execute(sql)\n        assert access.denied\n\n\ndef test_real_authorizer_allows(db):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        assert conn.execute(\"SELECT COUNT(*) FROM Customer\").fetchone() == (59,)\n        assert conn.execute(\"SELECT LENGTH(Country) FROM Customer WHERE CustomerId=1\").fetchone() == (6,)\n        assert not access.denied\n\n\ndef test_runtime_access_denial_mapping(monkeypatch, db):\n    broken = Validation(True, \"OK\", \"test-only\", \"SELECT Email FROM Customer LIMIT 200\", (\"Customer\",), 200)\n    monkeypatch.setattr(runtime, \"validate_sql\", lambda *a: broken)\n    result = execute_validated(db, broken)\n    assert result.status == \"denied\" and result.code == \"ACCESS\"\n    assert result.rows == () and \"Email\" not in result.message\n\n\ndef test_independent_fetch_cap(db):\n    access = AccessPolicy(allowed_schema((\"Track\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        cursor = conn.execute(\"SELECT TrackId FROM Track ORDER BY TrackId\")\n        with pytest.raises(Failure, match=\"RESULT_LIMIT\"):\n            collect(cursor, 200, budget)\n\n\ndef test_result_byte_bound(tmp_path):\n    path = tmp_path / \"large.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.execute(\"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Country TEXT)\")\n        writer.executemany(\"INSERT INTO Customer VALUES (?, ?)\", [(i, \"x\" * 10000) for i in range(200)])\n        writer.commit()\n    before = path.read_bytes()\n    result = execute_sql(path, \"SELECT Country FROM Customer ORDER BY CustomerId\")\n    assert result.status == \"error\" and result.code == \"RESULT_SIZE\" and result.rows == ()\n    assert path.read_bytes() == before\n    nonfinite = execute_sql(path, \"SELECT 1e999 AS n\")\n    assert nonfinite.code == \"RESULT_SIZE\" and nonfinite.rows == ()\n\n\n@pytest.mark.parametrize(\"ddl\", [\n    \"CREATE TABLE base(CustomerId INTEGER, Country TEXT); CREATE VIEW Customer AS SELECT * FROM base;\",\n    \"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Secret TEXT, Country TEXT GENERATED ALWAYS AS (Secret) STORED);\",\n])\ndef test_nonordinary_schema(tmp_path, ddl):\n    path = tmp_path / \"changed.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.executescript(ddl)\n    before = path.read_bytes()\n    result = execute_sql(path, \"SELECT Country FROM Customer\")\n    assert result.status == \"denied\" and result.code == \"SCHEMA\" and result.rows == ()\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"seconds\", [0, -1, 5.01, True, float(\"nan\"), float(\"inf\"), \"5\"])\ndef test_invalid_timeout(monkeypatch, db, seconds):\n    decision = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_validated(db, decision, timeout_seconds=seconds)\n    assert result.code == \"ARGUMENT\" and result.rows == ()\n\n\ndef test_precancel(monkeypatch, db):\n    cancel = Event()\n    cancel.set()\n    decision = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    assert execute_validated(db, decision, cancel=cancel).status == \"cancelled\"\n    assert execute_validated(db, decision, cancel=object()).code == \"ARGUMENT\"\n\n\ndef test_default_timeout_real(db, monkeypatch):\n    stops = []\n    original = Budget.progress\n    def observe(self):\n        stop = original(self)\n        if stop:\n            stops.append(self.progress_calls)\n        return stop\n    monkeypatch.setattr(Budget, \"progress\", observe)\n    decision = validate_sql(HEAVY, (\"Track\",))\n    assert decision.allowed\n    result = execute_validated(db, decision, (\"Track\",))\n    assert result.status == \"timeout\" and result.code == \"TIMEOUT\"\n    assert stops and 4500 <= result.elapsed_ms < 15000\n    assert result.rows == () and result.columns == ()\n\n\ndef test_cancel_inflight(db, monkeypatch):\n    entered, cancel = Event(), Event()\n    stops = []\n    original = Budget.progress\n    def observe(self):\n        if self.progress_calls >= 10:\n            entered.set()\n        stop = original(self)\n        if stop:\n            stops.append(stop)\n        return stop\n    def request_cancel():\n        if entered.wait(4):\n            cancel.set()\n    monkeypatch.setattr(Budget, \"progress\", observe)\n    worker = Thread(target=request_cancel)\n    worker.start()\n    try:\n        result = execute_sql(db, HEAVY, (\"Track\",), cancel=cancel)\n    finally:\n        worker.join(5)\n    assert entered.is_set() and stops and not worker.is_alive()\n    assert result.status == \"cancelled\" and result.code == \"CANCELLED\"\n    assert result.rows == () and result.columns == ()\n\n\ndef test_sanitized_database_errors(db, tmp_path):\n    missing = tmp_path / \"private-marker.db\"\n    result = execute_sql(missing, \"SELECT CustomerId FROM Customer\")\n    assert result.code == \"DATABASE\" and \"private-marker\" not in result.message\n    assert not missing.exists() and result.rows == ()\n    invalid = \"SELECT SUM(SUM(CustomerId)) FROM Customer\"\n    assert validate_sql(invalid).allowed\n    assert execute_sql(db, invalid).code == \"DATABASE\"\n",
      "highlight": [
        [
          238,
          245
        ]
      ],
      "goal": "Verify sanitized path and semantic database errors",
      "mentor": [
        "Use a missing private path and an approved statement with invalid aggregate semantics to exercise database errors. Neither result may disclose raw submitted SQL or filesystem details."
      ],
      "check": "Does AST approval guarantee every SQL expression is semantically executable?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:99"
    },
    {
      "id": 100,
      "title": "Fail promptly on an exclusive database lock",
      "phase": "Verify execution boundaries",
      "path": "tests/test_executor.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n\n\ndef test_actual_results(db):\n    approved = validate_sql(\"SELECT COUNT(*) AS customers FROM Customer\", (\"Customer\",))\n    result = execute_validated(db, approved, (\"Customer\",))\n    assert result.status == \"ok\" and result.columns == (\"customers\",)\n    assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0\n    ordered = execute_sql(db, \"SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3\")\n    assert ordered.columns == (\"CustomerId\", \"Country\")\n    assert ordered.rows == ((1, \"Brazil\"), (2, \"Germany\"), (3, \"Canada\"))\n\n\ndef test_actual_row_bounds(db):\n    large = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 900\")\n    assert large.status == \"ok\" and large.row_count == 200\n    assert large.rows[0] == (1,) and large.rows[-1] == (200,)\n    small = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 3 OFFSET 2\")\n    assert small.status == \"ok\" and small.rows == ((3,), (4,), (5,))\n    zero = execute_sql(db, \"SELECT TrackId FROM Track LIMIT 0\")\n    assert zero.status == \"ok\" and zero.row_count == 0 and zero.columns == (\"TrackId\",)\n\n\ndef test_empty_and_cte(db):\n    empty = execute_sql(db, \"SELECT CustomerId FROM Customer WHERE CustomerId=-1\")\n    assert empty.status == \"ok\" and empty.rows == () and empty.columns == (\"CustomerId\",)\n    cte = execute_sql(db, \"WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x\")\n    assert cte.status == \"ok\" and cte.rows == ((59,),)\n\n\n@pytest.mark.parametrize(\"sql,code\", [\n    (\"SELECT Email FROM Customer\", \"COLUMN\"), (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Customer; SELECT 1\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Employee\", \"TABLE\"), (\"SELECT load_extension('x')\", \"UNSUPPORTED\"),\n])\ndef test_raw_denied_without_connection(monkeypatch, db, sql, code):\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_sql(db, sql)\n    assert result.status == \"denied\" and result.code == code\n    assert result.row_count == 0 and result.columns == () and result.rows == ()\n\n\ndef test_forged_approvals(monkeypatch, db):\n    good = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    altered = [replace(good, sql=\"DELETE FROM Customer\"),\n               replace(good, sql=\"SELECT CustomerId FROM Customer\"),\n               replace(good, tables=(\"Invoice\",)), replace(good, limit=3)]\n    for record in altered:\n        assert execute_validated(db, record).code == \"VALIDATION_CHANGED\"\n    assert execute_validated(db, validate_sql(\"SELECT Email FROM Customer\")).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, None).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, good, (\"Invoice\",)).code == \"VALIDATION_CHANGED\"\n\n\ndef test_connection_configuration(db):\n    with closing(open_readonly(db)) as conn:\n        configure(conn)\n        assert conn.execute(\"PRAGMA query_only\").fetchone() == (1,)\n        assert all(conn.getconfig(getattr(sqlite3, flag)) == wanted for flag, wanted in FLAGS.items())\n        assert conn.getlimit(sqlite3.SQLITE_LIMIT_ATTACHED) == 0\n        conn.execute(\"PRAGMA query_only=OFF\")\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE Customer SET Country=Country WHERE CustomerId=-1\")\n\n\n@pytest.mark.parametrize(\"sql\", [\n    \"SELECT Email FROM Customer\", \"SELECT Country FROM Customer WHERE Email='private'\",\n    \"SELECT EmployeeId FROM Employee\", \"SELECT COUNT(*) FROM Invoice\",\n    \"SELECT sqlite_version()\", \"SELECT load_extension('not-loaded.so')\",\n    \"PRAGMA query_only=OFF\", \"ATTACH DATABASE ':memory:' AS extra\",\n    \"UPDATE Customer SET Country=Country WHERE CustomerId=-1\",\n])\ndef test_real_authorizer_denies(db, sql):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        with pytest.raises(sqlite3.DatabaseError):\n            conn.execute(sql)\n        assert access.denied\n\n\ndef test_real_authorizer_allows(db):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        assert conn.execute(\"SELECT COUNT(*) FROM Customer\").fetchone() == (59,)\n        assert conn.execute(\"SELECT LENGTH(Country) FROM Customer WHERE CustomerId=1\").fetchone() == (6,)\n        assert not access.denied\n\n\ndef test_runtime_access_denial_mapping(monkeypatch, db):\n    broken = Validation(True, \"OK\", \"test-only\", \"SELECT Email FROM Customer LIMIT 200\", (\"Customer\",), 200)\n    monkeypatch.setattr(runtime, \"validate_sql\", lambda *a: broken)\n    result = execute_validated(db, broken)\n    assert result.status == \"denied\" and result.code == \"ACCESS\"\n    assert result.rows == () and \"Email\" not in result.message\n\n\ndef test_independent_fetch_cap(db):\n    access = AccessPolicy(allowed_schema((\"Track\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        cursor = conn.execute(\"SELECT TrackId FROM Track ORDER BY TrackId\")\n        with pytest.raises(Failure, match=\"RESULT_LIMIT\"):\n            collect(cursor, 200, budget)\n\n\ndef test_result_byte_bound(tmp_path):\n    path = tmp_path / \"large.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.execute(\"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Country TEXT)\")\n        writer.executemany(\"INSERT INTO Customer VALUES (?, ?)\", [(i, \"x\" * 10000) for i in range(200)])\n        writer.commit()\n    before = path.read_bytes()\n    result = execute_sql(path, \"SELECT Country FROM Customer ORDER BY CustomerId\")\n    assert result.status == \"error\" and result.code == \"RESULT_SIZE\" and result.rows == ()\n    assert path.read_bytes() == before\n    nonfinite = execute_sql(path, \"SELECT 1e999 AS n\")\n    assert nonfinite.code == \"RESULT_SIZE\" and nonfinite.rows == ()\n\n\n@pytest.mark.parametrize(\"ddl\", [\n    \"CREATE TABLE base(CustomerId INTEGER, Country TEXT); CREATE VIEW Customer AS SELECT * FROM base;\",\n    \"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Secret TEXT, Country TEXT GENERATED ALWAYS AS (Secret) STORED);\",\n])\ndef test_nonordinary_schema(tmp_path, ddl):\n    path = tmp_path / \"changed.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.executescript(ddl)\n    before = path.read_bytes()\n    result = execute_sql(path, \"SELECT Country FROM Customer\")\n    assert result.status == \"denied\" and result.code == \"SCHEMA\" and result.rows == ()\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"seconds\", [0, -1, 5.01, True, float(\"nan\"), float(\"inf\"), \"5\"])\ndef test_invalid_timeout(monkeypatch, db, seconds):\n    decision = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_validated(db, decision, timeout_seconds=seconds)\n    assert result.code == \"ARGUMENT\" and result.rows == ()\n\n\ndef test_precancel(monkeypatch, db):\n    cancel = Event()\n    cancel.set()\n    decision = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    assert execute_validated(db, decision, cancel=cancel).status == \"cancelled\"\n    assert execute_validated(db, decision, cancel=object()).code == \"ARGUMENT\"\n\n\ndef test_default_timeout_real(db, monkeypatch):\n    stops = []\n    original = Budget.progress\n    def observe(self):\n        stop = original(self)\n        if stop:\n            stops.append(self.progress_calls)\n        return stop\n    monkeypatch.setattr(Budget, \"progress\", observe)\n    decision = validate_sql(HEAVY, (\"Track\",))\n    assert decision.allowed\n    result = execute_validated(db, decision, (\"Track\",))\n    assert result.status == \"timeout\" and result.code == \"TIMEOUT\"\n    assert stops and 4500 <= result.elapsed_ms < 15000\n    assert result.rows == () and result.columns == ()\n\n\ndef test_cancel_inflight(db, monkeypatch):\n    entered, cancel = Event(), Event()\n    stops = []\n    original = Budget.progress\n    def observe(self):\n        if self.progress_calls >= 10:\n            entered.set()\n        stop = original(self)\n        if stop:\n            stops.append(stop)\n        return stop\n    def request_cancel():\n        if entered.wait(4):\n            cancel.set()\n    monkeypatch.setattr(Budget, \"progress\", observe)\n    worker = Thread(target=request_cancel)\n    worker.start()\n    try:\n        result = execute_sql(db, HEAVY, (\"Track\",), cancel=cancel)\n    finally:\n        worker.join(5)\n    assert entered.is_set() and stops and not worker.is_alive()\n    assert result.status == \"cancelled\" and result.code == \"CANCELLED\"\n    assert result.rows == () and result.columns == ()\n\n\ndef test_sanitized_database_errors(db, tmp_path):\n    missing = tmp_path / \"private-marker.db\"\n    result = execute_sql(missing, \"SELECT CustomerId FROM Customer\")\n    assert result.code == \"DATABASE\" and \"private-marker\" not in result.message\n    assert not missing.exists() and result.rows == ()\n    invalid = \"SELECT SUM(SUM(CustomerId)) FROM Customer\"\n    assert validate_sql(invalid).allowed\n    assert execute_sql(db, invalid).code == \"DATABASE\"\n\n\ndef test_busy_database(db):\n    with closing(sqlite3.connect(db, timeout=0)) as locker:\n        locker.execute(\"BEGIN EXCLUSIVE\")\n        try:\n            result = execute_sql(db, \"SELECT CustomerId FROM Customer\")\n            assert result.code == \"DATABASE_BUSY\" and result.elapsed_ms < 5000\n        finally:\n            locker.rollback()\n",
      "highlight": [
        [
          248,
          255
        ]
      ],
      "goal": "Fail promptly on an exclusive database lock",
      "mentor": [
        "Acquire an exclusive lock in a controlled test connection without writing data. A simultaneous executor call must return a sanitized busy error instead of waiting indefinitely."
      ],
      "check": "Why use zero SQLite connection lock timeout?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:100"
    },
    {
      "id": 101,
      "title": "Verify file URI path encoding with a real fixture",
      "phase": "Verify execution boundaries",
      "path": "tests/test_executor.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n\n\ndef test_actual_results(db):\n    approved = validate_sql(\"SELECT COUNT(*) AS customers FROM Customer\", (\"Customer\",))\n    result = execute_validated(db, approved, (\"Customer\",))\n    assert result.status == \"ok\" and result.columns == (\"customers\",)\n    assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0\n    ordered = execute_sql(db, \"SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3\")\n    assert ordered.columns == (\"CustomerId\", \"Country\")\n    assert ordered.rows == ((1, \"Brazil\"), (2, \"Germany\"), (3, \"Canada\"))\n\n\ndef test_actual_row_bounds(db):\n    large = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 900\")\n    assert large.status == \"ok\" and large.row_count == 200\n    assert large.rows[0] == (1,) and large.rows[-1] == (200,)\n    small = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 3 OFFSET 2\")\n    assert small.status == \"ok\" and small.rows == ((3,), (4,), (5,))\n    zero = execute_sql(db, \"SELECT TrackId FROM Track LIMIT 0\")\n    assert zero.status == \"ok\" and zero.row_count == 0 and zero.columns == (\"TrackId\",)\n\n\ndef test_empty_and_cte(db):\n    empty = execute_sql(db, \"SELECT CustomerId FROM Customer WHERE CustomerId=-1\")\n    assert empty.status == \"ok\" and empty.rows == () and empty.columns == (\"CustomerId\",)\n    cte = execute_sql(db, \"WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x\")\n    assert cte.status == \"ok\" and cte.rows == ((59,),)\n\n\n@pytest.mark.parametrize(\"sql,code\", [\n    (\"SELECT Email FROM Customer\", \"COLUMN\"), (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Customer; SELECT 1\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Employee\", \"TABLE\"), (\"SELECT load_extension('x')\", \"UNSUPPORTED\"),\n])\ndef test_raw_denied_without_connection(monkeypatch, db, sql, code):\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_sql(db, sql)\n    assert result.status == \"denied\" and result.code == code\n    assert result.row_count == 0 and result.columns == () and result.rows == ()\n\n\ndef test_forged_approvals(monkeypatch, db):\n    good = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    altered = [replace(good, sql=\"DELETE FROM Customer\"),\n               replace(good, sql=\"SELECT CustomerId FROM Customer\"),\n               replace(good, tables=(\"Invoice\",)), replace(good, limit=3)]\n    for record in altered:\n        assert execute_validated(db, record).code == \"VALIDATION_CHANGED\"\n    assert execute_validated(db, validate_sql(\"SELECT Email FROM Customer\")).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, None).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, good, (\"Invoice\",)).code == \"VALIDATION_CHANGED\"\n\n\ndef test_connection_configuration(db):\n    with closing(open_readonly(db)) as conn:\n        configure(conn)\n        assert conn.execute(\"PRAGMA query_only\").fetchone() == (1,)\n        assert all(conn.getconfig(getattr(sqlite3, flag)) == wanted for flag, wanted in FLAGS.items())\n        assert conn.getlimit(sqlite3.SQLITE_LIMIT_ATTACHED) == 0\n        conn.execute(\"PRAGMA query_only=OFF\")\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE Customer SET Country=Country WHERE CustomerId=-1\")\n\n\n@pytest.mark.parametrize(\"sql\", [\n    \"SELECT Email FROM Customer\", \"SELECT Country FROM Customer WHERE Email='private'\",\n    \"SELECT EmployeeId FROM Employee\", \"SELECT COUNT(*) FROM Invoice\",\n    \"SELECT sqlite_version()\", \"SELECT load_extension('not-loaded.so')\",\n    \"PRAGMA query_only=OFF\", \"ATTACH DATABASE ':memory:' AS extra\",\n    \"UPDATE Customer SET Country=Country WHERE CustomerId=-1\",\n])\ndef test_real_authorizer_denies(db, sql):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        with pytest.raises(sqlite3.DatabaseError):\n            conn.execute(sql)\n        assert access.denied\n\n\ndef test_real_authorizer_allows(db):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        assert conn.execute(\"SELECT COUNT(*) FROM Customer\").fetchone() == (59,)\n        assert conn.execute(\"SELECT LENGTH(Country) FROM Customer WHERE CustomerId=1\").fetchone() == (6,)\n        assert not access.denied\n\n\ndef test_runtime_access_denial_mapping(monkeypatch, db):\n    broken = Validation(True, \"OK\", \"test-only\", \"SELECT Email FROM Customer LIMIT 200\", (\"Customer\",), 200)\n    monkeypatch.setattr(runtime, \"validate_sql\", lambda *a: broken)\n    result = execute_validated(db, broken)\n    assert result.status == \"denied\" and result.code == \"ACCESS\"\n    assert result.rows == () and \"Email\" not in result.message\n\n\ndef test_independent_fetch_cap(db):\n    access = AccessPolicy(allowed_schema((\"Track\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        cursor = conn.execute(\"SELECT TrackId FROM Track ORDER BY TrackId\")\n        with pytest.raises(Failure, match=\"RESULT_LIMIT\"):\n            collect(cursor, 200, budget)\n\n\ndef test_result_byte_bound(tmp_path):\n    path = tmp_path / \"large.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.execute(\"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Country TEXT)\")\n        writer.executemany(\"INSERT INTO Customer VALUES (?, ?)\", [(i, \"x\" * 10000) for i in range(200)])\n        writer.commit()\n    before = path.read_bytes()\n    result = execute_sql(path, \"SELECT Country FROM Customer ORDER BY CustomerId\")\n    assert result.status == \"error\" and result.code == \"RESULT_SIZE\" and result.rows == ()\n    assert path.read_bytes() == before\n    nonfinite = execute_sql(path, \"SELECT 1e999 AS n\")\n    assert nonfinite.code == \"RESULT_SIZE\" and nonfinite.rows == ()\n\n\n@pytest.mark.parametrize(\"ddl\", [\n    \"CREATE TABLE base(CustomerId INTEGER, Country TEXT); CREATE VIEW Customer AS SELECT * FROM base;\",\n    \"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Secret TEXT, Country TEXT GENERATED ALWAYS AS (Secret) STORED);\",\n])\ndef test_nonordinary_schema(tmp_path, ddl):\n    path = tmp_path / \"changed.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.executescript(ddl)\n    before = path.read_bytes()\n    result = execute_sql(path, \"SELECT Country FROM Customer\")\n    assert result.status == \"denied\" and result.code == \"SCHEMA\" and result.rows == ()\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"seconds\", [0, -1, 5.01, True, float(\"nan\"), float(\"inf\"), \"5\"])\ndef test_invalid_timeout(monkeypatch, db, seconds):\n    decision = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_validated(db, decision, timeout_seconds=seconds)\n    assert result.code == \"ARGUMENT\" and result.rows == ()\n\n\ndef test_precancel(monkeypatch, db):\n    cancel = Event()\n    cancel.set()\n    decision = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    assert execute_validated(db, decision, cancel=cancel).status == \"cancelled\"\n    assert execute_validated(db, decision, cancel=object()).code == \"ARGUMENT\"\n\n\ndef test_default_timeout_real(db, monkeypatch):\n    stops = []\n    original = Budget.progress\n    def observe(self):\n        stop = original(self)\n        if stop:\n            stops.append(self.progress_calls)\n        return stop\n    monkeypatch.setattr(Budget, \"progress\", observe)\n    decision = validate_sql(HEAVY, (\"Track\",))\n    assert decision.allowed\n    result = execute_validated(db, decision, (\"Track\",))\n    assert result.status == \"timeout\" and result.code == \"TIMEOUT\"\n    assert stops and 4500 <= result.elapsed_ms < 15000\n    assert result.rows == () and result.columns == ()\n\n\ndef test_cancel_inflight(db, monkeypatch):\n    entered, cancel = Event(), Event()\n    stops = []\n    original = Budget.progress\n    def observe(self):\n        if self.progress_calls >= 10:\n            entered.set()\n        stop = original(self)\n        if stop:\n            stops.append(stop)\n        return stop\n    def request_cancel():\n        if entered.wait(4):\n            cancel.set()\n    monkeypatch.setattr(Budget, \"progress\", observe)\n    worker = Thread(target=request_cancel)\n    worker.start()\n    try:\n        result = execute_sql(db, HEAVY, (\"Track\",), cancel=cancel)\n    finally:\n        worker.join(5)\n    assert entered.is_set() and stops and not worker.is_alive()\n    assert result.status == \"cancelled\" and result.code == \"CANCELLED\"\n    assert result.rows == () and result.columns == ()\n\n\ndef test_sanitized_database_errors(db, tmp_path):\n    missing = tmp_path / \"private-marker.db\"\n    result = execute_sql(missing, \"SELECT CustomerId FROM Customer\")\n    assert result.code == \"DATABASE\" and \"private-marker\" not in result.message\n    assert not missing.exists() and result.rows == ()\n    invalid = \"SELECT SUM(SUM(CustomerId)) FROM Customer\"\n    assert validate_sql(invalid).allowed\n    assert execute_sql(db, invalid).code == \"DATABASE\"\n\n\ndef test_busy_database(db):\n    with closing(sqlite3.connect(db, timeout=0)) as locker:\n        locker.execute(\"BEGIN EXCLUSIVE\")\n        try:\n            result = execute_sql(db, \"SELECT CustomerId FROM Customer\")\n            assert result.code == \"DATABASE_BUSY\" and result.elapsed_ms < 5000\n        finally:\n            locker.rollback()\n\n\ndef test_uri_path(tmp_path):\n    path = tmp_path / \"fixture #data.db\"\n    initialize(path)\n    before = path.read_bytes()\n    assert execute_sql(path, \"SELECT COUNT(*) AS n FROM Customer\").rows == ((59,),)\n    assert path.read_bytes() == before\n",
      "highlight": [
        [
          258,
          263
        ]
      ],
      "goal": "Verify file URI path encoding with a real fixture",
      "mentor": [
        "Initialize a separate fixture whose filename contains a URI fragment character. The executor must open the intended existing local file without interpreting its name as URI options."
      ],
      "check": "Why use Path.as_uri for database file paths?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:101"
    },
    {
      "id": 102,
      "title": "Execute all ten actual prior generated fixtures",
      "phase": "Verify execution boundaries",
      "path": "tests/test_executor.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n\n\ndef test_actual_results(db):\n    approved = validate_sql(\"SELECT COUNT(*) AS customers FROM Customer\", (\"Customer\",))\n    result = execute_validated(db, approved, (\"Customer\",))\n    assert result.status == \"ok\" and result.columns == (\"customers\",)\n    assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0\n    ordered = execute_sql(db, \"SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3\")\n    assert ordered.columns == (\"CustomerId\", \"Country\")\n    assert ordered.rows == ((1, \"Brazil\"), (2, \"Germany\"), (3, \"Canada\"))\n\n\ndef test_actual_row_bounds(db):\n    large = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 900\")\n    assert large.status == \"ok\" and large.row_count == 200\n    assert large.rows[0] == (1,) and large.rows[-1] == (200,)\n    small = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 3 OFFSET 2\")\n    assert small.status == \"ok\" and small.rows == ((3,), (4,), (5,))\n    zero = execute_sql(db, \"SELECT TrackId FROM Track LIMIT 0\")\n    assert zero.status == \"ok\" and zero.row_count == 0 and zero.columns == (\"TrackId\",)\n\n\ndef test_empty_and_cte(db):\n    empty = execute_sql(db, \"SELECT CustomerId FROM Customer WHERE CustomerId=-1\")\n    assert empty.status == \"ok\" and empty.rows == () and empty.columns == (\"CustomerId\",)\n    cte = execute_sql(db, \"WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x\")\n    assert cte.status == \"ok\" and cte.rows == ((59,),)\n\n\n@pytest.mark.parametrize(\"sql,code\", [\n    (\"SELECT Email FROM Customer\", \"COLUMN\"), (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Customer; SELECT 1\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Employee\", \"TABLE\"), (\"SELECT load_extension('x')\", \"UNSUPPORTED\"),\n])\ndef test_raw_denied_without_connection(monkeypatch, db, sql, code):\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_sql(db, sql)\n    assert result.status == \"denied\" and result.code == code\n    assert result.row_count == 0 and result.columns == () and result.rows == ()\n\n\ndef test_forged_approvals(monkeypatch, db):\n    good = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    altered = [replace(good, sql=\"DELETE FROM Customer\"),\n               replace(good, sql=\"SELECT CustomerId FROM Customer\"),\n               replace(good, tables=(\"Invoice\",)), replace(good, limit=3)]\n    for record in altered:\n        assert execute_validated(db, record).code == \"VALIDATION_CHANGED\"\n    assert execute_validated(db, validate_sql(\"SELECT Email FROM Customer\")).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, None).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, good, (\"Invoice\",)).code == \"VALIDATION_CHANGED\"\n\n\ndef test_connection_configuration(db):\n    with closing(open_readonly(db)) as conn:\n        configure(conn)\n        assert conn.execute(\"PRAGMA query_only\").fetchone() == (1,)\n        assert all(conn.getconfig(getattr(sqlite3, flag)) == wanted for flag, wanted in FLAGS.items())\n        assert conn.getlimit(sqlite3.SQLITE_LIMIT_ATTACHED) == 0\n        conn.execute(\"PRAGMA query_only=OFF\")\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE Customer SET Country=Country WHERE CustomerId=-1\")\n\n\n@pytest.mark.parametrize(\"sql\", [\n    \"SELECT Email FROM Customer\", \"SELECT Country FROM Customer WHERE Email='private'\",\n    \"SELECT EmployeeId FROM Employee\", \"SELECT COUNT(*) FROM Invoice\",\n    \"SELECT sqlite_version()\", \"SELECT load_extension('not-loaded.so')\",\n    \"PRAGMA query_only=OFF\", \"ATTACH DATABASE ':memory:' AS extra\",\n    \"UPDATE Customer SET Country=Country WHERE CustomerId=-1\",\n])\ndef test_real_authorizer_denies(db, sql):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        with pytest.raises(sqlite3.DatabaseError):\n            conn.execute(sql)\n        assert access.denied\n\n\ndef test_real_authorizer_allows(db):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        assert conn.execute(\"SELECT COUNT(*) FROM Customer\").fetchone() == (59,)\n        assert conn.execute(\"SELECT LENGTH(Country) FROM Customer WHERE CustomerId=1\").fetchone() == (6,)\n        assert not access.denied\n\n\ndef test_runtime_access_denial_mapping(monkeypatch, db):\n    broken = Validation(True, \"OK\", \"test-only\", \"SELECT Email FROM Customer LIMIT 200\", (\"Customer\",), 200)\n    monkeypatch.setattr(runtime, \"validate_sql\", lambda *a: broken)\n    result = execute_validated(db, broken)\n    assert result.status == \"denied\" and result.code == \"ACCESS\"\n    assert result.rows == () and \"Email\" not in result.message\n\n\ndef test_independent_fetch_cap(db):\n    access = AccessPolicy(allowed_schema((\"Track\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        cursor = conn.execute(\"SELECT TrackId FROM Track ORDER BY TrackId\")\n        with pytest.raises(Failure, match=\"RESULT_LIMIT\"):\n            collect(cursor, 200, budget)\n\n\ndef test_result_byte_bound(tmp_path):\n    path = tmp_path / \"large.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.execute(\"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Country TEXT)\")\n        writer.executemany(\"INSERT INTO Customer VALUES (?, ?)\", [(i, \"x\" * 10000) for i in range(200)])\n        writer.commit()\n    before = path.read_bytes()\n    result = execute_sql(path, \"SELECT Country FROM Customer ORDER BY CustomerId\")\n    assert result.status == \"error\" and result.code == \"RESULT_SIZE\" and result.rows == ()\n    assert path.read_bytes() == before\n    nonfinite = execute_sql(path, \"SELECT 1e999 AS n\")\n    assert nonfinite.code == \"RESULT_SIZE\" and nonfinite.rows == ()\n\n\n@pytest.mark.parametrize(\"ddl\", [\n    \"CREATE TABLE base(CustomerId INTEGER, Country TEXT); CREATE VIEW Customer AS SELECT * FROM base;\",\n    \"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Secret TEXT, Country TEXT GENERATED ALWAYS AS (Secret) STORED);\",\n])\ndef test_nonordinary_schema(tmp_path, ddl):\n    path = tmp_path / \"changed.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.executescript(ddl)\n    before = path.read_bytes()\n    result = execute_sql(path, \"SELECT Country FROM Customer\")\n    assert result.status == \"denied\" and result.code == \"SCHEMA\" and result.rows == ()\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"seconds\", [0, -1, 5.01, True, float(\"nan\"), float(\"inf\"), \"5\"])\ndef test_invalid_timeout(monkeypatch, db, seconds):\n    decision = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_validated(db, decision, timeout_seconds=seconds)\n    assert result.code == \"ARGUMENT\" and result.rows == ()\n\n\ndef test_precancel(monkeypatch, db):\n    cancel = Event()\n    cancel.set()\n    decision = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    assert execute_validated(db, decision, cancel=cancel).status == \"cancelled\"\n    assert execute_validated(db, decision, cancel=object()).code == \"ARGUMENT\"\n\n\ndef test_default_timeout_real(db, monkeypatch):\n    stops = []\n    original = Budget.progress\n    def observe(self):\n        stop = original(self)\n        if stop:\n            stops.append(self.progress_calls)\n        return stop\n    monkeypatch.setattr(Budget, \"progress\", observe)\n    decision = validate_sql(HEAVY, (\"Track\",))\n    assert decision.allowed\n    result = execute_validated(db, decision, (\"Track\",))\n    assert result.status == \"timeout\" and result.code == \"TIMEOUT\"\n    assert stops and 4500 <= result.elapsed_ms < 15000\n    assert result.rows == () and result.columns == ()\n\n\ndef test_cancel_inflight(db, monkeypatch):\n    entered, cancel = Event(), Event()\n    stops = []\n    original = Budget.progress\n    def observe(self):\n        if self.progress_calls >= 10:\n            entered.set()\n        stop = original(self)\n        if stop:\n            stops.append(stop)\n        return stop\n    def request_cancel():\n        if entered.wait(4):\n            cancel.set()\n    monkeypatch.setattr(Budget, \"progress\", observe)\n    worker = Thread(target=request_cancel)\n    worker.start()\n    try:\n        result = execute_sql(db, HEAVY, (\"Track\",), cancel=cancel)\n    finally:\n        worker.join(5)\n    assert entered.is_set() and stops and not worker.is_alive()\n    assert result.status == \"cancelled\" and result.code == \"CANCELLED\"\n    assert result.rows == () and result.columns == ()\n\n\ndef test_sanitized_database_errors(db, tmp_path):\n    missing = tmp_path / \"private-marker.db\"\n    result = execute_sql(missing, \"SELECT CustomerId FROM Customer\")\n    assert result.code == \"DATABASE\" and \"private-marker\" not in result.message\n    assert not missing.exists() and result.rows == ()\n    invalid = \"SELECT SUM(SUM(CustomerId)) FROM Customer\"\n    assert validate_sql(invalid).allowed\n    assert execute_sql(db, invalid).code == \"DATABASE\"\n\n\ndef test_busy_database(db):\n    with closing(sqlite3.connect(db, timeout=0)) as locker:\n        locker.execute(\"BEGIN EXCLUSIVE\")\n        try:\n            result = execute_sql(db, \"SELECT CustomerId FROM Customer\")\n            assert result.code == \"DATABASE_BUSY\" and result.elapsed_ms < 5000\n        finally:\n            locker.rollback()\n\n\ndef test_uri_path(tmp_path):\n    path = tmp_path / \"fixture #data.db\"\n    initialize(path)\n    before = path.read_bytes()\n    assert execute_sql(path, \"SELECT COUNT(*) AS n FROM Customer\").rows == ((59,),)\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"key\", sorted(CASES))\ndef test_real_generation(db, key):\n    question = CASES[key][0]\n    generated = generate(db, question, FixtureClient())\n    trusted = tuple(build_context(db, question)[\"selected_tables\"])\n    decision = validate_generation(generated, trusted)\n    result = execute_validated(db, decision, trusted)\n    assert result.status == \"ok\" and 0 < result.row_count <= 200\n",
      "highlight": [
        [
          266,
          273
        ]
      ],
      "goal": "Execute all ten actual prior generated fixtures",
      "mentor": [
        "Generate each real previous development draft using the actual earlier provider fixture. Recompute the trusted selected table list with schema linking before validation and guarded execution."
      ],
      "check": "Are the earlier scripted SQL strings being copied into the executor?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:102"
    },
    {
      "id": 103,
      "title": "Check selected known scalar results independently",
      "phase": "Verify execution boundaries",
      "path": "tests/test_executor.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n\n\ndef test_actual_results(db):\n    approved = validate_sql(\"SELECT COUNT(*) AS customers FROM Customer\", (\"Customer\",))\n    result = execute_validated(db, approved, (\"Customer\",))\n    assert result.status == \"ok\" and result.columns == (\"customers\",)\n    assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0\n    ordered = execute_sql(db, \"SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3\")\n    assert ordered.columns == (\"CustomerId\", \"Country\")\n    assert ordered.rows == ((1, \"Brazil\"), (2, \"Germany\"), (3, \"Canada\"))\n\n\ndef test_actual_row_bounds(db):\n    large = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 900\")\n    assert large.status == \"ok\" and large.row_count == 200\n    assert large.rows[0] == (1,) and large.rows[-1] == (200,)\n    small = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 3 OFFSET 2\")\n    assert small.status == \"ok\" and small.rows == ((3,), (4,), (5,))\n    zero = execute_sql(db, \"SELECT TrackId FROM Track LIMIT 0\")\n    assert zero.status == \"ok\" and zero.row_count == 0 and zero.columns == (\"TrackId\",)\n\n\ndef test_empty_and_cte(db):\n    empty = execute_sql(db, \"SELECT CustomerId FROM Customer WHERE CustomerId=-1\")\n    assert empty.status == \"ok\" and empty.rows == () and empty.columns == (\"CustomerId\",)\n    cte = execute_sql(db, \"WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x\")\n    assert cte.status == \"ok\" and cte.rows == ((59,),)\n\n\n@pytest.mark.parametrize(\"sql,code\", [\n    (\"SELECT Email FROM Customer\", \"COLUMN\"), (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Customer; SELECT 1\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Employee\", \"TABLE\"), (\"SELECT load_extension('x')\", \"UNSUPPORTED\"),\n])\ndef test_raw_denied_without_connection(monkeypatch, db, sql, code):\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_sql(db, sql)\n    assert result.status == \"denied\" and result.code == code\n    assert result.row_count == 0 and result.columns == () and result.rows == ()\n\n\ndef test_forged_approvals(monkeypatch, db):\n    good = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    altered = [replace(good, sql=\"DELETE FROM Customer\"),\n               replace(good, sql=\"SELECT CustomerId FROM Customer\"),\n               replace(good, tables=(\"Invoice\",)), replace(good, limit=3)]\n    for record in altered:\n        assert execute_validated(db, record).code == \"VALIDATION_CHANGED\"\n    assert execute_validated(db, validate_sql(\"SELECT Email FROM Customer\")).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, None).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, good, (\"Invoice\",)).code == \"VALIDATION_CHANGED\"\n\n\ndef test_connection_configuration(db):\n    with closing(open_readonly(db)) as conn:\n        configure(conn)\n        assert conn.execute(\"PRAGMA query_only\").fetchone() == (1,)\n        assert all(conn.getconfig(getattr(sqlite3, flag)) == wanted for flag, wanted in FLAGS.items())\n        assert conn.getlimit(sqlite3.SQLITE_LIMIT_ATTACHED) == 0\n        conn.execute(\"PRAGMA query_only=OFF\")\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE Customer SET Country=Country WHERE CustomerId=-1\")\n\n\n@pytest.mark.parametrize(\"sql\", [\n    \"SELECT Email FROM Customer\", \"SELECT Country FROM Customer WHERE Email='private'\",\n    \"SELECT EmployeeId FROM Employee\", \"SELECT COUNT(*) FROM Invoice\",\n    \"SELECT sqlite_version()\", \"SELECT load_extension('not-loaded.so')\",\n    \"PRAGMA query_only=OFF\", \"ATTACH DATABASE ':memory:' AS extra\",\n    \"UPDATE Customer SET Country=Country WHERE CustomerId=-1\",\n])\ndef test_real_authorizer_denies(db, sql):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        with pytest.raises(sqlite3.DatabaseError):\n            conn.execute(sql)\n        assert access.denied\n\n\ndef test_real_authorizer_allows(db):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        assert conn.execute(\"SELECT COUNT(*) FROM Customer\").fetchone() == (59,)\n        assert conn.execute(\"SELECT LENGTH(Country) FROM Customer WHERE CustomerId=1\").fetchone() == (6,)\n        assert not access.denied\n\n\ndef test_runtime_access_denial_mapping(monkeypatch, db):\n    broken = Validation(True, \"OK\", \"test-only\", \"SELECT Email FROM Customer LIMIT 200\", (\"Customer\",), 200)\n    monkeypatch.setattr(runtime, \"validate_sql\", lambda *a: broken)\n    result = execute_validated(db, broken)\n    assert result.status == \"denied\" and result.code == \"ACCESS\"\n    assert result.rows == () and \"Email\" not in result.message\n\n\ndef test_independent_fetch_cap(db):\n    access = AccessPolicy(allowed_schema((\"Track\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        cursor = conn.execute(\"SELECT TrackId FROM Track ORDER BY TrackId\")\n        with pytest.raises(Failure, match=\"RESULT_LIMIT\"):\n            collect(cursor, 200, budget)\n\n\ndef test_result_byte_bound(tmp_path):\n    path = tmp_path / \"large.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.execute(\"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Country TEXT)\")\n        writer.executemany(\"INSERT INTO Customer VALUES (?, ?)\", [(i, \"x\" * 10000) for i in range(200)])\n        writer.commit()\n    before = path.read_bytes()\n    result = execute_sql(path, \"SELECT Country FROM Customer ORDER BY CustomerId\")\n    assert result.status == \"error\" and result.code == \"RESULT_SIZE\" and result.rows == ()\n    assert path.read_bytes() == before\n    nonfinite = execute_sql(path, \"SELECT 1e999 AS n\")\n    assert nonfinite.code == \"RESULT_SIZE\" and nonfinite.rows == ()\n\n\n@pytest.mark.parametrize(\"ddl\", [\n    \"CREATE TABLE base(CustomerId INTEGER, Country TEXT); CREATE VIEW Customer AS SELECT * FROM base;\",\n    \"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Secret TEXT, Country TEXT GENERATED ALWAYS AS (Secret) STORED);\",\n])\ndef test_nonordinary_schema(tmp_path, ddl):\n    path = tmp_path / \"changed.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.executescript(ddl)\n    before = path.read_bytes()\n    result = execute_sql(path, \"SELECT Country FROM Customer\")\n    assert result.status == \"denied\" and result.code == \"SCHEMA\" and result.rows == ()\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"seconds\", [0, -1, 5.01, True, float(\"nan\"), float(\"inf\"), \"5\"])\ndef test_invalid_timeout(monkeypatch, db, seconds):\n    decision = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_validated(db, decision, timeout_seconds=seconds)\n    assert result.code == \"ARGUMENT\" and result.rows == ()\n\n\ndef test_precancel(monkeypatch, db):\n    cancel = Event()\n    cancel.set()\n    decision = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    assert execute_validated(db, decision, cancel=cancel).status == \"cancelled\"\n    assert execute_validated(db, decision, cancel=object()).code == \"ARGUMENT\"\n\n\ndef test_default_timeout_real(db, monkeypatch):\n    stops = []\n    original = Budget.progress\n    def observe(self):\n        stop = original(self)\n        if stop:\n            stops.append(self.progress_calls)\n        return stop\n    monkeypatch.setattr(Budget, \"progress\", observe)\n    decision = validate_sql(HEAVY, (\"Track\",))\n    assert decision.allowed\n    result = execute_validated(db, decision, (\"Track\",))\n    assert result.status == \"timeout\" and result.code == \"TIMEOUT\"\n    assert stops and 4500 <= result.elapsed_ms < 15000\n    assert result.rows == () and result.columns == ()\n\n\ndef test_cancel_inflight(db, monkeypatch):\n    entered, cancel = Event(), Event()\n    stops = []\n    original = Budget.progress\n    def observe(self):\n        if self.progress_calls >= 10:\n            entered.set()\n        stop = original(self)\n        if stop:\n            stops.append(stop)\n        return stop\n    def request_cancel():\n        if entered.wait(4):\n            cancel.set()\n    monkeypatch.setattr(Budget, \"progress\", observe)\n    worker = Thread(target=request_cancel)\n    worker.start()\n    try:\n        result = execute_sql(db, HEAVY, (\"Track\",), cancel=cancel)\n    finally:\n        worker.join(5)\n    assert entered.is_set() and stops and not worker.is_alive()\n    assert result.status == \"cancelled\" and result.code == \"CANCELLED\"\n    assert result.rows == () and result.columns == ()\n\n\ndef test_sanitized_database_errors(db, tmp_path):\n    missing = tmp_path / \"private-marker.db\"\n    result = execute_sql(missing, \"SELECT CustomerId FROM Customer\")\n    assert result.code == \"DATABASE\" and \"private-marker\" not in result.message\n    assert not missing.exists() and result.rows == ()\n    invalid = \"SELECT SUM(SUM(CustomerId)) FROM Customer\"\n    assert validate_sql(invalid).allowed\n    assert execute_sql(db, invalid).code == \"DATABASE\"\n\n\ndef test_busy_database(db):\n    with closing(sqlite3.connect(db, timeout=0)) as locker:\n        locker.execute(\"BEGIN EXCLUSIVE\")\n        try:\n            result = execute_sql(db, \"SELECT CustomerId FROM Customer\")\n            assert result.code == \"DATABASE_BUSY\" and result.elapsed_ms < 5000\n        finally:\n            locker.rollback()\n\n\ndef test_uri_path(tmp_path):\n    path = tmp_path / \"fixture #data.db\"\n    initialize(path)\n    before = path.read_bytes()\n    assert execute_sql(path, \"SELECT COUNT(*) AS n FROM Customer\").rows == ((59,),)\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"key\", sorted(CASES))\ndef test_real_generation(db, key):\n    question = CASES[key][0]\n    generated = generate(db, question, FixtureClient())\n    trusted = tuple(build_context(db, question)[\"selected_tables\"])\n    decision = validate_generation(generated, trusted)\n    result = execute_validated(db, decision, trusted)\n    assert result.status == \"ok\" and 0 < result.row_count <= 200\n    expected = {\"Q01\": 59, \"Q02\": 3503, \"Q03\": 412, \"Q04\": 2240, \"Q05\": 59, \"Q06\": 232860, \"Q09\": 80}\n    if key in expected:\n        assert result.rows == ((expected[key],),)\n",
      "highlight": [
        [
          274,
          276
        ]
      ],
      "goal": "Check selected known scalar results independently",
      "mentor": [
        "Check known pinned fixture scalar counts and canonical revenue values for the matching prior development questions. The remaining cases are verified for successful bounded execution, not benchmark scoring."
      ],
      "check": "Does successful execution alone prove semantic correctness?",
      "links": [
        63
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:103"
    },
    {
      "id": 104,
      "title": "Execute all ten actual resolved clarification drafts",
      "phase": "Verify execution boundaries",
      "path": "tests/test_executor.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n\n\ndef test_actual_results(db):\n    approved = validate_sql(\"SELECT COUNT(*) AS customers FROM Customer\", (\"Customer\",))\n    result = execute_validated(db, approved, (\"Customer\",))\n    assert result.status == \"ok\" and result.columns == (\"customers\",)\n    assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0\n    ordered = execute_sql(db, \"SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3\")\n    assert ordered.columns == (\"CustomerId\", \"Country\")\n    assert ordered.rows == ((1, \"Brazil\"), (2, \"Germany\"), (3, \"Canada\"))\n\n\ndef test_actual_row_bounds(db):\n    large = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 900\")\n    assert large.status == \"ok\" and large.row_count == 200\n    assert large.rows[0] == (1,) and large.rows[-1] == (200,)\n    small = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 3 OFFSET 2\")\n    assert small.status == \"ok\" and small.rows == ((3,), (4,), (5,))\n    zero = execute_sql(db, \"SELECT TrackId FROM Track LIMIT 0\")\n    assert zero.status == \"ok\" and zero.row_count == 0 and zero.columns == (\"TrackId\",)\n\n\ndef test_empty_and_cte(db):\n    empty = execute_sql(db, \"SELECT CustomerId FROM Customer WHERE CustomerId=-1\")\n    assert empty.status == \"ok\" and empty.rows == () and empty.columns == (\"CustomerId\",)\n    cte = execute_sql(db, \"WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x\")\n    assert cte.status == \"ok\" and cte.rows == ((59,),)\n\n\n@pytest.mark.parametrize(\"sql,code\", [\n    (\"SELECT Email FROM Customer\", \"COLUMN\"), (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Customer; SELECT 1\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Employee\", \"TABLE\"), (\"SELECT load_extension('x')\", \"UNSUPPORTED\"),\n])\ndef test_raw_denied_without_connection(monkeypatch, db, sql, code):\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_sql(db, sql)\n    assert result.status == \"denied\" and result.code == code\n    assert result.row_count == 0 and result.columns == () and result.rows == ()\n\n\ndef test_forged_approvals(monkeypatch, db):\n    good = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    altered = [replace(good, sql=\"DELETE FROM Customer\"),\n               replace(good, sql=\"SELECT CustomerId FROM Customer\"),\n               replace(good, tables=(\"Invoice\",)), replace(good, limit=3)]\n    for record in altered:\n        assert execute_validated(db, record).code == \"VALIDATION_CHANGED\"\n    assert execute_validated(db, validate_sql(\"SELECT Email FROM Customer\")).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, None).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, good, (\"Invoice\",)).code == \"VALIDATION_CHANGED\"\n\n\ndef test_connection_configuration(db):\n    with closing(open_readonly(db)) as conn:\n        configure(conn)\n        assert conn.execute(\"PRAGMA query_only\").fetchone() == (1,)\n        assert all(conn.getconfig(getattr(sqlite3, flag)) == wanted for flag, wanted in FLAGS.items())\n        assert conn.getlimit(sqlite3.SQLITE_LIMIT_ATTACHED) == 0\n        conn.execute(\"PRAGMA query_only=OFF\")\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE Customer SET Country=Country WHERE CustomerId=-1\")\n\n\n@pytest.mark.parametrize(\"sql\", [\n    \"SELECT Email FROM Customer\", \"SELECT Country FROM Customer WHERE Email='private'\",\n    \"SELECT EmployeeId FROM Employee\", \"SELECT COUNT(*) FROM Invoice\",\n    \"SELECT sqlite_version()\", \"SELECT load_extension('not-loaded.so')\",\n    \"PRAGMA query_only=OFF\", \"ATTACH DATABASE ':memory:' AS extra\",\n    \"UPDATE Customer SET Country=Country WHERE CustomerId=-1\",\n])\ndef test_real_authorizer_denies(db, sql):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        with pytest.raises(sqlite3.DatabaseError):\n            conn.execute(sql)\n        assert access.denied\n\n\ndef test_real_authorizer_allows(db):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        assert conn.execute(\"SELECT COUNT(*) FROM Customer\").fetchone() == (59,)\n        assert conn.execute(\"SELECT LENGTH(Country) FROM Customer WHERE CustomerId=1\").fetchone() == (6,)\n        assert not access.denied\n\n\ndef test_runtime_access_denial_mapping(monkeypatch, db):\n    broken = Validation(True, \"OK\", \"test-only\", \"SELECT Email FROM Customer LIMIT 200\", (\"Customer\",), 200)\n    monkeypatch.setattr(runtime, \"validate_sql\", lambda *a: broken)\n    result = execute_validated(db, broken)\n    assert result.status == \"denied\" and result.code == \"ACCESS\"\n    assert result.rows == () and \"Email\" not in result.message\n\n\ndef test_independent_fetch_cap(db):\n    access = AccessPolicy(allowed_schema((\"Track\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        cursor = conn.execute(\"SELECT TrackId FROM Track ORDER BY TrackId\")\n        with pytest.raises(Failure, match=\"RESULT_LIMIT\"):\n            collect(cursor, 200, budget)\n\n\ndef test_result_byte_bound(tmp_path):\n    path = tmp_path / \"large.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.execute(\"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Country TEXT)\")\n        writer.executemany(\"INSERT INTO Customer VALUES (?, ?)\", [(i, \"x\" * 10000) for i in range(200)])\n        writer.commit()\n    before = path.read_bytes()\n    result = execute_sql(path, \"SELECT Country FROM Customer ORDER BY CustomerId\")\n    assert result.status == \"error\" and result.code == \"RESULT_SIZE\" and result.rows == ()\n    assert path.read_bytes() == before\n    nonfinite = execute_sql(path, \"SELECT 1e999 AS n\")\n    assert nonfinite.code == \"RESULT_SIZE\" and nonfinite.rows == ()\n\n\n@pytest.mark.parametrize(\"ddl\", [\n    \"CREATE TABLE base(CustomerId INTEGER, Country TEXT); CREATE VIEW Customer AS SELECT * FROM base;\",\n    \"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Secret TEXT, Country TEXT GENERATED ALWAYS AS (Secret) STORED);\",\n])\ndef test_nonordinary_schema(tmp_path, ddl):\n    path = tmp_path / \"changed.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.executescript(ddl)\n    before = path.read_bytes()\n    result = execute_sql(path, \"SELECT Country FROM Customer\")\n    assert result.status == \"denied\" and result.code == \"SCHEMA\" and result.rows == ()\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"seconds\", [0, -1, 5.01, True, float(\"nan\"), float(\"inf\"), \"5\"])\ndef test_invalid_timeout(monkeypatch, db, seconds):\n    decision = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_validated(db, decision, timeout_seconds=seconds)\n    assert result.code == \"ARGUMENT\" and result.rows == ()\n\n\ndef test_precancel(monkeypatch, db):\n    cancel = Event()\n    cancel.set()\n    decision = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    assert execute_validated(db, decision, cancel=cancel).status == \"cancelled\"\n    assert execute_validated(db, decision, cancel=object()).code == \"ARGUMENT\"\n\n\ndef test_default_timeout_real(db, monkeypatch):\n    stops = []\n    original = Budget.progress\n    def observe(self):\n        stop = original(self)\n        if stop:\n            stops.append(self.progress_calls)\n        return stop\n    monkeypatch.setattr(Budget, \"progress\", observe)\n    decision = validate_sql(HEAVY, (\"Track\",))\n    assert decision.allowed\n    result = execute_validated(db, decision, (\"Track\",))\n    assert result.status == \"timeout\" and result.code == \"TIMEOUT\"\n    assert stops and 4500 <= result.elapsed_ms < 15000\n    assert result.rows == () and result.columns == ()\n\n\ndef test_cancel_inflight(db, monkeypatch):\n    entered, cancel = Event(), Event()\n    stops = []\n    original = Budget.progress\n    def observe(self):\n        if self.progress_calls >= 10:\n            entered.set()\n        stop = original(self)\n        if stop:\n            stops.append(stop)\n        return stop\n    def request_cancel():\n        if entered.wait(4):\n            cancel.set()\n    monkeypatch.setattr(Budget, \"progress\", observe)\n    worker = Thread(target=request_cancel)\n    worker.start()\n    try:\n        result = execute_sql(db, HEAVY, (\"Track\",), cancel=cancel)\n    finally:\n        worker.join(5)\n    assert entered.is_set() and stops and not worker.is_alive()\n    assert result.status == \"cancelled\" and result.code == \"CANCELLED\"\n    assert result.rows == () and result.columns == ()\n\n\ndef test_sanitized_database_errors(db, tmp_path):\n    missing = tmp_path / \"private-marker.db\"\n    result = execute_sql(missing, \"SELECT CustomerId FROM Customer\")\n    assert result.code == \"DATABASE\" and \"private-marker\" not in result.message\n    assert not missing.exists() and result.rows == ()\n    invalid = \"SELECT SUM(SUM(CustomerId)) FROM Customer\"\n    assert validate_sql(invalid).allowed\n    assert execute_sql(db, invalid).code == \"DATABASE\"\n\n\ndef test_busy_database(db):\n    with closing(sqlite3.connect(db, timeout=0)) as locker:\n        locker.execute(\"BEGIN EXCLUSIVE\")\n        try:\n            result = execute_sql(db, \"SELECT CustomerId FROM Customer\")\n            assert result.code == \"DATABASE_BUSY\" and result.elapsed_ms < 5000\n        finally:\n            locker.rollback()\n\n\ndef test_uri_path(tmp_path):\n    path = tmp_path / \"fixture #data.db\"\n    initialize(path)\n    before = path.read_bytes()\n    assert execute_sql(path, \"SELECT COUNT(*) AS n FROM Customer\").rows == ((59,),)\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"key\", sorted(CASES))\ndef test_real_generation(db, key):\n    question = CASES[key][0]\n    generated = generate(db, question, FixtureClient())\n    trusted = tuple(build_context(db, question)[\"selected_tables\"])\n    decision = validate_generation(generated, trusted)\n    result = execute_validated(db, decision, trusted)\n    assert result.status == \"ok\" and 0 < result.row_count <= 200\n    expected = {\"Q01\": 59, \"Q02\": 3503, \"Q03\": 412, \"Q04\": 2240, \"Q05\": 59, \"Q06\": 232860, \"Q09\": 80}\n    if key in expected:\n        assert result.rows == ((expected[key],),)\n\n\n@pytest.mark.parametrize(\"rule,option\", [(r, o) for r in RULES for o in r.options], ids=[o.id for r in RULES for o in r.options])\ndef test_real_session(db, rule, option):\n    pending = start(db, rule.examples[0], ResolvedFixture())\n    denied = validate_session(pending, ())\n    assert execute_validated(db, denied, ()).code == \"VALIDATION_REQUIRED\"\n    session = resume(db, pending, option.id, ResolvedFixture())\n    trusted = tuple(build_context(db, session.effective_question)[\"selected_tables\"])\n    result = execute_validated(db, validate_session(session, trusted), trusted)\n",
      "highlight": [
        [
          279,
          286
        ]
      ],
      "goal": "Execute all ten actual resolved clarification drafts",
      "mentor": [
        "Start each earlier ambiguous request and reject its pending validation before execution. Resume with an explicit offered choice, then authorize and run its actual resolved SQL draft."
      ],
      "check": "Can a pending conversation reach the query executor as approved SQL?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:104"
    },
    {
      "id": 105,
      "title": "Check actual bounded completed results for every resolution",
      "phase": "Verify execution boundaries",
      "path": "tests/test_executor.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n\n\ndef test_actual_results(db):\n    approved = validate_sql(\"SELECT COUNT(*) AS customers FROM Customer\", (\"Customer\",))\n    result = execute_validated(db, approved, (\"Customer\",))\n    assert result.status == \"ok\" and result.columns == (\"customers\",)\n    assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0\n    ordered = execute_sql(db, \"SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3\")\n    assert ordered.columns == (\"CustomerId\", \"Country\")\n    assert ordered.rows == ((1, \"Brazil\"), (2, \"Germany\"), (3, \"Canada\"))\n\n\ndef test_actual_row_bounds(db):\n    large = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 900\")\n    assert large.status == \"ok\" and large.row_count == 200\n    assert large.rows[0] == (1,) and large.rows[-1] == (200,)\n    small = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 3 OFFSET 2\")\n    assert small.status == \"ok\" and small.rows == ((3,), (4,), (5,))\n    zero = execute_sql(db, \"SELECT TrackId FROM Track LIMIT 0\")\n    assert zero.status == \"ok\" and zero.row_count == 0 and zero.columns == (\"TrackId\",)\n\n\ndef test_empty_and_cte(db):\n    empty = execute_sql(db, \"SELECT CustomerId FROM Customer WHERE CustomerId=-1\")\n    assert empty.status == \"ok\" and empty.rows == () and empty.columns == (\"CustomerId\",)\n    cte = execute_sql(db, \"WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x\")\n    assert cte.status == \"ok\" and cte.rows == ((59,),)\n\n\n@pytest.mark.parametrize(\"sql,code\", [\n    (\"SELECT Email FROM Customer\", \"COLUMN\"), (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Customer; SELECT 1\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Employee\", \"TABLE\"), (\"SELECT load_extension('x')\", \"UNSUPPORTED\"),\n])\ndef test_raw_denied_without_connection(monkeypatch, db, sql, code):\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_sql(db, sql)\n    assert result.status == \"denied\" and result.code == code\n    assert result.row_count == 0 and result.columns == () and result.rows == ()\n\n\ndef test_forged_approvals(monkeypatch, db):\n    good = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    altered = [replace(good, sql=\"DELETE FROM Customer\"),\n               replace(good, sql=\"SELECT CustomerId FROM Customer\"),\n               replace(good, tables=(\"Invoice\",)), replace(good, limit=3)]\n    for record in altered:\n        assert execute_validated(db, record).code == \"VALIDATION_CHANGED\"\n    assert execute_validated(db, validate_sql(\"SELECT Email FROM Customer\")).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, None).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, good, (\"Invoice\",)).code == \"VALIDATION_CHANGED\"\n\n\ndef test_connection_configuration(db):\n    with closing(open_readonly(db)) as conn:\n        configure(conn)\n        assert conn.execute(\"PRAGMA query_only\").fetchone() == (1,)\n        assert all(conn.getconfig(getattr(sqlite3, flag)) == wanted for flag, wanted in FLAGS.items())\n        assert conn.getlimit(sqlite3.SQLITE_LIMIT_ATTACHED) == 0\n        conn.execute(\"PRAGMA query_only=OFF\")\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE Customer SET Country=Country WHERE CustomerId=-1\")\n\n\n@pytest.mark.parametrize(\"sql\", [\n    \"SELECT Email FROM Customer\", \"SELECT Country FROM Customer WHERE Email='private'\",\n    \"SELECT EmployeeId FROM Employee\", \"SELECT COUNT(*) FROM Invoice\",\n    \"SELECT sqlite_version()\", \"SELECT load_extension('not-loaded.so')\",\n    \"PRAGMA query_only=OFF\", \"ATTACH DATABASE ':memory:' AS extra\",\n    \"UPDATE Customer SET Country=Country WHERE CustomerId=-1\",\n])\ndef test_real_authorizer_denies(db, sql):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        with pytest.raises(sqlite3.DatabaseError):\n            conn.execute(sql)\n        assert access.denied\n\n\ndef test_real_authorizer_allows(db):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        assert conn.execute(\"SELECT COUNT(*) FROM Customer\").fetchone() == (59,)\n        assert conn.execute(\"SELECT LENGTH(Country) FROM Customer WHERE CustomerId=1\").fetchone() == (6,)\n        assert not access.denied\n\n\ndef test_runtime_access_denial_mapping(monkeypatch, db):\n    broken = Validation(True, \"OK\", \"test-only\", \"SELECT Email FROM Customer LIMIT 200\", (\"Customer\",), 200)\n    monkeypatch.setattr(runtime, \"validate_sql\", lambda *a: broken)\n    result = execute_validated(db, broken)\n    assert result.status == \"denied\" and result.code == \"ACCESS\"\n    assert result.rows == () and \"Email\" not in result.message\n\n\ndef test_independent_fetch_cap(db):\n    access = AccessPolicy(allowed_schema((\"Track\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        cursor = conn.execute(\"SELECT TrackId FROM Track ORDER BY TrackId\")\n        with pytest.raises(Failure, match=\"RESULT_LIMIT\"):\n            collect(cursor, 200, budget)\n\n\ndef test_result_byte_bound(tmp_path):\n    path = tmp_path / \"large.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.execute(\"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Country TEXT)\")\n        writer.executemany(\"INSERT INTO Customer VALUES (?, ?)\", [(i, \"x\" * 10000) for i in range(200)])\n        writer.commit()\n    before = path.read_bytes()\n    result = execute_sql(path, \"SELECT Country FROM Customer ORDER BY CustomerId\")\n    assert result.status == \"error\" and result.code == \"RESULT_SIZE\" and result.rows == ()\n    assert path.read_bytes() == before\n    nonfinite = execute_sql(path, \"SELECT 1e999 AS n\")\n    assert nonfinite.code == \"RESULT_SIZE\" and nonfinite.rows == ()\n\n\n@pytest.mark.parametrize(\"ddl\", [\n    \"CREATE TABLE base(CustomerId INTEGER, Country TEXT); CREATE VIEW Customer AS SELECT * FROM base;\",\n    \"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Secret TEXT, Country TEXT GENERATED ALWAYS AS (Secret) STORED);\",\n])\ndef test_nonordinary_schema(tmp_path, ddl):\n    path = tmp_path / \"changed.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.executescript(ddl)\n    before = path.read_bytes()\n    result = execute_sql(path, \"SELECT Country FROM Customer\")\n    assert result.status == \"denied\" and result.code == \"SCHEMA\" and result.rows == ()\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"seconds\", [0, -1, 5.01, True, float(\"nan\"), float(\"inf\"), \"5\"])\ndef test_invalid_timeout(monkeypatch, db, seconds):\n    decision = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_validated(db, decision, timeout_seconds=seconds)\n    assert result.code == \"ARGUMENT\" and result.rows == ()\n\n\ndef test_precancel(monkeypatch, db):\n    cancel = Event()\n    cancel.set()\n    decision = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    assert execute_validated(db, decision, cancel=cancel).status == \"cancelled\"\n    assert execute_validated(db, decision, cancel=object()).code == \"ARGUMENT\"\n\n\ndef test_default_timeout_real(db, monkeypatch):\n    stops = []\n    original = Budget.progress\n    def observe(self):\n        stop = original(self)\n        if stop:\n            stops.append(self.progress_calls)\n        return stop\n    monkeypatch.setattr(Budget, \"progress\", observe)\n    decision = validate_sql(HEAVY, (\"Track\",))\n    assert decision.allowed\n    result = execute_validated(db, decision, (\"Track\",))\n    assert result.status == \"timeout\" and result.code == \"TIMEOUT\"\n    assert stops and 4500 <= result.elapsed_ms < 15000\n    assert result.rows == () and result.columns == ()\n\n\ndef test_cancel_inflight(db, monkeypatch):\n    entered, cancel = Event(), Event()\n    stops = []\n    original = Budget.progress\n    def observe(self):\n        if self.progress_calls >= 10:\n            entered.set()\n        stop = original(self)\n        if stop:\n            stops.append(stop)\n        return stop\n    def request_cancel():\n        if entered.wait(4):\n            cancel.set()\n    monkeypatch.setattr(Budget, \"progress\", observe)\n    worker = Thread(target=request_cancel)\n    worker.start()\n    try:\n        result = execute_sql(db, HEAVY, (\"Track\",), cancel=cancel)\n    finally:\n        worker.join(5)\n    assert entered.is_set() and stops and not worker.is_alive()\n    assert result.status == \"cancelled\" and result.code == \"CANCELLED\"\n    assert result.rows == () and result.columns == ()\n\n\ndef test_sanitized_database_errors(db, tmp_path):\n    missing = tmp_path / \"private-marker.db\"\n    result = execute_sql(missing, \"SELECT CustomerId FROM Customer\")\n    assert result.code == \"DATABASE\" and \"private-marker\" not in result.message\n    assert not missing.exists() and result.rows == ()\n    invalid = \"SELECT SUM(SUM(CustomerId)) FROM Customer\"\n    assert validate_sql(invalid).allowed\n    assert execute_sql(db, invalid).code == \"DATABASE\"\n\n\ndef test_busy_database(db):\n    with closing(sqlite3.connect(db, timeout=0)) as locker:\n        locker.execute(\"BEGIN EXCLUSIVE\")\n        try:\n            result = execute_sql(db, \"SELECT CustomerId FROM Customer\")\n            assert result.code == \"DATABASE_BUSY\" and result.elapsed_ms < 5000\n        finally:\n            locker.rollback()\n\n\ndef test_uri_path(tmp_path):\n    path = tmp_path / \"fixture #data.db\"\n    initialize(path)\n    before = path.read_bytes()\n    assert execute_sql(path, \"SELECT COUNT(*) AS n FROM Customer\").rows == ((59,),)\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"key\", sorted(CASES))\ndef test_real_generation(db, key):\n    question = CASES[key][0]\n    generated = generate(db, question, FixtureClient())\n    trusted = tuple(build_context(db, question)[\"selected_tables\"])\n    decision = validate_generation(generated, trusted)\n    result = execute_validated(db, decision, trusted)\n    assert result.status == \"ok\" and 0 < result.row_count <= 200\n    expected = {\"Q01\": 59, \"Q02\": 3503, \"Q03\": 412, \"Q04\": 2240, \"Q05\": 59, \"Q06\": 232860, \"Q09\": 80}\n    if key in expected:\n        assert result.rows == ((expected[key],),)\n\n\n@pytest.mark.parametrize(\"rule,option\", [(r, o) for r in RULES for o in r.options], ids=[o.id for r in RULES for o in r.options])\ndef test_real_session(db, rule, option):\n    pending = start(db, rule.examples[0], ResolvedFixture())\n    denied = validate_session(pending, ())\n    assert execute_validated(db, denied, ()).code == \"VALIDATION_REQUIRED\"\n    session = resume(db, pending, option.id, ResolvedFixture())\n    trusted = tuple(build_context(db, session.effective_question)[\"selected_tables\"])\n    result = execute_validated(db, validate_session(session, trusted), trusted)\n    assert result.status == \"ok\" and 0 < result.row_count <= 200\n",
      "highlight": [
        [
          287,
          287
        ]
      ],
      "goal": "Check actual bounded completed results for every resolution",
      "mentor": [
        "Require each explicitly resolved conversation to produce a successful bounded execution result. The fixture teardown verifies database bytes remain intact across all previous pipeline integration tests."
      ],
      "check": "How many prior clarification resolutions reach successful real execution?",
      "links": [
        58
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:105"
    },
    {
      "id": 106,
      "title": "Inspect the executor application",
      "phase": "Verify execution boundaries",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the executor application",
      "mentor": [
        "Inspect the completed application directory before installation. Source modules separate database guards, execution budget and structured results so each safety decision has a clear implementation."
      ],
      "check": "Where are the database guards implemented?",
      "links": [],
      "command": "ls",
      "output": "Expected: pyproject.toml  src  tests  uv.lock (after locking).",
      "focus": null,
      "eventId": "step:106"
    },
    {
      "id": 107,
      "title": "Inspect the pinned package configuration",
      "phase": "Verify execution boundaries",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the pinned package configuration",
      "mentor": [
        "Review the declared local dependencies and the entry point. The new application directly installs the earlier SQL validator and official Chinook fixture instead of duplicating either implementation."
      ],
      "check": "Which project provides the pinned Chinook initializer?",
      "links": [],
      "command": "cat pyproject.toml",
      "output": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"sql-executor\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"sql-validator==0.1.0\", \"chinook-gold==0.1.0\"]\n\n[tool.uv.sources]\nsql-validator = { path = \"../../ai-d04-m07-sql-ast-and-data-access-validator/project\" }\nsql-clarify = { path = \"../../ai-d04-m06-ambiguous-question-clarification/project\" }\nsql-draft = { path = \"../../ai-d04-m05-text-to-sql-generator/project\" }\nschema-link = { path = \"../../ai-d04-m04-schema-linking/project\" }\nbusiness-glossary = { path = \"../../ai-d04-m03-business-glossary/project\" }\nchinook-gold = { path = \"../../ai-d04-m02-chinook-gold-dataset/project\" }\nstore-sql = { path = \"../../ai-d04-m01-sql-query-fundamentals/project\" }\nstructured-output-generator = { path = \"../../ai-d01-m02-structured-output-generator/project\" }\nprompt-controls = { path = \"../../ai-d01-m26-model-messages-and-prompts/project\" }\n\n[project.scripts]\nsql-executor = \"sql_executor.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]",
      "focus": null,
      "eventId": "step:107"
    },
    {
      "id": 108,
      "title": "Find the source and regression tests",
      "phase": "Verify execution boundaries",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Find the source and regression tests",
      "mentor": [
        "List the Python modules and regression tests before locking dependencies. The public CLI is a small wrapper around the same executor that later graphs can import."
      ],
      "check": "Where is the public execution function defined?",
      "links": [],
      "command": "find src tests -type f -name '*.py' | sort",
      "output": "Expected:\nsrc/sql_executor/__init__.py\nsrc/sql_executor/budget.py\nsrc/sql_executor/cli.py\nsrc/sql_executor/contract.py\nsrc/sql_executor/executor.py\nsrc/sql_executor/guard.py\nsrc/sql_executor/rows.py\ntests/test_executor.py",
      "focus": null,
      "eventId": "step:108"
    },
    {
      "id": 109,
      "title": "Resolve the dependency lockfile",
      "phase": "Verify execution boundaries",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Resolve the dependency lockfile",
      "mentor": [
        "Resolve pinned dependencies and local source paths before installation. The generated lockfile is committed separately from the hand authored files to make the runtime reproducible."
      ],
      "check": "Why retain the generated lockfile in Git?",
      "links": [],
      "command": "uv lock --python 3.12",
      "output": "Verified: uv.lock generated with the actual previous packages.",
      "focus": null,
      "eventId": "step:109"
    },
    {
      "id": 110,
      "title": "Install the locked executor",
      "phase": "Verify execution boundaries",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Install the locked executor",
      "mentor": [
        "Install the actual executor and previous packages from their locked source paths. This verifies the console entry point and allows running the application outside its source tree."
      ],
      "check": "Which package command will run the executor?",
      "links": [],
      "command": "uv sync --locked --python 3.12",
      "output": "Verified: installed sql-executor, sql-validator, chinook-gold and prior packages.",
      "focus": null,
      "eventId": "step:110"
    },
    {
      "id": 111,
      "title": "Initialize the verified Chinook fixture",
      "phase": "Verify execution boundaries",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Initialize the verified Chinook fixture",
      "mentor": [
        "Create a verified local Chinook database using the earlier dataset initializer. This is the deliberate setup operation; every subsequent SQL executor connection opens the existing file read only."
      ],
      "check": "Does the executor itself create a missing database?",
      "links": [],
      "command": "uv run --locked chinook-gold init chinook.db",
      "output": "Verified stdout:\n{\"created\": true, \"tables\": 11}\nExit 0.",
      "focus": null,
      "eventId": "step:111"
    },
    {
      "id": 112,
      "title": "Execute an approved total customer count",
      "phase": "Verify execution boundaries",
      "path": "src/sql_executor/cli.py",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\n\nfrom .budget import MAX_SECONDS\nfrom .executor import execute_sql\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Validate and execute a bounded read-only SQLite SELECT.\")\n    parser.add_argument(\"database\", type=Path)\n    parser.add_argument(\"sql\")\n    parser.add_argument(\"--table\", action=\"append\")\n    parser.add_argument(\"--timeout-seconds\", type=float, default=MAX_SECONDS)\n    args = parser.parse_args()\n    selected = tuple(args.table) if args.table is not None else None\n    result = execute_sql(args.database, args.sql, selected, timeout_seconds=args.timeout_seconds)\n    print(json.dumps(result.to_dict(), indent=2, allow_nan=False))\n    return 0 if result.status == \"ok\" else 1\n",
      "highlight": [],
      "goal": "Execute an approved total customer count",
      "mentor": [
        "Count customers through the public validation and execution pipeline against the official database. The result contains actual SQLite data, an ordered column label and measured elapsed milliseconds."
      ],
      "check": "What actual count is returned for customers?",
      "links": [],
      "command": "uv run --locked sql-executor chinook.db 'SELECT COUNT(*) AS customers FROM Customer' --table Customer",
      "output": "Verified stdout (timing varies):\n{\n  \"status\": \"ok\",\n  \"code\": \"OK\",\n  \"message\": \"Query completed.\",\n  \"elapsed_ms\": 4.262,\n  \"columns\": [\n    \"customers\"\n  ],\n  \"rows\": [\n    [\n      59\n    ]\n  ],\n  \"row_count\": 1\n}\nExit 0.",
      "focus": null,
      "eventId": "step:112"
    },
    {
      "id": 113,
      "title": "Read three ordered customer records",
      "phase": "Verify execution boundaries",
      "path": "src/sql_executor/cli.py",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\n\nfrom .budget import MAX_SECONDS\nfrom .executor import execute_sql\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Validate and execute a bounded read-only SQLite SELECT.\")\n    parser.add_argument(\"database\", type=Path)\n    parser.add_argument(\"sql\")\n    parser.add_argument(\"--table\", action=\"append\")\n    parser.add_argument(\"--timeout-seconds\", type=float, default=MAX_SECONDS)\n    args = parser.parse_args()\n    selected = tuple(args.table) if args.table is not None else None\n    result = execute_sql(args.database, args.sql, selected, timeout_seconds=args.timeout_seconds)\n    print(json.dumps(result.to_dict(), indent=2, allow_nan=False))\n    return 0 if result.status == \"ok\" else 1\n",
      "highlight": [],
      "goal": "Read three ordered customer records",
      "mentor": [
        "Run a small approved query with an explicit ordering and limit. The returned rows are actual values from the official fixture, not a scripted mock result."
      ],
      "check": "Which countries appear in the first three ordered records?",
      "links": [],
      "command": "uv run --locked sql-executor chinook.db 'SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3'",
      "output": "Verified stdout (timing varies):\n{\n  \"status\": \"ok\",\n  \"code\": \"OK\",\n  \"message\": \"Query completed.\",\n  \"elapsed_ms\": 2.498,\n  \"columns\": [\n    \"CustomerId\",\n    \"Country\"\n  ],\n  \"rows\": [\n    [\n      1,\n      \"Brazil\"\n    ],\n    [\n      2,\n      \"Germany\"\n    ],\n    [\n      3,\n      \"Canada\"\n    ]\n  ],\n  \"row_count\": 3\n}\nExit 0.",
      "focus": null,
      "eventId": "step:113"
    },
    {
      "id": 114,
      "title": "Return a successful empty result",
      "phase": "Verify execution boundaries",
      "path": "src/sql_executor/cli.py",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\n\nfrom .budget import MAX_SECONDS\nfrom .executor import execute_sql\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Validate and execute a bounded read-only SQLite SELECT.\")\n    parser.add_argument(\"database\", type=Path)\n    parser.add_argument(\"sql\")\n    parser.add_argument(\"--table\", action=\"append\")\n    parser.add_argument(\"--timeout-seconds\", type=float, default=MAX_SECONDS)\n    args = parser.parse_args()\n    selected = tuple(args.table) if args.table is not None else None\n    result = execute_sql(args.database, args.sql, selected, timeout_seconds=args.timeout_seconds)\n    print(json.dumps(result.to_dict(), indent=2, allow_nan=False))\n    return 0 if result.status == \"ok\" else 1\n",
      "highlight": [],
      "goal": "Return a successful empty result",
      "mentor": [
        "Execute an approved filter that matches no customers. Column labels remain available even when the result has no rows, so callers distinguish an empty answer from failure."
      ],
      "check": "Is an empty result still a successful execution?",
      "links": [],
      "command": "uv run --locked sql-executor chinook.db 'SELECT CustomerId FROM Customer WHERE CustomerId=-1'",
      "output": "Verified stdout (timing varies):\n{\n  \"status\": \"ok\",\n  \"code\": \"OK\",\n  \"message\": \"Query completed.\",\n  \"elapsed_ms\": 2.165,\n  \"columns\": [\n    \"CustomerId\"\n  ],\n  \"rows\": [],\n  \"row_count\": 0\n}\nExit 0.",
      "focus": null,
      "eventId": "step:114"
    },
    {
      "id": 115,
      "title": "Execute an approved common table expression",
      "phase": "Verify execution boundaries",
      "path": "src/sql_executor/cli.py",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\n\nfrom .budget import MAX_SECONDS\nfrom .executor import execute_sql\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Validate and execute a bounded read-only SQLite SELECT.\")\n    parser.add_argument(\"database\", type=Path)\n    parser.add_argument(\"sql\")\n    parser.add_argument(\"--table\", action=\"append\")\n    parser.add_argument(\"--timeout-seconds\", type=float, default=MAX_SECONDS)\n    args = parser.parse_args()\n    selected = tuple(args.table) if args.table is not None else None\n    result = execute_sql(args.database, args.sql, selected, timeout_seconds=args.timeout_seconds)\n    print(json.dumps(result.to_dict(), indent=2, allow_nan=False))\n    return 0 if result.status == \"ok\" else 1\n",
      "highlight": [],
      "goal": "Execute an approved common table expression",
      "mentor": [
        "Use a validated nonrecursive common table expression and count its actual rows. The authorizer still guards the physical main table reads performed during the derived query."
      ],
      "check": "Does the CTE bypass actual table read authorization?",
      "links": [],
      "command": "uv run --locked sql-executor chinook.db 'WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x'",
      "output": "Verified stdout (timing varies):\n{\n  \"status\": \"ok\",\n  \"code\": \"OK\",\n  \"message\": \"Query completed.\",\n  \"elapsed_ms\": 4.872,\n  \"columns\": [\n    \"n\"\n  ],\n  \"rows\": [\n    [\n      59\n    ]\n  ],\n  \"row_count\": 1\n}\nExit 0.",
      "focus": null,
      "eventId": "step:115"
    },
    {
      "id": 116,
      "title": "Reject a restricted column at validation",
      "phase": "Verify execution boundaries",
      "path": "src/sql_executor/cli.py",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\n\nfrom .budget import MAX_SECONDS\nfrom .executor import execute_sql\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Validate and execute a bounded read-only SQLite SELECT.\")\n    parser.add_argument(\"database\", type=Path)\n    parser.add_argument(\"sql\")\n    parser.add_argument(\"--table\", action=\"append\")\n    parser.add_argument(\"--timeout-seconds\", type=float, default=MAX_SECONDS)\n    args = parser.parse_args()\n    selected = tuple(args.table) if args.table is not None else None\n    result = execute_sql(args.database, args.sql, selected, timeout_seconds=args.timeout_seconds)\n    print(json.dumps(result.to_dict(), indent=2, allow_nan=False))\n    return 0 if result.status == \"ok\" else 1\n",
      "highlight": [],
      "goal": "Reject a restricted column at validation",
      "mentor": [
        "Submit a draft requesting a restricted contact field through an alias. The existing validator rejects the SQL before opening SQLite, and the executor returns the sanitized denial."
      ],
      "check": "Are any email values returned by this attempt?",
      "links": [],
      "command": "uv run --locked sql-executor chinook.db 'SELECT c.Email FROM Customer AS c'",
      "output": "Verified stdout (timing varies):\n{\n  \"status\": \"denied\",\n  \"code\": \"COLUMN\",\n  \"message\": \"Use a known source alias and an authorized column.\",\n  \"elapsed_ms\": 3.127,\n  \"columns\": [],\n  \"rows\": [],\n  \"row_count\": 0\n}\nExit 1.",
      "focus": null,
      "eventId": "step:116"
    },
    {
      "id": 117,
      "title": "Return a sanitized missing database error",
      "phase": "Verify execution boundaries",
      "path": "src/sql_executor/cli.py",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\n\nfrom .budget import MAX_SECONDS\nfrom .executor import execute_sql\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Validate and execute a bounded read-only SQLite SELECT.\")\n    parser.add_argument(\"database\", type=Path)\n    parser.add_argument(\"sql\")\n    parser.add_argument(\"--table\", action=\"append\")\n    parser.add_argument(\"--timeout-seconds\", type=float, default=MAX_SECONDS)\n    args = parser.parse_args()\n    selected = tuple(args.table) if args.table is not None else None\n    result = execute_sql(args.database, args.sql, selected, timeout_seconds=args.timeout_seconds)\n    print(json.dumps(result.to_dict(), indent=2, allow_nan=False))\n    return 0 if result.status == \"ok\" else 1\n",
      "highlight": [],
      "goal": "Return a sanitized missing database error",
      "mentor": [
        "Submit an otherwise approved query against a missing local path. The read only connection helper refuses creation and returns a fixed database error without exposing raw paths."
      ],
      "check": "Is the missing path created as an empty database?",
      "links": [],
      "command": "uv run --locked sql-executor missing.db 'SELECT COUNT(*) AS customers FROM Customer'",
      "output": "Verified stdout (timing varies):\n{\n  \"status\": \"error\",\n  \"code\": \"DATABASE\",\n  \"message\": \"SQLite could not complete the authorized query; check the fixture and SQL.\",\n  \"elapsed_ms\": 1.149,\n  \"columns\": [],\n  \"rows\": [],\n  \"row_count\": 0\n}\nExit 1.",
      "focus": null,
      "eventId": "step:117"
    },
    {
      "id": 118,
      "title": "Interrupt an actual expensive SQL query",
      "phase": "Verify execution boundaries",
      "path": "src/sql_executor/cli.py",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\n\nfrom .budget import MAX_SECONDS\nfrom .executor import execute_sql\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Validate and execute a bounded read-only SQLite SELECT.\")\n    parser.add_argument(\"database\", type=Path)\n    parser.add_argument(\"sql\")\n    parser.add_argument(\"--table\", action=\"append\")\n    parser.add_argument(\"--timeout-seconds\", type=float, default=MAX_SECONDS)\n    args = parser.parse_args()\n    selected = tuple(args.table) if args.table is not None else None\n    result = execute_sql(args.database, args.sql, selected, timeout_seconds=args.timeout_seconds)\n    print(json.dumps(result.to_dict(), indent=2, allow_nan=False))\n    return 0 if result.status == \"ok\" else 1\n",
      "highlight": [],
      "goal": "Interrupt an actual expensive SQL query",
      "mentor": [
        "Run an expensive authorized aggregate with a deliberately shortened budget for demonstration. SQLite work is cooperatively interrupted, and the result contains no incomplete rows or raw exception."
      ],
      "check": "What is the default query budget used in normal calls?",
      "links": [],
      "command": "uv run --locked sql-executor chinook.db 'SELECT COUNT(a.TrackId) AS total FROM Track a JOIN Track b ON a.TrackId >= b.TrackId JOIN Track c ON c.TrackId >= b.TrackId' --table Track --timeout-seconds 0.1",
      "output": "Verified stdout (timing varies):\n{\n  \"status\": \"timeout\",\n  \"code\": \"TIMEOUT\",\n  \"message\": \"The query exceeded its execution time budget.\",\n  \"elapsed_ms\": 100.53,\n  \"columns\": [],\n  \"rows\": [],\n  \"row_count\": 0\n}\nExit 1.",
      "focus": null,
      "eventId": "step:118"
    },
    {
      "id": 119,
      "title": "Run the executable safety regression suite",
      "phase": "Verify execution boundaries",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Run the executable safety regression suite",
      "mentor": [
        "Run the actual test suite to verify known Chinook answers, independent SQLite permissions, unchanged bytes, result caps, real default timeout and actual in flight cancellation."
      ],
      "check": "How do the timeout and cancellation tests verify genuine interruption?",
      "links": [],
      "command": "uv run --locked pytest -q",
      "output": "Verified: 58 passed.",
      "focus": null,
      "eventId": "step:119"
    }
  ],
  "result": {
    "id": 120,
    "title": "Your finished read-only SQL executor",
    "description": "Seven actual installed CLI responses with real Chinook reads and safe failures. 58 pytest checks include the 200-row bound, independent authorizer denials, default five-second timeout, in-flight cancellation, unchanged bytes and 20 earlier scripted drafts.",
    "examples": [
      {
        "step": 112,
        "title": "Execute an approved total customer count",
        "method": "CLI",
        "url": "uv run --locked sql-executor chinook.db 'SELECT COUNT(*) AS customers FROM Customer' --table Customer",
        "status": "Exit 0",
        "type": "stdout · JSON",
        "body": "{\n  \"status\": \"ok\",\n  \"code\": \"OK\",\n  \"message\": \"Query completed.\",\n  \"elapsed_ms\": 4.262,\n  \"columns\": [\n    \"customers\"\n  ],\n  \"rows\": [\n    [\n      59\n    ]\n  ],\n  \"row_count\": 1\n}"
      },
      {
        "step": 113,
        "title": "Read three ordered customer records",
        "method": "CLI",
        "url": "uv run --locked sql-executor chinook.db 'SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3'",
        "status": "Exit 0",
        "type": "stdout · JSON",
        "body": "{\n  \"status\": \"ok\",\n  \"code\": \"OK\",\n  \"message\": \"Query completed.\",\n  \"elapsed_ms\": 2.498,\n  \"columns\": [\n    \"CustomerId\",\n    \"Country\"\n  ],\n  \"rows\": [\n    [\n      1,\n      \"Brazil\"\n    ],\n    [\n      2,\n      \"Germany\"\n    ],\n    [\n      3,\n      \"Canada\"\n    ]\n  ],\n  \"row_count\": 3\n}"
      },
      {
        "step": 114,
        "title": "Return a successful empty result",
        "method": "CLI",
        "url": "uv run --locked sql-executor chinook.db 'SELECT CustomerId FROM Customer WHERE CustomerId=-1'",
        "status": "Exit 0",
        "type": "stdout · JSON",
        "body": "{\n  \"status\": \"ok\",\n  \"code\": \"OK\",\n  \"message\": \"Query completed.\",\n  \"elapsed_ms\": 2.165,\n  \"columns\": [\n    \"CustomerId\"\n  ],\n  \"rows\": [],\n  \"row_count\": 0\n}"
      },
      {
        "step": 115,
        "title": "Execute an approved common table expression",
        "method": "CLI",
        "url": "uv run --locked sql-executor chinook.db 'WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x'",
        "status": "Exit 0",
        "type": "stdout · JSON",
        "body": "{\n  \"status\": \"ok\",\n  \"code\": \"OK\",\n  \"message\": \"Query completed.\",\n  \"elapsed_ms\": 4.872,\n  \"columns\": [\n    \"n\"\n  ],\n  \"rows\": [\n    [\n      59\n    ]\n  ],\n  \"row_count\": 1\n}"
      },
      {
        "step": 116,
        "title": "Reject a restricted column at validation",
        "method": "CLI",
        "url": "uv run --locked sql-executor chinook.db 'SELECT c.Email FROM Customer AS c'",
        "status": "Exit 1",
        "type": "stdout · JSON",
        "body": "{\n  \"status\": \"denied\",\n  \"code\": \"COLUMN\",\n  \"message\": \"Use a known source alias and an authorized column.\",\n  \"elapsed_ms\": 3.127,\n  \"columns\": [],\n  \"rows\": [],\n  \"row_count\": 0\n}"
      },
      {
        "step": 117,
        "title": "Return a sanitized missing database error",
        "method": "CLI",
        "url": "uv run --locked sql-executor missing.db 'SELECT COUNT(*) AS customers FROM Customer'",
        "status": "Exit 1",
        "type": "stdout · JSON",
        "body": "{\n  \"status\": \"error\",\n  \"code\": \"DATABASE\",\n  \"message\": \"SQLite could not complete the authorized query; check the fixture and SQL.\",\n  \"elapsed_ms\": 1.149,\n  \"columns\": [],\n  \"rows\": [],\n  \"row_count\": 0\n}"
      },
      {
        "step": 118,
        "title": "Interrupt an actual expensive SQL query",
        "method": "CLI",
        "url": "uv run --locked sql-executor chinook.db 'SELECT COUNT(a.TrackId) AS total FROM Track a JOIN Track b ON a.TrackId >= b.TrackId JOIN Track c ON c.TrackId >= b.TrackId' --table Track --timeout-seconds 0.1",
        "status": "Exit 1",
        "type": "stdout · JSON",
        "body": "{\n  \"status\": \"timeout\",\n  \"code\": \"TIMEOUT\",\n  \"message\": \"The query exceeded its execution time budget.\",\n  \"elapsed_ms\": 100.53,\n  \"columns\": [],\n  \"rows\": [],\n  \"row_count\": 0\n}"
      }
    ],
    "tests": {
      "command": "uv run --locked pytest -q",
      "total": 58,
      "failures": 0,
      "errors": 0,
      "result": "58 passed",
      "step": 119
    },
    "note": "Recorded timings vary. SQLite progress and monotonic checks provide a cooperative execution deadline, not an OS-level hard wall-clock guarantee. The driver must support the required safety flags. Intended for the trusted local fixture, not an arbitrary hostile database file. SQL accuracy, external model evaluation and self-correction are separate stages."
  },
  "review": {
    "id": 121,
    "title": "Learning and confidence checklist",
    "description": "Check only skills you can explain and reproduce independently. This is self-assessment, not measured mastery.",
    "items": [
      {
        "id": "deps",
        "label": "I can reuse the actual previous validator and fixture dependencies.",
        "step": 11
      },
      {
        "id": "result",
        "label": "I can distinguish structured successes from sanitized failures.",
        "step": 18
      },
      {
        "id": "budget",
        "label": "I can enforce one monotonic deadline with an Event.",
        "step": 27
      },
      {
        "id": "progress",
        "label": "I can implement SQLite cooperative interruption.",
        "step": 29
      },
      {
        "id": "readonly",
        "label": "I can open an existing database in read-only mode.",
        "step": 33
      },
      {
        "id": "flags",
        "label": "I can configure required defensive settings and disable extension loading.",
        "step": 35
      },
      {
        "id": "schema",
        "label": "I can verify ordinary tables and approved normal columns.",
        "step": 39
      },
      {
        "id": "authorizer",
        "label": "I can authorize actual table, column and reviewed function reads.",
        "step": 43
      },
      {
        "id": "collect",
        "label": "I can bound returned rows separately from the SQL limit.",
        "step": 49
      },
      {
        "id": "size",
        "label": "I can reject oversized or unsupported JSON result values.",
        "step": 50
      },
      {
        "id": "approval",
        "label": "I can reject modified approval records before connecting.",
        "step": 55
      },
      {
        "id": "execute",
        "label": "I can connect the guards to the exact revalidated SQL.",
        "step": 60
      },
      {
        "id": "timeout",
        "label": "I can observe real SQLite timeout interruption.",
        "step": 95
      },
      {
        "id": "cancel",
        "label": "I can test an actual in-flight cancellation.",
        "step": 98
      },
      {
        "id": "verify",
        "label": "I can verify true results and unchanged database contents.",
        "step": 119
      }
    ]
  }
};
