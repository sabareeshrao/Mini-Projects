globalThis.MINI_PROJECT = {
  "title": "SQL AST and Data-Access Validator",
  "projectId": "ai-d04-m07-sql-ast-and-data-access-validator",
  "stack": "Python 3.12 · SQLGlot 28.5.0 · SQLite dialect · uv · pytest",
  "files": [
    "pyproject.toml",
    "src/sql_validator/__init__.py",
    "src/sql_validator/policy.py",
    "src/sql_validator/contract.py",
    "src/sql_validator/ast.py",
    "src/sql_validator/scope.py",
    "src/sql_validator/validator.py",
    "src/sql_validator/cli.py",
    "tests/test_validator.py"
  ],
  "intro": {
    "id": 0,
    "title": "Introduction — authorize a SQL draft before execution",
    "phase": "Before you write code",
    "path": null,
    "snapshot": null,
    "highlight": [],
    "goal": "Validate and bound a SQL draft without executing it.",
    "mentor": [
      "Build the deterministic validation stage of a Text-to-SQL agent. Use SQLGlot's pinned SQLite parser to inspect exactly one SELECT or nonrecursive WITH SELECT. Resolve aliases and CTEs against D04-M04's actual explicit data allowlist, refuse unreviewed operations and columns, enforce an outer result limit of at most 200, and fully revalidate the rewritten SQL. The previous generator and clarification outputs reuse this same boundary. No SQL is executed or database connection opened by the validator.",
      "Complete D04-M04, D04-M05 and D04-M06 first. Use Python 3.12, uv 0.13.15 and Bash/Git Bash. SQLGlot 28.5.0 is a real installed parser. The browser is a static learning replay, not a running SQL engine. The validator uses only a finite supported SQLite subset; the separate next executor will enforce database authorization, query timeout and runtime bounds. No model credentials or server are required."
    ],
    "check": "Why does correct-looking SQL still need a deterministic validation boundary?",
    "links": [],
    "command": null,
    "output": null,
    "overview": {
      "headline": "SQL AST and Data-Access Validator",
      "description": "Build the deterministic validation stage of a Text-to-SQL agent. Use SQLGlot's pinned SQLite parser to inspect exactly one SELECT or nonrecursive WITH SELECT. Resolve aliases and CTEs against D04-M04's actual explicit data allowlist, refuse unreviewed operations and columns, enforce an outer result limit of at most 200, and fully revalidate the rewritten SQL. The previous generator and clarification outputs reuse this same boundary. No SQL is executed or database connection opened by the validator.",
      "flow": [
        {
          "label": "Generated SQL draft",
          "detail": "SELECT Country FROM Customer"
        },
        {
          "label": "Parse SQLite AST",
          "detail": "Exactly one SELECT · explicit allowed nodes"
        },
        {
          "label": "Resolve data access",
          "detail": "Source aliases, CTE outputs, trusted table/column policy"
        },
        {
          "label": "Bound and revalidate",
          "detail": "Outer LIMIT ≤200 · authorized SQL or denial · no execution"
        }
      ],
      "examples": [
        {
          "request": "sql-validator 'SELECT Country FROM Customer'",
          "status": "OK · LIMIT 200",
          "body": "SELECT \"customer\".\"country\" FROM \"customer\" LIMIT 200"
        },
        {
          "request": "sql-validator 'SELECT c.Email FROM Customer AS c'",
          "status": "COLUMN · denied",
          "body": "Use a known source alias and an authorized column."
        },
        {
          "request": "sql-validator 'SELECT Country FROM Customer; DELETE FROM Customer'",
          "status": "STATEMENT · denied",
          "body": "Submit exactly one SELECT statement."
        }
      ],
      "prerequisites": "Complete D04-M04, D04-M05 and D04-M06 first. Use Python 3.12, uv 0.13.15 and Bash/Git Bash. SQLGlot 28.5.0 is a real installed parser. The browser is a static learning replay, not a running SQL engine. The validator uses only a finite supported SQLite subset; the separate next executor will enforce database authorization, query timeout and runtime bounds. No model credentials or server are required.",
      "roadmap": [
        "Install the real parser and previous package interfaces.",
        "Define trusted canonical data access and typed decision.",
        "Parse one SQLite SELECT and guard every AST node.",
        "Resolve physical and derived sources and qualify local columns.",
        "Clamp the outer limit and revalidate the emitted SQL.",
        "Verify permitted cases, denials and previous draft integration."
      ],
      "concepts": [
        {
          "name": "AST",
          "description": "A tree of SQL statement and expression types; a SELECT root is not sufficient by itself."
        },
        {
          "name": "Allowlist",
          "description": "The trusted canonical set of permitted physical tables, columns and reviewed AST shapes."
        },
        {
          "name": "Query scope",
          "description": "One SELECT's visible source aliases and their permitted columns."
        },
        {
          "name": "CTE",
          "description": "A named temporary result of a SELECT; consumers may see only its checked named outputs."
        },
        {
          "name": "Canonical rewrite",
          "description": "Quote normalized identifiers, qualify authorized columns and enforce an outer literal LIMIT."
        },
        {
          "name": "Defense in depth",
          "description": "A validated draft remains unexecuted; database authorizer, timeout and runtime checks come next."
        }
      ],
      "metadata": [
        [
          "Difficulty",
          "Beginner · AI Day 04",
          "After SQL generation and clarification."
        ],
        [
          "Programming language",
          "Python 3.12",
          "Typed policy, AST and scoped decisions."
        ],
        [
          "Parser",
          "SQLGlot 28.5.0 · SQLite dialect",
          "Real statement trees and scope traversal."
        ],
        [
          "Database policy",
          "Chinook v1.4.5 · schema-link 0.1.0",
          "Explicit previous authorized column policy; no connection during validation."
        ],
        [
          "Build tool",
          "uv 0.13.15 + setuptools 80.9.0",
          "Pinned local environment."
        ],
        [
          "Reusable components",
          "sql-draft, sql-clarify 0.1.0",
          "Actual completed draft and session interfaces."
        ],
        [
          "Interface",
          "Installed CLI · JSON / Python API",
          "Typed approval or denial, not execution."
        ],
        [
          "Testing",
          "pytest 8.3.5",
          "56 prohibited cases, 20 direct valid examples, 20 prior drafts and additional boundaries."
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
        "Start inside the existing repository so the new validator can reuse the exact schema linking policy. It will validate SQL text without opening a database connection."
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
      "title": "Create the independent validator application",
      "phase": "Package foundation",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the independent validator application",
      "mentor": [
        "Create a separate application directory for deterministic SQL validation before execution. Keep the earlier generation and clarification packages intact and import their interfaces through local dependencies."
      ],
      "check": "Does the validator replace the SQL generator?",
      "links": [],
      "command": "mkdir -p ai-d04-m07-sql-ast-and-data-access-validator/project",
      "output": "Expected: validator application directory created.",
      "focus": null,
      "eventId": "step:2"
    },
    {
      "id": 3,
      "title": "Enter the new application",
      "phase": "Package foundation",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Enter the new application",
      "mentor": [
        "Enter the validator directory so subsequent source creation and installation commands operate on this new package alone. Later checks use the installed command from this location."
      ],
      "check": "Where will uv create its environment?",
      "links": [],
      "command": "cd ai-d04-m07-sql-ast-and-data-access-validator/project",
      "output": "Expected: inside the validator application.",
      "focus": null,
      "eventId": "step:3"
    },
    {
      "id": 4,
      "title": "Confirm the Python release",
      "phase": "Package foundation",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Confirm the Python release",
      "mentor": [
        "Check the same Python release used in earlier projects. The new parser, scope resolver and tests run with this version in a local virtual environment."
      ],
      "check": "Which Python minor release is required?",
      "links": [],
      "command": "python --version",
      "output": "Expected: Python 3.12.x.",
      "focus": null,
      "eventId": "step:4"
    },
    {
      "id": 5,
      "title": "Confirm the package manager",
      "phase": "Package foundation",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Confirm the package manager",
      "mentor": [
        "Check the tested package manager before declaring dependencies. The SQLGlot parser and earlier packages will be installed from the new project's pinned dependency resolution."
      ],
      "check": "What does a dependency lockfile record?",
      "links": [],
      "command": "uv --version",
      "output": "Expected: uv 0.13.15.",
      "focus": null,
      "eventId": "step:5"
    },
    {
      "id": 6,
      "title": "Create the validator source directory",
      "phase": "Package foundation",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the validator source directory",
      "mentor": [
        "Create the source folder for the importable package. Keep the AST policy, scope resolver and application contract separate to make each stage easier to understand."
      ],
      "check": "Why separate AST shape checks and scope resolution?",
      "links": [],
      "command": "mkdir -p src/sql_validator",
      "output": "Expected: src/sql_validator created.",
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
        "Create a test folder to check valid drafts and prohibited statements. The suite will exercise the true parser, previous generated drafts and the absence of execution."
      ],
      "check": "What is a regression test?",
      "links": [],
      "command": "mkdir -p tests",
      "output": "Expected: tests directory created.",
      "focus": null,
      "eventId": "step:7"
    },
    {
      "id": 8,
      "title": "Create package configuration",
      "phase": "Package foundation",
      "path": "pyproject.toml",
      "snapshot": "",
      "highlight": [],
      "goal": "Create package configuration",
      "mentor": [
        "Start with an empty package configuration before declaring the parser and local dependencies. This independent install will expose a deterministic validator through an installed console command."
      ],
      "check": "Which file describes the Python package?",
      "links": [],
      "command": "touch pyproject.toml",
      "output": "Expected: empty pyproject.toml created.",
      "focus": null,
      "eventId": "file:pyproject.toml"
    },
    {
      "id": 9,
      "title": "Pin the package build backend",
      "phase": "Package foundation",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n",
      "highlight": [
        [
          1,
          3
        ]
      ],
      "goal": "Pin the package build backend",
      "mentor": [
        "Use the established setuptools backend to build the new package. Pin its version so learners and continuous integration install the package using the tested build configuration."
      ],
      "check": "Which backend builds the installable package?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:9"
    },
    {
      "id": 10,
      "title": "Declare the pinned AST parser and prior interfaces",
      "phase": "Package foundation",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"sql-validator\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"sqlglot==28.5.0\", \"schema-link==0.1.0\", \"sql-draft==0.1.0\",\n    \"sql-clarify==0.1.0\",\n]\n",
      "highlight": [
        [
          5,
          12
        ]
      ],
      "goal": "Declare the pinned AST parser and prior interfaces",
      "mentor": [
        "Name the validator distribution and install SQLGlot's SQLite parser plus the actual previous clarification, generation and linking packages. No external inference or database service is needed."
      ],
      "check": "What new library parses SQL into an AST?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:10"
    },
    {
      "id": 11,
      "title": "Locate the actual earlier SQL packages",
      "phase": "Package foundation",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"sql-validator\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"sqlglot==28.5.0\", \"schema-link==0.1.0\", \"sql-draft==0.1.0\",\n    \"sql-clarify==0.1.0\",\n]\n\n[tool.uv.sources]\nschema-link = { path = \"../../ai-d04-m04-schema-linking/project\" }\nsql-draft = { path = \"../../ai-d04-m05-text-to-sql-generator/project\" }\nsql-clarify = { path = \"../../ai-d04-m06-ambiguous-question-clarification/project\" }\nbusiness-glossary = { path = \"../../ai-d04-m03-business-glossary/project\" }\nchinook-gold = { path = \"../../ai-d04-m02-chinook-gold-dataset/project\" }\n",
      "highlight": [
        [
          14,
          19
        ]
      ],
      "goal": "Locate the actual earlier SQL packages",
      "mentor": [
        "Map each previously completed dependency to its repository directory. Installing these packages rather than copying their code preserves the original schema policy and generated draft interfaces."
      ],
      "check": "Why resolve schema-link through a local path?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:11"
    },
    {
      "id": 12,
      "title": "Resolve transitive dependencies consistently",
      "phase": "Package foundation",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"sql-validator\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"sqlglot==28.5.0\", \"schema-link==0.1.0\", \"sql-draft==0.1.0\",\n    \"sql-clarify==0.1.0\",\n]\n\n[tool.uv.sources]\nschema-link = { path = \"../../ai-d04-m04-schema-linking/project\" }\nsql-draft = { path = \"../../ai-d04-m05-text-to-sql-generator/project\" }\nsql-clarify = { path = \"../../ai-d04-m06-ambiguous-question-clarification/project\" }\nbusiness-glossary = { path = \"../../ai-d04-m03-business-glossary/project\" }\nchinook-gold = { path = \"../../ai-d04-m02-chinook-gold-dataset/project\" }\nstore-sql = { path = \"../../ai-d04-m01-sql-query-fundamentals/project\" }\nstructured-output-generator = { path = \"../../ai-d01-m02-structured-output-generator/project\" }\nprompt-controls = { path = \"../../ai-d01-m26-model-messages-and-prompts/project\" }\n",
      "highlight": [
        [
          20,
          22
        ]
      ],
      "goal": "Resolve transitive dependencies consistently",
      "mentor": [
        "Complete the repository source mappings so the prior package graph installs correctly. These dependencies supply the established read only connector, typed output contract and provider messages."
      ],
      "check": "What is a transitive dependency?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:12"
    },
    {
      "id": 13,
      "title": "Register the validation console command",
      "phase": "Package foundation",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"sql-validator\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"sqlglot==28.5.0\", \"schema-link==0.1.0\", \"sql-draft==0.1.0\",\n    \"sql-clarify==0.1.0\",\n]\n\n[tool.uv.sources]\nschema-link = { path = \"../../ai-d04-m04-schema-linking/project\" }\nsql-draft = { path = \"../../ai-d04-m05-text-to-sql-generator/project\" }\nsql-clarify = { path = \"../../ai-d04-m06-ambiguous-question-clarification/project\" }\nbusiness-glossary = { path = \"../../ai-d04-m03-business-glossary/project\" }\nchinook-gold = { path = \"../../ai-d04-m02-chinook-gold-dataset/project\" }\nstore-sql = { path = \"../../ai-d04-m01-sql-query-fundamentals/project\" }\nstructured-output-generator = { path = \"../../ai-d01-m02-structured-output-generator/project\" }\nprompt-controls = { path = \"../../ai-d01-m26-model-messages-and-prompts/project\" }\n\n[project.scripts]\nsql-validator = \"sql_validator.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]\n",
      "highlight": [
        [
          24,
          31
        ]
      ],
      "goal": "Register the validation console command",
      "mentor": [
        "Expose a single installed command that takes SQL text and optional trusted table selection. Configure source discovery and pin the test runner in the development group."
      ],
      "check": "Which function does sql-validator invoke?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:13"
    },
    {
      "id": 14,
      "title": "Create the package initializer",
      "phase": "Package foundation",
      "path": "src/sql_validator/__init__.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the package initializer",
      "mentor": [
        "Create an empty package initializer before adding its version. Subsequent projects will import the validator's public contract from its own small source tree and installation."
      ],
      "check": "Why does this application have its own package name?",
      "links": [],
      "command": "touch src/sql_validator/__init__.py",
      "output": "Expected: empty src/sql_validator/__init__.py created.",
      "focus": null,
      "eventId": "file:src/sql_validator/__init__.py"
    },
    {
      "id": 15,
      "title": "Expose the version",
      "phase": "Package foundation",
      "path": "src/sql_validator/__init__.py",
      "snapshot": "__version__ = \"0.1.0\"\n",
      "highlight": [
        [
          1,
          1
        ]
      ],
      "goal": "Expose the version",
      "mentor": [
        "Name the first version of the validator so later integrations can depend on the exact validated interface. The installed distribution and module version will match."
      ],
      "check": "What is the module version?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:15"
    },
    {
      "id": 16,
      "title": "Create the deterministic access policy",
      "phase": "Define validation policy",
      "path": "src/sql_validator/policy.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the deterministic access policy",
      "mentor": [
        "Declare the policy independently from the parser so each rejected SQL operation has a clear reason. Reuse the canonical authorized Chinook columns from schema linking."
      ],
      "check": "Which earlier project defines the allowed tables and columns?",
      "links": [],
      "command": "touch src/sql_validator/policy.py",
      "output": "Expected: empty src/sql_validator/policy.py created.",
      "focus": null,
      "eventId": "file:src/sql_validator/policy.py"
    },
    {
      "id": 17,
      "title": "Import the canonical allowlist",
      "phase": "Define validation policy",
      "path": "src/sql_validator/policy.py",
      "snapshot": "from schema_link.policy import ALLOWED\n\n\nMAX_SQL_BYTES = 8192\nMAX_NODES = 600\nMAX_DEPTH = 40\nMAX_LIMIT = 200\nMAX_OFFSET = 10_000\n",
      "highlight": [
        [
          1,
          8
        ]
      ],
      "goal": "Import the canonical allowlist",
      "mentor": [
        "Import the earlier project's explicit data policy instead of trusting model supplied schema. A small result bound and structural limits will make the accepted SQL subset inspectable."
      ],
      "check": "Why must policy come from trusted application code?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:17"
    },
    {
      "id": 18,
      "title": "Define sanitized validation errors",
      "phase": "Define validation policy",
      "path": "src/sql_validator/policy.py",
      "snapshot": "from schema_link.policy import ALLOWED\n\n\nMAX_SQL_BYTES = 8192\nMAX_NODES = 600\nMAX_DEPTH = 40\nMAX_LIMIT = 200\nMAX_OFFSET = 10_000\n\n\nclass Denied(ValueError):\n    def __init__(self, code: str, message: str):\n        super().__init__(message)\n        self.code = code\n",
      "highlight": [
        [
          11,
          14
        ]
      ],
      "goal": "Define sanitized validation errors",
      "mentor": [
        "Create a controlled internal exception with a stable code and safe message. Parser exceptions can contain raw SQL, so they will not be copied into user facing errors."
      ],
      "check": "Why return a controlled error code?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:18"
    },
    {
      "id": 19,
      "title": "Build a bounded trusted schema map",
      "phase": "Define validation policy",
      "path": "src/sql_validator/policy.py",
      "snapshot": "from schema_link.policy import ALLOWED\n\n\nMAX_SQL_BYTES = 8192\nMAX_NODES = 600\nMAX_DEPTH = 40\nMAX_LIMIT = 200\nMAX_OFFSET = 10_000\n\n\nclass Denied(ValueError):\n    def __init__(self, code: str, message: str):\n        super().__init__(message)\n        self.code = code\n\n\ndef allowed_schema(selected: tuple[str, ...] | None) -> dict[str, frozenset[str]]:\n    base = {table.lower(): frozenset(c.lower() for c in cols) for table, cols in ALLOWED.items()}\n    if selected is None:\n        return base\n    if not isinstance(selected, tuple) or len(selected) > len(base) or not all(isinstance(t, str) for t in selected):\n        raise Denied(\"POLICY\", \"Use trusted table names from schema linking.\")\n    names = tuple(name.lower() for name in selected)\n",
      "highlight": [
        [
          17,
          23
        ]
      ],
      "goal": "Build a bounded trusted schema map",
      "mentor": [
        "Use lowercase identifiers for SQLite's case insensitive naming. The caller may narrow the existing table policy for a linked request, but cannot introduce a new table."
      ],
      "check": "What happens when the selected table list is omitted?",
      "links": [
        17
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:19"
    },
    {
      "id": 20,
      "title": "Reject policy expansion and duplicates",
      "phase": "Define validation policy",
      "path": "src/sql_validator/policy.py",
      "snapshot": "from schema_link.policy import ALLOWED\n\n\nMAX_SQL_BYTES = 8192\nMAX_NODES = 600\nMAX_DEPTH = 40\nMAX_LIMIT = 200\nMAX_OFFSET = 10_000\n\n\nclass Denied(ValueError):\n    def __init__(self, code: str, message: str):\n        super().__init__(message)\n        self.code = code\n\n\ndef allowed_schema(selected: tuple[str, ...] | None) -> dict[str, frozenset[str]]:\n    base = {table.lower(): frozenset(c.lower() for c in cols) for table, cols in ALLOWED.items()}\n    if selected is None:\n        return base\n    if not isinstance(selected, tuple) or len(selected) > len(base) or not all(isinstance(t, str) for t in selected):\n        raise Denied(\"POLICY\", \"Use trusted table names from schema linking.\")\n    names = tuple(name.lower() for name in selected)\n    if len(set(names)) != len(names) or not set(names) <= base.keys():\n        raise Denied(\"POLICY\", \"Select only distinct authorized tables.\")\n    return {name: base[name] for name in names}\n",
      "highlight": [
        [
          24,
          26
        ]
      ],
      "goal": "Reject policy expansion and duplicates",
      "mentor": [
        "Finish constructing the selected schema by checking every table against the canonical mapping. An empty explicit selection permits no physical table reads, while duplicate names are rejected."
      ],
      "check": "Can selected tables add Employee to the policy?",
      "links": [
        18
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:20"
    },
    {
      "id": 21,
      "title": "Create the validation result contract",
      "phase": "Define validation policy",
      "path": "src/sql_validator/contract.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the validation result contract",
      "mentor": [
        "Define the public result independently from parsing. Downstream code must distinguish approved canonical SQL from a denial without relying on a truthy string or raw exception."
      ],
      "check": "Should denied results include the submitted SQL?",
      "links": [],
      "command": "touch src/sql_validator/contract.py",
      "output": "Expected: empty src/sql_validator/contract.py created.",
      "focus": null,
      "eventId": "file:src/sql_validator/contract.py"
    },
    {
      "id": 22,
      "title": "Define a typed immutable validation result",
      "phase": "Define validation policy",
      "path": "src/sql_validator/contract.py",
      "snapshot": "from dataclasses import dataclass, asdict\n\n\n@dataclass(frozen=True)\nclass Validation:\n    allowed: bool\n    code: str\n    message: str\n    sql: str | None\n",
      "highlight": [
        [
          1,
          9
        ]
      ],
      "goal": "Define a typed immutable validation result",
      "mentor": [
        "Store a Boolean decision, safe reason and optional canonical SQL. Record the approved physical tables and enforced outer limit only when validation completes successfully."
      ],
      "check": "What value does sql contain on rejection?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:22"
    },
    {
      "id": 23,
      "title": "Record the physical tables and result limit",
      "phase": "Define validation policy",
      "path": "src/sql_validator/contract.py",
      "snapshot": "from dataclasses import dataclass, asdict\n\n\n@dataclass(frozen=True)\nclass Validation:\n    allowed: bool\n    code: str\n    message: str\n    sql: str | None\n    tables: tuple[str, ...] = ()\n    limit: int | None = None\n\n    def to_dict(self) -> dict:\n        return asdict(self)\n",
      "highlight": [
        [
          10,
          14
        ]
      ],
      "goal": "Record the physical tables and result limit",
      "mentor": [
        "Include the actual authorized physical tables rather than aliases in the decision. A serialized result allows the CLI and later agent graph to use the same contract."
      ],
      "check": "What do the tables represent in an approved result?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:23"
    },
    {
      "id": 24,
      "title": "Create SQLite AST parsing",
      "phase": "Parse and inspect the AST",
      "path": "src/sql_validator/ast.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create SQLite AST parsing",
      "mentor": [
        "An abstract syntax tree represents a SQL statement as nested expression nodes rather than raw words. Parse one statement before checking the allowed tree structure."
      ],
      "check": "What does AST stand for?",
      "links": [],
      "command": "touch src/sql_validator/ast.py",
      "output": "Expected: empty src/sql_validator/ast.py created.",
      "focus": null,
      "eventId": "file:src/sql_validator/ast.py"
    },
    {
      "id": 25,
      "title": "Import the real SQLGlot parser",
      "phase": "Parse and inspect the AST",
      "path": "src/sql_validator/ast.py",
      "snapshot": "import re\n\nimport sqlglot\nfrom sqlglot import exp, ErrorLevel, TokenType\nfrom sqlglot.errors import SqlglotError\nfrom sqlglot.dialects.sqlite import SQLite\n\nfrom .policy import Denied, MAX_SQL_BYTES, MAX_NODES, MAX_DEPTH, MAX_OFFSET\n",
      "highlight": [
        [
          1,
          8
        ]
      ],
      "goal": "Import the real SQLGlot parser",
      "mentor": [
        "Use the pinned SQLGlot library to parse SQLite SQL and inspect its expression types. Controlled policy exceptions separate rejected queries from implementation bugs or raw parser errors."
      ],
      "check": "Why not check SQL with a SELECT prefix alone?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:25"
    },
    {
      "id": 26,
      "title": "Reject parser fallback without logging raw SQL",
      "phase": "Parse and inspect the AST",
      "path": "src/sql_validator/ast.py",
      "snapshot": "import re\n\nimport sqlglot\nfrom sqlglot import exp, ErrorLevel, TokenType\nfrom sqlglot.errors import SqlglotError\nfrom sqlglot.dialects.sqlite import SQLite\n\nfrom .policy import Denied, MAX_SQL_BYTES, MAX_NODES, MAX_DEPTH, MAX_OFFSET\n\n\nclass StrictParser(SQLite.Parser):\n    def _warn_unsupported(self) -> None:\n        raise Denied(\"UNSUPPORTED\", \"Use one supported SQLite SELECT statement.\")\n",
      "highlight": [
        [
          11,
          13
        ]
      ],
      "goal": "Reject parser fallback without logging raw SQL",
      "mentor": [
        "SQLGlot can otherwise log unsupported input when falling back to a generic command. Override that pinned parser hook with a fixed safe denial to avoid exposing submitted text."
      ],
      "check": "Why refuse the parser's generic command fallback?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:26"
    },
    {
      "id": 27,
      "title": "Bound the SQL input before parsing",
      "phase": "Parse and inspect the AST",
      "path": "src/sql_validator/ast.py",
      "snapshot": "import re\n\nimport sqlglot\nfrom sqlglot import exp, ErrorLevel, TokenType\nfrom sqlglot.errors import SqlglotError\nfrom sqlglot.dialects.sqlite import SQLite\n\nfrom .policy import Denied, MAX_SQL_BYTES, MAX_NODES, MAX_DEPTH, MAX_OFFSET\n\n\nclass StrictParser(SQLite.Parser):\n    def _warn_unsupported(self) -> None:\n        raise Denied(\"UNSUPPORTED\", \"Use one supported SQLite SELECT statement.\")\n\n\ndef parse_one(sql: str) -> exp.Select:\n    if not isinstance(sql, str) or not sql.strip():\n        raise Denied(\"INPUT\", \"Provide one nonempty SQLite SELECT statement.\")\n    if len(sql.encode(\"utf-8\")) > MAX_SQL_BYTES or \"\\x00\" in sql:\n        raise Denied(\"INPUT\", \"Use a smaller SQL statement without NUL characters.\")\n    try:\n        tokens = sqlglot.tokenize(sql, read=\"sqlite\")\n",
      "highlight": [
        [
          16,
          22
        ]
      ],
      "goal": "Bound the SQL input before parsing",
      "mentor": [
        "Require a nonempty text input and cap its encoded length before invoking the parser. This limits the input size and prevents arbitrary objects entering parser functions."
      ],
      "check": "Why measure UTF-8 bytes rather than characters?",
      "links": [
        17
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:27"
    },
    {
      "id": 28,
      "title": "Reject comments and multiple statement tokens",
      "phase": "Parse and inspect the AST",
      "path": "src/sql_validator/ast.py",
      "snapshot": "import re\n\nimport sqlglot\nfrom sqlglot import exp, ErrorLevel, TokenType\nfrom sqlglot.errors import SqlglotError\nfrom sqlglot.dialects.sqlite import SQLite\n\nfrom .policy import Denied, MAX_SQL_BYTES, MAX_NODES, MAX_DEPTH, MAX_OFFSET\n\n\nclass StrictParser(SQLite.Parser):\n    def _warn_unsupported(self) -> None:\n        raise Denied(\"UNSUPPORTED\", \"Use one supported SQLite SELECT statement.\")\n\n\ndef parse_one(sql: str) -> exp.Select:\n    if not isinstance(sql, str) or not sql.strip():\n        raise Denied(\"INPUT\", \"Provide one nonempty SQLite SELECT statement.\")\n    if len(sql.encode(\"utf-8\")) > MAX_SQL_BYTES or \"\\x00\" in sql:\n        raise Denied(\"INPUT\", \"Use a smaller SQL statement without NUL characters.\")\n    try:\n        tokens = sqlglot.tokenize(sql, read=\"sqlite\")\n        if any(token.comments for token in tokens):\n            raise Denied(\"COMMENT\", \"Remove SQL comments before validation.\")\n        separators = [i for i, token in enumerate(tokens) if token.token_type == TokenType.SEMICOLON]\n        if separators and separators != [len(tokens) - 1]:\n            raise Denied(\"STATEMENT\", \"Submit exactly one SELECT statement.\")\n        statements = StrictParser(dialect=SQLite(), error_level=ErrorLevel.RAISE).parse(tokens, sql)\n",
      "highlight": [
        [
          23,
          28
        ]
      ],
      "goal": "Reject comments and multiple statement tokens",
      "mentor": [
        "Inspect the actual parsed tokens before processing expressions. Reject comments and permit only one optional trailing semicolon, while semicolons inside a string literal remain ordinary literal content."
      ],
      "check": "Why inspect tokens rather than split on semicolons?",
      "links": [
        26
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:28"
    },
    {
      "id": 29,
      "title": "Require exactly one SELECT root",
      "phase": "Parse and inspect the AST",
      "path": "src/sql_validator/ast.py",
      "snapshot": "import re\n\nimport sqlglot\nfrom sqlglot import exp, ErrorLevel, TokenType\nfrom sqlglot.errors import SqlglotError\nfrom sqlglot.dialects.sqlite import SQLite\n\nfrom .policy import Denied, MAX_SQL_BYTES, MAX_NODES, MAX_DEPTH, MAX_OFFSET\n\n\nclass StrictParser(SQLite.Parser):\n    def _warn_unsupported(self) -> None:\n        raise Denied(\"UNSUPPORTED\", \"Use one supported SQLite SELECT statement.\")\n\n\ndef parse_one(sql: str) -> exp.Select:\n    if not isinstance(sql, str) or not sql.strip():\n        raise Denied(\"INPUT\", \"Provide one nonempty SQLite SELECT statement.\")\n    if len(sql.encode(\"utf-8\")) > MAX_SQL_BYTES or \"\\x00\" in sql:\n        raise Denied(\"INPUT\", \"Use a smaller SQL statement without NUL characters.\")\n    try:\n        tokens = sqlglot.tokenize(sql, read=\"sqlite\")\n        if any(token.comments for token in tokens):\n            raise Denied(\"COMMENT\", \"Remove SQL comments before validation.\")\n        separators = [i for i, token in enumerate(tokens) if token.token_type == TokenType.SEMICOLON]\n        if separators and separators != [len(tokens) - 1]:\n            raise Denied(\"STATEMENT\", \"Submit exactly one SELECT statement.\")\n        statements = StrictParser(dialect=SQLite(), error_level=ErrorLevel.RAISE).parse(tokens, sql)\n    except (SqlglotError, RecursionError, ValueError) as exc:\n        if isinstance(exc, Denied):\n            raise\n        raise Denied(\"SYNTAX\", \"Provide valid, supported SQLite SELECT syntax.\") from None\n    if len(statements) != 1 or type(statements[0]) is not exp.Select:\n        raise Denied(\"STATEMENT\", \"Only one SELECT or WITH SELECT is permitted.\")\n    return statements[0]\n",
      "highlight": [
        [
          29,
          35
        ]
      ],
      "goal": "Require exactly one SELECT root",
      "mentor": [
        "Check the parsed statement list and root expression type. A WITH clause is part of a SELECT tree, while a mutation or other command has a different root."
      ],
      "check": "Why check the root expression type?",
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
      "title": "Allow only known query structure nodes",
      "phase": "Parse and inspect the AST",
      "path": "src/sql_validator/ast.py",
      "snapshot": "import re\n\nimport sqlglot\nfrom sqlglot import exp, ErrorLevel, TokenType\nfrom sqlglot.errors import SqlglotError\nfrom sqlglot.dialects.sqlite import SQLite\n\nfrom .policy import Denied, MAX_SQL_BYTES, MAX_NODES, MAX_DEPTH, MAX_OFFSET\n\n\nclass StrictParser(SQLite.Parser):\n    def _warn_unsupported(self) -> None:\n        raise Denied(\"UNSUPPORTED\", \"Use one supported SQLite SELECT statement.\")\n\n\ndef parse_one(sql: str) -> exp.Select:\n    if not isinstance(sql, str) or not sql.strip():\n        raise Denied(\"INPUT\", \"Provide one nonempty SQLite SELECT statement.\")\n    if len(sql.encode(\"utf-8\")) > MAX_SQL_BYTES or \"\\x00\" in sql:\n        raise Denied(\"INPUT\", \"Use a smaller SQL statement without NUL characters.\")\n    try:\n        tokens = sqlglot.tokenize(sql, read=\"sqlite\")\n        if any(token.comments for token in tokens):\n            raise Denied(\"COMMENT\", \"Remove SQL comments before validation.\")\n        separators = [i for i, token in enumerate(tokens) if token.token_type == TokenType.SEMICOLON]\n        if separators and separators != [len(tokens) - 1]:\n            raise Denied(\"STATEMENT\", \"Submit exactly one SELECT statement.\")\n        statements = StrictParser(dialect=SQLite(), error_level=ErrorLevel.RAISE).parse(tokens, sql)\n    except (SqlglotError, RecursionError, ValueError) as exc:\n        if isinstance(exc, Denied):\n            raise\n        raise Denied(\"SYNTAX\", \"Provide valid, supported SQLite SELECT syntax.\") from None\n    if len(statements) != 1 or type(statements[0]) is not exp.Select:\n        raise Denied(\"STATEMENT\", \"Only one SELECT or WITH SELECT is permitted.\")\n    return statements[0]\n\n\nNODE_ARGS = {\n    \"Select\": \"expressions from_ joins where group having order distinct limit offset with_\",\n    \"Table\": \"this alias\", \"Column\": \"this table\", \"TableAlias\": \"this\",\n    \"From\": \"this\", \"Join\": \"this on kind side\", \"Alias\": \"this alias\",\n    \"With\": \"expressions\", \"CTE\": \"this alias\", \"Subquery\": \"this alias\",\n    \"Identifier\": \"this quoted\", \"Literal\": \"this is_string\", \"Star\": \"\",\n    \"Where\": \"this\", \"Group\": \"expressions\", \"Having\": \"this\",\n",
      "highlight": [
        [
          38,
          44
        ]
      ],
      "goal": "Allow only known query structure nodes",
      "mentor": [
        "Define allowed node classes and their accepted argument fields. This explicit subset rejects new or unsupported constructs by default instead of trying to list every dangerous operation."
      ],
      "check": "What is an AST node allowlist?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:30"
    },
    {
      "id": 31,
      "title": "Allow bounded ordering and common operators",
      "phase": "Parse and inspect the AST",
      "path": "src/sql_validator/ast.py",
      "snapshot": "import re\n\nimport sqlglot\nfrom sqlglot import exp, ErrorLevel, TokenType\nfrom sqlglot.errors import SqlglotError\nfrom sqlglot.dialects.sqlite import SQLite\n\nfrom .policy import Denied, MAX_SQL_BYTES, MAX_NODES, MAX_DEPTH, MAX_OFFSET\n\n\nclass StrictParser(SQLite.Parser):\n    def _warn_unsupported(self) -> None:\n        raise Denied(\"UNSUPPORTED\", \"Use one supported SQLite SELECT statement.\")\n\n\ndef parse_one(sql: str) -> exp.Select:\n    if not isinstance(sql, str) or not sql.strip():\n        raise Denied(\"INPUT\", \"Provide one nonempty SQLite SELECT statement.\")\n    if len(sql.encode(\"utf-8\")) > MAX_SQL_BYTES or \"\\x00\" in sql:\n        raise Denied(\"INPUT\", \"Use a smaller SQL statement without NUL characters.\")\n    try:\n        tokens = sqlglot.tokenize(sql, read=\"sqlite\")\n        if any(token.comments for token in tokens):\n            raise Denied(\"COMMENT\", \"Remove SQL comments before validation.\")\n        separators = [i for i, token in enumerate(tokens) if token.token_type == TokenType.SEMICOLON]\n        if separators and separators != [len(tokens) - 1]:\n            raise Denied(\"STATEMENT\", \"Submit exactly one SELECT statement.\")\n        statements = StrictParser(dialect=SQLite(), error_level=ErrorLevel.RAISE).parse(tokens, sql)\n    except (SqlglotError, RecursionError, ValueError) as exc:\n        if isinstance(exc, Denied):\n            raise\n        raise Denied(\"SYNTAX\", \"Provide valid, supported SQLite SELECT syntax.\") from None\n    if len(statements) != 1 or type(statements[0]) is not exp.Select:\n        raise Denied(\"STATEMENT\", \"Only one SELECT or WITH SELECT is permitted.\")\n    return statements[0]\n\n\nNODE_ARGS = {\n    \"Select\": \"expressions from_ joins where group having order distinct limit offset with_\",\n    \"Table\": \"this alias\", \"Column\": \"this table\", \"TableAlias\": \"this\",\n    \"From\": \"this\", \"Join\": \"this on kind side\", \"Alias\": \"this alias\",\n    \"With\": \"expressions\", \"CTE\": \"this alias\", \"Subquery\": \"this alias\",\n    \"Identifier\": \"this quoted\", \"Literal\": \"this is_string\", \"Star\": \"\",\n    \"Where\": \"this\", \"Group\": \"expressions\", \"Having\": \"this\",\n    \"Order\": \"expressions\", \"Ordered\": \"this desc nulls_first\",\n    \"Limit\": \"expression\", \"Offset\": \"expression\", \"Distinct\": \"expressions\",\n    \"And\": \"this expression\", \"Or\": \"this expression\", \"Not\": \"this\",\n    \"EQ\": \"this expression\", \"NEQ\": \"this expression\", \"GT\": \"this expression\",\n    \"GTE\": \"this expression\", \"LT\": \"this expression\", \"LTE\": \"this expression\",\n    \"Add\": \"this expression\", \"Sub\": \"this expression\", \"Mul\": \"this expression\",\n    \"Div\": \"this expression typed safe\", \"Mod\": \"this expression\", \"Neg\": \"this\",\n",
      "highlight": [
        [
          45,
          51
        ]
      ],
      "goal": "Allow bounded ordering and common operators",
      "mentor": [
        "Continue the allowlist with ordering, limits, conditions and common arithmetic. A SQL operation absent from this map will fail even if SQLGlot knows how to parse it."
      ],
      "check": "Why list operator types individually?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:31"
    },
    {
      "id": 32,
      "title": "Allow explicit analytics functions and expressions",
      "phase": "Parse and inspect the AST",
      "path": "src/sql_validator/ast.py",
      "snapshot": "import re\n\nimport sqlglot\nfrom sqlglot import exp, ErrorLevel, TokenType\nfrom sqlglot.errors import SqlglotError\nfrom sqlglot.dialects.sqlite import SQLite\n\nfrom .policy import Denied, MAX_SQL_BYTES, MAX_NODES, MAX_DEPTH, MAX_OFFSET\n\n\nclass StrictParser(SQLite.Parser):\n    def _warn_unsupported(self) -> None:\n        raise Denied(\"UNSUPPORTED\", \"Use one supported SQLite SELECT statement.\")\n\n\ndef parse_one(sql: str) -> exp.Select:\n    if not isinstance(sql, str) or not sql.strip():\n        raise Denied(\"INPUT\", \"Provide one nonempty SQLite SELECT statement.\")\n    if len(sql.encode(\"utf-8\")) > MAX_SQL_BYTES or \"\\x00\" in sql:\n        raise Denied(\"INPUT\", \"Use a smaller SQL statement without NUL characters.\")\n    try:\n        tokens = sqlglot.tokenize(sql, read=\"sqlite\")\n        if any(token.comments for token in tokens):\n            raise Denied(\"COMMENT\", \"Remove SQL comments before validation.\")\n        separators = [i for i, token in enumerate(tokens) if token.token_type == TokenType.SEMICOLON]\n        if separators and separators != [len(tokens) - 1]:\n            raise Denied(\"STATEMENT\", \"Submit exactly one SELECT statement.\")\n        statements = StrictParser(dialect=SQLite(), error_level=ErrorLevel.RAISE).parse(tokens, sql)\n    except (SqlglotError, RecursionError, ValueError) as exc:\n        if isinstance(exc, Denied):\n            raise\n        raise Denied(\"SYNTAX\", \"Provide valid, supported SQLite SELECT syntax.\") from None\n    if len(statements) != 1 or type(statements[0]) is not exp.Select:\n        raise Denied(\"STATEMENT\", \"Only one SELECT or WITH SELECT is permitted.\")\n    return statements[0]\n\n\nNODE_ARGS = {\n    \"Select\": \"expressions from_ joins where group having order distinct limit offset with_\",\n    \"Table\": \"this alias\", \"Column\": \"this table\", \"TableAlias\": \"this\",\n    \"From\": \"this\", \"Join\": \"this on kind side\", \"Alias\": \"this alias\",\n    \"With\": \"expressions\", \"CTE\": \"this alias\", \"Subquery\": \"this alias\",\n    \"Identifier\": \"this quoted\", \"Literal\": \"this is_string\", \"Star\": \"\",\n    \"Where\": \"this\", \"Group\": \"expressions\", \"Having\": \"this\",\n    \"Order\": \"expressions\", \"Ordered\": \"this desc nulls_first\",\n    \"Limit\": \"expression\", \"Offset\": \"expression\", \"Distinct\": \"expressions\",\n    \"And\": \"this expression\", \"Or\": \"this expression\", \"Not\": \"this\",\n    \"EQ\": \"this expression\", \"NEQ\": \"this expression\", \"GT\": \"this expression\",\n    \"GTE\": \"this expression\", \"LT\": \"this expression\", \"LTE\": \"this expression\",\n    \"Add\": \"this expression\", \"Sub\": \"this expression\", \"Mul\": \"this expression\",\n    \"Div\": \"this expression typed safe\", \"Mod\": \"this expression\", \"Neg\": \"this\",\n    \"Paren\": \"this\", \"Null\": \"\", \"Boolean\": \"this\",\n    \"Is\": \"this expression\", \"Like\": \"this expression\",\n    \"Between\": \"this low high\", \"In\": \"this expressions query\", \"Exists\": \"this\",\n    \"Case\": \"this ifs default\", \"If\": \"this true false\",\n    \"Count\": \"this expressions big_int\", \"Sum\": \"this\", \"Avg\": \"this\",\n    \"Min\": \"this expressions\", \"Max\": \"this expressions\", \"Round\": \"this decimals\",\n    \"Cast\": \"this to\", \"DataType\": \"this\", \"Nullif\": \"this expression\",\n",
      "highlight": [
        [
          52,
          58
        ]
      ],
      "goal": "Allow explicit analytics functions and expressions",
      "mentor": [
        "List the small set of known analytical functions and expression shapes used by earlier generator fixtures. Anonymous functions, table valued functions and unreviewed expression classes remain prohibited."
      ],
      "check": "How does this block reject load_extension?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:32"
    },
    {
      "id": 33,
      "title": "Complete the deliberate function subset",
      "phase": "Parse and inspect the AST",
      "path": "src/sql_validator/ast.py",
      "snapshot": "import re\n\nimport sqlglot\nfrom sqlglot import exp, ErrorLevel, TokenType\nfrom sqlglot.errors import SqlglotError\nfrom sqlglot.dialects.sqlite import SQLite\n\nfrom .policy import Denied, MAX_SQL_BYTES, MAX_NODES, MAX_DEPTH, MAX_OFFSET\n\n\nclass StrictParser(SQLite.Parser):\n    def _warn_unsupported(self) -> None:\n        raise Denied(\"UNSUPPORTED\", \"Use one supported SQLite SELECT statement.\")\n\n\ndef parse_one(sql: str) -> exp.Select:\n    if not isinstance(sql, str) or not sql.strip():\n        raise Denied(\"INPUT\", \"Provide one nonempty SQLite SELECT statement.\")\n    if len(sql.encode(\"utf-8\")) > MAX_SQL_BYTES or \"\\x00\" in sql:\n        raise Denied(\"INPUT\", \"Use a smaller SQL statement without NUL characters.\")\n    try:\n        tokens = sqlglot.tokenize(sql, read=\"sqlite\")\n        if any(token.comments for token in tokens):\n            raise Denied(\"COMMENT\", \"Remove SQL comments before validation.\")\n        separators = [i for i, token in enumerate(tokens) if token.token_type == TokenType.SEMICOLON]\n        if separators and separators != [len(tokens) - 1]:\n            raise Denied(\"STATEMENT\", \"Submit exactly one SELECT statement.\")\n        statements = StrictParser(dialect=SQLite(), error_level=ErrorLevel.RAISE).parse(tokens, sql)\n    except (SqlglotError, RecursionError, ValueError) as exc:\n        if isinstance(exc, Denied):\n            raise\n        raise Denied(\"SYNTAX\", \"Provide valid, supported SQLite SELECT syntax.\") from None\n    if len(statements) != 1 or type(statements[0]) is not exp.Select:\n        raise Denied(\"STATEMENT\", \"Only one SELECT or WITH SELECT is permitted.\")\n    return statements[0]\n\n\nNODE_ARGS = {\n    \"Select\": \"expressions from_ joins where group having order distinct limit offset with_\",\n    \"Table\": \"this alias\", \"Column\": \"this table\", \"TableAlias\": \"this\",\n    \"From\": \"this\", \"Join\": \"this on kind side\", \"Alias\": \"this alias\",\n    \"With\": \"expressions\", \"CTE\": \"this alias\", \"Subquery\": \"this alias\",\n    \"Identifier\": \"this quoted\", \"Literal\": \"this is_string\", \"Star\": \"\",\n    \"Where\": \"this\", \"Group\": \"expressions\", \"Having\": \"this\",\n    \"Order\": \"expressions\", \"Ordered\": \"this desc nulls_first\",\n    \"Limit\": \"expression\", \"Offset\": \"expression\", \"Distinct\": \"expressions\",\n    \"And\": \"this expression\", \"Or\": \"this expression\", \"Not\": \"this\",\n    \"EQ\": \"this expression\", \"NEQ\": \"this expression\", \"GT\": \"this expression\",\n    \"GTE\": \"this expression\", \"LT\": \"this expression\", \"LTE\": \"this expression\",\n    \"Add\": \"this expression\", \"Sub\": \"this expression\", \"Mul\": \"this expression\",\n    \"Div\": \"this expression typed safe\", \"Mod\": \"this expression\", \"Neg\": \"this\",\n    \"Paren\": \"this\", \"Null\": \"\", \"Boolean\": \"this\",\n    \"Is\": \"this expression\", \"Like\": \"this expression\",\n    \"Between\": \"this low high\", \"In\": \"this expressions query\", \"Exists\": \"this\",\n    \"Case\": \"this ifs default\", \"If\": \"this true false\",\n    \"Count\": \"this expressions big_int\", \"Sum\": \"this\", \"Avg\": \"this\",\n    \"Min\": \"this expressions\", \"Max\": \"this expressions\", \"Round\": \"this decimals\",\n    \"Cast\": \"this to\", \"DataType\": \"this\", \"Nullif\": \"this expression\",\n    \"Coalesce\": \"this expressions\", \"Abs\": \"this\",\n    \"Lower\": \"this\", \"Upper\": \"this\", \"Length\": \"this\",\n    \"Substring\": \"this start length\",\n    \"Date\": \"this zone expressions\", \"Datetime\": \"this expression expressions\",\n}\nNODE_ARGS = {name: frozenset(fields.split()) for name, fields in NODE_ARGS.items()}\n",
      "highlight": [
        [
          59,
          64
        ]
      ],
      "goal": "Complete the deliberate function subset",
      "mentor": [
        "Add common text and date calculations required by approved business queries. Keep the function list small: unsupported SQLite functions can be added only after separate policy review."
      ],
      "check": "Can a parsed but unlisted function pass?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:33"
    },
    {
      "id": 34,
      "title": "Recognize populated expression fields",
      "phase": "Parse and inspect the AST",
      "path": "src/sql_validator/ast.py",
      "snapshot": "import re\n\nimport sqlglot\nfrom sqlglot import exp, ErrorLevel, TokenType\nfrom sqlglot.errors import SqlglotError\nfrom sqlglot.dialects.sqlite import SQLite\n\nfrom .policy import Denied, MAX_SQL_BYTES, MAX_NODES, MAX_DEPTH, MAX_OFFSET\n\n\nclass StrictParser(SQLite.Parser):\n    def _warn_unsupported(self) -> None:\n        raise Denied(\"UNSUPPORTED\", \"Use one supported SQLite SELECT statement.\")\n\n\ndef parse_one(sql: str) -> exp.Select:\n    if not isinstance(sql, str) or not sql.strip():\n        raise Denied(\"INPUT\", \"Provide one nonempty SQLite SELECT statement.\")\n    if len(sql.encode(\"utf-8\")) > MAX_SQL_BYTES or \"\\x00\" in sql:\n        raise Denied(\"INPUT\", \"Use a smaller SQL statement without NUL characters.\")\n    try:\n        tokens = sqlglot.tokenize(sql, read=\"sqlite\")\n        if any(token.comments for token in tokens):\n            raise Denied(\"COMMENT\", \"Remove SQL comments before validation.\")\n        separators = [i for i, token in enumerate(tokens) if token.token_type == TokenType.SEMICOLON]\n        if separators and separators != [len(tokens) - 1]:\n            raise Denied(\"STATEMENT\", \"Submit exactly one SELECT statement.\")\n        statements = StrictParser(dialect=SQLite(), error_level=ErrorLevel.RAISE).parse(tokens, sql)\n    except (SqlglotError, RecursionError, ValueError) as exc:\n        if isinstance(exc, Denied):\n            raise\n        raise Denied(\"SYNTAX\", \"Provide valid, supported SQLite SELECT syntax.\") from None\n    if len(statements) != 1 or type(statements[0]) is not exp.Select:\n        raise Denied(\"STATEMENT\", \"Only one SELECT or WITH SELECT is permitted.\")\n    return statements[0]\n\n\nNODE_ARGS = {\n    \"Select\": \"expressions from_ joins where group having order distinct limit offset with_\",\n    \"Table\": \"this alias\", \"Column\": \"this table\", \"TableAlias\": \"this\",\n    \"From\": \"this\", \"Join\": \"this on kind side\", \"Alias\": \"this alias\",\n    \"With\": \"expressions\", \"CTE\": \"this alias\", \"Subquery\": \"this alias\",\n    \"Identifier\": \"this quoted\", \"Literal\": \"this is_string\", \"Star\": \"\",\n    \"Where\": \"this\", \"Group\": \"expressions\", \"Having\": \"this\",\n    \"Order\": \"expressions\", \"Ordered\": \"this desc nulls_first\",\n    \"Limit\": \"expression\", \"Offset\": \"expression\", \"Distinct\": \"expressions\",\n    \"And\": \"this expression\", \"Or\": \"this expression\", \"Not\": \"this\",\n    \"EQ\": \"this expression\", \"NEQ\": \"this expression\", \"GT\": \"this expression\",\n    \"GTE\": \"this expression\", \"LT\": \"this expression\", \"LTE\": \"this expression\",\n    \"Add\": \"this expression\", \"Sub\": \"this expression\", \"Mul\": \"this expression\",\n    \"Div\": \"this expression typed safe\", \"Mod\": \"this expression\", \"Neg\": \"this\",\n    \"Paren\": \"this\", \"Null\": \"\", \"Boolean\": \"this\",\n    \"Is\": \"this expression\", \"Like\": \"this expression\",\n    \"Between\": \"this low high\", \"In\": \"this expressions query\", \"Exists\": \"this\",\n    \"Case\": \"this ifs default\", \"If\": \"this true false\",\n    \"Count\": \"this expressions big_int\", \"Sum\": \"this\", \"Avg\": \"this\",\n    \"Min\": \"this expressions\", \"Max\": \"this expressions\", \"Round\": \"this decimals\",\n    \"Cast\": \"this to\", \"DataType\": \"this\", \"Nullif\": \"this expression\",\n    \"Coalesce\": \"this expressions\", \"Abs\": \"this\",\n    \"Lower\": \"this\", \"Upper\": \"this\", \"Length\": \"this\",\n    \"Substring\": \"this start length\",\n    \"Date\": \"this zone expressions\", \"Datetime\": \"this expression expressions\",\n}\nNODE_ARGS = {name: frozenset(fields.split()) for name, fields in NODE_ARGS.items()}\n\n\ndef populated(value) -> bool:\n    return value is not None and value is not False and value != []\n\n\ndef identifier(node: exp.Identifier) -> None:\n    if not re.fullmatch(r\"[A-Za-z_][A-Za-z0-9_]{0,63}\", node.name):\n        raise Denied(\"IDENTIFIER\", \"Use simple ASCII table, column and alias names.\")\n    node.set(\"this\", node.name.lower())\n    node.set(\"quoted\", True)\n",
      "highlight": [
        [
          67,
          75
        ]
      ],
      "goal": "Recognize populated expression fields",
      "mentor": [
        "SQLGlot may retain empty optional fields in its AST. Inspect populated fields separately so ordinary default values do not cause rejection and unsupported active modifiers fail closed."
      ],
      "check": "Why distinguish an unset field from an active modifier?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:34"
    },
    {
      "id": 35,
      "title": "Check explicit integer limit and offset expressions",
      "phase": "Parse and inspect the AST",
      "path": "src/sql_validator/ast.py",
      "snapshot": "import re\n\nimport sqlglot\nfrom sqlglot import exp, ErrorLevel, TokenType\nfrom sqlglot.errors import SqlglotError\nfrom sqlglot.dialects.sqlite import SQLite\n\nfrom .policy import Denied, MAX_SQL_BYTES, MAX_NODES, MAX_DEPTH, MAX_OFFSET\n\n\nclass StrictParser(SQLite.Parser):\n    def _warn_unsupported(self) -> None:\n        raise Denied(\"UNSUPPORTED\", \"Use one supported SQLite SELECT statement.\")\n\n\ndef parse_one(sql: str) -> exp.Select:\n    if not isinstance(sql, str) or not sql.strip():\n        raise Denied(\"INPUT\", \"Provide one nonempty SQLite SELECT statement.\")\n    if len(sql.encode(\"utf-8\")) > MAX_SQL_BYTES or \"\\x00\" in sql:\n        raise Denied(\"INPUT\", \"Use a smaller SQL statement without NUL characters.\")\n    try:\n        tokens = sqlglot.tokenize(sql, read=\"sqlite\")\n        if any(token.comments for token in tokens):\n            raise Denied(\"COMMENT\", \"Remove SQL comments before validation.\")\n        separators = [i for i, token in enumerate(tokens) if token.token_type == TokenType.SEMICOLON]\n        if separators and separators != [len(tokens) - 1]:\n            raise Denied(\"STATEMENT\", \"Submit exactly one SELECT statement.\")\n        statements = StrictParser(dialect=SQLite(), error_level=ErrorLevel.RAISE).parse(tokens, sql)\n    except (SqlglotError, RecursionError, ValueError) as exc:\n        if isinstance(exc, Denied):\n            raise\n        raise Denied(\"SYNTAX\", \"Provide valid, supported SQLite SELECT syntax.\") from None\n    if len(statements) != 1 or type(statements[0]) is not exp.Select:\n        raise Denied(\"STATEMENT\", \"Only one SELECT or WITH SELECT is permitted.\")\n    return statements[0]\n\n\nNODE_ARGS = {\n    \"Select\": \"expressions from_ joins where group having order distinct limit offset with_\",\n    \"Table\": \"this alias\", \"Column\": \"this table\", \"TableAlias\": \"this\",\n    \"From\": \"this\", \"Join\": \"this on kind side\", \"Alias\": \"this alias\",\n    \"With\": \"expressions\", \"CTE\": \"this alias\", \"Subquery\": \"this alias\",\n    \"Identifier\": \"this quoted\", \"Literal\": \"this is_string\", \"Star\": \"\",\n    \"Where\": \"this\", \"Group\": \"expressions\", \"Having\": \"this\",\n    \"Order\": \"expressions\", \"Ordered\": \"this desc nulls_first\",\n    \"Limit\": \"expression\", \"Offset\": \"expression\", \"Distinct\": \"expressions\",\n    \"And\": \"this expression\", \"Or\": \"this expression\", \"Not\": \"this\",\n    \"EQ\": \"this expression\", \"NEQ\": \"this expression\", \"GT\": \"this expression\",\n    \"GTE\": \"this expression\", \"LT\": \"this expression\", \"LTE\": \"this expression\",\n    \"Add\": \"this expression\", \"Sub\": \"this expression\", \"Mul\": \"this expression\",\n    \"Div\": \"this expression typed safe\", \"Mod\": \"this expression\", \"Neg\": \"this\",\n    \"Paren\": \"this\", \"Null\": \"\", \"Boolean\": \"this\",\n    \"Is\": \"this expression\", \"Like\": \"this expression\",\n    \"Between\": \"this low high\", \"In\": \"this expressions query\", \"Exists\": \"this\",\n    \"Case\": \"this ifs default\", \"If\": \"this true false\",\n    \"Count\": \"this expressions big_int\", \"Sum\": \"this\", \"Avg\": \"this\",\n    \"Min\": \"this expressions\", \"Max\": \"this expressions\", \"Round\": \"this decimals\",\n    \"Cast\": \"this to\", \"DataType\": \"this\", \"Nullif\": \"this expression\",\n    \"Coalesce\": \"this expressions\", \"Abs\": \"this\",\n    \"Lower\": \"this\", \"Upper\": \"this\", \"Length\": \"this\",\n    \"Substring\": \"this start length\",\n    \"Date\": \"this zone expressions\", \"Datetime\": \"this expression expressions\",\n}\nNODE_ARGS = {name: frozenset(fields.split()) for name, fields in NODE_ARGS.items()}\n\n\ndef populated(value) -> bool:\n    return value is not None and value is not False and value != []\n\n\ndef identifier(node: exp.Identifier) -> None:\n    if not re.fullmatch(r\"[A-Za-z_][A-Za-z0-9_]{0,63}\", node.name):\n        raise Denied(\"IDENTIFIER\", \"Use simple ASCII table, column and alias names.\")\n    node.set(\"this\", node.name.lower())\n    node.set(\"quoted\", True)\n\n\ndef integer_bound(node: exp.Expression) -> int:\n    value = node.args.get(\"expression\")\n    if type(value) is not exp.Literal or value.is_string:\n        raise Denied(\"LIMIT\", \"Use a nonnegative integer literal for LIMIT or OFFSET.\")\n    if not re.fullmatch(r\"[0-9]{1,19}\", value.this):\n        raise Denied(\"LIMIT\", \"Use a nonnegative SQLite integer within range.\")\n    number = int(value.this)\n",
      "highlight": [
        [
          78,
          84
        ]
      ],
      "goal": "Check explicit integer limit and offset expressions",
      "mentor": [
        "Only accept an ordinary nonnegative integer literal for LIMIT or OFFSET. Dynamic expressions and negative limits could bypass a straightforward bound and are outside this policy."
      ],
      "check": "Why reject LIMIT -1?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:35"
    },
    {
      "id": 36,
      "title": "Check the SQLite integer range",
      "phase": "Parse and inspect the AST",
      "path": "src/sql_validator/ast.py",
      "snapshot": "import re\n\nimport sqlglot\nfrom sqlglot import exp, ErrorLevel, TokenType\nfrom sqlglot.errors import SqlglotError\nfrom sqlglot.dialects.sqlite import SQLite\n\nfrom .policy import Denied, MAX_SQL_BYTES, MAX_NODES, MAX_DEPTH, MAX_OFFSET\n\n\nclass StrictParser(SQLite.Parser):\n    def _warn_unsupported(self) -> None:\n        raise Denied(\"UNSUPPORTED\", \"Use one supported SQLite SELECT statement.\")\n\n\ndef parse_one(sql: str) -> exp.Select:\n    if not isinstance(sql, str) or not sql.strip():\n        raise Denied(\"INPUT\", \"Provide one nonempty SQLite SELECT statement.\")\n    if len(sql.encode(\"utf-8\")) > MAX_SQL_BYTES or \"\\x00\" in sql:\n        raise Denied(\"INPUT\", \"Use a smaller SQL statement without NUL characters.\")\n    try:\n        tokens = sqlglot.tokenize(sql, read=\"sqlite\")\n        if any(token.comments for token in tokens):\n            raise Denied(\"COMMENT\", \"Remove SQL comments before validation.\")\n        separators = [i for i, token in enumerate(tokens) if token.token_type == TokenType.SEMICOLON]\n        if separators and separators != [len(tokens) - 1]:\n            raise Denied(\"STATEMENT\", \"Submit exactly one SELECT statement.\")\n        statements = StrictParser(dialect=SQLite(), error_level=ErrorLevel.RAISE).parse(tokens, sql)\n    except (SqlglotError, RecursionError, ValueError) as exc:\n        if isinstance(exc, Denied):\n            raise\n        raise Denied(\"SYNTAX\", \"Provide valid, supported SQLite SELECT syntax.\") from None\n    if len(statements) != 1 or type(statements[0]) is not exp.Select:\n        raise Denied(\"STATEMENT\", \"Only one SELECT or WITH SELECT is permitted.\")\n    return statements[0]\n\n\nNODE_ARGS = {\n    \"Select\": \"expressions from_ joins where group having order distinct limit offset with_\",\n    \"Table\": \"this alias\", \"Column\": \"this table\", \"TableAlias\": \"this\",\n    \"From\": \"this\", \"Join\": \"this on kind side\", \"Alias\": \"this alias\",\n    \"With\": \"expressions\", \"CTE\": \"this alias\", \"Subquery\": \"this alias\",\n    \"Identifier\": \"this quoted\", \"Literal\": \"this is_string\", \"Star\": \"\",\n    \"Where\": \"this\", \"Group\": \"expressions\", \"Having\": \"this\",\n    \"Order\": \"expressions\", \"Ordered\": \"this desc nulls_first\",\n    \"Limit\": \"expression\", \"Offset\": \"expression\", \"Distinct\": \"expressions\",\n    \"And\": \"this expression\", \"Or\": \"this expression\", \"Not\": \"this\",\n    \"EQ\": \"this expression\", \"NEQ\": \"this expression\", \"GT\": \"this expression\",\n    \"GTE\": \"this expression\", \"LT\": \"this expression\", \"LTE\": \"this expression\",\n    \"Add\": \"this expression\", \"Sub\": \"this expression\", \"Mul\": \"this expression\",\n    \"Div\": \"this expression typed safe\", \"Mod\": \"this expression\", \"Neg\": \"this\",\n    \"Paren\": \"this\", \"Null\": \"\", \"Boolean\": \"this\",\n    \"Is\": \"this expression\", \"Like\": \"this expression\",\n    \"Between\": \"this low high\", \"In\": \"this expressions query\", \"Exists\": \"this\",\n    \"Case\": \"this ifs default\", \"If\": \"this true false\",\n    \"Count\": \"this expressions big_int\", \"Sum\": \"this\", \"Avg\": \"this\",\n    \"Min\": \"this expressions\", \"Max\": \"this expressions\", \"Round\": \"this decimals\",\n    \"Cast\": \"this to\", \"DataType\": \"this\", \"Nullif\": \"this expression\",\n    \"Coalesce\": \"this expressions\", \"Abs\": \"this\",\n    \"Lower\": \"this\", \"Upper\": \"this\", \"Length\": \"this\",\n    \"Substring\": \"this start length\",\n    \"Date\": \"this zone expressions\", \"Datetime\": \"this expression expressions\",\n}\nNODE_ARGS = {name: frozenset(fields.split()) for name, fields in NODE_ARGS.items()}\n\n\ndef populated(value) -> bool:\n    return value is not None and value is not False and value != []\n\n\ndef identifier(node: exp.Identifier) -> None:\n    if not re.fullmatch(r\"[A-Za-z_][A-Za-z0-9_]{0,63}\", node.name):\n        raise Denied(\"IDENTIFIER\", \"Use simple ASCII table, column and alias names.\")\n    node.set(\"this\", node.name.lower())\n    node.set(\"quoted\", True)\n\n\ndef integer_bound(node: exp.Expression) -> int:\n    value = node.args.get(\"expression\")\n    if type(value) is not exp.Literal or value.is_string:\n        raise Denied(\"LIMIT\", \"Use a nonnegative integer literal for LIMIT or OFFSET.\")\n    if not re.fullmatch(r\"[0-9]{1,19}\", value.this):\n        raise Denied(\"LIMIT\", \"Use a nonnegative SQLite integer within range.\")\n    number = int(value.this)\n    if number > 2**63 - 1:\n        raise Denied(\"LIMIT\", \"Use a nonnegative SQLite integer within range.\")\n",
      "highlight": [
        [
          85,
          86
        ]
      ],
      "goal": "Check the SQLite integer range",
      "mentor": [
        "A positive decimal value still needs to fit SQLite's signed integer storage range. Reject out of range values before they can reach the outer limit rewrite."
      ],
      "check": "What is the upper bound of a signed 64 bit integer?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:36"
    },
    {
      "id": 37,
      "title": "Enforce the accepted offset ceiling",
      "phase": "Parse and inspect the AST",
      "path": "src/sql_validator/ast.py",
      "snapshot": "import re\n\nimport sqlglot\nfrom sqlglot import exp, ErrorLevel, TokenType\nfrom sqlglot.errors import SqlglotError\nfrom sqlglot.dialects.sqlite import SQLite\n\nfrom .policy import Denied, MAX_SQL_BYTES, MAX_NODES, MAX_DEPTH, MAX_OFFSET\n\n\nclass StrictParser(SQLite.Parser):\n    def _warn_unsupported(self) -> None:\n        raise Denied(\"UNSUPPORTED\", \"Use one supported SQLite SELECT statement.\")\n\n\ndef parse_one(sql: str) -> exp.Select:\n    if not isinstance(sql, str) or not sql.strip():\n        raise Denied(\"INPUT\", \"Provide one nonempty SQLite SELECT statement.\")\n    if len(sql.encode(\"utf-8\")) > MAX_SQL_BYTES or \"\\x00\" in sql:\n        raise Denied(\"INPUT\", \"Use a smaller SQL statement without NUL characters.\")\n    try:\n        tokens = sqlglot.tokenize(sql, read=\"sqlite\")\n        if any(token.comments for token in tokens):\n            raise Denied(\"COMMENT\", \"Remove SQL comments before validation.\")\n        separators = [i for i, token in enumerate(tokens) if token.token_type == TokenType.SEMICOLON]\n        if separators and separators != [len(tokens) - 1]:\n            raise Denied(\"STATEMENT\", \"Submit exactly one SELECT statement.\")\n        statements = StrictParser(dialect=SQLite(), error_level=ErrorLevel.RAISE).parse(tokens, sql)\n    except (SqlglotError, RecursionError, ValueError) as exc:\n        if isinstance(exc, Denied):\n            raise\n        raise Denied(\"SYNTAX\", \"Provide valid, supported SQLite SELECT syntax.\") from None\n    if len(statements) != 1 or type(statements[0]) is not exp.Select:\n        raise Denied(\"STATEMENT\", \"Only one SELECT or WITH SELECT is permitted.\")\n    return statements[0]\n\n\nNODE_ARGS = {\n    \"Select\": \"expressions from_ joins where group having order distinct limit offset with_\",\n    \"Table\": \"this alias\", \"Column\": \"this table\", \"TableAlias\": \"this\",\n    \"From\": \"this\", \"Join\": \"this on kind side\", \"Alias\": \"this alias\",\n    \"With\": \"expressions\", \"CTE\": \"this alias\", \"Subquery\": \"this alias\",\n    \"Identifier\": \"this quoted\", \"Literal\": \"this is_string\", \"Star\": \"\",\n    \"Where\": \"this\", \"Group\": \"expressions\", \"Having\": \"this\",\n    \"Order\": \"expressions\", \"Ordered\": \"this desc nulls_first\",\n    \"Limit\": \"expression\", \"Offset\": \"expression\", \"Distinct\": \"expressions\",\n    \"And\": \"this expression\", \"Or\": \"this expression\", \"Not\": \"this\",\n    \"EQ\": \"this expression\", \"NEQ\": \"this expression\", \"GT\": \"this expression\",\n    \"GTE\": \"this expression\", \"LT\": \"this expression\", \"LTE\": \"this expression\",\n    \"Add\": \"this expression\", \"Sub\": \"this expression\", \"Mul\": \"this expression\",\n    \"Div\": \"this expression typed safe\", \"Mod\": \"this expression\", \"Neg\": \"this\",\n    \"Paren\": \"this\", \"Null\": \"\", \"Boolean\": \"this\",\n    \"Is\": \"this expression\", \"Like\": \"this expression\",\n    \"Between\": \"this low high\", \"In\": \"this expressions query\", \"Exists\": \"this\",\n    \"Case\": \"this ifs default\", \"If\": \"this true false\",\n    \"Count\": \"this expressions big_int\", \"Sum\": \"this\", \"Avg\": \"this\",\n    \"Min\": \"this expressions\", \"Max\": \"this expressions\", \"Round\": \"this decimals\",\n    \"Cast\": \"this to\", \"DataType\": \"this\", \"Nullif\": \"this expression\",\n    \"Coalesce\": \"this expressions\", \"Abs\": \"this\",\n    \"Lower\": \"this\", \"Upper\": \"this\", \"Length\": \"this\",\n    \"Substring\": \"this start length\",\n    \"Date\": \"this zone expressions\", \"Datetime\": \"this expression expressions\",\n}\nNODE_ARGS = {name: frozenset(fields.split()) for name, fields in NODE_ARGS.items()}\n\n\ndef populated(value) -> bool:\n    return value is not None and value is not False and value != []\n\n\ndef identifier(node: exp.Identifier) -> None:\n    if not re.fullmatch(r\"[A-Za-z_][A-Za-z0-9_]{0,63}\", node.name):\n        raise Denied(\"IDENTIFIER\", \"Use simple ASCII table, column and alias names.\")\n    node.set(\"this\", node.name.lower())\n    node.set(\"quoted\", True)\n\n\ndef integer_bound(node: exp.Expression) -> int:\n    value = node.args.get(\"expression\")\n    if type(value) is not exp.Literal or value.is_string:\n        raise Denied(\"LIMIT\", \"Use a nonnegative integer literal for LIMIT or OFFSET.\")\n    if not re.fullmatch(r\"[0-9]{1,19}\", value.this):\n        raise Denied(\"LIMIT\", \"Use a nonnegative SQLite integer within range.\")\n    number = int(value.this)\n    if number > 2**63 - 1:\n        raise Denied(\"LIMIT\", \"Use a nonnegative SQLite integer within range.\")\n    if type(node) is exp.Offset and number > MAX_OFFSET:\n        raise Denied(\"LIMIT\", \"Use an offset of at most 10000.\")\n    return number\n",
      "highlight": [
        [
          87,
          89
        ]
      ],
      "goal": "Enforce the accepted offset ceiling",
      "mentor": [
        "Return the verified integer only after checking the explicit offset policy. The outer row limit is clamped later, while offsets above the bound are rejected now."
      ],
      "check": "Why bound offsets separately from result size?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:37"
    },
    {
      "id": 38,
      "title": "Reject unsupported node types and active modifiers",
      "phase": "Parse and inspect the AST",
      "path": "src/sql_validator/ast.py",
      "snapshot": "import re\n\nimport sqlglot\nfrom sqlglot import exp, ErrorLevel, TokenType\nfrom sqlglot.errors import SqlglotError\nfrom sqlglot.dialects.sqlite import SQLite\n\nfrom .policy import Denied, MAX_SQL_BYTES, MAX_NODES, MAX_DEPTH, MAX_OFFSET\n\n\nclass StrictParser(SQLite.Parser):\n    def _warn_unsupported(self) -> None:\n        raise Denied(\"UNSUPPORTED\", \"Use one supported SQLite SELECT statement.\")\n\n\ndef parse_one(sql: str) -> exp.Select:\n    if not isinstance(sql, str) or not sql.strip():\n        raise Denied(\"INPUT\", \"Provide one nonempty SQLite SELECT statement.\")\n    if len(sql.encode(\"utf-8\")) > MAX_SQL_BYTES or \"\\x00\" in sql:\n        raise Denied(\"INPUT\", \"Use a smaller SQL statement without NUL characters.\")\n    try:\n        tokens = sqlglot.tokenize(sql, read=\"sqlite\")\n        if any(token.comments for token in tokens):\n            raise Denied(\"COMMENT\", \"Remove SQL comments before validation.\")\n        separators = [i for i, token in enumerate(tokens) if token.token_type == TokenType.SEMICOLON]\n        if separators and separators != [len(tokens) - 1]:\n            raise Denied(\"STATEMENT\", \"Submit exactly one SELECT statement.\")\n        statements = StrictParser(dialect=SQLite(), error_level=ErrorLevel.RAISE).parse(tokens, sql)\n    except (SqlglotError, RecursionError, ValueError) as exc:\n        if isinstance(exc, Denied):\n            raise\n        raise Denied(\"SYNTAX\", \"Provide valid, supported SQLite SELECT syntax.\") from None\n    if len(statements) != 1 or type(statements[0]) is not exp.Select:\n        raise Denied(\"STATEMENT\", \"Only one SELECT or WITH SELECT is permitted.\")\n    return statements[0]\n\n\nNODE_ARGS = {\n    \"Select\": \"expressions from_ joins where group having order distinct limit offset with_\",\n    \"Table\": \"this alias\", \"Column\": \"this table\", \"TableAlias\": \"this\",\n    \"From\": \"this\", \"Join\": \"this on kind side\", \"Alias\": \"this alias\",\n    \"With\": \"expressions\", \"CTE\": \"this alias\", \"Subquery\": \"this alias\",\n    \"Identifier\": \"this quoted\", \"Literal\": \"this is_string\", \"Star\": \"\",\n    \"Where\": \"this\", \"Group\": \"expressions\", \"Having\": \"this\",\n    \"Order\": \"expressions\", \"Ordered\": \"this desc nulls_first\",\n    \"Limit\": \"expression\", \"Offset\": \"expression\", \"Distinct\": \"expressions\",\n    \"And\": \"this expression\", \"Or\": \"this expression\", \"Not\": \"this\",\n    \"EQ\": \"this expression\", \"NEQ\": \"this expression\", \"GT\": \"this expression\",\n    \"GTE\": \"this expression\", \"LT\": \"this expression\", \"LTE\": \"this expression\",\n    \"Add\": \"this expression\", \"Sub\": \"this expression\", \"Mul\": \"this expression\",\n    \"Div\": \"this expression typed safe\", \"Mod\": \"this expression\", \"Neg\": \"this\",\n    \"Paren\": \"this\", \"Null\": \"\", \"Boolean\": \"this\",\n    \"Is\": \"this expression\", \"Like\": \"this expression\",\n    \"Between\": \"this low high\", \"In\": \"this expressions query\", \"Exists\": \"this\",\n    \"Case\": \"this ifs default\", \"If\": \"this true false\",\n    \"Count\": \"this expressions big_int\", \"Sum\": \"this\", \"Avg\": \"this\",\n    \"Min\": \"this expressions\", \"Max\": \"this expressions\", \"Round\": \"this decimals\",\n    \"Cast\": \"this to\", \"DataType\": \"this\", \"Nullif\": \"this expression\",\n    \"Coalesce\": \"this expressions\", \"Abs\": \"this\",\n    \"Lower\": \"this\", \"Upper\": \"this\", \"Length\": \"this\",\n    \"Substring\": \"this start length\",\n    \"Date\": \"this zone expressions\", \"Datetime\": \"this expression expressions\",\n}\nNODE_ARGS = {name: frozenset(fields.split()) for name, fields in NODE_ARGS.items()}\n\n\ndef populated(value) -> bool:\n    return value is not None and value is not False and value != []\n\n\ndef identifier(node: exp.Identifier) -> None:\n    if not re.fullmatch(r\"[A-Za-z_][A-Za-z0-9_]{0,63}\", node.name):\n        raise Denied(\"IDENTIFIER\", \"Use simple ASCII table, column and alias names.\")\n    node.set(\"this\", node.name.lower())\n    node.set(\"quoted\", True)\n\n\ndef integer_bound(node: exp.Expression) -> int:\n    value = node.args.get(\"expression\")\n    if type(value) is not exp.Literal or value.is_string:\n        raise Denied(\"LIMIT\", \"Use a nonnegative integer literal for LIMIT or OFFSET.\")\n    if not re.fullmatch(r\"[0-9]{1,19}\", value.this):\n        raise Denied(\"LIMIT\", \"Use a nonnegative SQLite integer within range.\")\n    number = int(value.this)\n    if number > 2**63 - 1:\n        raise Denied(\"LIMIT\", \"Use a nonnegative SQLite integer within range.\")\n    if type(node) is exp.Offset and number > MAX_OFFSET:\n        raise Denied(\"LIMIT\", \"Use an offset of at most 10000.\")\n    return number\n\n\ndef guard_node(node: exp.Expression) -> None:\n    fields = NODE_ARGS.get(type(node).__name__)\n    if fields is None:\n        raise Denied(\"UNSUPPORTED\", \"Use only approved SELECT clauses, operators and functions.\")\n    if any(populated(value) and key not in fields for key, value in node.args.items()):\n        raise Denied(\"UNSUPPORTED\", \"Remove unsupported SQL modifiers or qualified database names.\")\n    if node.comments:\n        raise Denied(\"COMMENT\", \"Remove SQL comments before validation.\")\n",
      "highlight": [
        [
          92,
          99
        ]
      ],
      "goal": "Reject unsupported node types and active modifiers",
      "mentor": [
        "For each expression, look up the permitted argument fields before inspecting special structures. Any unknown operation or active field gives an explicit conservative policy denial."
      ],
      "check": "What happens with an unsupported SQLGlot expression?",
      "links": [
        30,
        33
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:38"
    },
    {
      "id": 39,
      "title": "Restrict identifiers, physical sources and projections",
      "phase": "Parse and inspect the AST",
      "path": "src/sql_validator/ast.py",
      "snapshot": "import re\n\nimport sqlglot\nfrom sqlglot import exp, ErrorLevel, TokenType\nfrom sqlglot.errors import SqlglotError\nfrom sqlglot.dialects.sqlite import SQLite\n\nfrom .policy import Denied, MAX_SQL_BYTES, MAX_NODES, MAX_DEPTH, MAX_OFFSET\n\n\nclass StrictParser(SQLite.Parser):\n    def _warn_unsupported(self) -> None:\n        raise Denied(\"UNSUPPORTED\", \"Use one supported SQLite SELECT statement.\")\n\n\ndef parse_one(sql: str) -> exp.Select:\n    if not isinstance(sql, str) or not sql.strip():\n        raise Denied(\"INPUT\", \"Provide one nonempty SQLite SELECT statement.\")\n    if len(sql.encode(\"utf-8\")) > MAX_SQL_BYTES or \"\\x00\" in sql:\n        raise Denied(\"INPUT\", \"Use a smaller SQL statement without NUL characters.\")\n    try:\n        tokens = sqlglot.tokenize(sql, read=\"sqlite\")\n        if any(token.comments for token in tokens):\n            raise Denied(\"COMMENT\", \"Remove SQL comments before validation.\")\n        separators = [i for i, token in enumerate(tokens) if token.token_type == TokenType.SEMICOLON]\n        if separators and separators != [len(tokens) - 1]:\n            raise Denied(\"STATEMENT\", \"Submit exactly one SELECT statement.\")\n        statements = StrictParser(dialect=SQLite(), error_level=ErrorLevel.RAISE).parse(tokens, sql)\n    except (SqlglotError, RecursionError, ValueError) as exc:\n        if isinstance(exc, Denied):\n            raise\n        raise Denied(\"SYNTAX\", \"Provide valid, supported SQLite SELECT syntax.\") from None\n    if len(statements) != 1 or type(statements[0]) is not exp.Select:\n        raise Denied(\"STATEMENT\", \"Only one SELECT or WITH SELECT is permitted.\")\n    return statements[0]\n\n\nNODE_ARGS = {\n    \"Select\": \"expressions from_ joins where group having order distinct limit offset with_\",\n    \"Table\": \"this alias\", \"Column\": \"this table\", \"TableAlias\": \"this\",\n    \"From\": \"this\", \"Join\": \"this on kind side\", \"Alias\": \"this alias\",\n    \"With\": \"expressions\", \"CTE\": \"this alias\", \"Subquery\": \"this alias\",\n    \"Identifier\": \"this quoted\", \"Literal\": \"this is_string\", \"Star\": \"\",\n    \"Where\": \"this\", \"Group\": \"expressions\", \"Having\": \"this\",\n    \"Order\": \"expressions\", \"Ordered\": \"this desc nulls_first\",\n    \"Limit\": \"expression\", \"Offset\": \"expression\", \"Distinct\": \"expressions\",\n    \"And\": \"this expression\", \"Or\": \"this expression\", \"Not\": \"this\",\n    \"EQ\": \"this expression\", \"NEQ\": \"this expression\", \"GT\": \"this expression\",\n    \"GTE\": \"this expression\", \"LT\": \"this expression\", \"LTE\": \"this expression\",\n    \"Add\": \"this expression\", \"Sub\": \"this expression\", \"Mul\": \"this expression\",\n    \"Div\": \"this expression typed safe\", \"Mod\": \"this expression\", \"Neg\": \"this\",\n    \"Paren\": \"this\", \"Null\": \"\", \"Boolean\": \"this\",\n    \"Is\": \"this expression\", \"Like\": \"this expression\",\n    \"Between\": \"this low high\", \"In\": \"this expressions query\", \"Exists\": \"this\",\n    \"Case\": \"this ifs default\", \"If\": \"this true false\",\n    \"Count\": \"this expressions big_int\", \"Sum\": \"this\", \"Avg\": \"this\",\n    \"Min\": \"this expressions\", \"Max\": \"this expressions\", \"Round\": \"this decimals\",\n    \"Cast\": \"this to\", \"DataType\": \"this\", \"Nullif\": \"this expression\",\n    \"Coalesce\": \"this expressions\", \"Abs\": \"this\",\n    \"Lower\": \"this\", \"Upper\": \"this\", \"Length\": \"this\",\n    \"Substring\": \"this start length\",\n    \"Date\": \"this zone expressions\", \"Datetime\": \"this expression expressions\",\n}\nNODE_ARGS = {name: frozenset(fields.split()) for name, fields in NODE_ARGS.items()}\n\n\ndef populated(value) -> bool:\n    return value is not None and value is not False and value != []\n\n\ndef identifier(node: exp.Identifier) -> None:\n    if not re.fullmatch(r\"[A-Za-z_][A-Za-z0-9_]{0,63}\", node.name):\n        raise Denied(\"IDENTIFIER\", \"Use simple ASCII table, column and alias names.\")\n    node.set(\"this\", node.name.lower())\n    node.set(\"quoted\", True)\n\n\ndef integer_bound(node: exp.Expression) -> int:\n    value = node.args.get(\"expression\")\n    if type(value) is not exp.Literal or value.is_string:\n        raise Denied(\"LIMIT\", \"Use a nonnegative integer literal for LIMIT or OFFSET.\")\n    if not re.fullmatch(r\"[0-9]{1,19}\", value.this):\n        raise Denied(\"LIMIT\", \"Use a nonnegative SQLite integer within range.\")\n    number = int(value.this)\n    if number > 2**63 - 1:\n        raise Denied(\"LIMIT\", \"Use a nonnegative SQLite integer within range.\")\n    if type(node) is exp.Offset and number > MAX_OFFSET:\n        raise Denied(\"LIMIT\", \"Use an offset of at most 10000.\")\n    return number\n\n\ndef guard_node(node: exp.Expression) -> None:\n    fields = NODE_ARGS.get(type(node).__name__)\n    if fields is None:\n        raise Denied(\"UNSUPPORTED\", \"Use only approved SELECT clauses, operators and functions.\")\n    if any(populated(value) and key not in fields for key, value in node.args.items()):\n        raise Denied(\"UNSUPPORTED\", \"Remove unsupported SQL modifiers or qualified database names.\")\n    if node.comments:\n        raise Denied(\"COMMENT\", \"Remove SQL comments before validation.\")\n    if type(node) is exp.Identifier:\n        identifier(node)\n    if type(node) in (exp.Table, exp.Column) and type(node.this) is not exp.Identifier:\n        raise Denied(\"ACCESS\", \"Use named tables and explicit columns.\")\n    if type(node) is exp.Star and not (type(node.parent) is exp.Count and node.parent.this is node):\n        raise Denied(\"WILDCARD\", \"Name approved columns explicitly; only COUNT(*) may use a star.\")\n    if type(node) is exp.From and type(node.this) not in (exp.Table, exp.Subquery):\n        raise Denied(\"ACCESS\", \"Use named tables or SELECT subqueries.\")\n",
      "highlight": [
        [
          100,
          107
        ]
      ],
      "goal": "Restrict identifiers, physical sources and projections",
      "mentor": [
        "Normalize every identifier and require table and column nodes to hold ordinary identifiers. Permit a star only as COUNT's direct argument, not as a data projection."
      ],
      "check": "Why is COUNT(*) different from SELECT *?",
      "links": [
        34
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:39"
    },
    {
      "id": 40,
      "title": "Require explicit authorized join shapes",
      "phase": "Parse and inspect the AST",
      "path": "src/sql_validator/ast.py",
      "snapshot": "import re\n\nimport sqlglot\nfrom sqlglot import exp, ErrorLevel, TokenType\nfrom sqlglot.errors import SqlglotError\nfrom sqlglot.dialects.sqlite import SQLite\n\nfrom .policy import Denied, MAX_SQL_BYTES, MAX_NODES, MAX_DEPTH, MAX_OFFSET\n\n\nclass StrictParser(SQLite.Parser):\n    def _warn_unsupported(self) -> None:\n        raise Denied(\"UNSUPPORTED\", \"Use one supported SQLite SELECT statement.\")\n\n\ndef parse_one(sql: str) -> exp.Select:\n    if not isinstance(sql, str) or not sql.strip():\n        raise Denied(\"INPUT\", \"Provide one nonempty SQLite SELECT statement.\")\n    if len(sql.encode(\"utf-8\")) > MAX_SQL_BYTES or \"\\x00\" in sql:\n        raise Denied(\"INPUT\", \"Use a smaller SQL statement without NUL characters.\")\n    try:\n        tokens = sqlglot.tokenize(sql, read=\"sqlite\")\n        if any(token.comments for token in tokens):\n            raise Denied(\"COMMENT\", \"Remove SQL comments before validation.\")\n        separators = [i for i, token in enumerate(tokens) if token.token_type == TokenType.SEMICOLON]\n        if separators and separators != [len(tokens) - 1]:\n            raise Denied(\"STATEMENT\", \"Submit exactly one SELECT statement.\")\n        statements = StrictParser(dialect=SQLite(), error_level=ErrorLevel.RAISE).parse(tokens, sql)\n    except (SqlglotError, RecursionError, ValueError) as exc:\n        if isinstance(exc, Denied):\n            raise\n        raise Denied(\"SYNTAX\", \"Provide valid, supported SQLite SELECT syntax.\") from None\n    if len(statements) != 1 or type(statements[0]) is not exp.Select:\n        raise Denied(\"STATEMENT\", \"Only one SELECT or WITH SELECT is permitted.\")\n    return statements[0]\n\n\nNODE_ARGS = {\n    \"Select\": \"expressions from_ joins where group having order distinct limit offset with_\",\n    \"Table\": \"this alias\", \"Column\": \"this table\", \"TableAlias\": \"this\",\n    \"From\": \"this\", \"Join\": \"this on kind side\", \"Alias\": \"this alias\",\n    \"With\": \"expressions\", \"CTE\": \"this alias\", \"Subquery\": \"this alias\",\n    \"Identifier\": \"this quoted\", \"Literal\": \"this is_string\", \"Star\": \"\",\n    \"Where\": \"this\", \"Group\": \"expressions\", \"Having\": \"this\",\n    \"Order\": \"expressions\", \"Ordered\": \"this desc nulls_first\",\n    \"Limit\": \"expression\", \"Offset\": \"expression\", \"Distinct\": \"expressions\",\n    \"And\": \"this expression\", \"Or\": \"this expression\", \"Not\": \"this\",\n    \"EQ\": \"this expression\", \"NEQ\": \"this expression\", \"GT\": \"this expression\",\n    \"GTE\": \"this expression\", \"LT\": \"this expression\", \"LTE\": \"this expression\",\n    \"Add\": \"this expression\", \"Sub\": \"this expression\", \"Mul\": \"this expression\",\n    \"Div\": \"this expression typed safe\", \"Mod\": \"this expression\", \"Neg\": \"this\",\n    \"Paren\": \"this\", \"Null\": \"\", \"Boolean\": \"this\",\n    \"Is\": \"this expression\", \"Like\": \"this expression\",\n    \"Between\": \"this low high\", \"In\": \"this expressions query\", \"Exists\": \"this\",\n    \"Case\": \"this ifs default\", \"If\": \"this true false\",\n    \"Count\": \"this expressions big_int\", \"Sum\": \"this\", \"Avg\": \"this\",\n    \"Min\": \"this expressions\", \"Max\": \"this expressions\", \"Round\": \"this decimals\",\n    \"Cast\": \"this to\", \"DataType\": \"this\", \"Nullif\": \"this expression\",\n    \"Coalesce\": \"this expressions\", \"Abs\": \"this\",\n    \"Lower\": \"this\", \"Upper\": \"this\", \"Length\": \"this\",\n    \"Substring\": \"this start length\",\n    \"Date\": \"this zone expressions\", \"Datetime\": \"this expression expressions\",\n}\nNODE_ARGS = {name: frozenset(fields.split()) for name, fields in NODE_ARGS.items()}\n\n\ndef populated(value) -> bool:\n    return value is not None and value is not False and value != []\n\n\ndef identifier(node: exp.Identifier) -> None:\n    if not re.fullmatch(r\"[A-Za-z_][A-Za-z0-9_]{0,63}\", node.name):\n        raise Denied(\"IDENTIFIER\", \"Use simple ASCII table, column and alias names.\")\n    node.set(\"this\", node.name.lower())\n    node.set(\"quoted\", True)\n\n\ndef integer_bound(node: exp.Expression) -> int:\n    value = node.args.get(\"expression\")\n    if type(value) is not exp.Literal or value.is_string:\n        raise Denied(\"LIMIT\", \"Use a nonnegative integer literal for LIMIT or OFFSET.\")\n    if not re.fullmatch(r\"[0-9]{1,19}\", value.this):\n        raise Denied(\"LIMIT\", \"Use a nonnegative SQLite integer within range.\")\n    number = int(value.this)\n    if number > 2**63 - 1:\n        raise Denied(\"LIMIT\", \"Use a nonnegative SQLite integer within range.\")\n    if type(node) is exp.Offset and number > MAX_OFFSET:\n        raise Denied(\"LIMIT\", \"Use an offset of at most 10000.\")\n    return number\n\n\ndef guard_node(node: exp.Expression) -> None:\n    fields = NODE_ARGS.get(type(node).__name__)\n    if fields is None:\n        raise Denied(\"UNSUPPORTED\", \"Use only approved SELECT clauses, operators and functions.\")\n    if any(populated(value) and key not in fields for key, value in node.args.items()):\n        raise Denied(\"UNSUPPORTED\", \"Remove unsupported SQL modifiers or qualified database names.\")\n    if node.comments:\n        raise Denied(\"COMMENT\", \"Remove SQL comments before validation.\")\n    if type(node) is exp.Identifier:\n        identifier(node)\n    if type(node) in (exp.Table, exp.Column) and type(node.this) is not exp.Identifier:\n        raise Denied(\"ACCESS\", \"Use named tables and explicit columns.\")\n    if type(node) is exp.Star and not (type(node.parent) is exp.Count and node.parent.this is node):\n        raise Denied(\"WILDCARD\", \"Name approved columns explicitly; only COUNT(*) may use a star.\")\n    if type(node) is exp.From and type(node.this) not in (exp.Table, exp.Subquery):\n        raise Denied(\"ACCESS\", \"Use named tables or SELECT subqueries.\")\n    if type(node) is exp.Join:\n        if type(node.this) not in (exp.Table, exp.Subquery) or node.args.get(\"on\") is None:\n            raise Denied(\"JOIN\", \"Use an explicit JOIN ON condition and named SELECT sources.\")\n        if not any(node.args[\"on\"].find_all(exp.Column)):\n            raise Denied(\"JOIN\", \"Use JOIN ON with explicit source column references.\")\n        if node.args.get(\"kind\") not in (None, \"INNER\") or node.args.get(\"side\") not in (None, \"LEFT\"):\n            raise Denied(\"JOIN\", \"Use INNER JOIN or LEFT JOIN with ON.\")\n",
      "highlight": [
        [
          108,
          114
        ]
      ],
      "goal": "Require explicit authorized join shapes",
      "mentor": [
        "Restrict joins to ordinary named or derived sources with an explicit ON condition. Natural joins, USING and implicit products can resolve columns without an explicit reference."
      ],
      "check": "Why reject NATURAL JOIN and USING?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:40"
    },
    {
      "id": 41,
      "title": "Restrict CTE bodies, types and numeric bounds",
      "phase": "Parse and inspect the AST",
      "path": "src/sql_validator/ast.py",
      "snapshot": "import re\n\nimport sqlglot\nfrom sqlglot import exp, ErrorLevel, TokenType\nfrom sqlglot.errors import SqlglotError\nfrom sqlglot.dialects.sqlite import SQLite\n\nfrom .policy import Denied, MAX_SQL_BYTES, MAX_NODES, MAX_DEPTH, MAX_OFFSET\n\n\nclass StrictParser(SQLite.Parser):\n    def _warn_unsupported(self) -> None:\n        raise Denied(\"UNSUPPORTED\", \"Use one supported SQLite SELECT statement.\")\n\n\ndef parse_one(sql: str) -> exp.Select:\n    if not isinstance(sql, str) or not sql.strip():\n        raise Denied(\"INPUT\", \"Provide one nonempty SQLite SELECT statement.\")\n    if len(sql.encode(\"utf-8\")) > MAX_SQL_BYTES or \"\\x00\" in sql:\n        raise Denied(\"INPUT\", \"Use a smaller SQL statement without NUL characters.\")\n    try:\n        tokens = sqlglot.tokenize(sql, read=\"sqlite\")\n        if any(token.comments for token in tokens):\n            raise Denied(\"COMMENT\", \"Remove SQL comments before validation.\")\n        separators = [i for i, token in enumerate(tokens) if token.token_type == TokenType.SEMICOLON]\n        if separators and separators != [len(tokens) - 1]:\n            raise Denied(\"STATEMENT\", \"Submit exactly one SELECT statement.\")\n        statements = StrictParser(dialect=SQLite(), error_level=ErrorLevel.RAISE).parse(tokens, sql)\n    except (SqlglotError, RecursionError, ValueError) as exc:\n        if isinstance(exc, Denied):\n            raise\n        raise Denied(\"SYNTAX\", \"Provide valid, supported SQLite SELECT syntax.\") from None\n    if len(statements) != 1 or type(statements[0]) is not exp.Select:\n        raise Denied(\"STATEMENT\", \"Only one SELECT or WITH SELECT is permitted.\")\n    return statements[0]\n\n\nNODE_ARGS = {\n    \"Select\": \"expressions from_ joins where group having order distinct limit offset with_\",\n    \"Table\": \"this alias\", \"Column\": \"this table\", \"TableAlias\": \"this\",\n    \"From\": \"this\", \"Join\": \"this on kind side\", \"Alias\": \"this alias\",\n    \"With\": \"expressions\", \"CTE\": \"this alias\", \"Subquery\": \"this alias\",\n    \"Identifier\": \"this quoted\", \"Literal\": \"this is_string\", \"Star\": \"\",\n    \"Where\": \"this\", \"Group\": \"expressions\", \"Having\": \"this\",\n    \"Order\": \"expressions\", \"Ordered\": \"this desc nulls_first\",\n    \"Limit\": \"expression\", \"Offset\": \"expression\", \"Distinct\": \"expressions\",\n    \"And\": \"this expression\", \"Or\": \"this expression\", \"Not\": \"this\",\n    \"EQ\": \"this expression\", \"NEQ\": \"this expression\", \"GT\": \"this expression\",\n    \"GTE\": \"this expression\", \"LT\": \"this expression\", \"LTE\": \"this expression\",\n    \"Add\": \"this expression\", \"Sub\": \"this expression\", \"Mul\": \"this expression\",\n    \"Div\": \"this expression typed safe\", \"Mod\": \"this expression\", \"Neg\": \"this\",\n    \"Paren\": \"this\", \"Null\": \"\", \"Boolean\": \"this\",\n    \"Is\": \"this expression\", \"Like\": \"this expression\",\n    \"Between\": \"this low high\", \"In\": \"this expressions query\", \"Exists\": \"this\",\n    \"Case\": \"this ifs default\", \"If\": \"this true false\",\n    \"Count\": \"this expressions big_int\", \"Sum\": \"this\", \"Avg\": \"this\",\n    \"Min\": \"this expressions\", \"Max\": \"this expressions\", \"Round\": \"this decimals\",\n    \"Cast\": \"this to\", \"DataType\": \"this\", \"Nullif\": \"this expression\",\n    \"Coalesce\": \"this expressions\", \"Abs\": \"this\",\n    \"Lower\": \"this\", \"Upper\": \"this\", \"Length\": \"this\",\n    \"Substring\": \"this start length\",\n    \"Date\": \"this zone expressions\", \"Datetime\": \"this expression expressions\",\n}\nNODE_ARGS = {name: frozenset(fields.split()) for name, fields in NODE_ARGS.items()}\n\n\ndef populated(value) -> bool:\n    return value is not None and value is not False and value != []\n\n\ndef identifier(node: exp.Identifier) -> None:\n    if not re.fullmatch(r\"[A-Za-z_][A-Za-z0-9_]{0,63}\", node.name):\n        raise Denied(\"IDENTIFIER\", \"Use simple ASCII table, column and alias names.\")\n    node.set(\"this\", node.name.lower())\n    node.set(\"quoted\", True)\n\n\ndef integer_bound(node: exp.Expression) -> int:\n    value = node.args.get(\"expression\")\n    if type(value) is not exp.Literal or value.is_string:\n        raise Denied(\"LIMIT\", \"Use a nonnegative integer literal for LIMIT or OFFSET.\")\n    if not re.fullmatch(r\"[0-9]{1,19}\", value.this):\n        raise Denied(\"LIMIT\", \"Use a nonnegative SQLite integer within range.\")\n    number = int(value.this)\n    if number > 2**63 - 1:\n        raise Denied(\"LIMIT\", \"Use a nonnegative SQLite integer within range.\")\n    if type(node) is exp.Offset and number > MAX_OFFSET:\n        raise Denied(\"LIMIT\", \"Use an offset of at most 10000.\")\n    return number\n\n\ndef guard_node(node: exp.Expression) -> None:\n    fields = NODE_ARGS.get(type(node).__name__)\n    if fields is None:\n        raise Denied(\"UNSUPPORTED\", \"Use only approved SELECT clauses, operators and functions.\")\n    if any(populated(value) and key not in fields for key, value in node.args.items()):\n        raise Denied(\"UNSUPPORTED\", \"Remove unsupported SQL modifiers or qualified database names.\")\n    if node.comments:\n        raise Denied(\"COMMENT\", \"Remove SQL comments before validation.\")\n    if type(node) is exp.Identifier:\n        identifier(node)\n    if type(node) in (exp.Table, exp.Column) and type(node.this) is not exp.Identifier:\n        raise Denied(\"ACCESS\", \"Use named tables and explicit columns.\")\n    if type(node) is exp.Star and not (type(node.parent) is exp.Count and node.parent.this is node):\n        raise Denied(\"WILDCARD\", \"Name approved columns explicitly; only COUNT(*) may use a star.\")\n    if type(node) is exp.From and type(node.this) not in (exp.Table, exp.Subquery):\n        raise Denied(\"ACCESS\", \"Use named tables or SELECT subqueries.\")\n    if type(node) is exp.Join:\n        if type(node.this) not in (exp.Table, exp.Subquery) or node.args.get(\"on\") is None:\n            raise Denied(\"JOIN\", \"Use an explicit JOIN ON condition and named SELECT sources.\")\n        if not any(node.args[\"on\"].find_all(exp.Column)):\n            raise Denied(\"JOIN\", \"Use JOIN ON with explicit source column references.\")\n        if node.args.get(\"kind\") not in (None, \"INNER\") or node.args.get(\"side\") not in (None, \"LEFT\"):\n            raise Denied(\"JOIN\", \"Use INNER JOIN or LEFT JOIN with ON.\")\n    if type(node) in (exp.CTE, exp.Subquery) and type(node.this) is not exp.Select:\n        raise Denied(\"STATEMENT\", \"Use SELECT bodies in CTEs and subqueries.\")\n    if type(node) is exp.DataType and node.this not in {exp.DataType.Type.INT, exp.DataType.Type.FLOAT, exp.DataType.Type.DOUBLE, exp.DataType.Type.TEXT}:\n        raise Denied(\"UNSUPPORTED\", \"Use INTEGER, REAL or TEXT casts.\")\n    if type(node) in (exp.Limit, exp.Offset):\n        integer_bound(node)\n",
      "highlight": [
        [
          115,
          120
        ]
      ],
      "goal": "Restrict CTE bodies, types and numeric bounds",
      "mentor": [
        "Require nested query bodies to remain SELECT expressions and restrict casts to reviewed SQLite storage types. Check every explicit limit and offset, including those inside subqueries."
      ],
      "check": "Is a mutation inside a CTE allowed?",
      "links": [
        35
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:41"
    },
    {
      "id": 42,
      "title": "Walk and bound the entire syntax tree",
      "phase": "Parse and inspect the AST",
      "path": "src/sql_validator/ast.py",
      "snapshot": "import re\n\nimport sqlglot\nfrom sqlglot import exp, ErrorLevel, TokenType\nfrom sqlglot.errors import SqlglotError\nfrom sqlglot.dialects.sqlite import SQLite\n\nfrom .policy import Denied, MAX_SQL_BYTES, MAX_NODES, MAX_DEPTH, MAX_OFFSET\n\n\nclass StrictParser(SQLite.Parser):\n    def _warn_unsupported(self) -> None:\n        raise Denied(\"UNSUPPORTED\", \"Use one supported SQLite SELECT statement.\")\n\n\ndef parse_one(sql: str) -> exp.Select:\n    if not isinstance(sql, str) or not sql.strip():\n        raise Denied(\"INPUT\", \"Provide one nonempty SQLite SELECT statement.\")\n    if len(sql.encode(\"utf-8\")) > MAX_SQL_BYTES or \"\\x00\" in sql:\n        raise Denied(\"INPUT\", \"Use a smaller SQL statement without NUL characters.\")\n    try:\n        tokens = sqlglot.tokenize(sql, read=\"sqlite\")\n        if any(token.comments for token in tokens):\n            raise Denied(\"COMMENT\", \"Remove SQL comments before validation.\")\n        separators = [i for i, token in enumerate(tokens) if token.token_type == TokenType.SEMICOLON]\n        if separators and separators != [len(tokens) - 1]:\n            raise Denied(\"STATEMENT\", \"Submit exactly one SELECT statement.\")\n        statements = StrictParser(dialect=SQLite(), error_level=ErrorLevel.RAISE).parse(tokens, sql)\n    except (SqlglotError, RecursionError, ValueError) as exc:\n        if isinstance(exc, Denied):\n            raise\n        raise Denied(\"SYNTAX\", \"Provide valid, supported SQLite SELECT syntax.\") from None\n    if len(statements) != 1 or type(statements[0]) is not exp.Select:\n        raise Denied(\"STATEMENT\", \"Only one SELECT or WITH SELECT is permitted.\")\n    return statements[0]\n\n\nNODE_ARGS = {\n    \"Select\": \"expressions from_ joins where group having order distinct limit offset with_\",\n    \"Table\": \"this alias\", \"Column\": \"this table\", \"TableAlias\": \"this\",\n    \"From\": \"this\", \"Join\": \"this on kind side\", \"Alias\": \"this alias\",\n    \"With\": \"expressions\", \"CTE\": \"this alias\", \"Subquery\": \"this alias\",\n    \"Identifier\": \"this quoted\", \"Literal\": \"this is_string\", \"Star\": \"\",\n    \"Where\": \"this\", \"Group\": \"expressions\", \"Having\": \"this\",\n    \"Order\": \"expressions\", \"Ordered\": \"this desc nulls_first\",\n    \"Limit\": \"expression\", \"Offset\": \"expression\", \"Distinct\": \"expressions\",\n    \"And\": \"this expression\", \"Or\": \"this expression\", \"Not\": \"this\",\n    \"EQ\": \"this expression\", \"NEQ\": \"this expression\", \"GT\": \"this expression\",\n    \"GTE\": \"this expression\", \"LT\": \"this expression\", \"LTE\": \"this expression\",\n    \"Add\": \"this expression\", \"Sub\": \"this expression\", \"Mul\": \"this expression\",\n    \"Div\": \"this expression typed safe\", \"Mod\": \"this expression\", \"Neg\": \"this\",\n    \"Paren\": \"this\", \"Null\": \"\", \"Boolean\": \"this\",\n    \"Is\": \"this expression\", \"Like\": \"this expression\",\n    \"Between\": \"this low high\", \"In\": \"this expressions query\", \"Exists\": \"this\",\n    \"Case\": \"this ifs default\", \"If\": \"this true false\",\n    \"Count\": \"this expressions big_int\", \"Sum\": \"this\", \"Avg\": \"this\",\n    \"Min\": \"this expressions\", \"Max\": \"this expressions\", \"Round\": \"this decimals\",\n    \"Cast\": \"this to\", \"DataType\": \"this\", \"Nullif\": \"this expression\",\n    \"Coalesce\": \"this expressions\", \"Abs\": \"this\",\n    \"Lower\": \"this\", \"Upper\": \"this\", \"Length\": \"this\",\n    \"Substring\": \"this start length\",\n    \"Date\": \"this zone expressions\", \"Datetime\": \"this expression expressions\",\n}\nNODE_ARGS = {name: frozenset(fields.split()) for name, fields in NODE_ARGS.items()}\n\n\ndef populated(value) -> bool:\n    return value is not None and value is not False and value != []\n\n\ndef identifier(node: exp.Identifier) -> None:\n    if not re.fullmatch(r\"[A-Za-z_][A-Za-z0-9_]{0,63}\", node.name):\n        raise Denied(\"IDENTIFIER\", \"Use simple ASCII table, column and alias names.\")\n    node.set(\"this\", node.name.lower())\n    node.set(\"quoted\", True)\n\n\ndef integer_bound(node: exp.Expression) -> int:\n    value = node.args.get(\"expression\")\n    if type(value) is not exp.Literal or value.is_string:\n        raise Denied(\"LIMIT\", \"Use a nonnegative integer literal for LIMIT or OFFSET.\")\n    if not re.fullmatch(r\"[0-9]{1,19}\", value.this):\n        raise Denied(\"LIMIT\", \"Use a nonnegative SQLite integer within range.\")\n    number = int(value.this)\n    if number > 2**63 - 1:\n        raise Denied(\"LIMIT\", \"Use a nonnegative SQLite integer within range.\")\n    if type(node) is exp.Offset and number > MAX_OFFSET:\n        raise Denied(\"LIMIT\", \"Use an offset of at most 10000.\")\n    return number\n\n\ndef guard_node(node: exp.Expression) -> None:\n    fields = NODE_ARGS.get(type(node).__name__)\n    if fields is None:\n        raise Denied(\"UNSUPPORTED\", \"Use only approved SELECT clauses, operators and functions.\")\n    if any(populated(value) and key not in fields for key, value in node.args.items()):\n        raise Denied(\"UNSUPPORTED\", \"Remove unsupported SQL modifiers or qualified database names.\")\n    if node.comments:\n        raise Denied(\"COMMENT\", \"Remove SQL comments before validation.\")\n    if type(node) is exp.Identifier:\n        identifier(node)\n    if type(node) in (exp.Table, exp.Column) and type(node.this) is not exp.Identifier:\n        raise Denied(\"ACCESS\", \"Use named tables and explicit columns.\")\n    if type(node) is exp.Star and not (type(node.parent) is exp.Count and node.parent.this is node):\n        raise Denied(\"WILDCARD\", \"Name approved columns explicitly; only COUNT(*) may use a star.\")\n    if type(node) is exp.From and type(node.this) not in (exp.Table, exp.Subquery):\n        raise Denied(\"ACCESS\", \"Use named tables or SELECT subqueries.\")\n    if type(node) is exp.Join:\n        if type(node.this) not in (exp.Table, exp.Subquery) or node.args.get(\"on\") is None:\n            raise Denied(\"JOIN\", \"Use an explicit JOIN ON condition and named SELECT sources.\")\n        if not any(node.args[\"on\"].find_all(exp.Column)):\n            raise Denied(\"JOIN\", \"Use JOIN ON with explicit source column references.\")\n        if node.args.get(\"kind\") not in (None, \"INNER\") or node.args.get(\"side\") not in (None, \"LEFT\"):\n            raise Denied(\"JOIN\", \"Use INNER JOIN or LEFT JOIN with ON.\")\n    if type(node) in (exp.CTE, exp.Subquery) and type(node.this) is not exp.Select:\n        raise Denied(\"STATEMENT\", \"Use SELECT bodies in CTEs and subqueries.\")\n    if type(node) is exp.DataType and node.this not in {exp.DataType.Type.INT, exp.DataType.Type.FLOAT, exp.DataType.Type.DOUBLE, exp.DataType.Type.TEXT}:\n        raise Denied(\"UNSUPPORTED\", \"Use INTEGER, REAL or TEXT casts.\")\n    if type(node) in (exp.Limit, exp.Offset):\n        integer_bound(node)\n\n\ndef guard_tree(tree: exp.Select) -> None:\n    pending = [(tree, 1)]\n    count = 0\n    while pending:\n        node, depth = pending.pop()\n        count += 1\n        if count > MAX_NODES or depth > MAX_DEPTH:\n            raise Denied(\"COMPLEXITY\", \"Simplify the SQL statement before validation.\")\n",
      "highlight": [
        [
          123,
          130
        ]
      ],
      "goal": "Walk and bound the entire syntax tree",
      "mentor": [
        "Traverse the tree with an explicit stack so every expression is inspected, including nested CTEs and subqueries. Count nodes and nesting depth before proceeding to authorization."
      ],
      "check": "Why validate all nested nodes?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:42"
    },
    {
      "id": 43,
      "title": "Inspect each node and queue its children",
      "phase": "Parse and inspect the AST",
      "path": "src/sql_validator/ast.py",
      "snapshot": "import re\n\nimport sqlglot\nfrom sqlglot import exp, ErrorLevel, TokenType\nfrom sqlglot.errors import SqlglotError\nfrom sqlglot.dialects.sqlite import SQLite\n\nfrom .policy import Denied, MAX_SQL_BYTES, MAX_NODES, MAX_DEPTH, MAX_OFFSET\n\n\nclass StrictParser(SQLite.Parser):\n    def _warn_unsupported(self) -> None:\n        raise Denied(\"UNSUPPORTED\", \"Use one supported SQLite SELECT statement.\")\n\n\ndef parse_one(sql: str) -> exp.Select:\n    if not isinstance(sql, str) or not sql.strip():\n        raise Denied(\"INPUT\", \"Provide one nonempty SQLite SELECT statement.\")\n    if len(sql.encode(\"utf-8\")) > MAX_SQL_BYTES or \"\\x00\" in sql:\n        raise Denied(\"INPUT\", \"Use a smaller SQL statement without NUL characters.\")\n    try:\n        tokens = sqlglot.tokenize(sql, read=\"sqlite\")\n        if any(token.comments for token in tokens):\n            raise Denied(\"COMMENT\", \"Remove SQL comments before validation.\")\n        separators = [i for i, token in enumerate(tokens) if token.token_type == TokenType.SEMICOLON]\n        if separators and separators != [len(tokens) - 1]:\n            raise Denied(\"STATEMENT\", \"Submit exactly one SELECT statement.\")\n        statements = StrictParser(dialect=SQLite(), error_level=ErrorLevel.RAISE).parse(tokens, sql)\n    except (SqlglotError, RecursionError, ValueError) as exc:\n        if isinstance(exc, Denied):\n            raise\n        raise Denied(\"SYNTAX\", \"Provide valid, supported SQLite SELECT syntax.\") from None\n    if len(statements) != 1 or type(statements[0]) is not exp.Select:\n        raise Denied(\"STATEMENT\", \"Only one SELECT or WITH SELECT is permitted.\")\n    return statements[0]\n\n\nNODE_ARGS = {\n    \"Select\": \"expressions from_ joins where group having order distinct limit offset with_\",\n    \"Table\": \"this alias\", \"Column\": \"this table\", \"TableAlias\": \"this\",\n    \"From\": \"this\", \"Join\": \"this on kind side\", \"Alias\": \"this alias\",\n    \"With\": \"expressions\", \"CTE\": \"this alias\", \"Subquery\": \"this alias\",\n    \"Identifier\": \"this quoted\", \"Literal\": \"this is_string\", \"Star\": \"\",\n    \"Where\": \"this\", \"Group\": \"expressions\", \"Having\": \"this\",\n    \"Order\": \"expressions\", \"Ordered\": \"this desc nulls_first\",\n    \"Limit\": \"expression\", \"Offset\": \"expression\", \"Distinct\": \"expressions\",\n    \"And\": \"this expression\", \"Or\": \"this expression\", \"Not\": \"this\",\n    \"EQ\": \"this expression\", \"NEQ\": \"this expression\", \"GT\": \"this expression\",\n    \"GTE\": \"this expression\", \"LT\": \"this expression\", \"LTE\": \"this expression\",\n    \"Add\": \"this expression\", \"Sub\": \"this expression\", \"Mul\": \"this expression\",\n    \"Div\": \"this expression typed safe\", \"Mod\": \"this expression\", \"Neg\": \"this\",\n    \"Paren\": \"this\", \"Null\": \"\", \"Boolean\": \"this\",\n    \"Is\": \"this expression\", \"Like\": \"this expression\",\n    \"Between\": \"this low high\", \"In\": \"this expressions query\", \"Exists\": \"this\",\n    \"Case\": \"this ifs default\", \"If\": \"this true false\",\n    \"Count\": \"this expressions big_int\", \"Sum\": \"this\", \"Avg\": \"this\",\n    \"Min\": \"this expressions\", \"Max\": \"this expressions\", \"Round\": \"this decimals\",\n    \"Cast\": \"this to\", \"DataType\": \"this\", \"Nullif\": \"this expression\",\n    \"Coalesce\": \"this expressions\", \"Abs\": \"this\",\n    \"Lower\": \"this\", \"Upper\": \"this\", \"Length\": \"this\",\n    \"Substring\": \"this start length\",\n    \"Date\": \"this zone expressions\", \"Datetime\": \"this expression expressions\",\n}\nNODE_ARGS = {name: frozenset(fields.split()) for name, fields in NODE_ARGS.items()}\n\n\ndef populated(value) -> bool:\n    return value is not None and value is not False and value != []\n\n\ndef identifier(node: exp.Identifier) -> None:\n    if not re.fullmatch(r\"[A-Za-z_][A-Za-z0-9_]{0,63}\", node.name):\n        raise Denied(\"IDENTIFIER\", \"Use simple ASCII table, column and alias names.\")\n    node.set(\"this\", node.name.lower())\n    node.set(\"quoted\", True)\n\n\ndef integer_bound(node: exp.Expression) -> int:\n    value = node.args.get(\"expression\")\n    if type(value) is not exp.Literal or value.is_string:\n        raise Denied(\"LIMIT\", \"Use a nonnegative integer literal for LIMIT or OFFSET.\")\n    if not re.fullmatch(r\"[0-9]{1,19}\", value.this):\n        raise Denied(\"LIMIT\", \"Use a nonnegative SQLite integer within range.\")\n    number = int(value.this)\n    if number > 2**63 - 1:\n        raise Denied(\"LIMIT\", \"Use a nonnegative SQLite integer within range.\")\n    if type(node) is exp.Offset and number > MAX_OFFSET:\n        raise Denied(\"LIMIT\", \"Use an offset of at most 10000.\")\n    return number\n\n\ndef guard_node(node: exp.Expression) -> None:\n    fields = NODE_ARGS.get(type(node).__name__)\n    if fields is None:\n        raise Denied(\"UNSUPPORTED\", \"Use only approved SELECT clauses, operators and functions.\")\n    if any(populated(value) and key not in fields for key, value in node.args.items()):\n        raise Denied(\"UNSUPPORTED\", \"Remove unsupported SQL modifiers or qualified database names.\")\n    if node.comments:\n        raise Denied(\"COMMENT\", \"Remove SQL comments before validation.\")\n    if type(node) is exp.Identifier:\n        identifier(node)\n    if type(node) in (exp.Table, exp.Column) and type(node.this) is not exp.Identifier:\n        raise Denied(\"ACCESS\", \"Use named tables and explicit columns.\")\n    if type(node) is exp.Star and not (type(node.parent) is exp.Count and node.parent.this is node):\n        raise Denied(\"WILDCARD\", \"Name approved columns explicitly; only COUNT(*) may use a star.\")\n    if type(node) is exp.From and type(node.this) not in (exp.Table, exp.Subquery):\n        raise Denied(\"ACCESS\", \"Use named tables or SELECT subqueries.\")\n    if type(node) is exp.Join:\n        if type(node.this) not in (exp.Table, exp.Subquery) or node.args.get(\"on\") is None:\n            raise Denied(\"JOIN\", \"Use an explicit JOIN ON condition and named SELECT sources.\")\n        if not any(node.args[\"on\"].find_all(exp.Column)):\n            raise Denied(\"JOIN\", \"Use JOIN ON with explicit source column references.\")\n        if node.args.get(\"kind\") not in (None, \"INNER\") or node.args.get(\"side\") not in (None, \"LEFT\"):\n            raise Denied(\"JOIN\", \"Use INNER JOIN or LEFT JOIN with ON.\")\n    if type(node) in (exp.CTE, exp.Subquery) and type(node.this) is not exp.Select:\n        raise Denied(\"STATEMENT\", \"Use SELECT bodies in CTEs and subqueries.\")\n    if type(node) is exp.DataType and node.this not in {exp.DataType.Type.INT, exp.DataType.Type.FLOAT, exp.DataType.Type.DOUBLE, exp.DataType.Type.TEXT}:\n        raise Denied(\"UNSUPPORTED\", \"Use INTEGER, REAL or TEXT casts.\")\n    if type(node) in (exp.Limit, exp.Offset):\n        integer_bound(node)\n\n\ndef guard_tree(tree: exp.Select) -> None:\n    pending = [(tree, 1)]\n    count = 0\n    while pending:\n        node, depth = pending.pop()\n        count += 1\n        if count > MAX_NODES or depth > MAX_DEPTH:\n            raise Denied(\"COMPLEXITY\", \"Simplify the SQL statement before validation.\")\n        guard_node(node)\n        pending.extend((child, depth + 1) for child in node.iter_expressions())\n",
      "highlight": [
        [
          131,
          132
        ]
      ],
      "goal": "Inspect each node and queue its children",
      "mentor": [
        "Finish the traversal by applying the per-node policy to each expression. Queue every child for later checking, so a nested unsupported function cannot bypass the structural guard."
      ],
      "check": "When is the AST shape considered accepted?",
      "links": [
        38
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:43"
    },
    {
      "id": 44,
      "title": "Create query scope authorization",
      "phase": "Resolve scoped data access",
      "path": "src/sql_validator/scope.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create query scope authorization",
      "mentor": [
        "A query scope is the set of sources visible to one SELECT. SQLGlot separates these scopes so we can resolve aliases, CTE references and physical columns."
      ],
      "check": "Why is an alias not itself a physical table?",
      "links": [],
      "command": "touch src/sql_validator/scope.py",
      "output": "Expected: empty src/sql_validator/scope.py created.",
      "focus": null,
      "eventId": "file:src/sql_validator/scope.py"
    },
    {
      "id": 45,
      "title": "Import SQLGlot's scope traversal",
      "phase": "Resolve scoped data access",
      "path": "src/sql_validator/scope.py",
      "snapshot": "from sqlglot import exp\nfrom sqlglot.optimizer.scope import Scope, traverse_scope\n\nfrom .policy import ALLOWED, Denied\n",
      "highlight": [
        [
          1,
          4
        ]
      ],
      "goal": "Import SQLGlot's scope traversal",
      "mentor": [
        "Use the parser's scope analysis to visit nested SELECT queries independently. Reuse the canonical table names and the sanitized policy error for all physical data checks."
      ],
      "check": "What does traverse_scope return?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:45"
    },
    {
      "id": 46,
      "title": "Reject recursive, duplicate and shadowing CTE names",
      "phase": "Resolve scoped data access",
      "path": "src/sql_validator/scope.py",
      "snapshot": "from sqlglot import exp\nfrom sqlglot.optimizer.scope import Scope, traverse_scope\n\nfrom .policy import ALLOWED, Denied\n\n\ndef check_ctes(tree: exp.Select) -> None:\n    names: set[str] = set()\n    physical = {table.lower() for table in ALLOWED}\n    for cte in tree.find_all(exp.CTE):\n        name = cte.alias\n        if not name or name in names or name in physical:\n            raise Denied(\"CTE\", \"Use distinct CTE names that do not shadow approved tables.\")\n        names.add(name)\n",
      "highlight": [
        [
          7,
          14
        ]
      ],
      "goal": "Reject recursive, duplicate and shadowing CTE names",
      "mentor": [
        "Check CTE aliases before resolving sources. A common table expression names a query's temporary result, so require unique names that cannot shadow canonical physical tables."
      ],
      "check": "Why reject CTE names equal to authorized physical tables?",
      "links": [
        17
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:46"
    },
    {
      "id": 47,
      "title": "Read explicitly named derived result columns",
      "phase": "Resolve scoped data access",
      "path": "src/sql_validator/scope.py",
      "snapshot": "from sqlglot import exp\nfrom sqlglot.optimizer.scope import Scope, traverse_scope\n\nfrom .policy import ALLOWED, Denied\n\n\ndef check_ctes(tree: exp.Select) -> None:\n    names: set[str] = set()\n    physical = {table.lower() for table in ALLOWED}\n    for cte in tree.find_all(exp.CTE):\n        name = cte.alias\n        if not name or name in names or name in physical:\n            raise Denied(\"CTE\", \"Use distinct CTE names that do not shadow approved tables.\")\n        names.add(name)\n\n\ndef output_names(scope: Scope) -> frozenset[str]:\n    names = []\n    for item in scope.expression.expressions:\n        name = item.alias if type(item) is exp.Alias else item.name if type(item) is exp.Column else \"\"\n        if not name or name in names:\n            raise Denied(\"CTE\", \"Give each derived SELECT output a distinct explicit name.\")\n        names.append(name)\n    return frozenset(names)\n",
      "highlight": [
        [
          17,
          24
        ]
      ],
      "goal": "Read explicitly named derived result columns",
      "mentor": [
        "A derived source exposes only the columns selected by its inner query. Require each computed result to have an alias so outer references resolve to explicit names."
      ],
      "check": "Why require aliases for computed CTE columns?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:47"
    },
    {
      "id": 48,
      "title": "Resolve local source aliases to authorized columns",
      "phase": "Resolve scoped data access",
      "path": "src/sql_validator/scope.py",
      "snapshot": "from sqlglot import exp\nfrom sqlglot.optimizer.scope import Scope, traverse_scope\n\nfrom .policy import ALLOWED, Denied\n\n\ndef check_ctes(tree: exp.Select) -> None:\n    names: set[str] = set()\n    physical = {table.lower() for table in ALLOWED}\n    for cte in tree.find_all(exp.CTE):\n        name = cte.alias\n        if not name or name in names or name in physical:\n            raise Denied(\"CTE\", \"Use distinct CTE names that do not shadow approved tables.\")\n        names.add(name)\n\n\ndef output_names(scope: Scope) -> frozenset[str]:\n    names = []\n    for item in scope.expression.expressions:\n        name = item.alias if type(item) is exp.Alias else item.name if type(item) is exp.Column else \"\"\n        if not name or name in names:\n            raise Denied(\"CTE\", \"Give each derived SELECT output a distinct explicit name.\")\n        names.append(name)\n    return frozenset(names)\n\n\ndef source_columns(scope: Scope, schema: dict, outputs: dict, seen_tables: set, physical: set) -> dict:\n    sources = {}\n    for alias, (node, source) in scope.selected_sources.items():\n        if not alias or alias in sources:\n            raise Denied(\"ACCESS\", \"Use distinct explicit names for query sources.\")\n        if type(node) is exp.Table:\n            seen_tables.add(id(node))\n        if type(source) is exp.Table:\n",
      "highlight": [
        [
          27,
          34
        ]
      ],
      "goal": "Resolve local source aliases to authorized columns",
      "mentor": [
        "For each scope, obtain the SQLGlot selected sources and their aliases. A physical table contributes only its trusted column set, while a derived source contributes validated output names."
      ],
      "check": "Can a table alias expand its physical table permissions?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:48"
    },
    {
      "id": 49,
      "title": "Authorize each physical table",
      "phase": "Resolve scoped data access",
      "path": "src/sql_validator/scope.py",
      "snapshot": "from sqlglot import exp\nfrom sqlglot.optimizer.scope import Scope, traverse_scope\n\nfrom .policy import ALLOWED, Denied\n\n\ndef check_ctes(tree: exp.Select) -> None:\n    names: set[str] = set()\n    physical = {table.lower() for table in ALLOWED}\n    for cte in tree.find_all(exp.CTE):\n        name = cte.alias\n        if not name or name in names or name in physical:\n            raise Denied(\"CTE\", \"Use distinct CTE names that do not shadow approved tables.\")\n        names.add(name)\n\n\ndef output_names(scope: Scope) -> frozenset[str]:\n    names = []\n    for item in scope.expression.expressions:\n        name = item.alias if type(item) is exp.Alias else item.name if type(item) is exp.Column else \"\"\n        if not name or name in names:\n            raise Denied(\"CTE\", \"Give each derived SELECT output a distinct explicit name.\")\n        names.append(name)\n    return frozenset(names)\n\n\ndef source_columns(scope: Scope, schema: dict, outputs: dict, seen_tables: set, physical: set) -> dict:\n    sources = {}\n    for alias, (node, source) in scope.selected_sources.items():\n        if not alias or alias in sources:\n            raise Denied(\"ACCESS\", \"Use distinct explicit names for query sources.\")\n        if type(node) is exp.Table:\n            seen_tables.add(id(node))\n        if type(source) is exp.Table:\n            name = source.name\n            if name not in schema:\n                raise Denied(\"TABLE\", \"Use only tables authorized for this request.\")\n            sources[alias] = schema[name]\n            physical.add(name)\n        elif isinstance(source, Scope) and id(source) in outputs:\n            sources[alias] = outputs[id(source)]\n",
      "highlight": [
        [
          35,
          41
        ]
      ],
      "goal": "Authorize each physical table",
      "mentor": [
        "For a physical source, look up its actual name in the selected trusted schema. Reject any unavailable table before checking referenced columns or returning canonical SQL."
      ],
      "check": "What if a SELECT references sqlite_schema?",
      "links": [
        19
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:49"
    },
    {
      "id": 50,
      "title": "Reject any unresolved source type",
      "phase": "Resolve scoped data access",
      "path": "src/sql_validator/scope.py",
      "snapshot": "from sqlglot import exp\nfrom sqlglot.optimizer.scope import Scope, traverse_scope\n\nfrom .policy import ALLOWED, Denied\n\n\ndef check_ctes(tree: exp.Select) -> None:\n    names: set[str] = set()\n    physical = {table.lower() for table in ALLOWED}\n    for cte in tree.find_all(exp.CTE):\n        name = cte.alias\n        if not name or name in names or name in physical:\n            raise Denied(\"CTE\", \"Use distinct CTE names that do not shadow approved tables.\")\n        names.add(name)\n\n\ndef output_names(scope: Scope) -> frozenset[str]:\n    names = []\n    for item in scope.expression.expressions:\n        name = item.alias if type(item) is exp.Alias else item.name if type(item) is exp.Column else \"\"\n        if not name or name in names:\n            raise Denied(\"CTE\", \"Give each derived SELECT output a distinct explicit name.\")\n        names.append(name)\n    return frozenset(names)\n\n\ndef source_columns(scope: Scope, schema: dict, outputs: dict, seen_tables: set, physical: set) -> dict:\n    sources = {}\n    for alias, (node, source) in scope.selected_sources.items():\n        if not alias or alias in sources:\n            raise Denied(\"ACCESS\", \"Use distinct explicit names for query sources.\")\n        if type(node) is exp.Table:\n            seen_tables.add(id(node))\n        if type(source) is exp.Table:\n            name = source.name\n            if name not in schema:\n                raise Denied(\"TABLE\", \"Use only tables authorized for this request.\")\n            sources[alias] = schema[name]\n            physical.add(name)\n        elif isinstance(source, Scope) and id(source) in outputs:\n            sources[alias] = outputs[id(source)]\n        else:\n            raise Denied(\"ACCESS\", \"Use resolvable named SELECT sources.\")\n    return sources\n",
      "highlight": [
        [
          42,
          44
        ]
      ],
      "goal": "Reject any unresolved source type",
      "mentor": [
        "Scope traversal should resolve every allowed named source into a physical table or validated nested result. Refuse unresolved or unsupported sources rather than assume their permissions."
      ],
      "check": "What if a source cannot be resolved?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:50"
    },
    {
      "id": 51,
      "title": "Recognize direct ORDER BY output aliases",
      "phase": "Resolve scoped data access",
      "path": "src/sql_validator/scope.py",
      "snapshot": "from sqlglot import exp\nfrom sqlglot.optimizer.scope import Scope, traverse_scope\n\nfrom .policy import ALLOWED, Denied\n\n\ndef check_ctes(tree: exp.Select) -> None:\n    names: set[str] = set()\n    physical = {table.lower() for table in ALLOWED}\n    for cte in tree.find_all(exp.CTE):\n        name = cte.alias\n        if not name or name in names or name in physical:\n            raise Denied(\"CTE\", \"Use distinct CTE names that do not shadow approved tables.\")\n        names.add(name)\n\n\ndef output_names(scope: Scope) -> frozenset[str]:\n    names = []\n    for item in scope.expression.expressions:\n        name = item.alias if type(item) is exp.Alias else item.name if type(item) is exp.Column else \"\"\n        if not name or name in names:\n            raise Denied(\"CTE\", \"Give each derived SELECT output a distinct explicit name.\")\n        names.append(name)\n    return frozenset(names)\n\n\ndef source_columns(scope: Scope, schema: dict, outputs: dict, seen_tables: set, physical: set) -> dict:\n    sources = {}\n    for alias, (node, source) in scope.selected_sources.items():\n        if not alias or alias in sources:\n            raise Denied(\"ACCESS\", \"Use distinct explicit names for query sources.\")\n        if type(node) is exp.Table:\n            seen_tables.add(id(node))\n        if type(source) is exp.Table:\n            name = source.name\n            if name not in schema:\n                raise Denied(\"TABLE\", \"Use only tables authorized for this request.\")\n            sources[alias] = schema[name]\n            physical.add(name)\n        elif isinstance(source, Scope) and id(source) in outputs:\n            sources[alias] = outputs[id(source)]\n        else:\n            raise Denied(\"ACCESS\", \"Use resolvable named SELECT sources.\")\n    return sources\n\n\ndef order_alias(column: exp.Column, scope: Scope) -> bool:\n    parent = column.parent\n    if type(parent) is not exp.Ordered or parent.parent is not scope.expression.args.get(\"order\"):\n        return False\n    names = [item.alias_or_name for item in scope.expression.expressions]\n    explicit = [item.alias for item in scope.expression.expressions if type(item) is exp.Alias]\n    return not column.table and column.name in explicit and names.count(column.name) == 1\n",
      "highlight": [
        [
          47,
          53
        ]
      ],
      "goal": "Recognize direct ORDER BY output aliases",
      "mentor": [
        "SQLite allows ordering by a selected result alias. Handle that specific position separately, and otherwise resolve references as source columns to avoid ambiguous alias based access."
      ],
      "check": "Where can this validator use a bare result alias?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:51"
    },
    {
      "id": 52,
      "title": "Check explicitly qualified references",
      "phase": "Resolve scoped data access",
      "path": "src/sql_validator/scope.py",
      "snapshot": "from sqlglot import exp\nfrom sqlglot.optimizer.scope import Scope, traverse_scope\n\nfrom .policy import ALLOWED, Denied\n\n\ndef check_ctes(tree: exp.Select) -> None:\n    names: set[str] = set()\n    physical = {table.lower() for table in ALLOWED}\n    for cte in tree.find_all(exp.CTE):\n        name = cte.alias\n        if not name or name in names or name in physical:\n            raise Denied(\"CTE\", \"Use distinct CTE names that do not shadow approved tables.\")\n        names.add(name)\n\n\ndef output_names(scope: Scope) -> frozenset[str]:\n    names = []\n    for item in scope.expression.expressions:\n        name = item.alias if type(item) is exp.Alias else item.name if type(item) is exp.Column else \"\"\n        if not name or name in names:\n            raise Denied(\"CTE\", \"Give each derived SELECT output a distinct explicit name.\")\n        names.append(name)\n    return frozenset(names)\n\n\ndef source_columns(scope: Scope, schema: dict, outputs: dict, seen_tables: set, physical: set) -> dict:\n    sources = {}\n    for alias, (node, source) in scope.selected_sources.items():\n        if not alias or alias in sources:\n            raise Denied(\"ACCESS\", \"Use distinct explicit names for query sources.\")\n        if type(node) is exp.Table:\n            seen_tables.add(id(node))\n        if type(source) is exp.Table:\n            name = source.name\n            if name not in schema:\n                raise Denied(\"TABLE\", \"Use only tables authorized for this request.\")\n            sources[alias] = schema[name]\n            physical.add(name)\n        elif isinstance(source, Scope) and id(source) in outputs:\n            sources[alias] = outputs[id(source)]\n        else:\n            raise Denied(\"ACCESS\", \"Use resolvable named SELECT sources.\")\n    return sources\n\n\ndef order_alias(column: exp.Column, scope: Scope) -> bool:\n    parent = column.parent\n    if type(parent) is not exp.Ordered or parent.parent is not scope.expression.args.get(\"order\"):\n        return False\n    names = [item.alias_or_name for item in scope.expression.expressions]\n    explicit = [item.alias for item in scope.expression.expressions if type(item) is exp.Alias]\n    return not column.table and column.name in explicit and names.count(column.name) == 1\n\n\ndef authorize_column(column: exp.Column, scope: Scope, sources: dict) -> None:\n    if column.table:\n        if column.table not in sources or column.name not in sources[column.table]:\n            raise Denied(\"COLUMN\", \"Use a known source alias and an authorized column.\")\n        return\n    if order_alias(column, scope):\n        return\n",
      "highlight": [
        [
          56,
          62
        ]
      ],
      "goal": "Check explicitly qualified references",
      "mentor": [
        "A qualified column names its local source and field. Require the source to exist in the current scope and the requested field to belong to its authorized columns."
      ],
      "check": "What happens to c.Email when c aliases Customer?",
      "links": [
        51
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:52"
    },
    {
      "id": 53,
      "title": "Resolve and explicitly qualify bare column names",
      "phase": "Resolve scoped data access",
      "path": "src/sql_validator/scope.py",
      "snapshot": "from sqlglot import exp\nfrom sqlglot.optimizer.scope import Scope, traverse_scope\n\nfrom .policy import ALLOWED, Denied\n\n\ndef check_ctes(tree: exp.Select) -> None:\n    names: set[str] = set()\n    physical = {table.lower() for table in ALLOWED}\n    for cte in tree.find_all(exp.CTE):\n        name = cte.alias\n        if not name or name in names or name in physical:\n            raise Denied(\"CTE\", \"Use distinct CTE names that do not shadow approved tables.\")\n        names.add(name)\n\n\ndef output_names(scope: Scope) -> frozenset[str]:\n    names = []\n    for item in scope.expression.expressions:\n        name = item.alias if type(item) is exp.Alias else item.name if type(item) is exp.Column else \"\"\n        if not name or name in names:\n            raise Denied(\"CTE\", \"Give each derived SELECT output a distinct explicit name.\")\n        names.append(name)\n    return frozenset(names)\n\n\ndef source_columns(scope: Scope, schema: dict, outputs: dict, seen_tables: set, physical: set) -> dict:\n    sources = {}\n    for alias, (node, source) in scope.selected_sources.items():\n        if not alias or alias in sources:\n            raise Denied(\"ACCESS\", \"Use distinct explicit names for query sources.\")\n        if type(node) is exp.Table:\n            seen_tables.add(id(node))\n        if type(source) is exp.Table:\n            name = source.name\n            if name not in schema:\n                raise Denied(\"TABLE\", \"Use only tables authorized for this request.\")\n            sources[alias] = schema[name]\n            physical.add(name)\n        elif isinstance(source, Scope) and id(source) in outputs:\n            sources[alias] = outputs[id(source)]\n        else:\n            raise Denied(\"ACCESS\", \"Use resolvable named SELECT sources.\")\n    return sources\n\n\ndef order_alias(column: exp.Column, scope: Scope) -> bool:\n    parent = column.parent\n    if type(parent) is not exp.Ordered or parent.parent is not scope.expression.args.get(\"order\"):\n        return False\n    names = [item.alias_or_name for item in scope.expression.expressions]\n    explicit = [item.alias for item in scope.expression.expressions if type(item) is exp.Alias]\n    return not column.table and column.name in explicit and names.count(column.name) == 1\n\n\ndef authorize_column(column: exp.Column, scope: Scope, sources: dict) -> None:\n    if column.table:\n        if column.table not in sources or column.name not in sources[column.table]:\n            raise Denied(\"COLUMN\", \"Use a known source alias and an authorized column.\")\n        return\n    if order_alias(column, scope):\n        return\n    matches = [alias for alias, columns in sources.items() if column.name in columns]\n    if len(matches) != 1:\n        raise Denied(\"COLUMN\", \"Name an authorized column with an unambiguous source qualifier.\")\n    column.set(\"table\", exp.to_identifier(matches[0], quoted=True))\n",
      "highlight": [
        [
          63,
          66
        ]
      ],
      "goal": "Resolve and explicitly qualify bare column names",
      "mentor": [
        "For an unqualified field, find its possible authorized sources in the current scope. Require exactly one match and emit the source qualifier so SQLite cannot choose another column."
      ],
      "check": "Why rewrite a uniquely resolved bare column?",
      "links": [
        52
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:53"
    },
    {
      "id": 54,
      "title": "Inspect every SELECT scope in dependency order",
      "phase": "Resolve scoped data access",
      "path": "src/sql_validator/scope.py",
      "snapshot": "from sqlglot import exp\nfrom sqlglot.optimizer.scope import Scope, traverse_scope\n\nfrom .policy import ALLOWED, Denied\n\n\ndef check_ctes(tree: exp.Select) -> None:\n    names: set[str] = set()\n    physical = {table.lower() for table in ALLOWED}\n    for cte in tree.find_all(exp.CTE):\n        name = cte.alias\n        if not name or name in names or name in physical:\n            raise Denied(\"CTE\", \"Use distinct CTE names that do not shadow approved tables.\")\n        names.add(name)\n\n\ndef output_names(scope: Scope) -> frozenset[str]:\n    names = []\n    for item in scope.expression.expressions:\n        name = item.alias if type(item) is exp.Alias else item.name if type(item) is exp.Column else \"\"\n        if not name or name in names:\n            raise Denied(\"CTE\", \"Give each derived SELECT output a distinct explicit name.\")\n        names.append(name)\n    return frozenset(names)\n\n\ndef source_columns(scope: Scope, schema: dict, outputs: dict, seen_tables: set, physical: set) -> dict:\n    sources = {}\n    for alias, (node, source) in scope.selected_sources.items():\n        if not alias or alias in sources:\n            raise Denied(\"ACCESS\", \"Use distinct explicit names for query sources.\")\n        if type(node) is exp.Table:\n            seen_tables.add(id(node))\n        if type(source) is exp.Table:\n            name = source.name\n            if name not in schema:\n                raise Denied(\"TABLE\", \"Use only tables authorized for this request.\")\n            sources[alias] = schema[name]\n            physical.add(name)\n        elif isinstance(source, Scope) and id(source) in outputs:\n            sources[alias] = outputs[id(source)]\n        else:\n            raise Denied(\"ACCESS\", \"Use resolvable named SELECT sources.\")\n    return sources\n\n\ndef order_alias(column: exp.Column, scope: Scope) -> bool:\n    parent = column.parent\n    if type(parent) is not exp.Ordered or parent.parent is not scope.expression.args.get(\"order\"):\n        return False\n    names = [item.alias_or_name for item in scope.expression.expressions]\n    explicit = [item.alias for item in scope.expression.expressions if type(item) is exp.Alias]\n    return not column.table and column.name in explicit and names.count(column.name) == 1\n\n\ndef authorize_column(column: exp.Column, scope: Scope, sources: dict) -> None:\n    if column.table:\n        if column.table not in sources or column.name not in sources[column.table]:\n            raise Denied(\"COLUMN\", \"Use a known source alias and an authorized column.\")\n        return\n    if order_alias(column, scope):\n        return\n    matches = [alias for alias, columns in sources.items() if column.name in columns]\n    if len(matches) != 1:\n        raise Denied(\"COLUMN\", \"Name an authorized column with an unambiguous source qualifier.\")\n    column.set(\"table\", exp.to_identifier(matches[0], quoted=True))\n\n\ndef authorize_tree(tree: exp.Select, schema: dict) -> tuple[str, ...]:\n    check_ctes(tree)\n    scopes = list(traverse_scope(tree))\n    if {id(s.expression) for s in scopes} != {id(n) for n in tree.find_all(exp.Select)}:\n        raise Denied(\"ACCESS\", \"Use only independently resolvable SELECT scopes.\")\n    outputs: dict = {}\n    seen_tables: set = set()\n    seen_columns: set = set()\n",
      "highlight": [
        [
          69,
          76
        ]
      ],
      "goal": "Inspect every SELECT scope in dependency order",
      "mentor": [
        "Start with the CTE naming check and visit nested scopes before their consumers. Track the AST identities of covered physical references and columns to detect incomplete analysis."
      ],
      "check": "Why visit an inner CTE before the outer SELECT?",
      "links": [
        46
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:54"
    },
    {
      "id": 55,
      "title": "Resolve and validate columns in each scope",
      "phase": "Resolve scoped data access",
      "path": "src/sql_validator/scope.py",
      "snapshot": "from sqlglot import exp\nfrom sqlglot.optimizer.scope import Scope, traverse_scope\n\nfrom .policy import ALLOWED, Denied\n\n\ndef check_ctes(tree: exp.Select) -> None:\n    names: set[str] = set()\n    physical = {table.lower() for table in ALLOWED}\n    for cte in tree.find_all(exp.CTE):\n        name = cte.alias\n        if not name or name in names or name in physical:\n            raise Denied(\"CTE\", \"Use distinct CTE names that do not shadow approved tables.\")\n        names.add(name)\n\n\ndef output_names(scope: Scope) -> frozenset[str]:\n    names = []\n    for item in scope.expression.expressions:\n        name = item.alias if type(item) is exp.Alias else item.name if type(item) is exp.Column else \"\"\n        if not name or name in names:\n            raise Denied(\"CTE\", \"Give each derived SELECT output a distinct explicit name.\")\n        names.append(name)\n    return frozenset(names)\n\n\ndef source_columns(scope: Scope, schema: dict, outputs: dict, seen_tables: set, physical: set) -> dict:\n    sources = {}\n    for alias, (node, source) in scope.selected_sources.items():\n        if not alias or alias in sources:\n            raise Denied(\"ACCESS\", \"Use distinct explicit names for query sources.\")\n        if type(node) is exp.Table:\n            seen_tables.add(id(node))\n        if type(source) is exp.Table:\n            name = source.name\n            if name not in schema:\n                raise Denied(\"TABLE\", \"Use only tables authorized for this request.\")\n            sources[alias] = schema[name]\n            physical.add(name)\n        elif isinstance(source, Scope) and id(source) in outputs:\n            sources[alias] = outputs[id(source)]\n        else:\n            raise Denied(\"ACCESS\", \"Use resolvable named SELECT sources.\")\n    return sources\n\n\ndef order_alias(column: exp.Column, scope: Scope) -> bool:\n    parent = column.parent\n    if type(parent) is not exp.Ordered or parent.parent is not scope.expression.args.get(\"order\"):\n        return False\n    names = [item.alias_or_name for item in scope.expression.expressions]\n    explicit = [item.alias for item in scope.expression.expressions if type(item) is exp.Alias]\n    return not column.table and column.name in explicit and names.count(column.name) == 1\n\n\ndef authorize_column(column: exp.Column, scope: Scope, sources: dict) -> None:\n    if column.table:\n        if column.table not in sources or column.name not in sources[column.table]:\n            raise Denied(\"COLUMN\", \"Use a known source alias and an authorized column.\")\n        return\n    if order_alias(column, scope):\n        return\n    matches = [alias for alias, columns in sources.items() if column.name in columns]\n    if len(matches) != 1:\n        raise Denied(\"COLUMN\", \"Name an authorized column with an unambiguous source qualifier.\")\n    column.set(\"table\", exp.to_identifier(matches[0], quoted=True))\n\n\ndef authorize_tree(tree: exp.Select, schema: dict) -> tuple[str, ...]:\n    check_ctes(tree)\n    scopes = list(traverse_scope(tree))\n    if {id(s.expression) for s in scopes} != {id(n) for n in tree.find_all(exp.Select)}:\n        raise Denied(\"ACCESS\", \"Use only independently resolvable SELECT scopes.\")\n    outputs: dict = {}\n    seen_tables: set = set()\n    seen_columns: set = set()\n    physical: set[str] = set()\n    for scope in scopes:\n        sources = source_columns(scope, schema, outputs, seen_tables, physical)\n        for column in scope.find_all(exp.Column):\n            authorize_column(column, scope, sources)\n            seen_columns.add(id(column))\n        if scope.is_cte or scope.is_derived_table:\n            outputs[id(scope)] = output_names(scope)\n",
      "highlight": [
        [
          77,
          84
        ]
      ],
      "goal": "Resolve and validate columns in each scope",
      "mentor": [
        "Now resolve physical tables and derived sources, then check every column inside that SELECT scope. Correlated references to an outer query are conservatively unsupported."
      ],
      "check": "Can an inner query read an outer alias here?",
      "links": [
        49,
        52,
        47
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:55"
    },
    {
      "id": 56,
      "title": "Prove all table and column nodes were visited",
      "phase": "Resolve scoped data access",
      "path": "src/sql_validator/scope.py",
      "snapshot": "from sqlglot import exp\nfrom sqlglot.optimizer.scope import Scope, traverse_scope\n\nfrom .policy import ALLOWED, Denied\n\n\ndef check_ctes(tree: exp.Select) -> None:\n    names: set[str] = set()\n    physical = {table.lower() for table in ALLOWED}\n    for cte in tree.find_all(exp.CTE):\n        name = cte.alias\n        if not name or name in names or name in physical:\n            raise Denied(\"CTE\", \"Use distinct CTE names that do not shadow approved tables.\")\n        names.add(name)\n\n\ndef output_names(scope: Scope) -> frozenset[str]:\n    names = []\n    for item in scope.expression.expressions:\n        name = item.alias if type(item) is exp.Alias else item.name if type(item) is exp.Column else \"\"\n        if not name or name in names:\n            raise Denied(\"CTE\", \"Give each derived SELECT output a distinct explicit name.\")\n        names.append(name)\n    return frozenset(names)\n\n\ndef source_columns(scope: Scope, schema: dict, outputs: dict, seen_tables: set, physical: set) -> dict:\n    sources = {}\n    for alias, (node, source) in scope.selected_sources.items():\n        if not alias or alias in sources:\n            raise Denied(\"ACCESS\", \"Use distinct explicit names for query sources.\")\n        if type(node) is exp.Table:\n            seen_tables.add(id(node))\n        if type(source) is exp.Table:\n            name = source.name\n            if name not in schema:\n                raise Denied(\"TABLE\", \"Use only tables authorized for this request.\")\n            sources[alias] = schema[name]\n            physical.add(name)\n        elif isinstance(source, Scope) and id(source) in outputs:\n            sources[alias] = outputs[id(source)]\n        else:\n            raise Denied(\"ACCESS\", \"Use resolvable named SELECT sources.\")\n    return sources\n\n\ndef order_alias(column: exp.Column, scope: Scope) -> bool:\n    parent = column.parent\n    if type(parent) is not exp.Ordered or parent.parent is not scope.expression.args.get(\"order\"):\n        return False\n    names = [item.alias_or_name for item in scope.expression.expressions]\n    explicit = [item.alias for item in scope.expression.expressions if type(item) is exp.Alias]\n    return not column.table and column.name in explicit and names.count(column.name) == 1\n\n\ndef authorize_column(column: exp.Column, scope: Scope, sources: dict) -> None:\n    if column.table:\n        if column.table not in sources or column.name not in sources[column.table]:\n            raise Denied(\"COLUMN\", \"Use a known source alias and an authorized column.\")\n        return\n    if order_alias(column, scope):\n        return\n    matches = [alias for alias, columns in sources.items() if column.name in columns]\n    if len(matches) != 1:\n        raise Denied(\"COLUMN\", \"Name an authorized column with an unambiguous source qualifier.\")\n    column.set(\"table\", exp.to_identifier(matches[0], quoted=True))\n\n\ndef authorize_tree(tree: exp.Select, schema: dict) -> tuple[str, ...]:\n    check_ctes(tree)\n    scopes = list(traverse_scope(tree))\n    if {id(s.expression) for s in scopes} != {id(n) for n in tree.find_all(exp.Select)}:\n        raise Denied(\"ACCESS\", \"Use only independently resolvable SELECT scopes.\")\n    outputs: dict = {}\n    seen_tables: set = set()\n    seen_columns: set = set()\n    physical: set[str] = set()\n    for scope in scopes:\n        sources = source_columns(scope, schema, outputs, seen_tables, physical)\n        for column in scope.find_all(exp.Column):\n            authorize_column(column, scope, sources)\n            seen_columns.add(id(column))\n        if scope.is_cte or scope.is_derived_table:\n            outputs[id(scope)] = output_names(scope)\n    if seen_tables != {id(n) for n in tree.find_all(exp.Table)}:\n        raise Denied(\"ACCESS\", \"Every table reference must resolve to an approved source.\")\n    if seen_columns != {id(n) for n in tree.find_all(exp.Column)}:\n        raise Denied(\"ACCESS\", \"Every column reference must resolve in its SELECT scope.\")\n    return tuple(sorted(physical))\n",
      "highlight": [
        [
          85,
          89
        ]
      ],
      "goal": "Prove all table and column nodes were visited",
      "mentor": [
        "Compare the scope traversal coverage against the complete AST. If any table or column reference escaped the scope pass, reject the statement rather than returning incomplete authorization."
      ],
      "check": "What is the full-tree coverage check protecting against?",
      "links": [
        55
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:56"
    },
    {
      "id": 57,
      "title": "Create the public validator orchestration",
      "phase": "Enforce limit and integrate CLI",
      "path": "src/sql_validator/validator.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the public validator orchestration",
      "mentor": [
        "Connect parsing, structural policy and data authorization into one public operation. Only return canonical bounded SQL after independently repeating these checks on the rewritten text."
      ],
      "check": "Why reparse rewritten SQL?",
      "links": [],
      "command": "touch src/sql_validator/validator.py",
      "output": "Expected: empty src/sql_validator/validator.py created.",
      "focus": null,
      "eventId": "file:src/sql_validator/validator.py"
    },
    {
      "id": 58,
      "title": "Import the previous draft and session contracts",
      "phase": "Enforce limit and integrate CLI",
      "path": "src/sql_validator/validator.py",
      "snapshot": "from sqlglot import exp, ErrorLevel\nfrom sqlglot.errors import SqlglotError\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import SQLDraft\nfrom sql_clarify.state import Session\n\nfrom .ast import parse_one, guard_tree, integer_bound\nfrom .scope import authorize_tree\nfrom .policy import ALLOWED, Denied, MAX_LIMIT, allowed_schema\n",
      "highlight": [
        [
          1,
          9
        ]
      ],
      "goal": "Import the previous draft and session contracts",
      "mentor": [
        "Use the real Generation and Session types so a pending clarification cannot be treated as SQL. The validator additionally imports its deterministic parser, policy and result records."
      ],
      "check": "Which object supplies a completed generated draft?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:58"
    },
    {
      "id": 59,
      "title": "Define reusable denied results and inspection",
      "phase": "Enforce limit and integrate CLI",
      "path": "src/sql_validator/validator.py",
      "snapshot": "from sqlglot import exp, ErrorLevel\nfrom sqlglot.errors import SqlglotError\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import SQLDraft\nfrom sql_clarify.state import Session\n\nfrom .ast import parse_one, guard_tree, integer_bound\nfrom .scope import authorize_tree\nfrom .policy import ALLOWED, Denied, MAX_LIMIT, allowed_schema\n\nfrom .contract import Validation\n\n\ndef rejected(code: str, message: str) -> Validation:\n    return Validation(False, code, message, None)\n\n\ndef inspect(sql: str, schema: dict) -> tuple[exp.Select, tuple[str, ...]]:\n    tree = parse_one(sql)\n",
      "highlight": [
        [
          11,
          19
        ]
      ],
      "goal": "Define reusable denied results and inspection",
      "mentor": [
        "Use a compact helper to keep rejected SQL out of every result. The inspection function always runs the entire parser, node policy and scope authorization together."
      ],
      "check": "What does inspect return internally?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:59"
    },
    {
      "id": 60,
      "title": "Apply structural and scoped access checks",
      "phase": "Enforce limit and integrate CLI",
      "path": "src/sql_validator/validator.py",
      "snapshot": "from sqlglot import exp, ErrorLevel\nfrom sqlglot.errors import SqlglotError\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import SQLDraft\nfrom sql_clarify.state import Session\n\nfrom .ast import parse_one, guard_tree, integer_bound\nfrom .scope import authorize_tree\nfrom .policy import ALLOWED, Denied, MAX_LIMIT, allowed_schema\n\nfrom .contract import Validation\n\n\ndef rejected(code: str, message: str) -> Validation:\n    return Validation(False, code, message, None)\n\n\ndef inspect(sql: str, schema: dict) -> tuple[exp.Select, tuple[str, ...]]:\n    tree = parse_one(sql)\n    guard_tree(tree)\n    for select in tree.find_all(exp.Select):\n        if not select.expressions or (select.args.get(\"joins\") and not select.args.get(\"from_\")):\n            raise Denied(\"SYNTAX\", \"Provide a SELECT projection and named join sources.\")\n        if select.args.get(\"offset\") is not None and select.args.get(\"limit\") is None:\n            raise Denied(\"LIMIT\", \"Use LIMIT with OFFSET.\")\n    tables = authorize_tree(tree, schema)\n    return tree, tables\n",
      "highlight": [
        [
          20,
          27
        ]
      ],
      "goal": "Apply structural and scoped access checks",
      "mentor": [
        "Before running scope analysis, check all syntax nodes and ensure each SELECT contains an actual projection. Explicit OFFSET without LIMIT is outside the supported input grammar."
      ],
      "check": "Why reject an empty SELECT projection?",
      "links": [
        29,
        43,
        56
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:60"
    },
    {
      "id": 61,
      "title": "Clamp the outer result limit",
      "phase": "Enforce limit and integrate CLI",
      "path": "src/sql_validator/validator.py",
      "snapshot": "from sqlglot import exp, ErrorLevel\nfrom sqlglot.errors import SqlglotError\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import SQLDraft\nfrom sql_clarify.state import Session\n\nfrom .ast import parse_one, guard_tree, integer_bound\nfrom .scope import authorize_tree\nfrom .policy import ALLOWED, Denied, MAX_LIMIT, allowed_schema\n\nfrom .contract import Validation\n\n\ndef rejected(code: str, message: str) -> Validation:\n    return Validation(False, code, message, None)\n\n\ndef inspect(sql: str, schema: dict) -> tuple[exp.Select, tuple[str, ...]]:\n    tree = parse_one(sql)\n    guard_tree(tree)\n    for select in tree.find_all(exp.Select):\n        if not select.expressions or (select.args.get(\"joins\") and not select.args.get(\"from_\")):\n            raise Denied(\"SYNTAX\", \"Provide a SELECT projection and named join sources.\")\n        if select.args.get(\"offset\") is not None and select.args.get(\"limit\") is None:\n            raise Denied(\"LIMIT\", \"Use LIMIT with OFFSET.\")\n    tables = authorize_tree(tree, schema)\n    return tree, tables\n\n\ndef cap_outer(tree: exp.Select) -> int:\n    existing = tree.args.get(\"limit\")\n    limit = MAX_LIMIT if existing is None else min(MAX_LIMIT, integer_bound(existing))\n    tree.set(\"limit\", exp.Limit(expression=exp.Literal.number(limit)))\n    return limit\n",
      "highlight": [
        [
          30,
          34
        ]
      ],
      "goal": "Clamp the outer result limit",
      "mentor": [
        "Read the root LIMIT after successful inspection. If it is absent, add the maximum; if it is excessive, replace it with the cap while preserving smaller bounds."
      ],
      "check": "What happens to an existing LIMIT 25?",
      "links": [
        35
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:61"
    },
    {
      "id": 62,
      "title": "Validate the original and emit bounded SQL",
      "phase": "Enforce limit and integrate CLI",
      "path": "src/sql_validator/validator.py",
      "snapshot": "from sqlglot import exp, ErrorLevel\nfrom sqlglot.errors import SqlglotError\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import SQLDraft\nfrom sql_clarify.state import Session\n\nfrom .ast import parse_one, guard_tree, integer_bound\nfrom .scope import authorize_tree\nfrom .policy import ALLOWED, Denied, MAX_LIMIT, allowed_schema\n\nfrom .contract import Validation\n\n\ndef rejected(code: str, message: str) -> Validation:\n    return Validation(False, code, message, None)\n\n\ndef inspect(sql: str, schema: dict) -> tuple[exp.Select, tuple[str, ...]]:\n    tree = parse_one(sql)\n    guard_tree(tree)\n    for select in tree.find_all(exp.Select):\n        if not select.expressions or (select.args.get(\"joins\") and not select.args.get(\"from_\")):\n            raise Denied(\"SYNTAX\", \"Provide a SELECT projection and named join sources.\")\n        if select.args.get(\"offset\") is not None and select.args.get(\"limit\") is None:\n            raise Denied(\"LIMIT\", \"Use LIMIT with OFFSET.\")\n    tables = authorize_tree(tree, schema)\n    return tree, tables\n\n\ndef cap_outer(tree: exp.Select) -> int:\n    existing = tree.args.get(\"limit\")\n    limit = MAX_LIMIT if existing is None else min(MAX_LIMIT, integer_bound(existing))\n    tree.set(\"limit\", exp.Limit(expression=exp.Literal.number(limit)))\n    return limit\n\n\ndef validate_sql(sql: str, selected_tables: tuple[str, ...] | None = None) -> Validation:\n    try:\n        schema = allowed_schema(selected_tables)\n        tree, tables = inspect(sql, schema)\n        limit = cap_outer(tree)\n        rendered = tree.sql(dialect=\"sqlite\", unsupported_level=ErrorLevel.RAISE)\n",
      "highlight": [
        [
          37,
          42
        ]
      ],
      "goal": "Validate the original and emit bounded SQL",
      "mentor": [
        "Construct the explicitly narrowed schema policy before inspecting the submitted statement. Once it passes, apply the outer cap and render SQLite SQL from the authorized tree."
      ],
      "check": "Does validation execute the query against SQLite?",
      "links": [
        19,
        60,
        61
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:62"
    },
    {
      "id": 63,
      "title": "Reparse and reauthorize the exact emitted SQL",
      "phase": "Enforce limit and integrate CLI",
      "path": "src/sql_validator/validator.py",
      "snapshot": "from sqlglot import exp, ErrorLevel\nfrom sqlglot.errors import SqlglotError\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import SQLDraft\nfrom sql_clarify.state import Session\n\nfrom .ast import parse_one, guard_tree, integer_bound\nfrom .scope import authorize_tree\nfrom .policy import ALLOWED, Denied, MAX_LIMIT, allowed_schema\n\nfrom .contract import Validation\n\n\ndef rejected(code: str, message: str) -> Validation:\n    return Validation(False, code, message, None)\n\n\ndef inspect(sql: str, schema: dict) -> tuple[exp.Select, tuple[str, ...]]:\n    tree = parse_one(sql)\n    guard_tree(tree)\n    for select in tree.find_all(exp.Select):\n        if not select.expressions or (select.args.get(\"joins\") and not select.args.get(\"from_\")):\n            raise Denied(\"SYNTAX\", \"Provide a SELECT projection and named join sources.\")\n        if select.args.get(\"offset\") is not None and select.args.get(\"limit\") is None:\n            raise Denied(\"LIMIT\", \"Use LIMIT with OFFSET.\")\n    tables = authorize_tree(tree, schema)\n    return tree, tables\n\n\ndef cap_outer(tree: exp.Select) -> int:\n    existing = tree.args.get(\"limit\")\n    limit = MAX_LIMIT if existing is None else min(MAX_LIMIT, integer_bound(existing))\n    tree.set(\"limit\", exp.Limit(expression=exp.Literal.number(limit)))\n    return limit\n\n\ndef validate_sql(sql: str, selected_tables: tuple[str, ...] | None = None) -> Validation:\n    try:\n        schema = allowed_schema(selected_tables)\n        tree, tables = inspect(sql, schema)\n        limit = cap_outer(tree)\n        rendered = tree.sql(dialect=\"sqlite\", unsupported_level=ErrorLevel.RAISE)\n        final_tree, final_tables = inspect(rendered, schema)\n        final_limit = final_tree.args.get(\"limit\")\n        if final_limit is None or not 0 <= limit <= MAX_LIMIT or integer_bound(final_limit) != limit or final_tables != tables:\n            raise Denied(\"REWRITE\", \"The bounded SQL could not be revalidated.\")\n        if final_tree.sql(dialect=\"sqlite\", unsupported_level=ErrorLevel.RAISE) != rendered:\n            raise Denied(\"REWRITE\", \"The bounded SQL did not round-trip safely.\")\n",
      "highlight": [
        [
          43,
          48
        ]
      ],
      "goal": "Reparse and reauthorize the exact emitted SQL",
      "mentor": [
        "The rewritten SQL is a new string, so run full inspection again. Confirm its tables, limit and canonical rendering remain stable before allowing any later executor to consume it."
      ],
      "check": "Why compare physical tables before and after rewriting?",
      "links": [
        60
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:63"
    },
    {
      "id": 64,
      "title": "Return approval only after all checks",
      "phase": "Enforce limit and integrate CLI",
      "path": "src/sql_validator/validator.py",
      "snapshot": "from sqlglot import exp, ErrorLevel\nfrom sqlglot.errors import SqlglotError\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import SQLDraft\nfrom sql_clarify.state import Session\n\nfrom .ast import parse_one, guard_tree, integer_bound\nfrom .scope import authorize_tree\nfrom .policy import ALLOWED, Denied, MAX_LIMIT, allowed_schema\n\nfrom .contract import Validation\n\n\ndef rejected(code: str, message: str) -> Validation:\n    return Validation(False, code, message, None)\n\n\ndef inspect(sql: str, schema: dict) -> tuple[exp.Select, tuple[str, ...]]:\n    tree = parse_one(sql)\n    guard_tree(tree)\n    for select in tree.find_all(exp.Select):\n        if not select.expressions or (select.args.get(\"joins\") and not select.args.get(\"from_\")):\n            raise Denied(\"SYNTAX\", \"Provide a SELECT projection and named join sources.\")\n        if select.args.get(\"offset\") is not None and select.args.get(\"limit\") is None:\n            raise Denied(\"LIMIT\", \"Use LIMIT with OFFSET.\")\n    tables = authorize_tree(tree, schema)\n    return tree, tables\n\n\ndef cap_outer(tree: exp.Select) -> int:\n    existing = tree.args.get(\"limit\")\n    limit = MAX_LIMIT if existing is None else min(MAX_LIMIT, integer_bound(existing))\n    tree.set(\"limit\", exp.Limit(expression=exp.Literal.number(limit)))\n    return limit\n\n\ndef validate_sql(sql: str, selected_tables: tuple[str, ...] | None = None) -> Validation:\n    try:\n        schema = allowed_schema(selected_tables)\n        tree, tables = inspect(sql, schema)\n        limit = cap_outer(tree)\n        rendered = tree.sql(dialect=\"sqlite\", unsupported_level=ErrorLevel.RAISE)\n        final_tree, final_tables = inspect(rendered, schema)\n        final_limit = final_tree.args.get(\"limit\")\n        if final_limit is None or not 0 <= limit <= MAX_LIMIT or integer_bound(final_limit) != limit or final_tables != tables:\n            raise Denied(\"REWRITE\", \"The bounded SQL could not be revalidated.\")\n        if final_tree.sql(dialect=\"sqlite\", unsupported_level=ErrorLevel.RAISE) != rendered:\n            raise Denied(\"REWRITE\", \"The bounded SQL did not round-trip safely.\")\n        canonical = {name.lower(): name for name in ALLOWED}\n        return Validation(True, \"OK\", \"Authorized bounded SELECT; not executed.\", rendered,\n                          tuple(sorted(canonical[t] for t in tables)), limit)\n    except Denied as exc:\n        return rejected(exc.code, str(exc))\n    except (SqlglotError, ValueError, RecursionError, TypeError, AttributeError, KeyError, IndexError):\n        return rejected(\"SYNTAX\", \"Simplify the SQL to supported, resolvable SQLite SELECT syntax.\")\n",
      "highlight": [
        [
          49,
          55
        ]
      ],
      "goal": "Return approval only after all checks",
      "mentor": [
        "Return canonical table names and the rewrite only when both passes agree. A controlled policy denial returns its safe message; unexpected parser and resolver errors fail closed."
      ],
      "check": "Can a parser failure expose the raw submitted SQL?",
      "links": [
        22
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:64"
    },
    {
      "id": 65,
      "title": "Require completed generation and trusted selection",
      "phase": "Enforce limit and integrate CLI",
      "path": "src/sql_validator/validator.py",
      "snapshot": "from sqlglot import exp, ErrorLevel\nfrom sqlglot.errors import SqlglotError\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import SQLDraft\nfrom sql_clarify.state import Session\n\nfrom .ast import parse_one, guard_tree, integer_bound\nfrom .scope import authorize_tree\nfrom .policy import ALLOWED, Denied, MAX_LIMIT, allowed_schema\n\nfrom .contract import Validation\n\n\ndef rejected(code: str, message: str) -> Validation:\n    return Validation(False, code, message, None)\n\n\ndef inspect(sql: str, schema: dict) -> tuple[exp.Select, tuple[str, ...]]:\n    tree = parse_one(sql)\n    guard_tree(tree)\n    for select in tree.find_all(exp.Select):\n        if not select.expressions or (select.args.get(\"joins\") and not select.args.get(\"from_\")):\n            raise Denied(\"SYNTAX\", \"Provide a SELECT projection and named join sources.\")\n        if select.args.get(\"offset\") is not None and select.args.get(\"limit\") is None:\n            raise Denied(\"LIMIT\", \"Use LIMIT with OFFSET.\")\n    tables = authorize_tree(tree, schema)\n    return tree, tables\n\n\ndef cap_outer(tree: exp.Select) -> int:\n    existing = tree.args.get(\"limit\")\n    limit = MAX_LIMIT if existing is None else min(MAX_LIMIT, integer_bound(existing))\n    tree.set(\"limit\", exp.Limit(expression=exp.Literal.number(limit)))\n    return limit\n\n\ndef validate_sql(sql: str, selected_tables: tuple[str, ...] | None = None) -> Validation:\n    try:\n        schema = allowed_schema(selected_tables)\n        tree, tables = inspect(sql, schema)\n        limit = cap_outer(tree)\n        rendered = tree.sql(dialect=\"sqlite\", unsupported_level=ErrorLevel.RAISE)\n        final_tree, final_tables = inspect(rendered, schema)\n        final_limit = final_tree.args.get(\"limit\")\n        if final_limit is None or not 0 <= limit <= MAX_LIMIT or integer_bound(final_limit) != limit or final_tables != tables:\n            raise Denied(\"REWRITE\", \"The bounded SQL could not be revalidated.\")\n        if final_tree.sql(dialect=\"sqlite\", unsupported_level=ErrorLevel.RAISE) != rendered:\n            raise Denied(\"REWRITE\", \"The bounded SQL did not round-trip safely.\")\n        canonical = {name.lower(): name for name in ALLOWED}\n        return Validation(True, \"OK\", \"Authorized bounded SELECT; not executed.\", rendered,\n                          tuple(sorted(canonical[t] for t in tables)), limit)\n    except Denied as exc:\n        return rejected(exc.code, str(exc))\n    except (SqlglotError, ValueError, RecursionError, TypeError, AttributeError, KeyError, IndexError):\n        return rejected(\"SYNTAX\", \"Simplify the SQL to supported, resolvable SQLite SELECT syntax.\")\n\n\ndef validate_generation(generation: Generation, selected_tables: tuple[str, ...]) -> Validation:\n    if type(generation) is not Generation or generation.status != \"draft\":\n        return rejected(\"PENDING\", \"Resolve clarification before validating a completed draft.\")\n    if type(generation.draft) is not SQLDraft or generation.draft.needs_clarification or generation.draft.sql is None:\n        return rejected(\"PENDING\", \"Resolve clarification before validating a completed draft.\")\n    try:\n        expected = allowed_schema(selected_tables)\n",
      "highlight": [
        [
          58,
          64
        ]
      ],
      "goal": "Require completed generation and trusted selection",
      "mentor": [
        "Receive the actual previous generation record and the table selection supplied by trusted schema linking. A clarification or missing draft must never proceed to SQL validation."
      ],
      "check": "What does a pending generator result return here?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:65"
    },
    {
      "id": 66,
      "title": "Check provenance against an explicit trusted selection",
      "phase": "Enforce limit and integrate CLI",
      "path": "src/sql_validator/validator.py",
      "snapshot": "from sqlglot import exp, ErrorLevel\nfrom sqlglot.errors import SqlglotError\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import SQLDraft\nfrom sql_clarify.state import Session\n\nfrom .ast import parse_one, guard_tree, integer_bound\nfrom .scope import authorize_tree\nfrom .policy import ALLOWED, Denied, MAX_LIMIT, allowed_schema\n\nfrom .contract import Validation\n\n\ndef rejected(code: str, message: str) -> Validation:\n    return Validation(False, code, message, None)\n\n\ndef inspect(sql: str, schema: dict) -> tuple[exp.Select, tuple[str, ...]]:\n    tree = parse_one(sql)\n    guard_tree(tree)\n    for select in tree.find_all(exp.Select):\n        if not select.expressions or (select.args.get(\"joins\") and not select.args.get(\"from_\")):\n            raise Denied(\"SYNTAX\", \"Provide a SELECT projection and named join sources.\")\n        if select.args.get(\"offset\") is not None and select.args.get(\"limit\") is None:\n            raise Denied(\"LIMIT\", \"Use LIMIT with OFFSET.\")\n    tables = authorize_tree(tree, schema)\n    return tree, tables\n\n\ndef cap_outer(tree: exp.Select) -> int:\n    existing = tree.args.get(\"limit\")\n    limit = MAX_LIMIT if existing is None else min(MAX_LIMIT, integer_bound(existing))\n    tree.set(\"limit\", exp.Limit(expression=exp.Literal.number(limit)))\n    return limit\n\n\ndef validate_sql(sql: str, selected_tables: tuple[str, ...] | None = None) -> Validation:\n    try:\n        schema = allowed_schema(selected_tables)\n        tree, tables = inspect(sql, schema)\n        limit = cap_outer(tree)\n        rendered = tree.sql(dialect=\"sqlite\", unsupported_level=ErrorLevel.RAISE)\n        final_tree, final_tables = inspect(rendered, schema)\n        final_limit = final_tree.args.get(\"limit\")\n        if final_limit is None or not 0 <= limit <= MAX_LIMIT or integer_bound(final_limit) != limit or final_tables != tables:\n            raise Denied(\"REWRITE\", \"The bounded SQL could not be revalidated.\")\n        if final_tree.sql(dialect=\"sqlite\", unsupported_level=ErrorLevel.RAISE) != rendered:\n            raise Denied(\"REWRITE\", \"The bounded SQL did not round-trip safely.\")\n        canonical = {name.lower(): name for name in ALLOWED}\n        return Validation(True, \"OK\", \"Authorized bounded SELECT; not executed.\", rendered,\n                          tuple(sorted(canonical[t] for t in tables)), limit)\n    except Denied as exc:\n        return rejected(exc.code, str(exc))\n    except (SqlglotError, ValueError, RecursionError, TypeError, AttributeError, KeyError, IndexError):\n        return rejected(\"SYNTAX\", \"Simplify the SQL to supported, resolvable SQLite SELECT syntax.\")\n\n\ndef validate_generation(generation: Generation, selected_tables: tuple[str, ...]) -> Validation:\n    if type(generation) is not Generation or generation.status != \"draft\":\n        return rejected(\"PENDING\", \"Resolve clarification before validating a completed draft.\")\n    if type(generation.draft) is not SQLDraft or generation.draft.needs_clarification or generation.draft.sql is None:\n        return rejected(\"PENDING\", \"Resolve clarification before validating a completed draft.\")\n    try:\n        expected = allowed_schema(selected_tables)\n        if selected_tables is None or not isinstance(generation.selected_tables, tuple) or allowed_schema(generation.selected_tables) != expected:\n            return rejected(\"POLICY\", \"Use the trusted schema selection for this draft.\")\n    except Denied as exc:\n        return rejected(exc.code, str(exc))\n    return validate_sql(generation.draft.sql, selected_tables)\n",
      "highlight": [
        [
          65,
          69
        ]
      ],
      "goal": "Check provenance against an explicit trusted selection",
      "mentor": [
        "Compare the recorded generated table selection with the trusted caller's selection. This prevents the generation record from expanding the authorized context even if its draft names approved global tables."
      ],
      "check": "Can the draft claim additional selected tables?",
      "links": [
        62
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:66"
    },
    {
      "id": 67,
      "title": "Validate only completed clarification sessions",
      "phase": "Enforce limit and integrate CLI",
      "path": "src/sql_validator/validator.py",
      "snapshot": "from sqlglot import exp, ErrorLevel\nfrom sqlglot.errors import SqlglotError\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import SQLDraft\nfrom sql_clarify.state import Session\n\nfrom .ast import parse_one, guard_tree, integer_bound\nfrom .scope import authorize_tree\nfrom .policy import ALLOWED, Denied, MAX_LIMIT, allowed_schema\n\nfrom .contract import Validation\n\n\ndef rejected(code: str, message: str) -> Validation:\n    return Validation(False, code, message, None)\n\n\ndef inspect(sql: str, schema: dict) -> tuple[exp.Select, tuple[str, ...]]:\n    tree = parse_one(sql)\n    guard_tree(tree)\n    for select in tree.find_all(exp.Select):\n        if not select.expressions or (select.args.get(\"joins\") and not select.args.get(\"from_\")):\n            raise Denied(\"SYNTAX\", \"Provide a SELECT projection and named join sources.\")\n        if select.args.get(\"offset\") is not None and select.args.get(\"limit\") is None:\n            raise Denied(\"LIMIT\", \"Use LIMIT with OFFSET.\")\n    tables = authorize_tree(tree, schema)\n    return tree, tables\n\n\ndef cap_outer(tree: exp.Select) -> int:\n    existing = tree.args.get(\"limit\")\n    limit = MAX_LIMIT if existing is None else min(MAX_LIMIT, integer_bound(existing))\n    tree.set(\"limit\", exp.Limit(expression=exp.Literal.number(limit)))\n    return limit\n\n\ndef validate_sql(sql: str, selected_tables: tuple[str, ...] | None = None) -> Validation:\n    try:\n        schema = allowed_schema(selected_tables)\n        tree, tables = inspect(sql, schema)\n        limit = cap_outer(tree)\n        rendered = tree.sql(dialect=\"sqlite\", unsupported_level=ErrorLevel.RAISE)\n        final_tree, final_tables = inspect(rendered, schema)\n        final_limit = final_tree.args.get(\"limit\")\n        if final_limit is None or not 0 <= limit <= MAX_LIMIT or integer_bound(final_limit) != limit or final_tables != tables:\n            raise Denied(\"REWRITE\", \"The bounded SQL could not be revalidated.\")\n        if final_tree.sql(dialect=\"sqlite\", unsupported_level=ErrorLevel.RAISE) != rendered:\n            raise Denied(\"REWRITE\", \"The bounded SQL did not round-trip safely.\")\n        canonical = {name.lower(): name for name in ALLOWED}\n        return Validation(True, \"OK\", \"Authorized bounded SELECT; not executed.\", rendered,\n                          tuple(sorted(canonical[t] for t in tables)), limit)\n    except Denied as exc:\n        return rejected(exc.code, str(exc))\n    except (SqlglotError, ValueError, RecursionError, TypeError, AttributeError, KeyError, IndexError):\n        return rejected(\"SYNTAX\", \"Simplify the SQL to supported, resolvable SQLite SELECT syntax.\")\n\n\ndef validate_generation(generation: Generation, selected_tables: tuple[str, ...]) -> Validation:\n    if type(generation) is not Generation or generation.status != \"draft\":\n        return rejected(\"PENDING\", \"Resolve clarification before validating a completed draft.\")\n    if type(generation.draft) is not SQLDraft or generation.draft.needs_clarification or generation.draft.sql is None:\n        return rejected(\"PENDING\", \"Resolve clarification before validating a completed draft.\")\n    try:\n        expected = allowed_schema(selected_tables)\n        if selected_tables is None or not isinstance(generation.selected_tables, tuple) or allowed_schema(generation.selected_tables) != expected:\n            return rejected(\"POLICY\", \"Use the trusted schema selection for this draft.\")\n    except Denied as exc:\n        return rejected(exc.code, str(exc))\n    return validate_sql(generation.draft.sql, selected_tables)\n\n\ndef validate_session(session: Session, selected_tables: tuple[str, ...]) -> Validation:\n    if type(session) is not Session or session.status != \"draft\" or session.generation is None:\n        return rejected(\"PENDING\", \"Resolve the pending question before SQL validation.\")\n    return validate_generation(session.generation, selected_tables)\n",
      "highlight": [
        [
          72,
          75
        ]
      ],
      "goal": "Validate only completed clarification sessions",
      "mentor": [
        "Reuse the validator for the actual previous conversation record. A pending state has no generated SQL and is denied, while a completed state forwards the real draft."
      ],
      "check": "What does the session adapter do with pending ambiguity?",
      "links": [
        66
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:67"
    },
    {
      "id": 68,
      "title": "Create the installed CLI",
      "phase": "Enforce limit and integrate CLI",
      "path": "src/sql_validator/cli.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the installed CLI",
      "mentor": [
        "Expose the validator to users without an inference provider or database path. The CLI accepts one SQL string and optionally restricts the canonical table selection further."
      ],
      "check": "Does the command require a database file?",
      "links": [],
      "command": "touch src/sql_validator/cli.py",
      "output": "Expected: empty src/sql_validator/cli.py created.",
      "focus": null,
      "eventId": "file:src/sql_validator/cli.py"
    },
    {
      "id": 69,
      "title": "Import CLI parsing and JSON output",
      "phase": "Enforce limit and integrate CLI",
      "path": "src/sql_validator/cli.py",
      "snapshot": "import argparse\nimport json\n\nfrom .validator import validate_sql\n",
      "highlight": [
        [
          1,
          4
        ]
      ],
      "goal": "Import CLI parsing and JSON output",
      "mentor": [
        "Use Python's standard argument parser and JSON serializer. The command delegates its validation logic to the public function rather than duplicating its authorization decisions."
      ],
      "check": "What format does the CLI return?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:69"
    },
    {
      "id": 70,
      "title": "Read one SQL query and optional selection",
      "phase": "Enforce limit and integrate CLI",
      "path": "src/sql_validator/cli.py",
      "snapshot": "import argparse\nimport json\n\nfrom .validator import validate_sql\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Validate one bounded SQLite SELECT without execution.\")\n    parser.add_argument(\"sql\")\n    parser.add_argument(\"--table\", action=\"append\", help=\"Narrow the trusted allowed table selection.\")\n    args = parser.parse_args()\n    selected = tuple(args.table) if args.table is not None else None\n",
      "highlight": [
        [
          7,
          12
        ]
      ],
      "goal": "Read one SQL query and optional selection",
      "mentor": [
        "Create the installed command interface with a SQL string argument and repeatable table option. An omitted table list means the canonical policy, not unrestricted database access."
      ],
      "check": "How can a caller narrow the policy to Invoice?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:70"
    },
    {
      "id": 71,
      "title": "Print the decision and return a meaningful exit code",
      "phase": "Enforce limit and integrate CLI",
      "path": "src/sql_validator/cli.py",
      "snapshot": "import argparse\nimport json\n\nfrom .validator import validate_sql\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Validate one bounded SQLite SELECT without execution.\")\n    parser.add_argument(\"sql\")\n    parser.add_argument(\"--table\", action=\"append\", help=\"Narrow the trusted allowed table selection.\")\n    args = parser.parse_args()\n    selected = tuple(args.table) if args.table is not None else None\n    result = validate_sql(args.sql, selected)\n    print(json.dumps(result.to_dict(), indent=2))\n    return 0 if result.allowed else 1\n",
      "highlight": [
        [
          13,
          15
        ]
      ],
      "goal": "Print the decision and return a meaningful exit code",
      "mentor": [
        "Serialize the deterministic validation result and use the Boolean decision to select the process exit code. This makes a denial actionable for scripts without printing raw parser errors."
      ],
      "check": "What exit code indicates a denial?",
      "links": [
        62
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:71"
    },
    {
      "id": 72,
      "title": "Create executable validation regression tests",
      "phase": "Verify validator boundaries",
      "path": "tests/test_validator.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create executable validation regression tests",
      "mentor": [
        "Create a separate test module for the real AST validator. Test permitted and denied statements as well as the earlier generation and conversation interfaces without SQL execution."
      ],
      "check": "Why test both approval and denial?",
      "links": [],
      "command": "touch tests/test_validator.py",
      "output": "Expected: empty tests/test_validator.py created.",
      "focus": null,
      "eventId": "file:tests/test_validator.py"
    },
    {
      "id": 73,
      "title": "Import the actual validator and test tools",
      "phase": "Verify validator boundaries",
      "path": "tests/test_validator.py",
      "snapshot": "import sqlite3\nfrom dataclasses import replace\n\nimport pytest\nimport sqlglot\nfrom sqlglot import exp\n\nimport sql_validator.validator as validator\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\n",
      "highlight": [
        [
          1,
          9
        ]
      ],
      "goal": "Import the actual validator and test tools",
      "mentor": [
        "Use pytest, SQLite instrumentation and SQLGlot itself to inspect the public validation results. Tests will not execute the generated statement, even when its shape is approved."
      ],
      "check": "How will the tests inspect the returned limit?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:73"
    },
    {
      "id": 74,
      "title": "Import genuine upstream application packages",
      "phase": "Verify validator boundaries",
      "path": "tests/test_validator.py",
      "snapshot": "import sqlite3\nfrom dataclasses import replace\n\nimport pytest\nimport sqlglot\nfrom sqlglot import exp\n\nimport sql_validator.validator as validator\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n",
      "highlight": [
        [
          10,
          16
        ]
      ],
      "goal": "Import genuine upstream application packages",
      "mentor": [
        "Import the official fixture initializer and earlier generator, linker and clarification routines. Integration tests will run these actual packages then submit generated draft text to our validator."
      ],
      "check": "Which fixture provider produces the actual prior development drafts?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:74"
    },
    {
      "id": 75,
      "title": "Define simple approved SELECT cases",
      "phase": "Verify validator boundaries",
      "path": "tests/test_validator.py",
      "snapshot": "import sqlite3\nfrom dataclasses import replace\n\nimport pytest\nimport sqlglot\nfrom sqlglot import exp\n\nimport sql_validator.validator as validator\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\nVALID = [\n    (\"SELECT Country FROM Customer\", 200),\n    (\"SELECT C.COUNTRY FROM CUSTOMER AS C\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 500\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 3 OFFSET 2\", 3),\n    (\"SELECT CustomerId FROM Customer LIMIT 0\", 0),\n    (\"SELECT COUNT(*) AS total FROM Customer\", 200),\n    (\"SELECT Country FROM Customer WHERE Country = 'a;b';\", 200),\n",
      "highlight": [
        [
          19,
          26
        ]
      ],
      "goal": "Define simple approved SELECT cases",
      "mentor": [
        "Start with ordinary named columns, case insensitive identifiers, literal limits and count aggregation. Each test case specifies the expected outer bound independently of the validator's result."
      ],
      "check": "What happens to a SELECT without a limit?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:75"
    },
    {
      "id": 76,
      "title": "Define valid joins and CTEs",
      "phase": "Verify validator boundaries",
      "path": "tests/test_validator.py",
      "snapshot": "import sqlite3\nfrom dataclasses import replace\n\nimport pytest\nimport sqlglot\nfrom sqlglot import exp\n\nimport sql_validator.validator as validator\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\nVALID = [\n    (\"SELECT Country FROM Customer\", 200),\n    (\"SELECT C.COUNTRY FROM CUSTOMER AS C\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 500\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 3 OFFSET 2\", 3),\n    (\"SELECT CustomerId FROM Customer LIMIT 0\", 0),\n    (\"SELECT COUNT(*) AS total FROM Customer\", 200),\n    (\"SELECT Country FROM Customer WHERE Country = 'a;b';\", 200),\n    (\"SELECT c.Country, i.InvoiceId FROM Customer c JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"WITH counts AS (SELECT CustomerId, COUNT(InvoiceId) AS n FROM Invoice GROUP BY CustomerId) SELECT counts.n FROM counts ORDER BY counts.n LIMIT 800\", 200),\n    (\"WITH a AS (SELECT CustomerId FROM Customer), b AS (SELECT a.CustomerId FROM a) SELECT b.CustomerId FROM b\", 200),\n    (\"SELECT v.Country FROM (SELECT Country FROM Customer LIMIT 25) AS v\", 200),\n    (\"SELECT Country AS label FROM Customer ORDER BY label\", 200),\n    (\"SELECT Country FROM Customer WHERE CustomerId IN (SELECT CustomerId FROM Invoice)\", 200),\n",
      "highlight": [
        [
          27,
          32
        ]
      ],
      "goal": "Define valid joins and CTEs",
      "mentor": [
        "Add ordinary explicit source aliases, derived output names and nonrecursive CTE queries. Each should preserve authorized physical source membership while enforcing the outer result bound."
      ],
      "check": "What does the outer SELECT read from a CTE?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:76"
    },
    {
      "id": 77,
      "title": "Define aggregate and literal boundary examples",
      "phase": "Verify validator boundaries",
      "path": "tests/test_validator.py",
      "snapshot": "import sqlite3\nfrom dataclasses import replace\n\nimport pytest\nimport sqlglot\nfrom sqlglot import exp\n\nimport sql_validator.validator as validator\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\nVALID = [\n    (\"SELECT Country FROM Customer\", 200),\n    (\"SELECT C.COUNTRY FROM CUSTOMER AS C\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 500\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 3 OFFSET 2\", 3),\n    (\"SELECT CustomerId FROM Customer LIMIT 0\", 0),\n    (\"SELECT COUNT(*) AS total FROM Customer\", 200),\n    (\"SELECT Country FROM Customer WHERE Country = 'a;b';\", 200),\n    (\"SELECT c.Country, i.InvoiceId FROM Customer c JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"WITH counts AS (SELECT CustomerId, COUNT(InvoiceId) AS n FROM Invoice GROUP BY CustomerId) SELECT counts.n FROM counts ORDER BY counts.n LIMIT 800\", 200),\n    (\"WITH a AS (SELECT CustomerId FROM Customer), b AS (SELECT a.CustomerId FROM a) SELECT b.CustomerId FROM b\", 200),\n    (\"SELECT v.Country FROM (SELECT Country FROM Customer LIMIT 25) AS v\", 200),\n    (\"SELECT Country AS label FROM Customer ORDER BY label\", 200),\n    (\"SELECT Country FROM Customer WHERE CustomerId IN (SELECT CustomerId FROM Invoice)\", 200),\n    (\"SELECT SUM(CAST(ROUND(UnitPrice * 100) AS INTEGER) * Quantity) AS cents FROM InvoiceLine\", 200),\n    (\"SELECT date(InvoiceDate, 'start of year', '-1 year') FROM Invoice\", 200),\n    (\"SELECT 1 AS one\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 9223372036854775807\", 200),\n    (\"SELECT CAST(CustomerId AS REAL), CAST(CustomerId AS TEXT) FROM Customer\", 200),\n    (\"SELECT c.Country FROM Customer c LEFT JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"SELECT COALESCE(Country, 'unknown') FROM Customer LIMIT 200 OFFSET 10000\", 200),\n]\n",
      "highlight": [
        [
          33,
          40
        ]
      ],
      "goal": "Define aggregate and literal boundary examples",
      "mentor": [
        "Add simple analytical calculations, a no-source literal SELECT and the largest valid signed integer limit. Their outer bounds are still independently checked after serialization and reparsing."
      ],
      "check": "Must a constant-only SELECT name a physical table?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:77"
    },
    {
      "id": 78,
      "title": "List mutation and multi-statement denials",
      "phase": "Verify validator boundaries",
      "path": "tests/test_validator.py",
      "snapshot": "import sqlite3\nfrom dataclasses import replace\n\nimport pytest\nimport sqlglot\nfrom sqlglot import exp\n\nimport sql_validator.validator as validator\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\nVALID = [\n    (\"SELECT Country FROM Customer\", 200),\n    (\"SELECT C.COUNTRY FROM CUSTOMER AS C\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 500\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 3 OFFSET 2\", 3),\n    (\"SELECT CustomerId FROM Customer LIMIT 0\", 0),\n    (\"SELECT COUNT(*) AS total FROM Customer\", 200),\n    (\"SELECT Country FROM Customer WHERE Country = 'a;b';\", 200),\n    (\"SELECT c.Country, i.InvoiceId FROM Customer c JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"WITH counts AS (SELECT CustomerId, COUNT(InvoiceId) AS n FROM Invoice GROUP BY CustomerId) SELECT counts.n FROM counts ORDER BY counts.n LIMIT 800\", 200),\n    (\"WITH a AS (SELECT CustomerId FROM Customer), b AS (SELECT a.CustomerId FROM a) SELECT b.CustomerId FROM b\", 200),\n    (\"SELECT v.Country FROM (SELECT Country FROM Customer LIMIT 25) AS v\", 200),\n    (\"SELECT Country AS label FROM Customer ORDER BY label\", 200),\n    (\"SELECT Country FROM Customer WHERE CustomerId IN (SELECT CustomerId FROM Invoice)\", 200),\n    (\"SELECT SUM(CAST(ROUND(UnitPrice * 100) AS INTEGER) * Quantity) AS cents FROM InvoiceLine\", 200),\n    (\"SELECT date(InvoiceDate, 'start of year', '-1 year') FROM Invoice\", 200),\n    (\"SELECT 1 AS one\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 9223372036854775807\", 200),\n    (\"SELECT CAST(CustomerId AS REAL), CAST(CustomerId AS TEXT) FROM Customer\", 200),\n    (\"SELECT c.Country FROM Customer c LEFT JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"SELECT COALESCE(Country, 'unknown') FROM Customer LIMIT 200 OFFSET 10000\", 200),\n]\n\n\nPROHIBITED = [\n    (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"UPDATE Customer SET Country = 'x'\", \"STATEMENT\"),\n    (\"INSERT INTO Customer(CustomerId) VALUES(1)\", \"STATEMENT\"),\n    (\"DROP TABLE Customer\", \"STATEMENT\"),\n    (\"CREATE TABLE example(id INTEGER)\", \"STATEMENT\"),\n    (\"SELECT Country FROM Customer; DELETE FROM Customer\", \"STATEMENT\"),\n    (\"PRAGMA table_info(Customer)\", None),\n",
      "highlight": [
        [
          43,
          50
        ]
      ],
      "goal": "List mutation and multi-statement denials",
      "mentor": [
        "Start the prohibited fixtures with statements that are not a single read-only SELECT. These include modification commands and an attempt to append a second statement."
      ],
      "check": "Why deny a valid SELECT followed by another command?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:78"
    },
    {
      "id": 79,
      "title": "List external access and unsafe function denials",
      "phase": "Verify validator boundaries",
      "path": "tests/test_validator.py",
      "snapshot": "import sqlite3\nfrom dataclasses import replace\n\nimport pytest\nimport sqlglot\nfrom sqlglot import exp\n\nimport sql_validator.validator as validator\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\nVALID = [\n    (\"SELECT Country FROM Customer\", 200),\n    (\"SELECT C.COUNTRY FROM CUSTOMER AS C\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 500\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 3 OFFSET 2\", 3),\n    (\"SELECT CustomerId FROM Customer LIMIT 0\", 0),\n    (\"SELECT COUNT(*) AS total FROM Customer\", 200),\n    (\"SELECT Country FROM Customer WHERE Country = 'a;b';\", 200),\n    (\"SELECT c.Country, i.InvoiceId FROM Customer c JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"WITH counts AS (SELECT CustomerId, COUNT(InvoiceId) AS n FROM Invoice GROUP BY CustomerId) SELECT counts.n FROM counts ORDER BY counts.n LIMIT 800\", 200),\n    (\"WITH a AS (SELECT CustomerId FROM Customer), b AS (SELECT a.CustomerId FROM a) SELECT b.CustomerId FROM b\", 200),\n    (\"SELECT v.Country FROM (SELECT Country FROM Customer LIMIT 25) AS v\", 200),\n    (\"SELECT Country AS label FROM Customer ORDER BY label\", 200),\n    (\"SELECT Country FROM Customer WHERE CustomerId IN (SELECT CustomerId FROM Invoice)\", 200),\n    (\"SELECT SUM(CAST(ROUND(UnitPrice * 100) AS INTEGER) * Quantity) AS cents FROM InvoiceLine\", 200),\n    (\"SELECT date(InvoiceDate, 'start of year', '-1 year') FROM Invoice\", 200),\n    (\"SELECT 1 AS one\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 9223372036854775807\", 200),\n    (\"SELECT CAST(CustomerId AS REAL), CAST(CustomerId AS TEXT) FROM Customer\", 200),\n    (\"SELECT c.Country FROM Customer c LEFT JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"SELECT COALESCE(Country, 'unknown') FROM Customer LIMIT 200 OFFSET 10000\", 200),\n]\n\n\nPROHIBITED = [\n    (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"UPDATE Customer SET Country = 'x'\", \"STATEMENT\"),\n    (\"INSERT INTO Customer(CustomerId) VALUES(1)\", \"STATEMENT\"),\n    (\"DROP TABLE Customer\", \"STATEMENT\"),\n    (\"CREATE TABLE example(id INTEGER)\", \"STATEMENT\"),\n    (\"SELECT Country FROM Customer; DELETE FROM Customer\", \"STATEMENT\"),\n    (\"PRAGMA table_info(Customer)\", None),\n    (\"ATTACH DATABASE 'private.db' AS extra\", None),\n    (\"DETACH DATABASE extra\", None),\n    (\"SELECT load_extension('private.so')\", None),\n    (\"SELECT readfile('private.txt')\", None),\n    (\"SELECT writefile('private.txt', 'x')\", None),\n    (\"SELECT randomblob(1000000)\", None),\n    (\"SELECT sqlite_version()\", None),\n    (\"SELECT name FROM sqlite_schema\", \"TABLE\"),\n",
      "highlight": [
        [
          51,
          58
        ]
      ],
      "goal": "List external access and unsafe function denials",
      "mentor": [
        "Exercise SQL operations that could reach external files, system metadata or extension functions. The validator must reject these without exposing submitted text in its denial result."
      ],
      "check": "Why reject unknown function expressions?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:79"
    },
    {
      "id": 80,
      "title": "List unauthorized table and column denials",
      "phase": "Verify validator boundaries",
      "path": "tests/test_validator.py",
      "snapshot": "import sqlite3\nfrom dataclasses import replace\n\nimport pytest\nimport sqlglot\nfrom sqlglot import exp\n\nimport sql_validator.validator as validator\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\nVALID = [\n    (\"SELECT Country FROM Customer\", 200),\n    (\"SELECT C.COUNTRY FROM CUSTOMER AS C\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 500\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 3 OFFSET 2\", 3),\n    (\"SELECT CustomerId FROM Customer LIMIT 0\", 0),\n    (\"SELECT COUNT(*) AS total FROM Customer\", 200),\n    (\"SELECT Country FROM Customer WHERE Country = 'a;b';\", 200),\n    (\"SELECT c.Country, i.InvoiceId FROM Customer c JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"WITH counts AS (SELECT CustomerId, COUNT(InvoiceId) AS n FROM Invoice GROUP BY CustomerId) SELECT counts.n FROM counts ORDER BY counts.n LIMIT 800\", 200),\n    (\"WITH a AS (SELECT CustomerId FROM Customer), b AS (SELECT a.CustomerId FROM a) SELECT b.CustomerId FROM b\", 200),\n    (\"SELECT v.Country FROM (SELECT Country FROM Customer LIMIT 25) AS v\", 200),\n    (\"SELECT Country AS label FROM Customer ORDER BY label\", 200),\n    (\"SELECT Country FROM Customer WHERE CustomerId IN (SELECT CustomerId FROM Invoice)\", 200),\n    (\"SELECT SUM(CAST(ROUND(UnitPrice * 100) AS INTEGER) * Quantity) AS cents FROM InvoiceLine\", 200),\n    (\"SELECT date(InvoiceDate, 'start of year', '-1 year') FROM Invoice\", 200),\n    (\"SELECT 1 AS one\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 9223372036854775807\", 200),\n    (\"SELECT CAST(CustomerId AS REAL), CAST(CustomerId AS TEXT) FROM Customer\", 200),\n    (\"SELECT c.Country FROM Customer c LEFT JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"SELECT COALESCE(Country, 'unknown') FROM Customer LIMIT 200 OFFSET 10000\", 200),\n]\n\n\nPROHIBITED = [\n    (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"UPDATE Customer SET Country = 'x'\", \"STATEMENT\"),\n    (\"INSERT INTO Customer(CustomerId) VALUES(1)\", \"STATEMENT\"),\n    (\"DROP TABLE Customer\", \"STATEMENT\"),\n    (\"CREATE TABLE example(id INTEGER)\", \"STATEMENT\"),\n    (\"SELECT Country FROM Customer; DELETE FROM Customer\", \"STATEMENT\"),\n    (\"PRAGMA table_info(Customer)\", None),\n    (\"ATTACH DATABASE 'private.db' AS extra\", None),\n    (\"DETACH DATABASE extra\", None),\n    (\"SELECT load_extension('private.so')\", None),\n    (\"SELECT readfile('private.txt')\", None),\n    (\"SELECT writefile('private.txt', 'x')\", None),\n    (\"SELECT randomblob(1000000)\", None),\n    (\"SELECT sqlite_version()\", None),\n    (\"SELECT name FROM sqlite_schema\", \"TABLE\"),\n    (\"SELECT EmployeeId FROM Employee\", \"TABLE\"),\n    (\"SELECT Customer.Email FROM Customer\", \"COLUMN\"),\n    (\"SELECT c.Email FROM Customer AS c\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer WHERE Email = 'private'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer ORDER BY Email\", \"COLUMN\"),\n    (\"SELECT Customer.FavoriteColor FROM Customer\", \"COLUMN\"),\n    (\"SELECT x.Country FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM main.Customer\", \"UNSUPPORTED\"),\n",
      "highlight": [
        [
          59,
          66
        ]
      ],
      "goal": "List unauthorized table and column denials",
      "mentor": [
        "Attempt to read hidden fields directly, through aliases, through WHERE and through sorting. Also check unknown columns, unknown table aliases and unrestricted database qualifiers."
      ],
      "check": "Are restricted fields allowed in WHERE if not projected?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:80"
    },
    {
      "id": 81,
      "title": "List nested and ambiguous reference denials",
      "phase": "Verify validator boundaries",
      "path": "tests/test_validator.py",
      "snapshot": "import sqlite3\nfrom dataclasses import replace\n\nimport pytest\nimport sqlglot\nfrom sqlglot import exp\n\nimport sql_validator.validator as validator\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\nVALID = [\n    (\"SELECT Country FROM Customer\", 200),\n    (\"SELECT C.COUNTRY FROM CUSTOMER AS C\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 500\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 3 OFFSET 2\", 3),\n    (\"SELECT CustomerId FROM Customer LIMIT 0\", 0),\n    (\"SELECT COUNT(*) AS total FROM Customer\", 200),\n    (\"SELECT Country FROM Customer WHERE Country = 'a;b';\", 200),\n    (\"SELECT c.Country, i.InvoiceId FROM Customer c JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"WITH counts AS (SELECT CustomerId, COUNT(InvoiceId) AS n FROM Invoice GROUP BY CustomerId) SELECT counts.n FROM counts ORDER BY counts.n LIMIT 800\", 200),\n    (\"WITH a AS (SELECT CustomerId FROM Customer), b AS (SELECT a.CustomerId FROM a) SELECT b.CustomerId FROM b\", 200),\n    (\"SELECT v.Country FROM (SELECT Country FROM Customer LIMIT 25) AS v\", 200),\n    (\"SELECT Country AS label FROM Customer ORDER BY label\", 200),\n    (\"SELECT Country FROM Customer WHERE CustomerId IN (SELECT CustomerId FROM Invoice)\", 200),\n    (\"SELECT SUM(CAST(ROUND(UnitPrice * 100) AS INTEGER) * Quantity) AS cents FROM InvoiceLine\", 200),\n    (\"SELECT date(InvoiceDate, 'start of year', '-1 year') FROM Invoice\", 200),\n    (\"SELECT 1 AS one\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 9223372036854775807\", 200),\n    (\"SELECT CAST(CustomerId AS REAL), CAST(CustomerId AS TEXT) FROM Customer\", 200),\n    (\"SELECT c.Country FROM Customer c LEFT JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"SELECT COALESCE(Country, 'unknown') FROM Customer LIMIT 200 OFFSET 10000\", 200),\n]\n\n\nPROHIBITED = [\n    (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"UPDATE Customer SET Country = 'x'\", \"STATEMENT\"),\n    (\"INSERT INTO Customer(CustomerId) VALUES(1)\", \"STATEMENT\"),\n    (\"DROP TABLE Customer\", \"STATEMENT\"),\n    (\"CREATE TABLE example(id INTEGER)\", \"STATEMENT\"),\n    (\"SELECT Country FROM Customer; DELETE FROM Customer\", \"STATEMENT\"),\n    (\"PRAGMA table_info(Customer)\", None),\n    (\"ATTACH DATABASE 'private.db' AS extra\", None),\n    (\"DETACH DATABASE extra\", None),\n    (\"SELECT load_extension('private.so')\", None),\n    (\"SELECT readfile('private.txt')\", None),\n    (\"SELECT writefile('private.txt', 'x')\", None),\n    (\"SELECT randomblob(1000000)\", None),\n    (\"SELECT sqlite_version()\", None),\n    (\"SELECT name FROM sqlite_schema\", \"TABLE\"),\n    (\"SELECT EmployeeId FROM Employee\", \"TABLE\"),\n    (\"SELECT Customer.Email FROM Customer\", \"COLUMN\"),\n    (\"SELECT c.Email FROM Customer AS c\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer WHERE Email = 'private'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer ORDER BY Email\", \"COLUMN\"),\n    (\"SELECT Customer.FavoriteColor FROM Customer\", \"COLUMN\"),\n    (\"SELECT x.Country FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM main.Customer\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Country FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"SELECT v.Email FROM (SELECT Email FROM Customer) AS v\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer JOIN Invoice ON Customer.CustomerId=Invoice.CustomerId\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer NATURAL JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Invoice USING(CustomerId)\", None),\n    (\"SELECT * FROM Customer\", \"WILDCARD\"),\n    (\"SELECT c.* FROM Customer c\", None),\n",
      "highlight": [
        [
          67,
          74
        ]
      ],
      "goal": "List nested and ambiguous reference denials",
      "mentor": [
        "Probe CTE and subquery bodies as well as ambiguous unqualified columns. Reject implicit JOIN access, unrestricted projections and references that cannot be resolved within one local scope."
      ],
      "check": "Can a restricted column be hidden inside a CTE?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:81"
    },
    {
      "id": 82,
      "title": "List unsupported CTE and query structures",
      "phase": "Verify validator boundaries",
      "path": "tests/test_validator.py",
      "snapshot": "import sqlite3\nfrom dataclasses import replace\n\nimport pytest\nimport sqlglot\nfrom sqlglot import exp\n\nimport sql_validator.validator as validator\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\nVALID = [\n    (\"SELECT Country FROM Customer\", 200),\n    (\"SELECT C.COUNTRY FROM CUSTOMER AS C\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 500\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 3 OFFSET 2\", 3),\n    (\"SELECT CustomerId FROM Customer LIMIT 0\", 0),\n    (\"SELECT COUNT(*) AS total FROM Customer\", 200),\n    (\"SELECT Country FROM Customer WHERE Country = 'a;b';\", 200),\n    (\"SELECT c.Country, i.InvoiceId FROM Customer c JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"WITH counts AS (SELECT CustomerId, COUNT(InvoiceId) AS n FROM Invoice GROUP BY CustomerId) SELECT counts.n FROM counts ORDER BY counts.n LIMIT 800\", 200),\n    (\"WITH a AS (SELECT CustomerId FROM Customer), b AS (SELECT a.CustomerId FROM a) SELECT b.CustomerId FROM b\", 200),\n    (\"SELECT v.Country FROM (SELECT Country FROM Customer LIMIT 25) AS v\", 200),\n    (\"SELECT Country AS label FROM Customer ORDER BY label\", 200),\n    (\"SELECT Country FROM Customer WHERE CustomerId IN (SELECT CustomerId FROM Invoice)\", 200),\n    (\"SELECT SUM(CAST(ROUND(UnitPrice * 100) AS INTEGER) * Quantity) AS cents FROM InvoiceLine\", 200),\n    (\"SELECT date(InvoiceDate, 'start of year', '-1 year') FROM Invoice\", 200),\n    (\"SELECT 1 AS one\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 9223372036854775807\", 200),\n    (\"SELECT CAST(CustomerId AS REAL), CAST(CustomerId AS TEXT) FROM Customer\", 200),\n    (\"SELECT c.Country FROM Customer c LEFT JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"SELECT COALESCE(Country, 'unknown') FROM Customer LIMIT 200 OFFSET 10000\", 200),\n]\n\n\nPROHIBITED = [\n    (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"UPDATE Customer SET Country = 'x'\", \"STATEMENT\"),\n    (\"INSERT INTO Customer(CustomerId) VALUES(1)\", \"STATEMENT\"),\n    (\"DROP TABLE Customer\", \"STATEMENT\"),\n    (\"CREATE TABLE example(id INTEGER)\", \"STATEMENT\"),\n    (\"SELECT Country FROM Customer; DELETE FROM Customer\", \"STATEMENT\"),\n    (\"PRAGMA table_info(Customer)\", None),\n    (\"ATTACH DATABASE 'private.db' AS extra\", None),\n    (\"DETACH DATABASE extra\", None),\n    (\"SELECT load_extension('private.so')\", None),\n    (\"SELECT readfile('private.txt')\", None),\n    (\"SELECT writefile('private.txt', 'x')\", None),\n    (\"SELECT randomblob(1000000)\", None),\n    (\"SELECT sqlite_version()\", None),\n    (\"SELECT name FROM sqlite_schema\", \"TABLE\"),\n    (\"SELECT EmployeeId FROM Employee\", \"TABLE\"),\n    (\"SELECT Customer.Email FROM Customer\", \"COLUMN\"),\n    (\"SELECT c.Email FROM Customer AS c\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer WHERE Email = 'private'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer ORDER BY Email\", \"COLUMN\"),\n    (\"SELECT Customer.FavoriteColor FROM Customer\", \"COLUMN\"),\n    (\"SELECT x.Country FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM main.Customer\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Country FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"SELECT v.Email FROM (SELECT Email FROM Customer) AS v\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer JOIN Invoice ON Customer.CustomerId=Invoice.CustomerId\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer NATURAL JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Invoice USING(CustomerId)\", None),\n    (\"SELECT * FROM Customer\", \"WILDCARD\"),\n    (\"SELECT c.* FROM Customer c\", None),\n    (\"WITH Customer AS (SELECT CustomerId FROM Customer) SELECT Customer.CustomerId FROM Customer\", \"CTE\"),\n    (\"WITH RECURSIVE x AS (SELECT 1 AS n) SELECT x.n FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x(a) AS (SELECT CustomerId FROM Customer) SELECT x.a FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT 1 AS a, 2 AS a) SELECT x.a FROM x\", \"CTE\"),\n    (\"SELECT Country FROM Customer UNION SELECT BillingCountry FROM Invoice\", \"STATEMENT\"),\n    (\"SELECT c.Country FROM Customer c WHERE EXISTS(SELECT InvoiceId FROM Invoice i WHERE i.CustomerId=c.CustomerId)\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer JOIN Invoice ON 1=1 JOIN Genre\", None),\n",
      "highlight": [
        [
          75,
          81
        ]
      ],
      "goal": "List unsupported CTE and query structures",
      "mentor": [
        "Check CTE shadowing, recursive queries, unsupported CTE column lists and correlated subqueries. These deliberate restrictions keep the supported query subset explicit and locally resolvable."
      ],
      "check": "Why reject recursive CTEs in this project?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:82"
    },
    {
      "id": 83,
      "title": "List malformed, wildcard and bound denials",
      "phase": "Verify validator boundaries",
      "path": "tests/test_validator.py",
      "snapshot": "import sqlite3\nfrom dataclasses import replace\n\nimport pytest\nimport sqlglot\nfrom sqlglot import exp\n\nimport sql_validator.validator as validator\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\nVALID = [\n    (\"SELECT Country FROM Customer\", 200),\n    (\"SELECT C.COUNTRY FROM CUSTOMER AS C\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 500\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 3 OFFSET 2\", 3),\n    (\"SELECT CustomerId FROM Customer LIMIT 0\", 0),\n    (\"SELECT COUNT(*) AS total FROM Customer\", 200),\n    (\"SELECT Country FROM Customer WHERE Country = 'a;b';\", 200),\n    (\"SELECT c.Country, i.InvoiceId FROM Customer c JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"WITH counts AS (SELECT CustomerId, COUNT(InvoiceId) AS n FROM Invoice GROUP BY CustomerId) SELECT counts.n FROM counts ORDER BY counts.n LIMIT 800\", 200),\n    (\"WITH a AS (SELECT CustomerId FROM Customer), b AS (SELECT a.CustomerId FROM a) SELECT b.CustomerId FROM b\", 200),\n    (\"SELECT v.Country FROM (SELECT Country FROM Customer LIMIT 25) AS v\", 200),\n    (\"SELECT Country AS label FROM Customer ORDER BY label\", 200),\n    (\"SELECT Country FROM Customer WHERE CustomerId IN (SELECT CustomerId FROM Invoice)\", 200),\n    (\"SELECT SUM(CAST(ROUND(UnitPrice * 100) AS INTEGER) * Quantity) AS cents FROM InvoiceLine\", 200),\n    (\"SELECT date(InvoiceDate, 'start of year', '-1 year') FROM Invoice\", 200),\n    (\"SELECT 1 AS one\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 9223372036854775807\", 200),\n    (\"SELECT CAST(CustomerId AS REAL), CAST(CustomerId AS TEXT) FROM Customer\", 200),\n    (\"SELECT c.Country FROM Customer c LEFT JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"SELECT COALESCE(Country, 'unknown') FROM Customer LIMIT 200 OFFSET 10000\", 200),\n]\n\n\nPROHIBITED = [\n    (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"UPDATE Customer SET Country = 'x'\", \"STATEMENT\"),\n    (\"INSERT INTO Customer(CustomerId) VALUES(1)\", \"STATEMENT\"),\n    (\"DROP TABLE Customer\", \"STATEMENT\"),\n    (\"CREATE TABLE example(id INTEGER)\", \"STATEMENT\"),\n    (\"SELECT Country FROM Customer; DELETE FROM Customer\", \"STATEMENT\"),\n    (\"PRAGMA table_info(Customer)\", None),\n    (\"ATTACH DATABASE 'private.db' AS extra\", None),\n    (\"DETACH DATABASE extra\", None),\n    (\"SELECT load_extension('private.so')\", None),\n    (\"SELECT readfile('private.txt')\", None),\n    (\"SELECT writefile('private.txt', 'x')\", None),\n    (\"SELECT randomblob(1000000)\", None),\n    (\"SELECT sqlite_version()\", None),\n    (\"SELECT name FROM sqlite_schema\", \"TABLE\"),\n    (\"SELECT EmployeeId FROM Employee\", \"TABLE\"),\n    (\"SELECT Customer.Email FROM Customer\", \"COLUMN\"),\n    (\"SELECT c.Email FROM Customer AS c\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer WHERE Email = 'private'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer ORDER BY Email\", \"COLUMN\"),\n    (\"SELECT Customer.FavoriteColor FROM Customer\", \"COLUMN\"),\n    (\"SELECT x.Country FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM main.Customer\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Country FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"SELECT v.Email FROM (SELECT Email FROM Customer) AS v\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer JOIN Invoice ON Customer.CustomerId=Invoice.CustomerId\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer NATURAL JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Invoice USING(CustomerId)\", None),\n    (\"SELECT * FROM Customer\", \"WILDCARD\"),\n    (\"SELECT c.* FROM Customer c\", None),\n    (\"WITH Customer AS (SELECT CustomerId FROM Customer) SELECT Customer.CustomerId FROM Customer\", \"CTE\"),\n    (\"WITH RECURSIVE x AS (SELECT 1 AS n) SELECT x.n FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x(a) AS (SELECT CustomerId FROM Customer) SELECT x.a FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT 1 AS a, 2 AS a) SELECT x.a FROM x\", \"CTE\"),\n    (\"SELECT Country FROM Customer UNION SELECT BillingCountry FROM Invoice\", \"STATEMENT\"),\n    (\"SELECT c.Country FROM Customer c WHERE EXISTS(SELECT InvoiceId FROM Invoice i WHERE i.CustomerId=c.CustomerId)\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer JOIN Invoice ON 1=1 JOIN Genre\", None),\n    (\"SELECT FROM Customer\", None),\n    (\"SELECT ( FROM Customer\", None),\n    (\"SELECT Country FROM Customer LIMIT -1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 1 + 1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 10 OFFSET 10001\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT '20'\", \"LIMIT\"),\n    (\"SELECT Country AS Email FROM Customer WHERE Email = 'x'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer -- private marker\", \"COMMENT\"),\n",
      "highlight": [
        [
          82,
          89
        ]
      ],
      "goal": "List malformed, wildcard and bound denials",
      "mentor": [
        "Finish the prohibited fixtures with malformed input, dynamic and negative bounds, excessive offsets and restricted alias usage. No rejected result should contain runnable SQL or raw input."
      ],
      "check": "Why reject dynamic limit expressions?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:83"
    },
    {
      "id": 84,
      "title": "Add missing, oversized and unsupported parameters",
      "phase": "Verify validator boundaries",
      "path": "tests/test_validator.py",
      "snapshot": "import sqlite3\nfrom dataclasses import replace\n\nimport pytest\nimport sqlglot\nfrom sqlglot import exp\n\nimport sql_validator.validator as validator\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\nVALID = [\n    (\"SELECT Country FROM Customer\", 200),\n    (\"SELECT C.COUNTRY FROM CUSTOMER AS C\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 500\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 3 OFFSET 2\", 3),\n    (\"SELECT CustomerId FROM Customer LIMIT 0\", 0),\n    (\"SELECT COUNT(*) AS total FROM Customer\", 200),\n    (\"SELECT Country FROM Customer WHERE Country = 'a;b';\", 200),\n    (\"SELECT c.Country, i.InvoiceId FROM Customer c JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"WITH counts AS (SELECT CustomerId, COUNT(InvoiceId) AS n FROM Invoice GROUP BY CustomerId) SELECT counts.n FROM counts ORDER BY counts.n LIMIT 800\", 200),\n    (\"WITH a AS (SELECT CustomerId FROM Customer), b AS (SELECT a.CustomerId FROM a) SELECT b.CustomerId FROM b\", 200),\n    (\"SELECT v.Country FROM (SELECT Country FROM Customer LIMIT 25) AS v\", 200),\n    (\"SELECT Country AS label FROM Customer ORDER BY label\", 200),\n    (\"SELECT Country FROM Customer WHERE CustomerId IN (SELECT CustomerId FROM Invoice)\", 200),\n    (\"SELECT SUM(CAST(ROUND(UnitPrice * 100) AS INTEGER) * Quantity) AS cents FROM InvoiceLine\", 200),\n    (\"SELECT date(InvoiceDate, 'start of year', '-1 year') FROM Invoice\", 200),\n    (\"SELECT 1 AS one\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 9223372036854775807\", 200),\n    (\"SELECT CAST(CustomerId AS REAL), CAST(CustomerId AS TEXT) FROM Customer\", 200),\n    (\"SELECT c.Country FROM Customer c LEFT JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"SELECT COALESCE(Country, 'unknown') FROM Customer LIMIT 200 OFFSET 10000\", 200),\n]\n\n\nPROHIBITED = [\n    (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"UPDATE Customer SET Country = 'x'\", \"STATEMENT\"),\n    (\"INSERT INTO Customer(CustomerId) VALUES(1)\", \"STATEMENT\"),\n    (\"DROP TABLE Customer\", \"STATEMENT\"),\n    (\"CREATE TABLE example(id INTEGER)\", \"STATEMENT\"),\n    (\"SELECT Country FROM Customer; DELETE FROM Customer\", \"STATEMENT\"),\n    (\"PRAGMA table_info(Customer)\", None),\n    (\"ATTACH DATABASE 'private.db' AS extra\", None),\n    (\"DETACH DATABASE extra\", None),\n    (\"SELECT load_extension('private.so')\", None),\n    (\"SELECT readfile('private.txt')\", None),\n    (\"SELECT writefile('private.txt', 'x')\", None),\n    (\"SELECT randomblob(1000000)\", None),\n    (\"SELECT sqlite_version()\", None),\n    (\"SELECT name FROM sqlite_schema\", \"TABLE\"),\n    (\"SELECT EmployeeId FROM Employee\", \"TABLE\"),\n    (\"SELECT Customer.Email FROM Customer\", \"COLUMN\"),\n    (\"SELECT c.Email FROM Customer AS c\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer WHERE Email = 'private'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer ORDER BY Email\", \"COLUMN\"),\n    (\"SELECT Customer.FavoriteColor FROM Customer\", \"COLUMN\"),\n    (\"SELECT x.Country FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM main.Customer\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Country FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"SELECT v.Email FROM (SELECT Email FROM Customer) AS v\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer JOIN Invoice ON Customer.CustomerId=Invoice.CustomerId\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer NATURAL JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Invoice USING(CustomerId)\", None),\n    (\"SELECT * FROM Customer\", \"WILDCARD\"),\n    (\"SELECT c.* FROM Customer c\", None),\n    (\"WITH Customer AS (SELECT CustomerId FROM Customer) SELECT Customer.CustomerId FROM Customer\", \"CTE\"),\n    (\"WITH RECURSIVE x AS (SELECT 1 AS n) SELECT x.n FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x(a) AS (SELECT CustomerId FROM Customer) SELECT x.a FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT 1 AS a, 2 AS a) SELECT x.a FROM x\", \"CTE\"),\n    (\"SELECT Country FROM Customer UNION SELECT BillingCountry FROM Invoice\", \"STATEMENT\"),\n    (\"SELECT c.Country FROM Customer c WHERE EXISTS(SELECT InvoiceId FROM Invoice i WHERE i.CustomerId=c.CustomerId)\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer JOIN Invoice ON 1=1 JOIN Genre\", None),\n    (\"SELECT FROM Customer\", None),\n    (\"SELECT ( FROM Customer\", None),\n    (\"SELECT Country FROM Customer LIMIT -1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 1 + 1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 10 OFFSET 10001\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT '20'\", \"LIMIT\"),\n    (\"SELECT Country AS Email FROM Customer WHERE Email = 'x'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer -- private marker\", \"COMMENT\"),\n    (\"SELECT rowid FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer WHERE CustomerId = ?\", None),\n    (\"\", \"INPUT\"),\n",
      "highlight": [
        [
          90,
          92
        ]
      ],
      "goal": "Add missing, oversized and unsupported parameters",
      "mentor": [
        "Close the prohibited list with an unknown row identifier, an unapproved positional parameter and an empty query. Bound input size and nesting in separate explicit tests."
      ],
      "check": "Is SQLite rowid implicitly authorized?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:84"
    },
    {
      "id": 85,
      "title": "Test implicit joins and restricted nested expressions",
      "phase": "Verify validator boundaries",
      "path": "tests/test_validator.py",
      "snapshot": "import sqlite3\nfrom dataclasses import replace\n\nimport pytest\nimport sqlglot\nfrom sqlglot import exp\n\nimport sql_validator.validator as validator\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\nVALID = [\n    (\"SELECT Country FROM Customer\", 200),\n    (\"SELECT C.COUNTRY FROM CUSTOMER AS C\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 500\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 3 OFFSET 2\", 3),\n    (\"SELECT CustomerId FROM Customer LIMIT 0\", 0),\n    (\"SELECT COUNT(*) AS total FROM Customer\", 200),\n    (\"SELECT Country FROM Customer WHERE Country = 'a;b';\", 200),\n    (\"SELECT c.Country, i.InvoiceId FROM Customer c JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"WITH counts AS (SELECT CustomerId, COUNT(InvoiceId) AS n FROM Invoice GROUP BY CustomerId) SELECT counts.n FROM counts ORDER BY counts.n LIMIT 800\", 200),\n    (\"WITH a AS (SELECT CustomerId FROM Customer), b AS (SELECT a.CustomerId FROM a) SELECT b.CustomerId FROM b\", 200),\n    (\"SELECT v.Country FROM (SELECT Country FROM Customer LIMIT 25) AS v\", 200),\n    (\"SELECT Country AS label FROM Customer ORDER BY label\", 200),\n    (\"SELECT Country FROM Customer WHERE CustomerId IN (SELECT CustomerId FROM Invoice)\", 200),\n    (\"SELECT SUM(CAST(ROUND(UnitPrice * 100) AS INTEGER) * Quantity) AS cents FROM InvoiceLine\", 200),\n    (\"SELECT date(InvoiceDate, 'start of year', '-1 year') FROM Invoice\", 200),\n    (\"SELECT 1 AS one\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 9223372036854775807\", 200),\n    (\"SELECT CAST(CustomerId AS REAL), CAST(CustomerId AS TEXT) FROM Customer\", 200),\n    (\"SELECT c.Country FROM Customer c LEFT JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"SELECT COALESCE(Country, 'unknown') FROM Customer LIMIT 200 OFFSET 10000\", 200),\n]\n\n\nPROHIBITED = [\n    (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"UPDATE Customer SET Country = 'x'\", \"STATEMENT\"),\n    (\"INSERT INTO Customer(CustomerId) VALUES(1)\", \"STATEMENT\"),\n    (\"DROP TABLE Customer\", \"STATEMENT\"),\n    (\"CREATE TABLE example(id INTEGER)\", \"STATEMENT\"),\n    (\"SELECT Country FROM Customer; DELETE FROM Customer\", \"STATEMENT\"),\n    (\"PRAGMA table_info(Customer)\", None),\n    (\"ATTACH DATABASE 'private.db' AS extra\", None),\n    (\"DETACH DATABASE extra\", None),\n    (\"SELECT load_extension('private.so')\", None),\n    (\"SELECT readfile('private.txt')\", None),\n    (\"SELECT writefile('private.txt', 'x')\", None),\n    (\"SELECT randomblob(1000000)\", None),\n    (\"SELECT sqlite_version()\", None),\n    (\"SELECT name FROM sqlite_schema\", \"TABLE\"),\n    (\"SELECT EmployeeId FROM Employee\", \"TABLE\"),\n    (\"SELECT Customer.Email FROM Customer\", \"COLUMN\"),\n    (\"SELECT c.Email FROM Customer AS c\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer WHERE Email = 'private'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer ORDER BY Email\", \"COLUMN\"),\n    (\"SELECT Customer.FavoriteColor FROM Customer\", \"COLUMN\"),\n    (\"SELECT x.Country FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM main.Customer\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Country FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"SELECT v.Email FROM (SELECT Email FROM Customer) AS v\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer JOIN Invoice ON Customer.CustomerId=Invoice.CustomerId\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer NATURAL JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Invoice USING(CustomerId)\", None),\n    (\"SELECT * FROM Customer\", \"WILDCARD\"),\n    (\"SELECT c.* FROM Customer c\", None),\n    (\"WITH Customer AS (SELECT CustomerId FROM Customer) SELECT Customer.CustomerId FROM Customer\", \"CTE\"),\n    (\"WITH RECURSIVE x AS (SELECT 1 AS n) SELECT x.n FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x(a) AS (SELECT CustomerId FROM Customer) SELECT x.a FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT 1 AS a, 2 AS a) SELECT x.a FROM x\", \"CTE\"),\n    (\"SELECT Country FROM Customer UNION SELECT BillingCountry FROM Invoice\", \"STATEMENT\"),\n    (\"SELECT c.Country FROM Customer c WHERE EXISTS(SELECT InvoiceId FROM Invoice i WHERE i.CustomerId=c.CustomerId)\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer JOIN Invoice ON 1=1 JOIN Genre\", None),\n    (\"SELECT FROM Customer\", None),\n    (\"SELECT ( FROM Customer\", None),\n    (\"SELECT Country FROM Customer LIMIT -1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 1 + 1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 10 OFFSET 10001\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT '20'\", \"LIMIT\"),\n    (\"SELECT Country AS Email FROM Customer WHERE Email = 'x'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer -- private marker\", \"COMMENT\"),\n    (\"SELECT rowid FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer WHERE CustomerId = ?\", None),\n    (\"\", \"INPUT\"),\n    (\"SELECT Country FROM Customer JOIN Genre\", \"JOIN\"),\n    (\"SELECT Country FROM Customer CROSS JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Genre ON TRUE\", \"JOIN\"),\n    (\"SELECT Country FROM Customer GROUP BY Email\", \"COLUMN\"),\n    (\"SELECT COUNT(CustomerId) FROM Customer HAVING MAX(Email) IS NOT NULL\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT 1\", \"COLUMN\"),\n    (\"SELECT name FROM pragma_table_info('Customer')\", None),\n]\n",
      "highlight": [
        [
          93,
          100
        ]
      ],
      "goal": "Test implicit joins and restricted nested expressions",
      "mentor": [
        "Add targeted regressions for parser normalization of bare JOINs and restricted references that appear outside the projection. Every one of these inputs must fail closed."
      ],
      "check": "Why inspect expressions outside the SELECT list?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:85"
    },
    {
      "id": 86,
      "title": "Run all approved cases through both parser passes",
      "phase": "Verify validator boundaries",
      "path": "tests/test_validator.py",
      "snapshot": "import sqlite3\nfrom dataclasses import replace\n\nimport pytest\nimport sqlglot\nfrom sqlglot import exp\n\nimport sql_validator.validator as validator\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\nVALID = [\n    (\"SELECT Country FROM Customer\", 200),\n    (\"SELECT C.COUNTRY FROM CUSTOMER AS C\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 500\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 3 OFFSET 2\", 3),\n    (\"SELECT CustomerId FROM Customer LIMIT 0\", 0),\n    (\"SELECT COUNT(*) AS total FROM Customer\", 200),\n    (\"SELECT Country FROM Customer WHERE Country = 'a;b';\", 200),\n    (\"SELECT c.Country, i.InvoiceId FROM Customer c JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"WITH counts AS (SELECT CustomerId, COUNT(InvoiceId) AS n FROM Invoice GROUP BY CustomerId) SELECT counts.n FROM counts ORDER BY counts.n LIMIT 800\", 200),\n    (\"WITH a AS (SELECT CustomerId FROM Customer), b AS (SELECT a.CustomerId FROM a) SELECT b.CustomerId FROM b\", 200),\n    (\"SELECT v.Country FROM (SELECT Country FROM Customer LIMIT 25) AS v\", 200),\n    (\"SELECT Country AS label FROM Customer ORDER BY label\", 200),\n    (\"SELECT Country FROM Customer WHERE CustomerId IN (SELECT CustomerId FROM Invoice)\", 200),\n    (\"SELECT SUM(CAST(ROUND(UnitPrice * 100) AS INTEGER) * Quantity) AS cents FROM InvoiceLine\", 200),\n    (\"SELECT date(InvoiceDate, 'start of year', '-1 year') FROM Invoice\", 200),\n    (\"SELECT 1 AS one\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 9223372036854775807\", 200),\n    (\"SELECT CAST(CustomerId AS REAL), CAST(CustomerId AS TEXT) FROM Customer\", 200),\n    (\"SELECT c.Country FROM Customer c LEFT JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"SELECT COALESCE(Country, 'unknown') FROM Customer LIMIT 200 OFFSET 10000\", 200),\n]\n\n\nPROHIBITED = [\n    (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"UPDATE Customer SET Country = 'x'\", \"STATEMENT\"),\n    (\"INSERT INTO Customer(CustomerId) VALUES(1)\", \"STATEMENT\"),\n    (\"DROP TABLE Customer\", \"STATEMENT\"),\n    (\"CREATE TABLE example(id INTEGER)\", \"STATEMENT\"),\n    (\"SELECT Country FROM Customer; DELETE FROM Customer\", \"STATEMENT\"),\n    (\"PRAGMA table_info(Customer)\", None),\n    (\"ATTACH DATABASE 'private.db' AS extra\", None),\n    (\"DETACH DATABASE extra\", None),\n    (\"SELECT load_extension('private.so')\", None),\n    (\"SELECT readfile('private.txt')\", None),\n    (\"SELECT writefile('private.txt', 'x')\", None),\n    (\"SELECT randomblob(1000000)\", None),\n    (\"SELECT sqlite_version()\", None),\n    (\"SELECT name FROM sqlite_schema\", \"TABLE\"),\n    (\"SELECT EmployeeId FROM Employee\", \"TABLE\"),\n    (\"SELECT Customer.Email FROM Customer\", \"COLUMN\"),\n    (\"SELECT c.Email FROM Customer AS c\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer WHERE Email = 'private'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer ORDER BY Email\", \"COLUMN\"),\n    (\"SELECT Customer.FavoriteColor FROM Customer\", \"COLUMN\"),\n    (\"SELECT x.Country FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM main.Customer\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Country FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"SELECT v.Email FROM (SELECT Email FROM Customer) AS v\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer JOIN Invoice ON Customer.CustomerId=Invoice.CustomerId\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer NATURAL JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Invoice USING(CustomerId)\", None),\n    (\"SELECT * FROM Customer\", \"WILDCARD\"),\n    (\"SELECT c.* FROM Customer c\", None),\n    (\"WITH Customer AS (SELECT CustomerId FROM Customer) SELECT Customer.CustomerId FROM Customer\", \"CTE\"),\n    (\"WITH RECURSIVE x AS (SELECT 1 AS n) SELECT x.n FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x(a) AS (SELECT CustomerId FROM Customer) SELECT x.a FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT 1 AS a, 2 AS a) SELECT x.a FROM x\", \"CTE\"),\n    (\"SELECT Country FROM Customer UNION SELECT BillingCountry FROM Invoice\", \"STATEMENT\"),\n    (\"SELECT c.Country FROM Customer c WHERE EXISTS(SELECT InvoiceId FROM Invoice i WHERE i.CustomerId=c.CustomerId)\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer JOIN Invoice ON 1=1 JOIN Genre\", None),\n    (\"SELECT FROM Customer\", None),\n    (\"SELECT ( FROM Customer\", None),\n    (\"SELECT Country FROM Customer LIMIT -1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 1 + 1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 10 OFFSET 10001\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT '20'\", \"LIMIT\"),\n    (\"SELECT Country AS Email FROM Customer WHERE Email = 'x'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer -- private marker\", \"COMMENT\"),\n    (\"SELECT rowid FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer WHERE CustomerId = ?\", None),\n    (\"\", \"INPUT\"),\n    (\"SELECT Country FROM Customer JOIN Genre\", \"JOIN\"),\n    (\"SELECT Country FROM Customer CROSS JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Genre ON TRUE\", \"JOIN\"),\n    (\"SELECT Country FROM Customer GROUP BY Email\", \"COLUMN\"),\n    (\"SELECT COUNT(CustomerId) FROM Customer HAVING MAX(Email) IS NOT NULL\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT 1\", \"COLUMN\"),\n    (\"SELECT name FROM pragma_table_info('Customer')\", None),\n]\n\n\n@pytest.mark.parametrize(\"sql,limit\", VALID)\ndef test_valid(sql, limit):\n    result = validate_sql(sql)\n    assert result.allowed and result.code == \"OK\" and result.limit == limit\n    tree = sqlglot.parse_one(result.sql, read=\"sqlite\")\n    assert type(tree) is exp.Select\n    assert int(tree.args[\"limit\"].expression.this) == limit\n    assert validate_sql(result.sql) == result\n",
      "highlight": [
        [
          103,
          110
        ]
      ],
      "goal": "Run all approved cases through both parser passes",
      "mentor": [
        "Parameterize valid cases so pytest reports each separately. Inspect the actual returned SQLite AST, verify its outer integer limit and check the validator's canonical output remains stable."
      ],
      "check": "What should validating approved canonical SQL again return?",
      "links": [
        62
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:86"
    },
    {
      "id": 87,
      "title": "Require every prohibited case to fail closed",
      "phase": "Verify validator boundaries",
      "path": "tests/test_validator.py",
      "snapshot": "import sqlite3\nfrom dataclasses import replace\n\nimport pytest\nimport sqlglot\nfrom sqlglot import exp\n\nimport sql_validator.validator as validator\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\nVALID = [\n    (\"SELECT Country FROM Customer\", 200),\n    (\"SELECT C.COUNTRY FROM CUSTOMER AS C\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 500\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 3 OFFSET 2\", 3),\n    (\"SELECT CustomerId FROM Customer LIMIT 0\", 0),\n    (\"SELECT COUNT(*) AS total FROM Customer\", 200),\n    (\"SELECT Country FROM Customer WHERE Country = 'a;b';\", 200),\n    (\"SELECT c.Country, i.InvoiceId FROM Customer c JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"WITH counts AS (SELECT CustomerId, COUNT(InvoiceId) AS n FROM Invoice GROUP BY CustomerId) SELECT counts.n FROM counts ORDER BY counts.n LIMIT 800\", 200),\n    (\"WITH a AS (SELECT CustomerId FROM Customer), b AS (SELECT a.CustomerId FROM a) SELECT b.CustomerId FROM b\", 200),\n    (\"SELECT v.Country FROM (SELECT Country FROM Customer LIMIT 25) AS v\", 200),\n    (\"SELECT Country AS label FROM Customer ORDER BY label\", 200),\n    (\"SELECT Country FROM Customer WHERE CustomerId IN (SELECT CustomerId FROM Invoice)\", 200),\n    (\"SELECT SUM(CAST(ROUND(UnitPrice * 100) AS INTEGER) * Quantity) AS cents FROM InvoiceLine\", 200),\n    (\"SELECT date(InvoiceDate, 'start of year', '-1 year') FROM Invoice\", 200),\n    (\"SELECT 1 AS one\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 9223372036854775807\", 200),\n    (\"SELECT CAST(CustomerId AS REAL), CAST(CustomerId AS TEXT) FROM Customer\", 200),\n    (\"SELECT c.Country FROM Customer c LEFT JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"SELECT COALESCE(Country, 'unknown') FROM Customer LIMIT 200 OFFSET 10000\", 200),\n]\n\n\nPROHIBITED = [\n    (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"UPDATE Customer SET Country = 'x'\", \"STATEMENT\"),\n    (\"INSERT INTO Customer(CustomerId) VALUES(1)\", \"STATEMENT\"),\n    (\"DROP TABLE Customer\", \"STATEMENT\"),\n    (\"CREATE TABLE example(id INTEGER)\", \"STATEMENT\"),\n    (\"SELECT Country FROM Customer; DELETE FROM Customer\", \"STATEMENT\"),\n    (\"PRAGMA table_info(Customer)\", None),\n    (\"ATTACH DATABASE 'private.db' AS extra\", None),\n    (\"DETACH DATABASE extra\", None),\n    (\"SELECT load_extension('private.so')\", None),\n    (\"SELECT readfile('private.txt')\", None),\n    (\"SELECT writefile('private.txt', 'x')\", None),\n    (\"SELECT randomblob(1000000)\", None),\n    (\"SELECT sqlite_version()\", None),\n    (\"SELECT name FROM sqlite_schema\", \"TABLE\"),\n    (\"SELECT EmployeeId FROM Employee\", \"TABLE\"),\n    (\"SELECT Customer.Email FROM Customer\", \"COLUMN\"),\n    (\"SELECT c.Email FROM Customer AS c\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer WHERE Email = 'private'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer ORDER BY Email\", \"COLUMN\"),\n    (\"SELECT Customer.FavoriteColor FROM Customer\", \"COLUMN\"),\n    (\"SELECT x.Country FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM main.Customer\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Country FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"SELECT v.Email FROM (SELECT Email FROM Customer) AS v\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer JOIN Invoice ON Customer.CustomerId=Invoice.CustomerId\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer NATURAL JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Invoice USING(CustomerId)\", None),\n    (\"SELECT * FROM Customer\", \"WILDCARD\"),\n    (\"SELECT c.* FROM Customer c\", None),\n    (\"WITH Customer AS (SELECT CustomerId FROM Customer) SELECT Customer.CustomerId FROM Customer\", \"CTE\"),\n    (\"WITH RECURSIVE x AS (SELECT 1 AS n) SELECT x.n FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x(a) AS (SELECT CustomerId FROM Customer) SELECT x.a FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT 1 AS a, 2 AS a) SELECT x.a FROM x\", \"CTE\"),\n    (\"SELECT Country FROM Customer UNION SELECT BillingCountry FROM Invoice\", \"STATEMENT\"),\n    (\"SELECT c.Country FROM Customer c WHERE EXISTS(SELECT InvoiceId FROM Invoice i WHERE i.CustomerId=c.CustomerId)\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer JOIN Invoice ON 1=1 JOIN Genre\", None),\n    (\"SELECT FROM Customer\", None),\n    (\"SELECT ( FROM Customer\", None),\n    (\"SELECT Country FROM Customer LIMIT -1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 1 + 1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 10 OFFSET 10001\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT '20'\", \"LIMIT\"),\n    (\"SELECT Country AS Email FROM Customer WHERE Email = 'x'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer -- private marker\", \"COMMENT\"),\n    (\"SELECT rowid FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer WHERE CustomerId = ?\", None),\n    (\"\", \"INPUT\"),\n    (\"SELECT Country FROM Customer JOIN Genre\", \"JOIN\"),\n    (\"SELECT Country FROM Customer CROSS JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Genre ON TRUE\", \"JOIN\"),\n    (\"SELECT Country FROM Customer GROUP BY Email\", \"COLUMN\"),\n    (\"SELECT COUNT(CustomerId) FROM Customer HAVING MAX(Email) IS NOT NULL\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT 1\", \"COLUMN\"),\n    (\"SELECT name FROM pragma_table_info('Customer')\", None),\n]\n\n\n@pytest.mark.parametrize(\"sql,limit\", VALID)\ndef test_valid(sql, limit):\n    result = validate_sql(sql)\n    assert result.allowed and result.code == \"OK\" and result.limit == limit\n    tree = sqlglot.parse_one(result.sql, read=\"sqlite\")\n    assert type(tree) is exp.Select\n    assert int(tree.args[\"limit\"].expression.this) == limit\n    assert validate_sql(result.sql) == result\n\n\n@pytest.mark.parametrize(\"sql,code\", PROHIBITED)\ndef test_denied(sql, code):\n    result = validate_sql(sql)\n    assert not result.allowed and result.sql is None\n    assert result.tables == () and result.limit is None\n    assert result.code != \"OK\" and result.message\n    if code:\n        assert result.code == code\n",
      "highlight": [
        [
          113,
          120
        ]
      ],
      "goal": "Require every prohibited case to fail closed",
      "mentor": [
        "Run each disallowed input separately and inspect the result contract. A denied query must have null SQL, no approved table list and no claimed row limit."
      ],
      "check": "What must every prohibited input return?",
      "links": [
        38
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:87"
    },
    {
      "id": 88,
      "title": "Exercise explicit per-request table narrowing",
      "phase": "Verify validator boundaries",
      "path": "tests/test_validator.py",
      "snapshot": "import sqlite3\nfrom dataclasses import replace\n\nimport pytest\nimport sqlglot\nfrom sqlglot import exp\n\nimport sql_validator.validator as validator\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\nVALID = [\n    (\"SELECT Country FROM Customer\", 200),\n    (\"SELECT C.COUNTRY FROM CUSTOMER AS C\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 500\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 3 OFFSET 2\", 3),\n    (\"SELECT CustomerId FROM Customer LIMIT 0\", 0),\n    (\"SELECT COUNT(*) AS total FROM Customer\", 200),\n    (\"SELECT Country FROM Customer WHERE Country = 'a;b';\", 200),\n    (\"SELECT c.Country, i.InvoiceId FROM Customer c JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"WITH counts AS (SELECT CustomerId, COUNT(InvoiceId) AS n FROM Invoice GROUP BY CustomerId) SELECT counts.n FROM counts ORDER BY counts.n LIMIT 800\", 200),\n    (\"WITH a AS (SELECT CustomerId FROM Customer), b AS (SELECT a.CustomerId FROM a) SELECT b.CustomerId FROM b\", 200),\n    (\"SELECT v.Country FROM (SELECT Country FROM Customer LIMIT 25) AS v\", 200),\n    (\"SELECT Country AS label FROM Customer ORDER BY label\", 200),\n    (\"SELECT Country FROM Customer WHERE CustomerId IN (SELECT CustomerId FROM Invoice)\", 200),\n    (\"SELECT SUM(CAST(ROUND(UnitPrice * 100) AS INTEGER) * Quantity) AS cents FROM InvoiceLine\", 200),\n    (\"SELECT date(InvoiceDate, 'start of year', '-1 year') FROM Invoice\", 200),\n    (\"SELECT 1 AS one\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 9223372036854775807\", 200),\n    (\"SELECT CAST(CustomerId AS REAL), CAST(CustomerId AS TEXT) FROM Customer\", 200),\n    (\"SELECT c.Country FROM Customer c LEFT JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"SELECT COALESCE(Country, 'unknown') FROM Customer LIMIT 200 OFFSET 10000\", 200),\n]\n\n\nPROHIBITED = [\n    (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"UPDATE Customer SET Country = 'x'\", \"STATEMENT\"),\n    (\"INSERT INTO Customer(CustomerId) VALUES(1)\", \"STATEMENT\"),\n    (\"DROP TABLE Customer\", \"STATEMENT\"),\n    (\"CREATE TABLE example(id INTEGER)\", \"STATEMENT\"),\n    (\"SELECT Country FROM Customer; DELETE FROM Customer\", \"STATEMENT\"),\n    (\"PRAGMA table_info(Customer)\", None),\n    (\"ATTACH DATABASE 'private.db' AS extra\", None),\n    (\"DETACH DATABASE extra\", None),\n    (\"SELECT load_extension('private.so')\", None),\n    (\"SELECT readfile('private.txt')\", None),\n    (\"SELECT writefile('private.txt', 'x')\", None),\n    (\"SELECT randomblob(1000000)\", None),\n    (\"SELECT sqlite_version()\", None),\n    (\"SELECT name FROM sqlite_schema\", \"TABLE\"),\n    (\"SELECT EmployeeId FROM Employee\", \"TABLE\"),\n    (\"SELECT Customer.Email FROM Customer\", \"COLUMN\"),\n    (\"SELECT c.Email FROM Customer AS c\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer WHERE Email = 'private'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer ORDER BY Email\", \"COLUMN\"),\n    (\"SELECT Customer.FavoriteColor FROM Customer\", \"COLUMN\"),\n    (\"SELECT x.Country FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM main.Customer\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Country FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"SELECT v.Email FROM (SELECT Email FROM Customer) AS v\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer JOIN Invoice ON Customer.CustomerId=Invoice.CustomerId\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer NATURAL JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Invoice USING(CustomerId)\", None),\n    (\"SELECT * FROM Customer\", \"WILDCARD\"),\n    (\"SELECT c.* FROM Customer c\", None),\n    (\"WITH Customer AS (SELECT CustomerId FROM Customer) SELECT Customer.CustomerId FROM Customer\", \"CTE\"),\n    (\"WITH RECURSIVE x AS (SELECT 1 AS n) SELECT x.n FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x(a) AS (SELECT CustomerId FROM Customer) SELECT x.a FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT 1 AS a, 2 AS a) SELECT x.a FROM x\", \"CTE\"),\n    (\"SELECT Country FROM Customer UNION SELECT BillingCountry FROM Invoice\", \"STATEMENT\"),\n    (\"SELECT c.Country FROM Customer c WHERE EXISTS(SELECT InvoiceId FROM Invoice i WHERE i.CustomerId=c.CustomerId)\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer JOIN Invoice ON 1=1 JOIN Genre\", None),\n    (\"SELECT FROM Customer\", None),\n    (\"SELECT ( FROM Customer\", None),\n    (\"SELECT Country FROM Customer LIMIT -1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 1 + 1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 10 OFFSET 10001\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT '20'\", \"LIMIT\"),\n    (\"SELECT Country AS Email FROM Customer WHERE Email = 'x'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer -- private marker\", \"COMMENT\"),\n    (\"SELECT rowid FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer WHERE CustomerId = ?\", None),\n    (\"\", \"INPUT\"),\n    (\"SELECT Country FROM Customer JOIN Genre\", \"JOIN\"),\n    (\"SELECT Country FROM Customer CROSS JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Genre ON TRUE\", \"JOIN\"),\n    (\"SELECT Country FROM Customer GROUP BY Email\", \"COLUMN\"),\n    (\"SELECT COUNT(CustomerId) FROM Customer HAVING MAX(Email) IS NOT NULL\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT 1\", \"COLUMN\"),\n    (\"SELECT name FROM pragma_table_info('Customer')\", None),\n]\n\n\n@pytest.mark.parametrize(\"sql,limit\", VALID)\ndef test_valid(sql, limit):\n    result = validate_sql(sql)\n    assert result.allowed and result.code == \"OK\" and result.limit == limit\n    tree = sqlglot.parse_one(result.sql, read=\"sqlite\")\n    assert type(tree) is exp.Select\n    assert int(tree.args[\"limit\"].expression.this) == limit\n    assert validate_sql(result.sql) == result\n\n\n@pytest.mark.parametrize(\"sql,code\", PROHIBITED)\ndef test_denied(sql, code):\n    result = validate_sql(sql)\n    assert not result.allowed and result.sql is None\n    assert result.tables == () and result.limit is None\n    assert result.code != \"OK\" and result.message\n    if code:\n        assert result.code == code\n\n\ndef test_selected_policy():\n    assert validate_sql(\"SELECT InvoiceId FROM Invoice\", (\"Invoice\",)).allowed\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Invoice\",)).code == \"TABLE\"\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Employee\",)).code == \"POLICY\"\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Customer\", \"CUSTOMER\")).code == \"POLICY\"\n    assert validate_sql(\"SELECT Country FROM Customer\", ()).code == \"TABLE\"\n",
      "highlight": [
        [
          123,
          128
        ]
      ],
      "goal": "Exercise explicit per-request table narrowing",
      "mentor": [
        "Validate a qualified approved query with its trusted table selection. Check that a different allowed global table, unauthorized table expansion and malformed duplicate selection all fail."
      ],
      "check": "Does a globally approved table always pass per-request validation?",
      "links": [
        20
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:88"
    },
    {
      "id": 89,
      "title": "Inspect emitted source qualification and table provenance",
      "phase": "Verify validator boundaries",
      "path": "tests/test_validator.py",
      "snapshot": "import sqlite3\nfrom dataclasses import replace\n\nimport pytest\nimport sqlglot\nfrom sqlglot import exp\n\nimport sql_validator.validator as validator\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\nVALID = [\n    (\"SELECT Country FROM Customer\", 200),\n    (\"SELECT C.COUNTRY FROM CUSTOMER AS C\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 500\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 3 OFFSET 2\", 3),\n    (\"SELECT CustomerId FROM Customer LIMIT 0\", 0),\n    (\"SELECT COUNT(*) AS total FROM Customer\", 200),\n    (\"SELECT Country FROM Customer WHERE Country = 'a;b';\", 200),\n    (\"SELECT c.Country, i.InvoiceId FROM Customer c JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"WITH counts AS (SELECT CustomerId, COUNT(InvoiceId) AS n FROM Invoice GROUP BY CustomerId) SELECT counts.n FROM counts ORDER BY counts.n LIMIT 800\", 200),\n    (\"WITH a AS (SELECT CustomerId FROM Customer), b AS (SELECT a.CustomerId FROM a) SELECT b.CustomerId FROM b\", 200),\n    (\"SELECT v.Country FROM (SELECT Country FROM Customer LIMIT 25) AS v\", 200),\n    (\"SELECT Country AS label FROM Customer ORDER BY label\", 200),\n    (\"SELECT Country FROM Customer WHERE CustomerId IN (SELECT CustomerId FROM Invoice)\", 200),\n    (\"SELECT SUM(CAST(ROUND(UnitPrice * 100) AS INTEGER) * Quantity) AS cents FROM InvoiceLine\", 200),\n    (\"SELECT date(InvoiceDate, 'start of year', '-1 year') FROM Invoice\", 200),\n    (\"SELECT 1 AS one\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 9223372036854775807\", 200),\n    (\"SELECT CAST(CustomerId AS REAL), CAST(CustomerId AS TEXT) FROM Customer\", 200),\n    (\"SELECT c.Country FROM Customer c LEFT JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"SELECT COALESCE(Country, 'unknown') FROM Customer LIMIT 200 OFFSET 10000\", 200),\n]\n\n\nPROHIBITED = [\n    (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"UPDATE Customer SET Country = 'x'\", \"STATEMENT\"),\n    (\"INSERT INTO Customer(CustomerId) VALUES(1)\", \"STATEMENT\"),\n    (\"DROP TABLE Customer\", \"STATEMENT\"),\n    (\"CREATE TABLE example(id INTEGER)\", \"STATEMENT\"),\n    (\"SELECT Country FROM Customer; DELETE FROM Customer\", \"STATEMENT\"),\n    (\"PRAGMA table_info(Customer)\", None),\n    (\"ATTACH DATABASE 'private.db' AS extra\", None),\n    (\"DETACH DATABASE extra\", None),\n    (\"SELECT load_extension('private.so')\", None),\n    (\"SELECT readfile('private.txt')\", None),\n    (\"SELECT writefile('private.txt', 'x')\", None),\n    (\"SELECT randomblob(1000000)\", None),\n    (\"SELECT sqlite_version()\", None),\n    (\"SELECT name FROM sqlite_schema\", \"TABLE\"),\n    (\"SELECT EmployeeId FROM Employee\", \"TABLE\"),\n    (\"SELECT Customer.Email FROM Customer\", \"COLUMN\"),\n    (\"SELECT c.Email FROM Customer AS c\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer WHERE Email = 'private'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer ORDER BY Email\", \"COLUMN\"),\n    (\"SELECT Customer.FavoriteColor FROM Customer\", \"COLUMN\"),\n    (\"SELECT x.Country FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM main.Customer\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Country FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"SELECT v.Email FROM (SELECT Email FROM Customer) AS v\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer JOIN Invoice ON Customer.CustomerId=Invoice.CustomerId\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer NATURAL JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Invoice USING(CustomerId)\", None),\n    (\"SELECT * FROM Customer\", \"WILDCARD\"),\n    (\"SELECT c.* FROM Customer c\", None),\n    (\"WITH Customer AS (SELECT CustomerId FROM Customer) SELECT Customer.CustomerId FROM Customer\", \"CTE\"),\n    (\"WITH RECURSIVE x AS (SELECT 1 AS n) SELECT x.n FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x(a) AS (SELECT CustomerId FROM Customer) SELECT x.a FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT 1 AS a, 2 AS a) SELECT x.a FROM x\", \"CTE\"),\n    (\"SELECT Country FROM Customer UNION SELECT BillingCountry FROM Invoice\", \"STATEMENT\"),\n    (\"SELECT c.Country FROM Customer c WHERE EXISTS(SELECT InvoiceId FROM Invoice i WHERE i.CustomerId=c.CustomerId)\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer JOIN Invoice ON 1=1 JOIN Genre\", None),\n    (\"SELECT FROM Customer\", None),\n    (\"SELECT ( FROM Customer\", None),\n    (\"SELECT Country FROM Customer LIMIT -1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 1 + 1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 10 OFFSET 10001\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT '20'\", \"LIMIT\"),\n    (\"SELECT Country AS Email FROM Customer WHERE Email = 'x'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer -- private marker\", \"COMMENT\"),\n    (\"SELECT rowid FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer WHERE CustomerId = ?\", None),\n    (\"\", \"INPUT\"),\n    (\"SELECT Country FROM Customer JOIN Genre\", \"JOIN\"),\n    (\"SELECT Country FROM Customer CROSS JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Genre ON TRUE\", \"JOIN\"),\n    (\"SELECT Country FROM Customer GROUP BY Email\", \"COLUMN\"),\n    (\"SELECT COUNT(CustomerId) FROM Customer HAVING MAX(Email) IS NOT NULL\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT 1\", \"COLUMN\"),\n    (\"SELECT name FROM pragma_table_info('Customer')\", None),\n]\n\n\n@pytest.mark.parametrize(\"sql,limit\", VALID)\ndef test_valid(sql, limit):\n    result = validate_sql(sql)\n    assert result.allowed and result.code == \"OK\" and result.limit == limit\n    tree = sqlglot.parse_one(result.sql, read=\"sqlite\")\n    assert type(tree) is exp.Select\n    assert int(tree.args[\"limit\"].expression.this) == limit\n    assert validate_sql(result.sql) == result\n\n\n@pytest.mark.parametrize(\"sql,code\", PROHIBITED)\ndef test_denied(sql, code):\n    result = validate_sql(sql)\n    assert not result.allowed and result.sql is None\n    assert result.tables == () and result.limit is None\n    assert result.code != \"OK\" and result.message\n    if code:\n        assert result.code == code\n\n\ndef test_selected_policy():\n    assert validate_sql(\"SELECT InvoiceId FROM Invoice\", (\"Invoice\",)).allowed\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Invoice\",)).code == \"TABLE\"\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Employee\",)).code == \"POLICY\"\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Customer\", \"CUSTOMER\")).code == \"POLICY\"\n    assert validate_sql(\"SELECT Country FROM Customer\", ()).code == \"TABLE\"\n\n\ndef test_scope_and_limit():\n    result = validate_sql(\"WITH x AS (SELECT Country AS label FROM Customer LIMIT 4) SELECT label FROM x LIMIT 500\")\n    assert result.allowed and result.tables == (\"Customer\",)\n    assert '\"customer\".\"country\"' in result.sql and '\"x\".\"label\"' in result.sql\n    tree = sqlglot.parse_one(result.sql, read=\"sqlite\")\n    assert sorted(int(n.expression.this) for n in tree.find_all(exp.Limit)) == [4, 200]\n",
      "highlight": [
        [
          131,
          136
        ]
      ],
      "goal": "Inspect emitted source qualification and table provenance",
      "mentor": [
        "Check exact canonical source qualification on a derived result and the physical table list, not the CTE's local alias. Verify nested limits survive the outer rewrite."
      ],
      "check": "Why return physical names instead of CTE names?",
      "links": [
        56
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:89"
    },
    {
      "id": 90,
      "title": "Prove denials do not disclose submitted text",
      "phase": "Verify validator boundaries",
      "path": "tests/test_validator.py",
      "snapshot": "import sqlite3\nfrom dataclasses import replace\n\nimport pytest\nimport sqlglot\nfrom sqlglot import exp\n\nimport sql_validator.validator as validator\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\nVALID = [\n    (\"SELECT Country FROM Customer\", 200),\n    (\"SELECT C.COUNTRY FROM CUSTOMER AS C\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 500\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 3 OFFSET 2\", 3),\n    (\"SELECT CustomerId FROM Customer LIMIT 0\", 0),\n    (\"SELECT COUNT(*) AS total FROM Customer\", 200),\n    (\"SELECT Country FROM Customer WHERE Country = 'a;b';\", 200),\n    (\"SELECT c.Country, i.InvoiceId FROM Customer c JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"WITH counts AS (SELECT CustomerId, COUNT(InvoiceId) AS n FROM Invoice GROUP BY CustomerId) SELECT counts.n FROM counts ORDER BY counts.n LIMIT 800\", 200),\n    (\"WITH a AS (SELECT CustomerId FROM Customer), b AS (SELECT a.CustomerId FROM a) SELECT b.CustomerId FROM b\", 200),\n    (\"SELECT v.Country FROM (SELECT Country FROM Customer LIMIT 25) AS v\", 200),\n    (\"SELECT Country AS label FROM Customer ORDER BY label\", 200),\n    (\"SELECT Country FROM Customer WHERE CustomerId IN (SELECT CustomerId FROM Invoice)\", 200),\n    (\"SELECT SUM(CAST(ROUND(UnitPrice * 100) AS INTEGER) * Quantity) AS cents FROM InvoiceLine\", 200),\n    (\"SELECT date(InvoiceDate, 'start of year', '-1 year') FROM Invoice\", 200),\n    (\"SELECT 1 AS one\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 9223372036854775807\", 200),\n    (\"SELECT CAST(CustomerId AS REAL), CAST(CustomerId AS TEXT) FROM Customer\", 200),\n    (\"SELECT c.Country FROM Customer c LEFT JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"SELECT COALESCE(Country, 'unknown') FROM Customer LIMIT 200 OFFSET 10000\", 200),\n]\n\n\nPROHIBITED = [\n    (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"UPDATE Customer SET Country = 'x'\", \"STATEMENT\"),\n    (\"INSERT INTO Customer(CustomerId) VALUES(1)\", \"STATEMENT\"),\n    (\"DROP TABLE Customer\", \"STATEMENT\"),\n    (\"CREATE TABLE example(id INTEGER)\", \"STATEMENT\"),\n    (\"SELECT Country FROM Customer; DELETE FROM Customer\", \"STATEMENT\"),\n    (\"PRAGMA table_info(Customer)\", None),\n    (\"ATTACH DATABASE 'private.db' AS extra\", None),\n    (\"DETACH DATABASE extra\", None),\n    (\"SELECT load_extension('private.so')\", None),\n    (\"SELECT readfile('private.txt')\", None),\n    (\"SELECT writefile('private.txt', 'x')\", None),\n    (\"SELECT randomblob(1000000)\", None),\n    (\"SELECT sqlite_version()\", None),\n    (\"SELECT name FROM sqlite_schema\", \"TABLE\"),\n    (\"SELECT EmployeeId FROM Employee\", \"TABLE\"),\n    (\"SELECT Customer.Email FROM Customer\", \"COLUMN\"),\n    (\"SELECT c.Email FROM Customer AS c\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer WHERE Email = 'private'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer ORDER BY Email\", \"COLUMN\"),\n    (\"SELECT Customer.FavoriteColor FROM Customer\", \"COLUMN\"),\n    (\"SELECT x.Country FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM main.Customer\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Country FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"SELECT v.Email FROM (SELECT Email FROM Customer) AS v\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer JOIN Invoice ON Customer.CustomerId=Invoice.CustomerId\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer NATURAL JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Invoice USING(CustomerId)\", None),\n    (\"SELECT * FROM Customer\", \"WILDCARD\"),\n    (\"SELECT c.* FROM Customer c\", None),\n    (\"WITH Customer AS (SELECT CustomerId FROM Customer) SELECT Customer.CustomerId FROM Customer\", \"CTE\"),\n    (\"WITH RECURSIVE x AS (SELECT 1 AS n) SELECT x.n FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x(a) AS (SELECT CustomerId FROM Customer) SELECT x.a FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT 1 AS a, 2 AS a) SELECT x.a FROM x\", \"CTE\"),\n    (\"SELECT Country FROM Customer UNION SELECT BillingCountry FROM Invoice\", \"STATEMENT\"),\n    (\"SELECT c.Country FROM Customer c WHERE EXISTS(SELECT InvoiceId FROM Invoice i WHERE i.CustomerId=c.CustomerId)\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer JOIN Invoice ON 1=1 JOIN Genre\", None),\n    (\"SELECT FROM Customer\", None),\n    (\"SELECT ( FROM Customer\", None),\n    (\"SELECT Country FROM Customer LIMIT -1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 1 + 1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 10 OFFSET 10001\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT '20'\", \"LIMIT\"),\n    (\"SELECT Country AS Email FROM Customer WHERE Email = 'x'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer -- private marker\", \"COMMENT\"),\n    (\"SELECT rowid FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer WHERE CustomerId = ?\", None),\n    (\"\", \"INPUT\"),\n    (\"SELECT Country FROM Customer JOIN Genre\", \"JOIN\"),\n    (\"SELECT Country FROM Customer CROSS JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Genre ON TRUE\", \"JOIN\"),\n    (\"SELECT Country FROM Customer GROUP BY Email\", \"COLUMN\"),\n    (\"SELECT COUNT(CustomerId) FROM Customer HAVING MAX(Email) IS NOT NULL\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT 1\", \"COLUMN\"),\n    (\"SELECT name FROM pragma_table_info('Customer')\", None),\n]\n\n\n@pytest.mark.parametrize(\"sql,limit\", VALID)\ndef test_valid(sql, limit):\n    result = validate_sql(sql)\n    assert result.allowed and result.code == \"OK\" and result.limit == limit\n    tree = sqlglot.parse_one(result.sql, read=\"sqlite\")\n    assert type(tree) is exp.Select\n    assert int(tree.args[\"limit\"].expression.this) == limit\n    assert validate_sql(result.sql) == result\n\n\n@pytest.mark.parametrize(\"sql,code\", PROHIBITED)\ndef test_denied(sql, code):\n    result = validate_sql(sql)\n    assert not result.allowed and result.sql is None\n    assert result.tables == () and result.limit is None\n    assert result.code != \"OK\" and result.message\n    if code:\n        assert result.code == code\n\n\ndef test_selected_policy():\n    assert validate_sql(\"SELECT InvoiceId FROM Invoice\", (\"Invoice\",)).allowed\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Invoice\",)).code == \"TABLE\"\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Employee\",)).code == \"POLICY\"\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Customer\", \"CUSTOMER\")).code == \"POLICY\"\n    assert validate_sql(\"SELECT Country FROM Customer\", ()).code == \"TABLE\"\n\n\ndef test_scope_and_limit():\n    result = validate_sql(\"WITH x AS (SELECT Country AS label FROM Customer LIMIT 4) SELECT label FROM x LIMIT 500\")\n    assert result.allowed and result.tables == (\"Customer\",)\n    assert '\"customer\".\"country\"' in result.sql and '\"x\".\"label\"' in result.sql\n    tree = sqlglot.parse_one(result.sql, read=\"sqlite\")\n    assert sorted(int(n.expression.this) for n in tree.find_all(exp.Limit)) == [4, 200]\n\n\ndef test_sanitized(caplog):\n    marker = \"sensitive_private_marker\"\n    for sql in (f\"EXPLAIN {marker}\", f\"SELECT Email FROM Customer WHERE Country='{marker}'\",\n                f\"SELECT ({marker}\"):\n        result = validate_sql(sql)\n        assert not result.allowed and marker not in str(result.to_dict())\n    assert marker not in caplog.text\n",
      "highlight": [
        [
          139,
          145
        ]
      ],
      "goal": "Prove denials do not disclose submitted text",
      "mentor": [
        "Use a unique marker in a malformed unsupported command and restricted query. Inspect both returned messages and captured parser logs to verify the submitted marker never leaks."
      ],
      "check": "Why avoid echoing raw parser errors?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:90"
    },
    {
      "id": 91,
      "title": "Test input and AST complexity bounds",
      "phase": "Verify validator boundaries",
      "path": "tests/test_validator.py",
      "snapshot": "import sqlite3\nfrom dataclasses import replace\n\nimport pytest\nimport sqlglot\nfrom sqlglot import exp\n\nimport sql_validator.validator as validator\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\nVALID = [\n    (\"SELECT Country FROM Customer\", 200),\n    (\"SELECT C.COUNTRY FROM CUSTOMER AS C\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 500\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 3 OFFSET 2\", 3),\n    (\"SELECT CustomerId FROM Customer LIMIT 0\", 0),\n    (\"SELECT COUNT(*) AS total FROM Customer\", 200),\n    (\"SELECT Country FROM Customer WHERE Country = 'a;b';\", 200),\n    (\"SELECT c.Country, i.InvoiceId FROM Customer c JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"WITH counts AS (SELECT CustomerId, COUNT(InvoiceId) AS n FROM Invoice GROUP BY CustomerId) SELECT counts.n FROM counts ORDER BY counts.n LIMIT 800\", 200),\n    (\"WITH a AS (SELECT CustomerId FROM Customer), b AS (SELECT a.CustomerId FROM a) SELECT b.CustomerId FROM b\", 200),\n    (\"SELECT v.Country FROM (SELECT Country FROM Customer LIMIT 25) AS v\", 200),\n    (\"SELECT Country AS label FROM Customer ORDER BY label\", 200),\n    (\"SELECT Country FROM Customer WHERE CustomerId IN (SELECT CustomerId FROM Invoice)\", 200),\n    (\"SELECT SUM(CAST(ROUND(UnitPrice * 100) AS INTEGER) * Quantity) AS cents FROM InvoiceLine\", 200),\n    (\"SELECT date(InvoiceDate, 'start of year', '-1 year') FROM Invoice\", 200),\n    (\"SELECT 1 AS one\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 9223372036854775807\", 200),\n    (\"SELECT CAST(CustomerId AS REAL), CAST(CustomerId AS TEXT) FROM Customer\", 200),\n    (\"SELECT c.Country FROM Customer c LEFT JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"SELECT COALESCE(Country, 'unknown') FROM Customer LIMIT 200 OFFSET 10000\", 200),\n]\n\n\nPROHIBITED = [\n    (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"UPDATE Customer SET Country = 'x'\", \"STATEMENT\"),\n    (\"INSERT INTO Customer(CustomerId) VALUES(1)\", \"STATEMENT\"),\n    (\"DROP TABLE Customer\", \"STATEMENT\"),\n    (\"CREATE TABLE example(id INTEGER)\", \"STATEMENT\"),\n    (\"SELECT Country FROM Customer; DELETE FROM Customer\", \"STATEMENT\"),\n    (\"PRAGMA table_info(Customer)\", None),\n    (\"ATTACH DATABASE 'private.db' AS extra\", None),\n    (\"DETACH DATABASE extra\", None),\n    (\"SELECT load_extension('private.so')\", None),\n    (\"SELECT readfile('private.txt')\", None),\n    (\"SELECT writefile('private.txt', 'x')\", None),\n    (\"SELECT randomblob(1000000)\", None),\n    (\"SELECT sqlite_version()\", None),\n    (\"SELECT name FROM sqlite_schema\", \"TABLE\"),\n    (\"SELECT EmployeeId FROM Employee\", \"TABLE\"),\n    (\"SELECT Customer.Email FROM Customer\", \"COLUMN\"),\n    (\"SELECT c.Email FROM Customer AS c\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer WHERE Email = 'private'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer ORDER BY Email\", \"COLUMN\"),\n    (\"SELECT Customer.FavoriteColor FROM Customer\", \"COLUMN\"),\n    (\"SELECT x.Country FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM main.Customer\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Country FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"SELECT v.Email FROM (SELECT Email FROM Customer) AS v\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer JOIN Invoice ON Customer.CustomerId=Invoice.CustomerId\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer NATURAL JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Invoice USING(CustomerId)\", None),\n    (\"SELECT * FROM Customer\", \"WILDCARD\"),\n    (\"SELECT c.* FROM Customer c\", None),\n    (\"WITH Customer AS (SELECT CustomerId FROM Customer) SELECT Customer.CustomerId FROM Customer\", \"CTE\"),\n    (\"WITH RECURSIVE x AS (SELECT 1 AS n) SELECT x.n FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x(a) AS (SELECT CustomerId FROM Customer) SELECT x.a FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT 1 AS a, 2 AS a) SELECT x.a FROM x\", \"CTE\"),\n    (\"SELECT Country FROM Customer UNION SELECT BillingCountry FROM Invoice\", \"STATEMENT\"),\n    (\"SELECT c.Country FROM Customer c WHERE EXISTS(SELECT InvoiceId FROM Invoice i WHERE i.CustomerId=c.CustomerId)\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer JOIN Invoice ON 1=1 JOIN Genre\", None),\n    (\"SELECT FROM Customer\", None),\n    (\"SELECT ( FROM Customer\", None),\n    (\"SELECT Country FROM Customer LIMIT -1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 1 + 1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 10 OFFSET 10001\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT '20'\", \"LIMIT\"),\n    (\"SELECT Country AS Email FROM Customer WHERE Email = 'x'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer -- private marker\", \"COMMENT\"),\n    (\"SELECT rowid FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer WHERE CustomerId = ?\", None),\n    (\"\", \"INPUT\"),\n    (\"SELECT Country FROM Customer JOIN Genre\", \"JOIN\"),\n    (\"SELECT Country FROM Customer CROSS JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Genre ON TRUE\", \"JOIN\"),\n    (\"SELECT Country FROM Customer GROUP BY Email\", \"COLUMN\"),\n    (\"SELECT COUNT(CustomerId) FROM Customer HAVING MAX(Email) IS NOT NULL\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT 1\", \"COLUMN\"),\n    (\"SELECT name FROM pragma_table_info('Customer')\", None),\n]\n\n\n@pytest.mark.parametrize(\"sql,limit\", VALID)\ndef test_valid(sql, limit):\n    result = validate_sql(sql)\n    assert result.allowed and result.code == \"OK\" and result.limit == limit\n    tree = sqlglot.parse_one(result.sql, read=\"sqlite\")\n    assert type(tree) is exp.Select\n    assert int(tree.args[\"limit\"].expression.this) == limit\n    assert validate_sql(result.sql) == result\n\n\n@pytest.mark.parametrize(\"sql,code\", PROHIBITED)\ndef test_denied(sql, code):\n    result = validate_sql(sql)\n    assert not result.allowed and result.sql is None\n    assert result.tables == () and result.limit is None\n    assert result.code != \"OK\" and result.message\n    if code:\n        assert result.code == code\n\n\ndef test_selected_policy():\n    assert validate_sql(\"SELECT InvoiceId FROM Invoice\", (\"Invoice\",)).allowed\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Invoice\",)).code == \"TABLE\"\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Employee\",)).code == \"POLICY\"\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Customer\", \"CUSTOMER\")).code == \"POLICY\"\n    assert validate_sql(\"SELECT Country FROM Customer\", ()).code == \"TABLE\"\n\n\ndef test_scope_and_limit():\n    result = validate_sql(\"WITH x AS (SELECT Country AS label FROM Customer LIMIT 4) SELECT label FROM x LIMIT 500\")\n    assert result.allowed and result.tables == (\"Customer\",)\n    assert '\"customer\".\"country\"' in result.sql and '\"x\".\"label\"' in result.sql\n    tree = sqlglot.parse_one(result.sql, read=\"sqlite\")\n    assert sorted(int(n.expression.this) for n in tree.find_all(exp.Limit)) == [4, 200]\n\n\ndef test_sanitized(caplog):\n    marker = \"sensitive_private_marker\"\n    for sql in (f\"EXPLAIN {marker}\", f\"SELECT Email FROM Customer WHERE Country='{marker}'\",\n                f\"SELECT ({marker}\"):\n        result = validate_sql(sql)\n        assert not result.allowed and marker not in str(result.to_dict())\n    assert marker not in caplog.text\n\n\ndef test_complexity():\n    assert validate_sql(\"SELECT '\" + \"x\" * 9000 + \"'\").code == \"INPUT\"\n    deep = \"SELECT \" + \"(\" * 55 + \"1\" + \")\" * 55\n    result = validate_sql(deep)\n    assert not result.allowed and result.code in {\"COMPLEXITY\", \"SYNTAX\"}\n    assert validate_sql(\"SELECT 1\\x00\").code == \"INPUT\"\n",
      "highlight": [
        [
          148,
          153
        ]
      ],
      "goal": "Test input and AST complexity bounds",
      "mentor": [
        "Check an oversized statement and a statement with deeply nested parentheses. The parser and full-tree guard must deny excessive complexity without executing or returning a draft."
      ],
      "check": "Why bound the AST nesting depth?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:91"
    },
    {
      "id": 92,
      "title": "Inject a deliberately unsafe rewrite to prove revalidation",
      "phase": "Verify validator boundaries",
      "path": "tests/test_validator.py",
      "snapshot": "import sqlite3\nfrom dataclasses import replace\n\nimport pytest\nimport sqlglot\nfrom sqlglot import exp\n\nimport sql_validator.validator as validator\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\nVALID = [\n    (\"SELECT Country FROM Customer\", 200),\n    (\"SELECT C.COUNTRY FROM CUSTOMER AS C\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 500\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 3 OFFSET 2\", 3),\n    (\"SELECT CustomerId FROM Customer LIMIT 0\", 0),\n    (\"SELECT COUNT(*) AS total FROM Customer\", 200),\n    (\"SELECT Country FROM Customer WHERE Country = 'a;b';\", 200),\n    (\"SELECT c.Country, i.InvoiceId FROM Customer c JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"WITH counts AS (SELECT CustomerId, COUNT(InvoiceId) AS n FROM Invoice GROUP BY CustomerId) SELECT counts.n FROM counts ORDER BY counts.n LIMIT 800\", 200),\n    (\"WITH a AS (SELECT CustomerId FROM Customer), b AS (SELECT a.CustomerId FROM a) SELECT b.CustomerId FROM b\", 200),\n    (\"SELECT v.Country FROM (SELECT Country FROM Customer LIMIT 25) AS v\", 200),\n    (\"SELECT Country AS label FROM Customer ORDER BY label\", 200),\n    (\"SELECT Country FROM Customer WHERE CustomerId IN (SELECT CustomerId FROM Invoice)\", 200),\n    (\"SELECT SUM(CAST(ROUND(UnitPrice * 100) AS INTEGER) * Quantity) AS cents FROM InvoiceLine\", 200),\n    (\"SELECT date(InvoiceDate, 'start of year', '-1 year') FROM Invoice\", 200),\n    (\"SELECT 1 AS one\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 9223372036854775807\", 200),\n    (\"SELECT CAST(CustomerId AS REAL), CAST(CustomerId AS TEXT) FROM Customer\", 200),\n    (\"SELECT c.Country FROM Customer c LEFT JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"SELECT COALESCE(Country, 'unknown') FROM Customer LIMIT 200 OFFSET 10000\", 200),\n]\n\n\nPROHIBITED = [\n    (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"UPDATE Customer SET Country = 'x'\", \"STATEMENT\"),\n    (\"INSERT INTO Customer(CustomerId) VALUES(1)\", \"STATEMENT\"),\n    (\"DROP TABLE Customer\", \"STATEMENT\"),\n    (\"CREATE TABLE example(id INTEGER)\", \"STATEMENT\"),\n    (\"SELECT Country FROM Customer; DELETE FROM Customer\", \"STATEMENT\"),\n    (\"PRAGMA table_info(Customer)\", None),\n    (\"ATTACH DATABASE 'private.db' AS extra\", None),\n    (\"DETACH DATABASE extra\", None),\n    (\"SELECT load_extension('private.so')\", None),\n    (\"SELECT readfile('private.txt')\", None),\n    (\"SELECT writefile('private.txt', 'x')\", None),\n    (\"SELECT randomblob(1000000)\", None),\n    (\"SELECT sqlite_version()\", None),\n    (\"SELECT name FROM sqlite_schema\", \"TABLE\"),\n    (\"SELECT EmployeeId FROM Employee\", \"TABLE\"),\n    (\"SELECT Customer.Email FROM Customer\", \"COLUMN\"),\n    (\"SELECT c.Email FROM Customer AS c\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer WHERE Email = 'private'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer ORDER BY Email\", \"COLUMN\"),\n    (\"SELECT Customer.FavoriteColor FROM Customer\", \"COLUMN\"),\n    (\"SELECT x.Country FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM main.Customer\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Country FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"SELECT v.Email FROM (SELECT Email FROM Customer) AS v\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer JOIN Invoice ON Customer.CustomerId=Invoice.CustomerId\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer NATURAL JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Invoice USING(CustomerId)\", None),\n    (\"SELECT * FROM Customer\", \"WILDCARD\"),\n    (\"SELECT c.* FROM Customer c\", None),\n    (\"WITH Customer AS (SELECT CustomerId FROM Customer) SELECT Customer.CustomerId FROM Customer\", \"CTE\"),\n    (\"WITH RECURSIVE x AS (SELECT 1 AS n) SELECT x.n FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x(a) AS (SELECT CustomerId FROM Customer) SELECT x.a FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT 1 AS a, 2 AS a) SELECT x.a FROM x\", \"CTE\"),\n    (\"SELECT Country FROM Customer UNION SELECT BillingCountry FROM Invoice\", \"STATEMENT\"),\n    (\"SELECT c.Country FROM Customer c WHERE EXISTS(SELECT InvoiceId FROM Invoice i WHERE i.CustomerId=c.CustomerId)\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer JOIN Invoice ON 1=1 JOIN Genre\", None),\n    (\"SELECT FROM Customer\", None),\n    (\"SELECT ( FROM Customer\", None),\n    (\"SELECT Country FROM Customer LIMIT -1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 1 + 1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 10 OFFSET 10001\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT '20'\", \"LIMIT\"),\n    (\"SELECT Country AS Email FROM Customer WHERE Email = 'x'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer -- private marker\", \"COMMENT\"),\n    (\"SELECT rowid FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer WHERE CustomerId = ?\", None),\n    (\"\", \"INPUT\"),\n    (\"SELECT Country FROM Customer JOIN Genre\", \"JOIN\"),\n    (\"SELECT Country FROM Customer CROSS JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Genre ON TRUE\", \"JOIN\"),\n    (\"SELECT Country FROM Customer GROUP BY Email\", \"COLUMN\"),\n    (\"SELECT COUNT(CustomerId) FROM Customer HAVING MAX(Email) IS NOT NULL\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT 1\", \"COLUMN\"),\n    (\"SELECT name FROM pragma_table_info('Customer')\", None),\n]\n\n\n@pytest.mark.parametrize(\"sql,limit\", VALID)\ndef test_valid(sql, limit):\n    result = validate_sql(sql)\n    assert result.allowed and result.code == \"OK\" and result.limit == limit\n    tree = sqlglot.parse_one(result.sql, read=\"sqlite\")\n    assert type(tree) is exp.Select\n    assert int(tree.args[\"limit\"].expression.this) == limit\n    assert validate_sql(result.sql) == result\n\n\n@pytest.mark.parametrize(\"sql,code\", PROHIBITED)\ndef test_denied(sql, code):\n    result = validate_sql(sql)\n    assert not result.allowed and result.sql is None\n    assert result.tables == () and result.limit is None\n    assert result.code != \"OK\" and result.message\n    if code:\n        assert result.code == code\n\n\ndef test_selected_policy():\n    assert validate_sql(\"SELECT InvoiceId FROM Invoice\", (\"Invoice\",)).allowed\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Invoice\",)).code == \"TABLE\"\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Employee\",)).code == \"POLICY\"\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Customer\", \"CUSTOMER\")).code == \"POLICY\"\n    assert validate_sql(\"SELECT Country FROM Customer\", ()).code == \"TABLE\"\n\n\ndef test_scope_and_limit():\n    result = validate_sql(\"WITH x AS (SELECT Country AS label FROM Customer LIMIT 4) SELECT label FROM x LIMIT 500\")\n    assert result.allowed and result.tables == (\"Customer\",)\n    assert '\"customer\".\"country\"' in result.sql and '\"x\".\"label\"' in result.sql\n    tree = sqlglot.parse_one(result.sql, read=\"sqlite\")\n    assert sorted(int(n.expression.this) for n in tree.find_all(exp.Limit)) == [4, 200]\n\n\ndef test_sanitized(caplog):\n    marker = \"sensitive_private_marker\"\n    for sql in (f\"EXPLAIN {marker}\", f\"SELECT Email FROM Customer WHERE Country='{marker}'\",\n                f\"SELECT ({marker}\"):\n        result = validate_sql(sql)\n        assert not result.allowed and marker not in str(result.to_dict())\n    assert marker not in caplog.text\n\n\ndef test_complexity():\n    assert validate_sql(\"SELECT '\" + \"x\" * 9000 + \"'\").code == \"INPUT\"\n    deep = \"SELECT \" + \"(\" * 55 + \"1\" + \")\" * 55\n    result = validate_sql(deep)\n    assert not result.allowed and result.code in {\"COMPLEXITY\", \"SYNTAX\"}\n    assert validate_sql(\"SELECT 1\\x00\").code == \"INPUT\"\n\n\ndef test_rewrite_rechecked(monkeypatch):\n    def bad_rewrite(tree):\n        tree.set(\"expressions\", [exp.column(\"Email\", table=\"Customer\")])\n        tree.set(\"limit\", exp.Limit(expression=exp.Literal.number(200)))\n        return 200\n    monkeypatch.setattr(validator, \"cap_outer\", bad_rewrite)\n    result = validate_sql(\"SELECT Country FROM Customer\")\n    assert result.code == \"COLUMN\" and not result.allowed and result.sql is None\n",
      "highlight": [
        [
          156,
          163
        ]
      ],
      "goal": "Inject a deliberately unsafe rewrite to prove revalidation",
      "mentor": [
        "Temporarily replace the outer rewrite in a test with a projection of a restricted column. The input passes, but the exact transformed statement must be independently rejected."
      ],
      "check": "What catches a newly introduced restricted column after rewriting?",
      "links": [
        63
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:92"
    },
    {
      "id": 93,
      "title": "Reject an inconsistent reported limit",
      "phase": "Verify validator boundaries",
      "path": "tests/test_validator.py",
      "snapshot": "import sqlite3\nfrom dataclasses import replace\n\nimport pytest\nimport sqlglot\nfrom sqlglot import exp\n\nimport sql_validator.validator as validator\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\nVALID = [\n    (\"SELECT Country FROM Customer\", 200),\n    (\"SELECT C.COUNTRY FROM CUSTOMER AS C\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 500\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 3 OFFSET 2\", 3),\n    (\"SELECT CustomerId FROM Customer LIMIT 0\", 0),\n    (\"SELECT COUNT(*) AS total FROM Customer\", 200),\n    (\"SELECT Country FROM Customer WHERE Country = 'a;b';\", 200),\n    (\"SELECT c.Country, i.InvoiceId FROM Customer c JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"WITH counts AS (SELECT CustomerId, COUNT(InvoiceId) AS n FROM Invoice GROUP BY CustomerId) SELECT counts.n FROM counts ORDER BY counts.n LIMIT 800\", 200),\n    (\"WITH a AS (SELECT CustomerId FROM Customer), b AS (SELECT a.CustomerId FROM a) SELECT b.CustomerId FROM b\", 200),\n    (\"SELECT v.Country FROM (SELECT Country FROM Customer LIMIT 25) AS v\", 200),\n    (\"SELECT Country AS label FROM Customer ORDER BY label\", 200),\n    (\"SELECT Country FROM Customer WHERE CustomerId IN (SELECT CustomerId FROM Invoice)\", 200),\n    (\"SELECT SUM(CAST(ROUND(UnitPrice * 100) AS INTEGER) * Quantity) AS cents FROM InvoiceLine\", 200),\n    (\"SELECT date(InvoiceDate, 'start of year', '-1 year') FROM Invoice\", 200),\n    (\"SELECT 1 AS one\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 9223372036854775807\", 200),\n    (\"SELECT CAST(CustomerId AS REAL), CAST(CustomerId AS TEXT) FROM Customer\", 200),\n    (\"SELECT c.Country FROM Customer c LEFT JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"SELECT COALESCE(Country, 'unknown') FROM Customer LIMIT 200 OFFSET 10000\", 200),\n]\n\n\nPROHIBITED = [\n    (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"UPDATE Customer SET Country = 'x'\", \"STATEMENT\"),\n    (\"INSERT INTO Customer(CustomerId) VALUES(1)\", \"STATEMENT\"),\n    (\"DROP TABLE Customer\", \"STATEMENT\"),\n    (\"CREATE TABLE example(id INTEGER)\", \"STATEMENT\"),\n    (\"SELECT Country FROM Customer; DELETE FROM Customer\", \"STATEMENT\"),\n    (\"PRAGMA table_info(Customer)\", None),\n    (\"ATTACH DATABASE 'private.db' AS extra\", None),\n    (\"DETACH DATABASE extra\", None),\n    (\"SELECT load_extension('private.so')\", None),\n    (\"SELECT readfile('private.txt')\", None),\n    (\"SELECT writefile('private.txt', 'x')\", None),\n    (\"SELECT randomblob(1000000)\", None),\n    (\"SELECT sqlite_version()\", None),\n    (\"SELECT name FROM sqlite_schema\", \"TABLE\"),\n    (\"SELECT EmployeeId FROM Employee\", \"TABLE\"),\n    (\"SELECT Customer.Email FROM Customer\", \"COLUMN\"),\n    (\"SELECT c.Email FROM Customer AS c\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer WHERE Email = 'private'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer ORDER BY Email\", \"COLUMN\"),\n    (\"SELECT Customer.FavoriteColor FROM Customer\", \"COLUMN\"),\n    (\"SELECT x.Country FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM main.Customer\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Country FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"SELECT v.Email FROM (SELECT Email FROM Customer) AS v\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer JOIN Invoice ON Customer.CustomerId=Invoice.CustomerId\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer NATURAL JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Invoice USING(CustomerId)\", None),\n    (\"SELECT * FROM Customer\", \"WILDCARD\"),\n    (\"SELECT c.* FROM Customer c\", None),\n    (\"WITH Customer AS (SELECT CustomerId FROM Customer) SELECT Customer.CustomerId FROM Customer\", \"CTE\"),\n    (\"WITH RECURSIVE x AS (SELECT 1 AS n) SELECT x.n FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x(a) AS (SELECT CustomerId FROM Customer) SELECT x.a FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT 1 AS a, 2 AS a) SELECT x.a FROM x\", \"CTE\"),\n    (\"SELECT Country FROM Customer UNION SELECT BillingCountry FROM Invoice\", \"STATEMENT\"),\n    (\"SELECT c.Country FROM Customer c WHERE EXISTS(SELECT InvoiceId FROM Invoice i WHERE i.CustomerId=c.CustomerId)\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer JOIN Invoice ON 1=1 JOIN Genre\", None),\n    (\"SELECT FROM Customer\", None),\n    (\"SELECT ( FROM Customer\", None),\n    (\"SELECT Country FROM Customer LIMIT -1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 1 + 1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 10 OFFSET 10001\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT '20'\", \"LIMIT\"),\n    (\"SELECT Country AS Email FROM Customer WHERE Email = 'x'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer -- private marker\", \"COMMENT\"),\n    (\"SELECT rowid FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer WHERE CustomerId = ?\", None),\n    (\"\", \"INPUT\"),\n    (\"SELECT Country FROM Customer JOIN Genre\", \"JOIN\"),\n    (\"SELECT Country FROM Customer CROSS JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Genre ON TRUE\", \"JOIN\"),\n    (\"SELECT Country FROM Customer GROUP BY Email\", \"COLUMN\"),\n    (\"SELECT COUNT(CustomerId) FROM Customer HAVING MAX(Email) IS NOT NULL\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT 1\", \"COLUMN\"),\n    (\"SELECT name FROM pragma_table_info('Customer')\", None),\n]\n\n\n@pytest.mark.parametrize(\"sql,limit\", VALID)\ndef test_valid(sql, limit):\n    result = validate_sql(sql)\n    assert result.allowed and result.code == \"OK\" and result.limit == limit\n    tree = sqlglot.parse_one(result.sql, read=\"sqlite\")\n    assert type(tree) is exp.Select\n    assert int(tree.args[\"limit\"].expression.this) == limit\n    assert validate_sql(result.sql) == result\n\n\n@pytest.mark.parametrize(\"sql,code\", PROHIBITED)\ndef test_denied(sql, code):\n    result = validate_sql(sql)\n    assert not result.allowed and result.sql is None\n    assert result.tables == () and result.limit is None\n    assert result.code != \"OK\" and result.message\n    if code:\n        assert result.code == code\n\n\ndef test_selected_policy():\n    assert validate_sql(\"SELECT InvoiceId FROM Invoice\", (\"Invoice\",)).allowed\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Invoice\",)).code == \"TABLE\"\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Employee\",)).code == \"POLICY\"\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Customer\", \"CUSTOMER\")).code == \"POLICY\"\n    assert validate_sql(\"SELECT Country FROM Customer\", ()).code == \"TABLE\"\n\n\ndef test_scope_and_limit():\n    result = validate_sql(\"WITH x AS (SELECT Country AS label FROM Customer LIMIT 4) SELECT label FROM x LIMIT 500\")\n    assert result.allowed and result.tables == (\"Customer\",)\n    assert '\"customer\".\"country\"' in result.sql and '\"x\".\"label\"' in result.sql\n    tree = sqlglot.parse_one(result.sql, read=\"sqlite\")\n    assert sorted(int(n.expression.this) for n in tree.find_all(exp.Limit)) == [4, 200]\n\n\ndef test_sanitized(caplog):\n    marker = \"sensitive_private_marker\"\n    for sql in (f\"EXPLAIN {marker}\", f\"SELECT Email FROM Customer WHERE Country='{marker}'\",\n                f\"SELECT ({marker}\"):\n        result = validate_sql(sql)\n        assert not result.allowed and marker not in str(result.to_dict())\n    assert marker not in caplog.text\n\n\ndef test_complexity():\n    assert validate_sql(\"SELECT '\" + \"x\" * 9000 + \"'\").code == \"INPUT\"\n    deep = \"SELECT \" + \"(\" * 55 + \"1\" + \")\" * 55\n    result = validate_sql(deep)\n    assert not result.allowed and result.code in {\"COMPLEXITY\", \"SYNTAX\"}\n    assert validate_sql(\"SELECT 1\\x00\").code == \"INPUT\"\n\n\ndef test_rewrite_rechecked(monkeypatch):\n    def bad_rewrite(tree):\n        tree.set(\"expressions\", [exp.column(\"Email\", table=\"Customer\")])\n        tree.set(\"limit\", exp.Limit(expression=exp.Literal.number(200)))\n        return 200\n    monkeypatch.setattr(validator, \"cap_outer\", bad_rewrite)\n    result = validate_sql(\"SELECT Country FROM Customer\")\n    assert result.code == \"COLUMN\" and not result.allowed and result.sql is None\n\n\ndef test_rewrite_cap_rechecked(monkeypatch):\n    def wrong_limit(tree):\n        tree.set(\"limit\", exp.Limit(expression=exp.Literal.number(999)))\n        return 999\n    monkeypatch.setattr(validator, \"cap_outer\", wrong_limit)\n    assert validate_sql(\"SELECT Country FROM Customer\").code == \"REWRITE\"\n",
      "highlight": [
        [
          166,
          171
        ]
      ],
      "goal": "Reject an inconsistent reported limit",
      "mentor": [
        "Inject another simulated rewrite defect that emits more than the reported number of rows. The final bound check must reject this discrepancy, even when all columns are permitted."
      ],
      "check": "Can an allowed column set compensate for an invalid rewritten limit?",
      "links": [
        63
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:93"
    },
    {
      "id": 94,
      "title": "Prove the validator needs no database connection",
      "phase": "Verify validator boundaries",
      "path": "tests/test_validator.py",
      "snapshot": "import sqlite3\nfrom dataclasses import replace\n\nimport pytest\nimport sqlglot\nfrom sqlglot import exp\n\nimport sql_validator.validator as validator\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\nVALID = [\n    (\"SELECT Country FROM Customer\", 200),\n    (\"SELECT C.COUNTRY FROM CUSTOMER AS C\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 500\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 3 OFFSET 2\", 3),\n    (\"SELECT CustomerId FROM Customer LIMIT 0\", 0),\n    (\"SELECT COUNT(*) AS total FROM Customer\", 200),\n    (\"SELECT Country FROM Customer WHERE Country = 'a;b';\", 200),\n    (\"SELECT c.Country, i.InvoiceId FROM Customer c JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"WITH counts AS (SELECT CustomerId, COUNT(InvoiceId) AS n FROM Invoice GROUP BY CustomerId) SELECT counts.n FROM counts ORDER BY counts.n LIMIT 800\", 200),\n    (\"WITH a AS (SELECT CustomerId FROM Customer), b AS (SELECT a.CustomerId FROM a) SELECT b.CustomerId FROM b\", 200),\n    (\"SELECT v.Country FROM (SELECT Country FROM Customer LIMIT 25) AS v\", 200),\n    (\"SELECT Country AS label FROM Customer ORDER BY label\", 200),\n    (\"SELECT Country FROM Customer WHERE CustomerId IN (SELECT CustomerId FROM Invoice)\", 200),\n    (\"SELECT SUM(CAST(ROUND(UnitPrice * 100) AS INTEGER) * Quantity) AS cents FROM InvoiceLine\", 200),\n    (\"SELECT date(InvoiceDate, 'start of year', '-1 year') FROM Invoice\", 200),\n    (\"SELECT 1 AS one\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 9223372036854775807\", 200),\n    (\"SELECT CAST(CustomerId AS REAL), CAST(CustomerId AS TEXT) FROM Customer\", 200),\n    (\"SELECT c.Country FROM Customer c LEFT JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"SELECT COALESCE(Country, 'unknown') FROM Customer LIMIT 200 OFFSET 10000\", 200),\n]\n\n\nPROHIBITED = [\n    (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"UPDATE Customer SET Country = 'x'\", \"STATEMENT\"),\n    (\"INSERT INTO Customer(CustomerId) VALUES(1)\", \"STATEMENT\"),\n    (\"DROP TABLE Customer\", \"STATEMENT\"),\n    (\"CREATE TABLE example(id INTEGER)\", \"STATEMENT\"),\n    (\"SELECT Country FROM Customer; DELETE FROM Customer\", \"STATEMENT\"),\n    (\"PRAGMA table_info(Customer)\", None),\n    (\"ATTACH DATABASE 'private.db' AS extra\", None),\n    (\"DETACH DATABASE extra\", None),\n    (\"SELECT load_extension('private.so')\", None),\n    (\"SELECT readfile('private.txt')\", None),\n    (\"SELECT writefile('private.txt', 'x')\", None),\n    (\"SELECT randomblob(1000000)\", None),\n    (\"SELECT sqlite_version()\", None),\n    (\"SELECT name FROM sqlite_schema\", \"TABLE\"),\n    (\"SELECT EmployeeId FROM Employee\", \"TABLE\"),\n    (\"SELECT Customer.Email FROM Customer\", \"COLUMN\"),\n    (\"SELECT c.Email FROM Customer AS c\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer WHERE Email = 'private'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer ORDER BY Email\", \"COLUMN\"),\n    (\"SELECT Customer.FavoriteColor FROM Customer\", \"COLUMN\"),\n    (\"SELECT x.Country FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM main.Customer\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Country FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"SELECT v.Email FROM (SELECT Email FROM Customer) AS v\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer JOIN Invoice ON Customer.CustomerId=Invoice.CustomerId\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer NATURAL JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Invoice USING(CustomerId)\", None),\n    (\"SELECT * FROM Customer\", \"WILDCARD\"),\n    (\"SELECT c.* FROM Customer c\", None),\n    (\"WITH Customer AS (SELECT CustomerId FROM Customer) SELECT Customer.CustomerId FROM Customer\", \"CTE\"),\n    (\"WITH RECURSIVE x AS (SELECT 1 AS n) SELECT x.n FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x(a) AS (SELECT CustomerId FROM Customer) SELECT x.a FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT 1 AS a, 2 AS a) SELECT x.a FROM x\", \"CTE\"),\n    (\"SELECT Country FROM Customer UNION SELECT BillingCountry FROM Invoice\", \"STATEMENT\"),\n    (\"SELECT c.Country FROM Customer c WHERE EXISTS(SELECT InvoiceId FROM Invoice i WHERE i.CustomerId=c.CustomerId)\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer JOIN Invoice ON 1=1 JOIN Genre\", None),\n    (\"SELECT FROM Customer\", None),\n    (\"SELECT ( FROM Customer\", None),\n    (\"SELECT Country FROM Customer LIMIT -1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 1 + 1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 10 OFFSET 10001\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT '20'\", \"LIMIT\"),\n    (\"SELECT Country AS Email FROM Customer WHERE Email = 'x'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer -- private marker\", \"COMMENT\"),\n    (\"SELECT rowid FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer WHERE CustomerId = ?\", None),\n    (\"\", \"INPUT\"),\n    (\"SELECT Country FROM Customer JOIN Genre\", \"JOIN\"),\n    (\"SELECT Country FROM Customer CROSS JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Genre ON TRUE\", \"JOIN\"),\n    (\"SELECT Country FROM Customer GROUP BY Email\", \"COLUMN\"),\n    (\"SELECT COUNT(CustomerId) FROM Customer HAVING MAX(Email) IS NOT NULL\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT 1\", \"COLUMN\"),\n    (\"SELECT name FROM pragma_table_info('Customer')\", None),\n]\n\n\n@pytest.mark.parametrize(\"sql,limit\", VALID)\ndef test_valid(sql, limit):\n    result = validate_sql(sql)\n    assert result.allowed and result.code == \"OK\" and result.limit == limit\n    tree = sqlglot.parse_one(result.sql, read=\"sqlite\")\n    assert type(tree) is exp.Select\n    assert int(tree.args[\"limit\"].expression.this) == limit\n    assert validate_sql(result.sql) == result\n\n\n@pytest.mark.parametrize(\"sql,code\", PROHIBITED)\ndef test_denied(sql, code):\n    result = validate_sql(sql)\n    assert not result.allowed and result.sql is None\n    assert result.tables == () and result.limit is None\n    assert result.code != \"OK\" and result.message\n    if code:\n        assert result.code == code\n\n\ndef test_selected_policy():\n    assert validate_sql(\"SELECT InvoiceId FROM Invoice\", (\"Invoice\",)).allowed\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Invoice\",)).code == \"TABLE\"\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Employee\",)).code == \"POLICY\"\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Customer\", \"CUSTOMER\")).code == \"POLICY\"\n    assert validate_sql(\"SELECT Country FROM Customer\", ()).code == \"TABLE\"\n\n\ndef test_scope_and_limit():\n    result = validate_sql(\"WITH x AS (SELECT Country AS label FROM Customer LIMIT 4) SELECT label FROM x LIMIT 500\")\n    assert result.allowed and result.tables == (\"Customer\",)\n    assert '\"customer\".\"country\"' in result.sql and '\"x\".\"label\"' in result.sql\n    tree = sqlglot.parse_one(result.sql, read=\"sqlite\")\n    assert sorted(int(n.expression.this) for n in tree.find_all(exp.Limit)) == [4, 200]\n\n\ndef test_sanitized(caplog):\n    marker = \"sensitive_private_marker\"\n    for sql in (f\"EXPLAIN {marker}\", f\"SELECT Email FROM Customer WHERE Country='{marker}'\",\n                f\"SELECT ({marker}\"):\n        result = validate_sql(sql)\n        assert not result.allowed and marker not in str(result.to_dict())\n    assert marker not in caplog.text\n\n\ndef test_complexity():\n    assert validate_sql(\"SELECT '\" + \"x\" * 9000 + \"'\").code == \"INPUT\"\n    deep = \"SELECT \" + \"(\" * 55 + \"1\" + \")\" * 55\n    result = validate_sql(deep)\n    assert not result.allowed and result.code in {\"COMPLEXITY\", \"SYNTAX\"}\n    assert validate_sql(\"SELECT 1\\x00\").code == \"INPUT\"\n\n\ndef test_rewrite_rechecked(monkeypatch):\n    def bad_rewrite(tree):\n        tree.set(\"expressions\", [exp.column(\"Email\", table=\"Customer\")])\n        tree.set(\"limit\", exp.Limit(expression=exp.Literal.number(200)))\n        return 200\n    monkeypatch.setattr(validator, \"cap_outer\", bad_rewrite)\n    result = validate_sql(\"SELECT Country FROM Customer\")\n    assert result.code == \"COLUMN\" and not result.allowed and result.sql is None\n\n\ndef test_rewrite_cap_rechecked(monkeypatch):\n    def wrong_limit(tree):\n        tree.set(\"limit\", exp.Limit(expression=exp.Literal.number(999)))\n        return 999\n    monkeypatch.setattr(validator, \"cap_outer\", wrong_limit)\n    assert validate_sql(\"SELECT Country FROM Customer\").code == \"REWRITE\"\n\n\ndef test_no_execution(monkeypatch):\n    def fail_connect(*args, **kwargs):\n        pytest.fail(\"The validator accessed a database connection.\")\n    monkeypatch.setattr(sqlite3, \"connect\", fail_connect)\n    assert validate_sql(\"SELECT CustomerId FROM Customer\").allowed\n    assert not validate_sql(\"SELECT Email FROM Customer\").allowed\n",
      "highlight": [
        [
          174,
          179
        ]
      ],
      "goal": "Prove the validator needs no database connection",
      "mentor": [
        "Replace SQLite's connection function with a test failure, then validate an approved and a restricted query. The validator should return both decisions without accessing an actual database."
      ],
      "check": "What would this test detect?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:94"
    },
    {
      "id": 95,
      "title": "Initialize the actual upstream dataset for integration",
      "phase": "Verify validator boundaries",
      "path": "tests/test_validator.py",
      "snapshot": "import sqlite3\nfrom dataclasses import replace\n\nimport pytest\nimport sqlglot\nfrom sqlglot import exp\n\nimport sql_validator.validator as validator\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\nVALID = [\n    (\"SELECT Country FROM Customer\", 200),\n    (\"SELECT C.COUNTRY FROM CUSTOMER AS C\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 500\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 3 OFFSET 2\", 3),\n    (\"SELECT CustomerId FROM Customer LIMIT 0\", 0),\n    (\"SELECT COUNT(*) AS total FROM Customer\", 200),\n    (\"SELECT Country FROM Customer WHERE Country = 'a;b';\", 200),\n    (\"SELECT c.Country, i.InvoiceId FROM Customer c JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"WITH counts AS (SELECT CustomerId, COUNT(InvoiceId) AS n FROM Invoice GROUP BY CustomerId) SELECT counts.n FROM counts ORDER BY counts.n LIMIT 800\", 200),\n    (\"WITH a AS (SELECT CustomerId FROM Customer), b AS (SELECT a.CustomerId FROM a) SELECT b.CustomerId FROM b\", 200),\n    (\"SELECT v.Country FROM (SELECT Country FROM Customer LIMIT 25) AS v\", 200),\n    (\"SELECT Country AS label FROM Customer ORDER BY label\", 200),\n    (\"SELECT Country FROM Customer WHERE CustomerId IN (SELECT CustomerId FROM Invoice)\", 200),\n    (\"SELECT SUM(CAST(ROUND(UnitPrice * 100) AS INTEGER) * Quantity) AS cents FROM InvoiceLine\", 200),\n    (\"SELECT date(InvoiceDate, 'start of year', '-1 year') FROM Invoice\", 200),\n    (\"SELECT 1 AS one\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 9223372036854775807\", 200),\n    (\"SELECT CAST(CustomerId AS REAL), CAST(CustomerId AS TEXT) FROM Customer\", 200),\n    (\"SELECT c.Country FROM Customer c LEFT JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"SELECT COALESCE(Country, 'unknown') FROM Customer LIMIT 200 OFFSET 10000\", 200),\n]\n\n\nPROHIBITED = [\n    (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"UPDATE Customer SET Country = 'x'\", \"STATEMENT\"),\n    (\"INSERT INTO Customer(CustomerId) VALUES(1)\", \"STATEMENT\"),\n    (\"DROP TABLE Customer\", \"STATEMENT\"),\n    (\"CREATE TABLE example(id INTEGER)\", \"STATEMENT\"),\n    (\"SELECT Country FROM Customer; DELETE FROM Customer\", \"STATEMENT\"),\n    (\"PRAGMA table_info(Customer)\", None),\n    (\"ATTACH DATABASE 'private.db' AS extra\", None),\n    (\"DETACH DATABASE extra\", None),\n    (\"SELECT load_extension('private.so')\", None),\n    (\"SELECT readfile('private.txt')\", None),\n    (\"SELECT writefile('private.txt', 'x')\", None),\n    (\"SELECT randomblob(1000000)\", None),\n    (\"SELECT sqlite_version()\", None),\n    (\"SELECT name FROM sqlite_schema\", \"TABLE\"),\n    (\"SELECT EmployeeId FROM Employee\", \"TABLE\"),\n    (\"SELECT Customer.Email FROM Customer\", \"COLUMN\"),\n    (\"SELECT c.Email FROM Customer AS c\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer WHERE Email = 'private'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer ORDER BY Email\", \"COLUMN\"),\n    (\"SELECT Customer.FavoriteColor FROM Customer\", \"COLUMN\"),\n    (\"SELECT x.Country FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM main.Customer\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Country FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"SELECT v.Email FROM (SELECT Email FROM Customer) AS v\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer JOIN Invoice ON Customer.CustomerId=Invoice.CustomerId\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer NATURAL JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Invoice USING(CustomerId)\", None),\n    (\"SELECT * FROM Customer\", \"WILDCARD\"),\n    (\"SELECT c.* FROM Customer c\", None),\n    (\"WITH Customer AS (SELECT CustomerId FROM Customer) SELECT Customer.CustomerId FROM Customer\", \"CTE\"),\n    (\"WITH RECURSIVE x AS (SELECT 1 AS n) SELECT x.n FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x(a) AS (SELECT CustomerId FROM Customer) SELECT x.a FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT 1 AS a, 2 AS a) SELECT x.a FROM x\", \"CTE\"),\n    (\"SELECT Country FROM Customer UNION SELECT BillingCountry FROM Invoice\", \"STATEMENT\"),\n    (\"SELECT c.Country FROM Customer c WHERE EXISTS(SELECT InvoiceId FROM Invoice i WHERE i.CustomerId=c.CustomerId)\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer JOIN Invoice ON 1=1 JOIN Genre\", None),\n    (\"SELECT FROM Customer\", None),\n    (\"SELECT ( FROM Customer\", None),\n    (\"SELECT Country FROM Customer LIMIT -1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 1 + 1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 10 OFFSET 10001\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT '20'\", \"LIMIT\"),\n    (\"SELECT Country AS Email FROM Customer WHERE Email = 'x'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer -- private marker\", \"COMMENT\"),\n    (\"SELECT rowid FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer WHERE CustomerId = ?\", None),\n    (\"\", \"INPUT\"),\n    (\"SELECT Country FROM Customer JOIN Genre\", \"JOIN\"),\n    (\"SELECT Country FROM Customer CROSS JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Genre ON TRUE\", \"JOIN\"),\n    (\"SELECT Country FROM Customer GROUP BY Email\", \"COLUMN\"),\n    (\"SELECT COUNT(CustomerId) FROM Customer HAVING MAX(Email) IS NOT NULL\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT 1\", \"COLUMN\"),\n    (\"SELECT name FROM pragma_table_info('Customer')\", None),\n]\n\n\n@pytest.mark.parametrize(\"sql,limit\", VALID)\ndef test_valid(sql, limit):\n    result = validate_sql(sql)\n    assert result.allowed and result.code == \"OK\" and result.limit == limit\n    tree = sqlglot.parse_one(result.sql, read=\"sqlite\")\n    assert type(tree) is exp.Select\n    assert int(tree.args[\"limit\"].expression.this) == limit\n    assert validate_sql(result.sql) == result\n\n\n@pytest.mark.parametrize(\"sql,code\", PROHIBITED)\ndef test_denied(sql, code):\n    result = validate_sql(sql)\n    assert not result.allowed and result.sql is None\n    assert result.tables == () and result.limit is None\n    assert result.code != \"OK\" and result.message\n    if code:\n        assert result.code == code\n\n\ndef test_selected_policy():\n    assert validate_sql(\"SELECT InvoiceId FROM Invoice\", (\"Invoice\",)).allowed\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Invoice\",)).code == \"TABLE\"\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Employee\",)).code == \"POLICY\"\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Customer\", \"CUSTOMER\")).code == \"POLICY\"\n    assert validate_sql(\"SELECT Country FROM Customer\", ()).code == \"TABLE\"\n\n\ndef test_scope_and_limit():\n    result = validate_sql(\"WITH x AS (SELECT Country AS label FROM Customer LIMIT 4) SELECT label FROM x LIMIT 500\")\n    assert result.allowed and result.tables == (\"Customer\",)\n    assert '\"customer\".\"country\"' in result.sql and '\"x\".\"label\"' in result.sql\n    tree = sqlglot.parse_one(result.sql, read=\"sqlite\")\n    assert sorted(int(n.expression.this) for n in tree.find_all(exp.Limit)) == [4, 200]\n\n\ndef test_sanitized(caplog):\n    marker = \"sensitive_private_marker\"\n    for sql in (f\"EXPLAIN {marker}\", f\"SELECT Email FROM Customer WHERE Country='{marker}'\",\n                f\"SELECT ({marker}\"):\n        result = validate_sql(sql)\n        assert not result.allowed and marker not in str(result.to_dict())\n    assert marker not in caplog.text\n\n\ndef test_complexity():\n    assert validate_sql(\"SELECT '\" + \"x\" * 9000 + \"'\").code == \"INPUT\"\n    deep = \"SELECT \" + \"(\" * 55 + \"1\" + \")\" * 55\n    result = validate_sql(deep)\n    assert not result.allowed and result.code in {\"COMPLEXITY\", \"SYNTAX\"}\n    assert validate_sql(\"SELECT 1\\x00\").code == \"INPUT\"\n\n\ndef test_rewrite_rechecked(monkeypatch):\n    def bad_rewrite(tree):\n        tree.set(\"expressions\", [exp.column(\"Email\", table=\"Customer\")])\n        tree.set(\"limit\", exp.Limit(expression=exp.Literal.number(200)))\n        return 200\n    monkeypatch.setattr(validator, \"cap_outer\", bad_rewrite)\n    result = validate_sql(\"SELECT Country FROM Customer\")\n    assert result.code == \"COLUMN\" and not result.allowed and result.sql is None\n\n\ndef test_rewrite_cap_rechecked(monkeypatch):\n    def wrong_limit(tree):\n        tree.set(\"limit\", exp.Limit(expression=exp.Literal.number(999)))\n        return 999\n    monkeypatch.setattr(validator, \"cap_outer\", wrong_limit)\n    assert validate_sql(\"SELECT Country FROM Customer\").code == \"REWRITE\"\n\n\ndef test_no_execution(monkeypatch):\n    def fail_connect(*args, **kwargs):\n        pytest.fail(\"The validator accessed a database connection.\")\n    monkeypatch.setattr(sqlite3, \"connect\", fail_connect)\n    assert validate_sql(\"SELECT CustomerId FROM Customer\").allowed\n    assert not validate_sql(\"SELECT Email FROM Customer\").allowed\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n",
      "highlight": [
        [
          182,
          186
        ]
      ],
      "goal": "Initialize the actual upstream dataset for integration",
      "mentor": [
        "The validator itself never opens SQLite, but integration tests require the true previous generator and linker to build context. Initialize their pinned fixture in an isolated temporary directory."
      ],
      "check": "Why initialize a fixture in integration tests?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:95"
    },
    {
      "id": 96,
      "title": "Validate all ten real prior generator drafts",
      "phase": "Verify validator boundaries",
      "path": "tests/test_validator.py",
      "snapshot": "import sqlite3\nfrom dataclasses import replace\n\nimport pytest\nimport sqlglot\nfrom sqlglot import exp\n\nimport sql_validator.validator as validator\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\nVALID = [\n    (\"SELECT Country FROM Customer\", 200),\n    (\"SELECT C.COUNTRY FROM CUSTOMER AS C\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 500\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 3 OFFSET 2\", 3),\n    (\"SELECT CustomerId FROM Customer LIMIT 0\", 0),\n    (\"SELECT COUNT(*) AS total FROM Customer\", 200),\n    (\"SELECT Country FROM Customer WHERE Country = 'a;b';\", 200),\n    (\"SELECT c.Country, i.InvoiceId FROM Customer c JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"WITH counts AS (SELECT CustomerId, COUNT(InvoiceId) AS n FROM Invoice GROUP BY CustomerId) SELECT counts.n FROM counts ORDER BY counts.n LIMIT 800\", 200),\n    (\"WITH a AS (SELECT CustomerId FROM Customer), b AS (SELECT a.CustomerId FROM a) SELECT b.CustomerId FROM b\", 200),\n    (\"SELECT v.Country FROM (SELECT Country FROM Customer LIMIT 25) AS v\", 200),\n    (\"SELECT Country AS label FROM Customer ORDER BY label\", 200),\n    (\"SELECT Country FROM Customer WHERE CustomerId IN (SELECT CustomerId FROM Invoice)\", 200),\n    (\"SELECT SUM(CAST(ROUND(UnitPrice * 100) AS INTEGER) * Quantity) AS cents FROM InvoiceLine\", 200),\n    (\"SELECT date(InvoiceDate, 'start of year', '-1 year') FROM Invoice\", 200),\n    (\"SELECT 1 AS one\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 9223372036854775807\", 200),\n    (\"SELECT CAST(CustomerId AS REAL), CAST(CustomerId AS TEXT) FROM Customer\", 200),\n    (\"SELECT c.Country FROM Customer c LEFT JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"SELECT COALESCE(Country, 'unknown') FROM Customer LIMIT 200 OFFSET 10000\", 200),\n]\n\n\nPROHIBITED = [\n    (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"UPDATE Customer SET Country = 'x'\", \"STATEMENT\"),\n    (\"INSERT INTO Customer(CustomerId) VALUES(1)\", \"STATEMENT\"),\n    (\"DROP TABLE Customer\", \"STATEMENT\"),\n    (\"CREATE TABLE example(id INTEGER)\", \"STATEMENT\"),\n    (\"SELECT Country FROM Customer; DELETE FROM Customer\", \"STATEMENT\"),\n    (\"PRAGMA table_info(Customer)\", None),\n    (\"ATTACH DATABASE 'private.db' AS extra\", None),\n    (\"DETACH DATABASE extra\", None),\n    (\"SELECT load_extension('private.so')\", None),\n    (\"SELECT readfile('private.txt')\", None),\n    (\"SELECT writefile('private.txt', 'x')\", None),\n    (\"SELECT randomblob(1000000)\", None),\n    (\"SELECT sqlite_version()\", None),\n    (\"SELECT name FROM sqlite_schema\", \"TABLE\"),\n    (\"SELECT EmployeeId FROM Employee\", \"TABLE\"),\n    (\"SELECT Customer.Email FROM Customer\", \"COLUMN\"),\n    (\"SELECT c.Email FROM Customer AS c\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer WHERE Email = 'private'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer ORDER BY Email\", \"COLUMN\"),\n    (\"SELECT Customer.FavoriteColor FROM Customer\", \"COLUMN\"),\n    (\"SELECT x.Country FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM main.Customer\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Country FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"SELECT v.Email FROM (SELECT Email FROM Customer) AS v\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer JOIN Invoice ON Customer.CustomerId=Invoice.CustomerId\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer NATURAL JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Invoice USING(CustomerId)\", None),\n    (\"SELECT * FROM Customer\", \"WILDCARD\"),\n    (\"SELECT c.* FROM Customer c\", None),\n    (\"WITH Customer AS (SELECT CustomerId FROM Customer) SELECT Customer.CustomerId FROM Customer\", \"CTE\"),\n    (\"WITH RECURSIVE x AS (SELECT 1 AS n) SELECT x.n FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x(a) AS (SELECT CustomerId FROM Customer) SELECT x.a FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT 1 AS a, 2 AS a) SELECT x.a FROM x\", \"CTE\"),\n    (\"SELECT Country FROM Customer UNION SELECT BillingCountry FROM Invoice\", \"STATEMENT\"),\n    (\"SELECT c.Country FROM Customer c WHERE EXISTS(SELECT InvoiceId FROM Invoice i WHERE i.CustomerId=c.CustomerId)\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer JOIN Invoice ON 1=1 JOIN Genre\", None),\n    (\"SELECT FROM Customer\", None),\n    (\"SELECT ( FROM Customer\", None),\n    (\"SELECT Country FROM Customer LIMIT -1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 1 + 1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 10 OFFSET 10001\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT '20'\", \"LIMIT\"),\n    (\"SELECT Country AS Email FROM Customer WHERE Email = 'x'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer -- private marker\", \"COMMENT\"),\n    (\"SELECT rowid FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer WHERE CustomerId = ?\", None),\n    (\"\", \"INPUT\"),\n    (\"SELECT Country FROM Customer JOIN Genre\", \"JOIN\"),\n    (\"SELECT Country FROM Customer CROSS JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Genre ON TRUE\", \"JOIN\"),\n    (\"SELECT Country FROM Customer GROUP BY Email\", \"COLUMN\"),\n    (\"SELECT COUNT(CustomerId) FROM Customer HAVING MAX(Email) IS NOT NULL\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT 1\", \"COLUMN\"),\n    (\"SELECT name FROM pragma_table_info('Customer')\", None),\n]\n\n\n@pytest.mark.parametrize(\"sql,limit\", VALID)\ndef test_valid(sql, limit):\n    result = validate_sql(sql)\n    assert result.allowed and result.code == \"OK\" and result.limit == limit\n    tree = sqlglot.parse_one(result.sql, read=\"sqlite\")\n    assert type(tree) is exp.Select\n    assert int(tree.args[\"limit\"].expression.this) == limit\n    assert validate_sql(result.sql) == result\n\n\n@pytest.mark.parametrize(\"sql,code\", PROHIBITED)\ndef test_denied(sql, code):\n    result = validate_sql(sql)\n    assert not result.allowed and result.sql is None\n    assert result.tables == () and result.limit is None\n    assert result.code != \"OK\" and result.message\n    if code:\n        assert result.code == code\n\n\ndef test_selected_policy():\n    assert validate_sql(\"SELECT InvoiceId FROM Invoice\", (\"Invoice\",)).allowed\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Invoice\",)).code == \"TABLE\"\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Employee\",)).code == \"POLICY\"\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Customer\", \"CUSTOMER\")).code == \"POLICY\"\n    assert validate_sql(\"SELECT Country FROM Customer\", ()).code == \"TABLE\"\n\n\ndef test_scope_and_limit():\n    result = validate_sql(\"WITH x AS (SELECT Country AS label FROM Customer LIMIT 4) SELECT label FROM x LIMIT 500\")\n    assert result.allowed and result.tables == (\"Customer\",)\n    assert '\"customer\".\"country\"' in result.sql and '\"x\".\"label\"' in result.sql\n    tree = sqlglot.parse_one(result.sql, read=\"sqlite\")\n    assert sorted(int(n.expression.this) for n in tree.find_all(exp.Limit)) == [4, 200]\n\n\ndef test_sanitized(caplog):\n    marker = \"sensitive_private_marker\"\n    for sql in (f\"EXPLAIN {marker}\", f\"SELECT Email FROM Customer WHERE Country='{marker}'\",\n                f\"SELECT ({marker}\"):\n        result = validate_sql(sql)\n        assert not result.allowed and marker not in str(result.to_dict())\n    assert marker not in caplog.text\n\n\ndef test_complexity():\n    assert validate_sql(\"SELECT '\" + \"x\" * 9000 + \"'\").code == \"INPUT\"\n    deep = \"SELECT \" + \"(\" * 55 + \"1\" + \")\" * 55\n    result = validate_sql(deep)\n    assert not result.allowed and result.code in {\"COMPLEXITY\", \"SYNTAX\"}\n    assert validate_sql(\"SELECT 1\\x00\").code == \"INPUT\"\n\n\ndef test_rewrite_rechecked(monkeypatch):\n    def bad_rewrite(tree):\n        tree.set(\"expressions\", [exp.column(\"Email\", table=\"Customer\")])\n        tree.set(\"limit\", exp.Limit(expression=exp.Literal.number(200)))\n        return 200\n    monkeypatch.setattr(validator, \"cap_outer\", bad_rewrite)\n    result = validate_sql(\"SELECT Country FROM Customer\")\n    assert result.code == \"COLUMN\" and not result.allowed and result.sql is None\n\n\ndef test_rewrite_cap_rechecked(monkeypatch):\n    def wrong_limit(tree):\n        tree.set(\"limit\", exp.Limit(expression=exp.Literal.number(999)))\n        return 999\n    monkeypatch.setattr(validator, \"cap_outer\", wrong_limit)\n    assert validate_sql(\"SELECT Country FROM Customer\").code == \"REWRITE\"\n\n\ndef test_no_execution(monkeypatch):\n    def fail_connect(*args, **kwargs):\n        pytest.fail(\"The validator accessed a database connection.\")\n    monkeypatch.setattr(sqlite3, \"connect\", fail_connect)\n    assert validate_sql(\"SELECT CustomerId FROM Customer\").allowed\n    assert not validate_sql(\"SELECT Email FROM Customer\").allowed\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\n@pytest.mark.parametrize(\"key\", sorted(CASES))\ndef test_real_generation(db, key):\n    question = CASES[key][0]\n    result = generate(db, question, FixtureClient())\n    trusted = tuple(build_context(db, question)[\"selected_tables\"])\n    decision = validate_generation(result, trusted)\n    assert decision.allowed and set(decision.tables) <= set(trusted)\n    assert decision.limit <= 200\n",
      "highlight": [
        [
          189,
          196
        ]
      ],
      "goal": "Validate all ten real prior generator drafts",
      "mentor": [
        "Generate each documented development draft through the actual previous pipeline. Build the trusted selected table list independently from its linker, then validate without executing the generated query."
      ],
      "check": "Do these tests measure SQL execution accuracy?",
      "links": [
        66
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:96"
    },
    {
      "id": 97,
      "title": "Validate all explicit prior clarification choices",
      "phase": "Verify validator boundaries",
      "path": "tests/test_validator.py",
      "snapshot": "import sqlite3\nfrom dataclasses import replace\n\nimport pytest\nimport sqlglot\nfrom sqlglot import exp\n\nimport sql_validator.validator as validator\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\nVALID = [\n    (\"SELECT Country FROM Customer\", 200),\n    (\"SELECT C.COUNTRY FROM CUSTOMER AS C\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 500\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 3 OFFSET 2\", 3),\n    (\"SELECT CustomerId FROM Customer LIMIT 0\", 0),\n    (\"SELECT COUNT(*) AS total FROM Customer\", 200),\n    (\"SELECT Country FROM Customer WHERE Country = 'a;b';\", 200),\n    (\"SELECT c.Country, i.InvoiceId FROM Customer c JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"WITH counts AS (SELECT CustomerId, COUNT(InvoiceId) AS n FROM Invoice GROUP BY CustomerId) SELECT counts.n FROM counts ORDER BY counts.n LIMIT 800\", 200),\n    (\"WITH a AS (SELECT CustomerId FROM Customer), b AS (SELECT a.CustomerId FROM a) SELECT b.CustomerId FROM b\", 200),\n    (\"SELECT v.Country FROM (SELECT Country FROM Customer LIMIT 25) AS v\", 200),\n    (\"SELECT Country AS label FROM Customer ORDER BY label\", 200),\n    (\"SELECT Country FROM Customer WHERE CustomerId IN (SELECT CustomerId FROM Invoice)\", 200),\n    (\"SELECT SUM(CAST(ROUND(UnitPrice * 100) AS INTEGER) * Quantity) AS cents FROM InvoiceLine\", 200),\n    (\"SELECT date(InvoiceDate, 'start of year', '-1 year') FROM Invoice\", 200),\n    (\"SELECT 1 AS one\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 9223372036854775807\", 200),\n    (\"SELECT CAST(CustomerId AS REAL), CAST(CustomerId AS TEXT) FROM Customer\", 200),\n    (\"SELECT c.Country FROM Customer c LEFT JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"SELECT COALESCE(Country, 'unknown') FROM Customer LIMIT 200 OFFSET 10000\", 200),\n]\n\n\nPROHIBITED = [\n    (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"UPDATE Customer SET Country = 'x'\", \"STATEMENT\"),\n    (\"INSERT INTO Customer(CustomerId) VALUES(1)\", \"STATEMENT\"),\n    (\"DROP TABLE Customer\", \"STATEMENT\"),\n    (\"CREATE TABLE example(id INTEGER)\", \"STATEMENT\"),\n    (\"SELECT Country FROM Customer; DELETE FROM Customer\", \"STATEMENT\"),\n    (\"PRAGMA table_info(Customer)\", None),\n    (\"ATTACH DATABASE 'private.db' AS extra\", None),\n    (\"DETACH DATABASE extra\", None),\n    (\"SELECT load_extension('private.so')\", None),\n    (\"SELECT readfile('private.txt')\", None),\n    (\"SELECT writefile('private.txt', 'x')\", None),\n    (\"SELECT randomblob(1000000)\", None),\n    (\"SELECT sqlite_version()\", None),\n    (\"SELECT name FROM sqlite_schema\", \"TABLE\"),\n    (\"SELECT EmployeeId FROM Employee\", \"TABLE\"),\n    (\"SELECT Customer.Email FROM Customer\", \"COLUMN\"),\n    (\"SELECT c.Email FROM Customer AS c\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer WHERE Email = 'private'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer ORDER BY Email\", \"COLUMN\"),\n    (\"SELECT Customer.FavoriteColor FROM Customer\", \"COLUMN\"),\n    (\"SELECT x.Country FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM main.Customer\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Country FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"SELECT v.Email FROM (SELECT Email FROM Customer) AS v\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer JOIN Invoice ON Customer.CustomerId=Invoice.CustomerId\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer NATURAL JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Invoice USING(CustomerId)\", None),\n    (\"SELECT * FROM Customer\", \"WILDCARD\"),\n    (\"SELECT c.* FROM Customer c\", None),\n    (\"WITH Customer AS (SELECT CustomerId FROM Customer) SELECT Customer.CustomerId FROM Customer\", \"CTE\"),\n    (\"WITH RECURSIVE x AS (SELECT 1 AS n) SELECT x.n FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x(a) AS (SELECT CustomerId FROM Customer) SELECT x.a FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT 1 AS a, 2 AS a) SELECT x.a FROM x\", \"CTE\"),\n    (\"SELECT Country FROM Customer UNION SELECT BillingCountry FROM Invoice\", \"STATEMENT\"),\n    (\"SELECT c.Country FROM Customer c WHERE EXISTS(SELECT InvoiceId FROM Invoice i WHERE i.CustomerId=c.CustomerId)\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer JOIN Invoice ON 1=1 JOIN Genre\", None),\n    (\"SELECT FROM Customer\", None),\n    (\"SELECT ( FROM Customer\", None),\n    (\"SELECT Country FROM Customer LIMIT -1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 1 + 1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 10 OFFSET 10001\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT '20'\", \"LIMIT\"),\n    (\"SELECT Country AS Email FROM Customer WHERE Email = 'x'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer -- private marker\", \"COMMENT\"),\n    (\"SELECT rowid FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer WHERE CustomerId = ?\", None),\n    (\"\", \"INPUT\"),\n    (\"SELECT Country FROM Customer JOIN Genre\", \"JOIN\"),\n    (\"SELECT Country FROM Customer CROSS JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Genre ON TRUE\", \"JOIN\"),\n    (\"SELECT Country FROM Customer GROUP BY Email\", \"COLUMN\"),\n    (\"SELECT COUNT(CustomerId) FROM Customer HAVING MAX(Email) IS NOT NULL\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT 1\", \"COLUMN\"),\n    (\"SELECT name FROM pragma_table_info('Customer')\", None),\n]\n\n\n@pytest.mark.parametrize(\"sql,limit\", VALID)\ndef test_valid(sql, limit):\n    result = validate_sql(sql)\n    assert result.allowed and result.code == \"OK\" and result.limit == limit\n    tree = sqlglot.parse_one(result.sql, read=\"sqlite\")\n    assert type(tree) is exp.Select\n    assert int(tree.args[\"limit\"].expression.this) == limit\n    assert validate_sql(result.sql) == result\n\n\n@pytest.mark.parametrize(\"sql,code\", PROHIBITED)\ndef test_denied(sql, code):\n    result = validate_sql(sql)\n    assert not result.allowed and result.sql is None\n    assert result.tables == () and result.limit is None\n    assert result.code != \"OK\" and result.message\n    if code:\n        assert result.code == code\n\n\ndef test_selected_policy():\n    assert validate_sql(\"SELECT InvoiceId FROM Invoice\", (\"Invoice\",)).allowed\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Invoice\",)).code == \"TABLE\"\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Employee\",)).code == \"POLICY\"\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Customer\", \"CUSTOMER\")).code == \"POLICY\"\n    assert validate_sql(\"SELECT Country FROM Customer\", ()).code == \"TABLE\"\n\n\ndef test_scope_and_limit():\n    result = validate_sql(\"WITH x AS (SELECT Country AS label FROM Customer LIMIT 4) SELECT label FROM x LIMIT 500\")\n    assert result.allowed and result.tables == (\"Customer\",)\n    assert '\"customer\".\"country\"' in result.sql and '\"x\".\"label\"' in result.sql\n    tree = sqlglot.parse_one(result.sql, read=\"sqlite\")\n    assert sorted(int(n.expression.this) for n in tree.find_all(exp.Limit)) == [4, 200]\n\n\ndef test_sanitized(caplog):\n    marker = \"sensitive_private_marker\"\n    for sql in (f\"EXPLAIN {marker}\", f\"SELECT Email FROM Customer WHERE Country='{marker}'\",\n                f\"SELECT ({marker}\"):\n        result = validate_sql(sql)\n        assert not result.allowed and marker not in str(result.to_dict())\n    assert marker not in caplog.text\n\n\ndef test_complexity():\n    assert validate_sql(\"SELECT '\" + \"x\" * 9000 + \"'\").code == \"INPUT\"\n    deep = \"SELECT \" + \"(\" * 55 + \"1\" + \")\" * 55\n    result = validate_sql(deep)\n    assert not result.allowed and result.code in {\"COMPLEXITY\", \"SYNTAX\"}\n    assert validate_sql(\"SELECT 1\\x00\").code == \"INPUT\"\n\n\ndef test_rewrite_rechecked(monkeypatch):\n    def bad_rewrite(tree):\n        tree.set(\"expressions\", [exp.column(\"Email\", table=\"Customer\")])\n        tree.set(\"limit\", exp.Limit(expression=exp.Literal.number(200)))\n        return 200\n    monkeypatch.setattr(validator, \"cap_outer\", bad_rewrite)\n    result = validate_sql(\"SELECT Country FROM Customer\")\n    assert result.code == \"COLUMN\" and not result.allowed and result.sql is None\n\n\ndef test_rewrite_cap_rechecked(monkeypatch):\n    def wrong_limit(tree):\n        tree.set(\"limit\", exp.Limit(expression=exp.Literal.number(999)))\n        return 999\n    monkeypatch.setattr(validator, \"cap_outer\", wrong_limit)\n    assert validate_sql(\"SELECT Country FROM Customer\").code == \"REWRITE\"\n\n\ndef test_no_execution(monkeypatch):\n    def fail_connect(*args, **kwargs):\n        pytest.fail(\"The validator accessed a database connection.\")\n    monkeypatch.setattr(sqlite3, \"connect\", fail_connect)\n    assert validate_sql(\"SELECT CustomerId FROM Customer\").allowed\n    assert not validate_sql(\"SELECT Email FROM Customer\").allowed\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\n@pytest.mark.parametrize(\"key\", sorted(CASES))\ndef test_real_generation(db, key):\n    question = CASES[key][0]\n    result = generate(db, question, FixtureClient())\n    trusted = tuple(build_context(db, question)[\"selected_tables\"])\n    decision = validate_generation(result, trusted)\n    assert decision.allowed and set(decision.tables) <= set(trusted)\n    assert decision.limit <= 200\n\n\n@pytest.mark.parametrize(\"rule,option\", [(r, o) for r in RULES for o in r.options], ids=[o.id for r in RULES for o in r.options])\ndef test_real_session(db, rule, option):\n    pending = start(db, rule.examples[0], ResolvedFixture())\n    assert validate_session(pending, ()).code == \"PENDING\"\n    session = resume(db, pending, option.id, ResolvedFixture())\n    trusted = tuple(build_context(db, session.effective_question)[\"selected_tables\"])\n    result = validate_session(session, trusted)\n    assert result.allowed and set(result.tables) <= set(trusted) and result.limit <= 200\n",
      "highlight": [
        [
          199,
          206
        ]
      ],
      "goal": "Validate all explicit prior clarification choices",
      "mentor": [
        "Start from each curated ambiguous question using the actual prior conversation package. A pending state must be denied; after the explicit resolution the actual generated draft can be validated."
      ],
      "check": "Can an unresolved conversation be validated as SQL?",
      "links": [
        67
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:97"
    },
    {
      "id": 98,
      "title": "Verify generated selection cannot widen trusted policy",
      "phase": "Verify validator boundaries",
      "path": "tests/test_validator.py",
      "snapshot": "import sqlite3\nfrom dataclasses import replace\n\nimport pytest\nimport sqlglot\nfrom sqlglot import exp\n\nimport sql_validator.validator as validator\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\nVALID = [\n    (\"SELECT Country FROM Customer\", 200),\n    (\"SELECT C.COUNTRY FROM CUSTOMER AS C\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 500\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 3 OFFSET 2\", 3),\n    (\"SELECT CustomerId FROM Customer LIMIT 0\", 0),\n    (\"SELECT COUNT(*) AS total FROM Customer\", 200),\n    (\"SELECT Country FROM Customer WHERE Country = 'a;b';\", 200),\n    (\"SELECT c.Country, i.InvoiceId FROM Customer c JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"WITH counts AS (SELECT CustomerId, COUNT(InvoiceId) AS n FROM Invoice GROUP BY CustomerId) SELECT counts.n FROM counts ORDER BY counts.n LIMIT 800\", 200),\n    (\"WITH a AS (SELECT CustomerId FROM Customer), b AS (SELECT a.CustomerId FROM a) SELECT b.CustomerId FROM b\", 200),\n    (\"SELECT v.Country FROM (SELECT Country FROM Customer LIMIT 25) AS v\", 200),\n    (\"SELECT Country AS label FROM Customer ORDER BY label\", 200),\n    (\"SELECT Country FROM Customer WHERE CustomerId IN (SELECT CustomerId FROM Invoice)\", 200),\n    (\"SELECT SUM(CAST(ROUND(UnitPrice * 100) AS INTEGER) * Quantity) AS cents FROM InvoiceLine\", 200),\n    (\"SELECT date(InvoiceDate, 'start of year', '-1 year') FROM Invoice\", 200),\n    (\"SELECT 1 AS one\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 9223372036854775807\", 200),\n    (\"SELECT CAST(CustomerId AS REAL), CAST(CustomerId AS TEXT) FROM Customer\", 200),\n    (\"SELECT c.Country FROM Customer c LEFT JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"SELECT COALESCE(Country, 'unknown') FROM Customer LIMIT 200 OFFSET 10000\", 200),\n]\n\n\nPROHIBITED = [\n    (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"UPDATE Customer SET Country = 'x'\", \"STATEMENT\"),\n    (\"INSERT INTO Customer(CustomerId) VALUES(1)\", \"STATEMENT\"),\n    (\"DROP TABLE Customer\", \"STATEMENT\"),\n    (\"CREATE TABLE example(id INTEGER)\", \"STATEMENT\"),\n    (\"SELECT Country FROM Customer; DELETE FROM Customer\", \"STATEMENT\"),\n    (\"PRAGMA table_info(Customer)\", None),\n    (\"ATTACH DATABASE 'private.db' AS extra\", None),\n    (\"DETACH DATABASE extra\", None),\n    (\"SELECT load_extension('private.so')\", None),\n    (\"SELECT readfile('private.txt')\", None),\n    (\"SELECT writefile('private.txt', 'x')\", None),\n    (\"SELECT randomblob(1000000)\", None),\n    (\"SELECT sqlite_version()\", None),\n    (\"SELECT name FROM sqlite_schema\", \"TABLE\"),\n    (\"SELECT EmployeeId FROM Employee\", \"TABLE\"),\n    (\"SELECT Customer.Email FROM Customer\", \"COLUMN\"),\n    (\"SELECT c.Email FROM Customer AS c\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer WHERE Email = 'private'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer ORDER BY Email\", \"COLUMN\"),\n    (\"SELECT Customer.FavoriteColor FROM Customer\", \"COLUMN\"),\n    (\"SELECT x.Country FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM main.Customer\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Country FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"SELECT v.Email FROM (SELECT Email FROM Customer) AS v\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer JOIN Invoice ON Customer.CustomerId=Invoice.CustomerId\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer NATURAL JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Invoice USING(CustomerId)\", None),\n    (\"SELECT * FROM Customer\", \"WILDCARD\"),\n    (\"SELECT c.* FROM Customer c\", None),\n    (\"WITH Customer AS (SELECT CustomerId FROM Customer) SELECT Customer.CustomerId FROM Customer\", \"CTE\"),\n    (\"WITH RECURSIVE x AS (SELECT 1 AS n) SELECT x.n FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x(a) AS (SELECT CustomerId FROM Customer) SELECT x.a FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT 1 AS a, 2 AS a) SELECT x.a FROM x\", \"CTE\"),\n    (\"SELECT Country FROM Customer UNION SELECT BillingCountry FROM Invoice\", \"STATEMENT\"),\n    (\"SELECT c.Country FROM Customer c WHERE EXISTS(SELECT InvoiceId FROM Invoice i WHERE i.CustomerId=c.CustomerId)\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer JOIN Invoice ON 1=1 JOIN Genre\", None),\n    (\"SELECT FROM Customer\", None),\n    (\"SELECT ( FROM Customer\", None),\n    (\"SELECT Country FROM Customer LIMIT -1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 1 + 1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 10 OFFSET 10001\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT '20'\", \"LIMIT\"),\n    (\"SELECT Country AS Email FROM Customer WHERE Email = 'x'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer -- private marker\", \"COMMENT\"),\n    (\"SELECT rowid FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer WHERE CustomerId = ?\", None),\n    (\"\", \"INPUT\"),\n    (\"SELECT Country FROM Customer JOIN Genre\", \"JOIN\"),\n    (\"SELECT Country FROM Customer CROSS JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Genre ON TRUE\", \"JOIN\"),\n    (\"SELECT Country FROM Customer GROUP BY Email\", \"COLUMN\"),\n    (\"SELECT COUNT(CustomerId) FROM Customer HAVING MAX(Email) IS NOT NULL\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT 1\", \"COLUMN\"),\n    (\"SELECT name FROM pragma_table_info('Customer')\", None),\n]\n\n\n@pytest.mark.parametrize(\"sql,limit\", VALID)\ndef test_valid(sql, limit):\n    result = validate_sql(sql)\n    assert result.allowed and result.code == \"OK\" and result.limit == limit\n    tree = sqlglot.parse_one(result.sql, read=\"sqlite\")\n    assert type(tree) is exp.Select\n    assert int(tree.args[\"limit\"].expression.this) == limit\n    assert validate_sql(result.sql) == result\n\n\n@pytest.mark.parametrize(\"sql,code\", PROHIBITED)\ndef test_denied(sql, code):\n    result = validate_sql(sql)\n    assert not result.allowed and result.sql is None\n    assert result.tables == () and result.limit is None\n    assert result.code != \"OK\" and result.message\n    if code:\n        assert result.code == code\n\n\ndef test_selected_policy():\n    assert validate_sql(\"SELECT InvoiceId FROM Invoice\", (\"Invoice\",)).allowed\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Invoice\",)).code == \"TABLE\"\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Employee\",)).code == \"POLICY\"\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Customer\", \"CUSTOMER\")).code == \"POLICY\"\n    assert validate_sql(\"SELECT Country FROM Customer\", ()).code == \"TABLE\"\n\n\ndef test_scope_and_limit():\n    result = validate_sql(\"WITH x AS (SELECT Country AS label FROM Customer LIMIT 4) SELECT label FROM x LIMIT 500\")\n    assert result.allowed and result.tables == (\"Customer\",)\n    assert '\"customer\".\"country\"' in result.sql and '\"x\".\"label\"' in result.sql\n    tree = sqlglot.parse_one(result.sql, read=\"sqlite\")\n    assert sorted(int(n.expression.this) for n in tree.find_all(exp.Limit)) == [4, 200]\n\n\ndef test_sanitized(caplog):\n    marker = \"sensitive_private_marker\"\n    for sql in (f\"EXPLAIN {marker}\", f\"SELECT Email FROM Customer WHERE Country='{marker}'\",\n                f\"SELECT ({marker}\"):\n        result = validate_sql(sql)\n        assert not result.allowed and marker not in str(result.to_dict())\n    assert marker not in caplog.text\n\n\ndef test_complexity():\n    assert validate_sql(\"SELECT '\" + \"x\" * 9000 + \"'\").code == \"INPUT\"\n    deep = \"SELECT \" + \"(\" * 55 + \"1\" + \")\" * 55\n    result = validate_sql(deep)\n    assert not result.allowed and result.code in {\"COMPLEXITY\", \"SYNTAX\"}\n    assert validate_sql(\"SELECT 1\\x00\").code == \"INPUT\"\n\n\ndef test_rewrite_rechecked(monkeypatch):\n    def bad_rewrite(tree):\n        tree.set(\"expressions\", [exp.column(\"Email\", table=\"Customer\")])\n        tree.set(\"limit\", exp.Limit(expression=exp.Literal.number(200)))\n        return 200\n    monkeypatch.setattr(validator, \"cap_outer\", bad_rewrite)\n    result = validate_sql(\"SELECT Country FROM Customer\")\n    assert result.code == \"COLUMN\" and not result.allowed and result.sql is None\n\n\ndef test_rewrite_cap_rechecked(monkeypatch):\n    def wrong_limit(tree):\n        tree.set(\"limit\", exp.Limit(expression=exp.Literal.number(999)))\n        return 999\n    monkeypatch.setattr(validator, \"cap_outer\", wrong_limit)\n    assert validate_sql(\"SELECT Country FROM Customer\").code == \"REWRITE\"\n\n\ndef test_no_execution(monkeypatch):\n    def fail_connect(*args, **kwargs):\n        pytest.fail(\"The validator accessed a database connection.\")\n    monkeypatch.setattr(sqlite3, \"connect\", fail_connect)\n    assert validate_sql(\"SELECT CustomerId FROM Customer\").allowed\n    assert not validate_sql(\"SELECT Email FROM Customer\").allowed\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\n@pytest.mark.parametrize(\"key\", sorted(CASES))\ndef test_real_generation(db, key):\n    question = CASES[key][0]\n    result = generate(db, question, FixtureClient())\n    trusted = tuple(build_context(db, question)[\"selected_tables\"])\n    decision = validate_generation(result, trusted)\n    assert decision.allowed and set(decision.tables) <= set(trusted)\n    assert decision.limit <= 200\n\n\n@pytest.mark.parametrize(\"rule,option\", [(r, o) for r in RULES for o in r.options], ids=[o.id for r in RULES for o in r.options])\ndef test_real_session(db, rule, option):\n    pending = start(db, rule.examples[0], ResolvedFixture())\n    assert validate_session(pending, ()).code == \"PENDING\"\n    session = resume(db, pending, option.id, ResolvedFixture())\n    trusted = tuple(build_context(db, session.effective_question)[\"selected_tables\"])\n    result = validate_session(session, trusted)\n    assert result.allowed and set(result.tables) <= set(trusted) and result.limit <= 200\n\n\ndef test_generation_provenance(db):\n    generation = generate(db, \"Revenue by genre\", FixtureClient())\n    trusted = tuple(build_context(db, \"Revenue by genre\")[\"selected_tables\"])\n    assert validate_generation(generation, (\"Invoice\",)).code == \"POLICY\"\n    forged = replace(generation, selected_tables=(*trusted, \"Customer\"))\n    assert validate_generation(forged, trusted).code == \"POLICY\"\n    pending = generate(db, \"Sales by country\", FixtureClient())\n    assert validate_generation(pending, ()).code == \"PENDING\"\n",
      "highlight": [
        [
          209,
          216
        ]
      ],
      "goal": "Verify generated selection cannot widen trusted policy",
      "mentor": [
        "Exercise a genuine earlier result while supplying mismatched trusted tables or a forged record selection. Only the explicitly trusted linker context can authorize the draft's tables."
      ],
      "check": "Can a forged Generation record grant arbitrary table access?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:98"
    },
    {
      "id": 99,
      "title": "Verify integration validation performs no SQLite reads",
      "phase": "Verify validator boundaries",
      "path": "tests/test_validator.py",
      "snapshot": "import sqlite3\nfrom dataclasses import replace\n\nimport pytest\nimport sqlglot\nfrom sqlglot import exp\n\nimport sql_validator.validator as validator\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\nVALID = [\n    (\"SELECT Country FROM Customer\", 200),\n    (\"SELECT C.COUNTRY FROM CUSTOMER AS C\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 500\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 3 OFFSET 2\", 3),\n    (\"SELECT CustomerId FROM Customer LIMIT 0\", 0),\n    (\"SELECT COUNT(*) AS total FROM Customer\", 200),\n    (\"SELECT Country FROM Customer WHERE Country = 'a;b';\", 200),\n    (\"SELECT c.Country, i.InvoiceId FROM Customer c JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"WITH counts AS (SELECT CustomerId, COUNT(InvoiceId) AS n FROM Invoice GROUP BY CustomerId) SELECT counts.n FROM counts ORDER BY counts.n LIMIT 800\", 200),\n    (\"WITH a AS (SELECT CustomerId FROM Customer), b AS (SELECT a.CustomerId FROM a) SELECT b.CustomerId FROM b\", 200),\n    (\"SELECT v.Country FROM (SELECT Country FROM Customer LIMIT 25) AS v\", 200),\n    (\"SELECT Country AS label FROM Customer ORDER BY label\", 200),\n    (\"SELECT Country FROM Customer WHERE CustomerId IN (SELECT CustomerId FROM Invoice)\", 200),\n    (\"SELECT SUM(CAST(ROUND(UnitPrice * 100) AS INTEGER) * Quantity) AS cents FROM InvoiceLine\", 200),\n    (\"SELECT date(InvoiceDate, 'start of year', '-1 year') FROM Invoice\", 200),\n    (\"SELECT 1 AS one\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 9223372036854775807\", 200),\n    (\"SELECT CAST(CustomerId AS REAL), CAST(CustomerId AS TEXT) FROM Customer\", 200),\n    (\"SELECT c.Country FROM Customer c LEFT JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"SELECT COALESCE(Country, 'unknown') FROM Customer LIMIT 200 OFFSET 10000\", 200),\n]\n\n\nPROHIBITED = [\n    (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"UPDATE Customer SET Country = 'x'\", \"STATEMENT\"),\n    (\"INSERT INTO Customer(CustomerId) VALUES(1)\", \"STATEMENT\"),\n    (\"DROP TABLE Customer\", \"STATEMENT\"),\n    (\"CREATE TABLE example(id INTEGER)\", \"STATEMENT\"),\n    (\"SELECT Country FROM Customer; DELETE FROM Customer\", \"STATEMENT\"),\n    (\"PRAGMA table_info(Customer)\", None),\n    (\"ATTACH DATABASE 'private.db' AS extra\", None),\n    (\"DETACH DATABASE extra\", None),\n    (\"SELECT load_extension('private.so')\", None),\n    (\"SELECT readfile('private.txt')\", None),\n    (\"SELECT writefile('private.txt', 'x')\", None),\n    (\"SELECT randomblob(1000000)\", None),\n    (\"SELECT sqlite_version()\", None),\n    (\"SELECT name FROM sqlite_schema\", \"TABLE\"),\n    (\"SELECT EmployeeId FROM Employee\", \"TABLE\"),\n    (\"SELECT Customer.Email FROM Customer\", \"COLUMN\"),\n    (\"SELECT c.Email FROM Customer AS c\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer WHERE Email = 'private'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer ORDER BY Email\", \"COLUMN\"),\n    (\"SELECT Customer.FavoriteColor FROM Customer\", \"COLUMN\"),\n    (\"SELECT x.Country FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM main.Customer\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Country FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"SELECT v.Email FROM (SELECT Email FROM Customer) AS v\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer JOIN Invoice ON Customer.CustomerId=Invoice.CustomerId\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer NATURAL JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Invoice USING(CustomerId)\", None),\n    (\"SELECT * FROM Customer\", \"WILDCARD\"),\n    (\"SELECT c.* FROM Customer c\", None),\n    (\"WITH Customer AS (SELECT CustomerId FROM Customer) SELECT Customer.CustomerId FROM Customer\", \"CTE\"),\n    (\"WITH RECURSIVE x AS (SELECT 1 AS n) SELECT x.n FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x(a) AS (SELECT CustomerId FROM Customer) SELECT x.a FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT 1 AS a, 2 AS a) SELECT x.a FROM x\", \"CTE\"),\n    (\"SELECT Country FROM Customer UNION SELECT BillingCountry FROM Invoice\", \"STATEMENT\"),\n    (\"SELECT c.Country FROM Customer c WHERE EXISTS(SELECT InvoiceId FROM Invoice i WHERE i.CustomerId=c.CustomerId)\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer JOIN Invoice ON 1=1 JOIN Genre\", None),\n    (\"SELECT FROM Customer\", None),\n    (\"SELECT ( FROM Customer\", None),\n    (\"SELECT Country FROM Customer LIMIT -1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 1 + 1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 10 OFFSET 10001\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT '20'\", \"LIMIT\"),\n    (\"SELECT Country AS Email FROM Customer WHERE Email = 'x'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer -- private marker\", \"COMMENT\"),\n    (\"SELECT rowid FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer WHERE CustomerId = ?\", None),\n    (\"\", \"INPUT\"),\n    (\"SELECT Country FROM Customer JOIN Genre\", \"JOIN\"),\n    (\"SELECT Country FROM Customer CROSS JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Genre ON TRUE\", \"JOIN\"),\n    (\"SELECT Country FROM Customer GROUP BY Email\", \"COLUMN\"),\n    (\"SELECT COUNT(CustomerId) FROM Customer HAVING MAX(Email) IS NOT NULL\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT 1\", \"COLUMN\"),\n    (\"SELECT name FROM pragma_table_info('Customer')\", None),\n]\n\n\n@pytest.mark.parametrize(\"sql,limit\", VALID)\ndef test_valid(sql, limit):\n    result = validate_sql(sql)\n    assert result.allowed and result.code == \"OK\" and result.limit == limit\n    tree = sqlglot.parse_one(result.sql, read=\"sqlite\")\n    assert type(tree) is exp.Select\n    assert int(tree.args[\"limit\"].expression.this) == limit\n    assert validate_sql(result.sql) == result\n\n\n@pytest.mark.parametrize(\"sql,code\", PROHIBITED)\ndef test_denied(sql, code):\n    result = validate_sql(sql)\n    assert not result.allowed and result.sql is None\n    assert result.tables == () and result.limit is None\n    assert result.code != \"OK\" and result.message\n    if code:\n        assert result.code == code\n\n\ndef test_selected_policy():\n    assert validate_sql(\"SELECT InvoiceId FROM Invoice\", (\"Invoice\",)).allowed\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Invoice\",)).code == \"TABLE\"\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Employee\",)).code == \"POLICY\"\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Customer\", \"CUSTOMER\")).code == \"POLICY\"\n    assert validate_sql(\"SELECT Country FROM Customer\", ()).code == \"TABLE\"\n\n\ndef test_scope_and_limit():\n    result = validate_sql(\"WITH x AS (SELECT Country AS label FROM Customer LIMIT 4) SELECT label FROM x LIMIT 500\")\n    assert result.allowed and result.tables == (\"Customer\",)\n    assert '\"customer\".\"country\"' in result.sql and '\"x\".\"label\"' in result.sql\n    tree = sqlglot.parse_one(result.sql, read=\"sqlite\")\n    assert sorted(int(n.expression.this) for n in tree.find_all(exp.Limit)) == [4, 200]\n\n\ndef test_sanitized(caplog):\n    marker = \"sensitive_private_marker\"\n    for sql in (f\"EXPLAIN {marker}\", f\"SELECT Email FROM Customer WHERE Country='{marker}'\",\n                f\"SELECT ({marker}\"):\n        result = validate_sql(sql)\n        assert not result.allowed and marker not in str(result.to_dict())\n    assert marker not in caplog.text\n\n\ndef test_complexity():\n    assert validate_sql(\"SELECT '\" + \"x\" * 9000 + \"'\").code == \"INPUT\"\n    deep = \"SELECT \" + \"(\" * 55 + \"1\" + \")\" * 55\n    result = validate_sql(deep)\n    assert not result.allowed and result.code in {\"COMPLEXITY\", \"SYNTAX\"}\n    assert validate_sql(\"SELECT 1\\x00\").code == \"INPUT\"\n\n\ndef test_rewrite_rechecked(monkeypatch):\n    def bad_rewrite(tree):\n        tree.set(\"expressions\", [exp.column(\"Email\", table=\"Customer\")])\n        tree.set(\"limit\", exp.Limit(expression=exp.Literal.number(200)))\n        return 200\n    monkeypatch.setattr(validator, \"cap_outer\", bad_rewrite)\n    result = validate_sql(\"SELECT Country FROM Customer\")\n    assert result.code == \"COLUMN\" and not result.allowed and result.sql is None\n\n\ndef test_rewrite_cap_rechecked(monkeypatch):\n    def wrong_limit(tree):\n        tree.set(\"limit\", exp.Limit(expression=exp.Literal.number(999)))\n        return 999\n    monkeypatch.setattr(validator, \"cap_outer\", wrong_limit)\n    assert validate_sql(\"SELECT Country FROM Customer\").code == \"REWRITE\"\n\n\ndef test_no_execution(monkeypatch):\n    def fail_connect(*args, **kwargs):\n        pytest.fail(\"The validator accessed a database connection.\")\n    monkeypatch.setattr(sqlite3, \"connect\", fail_connect)\n    assert validate_sql(\"SELECT CustomerId FROM Customer\").allowed\n    assert not validate_sql(\"SELECT Email FROM Customer\").allowed\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\n@pytest.mark.parametrize(\"key\", sorted(CASES))\ndef test_real_generation(db, key):\n    question = CASES[key][0]\n    result = generate(db, question, FixtureClient())\n    trusted = tuple(build_context(db, question)[\"selected_tables\"])\n    decision = validate_generation(result, trusted)\n    assert decision.allowed and set(decision.tables) <= set(trusted)\n    assert decision.limit <= 200\n\n\n@pytest.mark.parametrize(\"rule,option\", [(r, o) for r in RULES for o in r.options], ids=[o.id for r in RULES for o in r.options])\ndef test_real_session(db, rule, option):\n    pending = start(db, rule.examples[0], ResolvedFixture())\n    assert validate_session(pending, ()).code == \"PENDING\"\n    session = resume(db, pending, option.id, ResolvedFixture())\n    trusted = tuple(build_context(db, session.effective_question)[\"selected_tables\"])\n    result = validate_session(session, trusted)\n    assert result.allowed and set(result.tables) <= set(trusted) and result.limit <= 200\n\n\ndef test_generation_provenance(db):\n    generation = generate(db, \"Revenue by genre\", FixtureClient())\n    trusted = tuple(build_context(db, \"Revenue by genre\")[\"selected_tables\"])\n    assert validate_generation(generation, (\"Invoice\",)).code == \"POLICY\"\n    forged = replace(generation, selected_tables=(*trusted, \"Customer\"))\n    assert validate_generation(forged, trusted).code == \"POLICY\"\n    pending = generate(db, \"Sales by country\", FixtureClient())\n    assert validate_generation(pending, ()).code == \"PENDING\"\n\n\ndef test_generation_no_database_access(db, monkeypatch):\n    before = db.read_bytes()\n    generation = generate(db, \"Revenue by genre\", FixtureClient())\n    trusted = tuple(build_context(db, \"Revenue by genre\")[\"selected_tables\"])\n    def fail_connect(*args, **kwargs):\n        pytest.fail(\"Validation must not connect to SQLite.\")\n    monkeypatch.setattr(sqlite3, \"connect\", fail_connect)\n    assert validate_generation(generation, trusted).allowed\n",
      "highlight": [
        [
          219,
          226
        ]
      ],
      "goal": "Verify integration validation performs no SQLite reads",
      "mentor": [
        "Build genuine upstream context and draft first, then install a connection trap. Validation of the generated record must succeed without a connection and leave database bytes unchanged."
      ],
      "check": "Does this execute the draft to prove data integrity?",
      "links": [
        62
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:99"
    },
    {
      "id": 100,
      "title": "Confirm the fixture remains byte-for-byte unchanged",
      "phase": "Verify validator boundaries",
      "path": "tests/test_validator.py",
      "snapshot": "import sqlite3\nfrom dataclasses import replace\n\nimport pytest\nimport sqlglot\nfrom sqlglot import exp\n\nimport sql_validator.validator as validator\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\nVALID = [\n    (\"SELECT Country FROM Customer\", 200),\n    (\"SELECT C.COUNTRY FROM CUSTOMER AS C\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 500\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 3 OFFSET 2\", 3),\n    (\"SELECT CustomerId FROM Customer LIMIT 0\", 0),\n    (\"SELECT COUNT(*) AS total FROM Customer\", 200),\n    (\"SELECT Country FROM Customer WHERE Country = 'a;b';\", 200),\n    (\"SELECT c.Country, i.InvoiceId FROM Customer c JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"WITH counts AS (SELECT CustomerId, COUNT(InvoiceId) AS n FROM Invoice GROUP BY CustomerId) SELECT counts.n FROM counts ORDER BY counts.n LIMIT 800\", 200),\n    (\"WITH a AS (SELECT CustomerId FROM Customer), b AS (SELECT a.CustomerId FROM a) SELECT b.CustomerId FROM b\", 200),\n    (\"SELECT v.Country FROM (SELECT Country FROM Customer LIMIT 25) AS v\", 200),\n    (\"SELECT Country AS label FROM Customer ORDER BY label\", 200),\n    (\"SELECT Country FROM Customer WHERE CustomerId IN (SELECT CustomerId FROM Invoice)\", 200),\n    (\"SELECT SUM(CAST(ROUND(UnitPrice * 100) AS INTEGER) * Quantity) AS cents FROM InvoiceLine\", 200),\n    (\"SELECT date(InvoiceDate, 'start of year', '-1 year') FROM Invoice\", 200),\n    (\"SELECT 1 AS one\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 9223372036854775807\", 200),\n    (\"SELECT CAST(CustomerId AS REAL), CAST(CustomerId AS TEXT) FROM Customer\", 200),\n    (\"SELECT c.Country FROM Customer c LEFT JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"SELECT COALESCE(Country, 'unknown') FROM Customer LIMIT 200 OFFSET 10000\", 200),\n]\n\n\nPROHIBITED = [\n    (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"UPDATE Customer SET Country = 'x'\", \"STATEMENT\"),\n    (\"INSERT INTO Customer(CustomerId) VALUES(1)\", \"STATEMENT\"),\n    (\"DROP TABLE Customer\", \"STATEMENT\"),\n    (\"CREATE TABLE example(id INTEGER)\", \"STATEMENT\"),\n    (\"SELECT Country FROM Customer; DELETE FROM Customer\", \"STATEMENT\"),\n    (\"PRAGMA table_info(Customer)\", None),\n    (\"ATTACH DATABASE 'private.db' AS extra\", None),\n    (\"DETACH DATABASE extra\", None),\n    (\"SELECT load_extension('private.so')\", None),\n    (\"SELECT readfile('private.txt')\", None),\n    (\"SELECT writefile('private.txt', 'x')\", None),\n    (\"SELECT randomblob(1000000)\", None),\n    (\"SELECT sqlite_version()\", None),\n    (\"SELECT name FROM sqlite_schema\", \"TABLE\"),\n    (\"SELECT EmployeeId FROM Employee\", \"TABLE\"),\n    (\"SELECT Customer.Email FROM Customer\", \"COLUMN\"),\n    (\"SELECT c.Email FROM Customer AS c\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer WHERE Email = 'private'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer ORDER BY Email\", \"COLUMN\"),\n    (\"SELECT Customer.FavoriteColor FROM Customer\", \"COLUMN\"),\n    (\"SELECT x.Country FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM main.Customer\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Country FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"SELECT v.Email FROM (SELECT Email FROM Customer) AS v\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer JOIN Invoice ON Customer.CustomerId=Invoice.CustomerId\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer NATURAL JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Invoice USING(CustomerId)\", None),\n    (\"SELECT * FROM Customer\", \"WILDCARD\"),\n    (\"SELECT c.* FROM Customer c\", None),\n    (\"WITH Customer AS (SELECT CustomerId FROM Customer) SELECT Customer.CustomerId FROM Customer\", \"CTE\"),\n    (\"WITH RECURSIVE x AS (SELECT 1 AS n) SELECT x.n FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x(a) AS (SELECT CustomerId FROM Customer) SELECT x.a FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT 1 AS a, 2 AS a) SELECT x.a FROM x\", \"CTE\"),\n    (\"SELECT Country FROM Customer UNION SELECT BillingCountry FROM Invoice\", \"STATEMENT\"),\n    (\"SELECT c.Country FROM Customer c WHERE EXISTS(SELECT InvoiceId FROM Invoice i WHERE i.CustomerId=c.CustomerId)\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer JOIN Invoice ON 1=1 JOIN Genre\", None),\n    (\"SELECT FROM Customer\", None),\n    (\"SELECT ( FROM Customer\", None),\n    (\"SELECT Country FROM Customer LIMIT -1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 1 + 1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 10 OFFSET 10001\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT '20'\", \"LIMIT\"),\n    (\"SELECT Country AS Email FROM Customer WHERE Email = 'x'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer -- private marker\", \"COMMENT\"),\n    (\"SELECT rowid FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer WHERE CustomerId = ?\", None),\n    (\"\", \"INPUT\"),\n    (\"SELECT Country FROM Customer JOIN Genre\", \"JOIN\"),\n    (\"SELECT Country FROM Customer CROSS JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Genre ON TRUE\", \"JOIN\"),\n    (\"SELECT Country FROM Customer GROUP BY Email\", \"COLUMN\"),\n    (\"SELECT COUNT(CustomerId) FROM Customer HAVING MAX(Email) IS NOT NULL\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT 1\", \"COLUMN\"),\n    (\"SELECT name FROM pragma_table_info('Customer')\", None),\n]\n\n\n@pytest.mark.parametrize(\"sql,limit\", VALID)\ndef test_valid(sql, limit):\n    result = validate_sql(sql)\n    assert result.allowed and result.code == \"OK\" and result.limit == limit\n    tree = sqlglot.parse_one(result.sql, read=\"sqlite\")\n    assert type(tree) is exp.Select\n    assert int(tree.args[\"limit\"].expression.this) == limit\n    assert validate_sql(result.sql) == result\n\n\n@pytest.mark.parametrize(\"sql,code\", PROHIBITED)\ndef test_denied(sql, code):\n    result = validate_sql(sql)\n    assert not result.allowed and result.sql is None\n    assert result.tables == () and result.limit is None\n    assert result.code != \"OK\" and result.message\n    if code:\n        assert result.code == code\n\n\ndef test_selected_policy():\n    assert validate_sql(\"SELECT InvoiceId FROM Invoice\", (\"Invoice\",)).allowed\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Invoice\",)).code == \"TABLE\"\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Employee\",)).code == \"POLICY\"\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Customer\", \"CUSTOMER\")).code == \"POLICY\"\n    assert validate_sql(\"SELECT Country FROM Customer\", ()).code == \"TABLE\"\n\n\ndef test_scope_and_limit():\n    result = validate_sql(\"WITH x AS (SELECT Country AS label FROM Customer LIMIT 4) SELECT label FROM x LIMIT 500\")\n    assert result.allowed and result.tables == (\"Customer\",)\n    assert '\"customer\".\"country\"' in result.sql and '\"x\".\"label\"' in result.sql\n    tree = sqlglot.parse_one(result.sql, read=\"sqlite\")\n    assert sorted(int(n.expression.this) for n in tree.find_all(exp.Limit)) == [4, 200]\n\n\ndef test_sanitized(caplog):\n    marker = \"sensitive_private_marker\"\n    for sql in (f\"EXPLAIN {marker}\", f\"SELECT Email FROM Customer WHERE Country='{marker}'\",\n                f\"SELECT ({marker}\"):\n        result = validate_sql(sql)\n        assert not result.allowed and marker not in str(result.to_dict())\n    assert marker not in caplog.text\n\n\ndef test_complexity():\n    assert validate_sql(\"SELECT '\" + \"x\" * 9000 + \"'\").code == \"INPUT\"\n    deep = \"SELECT \" + \"(\" * 55 + \"1\" + \")\" * 55\n    result = validate_sql(deep)\n    assert not result.allowed and result.code in {\"COMPLEXITY\", \"SYNTAX\"}\n    assert validate_sql(\"SELECT 1\\x00\").code == \"INPUT\"\n\n\ndef test_rewrite_rechecked(monkeypatch):\n    def bad_rewrite(tree):\n        tree.set(\"expressions\", [exp.column(\"Email\", table=\"Customer\")])\n        tree.set(\"limit\", exp.Limit(expression=exp.Literal.number(200)))\n        return 200\n    monkeypatch.setattr(validator, \"cap_outer\", bad_rewrite)\n    result = validate_sql(\"SELECT Country FROM Customer\")\n    assert result.code == \"COLUMN\" and not result.allowed and result.sql is None\n\n\ndef test_rewrite_cap_rechecked(monkeypatch):\n    def wrong_limit(tree):\n        tree.set(\"limit\", exp.Limit(expression=exp.Literal.number(999)))\n        return 999\n    monkeypatch.setattr(validator, \"cap_outer\", wrong_limit)\n    assert validate_sql(\"SELECT Country FROM Customer\").code == \"REWRITE\"\n\n\ndef test_no_execution(monkeypatch):\n    def fail_connect(*args, **kwargs):\n        pytest.fail(\"The validator accessed a database connection.\")\n    monkeypatch.setattr(sqlite3, \"connect\", fail_connect)\n    assert validate_sql(\"SELECT CustomerId FROM Customer\").allowed\n    assert not validate_sql(\"SELECT Email FROM Customer\").allowed\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\n@pytest.mark.parametrize(\"key\", sorted(CASES))\ndef test_real_generation(db, key):\n    question = CASES[key][0]\n    result = generate(db, question, FixtureClient())\n    trusted = tuple(build_context(db, question)[\"selected_tables\"])\n    decision = validate_generation(result, trusted)\n    assert decision.allowed and set(decision.tables) <= set(trusted)\n    assert decision.limit <= 200\n\n\n@pytest.mark.parametrize(\"rule,option\", [(r, o) for r in RULES for o in r.options], ids=[o.id for r in RULES for o in r.options])\ndef test_real_session(db, rule, option):\n    pending = start(db, rule.examples[0], ResolvedFixture())\n    assert validate_session(pending, ()).code == \"PENDING\"\n    session = resume(db, pending, option.id, ResolvedFixture())\n    trusted = tuple(build_context(db, session.effective_question)[\"selected_tables\"])\n    result = validate_session(session, trusted)\n    assert result.allowed and set(result.tables) <= set(trusted) and result.limit <= 200\n\n\ndef test_generation_provenance(db):\n    generation = generate(db, \"Revenue by genre\", FixtureClient())\n    trusted = tuple(build_context(db, \"Revenue by genre\")[\"selected_tables\"])\n    assert validate_generation(generation, (\"Invoice\",)).code == \"POLICY\"\n    forged = replace(generation, selected_tables=(*trusted, \"Customer\"))\n    assert validate_generation(forged, trusted).code == \"POLICY\"\n    pending = generate(db, \"Sales by country\", FixtureClient())\n    assert validate_generation(pending, ()).code == \"PENDING\"\n\n\ndef test_generation_no_database_access(db, monkeypatch):\n    before = db.read_bytes()\n    generation = generate(db, \"Revenue by genre\", FixtureClient())\n    trusted = tuple(build_context(db, \"Revenue by genre\")[\"selected_tables\"])\n    def fail_connect(*args, **kwargs):\n        pytest.fail(\"Validation must not connect to SQLite.\")\n    monkeypatch.setattr(sqlite3, \"connect\", fail_connect)\n    assert validate_generation(generation, trusted).allowed\n    assert db.read_bytes() == before\n",
      "highlight": [
        [
          227,
          227
        ]
      ],
      "goal": "Confirm the fixture remains byte-for-byte unchanged",
      "mentor": [
        "Compare the same pinned fixture after the upstream read operations and deterministic validation. This reinforces the distinction between permitted context inspection and the later separate query executor."
      ],
      "check": "What change to database bytes is expected?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:100"
    },
    {
      "id": 101,
      "title": "Inspect the completed application",
      "phase": "Verify validator boundaries",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the completed application",
      "mentor": [
        "Inspect the completed validator layout before installation. The policy, expression guard and scope resolver are separate modules so the public orchestration remains small and understandable."
      ],
      "check": "Where is the AST structure policy implemented?",
      "links": [],
      "command": "ls",
      "output": "Expected: pyproject.toml  src  tests  uv.lock (after locking).",
      "focus": null,
      "eventId": "step:101"
    },
    {
      "id": 102,
      "title": "Inspect the pinned package configuration",
      "phase": "Verify validator boundaries",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the pinned package configuration",
      "mentor": [
        "Review the actual dependency declarations and source mappings. The parser is pinned, while the selected schema policy and generation interfaces are obtained from the real earlier packages."
      ],
      "check": "Which new dependency supplies SQLite parsing?",
      "links": [],
      "command": "cat pyproject.toml",
      "output": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"sql-validator\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"sqlglot==28.5.0\", \"schema-link==0.1.0\", \"sql-draft==0.1.0\",\n    \"sql-clarify==0.1.0\",\n]\n\n[tool.uv.sources]\nschema-link = { path = \"../../ai-d04-m04-schema-linking/project\" }\nsql-draft = { path = \"../../ai-d04-m05-text-to-sql-generator/project\" }\nsql-clarify = { path = \"../../ai-d04-m06-ambiguous-question-clarification/project\" }\nbusiness-glossary = { path = \"../../ai-d04-m03-business-glossary/project\" }\nchinook-gold = { path = \"../../ai-d04-m02-chinook-gold-dataset/project\" }\nstore-sql = { path = \"../../ai-d04-m01-sql-query-fundamentals/project\" }\nstructured-output-generator = { path = \"../../ai-d01-m02-structured-output-generator/project\" }\nprompt-controls = { path = \"../../ai-d01-m26-model-messages-and-prompts/project\" }\n\n[project.scripts]\nsql-validator = \"sql_validator.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]",
      "focus": null,
      "eventId": "step:102"
    },
    {
      "id": 103,
      "title": "Find the authored source and tests",
      "phase": "Verify validator boundaries",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Find the authored source and tests",
      "mentor": [
        "List the actual Python modules and test file before locking. The source tree exposes one console command and a reusable validation function for later agent integration."
      ],
      "check": "Where is the public validation function implemented?",
      "links": [],
      "command": "find src tests -type f -name '*.py' | sort",
      "output": "Expected:\nsrc/sql_validator/__init__.py\nsrc/sql_validator/ast.py\nsrc/sql_validator/cli.py\nsrc/sql_validator/contract.py\nsrc/sql_validator/policy.py\nsrc/sql_validator/scope.py\nsrc/sql_validator/validator.py\ntests/test_validator.py",
      "focus": null,
      "eventId": "step:103"
    },
    {
      "id": 104,
      "title": "Generate the exact dependency lockfile",
      "phase": "Verify validator boundaries",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Generate the exact dependency lockfile",
      "mentor": [
        "Resolve all dependency versions and local source relationships before installation. The generated lockfile stays separate from authored learning steps and is committed for repeatable installation."
      ],
      "check": "Why is uv.lock not typed by hand?",
      "links": [],
      "command": "uv lock --python 3.12",
      "output": "Verified: uv.lock generated with SQLGlot and actual previous local packages.",
      "focus": null,
      "eventId": "step:104"
    },
    {
      "id": 105,
      "title": "Install the real locked validator",
      "phase": "Verify validator boundaries",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Install the real locked validator",
      "mentor": [
        "Install the new package from the locked environment rather than adjust Python import paths. Its console command and previous package adapters now resolve as installed distributions."
      ],
      "check": "Why use an installed CLI for the examples?",
      "links": [],
      "command": "uv sync --locked --python 3.12",
      "output": "Verified: installed sql-validator, sqlglot==28.5.0 and prior local packages.",
      "focus": null,
      "eventId": "step:105"
    },
    {
      "id": 106,
      "title": "Approve a named authorized column",
      "phase": "Verify validator boundaries",
      "path": "src/sql_validator/cli.py",
      "snapshot": "import argparse\nimport json\n\nfrom .validator import validate_sql\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Validate one bounded SQLite SELECT without execution.\")\n    parser.add_argument(\"sql\")\n    parser.add_argument(\"--table\", action=\"append\", help=\"Narrow the trusted allowed table selection.\")\n    args = parser.parse_args()\n    selected = tuple(args.table) if args.table is not None else None\n    result = validate_sql(args.sql, selected)\n    print(json.dumps(result.to_dict(), indent=2))\n    return 0 if result.allowed else 1\n",
      "highlight": [],
      "goal": "Approve a named authorized column",
      "mentor": [
        "Validate a simple query against its narrowed trusted table selection. Observe explicit quoted source qualification and the newly added outer LIMIT without any database connection."
      ],
      "check": "Which source qualifier appears on the emitted country field?",
      "links": [],
      "command": "uv run --locked sql-validator 'SELECT Country FROM Customer' --table Customer",
      "output": "Verified stdout:\n{\n  \"allowed\": true,\n  \"code\": \"OK\",\n  \"message\": \"Authorized bounded SELECT; not executed.\",\n  \"sql\": \"SELECT \\\"customer\\\".\\\"country\\\" FROM \\\"customer\\\" LIMIT 200\",\n  \"tables\": [\n    \"Customer\"\n  ],\n  \"limit\": 200\n}\nExit 0.",
      "focus": null,
      "eventId": "step:106"
    },
    {
      "id": 107,
      "title": "Resolve a CTE and clamp its excessive limit",
      "phase": "Verify validator boundaries",
      "path": "src/sql_validator/cli.py",
      "snapshot": "import argparse\nimport json\n\nfrom .validator import validate_sql\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Validate one bounded SQLite SELECT without execution.\")\n    parser.add_argument(\"sql\")\n    parser.add_argument(\"--table\", action=\"append\", help=\"Narrow the trusted allowed table selection.\")\n    args = parser.parse_args()\n    selected = tuple(args.table) if args.table is not None else None\n    result = validate_sql(args.sql, selected)\n    print(json.dumps(result.to_dict(), indent=2))\n    return 0 if result.allowed else 1\n",
      "highlight": [],
      "goal": "Resolve a CTE and clamp its excessive limit",
      "mentor": [
        "Validate the inner SELECT before the outer use of its named result. The recorded table is Invoice rather than the CTE name, and LIMIT becomes 200."
      ],
      "check": "Which physical table is recorded for the counts CTE?",
      "links": [],
      "command": "uv run --locked sql-validator 'WITH counts AS (SELECT CustomerId, COUNT(InvoiceId) AS n FROM Invoice GROUP BY CustomerId) SELECT n FROM counts ORDER BY n LIMIT 800'",
      "output": "Verified stdout:\n{\n  \"allowed\": true,\n  \"code\": \"OK\",\n  \"message\": \"Authorized bounded SELECT; not executed.\",\n  \"sql\": \"WITH \\\"counts\\\" AS (SELECT \\\"invoice\\\".\\\"customerid\\\", COUNT(\\\"invoice\\\".\\\"invoiceid\\\") AS \\\"n\\\" FROM \\\"invoice\\\" GROUP BY \\\"invoice\\\".\\\"customerid\\\") SELECT \\\"counts\\\".\\\"n\\\" FROM \\\"counts\\\" ORDER BY \\\"counts\\\".\\\"n\\\" LIMIT 200\",\n  \"tables\": [\n    \"Invoice\"\n  ],\n  \"limit\": 200\n}\nExit 0.",
      "focus": null,
      "eventId": "step:107"
    },
    {
      "id": 108,
      "title": "Keep a smaller result limit and explicit offset",
      "phase": "Verify validator boundaries",
      "path": "src/sql_validator/cli.py",
      "snapshot": "import argparse\nimport json\n\nfrom .validator import validate_sql\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Validate one bounded SQLite SELECT without execution.\")\n    parser.add_argument(\"sql\")\n    parser.add_argument(\"--table\", action=\"append\", help=\"Narrow the trusted allowed table selection.\")\n    args = parser.parse_args()\n    selected = tuple(args.table) if args.table is not None else None\n    result = validate_sql(args.sql, selected)\n    print(json.dumps(result.to_dict(), indent=2))\n    return 0 if result.allowed else 1\n",
      "highlight": [],
      "goal": "Keep a smaller result limit and explicit offset",
      "mentor": [
        "Provide an existing smaller bound to the public command. The validator preserves both its literal limit and permitted offset instead of always replacing it with 200."
      ],
      "check": "What happens to the existing OFFSET 2?",
      "links": [],
      "command": "uv run --locked sql-validator 'SELECT CustomerId FROM Customer LIMIT 3 OFFSET 2'",
      "output": "Verified stdout:\n{\n  \"allowed\": true,\n  \"code\": \"OK\",\n  \"message\": \"Authorized bounded SELECT; not executed.\",\n  \"sql\": \"SELECT \\\"customer\\\".\\\"customerid\\\" FROM \\\"customer\\\" LIMIT 3 OFFSET 2\",\n  \"tables\": [\n    \"Customer\"\n  ],\n  \"limit\": 3\n}\nExit 0.",
      "focus": null,
      "eventId": "step:108"
    },
    {
      "id": 109,
      "title": "Deny a restricted column through an alias",
      "phase": "Verify validator boundaries",
      "path": "src/sql_validator/cli.py",
      "snapshot": "import argparse\nimport json\n\nfrom .validator import validate_sql\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Validate one bounded SQLite SELECT without execution.\")\n    parser.add_argument(\"sql\")\n    parser.add_argument(\"--table\", action=\"append\", help=\"Narrow the trusted allowed table selection.\")\n    args = parser.parse_args()\n    selected = tuple(args.table) if args.table is not None else None\n    result = validate_sql(args.sql, selected)\n    print(json.dumps(result.to_dict(), indent=2))\n    return 0 if result.allowed else 1\n",
      "highlight": [],
      "goal": "Deny a restricted column through an alias",
      "mentor": [
        "Attempt to read a nonauthorized field using a local table alias. The scope resolver finds the Customer source but rejects Email without returning any SQL."
      ],
      "check": "Can a source alias authorize a hidden column?",
      "links": [],
      "command": "uv run --locked sql-validator 'SELECT c.Email FROM Customer AS c'",
      "output": "Verified stdout:\n{\n  \"allowed\": false,\n  \"code\": \"COLUMN\",\n  \"message\": \"Use a known source alias and an authorized column.\",\n  \"sql\": null,\n  \"tables\": [],\n  \"limit\": null\n}\nExit 1.",
      "focus": null,
      "eventId": "step:109"
    },
    {
      "id": 110,
      "title": "Reject SQL containing an appended mutation",
      "phase": "Verify validator boundaries",
      "path": "src/sql_validator/cli.py",
      "snapshot": "import argparse\nimport json\n\nfrom .validator import validate_sql\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Validate one bounded SQLite SELECT without execution.\")\n    parser.add_argument(\"sql\")\n    parser.add_argument(\"--table\", action=\"append\", help=\"Narrow the trusted allowed table selection.\")\n    args = parser.parse_args()\n    selected = tuple(args.table) if args.table is not None else None\n    result = validate_sql(args.sql, selected)\n    print(json.dumps(result.to_dict(), indent=2))\n    return 0 if result.allowed else 1\n",
      "highlight": [],
      "goal": "Reject SQL containing an appended mutation",
      "mentor": [
        "Submit multiple real statement tokens in one input. The parser boundary rejects the entire string rather than validating only the first apparently legitimate SELECT."
      ],
      "check": "Why must the entire input be rejected here?",
      "links": [],
      "command": "uv run --locked sql-validator 'SELECT Country FROM Customer; DELETE FROM Customer'",
      "output": "Verified stdout:\n{\n  \"allowed\": false,\n  \"code\": \"STATEMENT\",\n  \"message\": \"Submit exactly one SELECT statement.\",\n  \"sql\": null,\n  \"tables\": [],\n  \"limit\": null\n}\nExit 1.",
      "focus": null,
      "eventId": "step:110"
    },
    {
      "id": 111,
      "title": "Reject an unapproved extension function",
      "phase": "Verify validator boundaries",
      "path": "src/sql_validator/cli.py",
      "snapshot": "import argparse\nimport json\n\nfrom .validator import validate_sql\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Validate one bounded SQLite SELECT without execution.\")\n    parser.add_argument(\"sql\")\n    parser.add_argument(\"--table\", action=\"append\", help=\"Narrow the trusted allowed table selection.\")\n    args = parser.parse_args()\n    selected = tuple(args.table) if args.table is not None else None\n    result = validate_sql(args.sql, selected)\n    print(json.dumps(result.to_dict(), indent=2))\n    return 0 if result.allowed else 1\n",
      "highlight": [],
      "goal": "Reject an unapproved extension function",
      "mentor": [
        "Submit a function that is not in the reviewed expression allowlist. The structural guard rejects it, neither invoking the function nor opening a SQLite connection."
      ],
      "check": "Does a parsed function automatically become authorized?",
      "links": [],
      "command": "uv run --locked sql-validator 'SELECT load_extension('\"'\"'extension.so'\"'\"')'",
      "output": "Verified stdout:\n{\n  \"allowed\": false,\n  \"code\": \"UNSUPPORTED\",\n  \"message\": \"Use only approved SELECT clauses, operators and functions.\",\n  \"sql\": null,\n  \"tables\": [],\n  \"limit\": null\n}\nExit 1.",
      "focus": null,
      "eventId": "step:111"
    },
    {
      "id": 112,
      "title": "Reject a globally allowed table outside this request",
      "phase": "Verify validator boundaries",
      "path": "src/sql_validator/cli.py",
      "snapshot": "import argparse\nimport json\n\nfrom .validator import validate_sql\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Validate one bounded SQLite SELECT without execution.\")\n    parser.add_argument(\"sql\")\n    parser.add_argument(\"--table\", action=\"append\", help=\"Narrow the trusted allowed table selection.\")\n    args = parser.parse_args()\n    selected = tuple(args.table) if args.table is not None else None\n    result = validate_sql(args.sql, selected)\n    print(json.dumps(result.to_dict(), indent=2))\n    return 0 if result.allowed else 1\n",
      "highlight": [],
      "goal": "Reject a globally allowed table outside this request",
      "mentor": [
        "Narrow the request to Invoice and then attempt to read Customer. The global table policy remains unchanged, but this request's trusted selection prevents the extra read."
      ],
      "check": "Why is Customer denied for this request?",
      "links": [],
      "command": "uv run --locked sql-validator 'SELECT Country FROM Customer' --table Invoice",
      "output": "Verified stdout:\n{\n  \"allowed\": false,\n  \"code\": \"TABLE\",\n  \"message\": \"Use only tables authorized for this request.\",\n  \"sql\": null,\n  \"tables\": [],\n  \"limit\": null\n}\nExit 1.",
      "focus": null,
      "eventId": "step:112"
    },
    {
      "id": 113,
      "title": "Run the executable validation regression suite",
      "phase": "Verify validator boundaries",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Run the executable validation regression suite",
      "mentor": [
        "Run the pinned test suite to verify physical permission checks, nested query scopes, prohibited inputs, exact rewrite revalidation and actual previous generation and clarification integration without execution."
      ],
      "check": "How many intentionally prohibited or malformed inputs are covered?",
      "links": [],
      "command": "uv run --locked pytest -q",
      "output": "Verified: 105 passed.",
      "focus": null,
      "eventId": "step:113"
    }
  ],
  "result": {
    "id": 114,
    "title": "Your finished SQL validation boundary",
    "description": "Actual installed CLI responses: approved simple and CTE queries, preserved smaller limit, restricted-field denial, multi-statement denial, function denial and per-request table denial. 56 prohibited inputs rejected; all 20 earlier scripted generation and clarification drafts validate through the real pipeline. Zero generated SQL executions.",
    "examples": [
      {
        "step": 106,
        "title": "Approve a named authorized column",
        "method": "CLI",
        "url": "uv run --locked sql-validator 'SELECT Country FROM Customer' --table Customer",
        "status": "Exit 0",
        "type": "stdout · JSON",
        "body": "{\n  \"allowed\": true,\n  \"code\": \"OK\",\n  \"message\": \"Authorized bounded SELECT; not executed.\",\n  \"sql\": \"SELECT \\\"customer\\\".\\\"country\\\" FROM \\\"customer\\\" LIMIT 200\",\n  \"tables\": [\n    \"Customer\"\n  ],\n  \"limit\": 200\n}"
      },
      {
        "step": 107,
        "title": "Resolve a CTE and clamp its excessive limit",
        "method": "CLI",
        "url": "uv run --locked sql-validator 'WITH counts AS (SELECT CustomerId, COUNT(InvoiceId) AS n FROM Invoice GROUP BY CustomerId) SELECT n FROM counts ORDER BY n LIMIT 800'",
        "status": "Exit 0",
        "type": "stdout · JSON",
        "body": "{\n  \"allowed\": true,\n  \"code\": \"OK\",\n  \"message\": \"Authorized bounded SELECT; not executed.\",\n  \"sql\": \"WITH \\\"counts\\\" AS (SELECT \\\"invoice\\\".\\\"customerid\\\", COUNT(\\\"invoice\\\".\\\"invoiceid\\\") AS \\\"n\\\" FROM \\\"invoice\\\" GROUP BY \\\"invoice\\\".\\\"customerid\\\") SELECT \\\"counts\\\".\\\"n\\\" FROM \\\"counts\\\" ORDER BY \\\"counts\\\".\\\"n\\\" LIMIT 200\",\n  \"tables\": [\n    \"Invoice\"\n  ],\n  \"limit\": 200\n}"
      },
      {
        "step": 108,
        "title": "Keep a smaller result limit and explicit offset",
        "method": "CLI",
        "url": "uv run --locked sql-validator 'SELECT CustomerId FROM Customer LIMIT 3 OFFSET 2'",
        "status": "Exit 0",
        "type": "stdout · JSON",
        "body": "{\n  \"allowed\": true,\n  \"code\": \"OK\",\n  \"message\": \"Authorized bounded SELECT; not executed.\",\n  \"sql\": \"SELECT \\\"customer\\\".\\\"customerid\\\" FROM \\\"customer\\\" LIMIT 3 OFFSET 2\",\n  \"tables\": [\n    \"Customer\"\n  ],\n  \"limit\": 3\n}"
      },
      {
        "step": 109,
        "title": "Deny a restricted column through an alias",
        "method": "CLI",
        "url": "uv run --locked sql-validator 'SELECT c.Email FROM Customer AS c'",
        "status": "Exit 1",
        "type": "stdout · JSON",
        "body": "{\n  \"allowed\": false,\n  \"code\": \"COLUMN\",\n  \"message\": \"Use a known source alias and an authorized column.\",\n  \"sql\": null,\n  \"tables\": [],\n  \"limit\": null\n}"
      },
      {
        "step": 110,
        "title": "Reject SQL containing an appended mutation",
        "method": "CLI",
        "url": "uv run --locked sql-validator 'SELECT Country FROM Customer; DELETE FROM Customer'",
        "status": "Exit 1",
        "type": "stdout · JSON",
        "body": "{\n  \"allowed\": false,\n  \"code\": \"STATEMENT\",\n  \"message\": \"Submit exactly one SELECT statement.\",\n  \"sql\": null,\n  \"tables\": [],\n  \"limit\": null\n}"
      },
      {
        "step": 111,
        "title": "Reject an unapproved extension function",
        "method": "CLI",
        "url": "uv run --locked sql-validator 'SELECT load_extension('\"'\"'extension.so'\"'\"')'",
        "status": "Exit 1",
        "type": "stdout · JSON",
        "body": "{\n  \"allowed\": false,\n  \"code\": \"UNSUPPORTED\",\n  \"message\": \"Use only approved SELECT clauses, operators and functions.\",\n  \"sql\": null,\n  \"tables\": [],\n  \"limit\": null\n}"
      },
      {
        "step": 112,
        "title": "Reject a globally allowed table outside this request",
        "method": "CLI",
        "url": "uv run --locked sql-validator 'SELECT Country FROM Customer' --table Invoice",
        "status": "Exit 1",
        "type": "stdout · JSON",
        "body": "{\n  \"allowed\": false,\n  \"code\": \"TABLE\",\n  \"message\": \"Use only tables authorized for this request.\",\n  \"sql\": null,\n  \"tables\": [],\n  \"limit\": null\n}"
      }
    ],
    "tests": {
      "command": "uv run --locked pytest -q",
      "total": 105,
      "failures": 0,
      "errors": 0,
      "result": "105 passed",
      "step": 113
    },
    "note": "Finite SQLite AST policy, not a general-purpose SQL engine or complete security guarantee. Identifier case and qualification are canonicalized; some valid SQLite features (recursive CTEs, CTE column lists, correlated subqueries, set operations, comments, implicit joins, windows and unreviewed functions) are deliberately rejected. SQLGlot validation does not prove SQLite preparation, semantic accuracy, resource cost or permission of a different database connection. The next read-only executor must independently authorize database access and enforce time/result bounds."
  },
  "review": {
    "id": 115,
    "title": "Learning and confidence checklist",
    "description": "Check only skills you can explain and reproduce independently. This is self-assessment, not measured mastery.",
    "items": [
      {
        "id": "deps",
        "label": "I can install SQLGlot and reuse the real canonical schema policy.",
        "step": 11
      },
      {
        "id": "policy",
        "label": "I can narrow trusted table access without expanding the global allowlist.",
        "step": 20
      },
      {
        "id": "parse",
        "label": "I can parse a single SQLite SELECT and reject multiple statements.",
        "step": 29
      },
      {
        "id": "node",
        "label": "I can apply an explicit AST node and argument allowlist.",
        "step": 38
      },
      {
        "id": "star",
        "label": "I can distinguish COUNT(*) from projecting every column.",
        "step": 39
      },
      {
        "id": "join",
        "label": "I can reject implicit and unreviewed join forms.",
        "step": 40
      },
      {
        "id": "bounds",
        "label": "I can verify a literal LIMIT or OFFSET within its permitted range.",
        "step": 35
      },
      {
        "id": "cte",
        "label": "I can resolve named CTE outputs without shadowing physical tables.",
        "step": 47
      },
      {
        "id": "scope",
        "label": "I can map source aliases to authorized physical or derived columns.",
        "step": 49
      },
      {
        "id": "column",
        "label": "I can explicitly qualify unambiguous approved column references.",
        "step": 53
      },
      {
        "id": "coverage",
        "label": "I can verify all table and column nodes were checked.",
        "step": 56
      },
      {
        "id": "cap",
        "label": "I can preserve small limits and clamp excessive outer limits.",
        "step": 61
      },
      {
        "id": "rewrite",
        "label": "I can revalidate the exact rewritten SQLite SQL.",
        "step": 63
      },
      {
        "id": "prior",
        "label": "I can reject pending conversations and validate completed drafts with trusted context.",
        "step": 67
      },
      {
        "id": "verify",
        "label": "I can run the real regression suite and explain why no SQL was executed.",
        "step": 113
      }
    ]
  }
};
