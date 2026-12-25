globalThis.MINI_PROJECT = {
  "title": "Schema Discovery and Safe Schema Linking",
  "projectId": "ai-d04-m04-schema-linking",
  "stack": "Python 3.12 · SQLite · Pydantic · Chinook · uv · pytest",
  "files": [
    "pyproject.toml",
    "src/schema_link/__init__.py",
    "src/schema_link/policy.py",
    "src/schema_link/schema.py",
    "src/schema_link/selection.py",
    "src/schema_link/context.py",
    "src/schema_link/cli.py",
    "tests/test_context.py"
  ],
  "intro": {
    "id": 0,
    "title": "Introduction — restrict schema before SQL generation",
    "phase": "Before you write code",
    "path": null,
    "snapshot": null,
    "highlight": [],
    "goal": "Build the bounded authorized table context required by the future SQL generation stage.",
    "mentor": [
      "A Text-to-SQL agent should not receive every table or unrestricted database samples. Build a schema linker over the actual Chinook fixture that discovers a five-table authorized view, uses the existing glossary to derive relevant formula roots, validates strict table-selection JSON and adds join bridges using real foreign keys. Fetch only selected projected CREATE statements, column and key metadata, and up to three sanitized samples per table. No live model or generated SQL execution is required.",
      "Complete D04-M03, D04-M02 and D01-M02 first. Reuse the real business-glossary lookup, chinook-gold date and fixture setup, store-sql read-only connection and strict Pydantic configuration from structured-output-generator. Work from Mini-Projects with Python 3.12, uv and Bash/Git Bash. The default table proposal is deterministic; optional JSON is a caller-supplied model-boundary exercise. The browser is static replay; run the local CLI for actual SQLite execution."
    ],
    "check": "Why would dumping a complete database schema expose unnecessary information?",
    "links": [],
    "command": null,
    "output": null,
    "overview": {
      "headline": "Schema Discovery and Safe Schema Linking",
      "description": "A Text-to-SQL agent should not receive every table or unrestricted database samples. Build a schema linker over the actual Chinook fixture that discovers a five-table authorized view, uses the existing glossary to derive relevant formula roots, validates strict table-selection JSON and adds join bridges using real foreign keys. Fetch only selected projected CREATE statements, column and key metadata, and up to three sanitized samples per table. No live model or generated SQL execution is required.",
      "flow": [
        {
          "label": "Business question",
          "detail": "Revenue by genre"
        },
        {
          "label": "Authorized discovery",
          "detail": "5 tables · approved keys · latest date"
        },
        {
          "label": "Typed table selection",
          "detail": "Genre + InvoiceLine → add Track"
        },
        {
          "label": "Bounded schema context",
          "detail": "Projected DDL + ≤3 masked samples/table + glossary"
        }
      ],
      "examples": [
        {
          "request": "schema-link discover chinook.db",
          "status": "Exit 0",
          "body": "5 allowed tables, 4 actual joins, latest date 2025-12-22"
        },
        {
          "request": "schema-link link chinook.db 'Revenue by genre'",
          "status": "linked",
          "body": "Genre, InvoiceLine, Track; added bridge: Track"
        },
        {
          "request": "schema-link link chinook.db 'Revenue by customer email'",
          "status": "restricted",
          "body": "No selected table context or samples."
        }
      ],
      "prerequisites": "Complete D04-M03, D04-M02 and D01-M02 first. Reuse the real business-glossary lookup, chinook-gold date and fixture setup, store-sql read-only connection and strict Pydantic configuration from structured-output-generator. Work from Mini-Projects with Python 3.12, uv and Bash/Git Bash. The default table proposal is deterministic; optional JSON is a caller-supplied model-boundary exercise. The browser is static replay; run the local CLI for actual SQLite execution.",
      "roadmap": [
        "Package the focused schema linker with the actual prior dependencies.",
        "Define the explicit five-table column policy and context limits.",
        "Discover approved schema metadata and foreign keys, render projected DDL and mask sample text.",
        "Validate typed selection JSON, derive metric roots and traverse real allowed join edges.",
        "Assemble bounded context from selected tables only and test rejected, ambiguous and missing cases."
      ],
      "concepts": [
        {
          "name": "Allowlist",
          "description": "A fixed set of approved table names and columns. Anything outside it is denied."
        },
        {
          "name": "Schema linking",
          "description": "Select the subset of schema necessary to answer a question."
        },
        {
          "name": "Join bridge",
          "description": "An intermediate table needed to connect two required tables using actual keys."
        },
        {
          "name": "Projected DDL",
          "description": "A CREATE TABLE description generated from approved metadata, not the raw original schema."
        },
        {
          "name": "Sample sanitization",
          "description": "Keep approved numeric values, validated dates, nulls and mask unstructured text."
        },
        {
          "name": "Structured selection",
          "description": "Strict JSON with a bounded table name list, checked for shape, authorization and relevance."
        },
        {
          "name": "Context ceiling",
          "description": "A hard byte and sample count bound for the response."
        }
      ],
      "metadata": [
        [
          "Difficulty",
          "Beginner · AI Day 04",
          "After SQL fundamentals, gold benchmark and glossary."
        ],
        [
          "Programming language",
          "Python 3.12",
          "Typed metadata, graph traversal and bounded context."
        ],
        [
          "Database",
          "SQLite · Chinook v1.4.5",
          "Real local schema, keys and safe samples."
        ],
        [
          "Validation",
          "Pydantic 2.12.5",
          "Strict candidate JSON; real typed model configuration reused."
        ],
        [
          "Build tool",
          "uv 0.13.15 + setuptools 80.9.0",
          "Reproducible installed packages."
        ],
        [
          "Reusable components",
          "business-glossary, chinook-gold, store-sql, structured-output-generator 0.1.0",
          "Reuse actual prior semantic, fixture, connection and strict validation contracts."
        ],
        [
          "Interface",
          "Installed CLI · JSON",
          "Discover and link selected schema."
        ],
        [
          "Testing",
          "pytest 8.3.5",
          "Real metadata, query traces, authorization and bounds."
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
        "Start from the repository root to reuse the actual installed earlier packages. The schema linker will be a new project without modifying any completed component."
      ],
      "check": "Why start in the repository checkout?",
      "links": [],
      "command": "pwd",
      "output": "Expected: Mini-Projects repository root.",
      "focus": null,
      "eventId": "step:1"
    },
    {
      "id": 2,
      "title": "Create a separate schema linking project",
      "phase": "Package foundation",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create a separate schema linking project",
      "mentor": [
        "Create a new application directory for schema discovery and linking. Earlier projects remain independent, while their typed glossary and database interfaces become dependencies of this application."
      ],
      "check": "What responsibility belongs to the new project?",
      "links": [],
      "command": "mkdir -p ai-d04-m04-schema-linking/project",
      "output": "Expected: project directory created.",
      "focus": null,
      "eventId": "step:2"
    },
    {
      "id": 3,
      "title": "Enter the application directory",
      "phase": "Package foundation",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Enter the application directory",
      "mentor": [
        "Enter the application directory before writing its independent package configuration. All subsequent commands run here unless a different working directory is explicitly mentioned during verification."
      ],
      "check": "Where is a local fixture created when its path is relative?",
      "links": [],
      "command": "cd ai-d04-m04-schema-linking/project",
      "output": "Expected: inside the schema linking application.",
      "focus": null,
      "eventId": "step:3"
    },
    {
      "id": 4,
      "title": "Confirm the Python interpreter",
      "phase": "Package foundation",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Confirm the Python interpreter",
      "mentor": [
        "Confirm the Python version shared by the earlier SQLite and structured output applications. This avoids mixing incompatible package or runtime versions when installing the new linker."
      ],
      "check": "Which Python version is required?",
      "links": [],
      "command": "python --version",
      "output": "Expected: Python 3.12.x",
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
        "Confirm the same package manager used in the prerequisites before resolving dependencies. The new lockfile will include the previous packages and the pinned Pydantic validation library."
      ],
      "check": "Why generate an independent lockfile?",
      "links": [],
      "command": "uv --version",
      "output": "Expected: uv 0.13.15",
      "focus": null,
      "eventId": "step:5"
    },
    {
      "id": 6,
      "title": "Create the source folder",
      "phase": "Package foundation",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the source folder",
      "mentor": [
        "Create the importable source folder before authoring package modules. We will separate authorization, SQLite metadata, table selection and the assembled response so each has a focused role."
      ],
      "check": "Why separate policy from schema retrieval?",
      "links": [],
      "command": "mkdir -p src/schema_link",
      "output": "Expected: src/schema_link created.",
      "focus": null,
      "eventId": "step:6"
    },
    {
      "id": 7,
      "title": "Create the test folder",
      "phase": "Package foundation",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the test folder",
      "mentor": [
        "Create a separate directory for regression tests before implementation. Tests will use an official temporary Chinook fixture and deliberately altered fixtures to check the access boundary."
      ],
      "check": "Why use isolated databases for access tests?",
      "links": [],
      "command": "mkdir -p tests",
      "output": "Expected: tests created.",
      "focus": null,
      "eventId": "step:7"
    },
    {
      "id": 8,
      "title": "Create package metadata",
      "phase": "Package foundation",
      "path": "pyproject.toml",
      "snapshot": "",
      "highlight": [],
      "goal": "Create package metadata",
      "mentor": [
        "Create the package configuration before writing its first lines. It will describe the independent distribution, the previous packages it actually imports, and the installed console command."
      ],
      "check": "What is declared in pyproject.toml?",
      "links": [],
      "command": "touch pyproject.toml",
      "output": "Expected: empty pyproject.toml created.",
      "focus": null,
      "eventId": "file:pyproject.toml"
    },
    {
      "id": 9,
      "title": "Declare the reproducible build backend",
      "phase": "Package foundation",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n",
      "highlight": [
        [
          1,
          3
        ]
      ],
      "goal": "Declare the reproducible build backend",
      "mentor": [
        "Begin with the existing setuptools configuration rather than introducing another build system. Pin the tested backend to keep the packaging behavior familiar and repeatable for learners."
      ],
      "check": "Which build backend is reused?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:9"
    },
    {
      "id": 10,
      "title": "Name the new distribution and dependencies",
      "phase": "Package foundation",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"schema-link\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"business-glossary==0.1.0\", \"chinook-gold==0.1.0\", \"store-sql==0.1.0\",\n    \"structured-output-generator==0.1.0\", \"pydantic==2.12.5\",\n]\n",
      "highlight": [
        [
          5,
          12
        ]
      ],
      "goal": "Name the new distribution and dependencies",
      "mentor": [
        "Give the new package its own identity. Depend on the real glossary, Chinook explorer, original read only connector, structured-output package and Pydantic for typed table selections."
      ],
      "check": "Which library validates selection JSON?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:10"
    },
    {
      "id": 11,
      "title": "Resolve the earlier installed packages locally",
      "phase": "Package foundation",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"schema-link\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"business-glossary==0.1.0\", \"chinook-gold==0.1.0\", \"store-sql==0.1.0\",\n    \"structured-output-generator==0.1.0\", \"pydantic==2.12.5\",\n]\n\n[tool.uv.sources]\nbusiness-glossary = { path = \"../../ai-d04-m03-business-glossary/project\" }\nchinook-gold = { path = \"../../ai-d04-m02-chinook-gold-dataset/project\" }\nstore-sql = { path = \"../../ai-d04-m01-sql-query-fundamentals/project\" }\nstructured-output-generator = { path = \"../../ai-d01-m02-structured-output-generator/project\" }\nprompt-controls = { path = \"../../ai-d01-m26-model-messages-and-prompts/project\" }\n",
      "highlight": [
        [
          14,
          19
        ]
      ],
      "goal": "Resolve the earlier installed packages locally",
      "mentor": [
        "Declare the local path sources for the actual packages in this repository. The structured output package also requires the completed prompt controls project, so resolve that transitive source explicitly."
      ],
      "check": "What is a transitive dependency?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:11"
    },
    {
      "id": 12,
      "title": "Register the schema-link command",
      "phase": "Package foundation",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"schema-link\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"business-glossary==0.1.0\", \"chinook-gold==0.1.0\", \"store-sql==0.1.0\",\n    \"structured-output-generator==0.1.0\", \"pydantic==2.12.5\",\n]\n\n[tool.uv.sources]\nbusiness-glossary = { path = \"../../ai-d04-m03-business-glossary/project\" }\nchinook-gold = { path = \"../../ai-d04-m02-chinook-gold-dataset/project\" }\nstore-sql = { path = \"../../ai-d04-m01-sql-query-fundamentals/project\" }\nstructured-output-generator = { path = \"../../ai-d01-m02-structured-output-generator/project\" }\nprompt-controls = { path = \"../../ai-d01-m26-model-messages-and-prompts/project\" }\n\n[project.scripts]\nschema-link = \"schema_link.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n",
      "highlight": [
        [
          21,
          25
        ]
      ],
      "goal": "Register the schema-link command",
      "mentor": [
        "Expose a console command that can run outside the source directory. Standard package discovery finds the new importable modules under src, as in the earlier projects."
      ],
      "check": "What does the schema-link console command invoke?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:12"
    },
    {
      "id": 13,
      "title": "Pin the test dependency",
      "phase": "Package foundation",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"schema-link\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"business-glossary==0.1.0\", \"chinook-gold==0.1.0\", \"store-sql==0.1.0\",\n    \"structured-output-generator==0.1.0\", \"pydantic==2.12.5\",\n]\n\n[tool.uv.sources]\nbusiness-glossary = { path = \"../../ai-d04-m03-business-glossary/project\" }\nchinook-gold = { path = \"../../ai-d04-m02-chinook-gold-dataset/project\" }\nstore-sql = { path = \"../../ai-d04-m01-sql-query-fundamentals/project\" }\nstructured-output-generator = { path = \"../../ai-d01-m02-structured-output-generator/project\" }\nprompt-controls = { path = \"../../ai-d01-m26-model-messages-and-prompts/project\" }\n\n[project.scripts]\nschema-link = \"schema_link.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]\n",
      "highlight": [
        [
          27,
          28
        ]
      ],
      "goal": "Pin the test dependency",
      "mentor": [
        "Declare pytest separately from runtime dependencies so the installed CLI needs only its actual application libraries. The development environment will run real database and validation tests."
      ],
      "check": "Does sample retrieval require pytest at runtime?",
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
      "path": "src/schema_link/__init__.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the package initializer",
      "mentor": [
        "Create the empty initializer before adding a package version. Later projects can import schema linking as an independent library rather than calling a copied implementation."
      ],
      "check": "What does __init__.py establish here?",
      "links": [],
      "command": "touch src/schema_link/__init__.py",
      "output": "Expected: empty src/schema_link/__init__.py created.",
      "focus": null,
      "eventId": "file:src/schema_link/__init__.py"
    },
    {
      "id": 15,
      "title": "Declare the linker version",
      "phase": "Package foundation",
      "path": "src/schema_link/__init__.py",
      "snapshot": "__version__ = \"0.1.0\"\n",
      "highlight": [
        [
          1,
          1
        ]
      ],
      "goal": "Declare the linker version",
      "mentor": [
        "Give the package its first version while keeping the official Chinook data version separate. Future SQL generation code can require this tested public interface explicitly."
      ],
      "check": "Why version the schema linker independently?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:15"
    },
    {
      "id": 16,
      "title": "Create the schema access policy",
      "phase": "Authorize schema access",
      "path": "src/schema_link/policy.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the schema access policy",
      "mentor": [
        "Before discovering any data, define the permitted names and size limits. This keeps model or user input from becoming an authorization decision when selecting tables later."
      ],
      "check": "What is an allowlist?",
      "links": [],
      "command": "touch src/schema_link/policy.py",
      "output": "Expected: empty src/schema_link/policy.py created.",
      "focus": null,
      "eventId": "file:src/schema_link/policy.py"
    },
    {
      "id": 17,
      "title": "Import identifier validation tools",
      "phase": "Authorize schema access",
      "path": "src/schema_link/policy.py",
      "snapshot": "import re\n",
      "highlight": [
        [
          1,
          1
        ]
      ],
      "goal": "Import identifier validation tools",
      "mentor": [
        "SQLite identifiers cannot be passed as ordinary value parameters in a SELECT column list. We will construct expressions only from explicitly authorized and safely quoted names."
      ],
      "check": "Why not bind a column name with a question mark?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:17"
    },
    {
      "id": 18,
      "title": "Allow only columns needed by the glossary",
      "phase": "Authorize schema access",
      "path": "src/schema_link/policy.py",
      "snapshot": "import re\n\n\nALLOWED = {\n    \"Customer\": (\"CustomerId\", \"Country\"),\n    \"Genre\": (\"GenreId\", \"Name\"),\n    \"Invoice\": (\"InvoiceId\", \"CustomerId\", \"InvoiceDate\", \"BillingCountry\"),\n",
      "highlight": [
        [
          4,
          7
        ]
      ],
      "goal": "Allow only columns needed by the glossary",
      "mentor": [
        "Start a narrow policy with customer grouping, genre and invoice fields. The customer table deliberately excludes names and contact details, and invoice billing location is limited to country."
      ],
      "check": "Which customer columns are authorized?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:18"
    },
    {
      "id": 19,
      "title": "Allow line items and the track bridge",
      "phase": "Authorize schema access",
      "path": "src/schema_link/policy.py",
      "snapshot": "import re\n\n\nALLOWED = {\n    \"Customer\": (\"CustomerId\", \"Country\"),\n    \"Genre\": (\"GenreId\", \"Name\"),\n    \"Invoice\": (\"InvoiceId\", \"CustomerId\", \"InvoiceDate\", \"BillingCountry\"),\n    \"InvoiceLine\": (\"InvoiceLineId\", \"InvoiceId\", \"TrackId\", \"UnitPrice\", \"Quantity\"),\n    \"Track\": (\"TrackId\", \"GenreId\", \"Milliseconds\", \"UnitPrice\"),\n}\n",
      "highlight": [
        [
          8,
          10
        ]
      ],
      "goal": "Allow line items and the track bridge",
      "mentor": [
        "Complete the policy with safe line item fields and selected track metadata. Other Chinook tables remain unavailable, and track names or composer details are not required for this lesson."
      ],
      "check": "Why authorize Track even for a revenue by genre question?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:19"
    },
    {
      "id": 20,
      "title": "Set hard context and sampling limits",
      "phase": "Authorize schema access",
      "path": "src/schema_link/policy.py",
      "snapshot": "import re\n\n\nALLOWED = {\n    \"Customer\": (\"CustomerId\", \"Country\"),\n    \"Genre\": (\"GenreId\", \"Name\"),\n    \"Invoice\": (\"InvoiceId\", \"CustomerId\", \"InvoiceDate\", \"BillingCountry\"),\n    \"InvoiceLine\": (\"InvoiceLineId\", \"InvoiceId\", \"TrackId\", \"UnitPrice\", \"Quantity\"),\n    \"Track\": (\"TrackId\", \"GenreId\", \"Milliseconds\", \"UnitPrice\"),\n}\n\n\nMAX_TABLES = 5\nMAX_SAMPLES = 3\nMAX_QUESTION_BYTES = 500\nMAX_SELECTION_BYTES = 512\nMAX_CONTEXT_BYTES = 16_000\n",
      "highlight": [
        [
          13,
          17
        ]
      ],
      "goal": "Set hard context and sampling limits",
      "mentor": [
        "Set small bounds for the schema linker before accepting questions or proposals. Every selected table will have at most three projected sample rows and the response has a byte ceiling."
      ],
      "check": "How many sample rows can each selected table return?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:20"
    },
    {
      "id": 21,
      "title": "Quote only simple authorized SQL identifiers",
      "phase": "Authorize schema access",
      "path": "src/schema_link/policy.py",
      "snapshot": "import re\n\n\nALLOWED = {\n    \"Customer\": (\"CustomerId\", \"Country\"),\n    \"Genre\": (\"GenreId\", \"Name\"),\n    \"Invoice\": (\"InvoiceId\", \"CustomerId\", \"InvoiceDate\", \"BillingCountry\"),\n    \"InvoiceLine\": (\"InvoiceLineId\", \"InvoiceId\", \"TrackId\", \"UnitPrice\", \"Quantity\"),\n    \"Track\": (\"TrackId\", \"GenreId\", \"Milliseconds\", \"UnitPrice\"),\n}\n\n\nMAX_TABLES = 5\nMAX_SAMPLES = 3\nMAX_QUESTION_BYTES = 500\nMAX_SELECTION_BYTES = 512\nMAX_CONTEXT_BYTES = 16_000\n\n\ndef quote(name: str) -> str:\n    if not re.fullmatch(r\"[A-Za-z_][A-Za-z0-9_]*\", name):\n        raise ValueError(\"Invalid SQL identifier.\")\n    return f'\"{name}\"' \n",
      "highlight": [
        [
          20,
          23
        ]
      ],
      "goal": "Quote only simple authorized SQL identifiers",
      "mentor": [
        "Column and table names used in SQL must come from the policy or validated metadata. Reject anything outside simple identifier syntax before adding SQLite double quotes."
      ],
      "check": "Does identifier quoting replace the allowlist?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:21"
    },
    {
      "id": 22,
      "title": "Generate placeholders for bound metadata filters",
      "phase": "Authorize schema access",
      "path": "src/schema_link/policy.py",
      "snapshot": "import re\n\n\nALLOWED = {\n    \"Customer\": (\"CustomerId\", \"Country\"),\n    \"Genre\": (\"GenreId\", \"Name\"),\n    \"Invoice\": (\"InvoiceId\", \"CustomerId\", \"InvoiceDate\", \"BillingCountry\"),\n    \"InvoiceLine\": (\"InvoiceLineId\", \"InvoiceId\", \"TrackId\", \"UnitPrice\", \"Quantity\"),\n    \"Track\": (\"TrackId\", \"GenreId\", \"Milliseconds\", \"UnitPrice\"),\n}\n\n\nMAX_TABLES = 5\nMAX_SAMPLES = 3\nMAX_QUESTION_BYTES = 500\nMAX_SELECTION_BYTES = 512\nMAX_CONTEXT_BYTES = 16_000\n\n\ndef quote(name: str) -> str:\n    if not re.fullmatch(r\"[A-Za-z_][A-Za-z0-9_]*\", name):\n        raise ValueError(\"Invalid SQL identifier.\")\n    return f'\"{name}\"' \n\n\ndef placeholders(values: tuple[str, ...]) -> str:\n    return \", \".join(\"?\" for _ in values)\n",
      "highlight": [
        [
          26,
          27
        ]
      ],
      "goal": "Generate placeholders for bound metadata filters",
      "mentor": [
        "Unlike identifiers in a SELECT list, names compared as values can be safely bound. Build a placeholder list for the fixed number of authorized metadata filter values."
      ],
      "check": "What will these placeholders bind?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:22"
    },
    {
      "id": 23,
      "title": "Create the authorized SQLite metadata module",
      "phase": "Discover and sanitize schema",
      "path": "src/schema_link/schema.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the authorized SQLite metadata module",
      "mentor": [
        "The allowlist is a policy only until database operations enforce it. Create the metadata module that reads approved names, validates schema types and constructs sanitized samples."
      ],
      "check": "Should the application return raw CREATE TABLE SQL for Customer?",
      "links": [],
      "command": "touch src/schema_link/schema.py",
      "output": "Expected: empty src/schema_link/schema.py created.",
      "focus": null,
      "eventId": "file:src/schema_link/schema.py"
    },
    {
      "id": 24,
      "title": "Import schema record and sanitization utilities",
      "phase": "Discover and sanitize schema",
      "path": "src/schema_link/schema.py",
      "snapshot": "import math\nimport re\nimport sqlite3\nfrom dataclasses import dataclass, asdict\nfrom datetime import date\n\nfrom .policy import ALLOWED, MAX_SAMPLES, quote, placeholders\n",
      "highlight": [
        [
          1,
          7
        ]
      ],
      "goal": "Import schema record and sanitization utilities",
      "mentor": [
        "Use typed records to capture authorized metadata, regular expressions to validate declared types, and the numeric and date libraries to sanitize sample values without returning free text."
      ],
      "check": "Why sanitize values even after column authorization?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:24"
    },
    {
      "id": 25,
      "title": "Represent an approved column and its key metadata",
      "phase": "Discover and sanitize schema",
      "path": "src/schema_link/schema.py",
      "snapshot": "import math\nimport re\nimport sqlite3\nfrom dataclasses import dataclass, asdict\nfrom datetime import date\n\nfrom .policy import ALLOWED, MAX_SAMPLES, quote, placeholders\n\n\n@dataclass(frozen=True)\nclass Column:\n    name: str\n    type: str\n    not_null: bool\n    pk: int\n",
      "highlight": [
        [
          10,
          15
        ]
      ],
      "goal": "Represent an approved column and its key metadata",
      "mentor": [
        "A column record names a real permitted column and its validated SQLite declaration. Include nullability and primary key order so projected CREATE statements preserve the relevant constraints."
      ],
      "check": "What does the primary key field indicate?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:25"
    },
    {
      "id": 26,
      "title": "Represent a real authorized foreign-key edge",
      "phase": "Discover and sanitize schema",
      "path": "src/schema_link/schema.py",
      "snapshot": "import math\nimport re\nimport sqlite3\nfrom dataclasses import dataclass, asdict\nfrom datetime import date\n\nfrom .policy import ALLOWED, MAX_SAMPLES, quote, placeholders\n\n\n@dataclass(frozen=True)\nclass Column:\n    name: str\n    type: str\n    not_null: bool\n    pk: int\n\n\n@dataclass(frozen=True)\nclass Join:\n    table: str\n    column: str\n    target: str\n    target_column: str\n",
      "highlight": [
        [
          18,
          23
        ]
      ],
      "goal": "Represent a real authorized foreign-key edge",
      "mentor": [
        "A join edge connects two tables through their corresponding key columns. Store the source and target separately so the linker can walk relationships in either direction later."
      ],
      "check": "What is the direction recorded here?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:26"
    },
    {
      "id": 27,
      "title": "Discover only present authorized tables",
      "phase": "Discover and sanitize schema",
      "path": "src/schema_link/schema.py",
      "snapshot": "import math\nimport re\nimport sqlite3\nfrom dataclasses import dataclass, asdict\nfrom datetime import date\n\nfrom .policy import ALLOWED, MAX_SAMPLES, quote, placeholders\n\n\n@dataclass(frozen=True)\nclass Column:\n    name: str\n    type: str\n    not_null: bool\n    pk: int\n\n\n@dataclass(frozen=True)\nclass Join:\n    table: str\n    column: str\n    target: str\n    target_column: str\n\n\ndef discover_tables(conn: sqlite3.Connection) -> list[str]:\n    allowed = tuple(ALLOWED)\n    sql = f\"SELECT name FROM sqlite_schema WHERE type = 'table' AND name IN ({placeholders(allowed)}) ORDER BY name\"\n    return [row[0] for row in conn.execute(sql, allowed)]\n",
      "highlight": [
        [
          26,
          29
        ]
      ],
      "goal": "Discover only present authorized tables",
      "mentor": [
        "Query the SQLite schema catalog with a bound allowlist filter instead of listing every table. An unauthorized table name cannot enter this result even if it exists."
      ],
      "check": "Does this query return Employee or Playlist?",
      "links": [
        18,
        22
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:27"
    },
    {
      "id": 28,
      "title": "Read only authorized column metadata",
      "phase": "Discover and sanitize schema",
      "path": "src/schema_link/schema.py",
      "snapshot": "import math\nimport re\nimport sqlite3\nfrom dataclasses import dataclass, asdict\nfrom datetime import date\n\nfrom .policy import ALLOWED, MAX_SAMPLES, quote, placeholders\n\n\n@dataclass(frozen=True)\nclass Column:\n    name: str\n    type: str\n    not_null: bool\n    pk: int\n\n\n@dataclass(frozen=True)\nclass Join:\n    table: str\n    column: str\n    target: str\n    target_column: str\n\n\ndef discover_tables(conn: sqlite3.Connection) -> list[str]:\n    allowed = tuple(ALLOWED)\n    sql = f\"SELECT name FROM sqlite_schema WHERE type = 'table' AND name IN ({placeholders(allowed)}) ORDER BY name\"\n    return [row[0] for row in conn.execute(sql, allowed)]\n\n\ndef read_columns(conn: sqlite3.Connection, table: str, available: list[str]) -> list[Column]:\n    if table not in available or table not in ALLOWED:\n        raise ValueError(\"Missing or unauthorized table.\")\n    allowed = ALLOWED[table]\n    sql = (f'SELECT name, type, \"notnull\", pk FROM pragma_table_info(?) '\n           f'WHERE name IN ({placeholders(allowed)}) ORDER BY cid')\n    rows = conn.execute(sql, (table, *allowed)).fetchall()\n",
      "highlight": [
        [
          32,
          38
        ]
      ],
      "goal": "Read only authorized column metadata",
      "mentor": [
        "For a requested table, require it to exist in the discovered allowlist before inspecting columns. Filter the pragma metadata query using only the approved column names."
      ],
      "check": "Why check the table before reading pragma metadata?",
      "links": [
        19,
        22
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:28"
    },
    {
      "id": 29,
      "title": "Reject mismatched schemas and unsafe type declarations",
      "phase": "Discover and sanitize schema",
      "path": "src/schema_link/schema.py",
      "snapshot": "import math\nimport re\nimport sqlite3\nfrom dataclasses import dataclass, asdict\nfrom datetime import date\n\nfrom .policy import ALLOWED, MAX_SAMPLES, quote, placeholders\n\n\n@dataclass(frozen=True)\nclass Column:\n    name: str\n    type: str\n    not_null: bool\n    pk: int\n\n\n@dataclass(frozen=True)\nclass Join:\n    table: str\n    column: str\n    target: str\n    target_column: str\n\n\ndef discover_tables(conn: sqlite3.Connection) -> list[str]:\n    allowed = tuple(ALLOWED)\n    sql = f\"SELECT name FROM sqlite_schema WHERE type = 'table' AND name IN ({placeholders(allowed)}) ORDER BY name\"\n    return [row[0] for row in conn.execute(sql, allowed)]\n\n\ndef read_columns(conn: sqlite3.Connection, table: str, available: list[str]) -> list[Column]:\n    if table not in available or table not in ALLOWED:\n        raise ValueError(\"Missing or unauthorized table.\")\n    allowed = ALLOWED[table]\n    sql = (f'SELECT name, type, \"notnull\", pk FROM pragma_table_info(?) '\n           f'WHERE name IN ({placeholders(allowed)}) ORDER BY cid')\n    rows = conn.execute(sql, (table, *allowed)).fetchall()\n    if {row[0] for row in rows} != set(allowed):\n        raise ValueError(\"Authorized schema columns are missing.\")\n    type_pattern = r\"(?:INTEGER|DATETIME|NVARCHAR\\([1-9][0-9]{0,2}\\)|NUMERIC\\([1-9][0-9]?,[0-9]\\))\"\n    if any(not re.fullmatch(type_pattern, row[1]) for row in rows):\n        raise ValueError(\"Unsupported authorized column type.\")\n    return [Column(name, sql_type, bool(not_null), pk)\n            for name, sql_type, not_null, pk in rows]\n",
      "highlight": [
        [
          39,
          45
        ]
      ],
      "goal": "Reject mismatched schemas and unsafe type declarations",
      "mentor": [
        "The expected policy columns must all actually exist. Validate the observed SQLite type against narrow known forms before reusing that type inside a projected CREATE statement."
      ],
      "check": "Why validate a type declaration before emitting DDL?",
      "links": [
        25
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:29"
    },
    {
      "id": 30,
      "title": "Inspect actual single-column foreign keys",
      "phase": "Discover and sanitize schema",
      "path": "src/schema_link/schema.py",
      "snapshot": "import math\nimport re\nimport sqlite3\nfrom dataclasses import dataclass, asdict\nfrom datetime import date\n\nfrom .policy import ALLOWED, MAX_SAMPLES, quote, placeholders\n\n\n@dataclass(frozen=True)\nclass Column:\n    name: str\n    type: str\n    not_null: bool\n    pk: int\n\n\n@dataclass(frozen=True)\nclass Join:\n    table: str\n    column: str\n    target: str\n    target_column: str\n\n\ndef discover_tables(conn: sqlite3.Connection) -> list[str]:\n    allowed = tuple(ALLOWED)\n    sql = f\"SELECT name FROM sqlite_schema WHERE type = 'table' AND name IN ({placeholders(allowed)}) ORDER BY name\"\n    return [row[0] for row in conn.execute(sql, allowed)]\n\n\ndef read_columns(conn: sqlite3.Connection, table: str, available: list[str]) -> list[Column]:\n    if table not in available or table not in ALLOWED:\n        raise ValueError(\"Missing or unauthorized table.\")\n    allowed = ALLOWED[table]\n    sql = (f'SELECT name, type, \"notnull\", pk FROM pragma_table_info(?) '\n           f'WHERE name IN ({placeholders(allowed)}) ORDER BY cid')\n    rows = conn.execute(sql, (table, *allowed)).fetchall()\n    if {row[0] for row in rows} != set(allowed):\n        raise ValueError(\"Authorized schema columns are missing.\")\n    type_pattern = r\"(?:INTEGER|DATETIME|NVARCHAR\\([1-9][0-9]{0,2}\\)|NUMERIC\\([1-9][0-9]?,[0-9]\\))\"\n    if any(not re.fullmatch(type_pattern, row[1]) for row in rows):\n        raise ValueError(\"Unsupported authorized column type.\")\n    return [Column(name, sql_type, bool(not_null), pk)\n            for name, sql_type, not_null, pk in rows]\n\n\ndef discover_joins(conn: sqlite3.Connection, available: list[str]) -> list[Join]:\n    joins = []\n    tables = tuple(available)\n    for table in available:\n        columns = ALLOWED[table]\n        sql = (f'SELECT \"from\", \"table\", \"to\" FROM pragma_foreign_key_list(?) '\n               f'WHERE \"table\" IN ({placeholders(tables)}) '\n               f'AND \"from\" IN ({placeholders(columns)}) ')\n",
      "highlight": [
        [
          48,
          55
        ]
      ],
      "goal": "Inspect actual single-column foreign keys",
      "mentor": [
        "Read the real foreign-key metadata only for authorized present tables. Select edges referencing authorized tables and source columns, while ignoring composite constraints rather than presenting incomplete joins."
      ],
      "check": "Why ignore composite foreign keys in this small fixture linker?",
      "links": [
        18
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:30"
    },
    {
      "id": 31,
      "title": "Keep only complete and authorized foreign-key edges",
      "phase": "Discover and sanitize schema",
      "path": "src/schema_link/schema.py",
      "snapshot": "import math\nimport re\nimport sqlite3\nfrom dataclasses import dataclass, asdict\nfrom datetime import date\n\nfrom .policy import ALLOWED, MAX_SAMPLES, quote, placeholders\n\n\n@dataclass(frozen=True)\nclass Column:\n    name: str\n    type: str\n    not_null: bool\n    pk: int\n\n\n@dataclass(frozen=True)\nclass Join:\n    table: str\n    column: str\n    target: str\n    target_column: str\n\n\ndef discover_tables(conn: sqlite3.Connection) -> list[str]:\n    allowed = tuple(ALLOWED)\n    sql = f\"SELECT name FROM sqlite_schema WHERE type = 'table' AND name IN ({placeholders(allowed)}) ORDER BY name\"\n    return [row[0] for row in conn.execute(sql, allowed)]\n\n\ndef read_columns(conn: sqlite3.Connection, table: str, available: list[str]) -> list[Column]:\n    if table not in available or table not in ALLOWED:\n        raise ValueError(\"Missing or unauthorized table.\")\n    allowed = ALLOWED[table]\n    sql = (f'SELECT name, type, \"notnull\", pk FROM pragma_table_info(?) '\n           f'WHERE name IN ({placeholders(allowed)}) ORDER BY cid')\n    rows = conn.execute(sql, (table, *allowed)).fetchall()\n    if {row[0] for row in rows} != set(allowed):\n        raise ValueError(\"Authorized schema columns are missing.\")\n    type_pattern = r\"(?:INTEGER|DATETIME|NVARCHAR\\([1-9][0-9]{0,2}\\)|NUMERIC\\([1-9][0-9]?,[0-9]\\))\"\n    if any(not re.fullmatch(type_pattern, row[1]) for row in rows):\n        raise ValueError(\"Unsupported authorized column type.\")\n    return [Column(name, sql_type, bool(not_null), pk)\n            for name, sql_type, not_null, pk in rows]\n\n\ndef discover_joins(conn: sqlite3.Connection, available: list[str]) -> list[Join]:\n    joins = []\n    tables = tuple(available)\n    for table in available:\n        columns = ALLOWED[table]\n        sql = (f'SELECT \"from\", \"table\", \"to\" FROM pragma_foreign_key_list(?) '\n               f'WHERE \"table\" IN ({placeholders(tables)}) '\n               f'AND \"from\" IN ({placeholders(columns)}) ')\n        sql += ('AND id IN (SELECT id FROM pragma_foreign_key_list(?) '\n                'GROUP BY id HAVING COUNT(*) = 1) ORDER BY id')\n        for column, target, target_column in conn.execute(sql, (table, *tables, *columns, table)):\n            if target_column in ALLOWED[target]:\n                joins.append(Join(table, column, target, target_column))\n    return joins\n",
      "highlight": [
        [
          56,
          61
        ]
      ],
      "goal": "Keep only complete and authorized foreign-key edges",
      "mentor": [
        "The fixture uses single column foreign keys. Count each foreign key group and return only one-column relationships whose target column also belongs to the approved policy."
      ],
      "check": "Why check the referenced column as well?",
      "links": [
        26
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:31"
    },
    {
      "id": 32,
      "title": "Generate projected CREATE statements from approved metadata",
      "phase": "Discover and sanitize schema",
      "path": "src/schema_link/schema.py",
      "snapshot": "import math\nimport re\nimport sqlite3\nfrom dataclasses import dataclass, asdict\nfrom datetime import date\n\nfrom .policy import ALLOWED, MAX_SAMPLES, quote, placeholders\n\n\n@dataclass(frozen=True)\nclass Column:\n    name: str\n    type: str\n    not_null: bool\n    pk: int\n\n\n@dataclass(frozen=True)\nclass Join:\n    table: str\n    column: str\n    target: str\n    target_column: str\n\n\ndef discover_tables(conn: sqlite3.Connection) -> list[str]:\n    allowed = tuple(ALLOWED)\n    sql = f\"SELECT name FROM sqlite_schema WHERE type = 'table' AND name IN ({placeholders(allowed)}) ORDER BY name\"\n    return [row[0] for row in conn.execute(sql, allowed)]\n\n\ndef read_columns(conn: sqlite3.Connection, table: str, available: list[str]) -> list[Column]:\n    if table not in available or table not in ALLOWED:\n        raise ValueError(\"Missing or unauthorized table.\")\n    allowed = ALLOWED[table]\n    sql = (f'SELECT name, type, \"notnull\", pk FROM pragma_table_info(?) '\n           f'WHERE name IN ({placeholders(allowed)}) ORDER BY cid')\n    rows = conn.execute(sql, (table, *allowed)).fetchall()\n    if {row[0] for row in rows} != set(allowed):\n        raise ValueError(\"Authorized schema columns are missing.\")\n    type_pattern = r\"(?:INTEGER|DATETIME|NVARCHAR\\([1-9][0-9]{0,2}\\)|NUMERIC\\([1-9][0-9]?,[0-9]\\))\"\n    if any(not re.fullmatch(type_pattern, row[1]) for row in rows):\n        raise ValueError(\"Unsupported authorized column type.\")\n    return [Column(name, sql_type, bool(not_null), pk)\n            for name, sql_type, not_null, pk in rows]\n\n\ndef discover_joins(conn: sqlite3.Connection, available: list[str]) -> list[Join]:\n    joins = []\n    tables = tuple(available)\n    for table in available:\n        columns = ALLOWED[table]\n        sql = (f'SELECT \"from\", \"table\", \"to\" FROM pragma_foreign_key_list(?) '\n               f'WHERE \"table\" IN ({placeholders(tables)}) '\n               f'AND \"from\" IN ({placeholders(columns)}) ')\n        sql += ('AND id IN (SELECT id FROM pragma_foreign_key_list(?) '\n                'GROUP BY id HAVING COUNT(*) = 1) ORDER BY id')\n        for column, target, target_column in conn.execute(sql, (table, *tables, *columns, table)):\n            if target_column in ALLOWED[target]:\n                joins.append(Join(table, column, target, target_column))\n    return joins\n\n\ndef projected_ddl(table: str, columns: list[Column], joins: list[Join]) -> str:\n    parts = [f\"{quote(c.name)} {c.type}\" + (\" NOT NULL\" if c.not_null else \"\")\n             for c in columns]\n    primary = sorted((c for c in columns if c.pk), key=lambda c: c.pk)\n    if primary:\n        parts.append(\"PRIMARY KEY (\" + \", \".join(quote(c.name) for c in primary) + \")\")\n",
      "highlight": [
        [
          64,
          69
        ]
      ],
      "goal": "Generate projected CREATE statements from approved metadata",
      "mentor": [
        "A raw schema statement for a table can reveal restricted columns, defaults or references. Instead, construct a CREATE TABLE description using exactly the validated approved column metadata."
      ],
      "check": "Is the projected DDL a full database migration?",
      "links": [
        21
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:32"
    },
    {
      "id": 33,
      "title": "Include only links inside the selected context",
      "phase": "Discover and sanitize schema",
      "path": "src/schema_link/schema.py",
      "snapshot": "import math\nimport re\nimport sqlite3\nfrom dataclasses import dataclass, asdict\nfrom datetime import date\n\nfrom .policy import ALLOWED, MAX_SAMPLES, quote, placeholders\n\n\n@dataclass(frozen=True)\nclass Column:\n    name: str\n    type: str\n    not_null: bool\n    pk: int\n\n\n@dataclass(frozen=True)\nclass Join:\n    table: str\n    column: str\n    target: str\n    target_column: str\n\n\ndef discover_tables(conn: sqlite3.Connection) -> list[str]:\n    allowed = tuple(ALLOWED)\n    sql = f\"SELECT name FROM sqlite_schema WHERE type = 'table' AND name IN ({placeholders(allowed)}) ORDER BY name\"\n    return [row[0] for row in conn.execute(sql, allowed)]\n\n\ndef read_columns(conn: sqlite3.Connection, table: str, available: list[str]) -> list[Column]:\n    if table not in available or table not in ALLOWED:\n        raise ValueError(\"Missing or unauthorized table.\")\n    allowed = ALLOWED[table]\n    sql = (f'SELECT name, type, \"notnull\", pk FROM pragma_table_info(?) '\n           f'WHERE name IN ({placeholders(allowed)}) ORDER BY cid')\n    rows = conn.execute(sql, (table, *allowed)).fetchall()\n    if {row[0] for row in rows} != set(allowed):\n        raise ValueError(\"Authorized schema columns are missing.\")\n    type_pattern = r\"(?:INTEGER|DATETIME|NVARCHAR\\([1-9][0-9]{0,2}\\)|NUMERIC\\([1-9][0-9]?,[0-9]\\))\"\n    if any(not re.fullmatch(type_pattern, row[1]) for row in rows):\n        raise ValueError(\"Unsupported authorized column type.\")\n    return [Column(name, sql_type, bool(not_null), pk)\n            for name, sql_type, not_null, pk in rows]\n\n\ndef discover_joins(conn: sqlite3.Connection, available: list[str]) -> list[Join]:\n    joins = []\n    tables = tuple(available)\n    for table in available:\n        columns = ALLOWED[table]\n        sql = (f'SELECT \"from\", \"table\", \"to\" FROM pragma_foreign_key_list(?) '\n               f'WHERE \"table\" IN ({placeholders(tables)}) '\n               f'AND \"from\" IN ({placeholders(columns)}) ')\n        sql += ('AND id IN (SELECT id FROM pragma_foreign_key_list(?) '\n                'GROUP BY id HAVING COUNT(*) = 1) ORDER BY id')\n        for column, target, target_column in conn.execute(sql, (table, *tables, *columns, table)):\n            if target_column in ALLOWED[target]:\n                joins.append(Join(table, column, target, target_column))\n    return joins\n\n\ndef projected_ddl(table: str, columns: list[Column], joins: list[Join]) -> str:\n    parts = [f\"{quote(c.name)} {c.type}\" + (\" NOT NULL\" if c.not_null else \"\")\n             for c in columns]\n    primary = sorted((c for c in columns if c.pk), key=lambda c: c.pk)\n    if primary:\n        parts.append(\"PRIMARY KEY (\" + \", \".join(quote(c.name) for c in primary) + \")\")\n    for j in joins:\n        if j.table == table:\n            parts.append(f\"FOREIGN KEY ({quote(j.column)}) REFERENCES {quote(j.target)} ({quote(j.target_column)})\")\n    return f\"CREATE TABLE {quote(table)} (\\n  \" + \",\\n  \".join(parts) + \"\\n)\"\n",
      "highlight": [
        [
          70,
          73
        ]
      ],
      "goal": "Include only links inside the selected context",
      "mentor": [
        "Append foreign-key constraints only for relationships connecting selected tables. The projected statement never copies raw defaults, restricted foreign keys or actual data from the original table definition."
      ],
      "check": "Which foreign keys can appear in projected DDL?",
      "links": [
        31
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:33"
    },
    {
      "id": 34,
      "title": "Mask unstructured text and retain only safe value shapes",
      "phase": "Discover and sanitize schema",
      "path": "src/schema_link/schema.py",
      "snapshot": "import math\nimport re\nimport sqlite3\nfrom dataclasses import dataclass, asdict\nfrom datetime import date\n\nfrom .policy import ALLOWED, MAX_SAMPLES, quote, placeholders\n\n\n@dataclass(frozen=True)\nclass Column:\n    name: str\n    type: str\n    not_null: bool\n    pk: int\n\n\n@dataclass(frozen=True)\nclass Join:\n    table: str\n    column: str\n    target: str\n    target_column: str\n\n\ndef discover_tables(conn: sqlite3.Connection) -> list[str]:\n    allowed = tuple(ALLOWED)\n    sql = f\"SELECT name FROM sqlite_schema WHERE type = 'table' AND name IN ({placeholders(allowed)}) ORDER BY name\"\n    return [row[0] for row in conn.execute(sql, allowed)]\n\n\ndef read_columns(conn: sqlite3.Connection, table: str, available: list[str]) -> list[Column]:\n    if table not in available or table not in ALLOWED:\n        raise ValueError(\"Missing or unauthorized table.\")\n    allowed = ALLOWED[table]\n    sql = (f'SELECT name, type, \"notnull\", pk FROM pragma_table_info(?) '\n           f'WHERE name IN ({placeholders(allowed)}) ORDER BY cid')\n    rows = conn.execute(sql, (table, *allowed)).fetchall()\n    if {row[0] for row in rows} != set(allowed):\n        raise ValueError(\"Authorized schema columns are missing.\")\n    type_pattern = r\"(?:INTEGER|DATETIME|NVARCHAR\\([1-9][0-9]{0,2}\\)|NUMERIC\\([1-9][0-9]?,[0-9]\\))\"\n    if any(not re.fullmatch(type_pattern, row[1]) for row in rows):\n        raise ValueError(\"Unsupported authorized column type.\")\n    return [Column(name, sql_type, bool(not_null), pk)\n            for name, sql_type, not_null, pk in rows]\n\n\ndef discover_joins(conn: sqlite3.Connection, available: list[str]) -> list[Join]:\n    joins = []\n    tables = tuple(available)\n    for table in available:\n        columns = ALLOWED[table]\n        sql = (f'SELECT \"from\", \"table\", \"to\" FROM pragma_foreign_key_list(?) '\n               f'WHERE \"table\" IN ({placeholders(tables)}) '\n               f'AND \"from\" IN ({placeholders(columns)}) ')\n        sql += ('AND id IN (SELECT id FROM pragma_foreign_key_list(?) '\n                'GROUP BY id HAVING COUNT(*) = 1) ORDER BY id')\n        for column, target, target_column in conn.execute(sql, (table, *tables, *columns, table)):\n            if target_column in ALLOWED[target]:\n                joins.append(Join(table, column, target, target_column))\n    return joins\n\n\ndef projected_ddl(table: str, columns: list[Column], joins: list[Join]) -> str:\n    parts = [f\"{quote(c.name)} {c.type}\" + (\" NOT NULL\" if c.not_null else \"\")\n             for c in columns]\n    primary = sorted((c for c in columns if c.pk), key=lambda c: c.pk)\n    if primary:\n        parts.append(\"PRIMARY KEY (\" + \", \".join(quote(c.name) for c in primary) + \")\")\n    for j in joins:\n        if j.table == table:\n            parts.append(f\"FOREIGN KEY ({quote(j.column)}) REFERENCES {quote(j.target)} ({quote(j.target_column)})\")\n    return f\"CREATE TABLE {quote(table)} (\\n  \" + \",\\n  \".join(parts) + \"\\n)\"\n\n\ndef sanitize(value, column: Column):\n    if value is None:\n        return None\n    if column.type.startswith((\"INTEGER\", \"NUMERIC\")) and type(value) in (int, float):\n        return value if math.isfinite(value) else \"<redacted>\"\n    if column.type == \"DATETIME\" and isinstance(value, str):\n        if re.fullmatch(r\"\\d{4}-\\d{2}-\\d{2}(?:[ T]\\d{2}:\\d{2}:\\d{2})?\", value):\n            try:\n",
      "highlight": [
        [
          76,
          83
        ]
      ],
      "goal": "Mask unstructured text and retain only safe value shapes",
      "mentor": [
        "Samples must be useful for understanding data types without leaking arbitrary free text. Keep nulls, finite numbers in numeric columns, and a validated date, then mask everything else."
      ],
      "check": "What happens to a free-text country or genre sample?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:34"
    },
    {
      "id": 35,
      "title": "Validate dates and redact all other text",
      "phase": "Discover and sanitize schema",
      "path": "src/schema_link/schema.py",
      "snapshot": "import math\nimport re\nimport sqlite3\nfrom dataclasses import dataclass, asdict\nfrom datetime import date\n\nfrom .policy import ALLOWED, MAX_SAMPLES, quote, placeholders\n\n\n@dataclass(frozen=True)\nclass Column:\n    name: str\n    type: str\n    not_null: bool\n    pk: int\n\n\n@dataclass(frozen=True)\nclass Join:\n    table: str\n    column: str\n    target: str\n    target_column: str\n\n\ndef discover_tables(conn: sqlite3.Connection) -> list[str]:\n    allowed = tuple(ALLOWED)\n    sql = f\"SELECT name FROM sqlite_schema WHERE type = 'table' AND name IN ({placeholders(allowed)}) ORDER BY name\"\n    return [row[0] for row in conn.execute(sql, allowed)]\n\n\ndef read_columns(conn: sqlite3.Connection, table: str, available: list[str]) -> list[Column]:\n    if table not in available or table not in ALLOWED:\n        raise ValueError(\"Missing or unauthorized table.\")\n    allowed = ALLOWED[table]\n    sql = (f'SELECT name, type, \"notnull\", pk FROM pragma_table_info(?) '\n           f'WHERE name IN ({placeholders(allowed)}) ORDER BY cid')\n    rows = conn.execute(sql, (table, *allowed)).fetchall()\n    if {row[0] for row in rows} != set(allowed):\n        raise ValueError(\"Authorized schema columns are missing.\")\n    type_pattern = r\"(?:INTEGER|DATETIME|NVARCHAR\\([1-9][0-9]{0,2}\\)|NUMERIC\\([1-9][0-9]?,[0-9]\\))\"\n    if any(not re.fullmatch(type_pattern, row[1]) for row in rows):\n        raise ValueError(\"Unsupported authorized column type.\")\n    return [Column(name, sql_type, bool(not_null), pk)\n            for name, sql_type, not_null, pk in rows]\n\n\ndef discover_joins(conn: sqlite3.Connection, available: list[str]) -> list[Join]:\n    joins = []\n    tables = tuple(available)\n    for table in available:\n        columns = ALLOWED[table]\n        sql = (f'SELECT \"from\", \"table\", \"to\" FROM pragma_foreign_key_list(?) '\n               f'WHERE \"table\" IN ({placeholders(tables)}) '\n               f'AND \"from\" IN ({placeholders(columns)}) ')\n        sql += ('AND id IN (SELECT id FROM pragma_foreign_key_list(?) '\n                'GROUP BY id HAVING COUNT(*) = 1) ORDER BY id')\n        for column, target, target_column in conn.execute(sql, (table, *tables, *columns, table)):\n            if target_column in ALLOWED[target]:\n                joins.append(Join(table, column, target, target_column))\n    return joins\n\n\ndef projected_ddl(table: str, columns: list[Column], joins: list[Join]) -> str:\n    parts = [f\"{quote(c.name)} {c.type}\" + (\" NOT NULL\" if c.not_null else \"\")\n             for c in columns]\n    primary = sorted((c for c in columns if c.pk), key=lambda c: c.pk)\n    if primary:\n        parts.append(\"PRIMARY KEY (\" + \", \".join(quote(c.name) for c in primary) + \")\")\n    for j in joins:\n        if j.table == table:\n            parts.append(f\"FOREIGN KEY ({quote(j.column)}) REFERENCES {quote(j.target)} ({quote(j.target_column)})\")\n    return f\"CREATE TABLE {quote(table)} (\\n  \" + \",\\n  \".join(parts) + \"\\n)\"\n\n\ndef sanitize(value, column: Column):\n    if value is None:\n        return None\n    if column.type.startswith((\"INTEGER\", \"NUMERIC\")) and type(value) in (int, float):\n        return value if math.isfinite(value) else \"<redacted>\"\n    if column.type == \"DATETIME\" and isinstance(value, str):\n        if re.fullmatch(r\"\\d{4}-\\d{2}-\\d{2}(?:[ T]\\d{2}:\\d{2}:\\d{2})?\", value):\n            try:\n                return date.fromisoformat(value[:10]).isoformat()\n            except ValueError:\n                pass\n    return \"<redacted>\"\n",
      "highlight": [
        [
          84,
          87
        ]
      ],
      "goal": "Validate dates and redact all other text",
      "mentor": [
        "A string with a date-like appearance may still represent an invalid day. Parse the date component with the calendar library and redact unexpected text or other value types."
      ],
      "check": "Does the model receive raw text from sample rows?",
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
      "title": "Construct a bounded explicit-column sample query",
      "phase": "Discover and sanitize schema",
      "path": "src/schema_link/schema.py",
      "snapshot": "import math\nimport re\nimport sqlite3\nfrom dataclasses import dataclass, asdict\nfrom datetime import date\n\nfrom .policy import ALLOWED, MAX_SAMPLES, quote, placeholders\n\n\n@dataclass(frozen=True)\nclass Column:\n    name: str\n    type: str\n    not_null: bool\n    pk: int\n\n\n@dataclass(frozen=True)\nclass Join:\n    table: str\n    column: str\n    target: str\n    target_column: str\n\n\ndef discover_tables(conn: sqlite3.Connection) -> list[str]:\n    allowed = tuple(ALLOWED)\n    sql = f\"SELECT name FROM sqlite_schema WHERE type = 'table' AND name IN ({placeholders(allowed)}) ORDER BY name\"\n    return [row[0] for row in conn.execute(sql, allowed)]\n\n\ndef read_columns(conn: sqlite3.Connection, table: str, available: list[str]) -> list[Column]:\n    if table not in available or table not in ALLOWED:\n        raise ValueError(\"Missing or unauthorized table.\")\n    allowed = ALLOWED[table]\n    sql = (f'SELECT name, type, \"notnull\", pk FROM pragma_table_info(?) '\n           f'WHERE name IN ({placeholders(allowed)}) ORDER BY cid')\n    rows = conn.execute(sql, (table, *allowed)).fetchall()\n    if {row[0] for row in rows} != set(allowed):\n        raise ValueError(\"Authorized schema columns are missing.\")\n    type_pattern = r\"(?:INTEGER|DATETIME|NVARCHAR\\([1-9][0-9]{0,2}\\)|NUMERIC\\([1-9][0-9]?,[0-9]\\))\"\n    if any(not re.fullmatch(type_pattern, row[1]) for row in rows):\n        raise ValueError(\"Unsupported authorized column type.\")\n    return [Column(name, sql_type, bool(not_null), pk)\n            for name, sql_type, not_null, pk in rows]\n\n\ndef discover_joins(conn: sqlite3.Connection, available: list[str]) -> list[Join]:\n    joins = []\n    tables = tuple(available)\n    for table in available:\n        columns = ALLOWED[table]\n        sql = (f'SELECT \"from\", \"table\", \"to\" FROM pragma_foreign_key_list(?) '\n               f'WHERE \"table\" IN ({placeholders(tables)}) '\n               f'AND \"from\" IN ({placeholders(columns)}) ')\n        sql += ('AND id IN (SELECT id FROM pragma_foreign_key_list(?) '\n                'GROUP BY id HAVING COUNT(*) = 1) ORDER BY id')\n        for column, target, target_column in conn.execute(sql, (table, *tables, *columns, table)):\n            if target_column in ALLOWED[target]:\n                joins.append(Join(table, column, target, target_column))\n    return joins\n\n\ndef projected_ddl(table: str, columns: list[Column], joins: list[Join]) -> str:\n    parts = [f\"{quote(c.name)} {c.type}\" + (\" NOT NULL\" if c.not_null else \"\")\n             for c in columns]\n    primary = sorted((c for c in columns if c.pk), key=lambda c: c.pk)\n    if primary:\n        parts.append(\"PRIMARY KEY (\" + \", \".join(quote(c.name) for c in primary) + \")\")\n    for j in joins:\n        if j.table == table:\n            parts.append(f\"FOREIGN KEY ({quote(j.column)}) REFERENCES {quote(j.target)} ({quote(j.target_column)})\")\n    return f\"CREATE TABLE {quote(table)} (\\n  \" + \",\\n  \".join(parts) + \"\\n)\"\n\n\ndef sanitize(value, column: Column):\n    if value is None:\n        return None\n    if column.type.startswith((\"INTEGER\", \"NUMERIC\")) and type(value) in (int, float):\n        return value if math.isfinite(value) else \"<redacted>\"\n    if column.type == \"DATETIME\" and isinstance(value, str):\n        if re.fullmatch(r\"\\d{4}-\\d{2}-\\d{2}(?:[ T]\\d{2}:\\d{2}:\\d{2})?\", value):\n            try:\n                return date.fromisoformat(value[:10]).isoformat()\n            except ValueError:\n                pass\n    return \"<redacted>\"\n\n\ndef sample_rows(conn: sqlite3.Connection, table: str, columns: list[Column]) -> list[list]:\n    if table not in ALLOWED or {c.name for c in columns} != set(ALLOWED[table]):\n        raise ValueError(\"Unauthorized sample projection.\")\n    primary = sorted((c for c in columns if c.pk), key=lambda c: c.pk)\n    if not primary:\n        raise ValueError(\"Sample requires a primary key.\")\n    projection = \", \".join(quote(c.name) for c in columns)\n    ordering = \", \".join(quote(c.name) for c in primary)\n",
      "highlight": [
        [
          90,
          97
        ]
      ],
      "goal": "Construct a bounded explicit-column sample query",
      "mentor": [
        "The sample query is generated from already validated metadata, not a model-provided SQL statement. Require a real primary key for deterministic ordering and refuse an unapproved column selection."
      ],
      "check": "Why order samples by the primary key?",
      "links": [
        19
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:36"
    },
    {
      "id": 37,
      "title": "Read at most three rows and sanitize every value",
      "phase": "Discover and sanitize schema",
      "path": "src/schema_link/schema.py",
      "snapshot": "import math\nimport re\nimport sqlite3\nfrom dataclasses import dataclass, asdict\nfrom datetime import date\n\nfrom .policy import ALLOWED, MAX_SAMPLES, quote, placeholders\n\n\n@dataclass(frozen=True)\nclass Column:\n    name: str\n    type: str\n    not_null: bool\n    pk: int\n\n\n@dataclass(frozen=True)\nclass Join:\n    table: str\n    column: str\n    target: str\n    target_column: str\n\n\ndef discover_tables(conn: sqlite3.Connection) -> list[str]:\n    allowed = tuple(ALLOWED)\n    sql = f\"SELECT name FROM sqlite_schema WHERE type = 'table' AND name IN ({placeholders(allowed)}) ORDER BY name\"\n    return [row[0] for row in conn.execute(sql, allowed)]\n\n\ndef read_columns(conn: sqlite3.Connection, table: str, available: list[str]) -> list[Column]:\n    if table not in available or table not in ALLOWED:\n        raise ValueError(\"Missing or unauthorized table.\")\n    allowed = ALLOWED[table]\n    sql = (f'SELECT name, type, \"notnull\", pk FROM pragma_table_info(?) '\n           f'WHERE name IN ({placeholders(allowed)}) ORDER BY cid')\n    rows = conn.execute(sql, (table, *allowed)).fetchall()\n    if {row[0] for row in rows} != set(allowed):\n        raise ValueError(\"Authorized schema columns are missing.\")\n    type_pattern = r\"(?:INTEGER|DATETIME|NVARCHAR\\([1-9][0-9]{0,2}\\)|NUMERIC\\([1-9][0-9]?,[0-9]\\))\"\n    if any(not re.fullmatch(type_pattern, row[1]) for row in rows):\n        raise ValueError(\"Unsupported authorized column type.\")\n    return [Column(name, sql_type, bool(not_null), pk)\n            for name, sql_type, not_null, pk in rows]\n\n\ndef discover_joins(conn: sqlite3.Connection, available: list[str]) -> list[Join]:\n    joins = []\n    tables = tuple(available)\n    for table in available:\n        columns = ALLOWED[table]\n        sql = (f'SELECT \"from\", \"table\", \"to\" FROM pragma_foreign_key_list(?) '\n               f'WHERE \"table\" IN ({placeholders(tables)}) '\n               f'AND \"from\" IN ({placeholders(columns)}) ')\n        sql += ('AND id IN (SELECT id FROM pragma_foreign_key_list(?) '\n                'GROUP BY id HAVING COUNT(*) = 1) ORDER BY id')\n        for column, target, target_column in conn.execute(sql, (table, *tables, *columns, table)):\n            if target_column in ALLOWED[target]:\n                joins.append(Join(table, column, target, target_column))\n    return joins\n\n\ndef projected_ddl(table: str, columns: list[Column], joins: list[Join]) -> str:\n    parts = [f\"{quote(c.name)} {c.type}\" + (\" NOT NULL\" if c.not_null else \"\")\n             for c in columns]\n    primary = sorted((c for c in columns if c.pk), key=lambda c: c.pk)\n    if primary:\n        parts.append(\"PRIMARY KEY (\" + \", \".join(quote(c.name) for c in primary) + \")\")\n    for j in joins:\n        if j.table == table:\n            parts.append(f\"FOREIGN KEY ({quote(j.column)}) REFERENCES {quote(j.target)} ({quote(j.target_column)})\")\n    return f\"CREATE TABLE {quote(table)} (\\n  \" + \",\\n  \".join(parts) + \"\\n)\"\n\n\ndef sanitize(value, column: Column):\n    if value is None:\n        return None\n    if column.type.startswith((\"INTEGER\", \"NUMERIC\")) and type(value) in (int, float):\n        return value if math.isfinite(value) else \"<redacted>\"\n    if column.type == \"DATETIME\" and isinstance(value, str):\n        if re.fullmatch(r\"\\d{4}-\\d{2}-\\d{2}(?:[ T]\\d{2}:\\d{2}:\\d{2})?\", value):\n            try:\n                return date.fromisoformat(value[:10]).isoformat()\n            except ValueError:\n                pass\n    return \"<redacted>\"\n\n\ndef sample_rows(conn: sqlite3.Connection, table: str, columns: list[Column]) -> list[list]:\n    if table not in ALLOWED or {c.name for c in columns} != set(ALLOWED[table]):\n        raise ValueError(\"Unauthorized sample projection.\")\n    primary = sorted((c for c in columns if c.pk), key=lambda c: c.pk)\n    if not primary:\n        raise ValueError(\"Sample requires a primary key.\")\n    projection = \", \".join(quote(c.name) for c in columns)\n    ordering = \", \".join(quote(c.name) for c in primary)\n    sql = f\"SELECT {projection} FROM {quote(table)} ORDER BY {ordering} LIMIT ?\"\n    rows = conn.execute(sql, (MAX_SAMPLES,)).fetchall()\n    return [[sanitize(value, column) for value, column in zip(row, columns)]\n            for row in rows]\n",
      "highlight": [
        [
          98,
          101
        ]
      ],
      "goal": "Read at most three rows and sanitize every value",
      "mentor": [
        "Bind the fixed row limit to the SELECT instead of retrieving unrestricted data. Sanitize each value using the corresponding column metadata before the row can enter the returned context."
      ],
      "check": "Does this code use SELECT star?",
      "links": [
        20,
        34
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:37"
    },
    {
      "id": 38,
      "title": "Assemble the selected table's authorized schema and samples",
      "phase": "Discover and sanitize schema",
      "path": "src/schema_link/schema.py",
      "snapshot": "import math\nimport re\nimport sqlite3\nfrom dataclasses import dataclass, asdict\nfrom datetime import date\n\nfrom .policy import ALLOWED, MAX_SAMPLES, quote, placeholders\n\n\n@dataclass(frozen=True)\nclass Column:\n    name: str\n    type: str\n    not_null: bool\n    pk: int\n\n\n@dataclass(frozen=True)\nclass Join:\n    table: str\n    column: str\n    target: str\n    target_column: str\n\n\ndef discover_tables(conn: sqlite3.Connection) -> list[str]:\n    allowed = tuple(ALLOWED)\n    sql = f\"SELECT name FROM sqlite_schema WHERE type = 'table' AND name IN ({placeholders(allowed)}) ORDER BY name\"\n    return [row[0] for row in conn.execute(sql, allowed)]\n\n\ndef read_columns(conn: sqlite3.Connection, table: str, available: list[str]) -> list[Column]:\n    if table not in available or table not in ALLOWED:\n        raise ValueError(\"Missing or unauthorized table.\")\n    allowed = ALLOWED[table]\n    sql = (f'SELECT name, type, \"notnull\", pk FROM pragma_table_info(?) '\n           f'WHERE name IN ({placeholders(allowed)}) ORDER BY cid')\n    rows = conn.execute(sql, (table, *allowed)).fetchall()\n    if {row[0] for row in rows} != set(allowed):\n        raise ValueError(\"Authorized schema columns are missing.\")\n    type_pattern = r\"(?:INTEGER|DATETIME|NVARCHAR\\([1-9][0-9]{0,2}\\)|NUMERIC\\([1-9][0-9]?,[0-9]\\))\"\n    if any(not re.fullmatch(type_pattern, row[1]) for row in rows):\n        raise ValueError(\"Unsupported authorized column type.\")\n    return [Column(name, sql_type, bool(not_null), pk)\n            for name, sql_type, not_null, pk in rows]\n\n\ndef discover_joins(conn: sqlite3.Connection, available: list[str]) -> list[Join]:\n    joins = []\n    tables = tuple(available)\n    for table in available:\n        columns = ALLOWED[table]\n        sql = (f'SELECT \"from\", \"table\", \"to\" FROM pragma_foreign_key_list(?) '\n               f'WHERE \"table\" IN ({placeholders(tables)}) '\n               f'AND \"from\" IN ({placeholders(columns)}) ')\n        sql += ('AND id IN (SELECT id FROM pragma_foreign_key_list(?) '\n                'GROUP BY id HAVING COUNT(*) = 1) ORDER BY id')\n        for column, target, target_column in conn.execute(sql, (table, *tables, *columns, table)):\n            if target_column in ALLOWED[target]:\n                joins.append(Join(table, column, target, target_column))\n    return joins\n\n\ndef projected_ddl(table: str, columns: list[Column], joins: list[Join]) -> str:\n    parts = [f\"{quote(c.name)} {c.type}\" + (\" NOT NULL\" if c.not_null else \"\")\n             for c in columns]\n    primary = sorted((c for c in columns if c.pk), key=lambda c: c.pk)\n    if primary:\n        parts.append(\"PRIMARY KEY (\" + \", \".join(quote(c.name) for c in primary) + \")\")\n    for j in joins:\n        if j.table == table:\n            parts.append(f\"FOREIGN KEY ({quote(j.column)}) REFERENCES {quote(j.target)} ({quote(j.target_column)})\")\n    return f\"CREATE TABLE {quote(table)} (\\n  \" + \",\\n  \".join(parts) + \"\\n)\"\n\n\ndef sanitize(value, column: Column):\n    if value is None:\n        return None\n    if column.type.startswith((\"INTEGER\", \"NUMERIC\")) and type(value) in (int, float):\n        return value if math.isfinite(value) else \"<redacted>\"\n    if column.type == \"DATETIME\" and isinstance(value, str):\n        if re.fullmatch(r\"\\d{4}-\\d{2}-\\d{2}(?:[ T]\\d{2}:\\d{2}:\\d{2})?\", value):\n            try:\n                return date.fromisoformat(value[:10]).isoformat()\n            except ValueError:\n                pass\n    return \"<redacted>\"\n\n\ndef sample_rows(conn: sqlite3.Connection, table: str, columns: list[Column]) -> list[list]:\n    if table not in ALLOWED or {c.name for c in columns} != set(ALLOWED[table]):\n        raise ValueError(\"Unauthorized sample projection.\")\n    primary = sorted((c for c in columns if c.pk), key=lambda c: c.pk)\n    if not primary:\n        raise ValueError(\"Sample requires a primary key.\")\n    projection = \", \".join(quote(c.name) for c in columns)\n    ordering = \", \".join(quote(c.name) for c in primary)\n    sql = f\"SELECT {projection} FROM {quote(table)} ORDER BY {ordering} LIMIT ?\"\n    rows = conn.execute(sql, (MAX_SAMPLES,)).fetchall()\n    return [[sanitize(value, column) for value, column in zip(row, columns)]\n            for row in rows]\n\n\ndef table_context(conn, table: str, available: list[str], joins: list[Join]) -> dict:\n    columns = read_columns(conn, table, available)\n    return {\"table\": table, \"create_table\": projected_ddl(table, columns, joins),\n            \"columns\": [asdict(column) for column in columns],\n            \"sample_rows\": sample_rows(conn, table, columns)}\n",
      "highlight": [
        [
          104,
          108
        ]
      ],
      "goal": "Assemble the selected table's authorized schema and samples",
      "mentor": [
        "Gather real approved column records, projected DDL and sanitized bounded rows into a structured table context. The caller passes only selected table names and approved selected relationships."
      ],
      "check": "What does a table context contain?",
      "links": [
        28,
        32,
        37
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:38"
    },
    {
      "id": 39,
      "title": "Create the typed table selection module",
      "phase": "Validate selection and join paths",
      "path": "src/schema_link/selection.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the typed table selection module",
      "mentor": [
        "Authorized metadata is ready but a candidate still needs strict structural and semantic validation. Create a module to derive relevant root tables and complete necessary join paths."
      ],
      "check": "What does structured output validation check first?",
      "links": [],
      "command": "touch src/schema_link/selection.py",
      "output": "Expected: empty src/schema_link/selection.py created.",
      "focus": null,
      "eventId": "file:src/schema_link/selection.py"
    },
    {
      "id": 40,
      "title": "Import graph and structured-output dependencies",
      "phase": "Validate selection and join paths",
      "path": "src/schema_link/selection.py",
      "snapshot": "import re\nfrom collections import deque\n\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError\nfrom structured_output.schema import LanguageFact\nfrom business_glossary.catalog import tokens\n\nfrom .policy import ALLOWED, MAX_TABLES, MAX_SELECTION_BYTES\nfrom .schema import Join\n",
      "highlight": [
        [
          1,
          9
        ]
      ],
      "goal": "Import graph and structured-output dependencies",
      "mentor": [
        "Use a queue for a shortest path search and Pydantic for the typed selection boundary. Reuse the prior language-fact model's strict configuration rather than its domain fields."
      ],
      "check": "Why reuse only the earlier model configuration?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:40"
    },
    {
      "id": 41,
      "title": "Define strict structured output for table selection",
      "phase": "Validate selection and join paths",
      "path": "src/schema_link/selection.py",
      "snapshot": "import re\nfrom collections import deque\n\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError\nfrom structured_output.schema import LanguageFact\nfrom business_glossary.catalog import tokens\n\nfrom .policy import ALLOWED, MAX_TABLES, MAX_SELECTION_BYTES\nfrom .schema import Join\n\n\nclass TableSelection(BaseModel):\n    model_config = ConfigDict(**LanguageFact.model_config)\n    tables: list[str] = Field(min_length=1, max_length=MAX_TABLES)\n",
      "highlight": [
        [
          12,
          14
        ]
      ],
      "goal": "Define strict structured output for table selection",
      "mentor": [
        "The prior structured output model used strict types and forbade extra fields. Copy its configuration into a new schema whose only field is a bounded table list."
      ],
      "check": "What is accepted by this new schema?",
      "links": [
        40
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:41"
    },
    {
      "id": 42,
      "title": "Parse candidate JSON and reject invalid or duplicate tables",
      "phase": "Validate selection and join paths",
      "path": "src/schema_link/selection.py",
      "snapshot": "import re\nfrom collections import deque\n\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError\nfrom structured_output.schema import LanguageFact\nfrom business_glossary.catalog import tokens\n\nfrom .policy import ALLOWED, MAX_TABLES, MAX_SELECTION_BYTES\nfrom .schema import Join\n\n\nclass TableSelection(BaseModel):\n    model_config = ConfigDict(**LanguageFact.model_config)\n    tables: list[str] = Field(min_length=1, max_length=MAX_TABLES)\n\n\ndef parse_selection(raw: str) -> TableSelection:\n    if not isinstance(raw, str) or len(raw.encode(\"utf-8\")) > MAX_SELECTION_BYTES:\n        raise ValueError(\"Table selection exceeds its byte limit.\")\n    try:\n        selection = TableSelection.model_validate_json(raw)\n    except ValidationError:\n        raise ValueError(\"Invalid table selection JSON.\") from None\n",
      "highlight": [
        [
          17,
          23
        ]
      ],
      "goal": "Parse candidate JSON and reject invalid or duplicate tables",
      "mentor": [
        "Validate the size and typed structure of candidate output before using any names. Convert errors to a controlled message rather than allowing invalid selections to reach metadata queries."
      ],
      "check": "Can an extra SQL field enter TableSelection?",
      "links": [
        41,
        20
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:42"
    },
    {
      "id": 43,
      "title": "Require unique canonical table names",
      "phase": "Validate selection and join paths",
      "path": "src/schema_link/selection.py",
      "snapshot": "import re\nfrom collections import deque\n\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError\nfrom structured_output.schema import LanguageFact\nfrom business_glossary.catalog import tokens\n\nfrom .policy import ALLOWED, MAX_TABLES, MAX_SELECTION_BYTES\nfrom .schema import Join\n\n\nclass TableSelection(BaseModel):\n    model_config = ConfigDict(**LanguageFact.model_config)\n    tables: list[str] = Field(min_length=1, max_length=MAX_TABLES)\n\n\ndef parse_selection(raw: str) -> TableSelection:\n    if not isinstance(raw, str) or len(raw.encode(\"utf-8\")) > MAX_SELECTION_BYTES:\n        raise ValueError(\"Table selection exceeds its byte limit.\")\n    try:\n        selection = TableSelection.model_validate_json(raw)\n    except ValidationError:\n        raise ValueError(\"Invalid table selection JSON.\") from None\n    if len(set(selection.tables)) != len(selection.tables):\n        raise ValueError(\"Duplicate table selection.\")\n    return selection\n",
      "highlight": [
        [
          24,
          26
        ]
      ],
      "goal": "Require unique canonical table names",
      "mentor": [
        "The typed list may still contain identical names. Reject repeated tables before graph validation so a candidate cannot inflate the selected context or add redundant samples."
      ],
      "check": "Why reject duplicate names instead of silently accepting them?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:43"
    },
    {
      "id": 44,
      "title": "Extract table and column references from trusted glossary formulas",
      "phase": "Validate selection and join paths",
      "path": "src/schema_link/selection.py",
      "snapshot": "import re\nfrom collections import deque\n\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError\nfrom structured_output.schema import LanguageFact\nfrom business_glossary.catalog import tokens\n\nfrom .policy import ALLOWED, MAX_TABLES, MAX_SELECTION_BYTES\nfrom .schema import Join\n\n\nclass TableSelection(BaseModel):\n    model_config = ConfigDict(**LanguageFact.model_config)\n    tables: list[str] = Field(min_length=1, max_length=MAX_TABLES)\n\n\ndef parse_selection(raw: str) -> TableSelection:\n    if not isinstance(raw, str) or len(raw.encode(\"utf-8\")) > MAX_SELECTION_BYTES:\n        raise ValueError(\"Table selection exceeds its byte limit.\")\n    try:\n        selection = TableSelection.model_validate_json(raw)\n    except ValidationError:\n        raise ValueError(\"Invalid table selection JSON.\") from None\n    if len(set(selection.tables)) != len(selection.tables):\n        raise ValueError(\"Duplicate table selection.\")\n    return selection\n\n\ndef qualified_refs(text: str) -> set[tuple[str, str]]:\n    return set(re.findall(r\"([A-Za-z_][A-Za-z0-9_]*)\\.([A-Za-z_][A-Za-z0-9_]*)\", text))\n",
      "highlight": [
        [
          29,
          30
        ]
      ],
      "goal": "Extract table and column references from trusted glossary formulas",
      "mentor": [
        "The prior glossary describes canonical formulas and date rules as trusted configuration. Extract qualified names from those expressions to identify the actual tables needed for a metric or dimension."
      ],
      "check": "Why inspect the formula instead of every dependency hint?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:44"
    },
    {
      "id": 45,
      "title": "Declare simple temporal context cues",
      "phase": "Validate selection and join paths",
      "path": "src/schema_link/selection.py",
      "snapshot": "import re\nfrom collections import deque\n\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError\nfrom structured_output.schema import LanguageFact\nfrom business_glossary.catalog import tokens\n\nfrom .policy import ALLOWED, MAX_TABLES, MAX_SELECTION_BYTES\nfrom .schema import Join\n\n\nclass TableSelection(BaseModel):\n    model_config = ConfigDict(**LanguageFact.model_config)\n    tables: list[str] = Field(min_length=1, max_length=MAX_TABLES)\n\n\ndef parse_selection(raw: str) -> TableSelection:\n    if not isinstance(raw, str) or len(raw.encode(\"utf-8\")) > MAX_SELECTION_BYTES:\n        raise ValueError(\"Table selection exceeds its byte limit.\")\n    try:\n        selection = TableSelection.model_validate_json(raw)\n    except ValidationError:\n        raise ValueError(\"Invalid table selection JSON.\") from None\n    if len(set(selection.tables)) != len(selection.tables):\n        raise ValueError(\"Duplicate table selection.\")\n    return selection\n\n\ndef qualified_refs(text: str) -> set[tuple[str, str]]:\n    return set(re.findall(r\"([A-Za-z_][A-Za-z0-9_]*)\\.([A-Za-z_][A-Za-z0-9_]*)\", text))\n\n\nTIME_WORDS = {\"year\", \"years\", \"month\", \"months\", \"week\", \"weeks\", \"day\", \"days\",\n              \"quarter\", \"quarters\", \"recent\", \"recently\", \"today\", \"yesterday\", \"since\", \"date\"}\n",
      "highlight": [
        [
          33,
          34
        ]
      ],
      "goal": "Declare simple temporal context cues",
      "mentor": [
        "Time questions involving purchases may need invoice dates even if revenue itself lives on invoice lines. Keep a small explicit vocabulary of temporal cues without claiming full intent understanding."
      ],
      "check": "Does this vocabulary resolve a complete natural-language time interval?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:45"
    },
    {
      "id": 46,
      "title": "Derive required roots from approved matching definitions",
      "phase": "Validate selection and join paths",
      "path": "src/schema_link/selection.py",
      "snapshot": "import re\nfrom collections import deque\n\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError\nfrom structured_output.schema import LanguageFact\nfrom business_glossary.catalog import tokens\n\nfrom .policy import ALLOWED, MAX_TABLES, MAX_SELECTION_BYTES\nfrom .schema import Join\n\n\nclass TableSelection(BaseModel):\n    model_config = ConfigDict(**LanguageFact.model_config)\n    tables: list[str] = Field(min_length=1, max_length=MAX_TABLES)\n\n\ndef parse_selection(raw: str) -> TableSelection:\n    if not isinstance(raw, str) or len(raw.encode(\"utf-8\")) > MAX_SELECTION_BYTES:\n        raise ValueError(\"Table selection exceeds its byte limit.\")\n    try:\n        selection = TableSelection.model_validate_json(raw)\n    except ValidationError:\n        raise ValueError(\"Invalid table selection JSON.\") from None\n    if len(set(selection.tables)) != len(selection.tables):\n        raise ValueError(\"Duplicate table selection.\")\n    return selection\n\n\ndef qualified_refs(text: str) -> set[tuple[str, str]]:\n    return set(re.findall(r\"([A-Za-z_][A-Za-z0-9_]*)\\.([A-Za-z_][A-Za-z0-9_]*)\", text))\n\n\nTIME_WORDS = {\"year\", \"years\", \"month\", \"months\", \"week\", \"weeks\", \"day\", \"days\",\n              \"quarter\", \"quarters\", \"recent\", \"recently\", \"today\", \"yesterday\", \"since\", \"date\"}\n\n\ndef required_tables(matches: list[dict], question: str) -> set[str]:\n    required = set()\n    for item in matches:\n        dependencies = {tuple(name.split(\".\")) for name in item[\"dependencies\"]}\n        refs = qualified_refs(item[\"formula\"]) | qualified_refs(item[\"date_rule\"])\n        if not refs or not refs <= dependencies:\n            raise ValueError(\"Glossary formula references are inconsistent.\")\n",
      "highlight": [
        [
          37,
          43
        ]
      ],
      "goal": "Derive required roots from approved matching definitions",
      "mentor": [
        "Only canonical definitions from the prior glossary should determine required table and column references. Validate their listed dependencies against the new policy and reject references that violate it."
      ],
      "check": "What makes a required root different from a bridge?",
      "links": [
        44
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:46"
    },
    {
      "id": 47,
      "title": "Enforce approved columns and add temporal invoice context",
      "phase": "Validate selection and join paths",
      "path": "src/schema_link/selection.py",
      "snapshot": "import re\nfrom collections import deque\n\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError\nfrom structured_output.schema import LanguageFact\nfrom business_glossary.catalog import tokens\n\nfrom .policy import ALLOWED, MAX_TABLES, MAX_SELECTION_BYTES\nfrom .schema import Join\n\n\nclass TableSelection(BaseModel):\n    model_config = ConfigDict(**LanguageFact.model_config)\n    tables: list[str] = Field(min_length=1, max_length=MAX_TABLES)\n\n\ndef parse_selection(raw: str) -> TableSelection:\n    if not isinstance(raw, str) or len(raw.encode(\"utf-8\")) > MAX_SELECTION_BYTES:\n        raise ValueError(\"Table selection exceeds its byte limit.\")\n    try:\n        selection = TableSelection.model_validate_json(raw)\n    except ValidationError:\n        raise ValueError(\"Invalid table selection JSON.\") from None\n    if len(set(selection.tables)) != len(selection.tables):\n        raise ValueError(\"Duplicate table selection.\")\n    return selection\n\n\ndef qualified_refs(text: str) -> set[tuple[str, str]]:\n    return set(re.findall(r\"([A-Za-z_][A-Za-z0-9_]*)\\.([A-Za-z_][A-Za-z0-9_]*)\", text))\n\n\nTIME_WORDS = {\"year\", \"years\", \"month\", \"months\", \"week\", \"weeks\", \"day\", \"days\",\n              \"quarter\", \"quarters\", \"recent\", \"recently\", \"today\", \"yesterday\", \"since\", \"date\"}\n\n\ndef required_tables(matches: list[dict], question: str) -> set[str]:\n    required = set()\n    for item in matches:\n        dependencies = {tuple(name.split(\".\")) for name in item[\"dependencies\"]}\n        refs = qualified_refs(item[\"formula\"]) | qualified_refs(item[\"date_rule\"])\n        if not refs or not refs <= dependencies:\n            raise ValueError(\"Glossary formula references are inconsistent.\")\n        if any(table not in ALLOWED or column not in ALLOWED[table] for table, column in dependencies):\n            raise ValueError(\"Glossary references unauthorized columns.\")\n        required.update(table for table, _ in refs)\n    words = set(tokens(question))\n    if \"InvoiceLine\" in required and (words & TIME_WORDS or any(re.fullmatch(r\"20[0-9]{2}\", word) for word in words)):\n        required.add(\"Invoice\")\n    return required\n",
      "highlight": [
        [
          44,
          50
        ]
      ],
      "goal": "Enforce approved columns and add temporal invoice context",
      "mentor": [
        "Require every declared dependency to belong to the narrow policy before selecting tables. If a purchasing formula uses invoice lines and the question has time cues, include Invoice."
      ],
      "check": "Why include Invoice for revenue by genre in the latest year?",
      "links": [
        18,
        45
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:47"
    },
    {
      "id": 48,
      "title": "Build an undirected graph from actual allowed keys",
      "phase": "Validate selection and join paths",
      "path": "src/schema_link/selection.py",
      "snapshot": "import re\nfrom collections import deque\n\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError\nfrom structured_output.schema import LanguageFact\nfrom business_glossary.catalog import tokens\n\nfrom .policy import ALLOWED, MAX_TABLES, MAX_SELECTION_BYTES\nfrom .schema import Join\n\n\nclass TableSelection(BaseModel):\n    model_config = ConfigDict(**LanguageFact.model_config)\n    tables: list[str] = Field(min_length=1, max_length=MAX_TABLES)\n\n\ndef parse_selection(raw: str) -> TableSelection:\n    if not isinstance(raw, str) or len(raw.encode(\"utf-8\")) > MAX_SELECTION_BYTES:\n        raise ValueError(\"Table selection exceeds its byte limit.\")\n    try:\n        selection = TableSelection.model_validate_json(raw)\n    except ValidationError:\n        raise ValueError(\"Invalid table selection JSON.\") from None\n    if len(set(selection.tables)) != len(selection.tables):\n        raise ValueError(\"Duplicate table selection.\")\n    return selection\n\n\ndef qualified_refs(text: str) -> set[tuple[str, str]]:\n    return set(re.findall(r\"([A-Za-z_][A-Za-z0-9_]*)\\.([A-Za-z_][A-Za-z0-9_]*)\", text))\n\n\nTIME_WORDS = {\"year\", \"years\", \"month\", \"months\", \"week\", \"weeks\", \"day\", \"days\",\n              \"quarter\", \"quarters\", \"recent\", \"recently\", \"today\", \"yesterday\", \"since\", \"date\"}\n\n\ndef required_tables(matches: list[dict], question: str) -> set[str]:\n    required = set()\n    for item in matches:\n        dependencies = {tuple(name.split(\".\")) for name in item[\"dependencies\"]}\n        refs = qualified_refs(item[\"formula\"]) | qualified_refs(item[\"date_rule\"])\n        if not refs or not refs <= dependencies:\n            raise ValueError(\"Glossary formula references are inconsistent.\")\n        if any(table not in ALLOWED or column not in ALLOWED[table] for table, column in dependencies):\n            raise ValueError(\"Glossary references unauthorized columns.\")\n        required.update(table for table, _ in refs)\n    words = set(tokens(question))\n    if \"InvoiceLine\" in required and (words & TIME_WORDS or any(re.fullmatch(r\"20[0-9]{2}\", word) for word in words)):\n        required.add(\"Invoice\")\n    return required\n\n\ndef neighbors(available: list[str], joins: list[Join]) -> dict[str, set[str]]:\n    graph = {table: set() for table in available}\n    for join in joins:\n        graph[join.table].add(join.target)\n        graph[join.target].add(join.table)\n    return graph\n",
      "highlight": [
        [
          53,
          58
        ]
      ],
      "goal": "Build an undirected graph from actual allowed keys",
      "mentor": [
        "A foreign key is recorded directionally, but the linker can traverse it either way to find a connecting path. Build adjacency sets from actual approved metadata edges."
      ],
      "check": "Can a graph edge connect through an unauthorized table?",
      "links": [
        31
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:48"
    },
    {
      "id": 49,
      "title": "Start breadth-first search from connected tables",
      "phase": "Validate selection and join paths",
      "path": "src/schema_link/selection.py",
      "snapshot": "import re\nfrom collections import deque\n\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError\nfrom structured_output.schema import LanguageFact\nfrom business_glossary.catalog import tokens\n\nfrom .policy import ALLOWED, MAX_TABLES, MAX_SELECTION_BYTES\nfrom .schema import Join\n\n\nclass TableSelection(BaseModel):\n    model_config = ConfigDict(**LanguageFact.model_config)\n    tables: list[str] = Field(min_length=1, max_length=MAX_TABLES)\n\n\ndef parse_selection(raw: str) -> TableSelection:\n    if not isinstance(raw, str) or len(raw.encode(\"utf-8\")) > MAX_SELECTION_BYTES:\n        raise ValueError(\"Table selection exceeds its byte limit.\")\n    try:\n        selection = TableSelection.model_validate_json(raw)\n    except ValidationError:\n        raise ValueError(\"Invalid table selection JSON.\") from None\n    if len(set(selection.tables)) != len(selection.tables):\n        raise ValueError(\"Duplicate table selection.\")\n    return selection\n\n\ndef qualified_refs(text: str) -> set[tuple[str, str]]:\n    return set(re.findall(r\"([A-Za-z_][A-Za-z0-9_]*)\\.([A-Za-z_][A-Za-z0-9_]*)\", text))\n\n\nTIME_WORDS = {\"year\", \"years\", \"month\", \"months\", \"week\", \"weeks\", \"day\", \"days\",\n              \"quarter\", \"quarters\", \"recent\", \"recently\", \"today\", \"yesterday\", \"since\", \"date\"}\n\n\ndef required_tables(matches: list[dict], question: str) -> set[str]:\n    required = set()\n    for item in matches:\n        dependencies = {tuple(name.split(\".\")) for name in item[\"dependencies\"]}\n        refs = qualified_refs(item[\"formula\"]) | qualified_refs(item[\"date_rule\"])\n        if not refs or not refs <= dependencies:\n            raise ValueError(\"Glossary formula references are inconsistent.\")\n        if any(table not in ALLOWED or column not in ALLOWED[table] for table, column in dependencies):\n            raise ValueError(\"Glossary references unauthorized columns.\")\n        required.update(table for table, _ in refs)\n    words = set(tokens(question))\n    if \"InvoiceLine\" in required and (words & TIME_WORDS or any(re.fullmatch(r\"20[0-9]{2}\", word) for word in words)):\n        required.add(\"Invoice\")\n    return required\n\n\ndef neighbors(available: list[str], joins: list[Join]) -> dict[str, set[str]]:\n    graph = {table: set() for table in available}\n    for join in joins:\n        graph[join.table].add(join.target)\n        graph[join.target].add(join.table)\n    return graph\n\n\ndef shortest_path(graph: dict[str, set[str]], starts: set[str], target: str) -> list[str]:\n    queue = deque([table] for table in sorted(starts))\n    visited = set(starts)\n    while queue:\n        path = queue.popleft()\n        if path[-1] == target:\n            return path\n",
      "highlight": [
        [
          61,
          67
        ]
      ],
      "goal": "Start breadth-first search from connected tables",
      "mentor": [
        "A queue explores a graph in increasing path length. Begin from the already connected context tables, retain a visited set, and stop when the required target is reached."
      ],
      "check": "Why use a queue for breadth-first search?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:49"
    },
    {
      "id": 50,
      "title": "Expand only unseen reachable authorized neighbors",
      "phase": "Validate selection and join paths",
      "path": "src/schema_link/selection.py",
      "snapshot": "import re\nfrom collections import deque\n\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError\nfrom structured_output.schema import LanguageFact\nfrom business_glossary.catalog import tokens\n\nfrom .policy import ALLOWED, MAX_TABLES, MAX_SELECTION_BYTES\nfrom .schema import Join\n\n\nclass TableSelection(BaseModel):\n    model_config = ConfigDict(**LanguageFact.model_config)\n    tables: list[str] = Field(min_length=1, max_length=MAX_TABLES)\n\n\ndef parse_selection(raw: str) -> TableSelection:\n    if not isinstance(raw, str) or len(raw.encode(\"utf-8\")) > MAX_SELECTION_BYTES:\n        raise ValueError(\"Table selection exceeds its byte limit.\")\n    try:\n        selection = TableSelection.model_validate_json(raw)\n    except ValidationError:\n        raise ValueError(\"Invalid table selection JSON.\") from None\n    if len(set(selection.tables)) != len(selection.tables):\n        raise ValueError(\"Duplicate table selection.\")\n    return selection\n\n\ndef qualified_refs(text: str) -> set[tuple[str, str]]:\n    return set(re.findall(r\"([A-Za-z_][A-Za-z0-9_]*)\\.([A-Za-z_][A-Za-z0-9_]*)\", text))\n\n\nTIME_WORDS = {\"year\", \"years\", \"month\", \"months\", \"week\", \"weeks\", \"day\", \"days\",\n              \"quarter\", \"quarters\", \"recent\", \"recently\", \"today\", \"yesterday\", \"since\", \"date\"}\n\n\ndef required_tables(matches: list[dict], question: str) -> set[str]:\n    required = set()\n    for item in matches:\n        dependencies = {tuple(name.split(\".\")) for name in item[\"dependencies\"]}\n        refs = qualified_refs(item[\"formula\"]) | qualified_refs(item[\"date_rule\"])\n        if not refs or not refs <= dependencies:\n            raise ValueError(\"Glossary formula references are inconsistent.\")\n        if any(table not in ALLOWED or column not in ALLOWED[table] for table, column in dependencies):\n            raise ValueError(\"Glossary references unauthorized columns.\")\n        required.update(table for table, _ in refs)\n    words = set(tokens(question))\n    if \"InvoiceLine\" in required and (words & TIME_WORDS or any(re.fullmatch(r\"20[0-9]{2}\", word) for word in words)):\n        required.add(\"Invoice\")\n    return required\n\n\ndef neighbors(available: list[str], joins: list[Join]) -> dict[str, set[str]]:\n    graph = {table: set() for table in available}\n    for join in joins:\n        graph[join.table].add(join.target)\n        graph[join.target].add(join.table)\n    return graph\n\n\ndef shortest_path(graph: dict[str, set[str]], starts: set[str], target: str) -> list[str]:\n    queue = deque([table] for table in sorted(starts))\n    visited = set(starts)\n    while queue:\n        path = queue.popleft()\n        if path[-1] == target:\n            return path\n        for neighbor in sorted(graph[path[-1]] - visited):\n            visited.add(neighbor)\n            queue.append([*path, neighbor])\n    raise ValueError(\"No authorized join path connects required tables.\")\n",
      "highlight": [
        [
          68,
          71
        ]
      ],
      "goal": "Expand only unseen reachable authorized neighbors",
      "mentor": [
        "Visit adjacent tables in a stable alphabetical order so equally short paths are deterministic. Mark each neighbor before enqueueing it to prevent cycles from repeating work."
      ],
      "check": "What happens when no allowed path connects two required tables?",
      "links": [
        48
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:50"
    },
    {
      "id": 51,
      "title": "Connect required roots with the actual join bridges",
      "phase": "Validate selection and join paths",
      "path": "src/schema_link/selection.py",
      "snapshot": "import re\nfrom collections import deque\n\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError\nfrom structured_output.schema import LanguageFact\nfrom business_glossary.catalog import tokens\n\nfrom .policy import ALLOWED, MAX_TABLES, MAX_SELECTION_BYTES\nfrom .schema import Join\n\n\nclass TableSelection(BaseModel):\n    model_config = ConfigDict(**LanguageFact.model_config)\n    tables: list[str] = Field(min_length=1, max_length=MAX_TABLES)\n\n\ndef parse_selection(raw: str) -> TableSelection:\n    if not isinstance(raw, str) or len(raw.encode(\"utf-8\")) > MAX_SELECTION_BYTES:\n        raise ValueError(\"Table selection exceeds its byte limit.\")\n    try:\n        selection = TableSelection.model_validate_json(raw)\n    except ValidationError:\n        raise ValueError(\"Invalid table selection JSON.\") from None\n    if len(set(selection.tables)) != len(selection.tables):\n        raise ValueError(\"Duplicate table selection.\")\n    return selection\n\n\ndef qualified_refs(text: str) -> set[tuple[str, str]]:\n    return set(re.findall(r\"([A-Za-z_][A-Za-z0-9_]*)\\.([A-Za-z_][A-Za-z0-9_]*)\", text))\n\n\nTIME_WORDS = {\"year\", \"years\", \"month\", \"months\", \"week\", \"weeks\", \"day\", \"days\",\n              \"quarter\", \"quarters\", \"recent\", \"recently\", \"today\", \"yesterday\", \"since\", \"date\"}\n\n\ndef required_tables(matches: list[dict], question: str) -> set[str]:\n    required = set()\n    for item in matches:\n        dependencies = {tuple(name.split(\".\")) for name in item[\"dependencies\"]}\n        refs = qualified_refs(item[\"formula\"]) | qualified_refs(item[\"date_rule\"])\n        if not refs or not refs <= dependencies:\n            raise ValueError(\"Glossary formula references are inconsistent.\")\n        if any(table not in ALLOWED or column not in ALLOWED[table] for table, column in dependencies):\n            raise ValueError(\"Glossary references unauthorized columns.\")\n        required.update(table for table, _ in refs)\n    words = set(tokens(question))\n    if \"InvoiceLine\" in required and (words & TIME_WORDS or any(re.fullmatch(r\"20[0-9]{2}\", word) for word in words)):\n        required.add(\"Invoice\")\n    return required\n\n\ndef neighbors(available: list[str], joins: list[Join]) -> dict[str, set[str]]:\n    graph = {table: set() for table in available}\n    for join in joins:\n        graph[join.table].add(join.target)\n        graph[join.target].add(join.table)\n    return graph\n\n\ndef shortest_path(graph: dict[str, set[str]], starts: set[str], target: str) -> list[str]:\n    queue = deque([table] for table in sorted(starts))\n    visited = set(starts)\n    while queue:\n        path = queue.popleft()\n        if path[-1] == target:\n            return path\n        for neighbor in sorted(graph[path[-1]] - visited):\n            visited.add(neighbor)\n            queue.append([*path, neighbor])\n    raise ValueError(\"No authorized join path connects required tables.\")\n\n\ndef connect_roots(required: set[str], available: list[str], joins: list[Join]) -> set[str]:\n    if not required or not required <= set(available):\n        raise ValueError(\"Required table is missing or unauthorized.\")\n    graph = neighbors(available, joins)\n    connected = {min(required)}\n    for target in sorted(required - connected):\n        connected.update(shortest_path(graph, connected, target))\n    return connected\n",
      "highlight": [
        [
          74,
          81
        ]
      ],
      "goal": "Connect required roots with the actual join bridges",
      "mentor": [
        "Require all root tables to exist within the discovered policy view. Starting from a stable root, connect the remaining roots with shortest paths and union their bridge tables."
      ],
      "check": "Which path connects revenue to genre in Chinook?",
      "links": [
        49
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:51"
    },
    {
      "id": 52,
      "title": "Validate proposed names and require all formula root tables",
      "phase": "Validate selection and join paths",
      "path": "src/schema_link/selection.py",
      "snapshot": "import re\nfrom collections import deque\n\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError\nfrom structured_output.schema import LanguageFact\nfrom business_glossary.catalog import tokens\n\nfrom .policy import ALLOWED, MAX_TABLES, MAX_SELECTION_BYTES\nfrom .schema import Join\n\n\nclass TableSelection(BaseModel):\n    model_config = ConfigDict(**LanguageFact.model_config)\n    tables: list[str] = Field(min_length=1, max_length=MAX_TABLES)\n\n\ndef parse_selection(raw: str) -> TableSelection:\n    if not isinstance(raw, str) or len(raw.encode(\"utf-8\")) > MAX_SELECTION_BYTES:\n        raise ValueError(\"Table selection exceeds its byte limit.\")\n    try:\n        selection = TableSelection.model_validate_json(raw)\n    except ValidationError:\n        raise ValueError(\"Invalid table selection JSON.\") from None\n    if len(set(selection.tables)) != len(selection.tables):\n        raise ValueError(\"Duplicate table selection.\")\n    return selection\n\n\ndef qualified_refs(text: str) -> set[tuple[str, str]]:\n    return set(re.findall(r\"([A-Za-z_][A-Za-z0-9_]*)\\.([A-Za-z_][A-Za-z0-9_]*)\", text))\n\n\nTIME_WORDS = {\"year\", \"years\", \"month\", \"months\", \"week\", \"weeks\", \"day\", \"days\",\n              \"quarter\", \"quarters\", \"recent\", \"recently\", \"today\", \"yesterday\", \"since\", \"date\"}\n\n\ndef required_tables(matches: list[dict], question: str) -> set[str]:\n    required = set()\n    for item in matches:\n        dependencies = {tuple(name.split(\".\")) for name in item[\"dependencies\"]}\n        refs = qualified_refs(item[\"formula\"]) | qualified_refs(item[\"date_rule\"])\n        if not refs or not refs <= dependencies:\n            raise ValueError(\"Glossary formula references are inconsistent.\")\n        if any(table not in ALLOWED or column not in ALLOWED[table] for table, column in dependencies):\n            raise ValueError(\"Glossary references unauthorized columns.\")\n        required.update(table for table, _ in refs)\n    words = set(tokens(question))\n    if \"InvoiceLine\" in required and (words & TIME_WORDS or any(re.fullmatch(r\"20[0-9]{2}\", word) for word in words)):\n        required.add(\"Invoice\")\n    return required\n\n\ndef neighbors(available: list[str], joins: list[Join]) -> dict[str, set[str]]:\n    graph = {table: set() for table in available}\n    for join in joins:\n        graph[join.table].add(join.target)\n        graph[join.target].add(join.table)\n    return graph\n\n\ndef shortest_path(graph: dict[str, set[str]], starts: set[str], target: str) -> list[str]:\n    queue = deque([table] for table in sorted(starts))\n    visited = set(starts)\n    while queue:\n        path = queue.popleft()\n        if path[-1] == target:\n            return path\n        for neighbor in sorted(graph[path[-1]] - visited):\n            visited.add(neighbor)\n            queue.append([*path, neighbor])\n    raise ValueError(\"No authorized join path connects required tables.\")\n\n\ndef connect_roots(required: set[str], available: list[str], joins: list[Join]) -> set[str]:\n    if not required or not required <= set(available):\n        raise ValueError(\"Required table is missing or unauthorized.\")\n    graph = neighbors(available, joins)\n    connected = {min(required)}\n    for target in sorted(required - connected):\n        connected.update(shortest_path(graph, connected, target))\n    return connected\n\n\ndef plan(selection: TableSelection, required: set[str], available: list[str], joins: list[Join]) -> dict:\n    proposed = set(selection.tables)\n    if not proposed <= set(available):\n        raise ValueError(\"Selection contains a missing or unauthorized table.\")\n    if not required <= proposed:\n        raise ValueError(\"Selection omits a required formula table.\")\n",
      "highlight": [
        [
          84,
          89
        ]
      ],
      "goal": "Validate proposed names and require all formula root tables",
      "mentor": [
        "Structured type validation does not prove table relevance or authorization. Compare candidate names with the real discovered set, then require the proposal to cover every formula root."
      ],
      "check": "What if a model proposes an invented table?",
      "links": [
        43
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:52"
    },
    {
      "id": 53,
      "title": "Add missing bridges and reject irrelevant approved tables",
      "phase": "Validate selection and join paths",
      "path": "src/schema_link/selection.py",
      "snapshot": "import re\nfrom collections import deque\n\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError\nfrom structured_output.schema import LanguageFact\nfrom business_glossary.catalog import tokens\n\nfrom .policy import ALLOWED, MAX_TABLES, MAX_SELECTION_BYTES\nfrom .schema import Join\n\n\nclass TableSelection(BaseModel):\n    model_config = ConfigDict(**LanguageFact.model_config)\n    tables: list[str] = Field(min_length=1, max_length=MAX_TABLES)\n\n\ndef parse_selection(raw: str) -> TableSelection:\n    if not isinstance(raw, str) or len(raw.encode(\"utf-8\")) > MAX_SELECTION_BYTES:\n        raise ValueError(\"Table selection exceeds its byte limit.\")\n    try:\n        selection = TableSelection.model_validate_json(raw)\n    except ValidationError:\n        raise ValueError(\"Invalid table selection JSON.\") from None\n    if len(set(selection.tables)) != len(selection.tables):\n        raise ValueError(\"Duplicate table selection.\")\n    return selection\n\n\ndef qualified_refs(text: str) -> set[tuple[str, str]]:\n    return set(re.findall(r\"([A-Za-z_][A-Za-z0-9_]*)\\.([A-Za-z_][A-Za-z0-9_]*)\", text))\n\n\nTIME_WORDS = {\"year\", \"years\", \"month\", \"months\", \"week\", \"weeks\", \"day\", \"days\",\n              \"quarter\", \"quarters\", \"recent\", \"recently\", \"today\", \"yesterday\", \"since\", \"date\"}\n\n\ndef required_tables(matches: list[dict], question: str) -> set[str]:\n    required = set()\n    for item in matches:\n        dependencies = {tuple(name.split(\".\")) for name in item[\"dependencies\"]}\n        refs = qualified_refs(item[\"formula\"]) | qualified_refs(item[\"date_rule\"])\n        if not refs or not refs <= dependencies:\n            raise ValueError(\"Glossary formula references are inconsistent.\")\n        if any(table not in ALLOWED or column not in ALLOWED[table] for table, column in dependencies):\n            raise ValueError(\"Glossary references unauthorized columns.\")\n        required.update(table for table, _ in refs)\n    words = set(tokens(question))\n    if \"InvoiceLine\" in required and (words & TIME_WORDS or any(re.fullmatch(r\"20[0-9]{2}\", word) for word in words)):\n        required.add(\"Invoice\")\n    return required\n\n\ndef neighbors(available: list[str], joins: list[Join]) -> dict[str, set[str]]:\n    graph = {table: set() for table in available}\n    for join in joins:\n        graph[join.table].add(join.target)\n        graph[join.target].add(join.table)\n    return graph\n\n\ndef shortest_path(graph: dict[str, set[str]], starts: set[str], target: str) -> list[str]:\n    queue = deque([table] for table in sorted(starts))\n    visited = set(starts)\n    while queue:\n        path = queue.popleft()\n        if path[-1] == target:\n            return path\n        for neighbor in sorted(graph[path[-1]] - visited):\n            visited.add(neighbor)\n            queue.append([*path, neighbor])\n    raise ValueError(\"No authorized join path connects required tables.\")\n\n\ndef connect_roots(required: set[str], available: list[str], joins: list[Join]) -> set[str]:\n    if not required or not required <= set(available):\n        raise ValueError(\"Required table is missing or unauthorized.\")\n    graph = neighbors(available, joins)\n    connected = {min(required)}\n    for target in sorted(required - connected):\n        connected.update(shortest_path(graph, connected, target))\n    return connected\n\n\ndef plan(selection: TableSelection, required: set[str], available: list[str], joins: list[Join]) -> dict:\n    proposed = set(selection.tables)\n    if not proposed <= set(available):\n        raise ValueError(\"Selection contains a missing or unauthorized table.\")\n    if not required <= proposed:\n        raise ValueError(\"Selection omits a required formula table.\")\n    selected = connect_roots(required, available, joins)\n    if not proposed <= selected or len(selected) > MAX_TABLES:\n        raise ValueError(\"Selection is irrelevant or exceeds the table limit.\")\n    return {\"proposed_tables\": sorted(proposed), \"required_tables\": sorted(required),\n            \"selected_tables\": sorted(selected), \"added_bridges\": sorted(selected - proposed)}\n",
      "highlight": [
        [
          90,
          94
        ]
      ],
      "goal": "Add missing bridges and reject irrelevant approved tables",
      "mentor": [
        "Compute the actual connected closure independently of the candidate. Reject any proposed table outside that relevant closure and add missing bridge tables without asking a model to invent joins."
      ],
      "check": "Why reject an authorized but irrelevant Customer table for revenue by genre?",
      "links": [
        51
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:53"
    },
    {
      "id": 54,
      "title": "Create the context assembly module",
      "phase": "Assemble context and CLI",
      "path": "src/schema_link/context.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the context assembly module",
      "mentor": [
        "The schema authorization and selection pieces are available independently. Combine them into one read only context pipeline that obtains matching glossary definitions, validates responses and fetches selected schemas only."
      ],
      "check": "Will this module generate or execute user-requested SQL?",
      "links": [],
      "command": "touch src/schema_link/context.py",
      "output": "Expected: empty src/schema_link/context.py created.",
      "focus": null,
      "eventId": "file:src/schema_link/context.py"
    },
    {
      "id": 55,
      "title": "Import the actual earlier glossary and database helpers",
      "phase": "Assemble context and CLI",
      "path": "src/schema_link/context.py",
      "snapshot": "import json\nfrom contextlib import closing\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom business_glossary.catalog import load_catalog, tokens\nfrom business_glossary.lookup import lookup\nfrom chinook_gold.database import latest_date\n",
      "highlight": [
        [
          1,
          8
        ]
      ],
      "goal": "Import the actual earlier glossary and database helpers",
      "mentor": [
        "Use the prior glossary's pure matching function so it cannot discover unrestricted database schema. Reuse the original connection helper and date anchor, then bring in the linker functions."
      ],
      "check": "Why not call the earlier database-backed glossary command unchanged?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:55"
    },
    {
      "id": 56,
      "title": "Compose policy, schema and selection interfaces",
      "phase": "Assemble context and CLI",
      "path": "src/schema_link/context.py",
      "snapshot": "import json\nfrom contextlib import closing\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom business_glossary.catalog import load_catalog, tokens\nfrom business_glossary.lookup import lookup\nfrom chinook_gold.database import latest_date\nfrom store_sql.database import open_readonly\n\nfrom .policy import MAX_QUESTION_BYTES, MAX_CONTEXT_BYTES\nfrom .schema import discover_tables, discover_joins, table_context\nfrom .selection import required_tables, parse_selection, plan\n",
      "highlight": [
        [
          9,
          13
        ]
      ],
      "goal": "Compose policy, schema and selection interfaces",
      "mentor": [
        "Import the original URI read only connection and focused linker modules. These functions perform separate validation tasks, and the assembly will coordinate them without duplicating their implementation."
      ],
      "check": "Which helper opens the actual SQLite database?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:56"
    },
    {
      "id": 57,
      "title": "Declare known restricted business-request cues",
      "phase": "Assemble context and CLI",
      "path": "src/schema_link/context.py",
      "snapshot": "import json\nfrom contextlib import closing\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom business_glossary.catalog import load_catalog, tokens\nfrom business_glossary.lookup import lookup\nfrom chinook_gold.database import latest_date\nfrom store_sql.database import open_readonly\n\nfrom .policy import MAX_QUESTION_BYTES, MAX_CONTEXT_BYTES\nfrom .schema import discover_tables, discover_joins, table_context\nfrom .selection import required_tables, parse_selection, plan\n\n\nRESTRICTED_WORDS = {\"email\", \"emails\", \"phone\", \"phones\", \"fax\", \"address\", \"addresses\",\n                    \"postalcode\", \"firstname\", \"lastname\", \"company\", \"companies\",\n                    \"city\", \"state\", \"employee\", \"employees\", \"composer\", \"supportrepid\",\n                    \"billingaddress\", \"billingcity\", \"billingstate\", \"billingpostalcode\"}\nRESTRICTED_PHRASES = (\"first name\", \"last name\", \"customer name\", \"postal code\", \"support rep\")\n",
      "highlight": [
        [
          16,
          20
        ]
      ],
      "goal": "Declare known restricted business-request cues",
      "mentor": [
        "Reject obvious requests for contact fields and disallowed personnel data before assembling a schema context. This lexical check is supplementary; the actual table and column allowlist still enforces access."
      ],
      "check": "Is lexical detection a complete privacy classifier?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:57"
    },
    {
      "id": 58,
      "title": "Detect known restricted words and whole phrases",
      "phase": "Assemble context and CLI",
      "path": "src/schema_link/context.py",
      "snapshot": "import json\nfrom contextlib import closing\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom business_glossary.catalog import load_catalog, tokens\nfrom business_glossary.lookup import lookup\nfrom chinook_gold.database import latest_date\nfrom store_sql.database import open_readonly\n\nfrom .policy import MAX_QUESTION_BYTES, MAX_CONTEXT_BYTES\nfrom .schema import discover_tables, discover_joins, table_context\nfrom .selection import required_tables, parse_selection, plan\n\n\nRESTRICTED_WORDS = {\"email\", \"emails\", \"phone\", \"phones\", \"fax\", \"address\", \"addresses\",\n                    \"postalcode\", \"firstname\", \"lastname\", \"company\", \"companies\",\n                    \"city\", \"state\", \"employee\", \"employees\", \"composer\", \"supportrepid\",\n                    \"billingaddress\", \"billingcity\", \"billingstate\", \"billingpostalcode\"}\nRESTRICTED_PHRASES = (\"first name\", \"last name\", \"customer name\", \"postal code\", \"support rep\")\n\n\ndef asks_restricted(question: str) -> bool:\n    words = tokens(question)\n    text = \" \" + \" \".join(words) + \" \"\n    return bool(set(words) & RESTRICTED_WORDS or any(f\" {phrase} \" in text for phrase in RESTRICTED_PHRASES))\n",
      "highlight": [
        [
          23,
          26
        ]
      ],
      "goal": "Detect known restricted words and whole phrases",
      "mentor": [
        "Normalize the incoming question exactly as the earlier glossary does. Check fixed restricted words and complete phrase boundaries without passing arbitrary question text into SQLite metadata queries."
      ],
      "check": "What controls actual access if a restricted request uses unfamiliar wording?",
      "links": [
        57
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:58"
    },
    {
      "id": 59,
      "title": "Enforce a serialized response size ceiling",
      "phase": "Assemble context and CLI",
      "path": "src/schema_link/context.py",
      "snapshot": "import json\nfrom contextlib import closing\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom business_glossary.catalog import load_catalog, tokens\nfrom business_glossary.lookup import lookup\nfrom chinook_gold.database import latest_date\nfrom store_sql.database import open_readonly\n\nfrom .policy import MAX_QUESTION_BYTES, MAX_CONTEXT_BYTES\nfrom .schema import discover_tables, discover_joins, table_context\nfrom .selection import required_tables, parse_selection, plan\n\n\nRESTRICTED_WORDS = {\"email\", \"emails\", \"phone\", \"phones\", \"fax\", \"address\", \"addresses\",\n                    \"postalcode\", \"firstname\", \"lastname\", \"company\", \"companies\",\n                    \"city\", \"state\", \"employee\", \"employees\", \"composer\", \"supportrepid\",\n                    \"billingaddress\", \"billingcity\", \"billingstate\", \"billingpostalcode\"}\nRESTRICTED_PHRASES = (\"first name\", \"last name\", \"customer name\", \"postal code\", \"support rep\")\n\n\ndef asks_restricted(question: str) -> bool:\n    words = tokens(question)\n    text = \" \" + \" \".join(words) + \" \"\n    return bool(set(words) & RESTRICTED_WORDS or any(f\" {phrase} \" in text for phrase in RESTRICTED_PHRASES))\n\n\ndef bounded(payload: dict) -> dict:\n    if len(json.dumps(payload, ensure_ascii=True).encode(\"utf-8\")) > MAX_CONTEXT_BYTES:\n        raise ValueError(\"Schema context exceeds its byte limit.\")\n    return payload\n",
      "highlight": [
        [
          29,
          32
        ]
      ],
      "goal": "Enforce a serialized response size ceiling",
      "mentor": [
        "Even a bounded set of table names and sample rows can produce too much context. Measure the actual JSON serialization before returning it to the caller or later model."
      ],
      "check": "What happens if the serialized response exceeds sixteen thousand bytes?",
      "links": [
        20
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:59"
    },
    {
      "id": 60,
      "title": "Read authorized names, edges and the real date anchor",
      "phase": "Assemble context and CLI",
      "path": "src/schema_link/context.py",
      "snapshot": "import json\nfrom contextlib import closing\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom business_glossary.catalog import load_catalog, tokens\nfrom business_glossary.lookup import lookup\nfrom chinook_gold.database import latest_date\nfrom store_sql.database import open_readonly\n\nfrom .policy import MAX_QUESTION_BYTES, MAX_CONTEXT_BYTES\nfrom .schema import discover_tables, discover_joins, table_context\nfrom .selection import required_tables, parse_selection, plan\n\n\nRESTRICTED_WORDS = {\"email\", \"emails\", \"phone\", \"phones\", \"fax\", \"address\", \"addresses\",\n                    \"postalcode\", \"firstname\", \"lastname\", \"company\", \"companies\",\n                    \"city\", \"state\", \"employee\", \"employees\", \"composer\", \"supportrepid\",\n                    \"billingaddress\", \"billingcity\", \"billingstate\", \"billingpostalcode\"}\nRESTRICTED_PHRASES = (\"first name\", \"last name\", \"customer name\", \"postal code\", \"support rep\")\n\n\ndef asks_restricted(question: str) -> bool:\n    words = tokens(question)\n    text = \" \" + \" \".join(words) + \" \"\n    return bool(set(words) & RESTRICTED_WORDS or any(f\" {phrase} \" in text for phrase in RESTRICTED_PHRASES))\n\n\ndef bounded(payload: dict) -> dict:\n    if len(json.dumps(payload, ensure_ascii=True).encode(\"utf-8\")) > MAX_CONTEXT_BYTES:\n        raise ValueError(\"Schema context exceeds its byte limit.\")\n    return payload\n\n\ndef discover(conn) -> tuple[list[str], list, str]:\n    available = discover_tables(conn)\n    if \"Invoice\" not in available:\n        raise ValueError(\"Required date-anchor table is missing.\")\n    return available, discover_joins(conn, available), latest_date(conn)\n",
      "highlight": [
        [
          35,
          39
        ]
      ],
      "goal": "Read authorized names, edges and the real date anchor",
      "mentor": [
        "Start with only allowed present table names and allowed foreign-key edges. Before reading the actual latest date, ensure the Invoice table belongs to the discovered authorized view."
      ],
      "check": "Does discovery fetch sample rows for every table?",
      "links": [
        27,
        31
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:60"
    },
    {
      "id": 61,
      "title": "Expose discovery without returning table rows",
      "phase": "Assemble context and CLI",
      "path": "src/schema_link/context.py",
      "snapshot": "import json\nfrom contextlib import closing\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom business_glossary.catalog import load_catalog, tokens\nfrom business_glossary.lookup import lookup\nfrom chinook_gold.database import latest_date\nfrom store_sql.database import open_readonly\n\nfrom .policy import MAX_QUESTION_BYTES, MAX_CONTEXT_BYTES\nfrom .schema import discover_tables, discover_joins, table_context\nfrom .selection import required_tables, parse_selection, plan\n\n\nRESTRICTED_WORDS = {\"email\", \"emails\", \"phone\", \"phones\", \"fax\", \"address\", \"addresses\",\n                    \"postalcode\", \"firstname\", \"lastname\", \"company\", \"companies\",\n                    \"city\", \"state\", \"employee\", \"employees\", \"composer\", \"supportrepid\",\n                    \"billingaddress\", \"billingcity\", \"billingstate\", \"billingpostalcode\"}\nRESTRICTED_PHRASES = (\"first name\", \"last name\", \"customer name\", \"postal code\", \"support rep\")\n\n\ndef asks_restricted(question: str) -> bool:\n    words = tokens(question)\n    text = \" \" + \" \".join(words) + \" \"\n    return bool(set(words) & RESTRICTED_WORDS or any(f\" {phrase} \" in text for phrase in RESTRICTED_PHRASES))\n\n\ndef bounded(payload: dict) -> dict:\n    if len(json.dumps(payload, ensure_ascii=True).encode(\"utf-8\")) > MAX_CONTEXT_BYTES:\n        raise ValueError(\"Schema context exceeds its byte limit.\")\n    return payload\n\n\ndef discover(conn) -> tuple[list[str], list, str]:\n    available = discover_tables(conn)\n    if \"Invoice\" not in available:\n        raise ValueError(\"Required date-anchor table is missing.\")\n    return available, discover_joins(conn, available), latest_date(conn)\n\n\ndef discover_database(path: Path) -> dict:\n    with closing(open_readonly(path)) as conn:\n        conn.execute(\"BEGIN\")\n        available, joins, anchor = discover(conn)\n        return bounded({\"available_tables\": available, \"latest_date\": anchor,\n                        \"joins\": [asdict(join) for join in joins]})\n",
      "highlight": [
        [
          42,
          47
        ]
      ],
      "goal": "Expose discovery without returning table rows",
      "mentor": [
        "Use one read only connection and a read transaction for the metadata snapshot. The discovery command returns the narrow authorized table view and verified edges but no sample content."
      ],
      "check": "What is returned by the initial discover command?",
      "links": [
        60
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:61"
    },
    {
      "id": 62,
      "title": "Represent blocked or unresolved requests without schema samples",
      "phase": "Assemble context and CLI",
      "path": "src/schema_link/context.py",
      "snapshot": "import json\nfrom contextlib import closing\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom business_glossary.catalog import load_catalog, tokens\nfrom business_glossary.lookup import lookup\nfrom chinook_gold.database import latest_date\nfrom store_sql.database import open_readonly\n\nfrom .policy import MAX_QUESTION_BYTES, MAX_CONTEXT_BYTES\nfrom .schema import discover_tables, discover_joins, table_context\nfrom .selection import required_tables, parse_selection, plan\n\n\nRESTRICTED_WORDS = {\"email\", \"emails\", \"phone\", \"phones\", \"fax\", \"address\", \"addresses\",\n                    \"postalcode\", \"firstname\", \"lastname\", \"company\", \"companies\",\n                    \"city\", \"state\", \"employee\", \"employees\", \"composer\", \"supportrepid\",\n                    \"billingaddress\", \"billingcity\", \"billingstate\", \"billingpostalcode\"}\nRESTRICTED_PHRASES = (\"first name\", \"last name\", \"customer name\", \"postal code\", \"support rep\")\n\n\ndef asks_restricted(question: str) -> bool:\n    words = tokens(question)\n    text = \" \" + \" \".join(words) + \" \"\n    return bool(set(words) & RESTRICTED_WORDS or any(f\" {phrase} \" in text for phrase in RESTRICTED_PHRASES))\n\n\ndef bounded(payload: dict) -> dict:\n    if len(json.dumps(payload, ensure_ascii=True).encode(\"utf-8\")) > MAX_CONTEXT_BYTES:\n        raise ValueError(\"Schema context exceeds its byte limit.\")\n    return payload\n\n\ndef discover(conn) -> tuple[list[str], list, str]:\n    available = discover_tables(conn)\n    if \"Invoice\" not in available:\n        raise ValueError(\"Required date-anchor table is missing.\")\n    return available, discover_joins(conn, available), latest_date(conn)\n\n\ndef discover_database(path: Path) -> dict:\n    with closing(open_readonly(path)) as conn:\n        conn.execute(\"BEGIN\")\n        available, joins, anchor = discover(conn)\n        return bounded({\"available_tables\": available, \"latest_date\": anchor,\n                        \"joins\": [asdict(join) for join in joins]})\n\n\ndef empty_context(status: str, message: str, anchor=None, matches=None, clarifications=None) -> dict:\n    return {\"status\": status, \"message\": message, \"latest_date\": anchor, \"selection_mode\": None,\n            \"proposed_tables\": [], \"required_tables\": [], \"selected_tables\": [], \"added_bridges\": [],\n            \"joins\": [], \"tables\": [], \"glossary\": matches or [], \"clarifications\": clarifications or []}\n",
      "highlight": [
        [
          50,
          53
        ]
      ],
      "goal": "Represent blocked or unresolved requests without schema samples",
      "mentor": [
        "A restricted, ambiguous or unsupported question should not produce a table context. Use the same response shape with empty schema and selection fields and preserve only appropriate glossary context."
      ],
      "check": "How many sample rows are returned for an unresolved question?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:62"
    },
    {
      "id": 63,
      "title": "Retain only glossary dependency columns relevant to selected context",
      "phase": "Assemble context and CLI",
      "path": "src/schema_link/context.py",
      "snapshot": "import json\nfrom contextlib import closing\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom business_glossary.catalog import load_catalog, tokens\nfrom business_glossary.lookup import lookup\nfrom chinook_gold.database import latest_date\nfrom store_sql.database import open_readonly\n\nfrom .policy import MAX_QUESTION_BYTES, MAX_CONTEXT_BYTES\nfrom .schema import discover_tables, discover_joins, table_context\nfrom .selection import required_tables, parse_selection, plan\n\n\nRESTRICTED_WORDS = {\"email\", \"emails\", \"phone\", \"phones\", \"fax\", \"address\", \"addresses\",\n                    \"postalcode\", \"firstname\", \"lastname\", \"company\", \"companies\",\n                    \"city\", \"state\", \"employee\", \"employees\", \"composer\", \"supportrepid\",\n                    \"billingaddress\", \"billingcity\", \"billingstate\", \"billingpostalcode\"}\nRESTRICTED_PHRASES = (\"first name\", \"last name\", \"customer name\", \"postal code\", \"support rep\")\n\n\ndef asks_restricted(question: str) -> bool:\n    words = tokens(question)\n    text = \" \" + \" \".join(words) + \" \"\n    return bool(set(words) & RESTRICTED_WORDS or any(f\" {phrase} \" in text for phrase in RESTRICTED_PHRASES))\n\n\ndef bounded(payload: dict) -> dict:\n    if len(json.dumps(payload, ensure_ascii=True).encode(\"utf-8\")) > MAX_CONTEXT_BYTES:\n        raise ValueError(\"Schema context exceeds its byte limit.\")\n    return payload\n\n\ndef discover(conn) -> tuple[list[str], list, str]:\n    available = discover_tables(conn)\n    if \"Invoice\" not in available:\n        raise ValueError(\"Required date-anchor table is missing.\")\n    return available, discover_joins(conn, available), latest_date(conn)\n\n\ndef discover_database(path: Path) -> dict:\n    with closing(open_readonly(path)) as conn:\n        conn.execute(\"BEGIN\")\n        available, joins, anchor = discover(conn)\n        return bounded({\"available_tables\": available, \"latest_date\": anchor,\n                        \"joins\": [asdict(join) for join in joins]})\n\n\ndef empty_context(status: str, message: str, anchor=None, matches=None, clarifications=None) -> dict:\n    return {\"status\": status, \"message\": message, \"latest_date\": anchor, \"selection_mode\": None,\n            \"proposed_tables\": [], \"required_tables\": [], \"selected_tables\": [], \"added_bridges\": [],\n            \"joins\": [], \"tables\": [], \"glossary\": matches or [], \"clarifications\": clarifications or []}\n\n\ndef project_definitions(matches: list[dict], selected: set[str]) -> list[dict]:\n    return [{**item, \"dependencies\": [name for name in item[\"dependencies\"]\n                                      if name.split(\".\", 1)[0] in selected]}\n            for item in matches]\n",
      "highlight": [
        [
          56,
          59
        ]
      ],
      "goal": "Retain only glossary dependency columns relevant to selected context",
      "mentor": [
        "A definition can include optional join dependency hints for other metric combinations. Preserve its canonical formula and meaning while restricting returned dependency hints to selected tables."
      ],
      "check": "Does filtering dependency hints rewrite the canonical revenue formula?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:63"
    },
    {
      "id": 64,
      "title": "Bound the question and block recognized restricted requests",
      "phase": "Assemble context and CLI",
      "path": "src/schema_link/context.py",
      "snapshot": "import json\nfrom contextlib import closing\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom business_glossary.catalog import load_catalog, tokens\nfrom business_glossary.lookup import lookup\nfrom chinook_gold.database import latest_date\nfrom store_sql.database import open_readonly\n\nfrom .policy import MAX_QUESTION_BYTES, MAX_CONTEXT_BYTES\nfrom .schema import discover_tables, discover_joins, table_context\nfrom .selection import required_tables, parse_selection, plan\n\n\nRESTRICTED_WORDS = {\"email\", \"emails\", \"phone\", \"phones\", \"fax\", \"address\", \"addresses\",\n                    \"postalcode\", \"firstname\", \"lastname\", \"company\", \"companies\",\n                    \"city\", \"state\", \"employee\", \"employees\", \"composer\", \"supportrepid\",\n                    \"billingaddress\", \"billingcity\", \"billingstate\", \"billingpostalcode\"}\nRESTRICTED_PHRASES = (\"first name\", \"last name\", \"customer name\", \"postal code\", \"support rep\")\n\n\ndef asks_restricted(question: str) -> bool:\n    words = tokens(question)\n    text = \" \" + \" \".join(words) + \" \"\n    return bool(set(words) & RESTRICTED_WORDS or any(f\" {phrase} \" in text for phrase in RESTRICTED_PHRASES))\n\n\ndef bounded(payload: dict) -> dict:\n    if len(json.dumps(payload, ensure_ascii=True).encode(\"utf-8\")) > MAX_CONTEXT_BYTES:\n        raise ValueError(\"Schema context exceeds its byte limit.\")\n    return payload\n\n\ndef discover(conn) -> tuple[list[str], list, str]:\n    available = discover_tables(conn)\n    if \"Invoice\" not in available:\n        raise ValueError(\"Required date-anchor table is missing.\")\n    return available, discover_joins(conn, available), latest_date(conn)\n\n\ndef discover_database(path: Path) -> dict:\n    with closing(open_readonly(path)) as conn:\n        conn.execute(\"BEGIN\")\n        available, joins, anchor = discover(conn)\n        return bounded({\"available_tables\": available, \"latest_date\": anchor,\n                        \"joins\": [asdict(join) for join in joins]})\n\n\ndef empty_context(status: str, message: str, anchor=None, matches=None, clarifications=None) -> dict:\n    return {\"status\": status, \"message\": message, \"latest_date\": anchor, \"selection_mode\": None,\n            \"proposed_tables\": [], \"required_tables\": [], \"selected_tables\": [], \"added_bridges\": [],\n            \"joins\": [], \"tables\": [], \"glossary\": matches or [], \"clarifications\": clarifications or []}\n\n\ndef project_definitions(matches: list[dict], selected: set[str]) -> list[dict]:\n    return [{**item, \"dependencies\": [name for name in item[\"dependencies\"]\n                                      if name.split(\".\", 1)[0] in selected]}\n            for item in matches]\n\n\ndef build_context(path: Path, question: str, selection_json: str | None = None) -> dict:\n    if not isinstance(question, str) or not question.strip() or len(question.encode(\"utf-8\")) > MAX_QUESTION_BYTES:\n        raise ValueError(\"Question must be nonempty and within the byte limit.\")\n    if asks_restricted(question):\n        return bounded(empty_context(\"restricted\", \"Requested context is not authorized.\"))\n",
      "highlight": [
        [
          62,
          66
        ]
      ],
      "goal": "Bound the question and block recognized restricted requests",
      "mentor": [
        "Accept a nonempty question of bounded byte length and reject obvious restricted field requests before opening the database. This means denied questions cannot trigger sample retrieval or metadata disclosure."
      ],
      "check": "Does a restricted request open a database connection?",
      "links": [
        58
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:64"
    },
    {
      "id": 65,
      "title": "Discover the authorized snapshot and retrieve glossary meaning",
      "phase": "Assemble context and CLI",
      "path": "src/schema_link/context.py",
      "snapshot": "import json\nfrom contextlib import closing\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom business_glossary.catalog import load_catalog, tokens\nfrom business_glossary.lookup import lookup\nfrom chinook_gold.database import latest_date\nfrom store_sql.database import open_readonly\n\nfrom .policy import MAX_QUESTION_BYTES, MAX_CONTEXT_BYTES\nfrom .schema import discover_tables, discover_joins, table_context\nfrom .selection import required_tables, parse_selection, plan\n\n\nRESTRICTED_WORDS = {\"email\", \"emails\", \"phone\", \"phones\", \"fax\", \"address\", \"addresses\",\n                    \"postalcode\", \"firstname\", \"lastname\", \"company\", \"companies\",\n                    \"city\", \"state\", \"employee\", \"employees\", \"composer\", \"supportrepid\",\n                    \"billingaddress\", \"billingcity\", \"billingstate\", \"billingpostalcode\"}\nRESTRICTED_PHRASES = (\"first name\", \"last name\", \"customer name\", \"postal code\", \"support rep\")\n\n\ndef asks_restricted(question: str) -> bool:\n    words = tokens(question)\n    text = \" \" + \" \".join(words) + \" \"\n    return bool(set(words) & RESTRICTED_WORDS or any(f\" {phrase} \" in text for phrase in RESTRICTED_PHRASES))\n\n\ndef bounded(payload: dict) -> dict:\n    if len(json.dumps(payload, ensure_ascii=True).encode(\"utf-8\")) > MAX_CONTEXT_BYTES:\n        raise ValueError(\"Schema context exceeds its byte limit.\")\n    return payload\n\n\ndef discover(conn) -> tuple[list[str], list, str]:\n    available = discover_tables(conn)\n    if \"Invoice\" not in available:\n        raise ValueError(\"Required date-anchor table is missing.\")\n    return available, discover_joins(conn, available), latest_date(conn)\n\n\ndef discover_database(path: Path) -> dict:\n    with closing(open_readonly(path)) as conn:\n        conn.execute(\"BEGIN\")\n        available, joins, anchor = discover(conn)\n        return bounded({\"available_tables\": available, \"latest_date\": anchor,\n                        \"joins\": [asdict(join) for join in joins]})\n\n\ndef empty_context(status: str, message: str, anchor=None, matches=None, clarifications=None) -> dict:\n    return {\"status\": status, \"message\": message, \"latest_date\": anchor, \"selection_mode\": None,\n            \"proposed_tables\": [], \"required_tables\": [], \"selected_tables\": [], \"added_bridges\": [],\n            \"joins\": [], \"tables\": [], \"glossary\": matches or [], \"clarifications\": clarifications or []}\n\n\ndef project_definitions(matches: list[dict], selected: set[str]) -> list[dict]:\n    return [{**item, \"dependencies\": [name for name in item[\"dependencies\"]\n                                      if name.split(\".\", 1)[0] in selected]}\n            for item in matches]\n\n\ndef build_context(path: Path, question: str, selection_json: str | None = None) -> dict:\n    if not isinstance(question, str) or not question.strip() or len(question.encode(\"utf-8\")) > MAX_QUESTION_BYTES:\n        raise ValueError(\"Question must be nonempty and within the byte limit.\")\n    if asks_restricted(question):\n        return bounded(empty_context(\"restricted\", \"Requested context is not authorized.\"))\n    with closing(open_readonly(path)) as conn:\n        conn.execute(\"BEGIN\")\n        available, joins, anchor = discover(conn)\n        glossary = lookup(load_catalog(), question, anchor)\n        if glossary[\"status\"] != \"matched\":\n            if selection_json is not None:\n                raise ValueError(\"Cannot select tables until a metric is matched.\")\n",
      "highlight": [
        [
          67,
          73
        ]
      ],
      "goal": "Discover the authorized snapshot and retrieve glossary meaning",
      "mentor": [
        "Open the actual database in read only mode and begin a transaction. Obtain the narrow discovery metadata, then reuse the previous pure glossary matcher with the real date."
      ],
      "check": "Why use the pure glossary lookup rather than scanning the full schema?",
      "links": [
        60,
        55
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:65"
    },
    {
      "id": 66,
      "title": "Pause unresolved questions before schema retrieval",
      "phase": "Assemble context and CLI",
      "path": "src/schema_link/context.py",
      "snapshot": "import json\nfrom contextlib import closing\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom business_glossary.catalog import load_catalog, tokens\nfrom business_glossary.lookup import lookup\nfrom chinook_gold.database import latest_date\nfrom store_sql.database import open_readonly\n\nfrom .policy import MAX_QUESTION_BYTES, MAX_CONTEXT_BYTES\nfrom .schema import discover_tables, discover_joins, table_context\nfrom .selection import required_tables, parse_selection, plan\n\n\nRESTRICTED_WORDS = {\"email\", \"emails\", \"phone\", \"phones\", \"fax\", \"address\", \"addresses\",\n                    \"postalcode\", \"firstname\", \"lastname\", \"company\", \"companies\",\n                    \"city\", \"state\", \"employee\", \"employees\", \"composer\", \"supportrepid\",\n                    \"billingaddress\", \"billingcity\", \"billingstate\", \"billingpostalcode\"}\nRESTRICTED_PHRASES = (\"first name\", \"last name\", \"customer name\", \"postal code\", \"support rep\")\n\n\ndef asks_restricted(question: str) -> bool:\n    words = tokens(question)\n    text = \" \" + \" \".join(words) + \" \"\n    return bool(set(words) & RESTRICTED_WORDS or any(f\" {phrase} \" in text for phrase in RESTRICTED_PHRASES))\n\n\ndef bounded(payload: dict) -> dict:\n    if len(json.dumps(payload, ensure_ascii=True).encode(\"utf-8\")) > MAX_CONTEXT_BYTES:\n        raise ValueError(\"Schema context exceeds its byte limit.\")\n    return payload\n\n\ndef discover(conn) -> tuple[list[str], list, str]:\n    available = discover_tables(conn)\n    if \"Invoice\" not in available:\n        raise ValueError(\"Required date-anchor table is missing.\")\n    return available, discover_joins(conn, available), latest_date(conn)\n\n\ndef discover_database(path: Path) -> dict:\n    with closing(open_readonly(path)) as conn:\n        conn.execute(\"BEGIN\")\n        available, joins, anchor = discover(conn)\n        return bounded({\"available_tables\": available, \"latest_date\": anchor,\n                        \"joins\": [asdict(join) for join in joins]})\n\n\ndef empty_context(status: str, message: str, anchor=None, matches=None, clarifications=None) -> dict:\n    return {\"status\": status, \"message\": message, \"latest_date\": anchor, \"selection_mode\": None,\n            \"proposed_tables\": [], \"required_tables\": [], \"selected_tables\": [], \"added_bridges\": [],\n            \"joins\": [], \"tables\": [], \"glossary\": matches or [], \"clarifications\": clarifications or []}\n\n\ndef project_definitions(matches: list[dict], selected: set[str]) -> list[dict]:\n    return [{**item, \"dependencies\": [name for name in item[\"dependencies\"]\n                                      if name.split(\".\", 1)[0] in selected]}\n            for item in matches]\n\n\ndef build_context(path: Path, question: str, selection_json: str | None = None) -> dict:\n    if not isinstance(question, str) or not question.strip() or len(question.encode(\"utf-8\")) > MAX_QUESTION_BYTES:\n        raise ValueError(\"Question must be nonempty and within the byte limit.\")\n    if asks_restricted(question):\n        return bounded(empty_context(\"restricted\", \"Requested context is not authorized.\"))\n    with closing(open_readonly(path)) as conn:\n        conn.execute(\"BEGIN\")\n        available, joins, anchor = discover(conn)\n        glossary = lookup(load_catalog(), question, anchor)\n        if glossary[\"status\"] != \"matched\":\n            if selection_json is not None:\n                raise ValueError(\"Cannot select tables until a metric is matched.\")\n            return bounded(empty_context(glossary[\"status\"], glossary[\"message\"], anchor,\n                                         [], glossary[\"clarifications\"]))\n        matches = glossary[\"matches\"]\n        required = required_tables(matches, question)\n",
      "highlight": [
        [
          74,
          77
        ]
      ],
      "goal": "Pause unresolved questions before schema retrieval",
      "mentor": [
        "When a metric is missing or ambiguous, return the existing glossary status and clarification options. Leave selected schemas and rows empty so the next stage cannot guess a definition."
      ],
      "check": "What happens to a question containing sales without a metric definition?",
      "links": [
        62,
        46
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:66"
    },
    {
      "id": 67,
      "title": "Validate either a deterministic or externally supplied JSON proposal",
      "phase": "Assemble context and CLI",
      "path": "src/schema_link/context.py",
      "snapshot": "import json\nfrom contextlib import closing\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom business_glossary.catalog import load_catalog, tokens\nfrom business_glossary.lookup import lookup\nfrom chinook_gold.database import latest_date\nfrom store_sql.database import open_readonly\n\nfrom .policy import MAX_QUESTION_BYTES, MAX_CONTEXT_BYTES\nfrom .schema import discover_tables, discover_joins, table_context\nfrom .selection import required_tables, parse_selection, plan\n\n\nRESTRICTED_WORDS = {\"email\", \"emails\", \"phone\", \"phones\", \"fax\", \"address\", \"addresses\",\n                    \"postalcode\", \"firstname\", \"lastname\", \"company\", \"companies\",\n                    \"city\", \"state\", \"employee\", \"employees\", \"composer\", \"supportrepid\",\n                    \"billingaddress\", \"billingcity\", \"billingstate\", \"billingpostalcode\"}\nRESTRICTED_PHRASES = (\"first name\", \"last name\", \"customer name\", \"postal code\", \"support rep\")\n\n\ndef asks_restricted(question: str) -> bool:\n    words = tokens(question)\n    text = \" \" + \" \".join(words) + \" \"\n    return bool(set(words) & RESTRICTED_WORDS or any(f\" {phrase} \" in text for phrase in RESTRICTED_PHRASES))\n\n\ndef bounded(payload: dict) -> dict:\n    if len(json.dumps(payload, ensure_ascii=True).encode(\"utf-8\")) > MAX_CONTEXT_BYTES:\n        raise ValueError(\"Schema context exceeds its byte limit.\")\n    return payload\n\n\ndef discover(conn) -> tuple[list[str], list, str]:\n    available = discover_tables(conn)\n    if \"Invoice\" not in available:\n        raise ValueError(\"Required date-anchor table is missing.\")\n    return available, discover_joins(conn, available), latest_date(conn)\n\n\ndef discover_database(path: Path) -> dict:\n    with closing(open_readonly(path)) as conn:\n        conn.execute(\"BEGIN\")\n        available, joins, anchor = discover(conn)\n        return bounded({\"available_tables\": available, \"latest_date\": anchor,\n                        \"joins\": [asdict(join) for join in joins]})\n\n\ndef empty_context(status: str, message: str, anchor=None, matches=None, clarifications=None) -> dict:\n    return {\"status\": status, \"message\": message, \"latest_date\": anchor, \"selection_mode\": None,\n            \"proposed_tables\": [], \"required_tables\": [], \"selected_tables\": [], \"added_bridges\": [],\n            \"joins\": [], \"tables\": [], \"glossary\": matches or [], \"clarifications\": clarifications or []}\n\n\ndef project_definitions(matches: list[dict], selected: set[str]) -> list[dict]:\n    return [{**item, \"dependencies\": [name for name in item[\"dependencies\"]\n                                      if name.split(\".\", 1)[0] in selected]}\n            for item in matches]\n\n\ndef build_context(path: Path, question: str, selection_json: str | None = None) -> dict:\n    if not isinstance(question, str) or not question.strip() or len(question.encode(\"utf-8\")) > MAX_QUESTION_BYTES:\n        raise ValueError(\"Question must be nonempty and within the byte limit.\")\n    if asks_restricted(question):\n        return bounded(empty_context(\"restricted\", \"Requested context is not authorized.\"))\n    with closing(open_readonly(path)) as conn:\n        conn.execute(\"BEGIN\")\n        available, joins, anchor = discover(conn)\n        glossary = lookup(load_catalog(), question, anchor)\n        if glossary[\"status\"] != \"matched\":\n            if selection_json is not None:\n                raise ValueError(\"Cannot select tables until a metric is matched.\")\n            return bounded(empty_context(glossary[\"status\"], glossary[\"message\"], anchor,\n                                         [], glossary[\"clarifications\"]))\n        matches = glossary[\"matches\"]\n        required = required_tables(matches, question)\n        mode = \"provided_json\" if selection_json is not None else \"deterministic\"\n        raw = selection_json if selection_json is not None else json.dumps({\"tables\": sorted(required)})\n        selection = parse_selection(raw)\n        chosen = plan(selection, required, available, joins)\n        selected = set(chosen[\"selected_tables\"])\n",
      "highlight": [
        [
          78,
          82
        ]
      ],
      "goal": "Validate either a deterministic or externally supplied JSON proposal",
      "mentor": [
        "The lesson uses a deterministic root-table candidate by default, not a live model. External candidate JSON can exercise the same strict boundary before semantic authorization and bridge checks."
      ],
      "check": "Is the default selector an actual LLM response?",
      "links": [
        42,
        53
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:67"
    },
    {
      "id": 68,
      "title": "Fetch only the selected authorized table contexts",
      "phase": "Assemble context and CLI",
      "path": "src/schema_link/context.py",
      "snapshot": "import json\nfrom contextlib import closing\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom business_glossary.catalog import load_catalog, tokens\nfrom business_glossary.lookup import lookup\nfrom chinook_gold.database import latest_date\nfrom store_sql.database import open_readonly\n\nfrom .policy import MAX_QUESTION_BYTES, MAX_CONTEXT_BYTES\nfrom .schema import discover_tables, discover_joins, table_context\nfrom .selection import required_tables, parse_selection, plan\n\n\nRESTRICTED_WORDS = {\"email\", \"emails\", \"phone\", \"phones\", \"fax\", \"address\", \"addresses\",\n                    \"postalcode\", \"firstname\", \"lastname\", \"company\", \"companies\",\n                    \"city\", \"state\", \"employee\", \"employees\", \"composer\", \"supportrepid\",\n                    \"billingaddress\", \"billingcity\", \"billingstate\", \"billingpostalcode\"}\nRESTRICTED_PHRASES = (\"first name\", \"last name\", \"customer name\", \"postal code\", \"support rep\")\n\n\ndef asks_restricted(question: str) -> bool:\n    words = tokens(question)\n    text = \" \" + \" \".join(words) + \" \"\n    return bool(set(words) & RESTRICTED_WORDS or any(f\" {phrase} \" in text for phrase in RESTRICTED_PHRASES))\n\n\ndef bounded(payload: dict) -> dict:\n    if len(json.dumps(payload, ensure_ascii=True).encode(\"utf-8\")) > MAX_CONTEXT_BYTES:\n        raise ValueError(\"Schema context exceeds its byte limit.\")\n    return payload\n\n\ndef discover(conn) -> tuple[list[str], list, str]:\n    available = discover_tables(conn)\n    if \"Invoice\" not in available:\n        raise ValueError(\"Required date-anchor table is missing.\")\n    return available, discover_joins(conn, available), latest_date(conn)\n\n\ndef discover_database(path: Path) -> dict:\n    with closing(open_readonly(path)) as conn:\n        conn.execute(\"BEGIN\")\n        available, joins, anchor = discover(conn)\n        return bounded({\"available_tables\": available, \"latest_date\": anchor,\n                        \"joins\": [asdict(join) for join in joins]})\n\n\ndef empty_context(status: str, message: str, anchor=None, matches=None, clarifications=None) -> dict:\n    return {\"status\": status, \"message\": message, \"latest_date\": anchor, \"selection_mode\": None,\n            \"proposed_tables\": [], \"required_tables\": [], \"selected_tables\": [], \"added_bridges\": [],\n            \"joins\": [], \"tables\": [], \"glossary\": matches or [], \"clarifications\": clarifications or []}\n\n\ndef project_definitions(matches: list[dict], selected: set[str]) -> list[dict]:\n    return [{**item, \"dependencies\": [name for name in item[\"dependencies\"]\n                                      if name.split(\".\", 1)[0] in selected]}\n            for item in matches]\n\n\ndef build_context(path: Path, question: str, selection_json: str | None = None) -> dict:\n    if not isinstance(question, str) or not question.strip() or len(question.encode(\"utf-8\")) > MAX_QUESTION_BYTES:\n        raise ValueError(\"Question must be nonempty and within the byte limit.\")\n    if asks_restricted(question):\n        return bounded(empty_context(\"restricted\", \"Requested context is not authorized.\"))\n    with closing(open_readonly(path)) as conn:\n        conn.execute(\"BEGIN\")\n        available, joins, anchor = discover(conn)\n        glossary = lookup(load_catalog(), question, anchor)\n        if glossary[\"status\"] != \"matched\":\n            if selection_json is not None:\n                raise ValueError(\"Cannot select tables until a metric is matched.\")\n            return bounded(empty_context(glossary[\"status\"], glossary[\"message\"], anchor,\n                                         [], glossary[\"clarifications\"]))\n        matches = glossary[\"matches\"]\n        required = required_tables(matches, question)\n        mode = \"provided_json\" if selection_json is not None else \"deterministic\"\n        raw = selection_json if selection_json is not None else json.dumps({\"tables\": sorted(required)})\n        selection = parse_selection(raw)\n        chosen = plan(selection, required, available, joins)\n        selected = set(chosen[\"selected_tables\"])\n        selected_joins = [join for join in joins if join.table in selected and join.target in selected]\n        tables = [table_context(conn, table, available, selected_joins) for table in sorted(selected)]\n        return bounded({\"status\": \"linked\", \"message\": \"Authorized context only; SQL not generated.\",\n                        \"latest_date\": anchor, \"selection_mode\": mode, **chosen,\n                        \"joins\": [asdict(join) for join in selected_joins], \"tables\": tables,\n                        \"glossary\": project_definitions(matches, selected), \"clarifications\": []})\n",
      "highlight": [
        [
          83,
          88
        ]
      ],
      "goal": "Fetch only the selected authorized table contexts",
      "mentor": [
        "Filter the discovered foreign-key graph to edges connecting the selected tables. Then retrieve projected schema and at most three sanitized samples for exactly those tables, not every discovered table."
      ],
      "check": "Which tables are sampled for revenue by genre?",
      "links": [
        38,
        63,
        59
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:68"
    },
    {
      "id": 69,
      "title": "Create the installed command interface",
      "phase": "Assemble context and CLI",
      "path": "src/schema_link/cli.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the installed command interface",
      "mentor": [
        "The public discovery and linking functions are now complete. Expose both operations as a small command line interface that returns structured JSON for future model integration."
      ],
      "check": "What commands should the learner use?",
      "links": [],
      "command": "touch src/schema_link/cli.py",
      "output": "Expected: empty src/schema_link/cli.py created.",
      "focus": null,
      "eventId": "file:src/schema_link/cli.py"
    },
    {
      "id": 70,
      "title": "Import command parsing, serialization and the public linker",
      "phase": "Assemble context and CLI",
      "path": "src/schema_link/cli.py",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nimport yaml\nfrom .context import discover_database, build_context\n",
      "highlight": [
        [
          1,
          8
        ]
      ],
      "goal": "Import command parsing, serialization and the public linker",
      "mentor": [
        "Use standard command line and JSON utilities to provide a runnable interface. Map expected database and validation failures to controlled errors without echoing raw unsafe metadata."
      ],
      "check": "Why avoid showing raw SQLite error text in the CLI?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:70"
    },
    {
      "id": 71,
      "title": "Define distinct discovery and linking commands",
      "phase": "Assemble context and CLI",
      "path": "src/schema_link/cli.py",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nimport yaml\nfrom .context import discover_database, build_context\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Discover and link authorized Chinook schema context.\")\n    actions = parser.add_subparsers(dest=\"action\", required=True)\n    discover = actions.add_parser(\"discover\")\n    discover.add_argument(\"db\", type=Path)\n    link = actions.add_parser(\"link\")\n    link.add_argument(\"db\", type=Path)\n    link.add_argument(\"question\")\n",
      "highlight": [
        [
          11,
          18
        ]
      ],
      "goal": "Define distinct discovery and linking commands",
      "mentor": [
        "Separate initial authorized table discovery from question-specific linking. Provide a database path for both operations, and accept an entire quoted question only for the link command."
      ],
      "check": "Why provide a separate discover command?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:71"
    },
    {
      "id": 72,
      "title": "Allow a bounded external candidate and dispatch to the public API",
      "phase": "Assemble context and CLI",
      "path": "src/schema_link/cli.py",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nimport yaml\nfrom .context import discover_database, build_context\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Discover and link authorized Chinook schema context.\")\n    actions = parser.add_subparsers(dest=\"action\", required=True)\n    discover = actions.add_parser(\"discover\")\n    discover.add_argument(\"db\", type=Path)\n    link = actions.add_parser(\"link\")\n    link.add_argument(\"db\", type=Path)\n    link.add_argument(\"question\")\n    link.add_argument(\"--selection\", help=\"Optional strict JSON table selection.\")\n    args = parser.parse_args()\n    try:\n        if args.action == \"discover\":\n            result = discover_database(args.db)\n        else:\n            result = build_context(args.db, args.question, args.selection)\n        print(json.dumps(result, ensure_ascii=True))\n",
      "highlight": [
        [
          19,
          26
        ]
      ],
      "goal": "Allow a bounded external candidate and dispatch to the public API",
      "mentor": [
        "An optional candidate JSON value demonstrates the structured-output boundary with invented or malformed responses. The default remains deterministic, and all candidate values pass through validation."
      ],
      "check": "Can a candidate JSON field provide executable SQL?",
      "links": [
        61,
        64
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:72"
    },
    {
      "id": 73,
      "title": "Return controlled policy and database errors",
      "phase": "Assemble context and CLI",
      "path": "src/schema_link/cli.py",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nimport yaml\nfrom .context import discover_database, build_context\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Discover and link authorized Chinook schema context.\")\n    actions = parser.add_subparsers(dest=\"action\", required=True)\n    discover = actions.add_parser(\"discover\")\n    discover.add_argument(\"db\", type=Path)\n    link = actions.add_parser(\"link\")\n    link.add_argument(\"db\", type=Path)\n    link.add_argument(\"question\")\n    link.add_argument(\"--selection\", help=\"Optional strict JSON table selection.\")\n    args = parser.parse_args()\n    try:\n        if args.action == \"discover\":\n            result = discover_database(args.db)\n        else:\n            result = build_context(args.db, args.question, args.selection)\n        print(json.dumps(result, ensure_ascii=True))\n    except ValueError as error:\n        print(f\"Error: {error}\", file=sys.stderr)\n        return 1\n    except (OSError, sqlite3.Error, yaml.YAMLError):\n        print(\"Error: Schema context unavailable.\", file=sys.stderr)\n        return 1\n    return 0\n",
      "highlight": [
        [
          27,
          33
        ]
      ],
      "goal": "Return controlled policy and database errors",
      "mentor": [
        "A rejected selection is a normal validation error, while invalid database metadata is a separate unavailable context error. Avoid raw database exception text and return a nonzero exit status."
      ],
      "check": "What happens when a candidate names Employee?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:73"
    },
    {
      "id": 74,
      "title": "Create the real database access tests",
      "phase": "Verify the access boundary",
      "path": "tests/test_context.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the real database access tests",
      "mentor": [
        "The installed interface is complete, but the security boundary needs independent tests against real data. Verify actual selected columns, relationship paths, bounded samples and invalid proposals."
      ],
      "check": "What makes these tests real rather than illustrative?",
      "links": [],
      "command": "touch tests/test_context.py",
      "output": "Expected: empty tests/test_context.py created.",
      "focus": null,
      "eventId": "file:tests/test_context.py"
    },
    {
      "id": 75,
      "title": "Import the actual fixture and typed selection interfaces",
      "phase": "Verify the access boundary",
      "path": "tests/test_context.py",
      "snapshot": "import json\nimport sqlite3\nfrom contextlib import closing\n\nimport pytest\nfrom chinook_gold.database import initialize\nfrom store_sql.database import open_readonly\nfrom schema_link.context import build_context, discover_database, bounded\n",
      "highlight": [
        [
          1,
          8
        ]
      ],
      "goal": "Import the actual fixture and typed selection interfaces",
      "mentor": [
        "Use the previous fixture initializer and verified connection rather than creating a simplified stand-in. Import the real public linker and selection parser to exercise their contracts."
      ],
      "check": "What database resource supplies the regression fixture?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:75"
    },
    {
      "id": 76,
      "title": "Import policy limits and graph helpers",
      "phase": "Verify the access boundary",
      "path": "tests/test_context.py",
      "snapshot": "import json\nimport sqlite3\nfrom contextlib import closing\n\nimport pytest\nfrom chinook_gold.database import initialize\nfrom store_sql.database import open_readonly\nfrom schema_link.context import build_context, discover_database, bounded\nfrom schema_link.policy import ALLOWED, MAX_CONTEXT_BYTES\nfrom schema_link.schema import read_columns\nfrom schema_link.selection import connect_roots, parse_selection, TableSelection\n",
      "highlight": [
        [
          9,
          11
        ]
      ],
      "goal": "Import policy limits and graph helpers",
      "mentor": [
        "Inspect the same policy constants and actual validation functions used by the application. This lets tests verify hard size limits and graph failure paths without altering runtime policy."
      ],
      "check": "What is tested directly in addition to the integrated CLI?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:76"
    },
    {
      "id": 77,
      "title": "Initialize an isolated official Chinook database",
      "phase": "Verify the access boundary",
      "path": "tests/test_context.py",
      "snapshot": "import json\nimport sqlite3\nfrom contextlib import closing\n\nimport pytest\nfrom chinook_gold.database import initialize\nfrom store_sql.database import open_readonly\nfrom schema_link.context import build_context, discover_database, bounded\nfrom schema_link.policy import ALLOWED, MAX_CONTEXT_BYTES\nfrom schema_link.schema import read_columns\nfrom schema_link.selection import connect_roots, parse_selection, TableSelection\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n",
      "highlight": [
        [
          14,
          18
        ]
      ],
      "goal": "Initialize an isolated official Chinook database",
      "mentor": [
        "Construct a temporary module-scoped official fixture by invoking the existing initializer. Tests that only read metadata or samples can safely share it while mutation tests use separate files."
      ],
      "check": "Why use module scope here?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:77"
    },
    {
      "id": 78,
      "title": "Verify the discovery view excludes unauthorized tables",
      "phase": "Verify the access boundary",
      "path": "tests/test_context.py",
      "snapshot": "import json\nimport sqlite3\nfrom contextlib import closing\n\nimport pytest\nfrom chinook_gold.database import initialize\nfrom store_sql.database import open_readonly\nfrom schema_link.context import build_context, discover_database, bounded\nfrom schema_link.policy import ALLOWED, MAX_CONTEXT_BYTES\nfrom schema_link.schema import read_columns\nfrom schema_link.selection import connect_roots, parse_selection, TableSelection\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_discovery(db):\n    result = discover_database(db)\n    assert result[\"available_tables\"] == sorted(ALLOWED)\n    assert len(result[\"joins\"]) == 4\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    assert set(result) == {\"available_tables\", \"joins\", \"latest_date\"}\n",
      "highlight": [
        [
          21,
          26
        ]
      ],
      "goal": "Verify the discovery view excludes unauthorized tables",
      "mentor": [
        "Inspect the discovery response from the actual official database. It must expose the five authorized tables, four allowed foreign-key edges and real latest date without samples."
      ],
      "check": "Which Chinook tables are discovered?",
      "links": [
        61
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:78"
    },
    {
      "id": 79,
      "title": "Verify revenue by genre adds the required Track bridge",
      "phase": "Verify the access boundary",
      "path": "tests/test_context.py",
      "snapshot": "import json\nimport sqlite3\nfrom contextlib import closing\n\nimport pytest\nfrom chinook_gold.database import initialize\nfrom store_sql.database import open_readonly\nfrom schema_link.context import build_context, discover_database, bounded\nfrom schema_link.policy import ALLOWED, MAX_CONTEXT_BYTES\nfrom schema_link.schema import read_columns\nfrom schema_link.selection import connect_roots, parse_selection, TableSelection\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_discovery(db):\n    result = discover_database(db)\n    assert result[\"available_tables\"] == sorted(ALLOWED)\n    assert len(result[\"joins\"]) == 4\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    assert set(result) == {\"available_tables\", \"joins\", \"latest_date\"}\n\n\ndef test_genre_revenue_bridge(db):\n    result = build_context(db, \"Revenue by genres\")\n    assert result[\"status\"] == \"linked\"\n    assert result[\"required_tables\"] == [\"Genre\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert {item[\"id\"] for item in result[\"glossary\"]} == {\"revenue\", \"genre\"}\n",
      "highlight": [
        [
          29,
          35
        ]
      ],
      "goal": "Verify revenue by genre adds the required Track bridge",
      "mentor": [
        "Run the central example and assert its root tables rather than accepting a fixed list without explanation. Check the selected set and bridge match the actual schema."
      ],
      "check": "Which two roots are required for revenue by genre?",
      "links": [
        53
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:79"
    },
    {
      "id": 80,
      "title": "Verify the actual foreign-key join paths",
      "phase": "Verify the access boundary",
      "path": "tests/test_context.py",
      "snapshot": "import json\nimport sqlite3\nfrom contextlib import closing\n\nimport pytest\nfrom chinook_gold.database import initialize\nfrom store_sql.database import open_readonly\nfrom schema_link.context import build_context, discover_database, bounded\nfrom schema_link.policy import ALLOWED, MAX_CONTEXT_BYTES\nfrom schema_link.schema import read_columns\nfrom schema_link.selection import connect_roots, parse_selection, TableSelection\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_discovery(db):\n    result = discover_database(db)\n    assert result[\"available_tables\"] == sorted(ALLOWED)\n    assert len(result[\"joins\"]) == 4\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    assert set(result) == {\"available_tables\", \"joins\", \"latest_date\"}\n\n\ndef test_genre_revenue_bridge(db):\n    result = build_context(db, \"Revenue by genres\")\n    assert result[\"status\"] == \"linked\"\n    assert result[\"required_tables\"] == [\"Genre\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert {item[\"id\"] for item in result[\"glossary\"]} == {\"revenue\", \"genre\"}\n\n\ndef test_genre_join_keys(db):\n    result = build_context(db, \"Revenue by genre\")\n    edges = {(j[\"table\"], j[\"column\"], j[\"target\"], j[\"target_column\"])\n             for j in result[\"joins\"]}\n    assert edges == {(\"InvoiceLine\", \"TrackId\", \"Track\", \"TrackId\"),\n                     (\"Track\", \"GenreId\", \"Genre\", \"GenreId\")}\n",
      "highlight": [
        [
          38,
          43
        ]
      ],
      "goal": "Verify the actual foreign-key join paths",
      "mentor": [
        "Do not assume the bridge alone proves the correct relationship. Check its real source and destination columns in the returned allowed join list for the selected context."
      ],
      "check": "Which foreign keys connect genre to the invoice line?",
      "links": [
        31
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:80"
    },
    {
      "id": 81,
      "title": "Verify a different bridge for registered customer country",
      "phase": "Verify the access boundary",
      "path": "tests/test_context.py",
      "snapshot": "import json\nimport sqlite3\nfrom contextlib import closing\n\nimport pytest\nfrom chinook_gold.database import initialize\nfrom store_sql.database import open_readonly\nfrom schema_link.context import build_context, discover_database, bounded\nfrom schema_link.policy import ALLOWED, MAX_CONTEXT_BYTES\nfrom schema_link.schema import read_columns\nfrom schema_link.selection import connect_roots, parse_selection, TableSelection\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_discovery(db):\n    result = discover_database(db)\n    assert result[\"available_tables\"] == sorted(ALLOWED)\n    assert len(result[\"joins\"]) == 4\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    assert set(result) == {\"available_tables\", \"joins\", \"latest_date\"}\n\n\ndef test_genre_revenue_bridge(db):\n    result = build_context(db, \"Revenue by genres\")\n    assert result[\"status\"] == \"linked\"\n    assert result[\"required_tables\"] == [\"Genre\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert {item[\"id\"] for item in result[\"glossary\"]} == {\"revenue\", \"genre\"}\n\n\ndef test_genre_join_keys(db):\n    result = build_context(db, \"Revenue by genre\")\n    edges = {(j[\"table\"], j[\"column\"], j[\"target\"], j[\"target_column\"])\n             for j in result[\"joins\"]}\n    assert edges == {(\"InvoiceLine\", \"TrackId\", \"Track\", \"TrackId\"),\n                     (\"Track\", \"GenreId\", \"Genre\", \"GenreId\")}\n\n\ndef test_customer_country_bridge(db):\n    result = build_context(db, \"Revenue by country\")\n    assert result[\"required_tables\"] == [\"Customer\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Customer\", \"Invoice\", \"InvoiceLine\"]\n    assert result[\"added_bridges\"] == [\"Invoice\"]\n    assert [t[\"table\"] for t in result[\"tables\"]] == result[\"selected_tables\"]\n",
      "highlight": [
        [
          46,
          51
        ]
      ],
      "goal": "Verify a different bridge for registered customer country",
      "mentor": [
        "Use the prior glossary's country definition to exercise a separate multi-table path. The selected schema must link invoice lines to customers through Invoice and exclude Genre and Track."
      ],
      "check": "Which table bridges revenue to customer country?",
      "links": [
        51
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:81"
    },
    {
      "id": 82,
      "title": "Avoid unrelated tables for a catalog-only metric",
      "phase": "Verify the access boundary",
      "path": "tests/test_context.py",
      "snapshot": "import json\nimport sqlite3\nfrom contextlib import closing\n\nimport pytest\nfrom chinook_gold.database import initialize\nfrom store_sql.database import open_readonly\nfrom schema_link.context import build_context, discover_database, bounded\nfrom schema_link.policy import ALLOWED, MAX_CONTEXT_BYTES\nfrom schema_link.schema import read_columns\nfrom schema_link.selection import connect_roots, parse_selection, TableSelection\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_discovery(db):\n    result = discover_database(db)\n    assert result[\"available_tables\"] == sorted(ALLOWED)\n    assert len(result[\"joins\"]) == 4\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    assert set(result) == {\"available_tables\", \"joins\", \"latest_date\"}\n\n\ndef test_genre_revenue_bridge(db):\n    result = build_context(db, \"Revenue by genres\")\n    assert result[\"status\"] == \"linked\"\n    assert result[\"required_tables\"] == [\"Genre\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert {item[\"id\"] for item in result[\"glossary\"]} == {\"revenue\", \"genre\"}\n\n\ndef test_genre_join_keys(db):\n    result = build_context(db, \"Revenue by genre\")\n    edges = {(j[\"table\"], j[\"column\"], j[\"target\"], j[\"target_column\"])\n             for j in result[\"joins\"]}\n    assert edges == {(\"InvoiceLine\", \"TrackId\", \"Track\", \"TrackId\"),\n                     (\"Track\", \"GenreId\", \"Genre\", \"GenreId\")}\n\n\ndef test_customer_country_bridge(db):\n    result = build_context(db, \"Revenue by country\")\n    assert result[\"required_tables\"] == [\"Customer\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Customer\", \"Invoice\", \"InvoiceLine\"]\n    assert result[\"added_bridges\"] == [\"Invoice\"]\n    assert [t[\"table\"] for t in result[\"tables\"]] == result[\"selected_tables\"]\n\n\ndef test_catalog_tracks_excludes_sales_tables(db):\n    result = build_context(db, \"catalog tracks by genre\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Track\"]\n    assert result[\"added_bridges\"] == []\n    assert all(not name.startswith(\"InvoiceLine.\") for item in result[\"glossary\"]\n               for name in item[\"dependencies\"])\n",
      "highlight": [
        [
          54,
          59
        ]
      ],
      "goal": "Avoid unrelated tables for a catalog-only metric",
      "mentor": [
        "A glossary dimension can contain join hints needed for another metric. A catalog track count by genre needs Track and Genre only, not InvoiceLine or Invoice."
      ],
      "check": "Why should invoice lines be omitted for catalog tracks by genre?",
      "links": [
        46
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:82"
    },
    {
      "id": 83,
      "title": "Verify date context appears when purchase questions need it",
      "phase": "Verify the access boundary",
      "path": "tests/test_context.py",
      "snapshot": "import json\nimport sqlite3\nfrom contextlib import closing\n\nimport pytest\nfrom chinook_gold.database import initialize\nfrom store_sql.database import open_readonly\nfrom schema_link.context import build_context, discover_database, bounded\nfrom schema_link.policy import ALLOWED, MAX_CONTEXT_BYTES\nfrom schema_link.schema import read_columns\nfrom schema_link.selection import connect_roots, parse_selection, TableSelection\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_discovery(db):\n    result = discover_database(db)\n    assert result[\"available_tables\"] == sorted(ALLOWED)\n    assert len(result[\"joins\"]) == 4\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    assert set(result) == {\"available_tables\", \"joins\", \"latest_date\"}\n\n\ndef test_genre_revenue_bridge(db):\n    result = build_context(db, \"Revenue by genres\")\n    assert result[\"status\"] == \"linked\"\n    assert result[\"required_tables\"] == [\"Genre\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert {item[\"id\"] for item in result[\"glossary\"]} == {\"revenue\", \"genre\"}\n\n\ndef test_genre_join_keys(db):\n    result = build_context(db, \"Revenue by genre\")\n    edges = {(j[\"table\"], j[\"column\"], j[\"target\"], j[\"target_column\"])\n             for j in result[\"joins\"]}\n    assert edges == {(\"InvoiceLine\", \"TrackId\", \"Track\", \"TrackId\"),\n                     (\"Track\", \"GenreId\", \"Genre\", \"GenreId\")}\n\n\ndef test_customer_country_bridge(db):\n    result = build_context(db, \"Revenue by country\")\n    assert result[\"required_tables\"] == [\"Customer\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Customer\", \"Invoice\", \"InvoiceLine\"]\n    assert result[\"added_bridges\"] == [\"Invoice\"]\n    assert [t[\"table\"] for t in result[\"tables\"]] == result[\"selected_tables\"]\n\n\ndef test_catalog_tracks_excludes_sales_tables(db):\n    result = build_context(db, \"catalog tracks by genre\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Track\"]\n    assert result[\"added_bridges\"] == []\n    assert all(not name.startswith(\"InvoiceLine.\") for item in result[\"glossary\"]\n               for name in item[\"dependencies\"])\n\n\ndef test_time_context(db):\n    result = build_context(db, \"Revenue by genre in 2025\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Invoice\", \"InvoiceLine\", \"Track\"]\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    active = build_context(db, \"active customers\")\n    assert active[\"selected_tables\"] == [\"Invoice\"]\n    assert \":latest_date\" in active[\"glossary\"][0][\"date_rule\"]\n",
      "highlight": [
        [
          62,
          68
        ]
      ],
      "goal": "Verify date context appears when purchase questions need it",
      "mentor": [
        "A revenue question mentioning the available year must include the invoice date source. Also verify active customers keeps its explicit trailing-period rule with only the Invoice table."
      ],
      "check": "Why cannot the line item table supply InvoiceDate?",
      "links": [
        47
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:83"
    },
    {
      "id": 84,
      "title": "Verify supplied structured selections cannot skip automatic bridges",
      "phase": "Verify the access boundary",
      "path": "tests/test_context.py",
      "snapshot": "import json\nimport sqlite3\nfrom contextlib import closing\n\nimport pytest\nfrom chinook_gold.database import initialize\nfrom store_sql.database import open_readonly\nfrom schema_link.context import build_context, discover_database, bounded\nfrom schema_link.policy import ALLOWED, MAX_CONTEXT_BYTES\nfrom schema_link.schema import read_columns\nfrom schema_link.selection import connect_roots, parse_selection, TableSelection\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_discovery(db):\n    result = discover_database(db)\n    assert result[\"available_tables\"] == sorted(ALLOWED)\n    assert len(result[\"joins\"]) == 4\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    assert set(result) == {\"available_tables\", \"joins\", \"latest_date\"}\n\n\ndef test_genre_revenue_bridge(db):\n    result = build_context(db, \"Revenue by genres\")\n    assert result[\"status\"] == \"linked\"\n    assert result[\"required_tables\"] == [\"Genre\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert {item[\"id\"] for item in result[\"glossary\"]} == {\"revenue\", \"genre\"}\n\n\ndef test_genre_join_keys(db):\n    result = build_context(db, \"Revenue by genre\")\n    edges = {(j[\"table\"], j[\"column\"], j[\"target\"], j[\"target_column\"])\n             for j in result[\"joins\"]}\n    assert edges == {(\"InvoiceLine\", \"TrackId\", \"Track\", \"TrackId\"),\n                     (\"Track\", \"GenreId\", \"Genre\", \"GenreId\")}\n\n\ndef test_customer_country_bridge(db):\n    result = build_context(db, \"Revenue by country\")\n    assert result[\"required_tables\"] == [\"Customer\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Customer\", \"Invoice\", \"InvoiceLine\"]\n    assert result[\"added_bridges\"] == [\"Invoice\"]\n    assert [t[\"table\"] for t in result[\"tables\"]] == result[\"selected_tables\"]\n\n\ndef test_catalog_tracks_excludes_sales_tables(db):\n    result = build_context(db, \"catalog tracks by genre\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Track\"]\n    assert result[\"added_bridges\"] == []\n    assert all(not name.startswith(\"InvoiceLine.\") for item in result[\"glossary\"]\n               for name in item[\"dependencies\"])\n\n\ndef test_time_context(db):\n    result = build_context(db, \"Revenue by genre in 2025\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Invoice\", \"InvoiceLine\", \"Track\"]\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    active = build_context(db, \"active customers\")\n    assert active[\"selected_tables\"] == [\"Invoice\"]\n    assert \":latest_date\" in active[\"glossary\"][0][\"date_rule\"]\n\n\ndef test_provided_json_adds_bridge(db):\n    result = build_context(db, \"Revenue by genre\", '{\"tables\":[\"InvoiceLine\",\"Genre\"]}')\n    assert result[\"selection_mode\"] == \"provided_json\"\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n",
      "highlight": [
        [
          71,
          75
        ]
      ],
      "goal": "Verify supplied structured selections cannot skip automatic bridges",
      "mentor": [
        "Provide a candidate JSON containing only the required roots and require the same authorized connected result. This exercises the actual Pydantic validation boundary without calling a model."
      ],
      "check": "What does provided_json mode mean?",
      "links": [
        67
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:84"
    },
    {
      "id": 85,
      "title": "Reject malformed and wrong-shaped candidate JSON",
      "phase": "Verify the access boundary",
      "path": "tests/test_context.py",
      "snapshot": "import json\nimport sqlite3\nfrom contextlib import closing\n\nimport pytest\nfrom chinook_gold.database import initialize\nfrom store_sql.database import open_readonly\nfrom schema_link.context import build_context, discover_database, bounded\nfrom schema_link.policy import ALLOWED, MAX_CONTEXT_BYTES\nfrom schema_link.schema import read_columns\nfrom schema_link.selection import connect_roots, parse_selection, TableSelection\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_discovery(db):\n    result = discover_database(db)\n    assert result[\"available_tables\"] == sorted(ALLOWED)\n    assert len(result[\"joins\"]) == 4\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    assert set(result) == {\"available_tables\", \"joins\", \"latest_date\"}\n\n\ndef test_genre_revenue_bridge(db):\n    result = build_context(db, \"Revenue by genres\")\n    assert result[\"status\"] == \"linked\"\n    assert result[\"required_tables\"] == [\"Genre\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert {item[\"id\"] for item in result[\"glossary\"]} == {\"revenue\", \"genre\"}\n\n\ndef test_genre_join_keys(db):\n    result = build_context(db, \"Revenue by genre\")\n    edges = {(j[\"table\"], j[\"column\"], j[\"target\"], j[\"target_column\"])\n             for j in result[\"joins\"]}\n    assert edges == {(\"InvoiceLine\", \"TrackId\", \"Track\", \"TrackId\"),\n                     (\"Track\", \"GenreId\", \"Genre\", \"GenreId\")}\n\n\ndef test_customer_country_bridge(db):\n    result = build_context(db, \"Revenue by country\")\n    assert result[\"required_tables\"] == [\"Customer\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Customer\", \"Invoice\", \"InvoiceLine\"]\n    assert result[\"added_bridges\"] == [\"Invoice\"]\n    assert [t[\"table\"] for t in result[\"tables\"]] == result[\"selected_tables\"]\n\n\ndef test_catalog_tracks_excludes_sales_tables(db):\n    result = build_context(db, \"catalog tracks by genre\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Track\"]\n    assert result[\"added_bridges\"] == []\n    assert all(not name.startswith(\"InvoiceLine.\") for item in result[\"glossary\"]\n               for name in item[\"dependencies\"])\n\n\ndef test_time_context(db):\n    result = build_context(db, \"Revenue by genre in 2025\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Invoice\", \"InvoiceLine\", \"Track\"]\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    active = build_context(db, \"active customers\")\n    assert active[\"selected_tables\"] == [\"Invoice\"]\n    assert \":latest_date\" in active[\"glossary\"][0][\"date_rule\"]\n\n\ndef test_provided_json_adds_bridge(db):\n    result = build_context(db, \"Revenue by genre\", '{\"tables\":[\"InvoiceLine\",\"Genre\"]}')\n    assert result[\"selection_mode\"] == \"provided_json\"\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n\n\n@pytest.mark.parametrize(\"raw\", [\n    \"{\", '{\"tables\":[]}', '{\"tables\":[42]}', '{\"tables\":\"Genre\"}',\n    '{\"tables\":[\"Genre\"],\"sql\":\"SELECT * FROM Customer\"}',\n    '{\"tables\":[\"Genre\",\"Genre\"]}'])\ndef test_invalid_selection_json(raw):\n    with pytest.raises(ValueError):\n        parse_selection(raw)\n",
      "highlight": [
        [
          78,
          84
        ]
      ],
      "goal": "Reject malformed and wrong-shaped candidate JSON",
      "mentor": [
        "Test multiple candidate structures that should fail before any table reads. Strict Pydantic validation rejects malformed JSON, wrong types, empty arrays and fields outside the model contract."
      ],
      "check": "Why reject a candidate with an additional sql field?",
      "links": [
        42
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:85"
    },
    {
      "id": 86,
      "title": "Reject invented, unauthorized, irrelevant and incomplete proposals",
      "phase": "Verify the access boundary",
      "path": "tests/test_context.py",
      "snapshot": "import json\nimport sqlite3\nfrom contextlib import closing\n\nimport pytest\nfrom chinook_gold.database import initialize\nfrom store_sql.database import open_readonly\nfrom schema_link.context import build_context, discover_database, bounded\nfrom schema_link.policy import ALLOWED, MAX_CONTEXT_BYTES\nfrom schema_link.schema import read_columns\nfrom schema_link.selection import connect_roots, parse_selection, TableSelection\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_discovery(db):\n    result = discover_database(db)\n    assert result[\"available_tables\"] == sorted(ALLOWED)\n    assert len(result[\"joins\"]) == 4\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    assert set(result) == {\"available_tables\", \"joins\", \"latest_date\"}\n\n\ndef test_genre_revenue_bridge(db):\n    result = build_context(db, \"Revenue by genres\")\n    assert result[\"status\"] == \"linked\"\n    assert result[\"required_tables\"] == [\"Genre\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert {item[\"id\"] for item in result[\"glossary\"]} == {\"revenue\", \"genre\"}\n\n\ndef test_genre_join_keys(db):\n    result = build_context(db, \"Revenue by genre\")\n    edges = {(j[\"table\"], j[\"column\"], j[\"target\"], j[\"target_column\"])\n             for j in result[\"joins\"]}\n    assert edges == {(\"InvoiceLine\", \"TrackId\", \"Track\", \"TrackId\"),\n                     (\"Track\", \"GenreId\", \"Genre\", \"GenreId\")}\n\n\ndef test_customer_country_bridge(db):\n    result = build_context(db, \"Revenue by country\")\n    assert result[\"required_tables\"] == [\"Customer\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Customer\", \"Invoice\", \"InvoiceLine\"]\n    assert result[\"added_bridges\"] == [\"Invoice\"]\n    assert [t[\"table\"] for t in result[\"tables\"]] == result[\"selected_tables\"]\n\n\ndef test_catalog_tracks_excludes_sales_tables(db):\n    result = build_context(db, \"catalog tracks by genre\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Track\"]\n    assert result[\"added_bridges\"] == []\n    assert all(not name.startswith(\"InvoiceLine.\") for item in result[\"glossary\"]\n               for name in item[\"dependencies\"])\n\n\ndef test_time_context(db):\n    result = build_context(db, \"Revenue by genre in 2025\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Invoice\", \"InvoiceLine\", \"Track\"]\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    active = build_context(db, \"active customers\")\n    assert active[\"selected_tables\"] == [\"Invoice\"]\n    assert \":latest_date\" in active[\"glossary\"][0][\"date_rule\"]\n\n\ndef test_provided_json_adds_bridge(db):\n    result = build_context(db, \"Revenue by genre\", '{\"tables\":[\"InvoiceLine\",\"Genre\"]}')\n    assert result[\"selection_mode\"] == \"provided_json\"\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n\n\n@pytest.mark.parametrize(\"raw\", [\n    \"{\", '{\"tables\":[]}', '{\"tables\":[42]}', '{\"tables\":\"Genre\"}',\n    '{\"tables\":[\"Genre\"],\"sql\":\"SELECT * FROM Customer\"}',\n    '{\"tables\":[\"Genre\",\"Genre\"]}'])\ndef test_invalid_selection_json(raw):\n    with pytest.raises(ValueError):\n        parse_selection(raw)\n\n\n@pytest.mark.parametrize(\"proposed\", [\n    [\"Genre\", \"InvoiceLine\", \"Invented\"], [\"Genre\", \"InvoiceLine\", \"Employee\"],\n    [\"Genre\", \"InvoiceLine\", \"Customer\"], [\"Genre\"]])\ndef test_invalid_semantic_selection(db, proposed):\n    with pytest.raises(ValueError):\n        build_context(db, \"Revenue by genre\", json.dumps({\"tables\": proposed}))\n",
      "highlight": [
        [
          87,
          92
        ]
      ],
      "goal": "Reject invented, unauthorized, irrelevant and incomplete proposals",
      "mentor": [
        "A candidate may be well-formed yet semantically unsafe. Test an invented table, an actual unauthorized table, an irrelevant authorized table and a proposal missing a required formula root."
      ],
      "check": "Is a well-formed table list always safe?",
      "links": [
        52,
        53
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:86"
    },
    {
      "id": 87,
      "title": "Pause clarification and unsupported requests without samples",
      "phase": "Verify the access boundary",
      "path": "tests/test_context.py",
      "snapshot": "import json\nimport sqlite3\nfrom contextlib import closing\n\nimport pytest\nfrom chinook_gold.database import initialize\nfrom store_sql.database import open_readonly\nfrom schema_link.context import build_context, discover_database, bounded\nfrom schema_link.policy import ALLOWED, MAX_CONTEXT_BYTES\nfrom schema_link.schema import read_columns\nfrom schema_link.selection import connect_roots, parse_selection, TableSelection\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_discovery(db):\n    result = discover_database(db)\n    assert result[\"available_tables\"] == sorted(ALLOWED)\n    assert len(result[\"joins\"]) == 4\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    assert set(result) == {\"available_tables\", \"joins\", \"latest_date\"}\n\n\ndef test_genre_revenue_bridge(db):\n    result = build_context(db, \"Revenue by genres\")\n    assert result[\"status\"] == \"linked\"\n    assert result[\"required_tables\"] == [\"Genre\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert {item[\"id\"] for item in result[\"glossary\"]} == {\"revenue\", \"genre\"}\n\n\ndef test_genre_join_keys(db):\n    result = build_context(db, \"Revenue by genre\")\n    edges = {(j[\"table\"], j[\"column\"], j[\"target\"], j[\"target_column\"])\n             for j in result[\"joins\"]}\n    assert edges == {(\"InvoiceLine\", \"TrackId\", \"Track\", \"TrackId\"),\n                     (\"Track\", \"GenreId\", \"Genre\", \"GenreId\")}\n\n\ndef test_customer_country_bridge(db):\n    result = build_context(db, \"Revenue by country\")\n    assert result[\"required_tables\"] == [\"Customer\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Customer\", \"Invoice\", \"InvoiceLine\"]\n    assert result[\"added_bridges\"] == [\"Invoice\"]\n    assert [t[\"table\"] for t in result[\"tables\"]] == result[\"selected_tables\"]\n\n\ndef test_catalog_tracks_excludes_sales_tables(db):\n    result = build_context(db, \"catalog tracks by genre\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Track\"]\n    assert result[\"added_bridges\"] == []\n    assert all(not name.startswith(\"InvoiceLine.\") for item in result[\"glossary\"]\n               for name in item[\"dependencies\"])\n\n\ndef test_time_context(db):\n    result = build_context(db, \"Revenue by genre in 2025\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Invoice\", \"InvoiceLine\", \"Track\"]\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    active = build_context(db, \"active customers\")\n    assert active[\"selected_tables\"] == [\"Invoice\"]\n    assert \":latest_date\" in active[\"glossary\"][0][\"date_rule\"]\n\n\ndef test_provided_json_adds_bridge(db):\n    result = build_context(db, \"Revenue by genre\", '{\"tables\":[\"InvoiceLine\",\"Genre\"]}')\n    assert result[\"selection_mode\"] == \"provided_json\"\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n\n\n@pytest.mark.parametrize(\"raw\", [\n    \"{\", '{\"tables\":[]}', '{\"tables\":[42]}', '{\"tables\":\"Genre\"}',\n    '{\"tables\":[\"Genre\"],\"sql\":\"SELECT * FROM Customer\"}',\n    '{\"tables\":[\"Genre\",\"Genre\"]}'])\ndef test_invalid_selection_json(raw):\n    with pytest.raises(ValueError):\n        parse_selection(raw)\n\n\n@pytest.mark.parametrize(\"proposed\", [\n    [\"Genre\", \"InvoiceLine\", \"Invented\"], [\"Genre\", \"InvoiceLine\", \"Employee\"],\n    [\"Genre\", \"InvoiceLine\", \"Customer\"], [\"Genre\"]])\ndef test_invalid_semantic_selection(db, proposed):\n    with pytest.raises(ValueError):\n        build_context(db, \"Revenue by genre\", json.dumps({\"tables\": proposed}))\n\n\n@pytest.mark.parametrize(\"question,status\", [(\"Sales by country\", \"clarify\"), (\"Profit by country\", \"unknown\")])\ndef test_unresolved(db, question, status):\n    result = build_context(db, question)\n    assert result[\"status\"] == status\n    assert result[\"tables\"] == result[\"selected_tables\"] == []\n    assert result[\"joins\"] == []\n",
      "highlight": [
        [
          95,
          100
        ]
      ],
      "goal": "Pause clarification and unsupported requests without samples",
      "mentor": [
        "The previous glossary distinguishes ambiguous questions from unrecognized metrics. Verify both outcomes stop linking before constructing any table context, even when a grouping dimension is recognized."
      ],
      "check": "What context is returned for an unresolved sales request?",
      "links": [
        66
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:87"
    },
    {
      "id": 88,
      "title": "Reject an obvious restricted request before connecting",
      "phase": "Verify the access boundary",
      "path": "tests/test_context.py",
      "snapshot": "import json\nimport sqlite3\nfrom contextlib import closing\n\nimport pytest\nfrom chinook_gold.database import initialize\nfrom store_sql.database import open_readonly\nfrom schema_link.context import build_context, discover_database, bounded\nfrom schema_link.policy import ALLOWED, MAX_CONTEXT_BYTES\nfrom schema_link.schema import read_columns\nfrom schema_link.selection import connect_roots, parse_selection, TableSelection\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_discovery(db):\n    result = discover_database(db)\n    assert result[\"available_tables\"] == sorted(ALLOWED)\n    assert len(result[\"joins\"]) == 4\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    assert set(result) == {\"available_tables\", \"joins\", \"latest_date\"}\n\n\ndef test_genre_revenue_bridge(db):\n    result = build_context(db, \"Revenue by genres\")\n    assert result[\"status\"] == \"linked\"\n    assert result[\"required_tables\"] == [\"Genre\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert {item[\"id\"] for item in result[\"glossary\"]} == {\"revenue\", \"genre\"}\n\n\ndef test_genre_join_keys(db):\n    result = build_context(db, \"Revenue by genre\")\n    edges = {(j[\"table\"], j[\"column\"], j[\"target\"], j[\"target_column\"])\n             for j in result[\"joins\"]}\n    assert edges == {(\"InvoiceLine\", \"TrackId\", \"Track\", \"TrackId\"),\n                     (\"Track\", \"GenreId\", \"Genre\", \"GenreId\")}\n\n\ndef test_customer_country_bridge(db):\n    result = build_context(db, \"Revenue by country\")\n    assert result[\"required_tables\"] == [\"Customer\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Customer\", \"Invoice\", \"InvoiceLine\"]\n    assert result[\"added_bridges\"] == [\"Invoice\"]\n    assert [t[\"table\"] for t in result[\"tables\"]] == result[\"selected_tables\"]\n\n\ndef test_catalog_tracks_excludes_sales_tables(db):\n    result = build_context(db, \"catalog tracks by genre\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Track\"]\n    assert result[\"added_bridges\"] == []\n    assert all(not name.startswith(\"InvoiceLine.\") for item in result[\"glossary\"]\n               for name in item[\"dependencies\"])\n\n\ndef test_time_context(db):\n    result = build_context(db, \"Revenue by genre in 2025\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Invoice\", \"InvoiceLine\", \"Track\"]\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    active = build_context(db, \"active customers\")\n    assert active[\"selected_tables\"] == [\"Invoice\"]\n    assert \":latest_date\" in active[\"glossary\"][0][\"date_rule\"]\n\n\ndef test_provided_json_adds_bridge(db):\n    result = build_context(db, \"Revenue by genre\", '{\"tables\":[\"InvoiceLine\",\"Genre\"]}')\n    assert result[\"selection_mode\"] == \"provided_json\"\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n\n\n@pytest.mark.parametrize(\"raw\", [\n    \"{\", '{\"tables\":[]}', '{\"tables\":[42]}', '{\"tables\":\"Genre\"}',\n    '{\"tables\":[\"Genre\"],\"sql\":\"SELECT * FROM Customer\"}',\n    '{\"tables\":[\"Genre\",\"Genre\"]}'])\ndef test_invalid_selection_json(raw):\n    with pytest.raises(ValueError):\n        parse_selection(raw)\n\n\n@pytest.mark.parametrize(\"proposed\", [\n    [\"Genre\", \"InvoiceLine\", \"Invented\"], [\"Genre\", \"InvoiceLine\", \"Employee\"],\n    [\"Genre\", \"InvoiceLine\", \"Customer\"], [\"Genre\"]])\ndef test_invalid_semantic_selection(db, proposed):\n    with pytest.raises(ValueError):\n        build_context(db, \"Revenue by genre\", json.dumps({\"tables\": proposed}))\n\n\n@pytest.mark.parametrize(\"question,status\", [(\"Sales by country\", \"clarify\"), (\"Profit by country\", \"unknown\")])\ndef test_unresolved(db, question, status):\n    result = build_context(db, question)\n    assert result[\"status\"] == status\n    assert result[\"tables\"] == result[\"selected_tables\"] == []\n    assert result[\"joins\"] == []\n\n\ndef test_restricted_question_before_database_access(tmp_path):\n    path = tmp_path / \"not-created.db\"\n    result = build_context(path, \"revenue by customer email\")\n    assert result[\"status\"] == \"restricted\"\n    assert result[\"tables\"] == result[\"joins\"] == []\n    assert result[\"latest_date\"] is None\n    assert not path.exists()\n",
      "highlight": [
        [
          103,
          109
        ]
      ],
      "goal": "Reject an obvious restricted request before connecting",
      "mentor": [
        "Use a missing database path to prove an explicit restricted contact request cannot open the database. A safe denial needs no metadata and returns no sensitive data."
      ],
      "check": "What happens to revenue by customer email?",
      "links": [
        64
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:88"
    },
    {
      "id": 89,
      "title": "Verify projected CREATE statements and actual permitted columns",
      "phase": "Verify the access boundary",
      "path": "tests/test_context.py",
      "snapshot": "import json\nimport sqlite3\nfrom contextlib import closing\n\nimport pytest\nfrom chinook_gold.database import initialize\nfrom store_sql.database import open_readonly\nfrom schema_link.context import build_context, discover_database, bounded\nfrom schema_link.policy import ALLOWED, MAX_CONTEXT_BYTES\nfrom schema_link.schema import read_columns\nfrom schema_link.selection import connect_roots, parse_selection, TableSelection\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_discovery(db):\n    result = discover_database(db)\n    assert result[\"available_tables\"] == sorted(ALLOWED)\n    assert len(result[\"joins\"]) == 4\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    assert set(result) == {\"available_tables\", \"joins\", \"latest_date\"}\n\n\ndef test_genre_revenue_bridge(db):\n    result = build_context(db, \"Revenue by genres\")\n    assert result[\"status\"] == \"linked\"\n    assert result[\"required_tables\"] == [\"Genre\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert {item[\"id\"] for item in result[\"glossary\"]} == {\"revenue\", \"genre\"}\n\n\ndef test_genre_join_keys(db):\n    result = build_context(db, \"Revenue by genre\")\n    edges = {(j[\"table\"], j[\"column\"], j[\"target\"], j[\"target_column\"])\n             for j in result[\"joins\"]}\n    assert edges == {(\"InvoiceLine\", \"TrackId\", \"Track\", \"TrackId\"),\n                     (\"Track\", \"GenreId\", \"Genre\", \"GenreId\")}\n\n\ndef test_customer_country_bridge(db):\n    result = build_context(db, \"Revenue by country\")\n    assert result[\"required_tables\"] == [\"Customer\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Customer\", \"Invoice\", \"InvoiceLine\"]\n    assert result[\"added_bridges\"] == [\"Invoice\"]\n    assert [t[\"table\"] for t in result[\"tables\"]] == result[\"selected_tables\"]\n\n\ndef test_catalog_tracks_excludes_sales_tables(db):\n    result = build_context(db, \"catalog tracks by genre\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Track\"]\n    assert result[\"added_bridges\"] == []\n    assert all(not name.startswith(\"InvoiceLine.\") for item in result[\"glossary\"]\n               for name in item[\"dependencies\"])\n\n\ndef test_time_context(db):\n    result = build_context(db, \"Revenue by genre in 2025\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Invoice\", \"InvoiceLine\", \"Track\"]\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    active = build_context(db, \"active customers\")\n    assert active[\"selected_tables\"] == [\"Invoice\"]\n    assert \":latest_date\" in active[\"glossary\"][0][\"date_rule\"]\n\n\ndef test_provided_json_adds_bridge(db):\n    result = build_context(db, \"Revenue by genre\", '{\"tables\":[\"InvoiceLine\",\"Genre\"]}')\n    assert result[\"selection_mode\"] == \"provided_json\"\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n\n\n@pytest.mark.parametrize(\"raw\", [\n    \"{\", '{\"tables\":[]}', '{\"tables\":[42]}', '{\"tables\":\"Genre\"}',\n    '{\"tables\":[\"Genre\"],\"sql\":\"SELECT * FROM Customer\"}',\n    '{\"tables\":[\"Genre\",\"Genre\"]}'])\ndef test_invalid_selection_json(raw):\n    with pytest.raises(ValueError):\n        parse_selection(raw)\n\n\n@pytest.mark.parametrize(\"proposed\", [\n    [\"Genre\", \"InvoiceLine\", \"Invented\"], [\"Genre\", \"InvoiceLine\", \"Employee\"],\n    [\"Genre\", \"InvoiceLine\", \"Customer\"], [\"Genre\"]])\ndef test_invalid_semantic_selection(db, proposed):\n    with pytest.raises(ValueError):\n        build_context(db, \"Revenue by genre\", json.dumps({\"tables\": proposed}))\n\n\n@pytest.mark.parametrize(\"question,status\", [(\"Sales by country\", \"clarify\"), (\"Profit by country\", \"unknown\")])\ndef test_unresolved(db, question, status):\n    result = build_context(db, question)\n    assert result[\"status\"] == status\n    assert result[\"tables\"] == result[\"selected_tables\"] == []\n    assert result[\"joins\"] == []\n\n\ndef test_restricted_question_before_database_access(tmp_path):\n    path = tmp_path / \"not-created.db\"\n    result = build_context(path, \"revenue by customer email\")\n    assert result[\"status\"] == \"restricted\"\n    assert result[\"tables\"] == result[\"joins\"] == []\n    assert result[\"latest_date\"] is None\n    assert not path.exists()\n\n\ndef test_projected_columns_and_sample_bounds(db):\n    result = build_context(db, \"revenue by country and genre\")\n    for table in result[\"tables\"]:\n        names = [column[\"name\"] for column in table[\"columns\"]]\n        assert set(names) == set(ALLOWED[table[\"table\"]])\n        assert len(table[\"sample_rows\"]) <= 3\n        assert all(len(row) == len(names) for row in table[\"sample_rows\"])\n        assert table[\"create_table\"].startswith('CREATE TABLE \"')\n",
      "highlight": [
        [
          112,
          119
        ]
      ],
      "goal": "Verify projected CREATE statements and actual permitted columns",
      "mentor": [
        "Inspect every selected table's column list, projected schema and bounded row arrays. Customer contact attributes and invoice addresses must not enter any authorized context or DDL."
      ],
      "check": "Why are Customer.FirstName and Email absent from projected DDL?",
      "links": [
        29
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:89"
    },
    {
      "id": 90,
      "title": "Verify restricted field names never enter the projected context",
      "phase": "Verify the access boundary",
      "path": "tests/test_context.py",
      "snapshot": "import json\nimport sqlite3\nfrom contextlib import closing\n\nimport pytest\nfrom chinook_gold.database import initialize\nfrom store_sql.database import open_readonly\nfrom schema_link.context import build_context, discover_database, bounded\nfrom schema_link.policy import ALLOWED, MAX_CONTEXT_BYTES\nfrom schema_link.schema import read_columns\nfrom schema_link.selection import connect_roots, parse_selection, TableSelection\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_discovery(db):\n    result = discover_database(db)\n    assert result[\"available_tables\"] == sorted(ALLOWED)\n    assert len(result[\"joins\"]) == 4\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    assert set(result) == {\"available_tables\", \"joins\", \"latest_date\"}\n\n\ndef test_genre_revenue_bridge(db):\n    result = build_context(db, \"Revenue by genres\")\n    assert result[\"status\"] == \"linked\"\n    assert result[\"required_tables\"] == [\"Genre\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert {item[\"id\"] for item in result[\"glossary\"]} == {\"revenue\", \"genre\"}\n\n\ndef test_genre_join_keys(db):\n    result = build_context(db, \"Revenue by genre\")\n    edges = {(j[\"table\"], j[\"column\"], j[\"target\"], j[\"target_column\"])\n             for j in result[\"joins\"]}\n    assert edges == {(\"InvoiceLine\", \"TrackId\", \"Track\", \"TrackId\"),\n                     (\"Track\", \"GenreId\", \"Genre\", \"GenreId\")}\n\n\ndef test_customer_country_bridge(db):\n    result = build_context(db, \"Revenue by country\")\n    assert result[\"required_tables\"] == [\"Customer\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Customer\", \"Invoice\", \"InvoiceLine\"]\n    assert result[\"added_bridges\"] == [\"Invoice\"]\n    assert [t[\"table\"] for t in result[\"tables\"]] == result[\"selected_tables\"]\n\n\ndef test_catalog_tracks_excludes_sales_tables(db):\n    result = build_context(db, \"catalog tracks by genre\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Track\"]\n    assert result[\"added_bridges\"] == []\n    assert all(not name.startswith(\"InvoiceLine.\") for item in result[\"glossary\"]\n               for name in item[\"dependencies\"])\n\n\ndef test_time_context(db):\n    result = build_context(db, \"Revenue by genre in 2025\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Invoice\", \"InvoiceLine\", \"Track\"]\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    active = build_context(db, \"active customers\")\n    assert active[\"selected_tables\"] == [\"Invoice\"]\n    assert \":latest_date\" in active[\"glossary\"][0][\"date_rule\"]\n\n\ndef test_provided_json_adds_bridge(db):\n    result = build_context(db, \"Revenue by genre\", '{\"tables\":[\"InvoiceLine\",\"Genre\"]}')\n    assert result[\"selection_mode\"] == \"provided_json\"\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n\n\n@pytest.mark.parametrize(\"raw\", [\n    \"{\", '{\"tables\":[]}', '{\"tables\":[42]}', '{\"tables\":\"Genre\"}',\n    '{\"tables\":[\"Genre\"],\"sql\":\"SELECT * FROM Customer\"}',\n    '{\"tables\":[\"Genre\",\"Genre\"]}'])\ndef test_invalid_selection_json(raw):\n    with pytest.raises(ValueError):\n        parse_selection(raw)\n\n\n@pytest.mark.parametrize(\"proposed\", [\n    [\"Genre\", \"InvoiceLine\", \"Invented\"], [\"Genre\", \"InvoiceLine\", \"Employee\"],\n    [\"Genre\", \"InvoiceLine\", \"Customer\"], [\"Genre\"]])\ndef test_invalid_semantic_selection(db, proposed):\n    with pytest.raises(ValueError):\n        build_context(db, \"Revenue by genre\", json.dumps({\"tables\": proposed}))\n\n\n@pytest.mark.parametrize(\"question,status\", [(\"Sales by country\", \"clarify\"), (\"Profit by country\", \"unknown\")])\ndef test_unresolved(db, question, status):\n    result = build_context(db, question)\n    assert result[\"status\"] == status\n    assert result[\"tables\"] == result[\"selected_tables\"] == []\n    assert result[\"joins\"] == []\n\n\ndef test_restricted_question_before_database_access(tmp_path):\n    path = tmp_path / \"not-created.db\"\n    result = build_context(path, \"revenue by customer email\")\n    assert result[\"status\"] == \"restricted\"\n    assert result[\"tables\"] == result[\"joins\"] == []\n    assert result[\"latest_date\"] is None\n    assert not path.exists()\n\n\ndef test_projected_columns_and_sample_bounds(db):\n    result = build_context(db, \"revenue by country and genre\")\n    for table in result[\"tables\"]:\n        names = [column[\"name\"] for column in table[\"columns\"]]\n        assert set(names) == set(ALLOWED[table[\"table\"]])\n        assert len(table[\"sample_rows\"]) <= 3\n        assert all(len(row) == len(names) for row in table[\"sample_rows\"])\n        assert table[\"create_table\"].startswith('CREATE TABLE \"')\n    serialized = json.dumps(result)\n    for name in (\"FirstName\", \"LastName\", \"Email\", \"Phone\", \"BillingAddress\", \"SupportRepId\", \"Composer\", \"Employee\"):\n        assert name not in serialized\n",
      "highlight": [
        [
          120,
          122
        ]
      ],
      "goal": "Verify restricted field names never enter the projected context",
      "mentor": [
        "Serialize the context and check obvious restricted schema names are absent. These fields can exist in the official database but must not leak through raw CREATE SQL or samples."
      ],
      "check": "Should a raw Customer CREATE statement be copied to the response?",
      "links": [
        33
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:90"
    },
    {
      "id": 91,
      "title": "Prove redaction even if an allowed text field contains sensitive content",
      "phase": "Verify the access boundary",
      "path": "tests/test_context.py",
      "snapshot": "import json\nimport sqlite3\nfrom contextlib import closing\n\nimport pytest\nfrom chinook_gold.database import initialize\nfrom store_sql.database import open_readonly\nfrom schema_link.context import build_context, discover_database, bounded\nfrom schema_link.policy import ALLOWED, MAX_CONTEXT_BYTES\nfrom schema_link.schema import read_columns\nfrom schema_link.selection import connect_roots, parse_selection, TableSelection\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_discovery(db):\n    result = discover_database(db)\n    assert result[\"available_tables\"] == sorted(ALLOWED)\n    assert len(result[\"joins\"]) == 4\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    assert set(result) == {\"available_tables\", \"joins\", \"latest_date\"}\n\n\ndef test_genre_revenue_bridge(db):\n    result = build_context(db, \"Revenue by genres\")\n    assert result[\"status\"] == \"linked\"\n    assert result[\"required_tables\"] == [\"Genre\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert {item[\"id\"] for item in result[\"glossary\"]} == {\"revenue\", \"genre\"}\n\n\ndef test_genre_join_keys(db):\n    result = build_context(db, \"Revenue by genre\")\n    edges = {(j[\"table\"], j[\"column\"], j[\"target\"], j[\"target_column\"])\n             for j in result[\"joins\"]}\n    assert edges == {(\"InvoiceLine\", \"TrackId\", \"Track\", \"TrackId\"),\n                     (\"Track\", \"GenreId\", \"Genre\", \"GenreId\")}\n\n\ndef test_customer_country_bridge(db):\n    result = build_context(db, \"Revenue by country\")\n    assert result[\"required_tables\"] == [\"Customer\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Customer\", \"Invoice\", \"InvoiceLine\"]\n    assert result[\"added_bridges\"] == [\"Invoice\"]\n    assert [t[\"table\"] for t in result[\"tables\"]] == result[\"selected_tables\"]\n\n\ndef test_catalog_tracks_excludes_sales_tables(db):\n    result = build_context(db, \"catalog tracks by genre\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Track\"]\n    assert result[\"added_bridges\"] == []\n    assert all(not name.startswith(\"InvoiceLine.\") for item in result[\"glossary\"]\n               for name in item[\"dependencies\"])\n\n\ndef test_time_context(db):\n    result = build_context(db, \"Revenue by genre in 2025\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Invoice\", \"InvoiceLine\", \"Track\"]\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    active = build_context(db, \"active customers\")\n    assert active[\"selected_tables\"] == [\"Invoice\"]\n    assert \":latest_date\" in active[\"glossary\"][0][\"date_rule\"]\n\n\ndef test_provided_json_adds_bridge(db):\n    result = build_context(db, \"Revenue by genre\", '{\"tables\":[\"InvoiceLine\",\"Genre\"]}')\n    assert result[\"selection_mode\"] == \"provided_json\"\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n\n\n@pytest.mark.parametrize(\"raw\", [\n    \"{\", '{\"tables\":[]}', '{\"tables\":[42]}', '{\"tables\":\"Genre\"}',\n    '{\"tables\":[\"Genre\"],\"sql\":\"SELECT * FROM Customer\"}',\n    '{\"tables\":[\"Genre\",\"Genre\"]}'])\ndef test_invalid_selection_json(raw):\n    with pytest.raises(ValueError):\n        parse_selection(raw)\n\n\n@pytest.mark.parametrize(\"proposed\", [\n    [\"Genre\", \"InvoiceLine\", \"Invented\"], [\"Genre\", \"InvoiceLine\", \"Employee\"],\n    [\"Genre\", \"InvoiceLine\", \"Customer\"], [\"Genre\"]])\ndef test_invalid_semantic_selection(db, proposed):\n    with pytest.raises(ValueError):\n        build_context(db, \"Revenue by genre\", json.dumps({\"tables\": proposed}))\n\n\n@pytest.mark.parametrize(\"question,status\", [(\"Sales by country\", \"clarify\"), (\"Profit by country\", \"unknown\")])\ndef test_unresolved(db, question, status):\n    result = build_context(db, question)\n    assert result[\"status\"] == status\n    assert result[\"tables\"] == result[\"selected_tables\"] == []\n    assert result[\"joins\"] == []\n\n\ndef test_restricted_question_before_database_access(tmp_path):\n    path = tmp_path / \"not-created.db\"\n    result = build_context(path, \"revenue by customer email\")\n    assert result[\"status\"] == \"restricted\"\n    assert result[\"tables\"] == result[\"joins\"] == []\n    assert result[\"latest_date\"] is None\n    assert not path.exists()\n\n\ndef test_projected_columns_and_sample_bounds(db):\n    result = build_context(db, \"revenue by country and genre\")\n    for table in result[\"tables\"]:\n        names = [column[\"name\"] for column in table[\"columns\"]]\n        assert set(names) == set(ALLOWED[table[\"table\"]])\n        assert len(table[\"sample_rows\"]) <= 3\n        assert all(len(row) == len(names) for row in table[\"sample_rows\"])\n        assert table[\"create_table\"].startswith('CREATE TABLE \"')\n    serialized = json.dumps(result)\n    for name in (\"FirstName\", \"LastName\", \"Email\", \"Phone\", \"BillingAddress\", \"SupportRepId\", \"Composer\", \"Employee\"):\n        assert name not in serialized\n\n\ndef test_sanitized_samples(tmp_path):\n    path = tmp_path / \"sentinel.db\"\n    initialize(path)\n    with closing(sqlite3.connect(path)) as conn:\n        conn.execute(\"UPDATE Customer SET Country=?, Email=? WHERE CustomerId=1\",\n                     (\"PRIVATE_TEXT_SENTINEL\", \"PRIVATE_EMAIL_SENTINEL\"))\n        conn.commit()\n    result = build_context(path, \"revenue by country\")\n",
      "highlight": [
        [
          125,
          132
        ]
      ],
      "goal": "Prove redaction even if an allowed text field contains sensitive content",
      "mentor": [
        "Create a separate test fixture containing a sentinel in allowed country text and restricted email. The returned context must mask the country sample and never read the email."
      ],
      "check": "Why plant a sentinel in an allowed column?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:91"
    },
    {
      "id": 92,
      "title": "Verify no planted text escapes the returned context",
      "phase": "Verify the access boundary",
      "path": "tests/test_context.py",
      "snapshot": "import json\nimport sqlite3\nfrom contextlib import closing\n\nimport pytest\nfrom chinook_gold.database import initialize\nfrom store_sql.database import open_readonly\nfrom schema_link.context import build_context, discover_database, bounded\nfrom schema_link.policy import ALLOWED, MAX_CONTEXT_BYTES\nfrom schema_link.schema import read_columns\nfrom schema_link.selection import connect_roots, parse_selection, TableSelection\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_discovery(db):\n    result = discover_database(db)\n    assert result[\"available_tables\"] == sorted(ALLOWED)\n    assert len(result[\"joins\"]) == 4\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    assert set(result) == {\"available_tables\", \"joins\", \"latest_date\"}\n\n\ndef test_genre_revenue_bridge(db):\n    result = build_context(db, \"Revenue by genres\")\n    assert result[\"status\"] == \"linked\"\n    assert result[\"required_tables\"] == [\"Genre\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert {item[\"id\"] for item in result[\"glossary\"]} == {\"revenue\", \"genre\"}\n\n\ndef test_genre_join_keys(db):\n    result = build_context(db, \"Revenue by genre\")\n    edges = {(j[\"table\"], j[\"column\"], j[\"target\"], j[\"target_column\"])\n             for j in result[\"joins\"]}\n    assert edges == {(\"InvoiceLine\", \"TrackId\", \"Track\", \"TrackId\"),\n                     (\"Track\", \"GenreId\", \"Genre\", \"GenreId\")}\n\n\ndef test_customer_country_bridge(db):\n    result = build_context(db, \"Revenue by country\")\n    assert result[\"required_tables\"] == [\"Customer\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Customer\", \"Invoice\", \"InvoiceLine\"]\n    assert result[\"added_bridges\"] == [\"Invoice\"]\n    assert [t[\"table\"] for t in result[\"tables\"]] == result[\"selected_tables\"]\n\n\ndef test_catalog_tracks_excludes_sales_tables(db):\n    result = build_context(db, \"catalog tracks by genre\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Track\"]\n    assert result[\"added_bridges\"] == []\n    assert all(not name.startswith(\"InvoiceLine.\") for item in result[\"glossary\"]\n               for name in item[\"dependencies\"])\n\n\ndef test_time_context(db):\n    result = build_context(db, \"Revenue by genre in 2025\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Invoice\", \"InvoiceLine\", \"Track\"]\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    active = build_context(db, \"active customers\")\n    assert active[\"selected_tables\"] == [\"Invoice\"]\n    assert \":latest_date\" in active[\"glossary\"][0][\"date_rule\"]\n\n\ndef test_provided_json_adds_bridge(db):\n    result = build_context(db, \"Revenue by genre\", '{\"tables\":[\"InvoiceLine\",\"Genre\"]}')\n    assert result[\"selection_mode\"] == \"provided_json\"\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n\n\n@pytest.mark.parametrize(\"raw\", [\n    \"{\", '{\"tables\":[]}', '{\"tables\":[42]}', '{\"tables\":\"Genre\"}',\n    '{\"tables\":[\"Genre\"],\"sql\":\"SELECT * FROM Customer\"}',\n    '{\"tables\":[\"Genre\",\"Genre\"]}'])\ndef test_invalid_selection_json(raw):\n    with pytest.raises(ValueError):\n        parse_selection(raw)\n\n\n@pytest.mark.parametrize(\"proposed\", [\n    [\"Genre\", \"InvoiceLine\", \"Invented\"], [\"Genre\", \"InvoiceLine\", \"Employee\"],\n    [\"Genre\", \"InvoiceLine\", \"Customer\"], [\"Genre\"]])\ndef test_invalid_semantic_selection(db, proposed):\n    with pytest.raises(ValueError):\n        build_context(db, \"Revenue by genre\", json.dumps({\"tables\": proposed}))\n\n\n@pytest.mark.parametrize(\"question,status\", [(\"Sales by country\", \"clarify\"), (\"Profit by country\", \"unknown\")])\ndef test_unresolved(db, question, status):\n    result = build_context(db, question)\n    assert result[\"status\"] == status\n    assert result[\"tables\"] == result[\"selected_tables\"] == []\n    assert result[\"joins\"] == []\n\n\ndef test_restricted_question_before_database_access(tmp_path):\n    path = tmp_path / \"not-created.db\"\n    result = build_context(path, \"revenue by customer email\")\n    assert result[\"status\"] == \"restricted\"\n    assert result[\"tables\"] == result[\"joins\"] == []\n    assert result[\"latest_date\"] is None\n    assert not path.exists()\n\n\ndef test_projected_columns_and_sample_bounds(db):\n    result = build_context(db, \"revenue by country and genre\")\n    for table in result[\"tables\"]:\n        names = [column[\"name\"] for column in table[\"columns\"]]\n        assert set(names) == set(ALLOWED[table[\"table\"]])\n        assert len(table[\"sample_rows\"]) <= 3\n        assert all(len(row) == len(names) for row in table[\"sample_rows\"])\n        assert table[\"create_table\"].startswith('CREATE TABLE \"')\n    serialized = json.dumps(result)\n    for name in (\"FirstName\", \"LastName\", \"Email\", \"Phone\", \"BillingAddress\", \"SupportRepId\", \"Composer\", \"Employee\"):\n        assert name not in serialized\n\n\ndef test_sanitized_samples(tmp_path):\n    path = tmp_path / \"sentinel.db\"\n    initialize(path)\n    with closing(sqlite3.connect(path)) as conn:\n        conn.execute(\"UPDATE Customer SET Country=?, Email=? WHERE CustomerId=1\",\n                     (\"PRIVATE_TEXT_SENTINEL\", \"PRIVATE_EMAIL_SENTINEL\"))\n        conn.commit()\n    result = build_context(path, \"revenue by country\")\n    customer = next(table for table in result[\"tables\"] if table[\"table\"] == \"Customer\")\n    assert customer[\"sample_rows\"][0] == [1, \"<redacted>\"]\n    assert \"PRIVATE_TEXT_SENTINEL\" not in json.dumps(result)\n    assert \"PRIVATE_EMAIL_SENTINEL\" not in json.dumps(result)\n",
      "highlight": [
        [
          133,
          136
        ]
      ],
      "goal": "Verify no planted text escapes the returned context",
      "mentor": [
        "Find the authorized customer projection in the returned table list and check its first sampled country value. Also verify neither planted sentinel appears anywhere in serialized output."
      ],
      "check": "What should the first allowed country sample look like?",
      "links": [
        35
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:92"
    },
    {
      "id": 93,
      "title": "Trace actual sample and schema reads to prove selected-only retrieval",
      "phase": "Verify the access boundary",
      "path": "tests/test_context.py",
      "snapshot": "import json\nimport sqlite3\nfrom contextlib import closing\n\nimport pytest\nfrom chinook_gold.database import initialize\nfrom store_sql.database import open_readonly\nfrom schema_link.context import build_context, discover_database, bounded\nfrom schema_link.policy import ALLOWED, MAX_CONTEXT_BYTES\nfrom schema_link.schema import read_columns\nfrom schema_link.selection import connect_roots, parse_selection, TableSelection\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_discovery(db):\n    result = discover_database(db)\n    assert result[\"available_tables\"] == sorted(ALLOWED)\n    assert len(result[\"joins\"]) == 4\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    assert set(result) == {\"available_tables\", \"joins\", \"latest_date\"}\n\n\ndef test_genre_revenue_bridge(db):\n    result = build_context(db, \"Revenue by genres\")\n    assert result[\"status\"] == \"linked\"\n    assert result[\"required_tables\"] == [\"Genre\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert {item[\"id\"] for item in result[\"glossary\"]} == {\"revenue\", \"genre\"}\n\n\ndef test_genre_join_keys(db):\n    result = build_context(db, \"Revenue by genre\")\n    edges = {(j[\"table\"], j[\"column\"], j[\"target\"], j[\"target_column\"])\n             for j in result[\"joins\"]}\n    assert edges == {(\"InvoiceLine\", \"TrackId\", \"Track\", \"TrackId\"),\n                     (\"Track\", \"GenreId\", \"Genre\", \"GenreId\")}\n\n\ndef test_customer_country_bridge(db):\n    result = build_context(db, \"Revenue by country\")\n    assert result[\"required_tables\"] == [\"Customer\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Customer\", \"Invoice\", \"InvoiceLine\"]\n    assert result[\"added_bridges\"] == [\"Invoice\"]\n    assert [t[\"table\"] for t in result[\"tables\"]] == result[\"selected_tables\"]\n\n\ndef test_catalog_tracks_excludes_sales_tables(db):\n    result = build_context(db, \"catalog tracks by genre\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Track\"]\n    assert result[\"added_bridges\"] == []\n    assert all(not name.startswith(\"InvoiceLine.\") for item in result[\"glossary\"]\n               for name in item[\"dependencies\"])\n\n\ndef test_time_context(db):\n    result = build_context(db, \"Revenue by genre in 2025\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Invoice\", \"InvoiceLine\", \"Track\"]\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    active = build_context(db, \"active customers\")\n    assert active[\"selected_tables\"] == [\"Invoice\"]\n    assert \":latest_date\" in active[\"glossary\"][0][\"date_rule\"]\n\n\ndef test_provided_json_adds_bridge(db):\n    result = build_context(db, \"Revenue by genre\", '{\"tables\":[\"InvoiceLine\",\"Genre\"]}')\n    assert result[\"selection_mode\"] == \"provided_json\"\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n\n\n@pytest.mark.parametrize(\"raw\", [\n    \"{\", '{\"tables\":[]}', '{\"tables\":[42]}', '{\"tables\":\"Genre\"}',\n    '{\"tables\":[\"Genre\"],\"sql\":\"SELECT * FROM Customer\"}',\n    '{\"tables\":[\"Genre\",\"Genre\"]}'])\ndef test_invalid_selection_json(raw):\n    with pytest.raises(ValueError):\n        parse_selection(raw)\n\n\n@pytest.mark.parametrize(\"proposed\", [\n    [\"Genre\", \"InvoiceLine\", \"Invented\"], [\"Genre\", \"InvoiceLine\", \"Employee\"],\n    [\"Genre\", \"InvoiceLine\", \"Customer\"], [\"Genre\"]])\ndef test_invalid_semantic_selection(db, proposed):\n    with pytest.raises(ValueError):\n        build_context(db, \"Revenue by genre\", json.dumps({\"tables\": proposed}))\n\n\n@pytest.mark.parametrize(\"question,status\", [(\"Sales by country\", \"clarify\"), (\"Profit by country\", \"unknown\")])\ndef test_unresolved(db, question, status):\n    result = build_context(db, question)\n    assert result[\"status\"] == status\n    assert result[\"tables\"] == result[\"selected_tables\"] == []\n    assert result[\"joins\"] == []\n\n\ndef test_restricted_question_before_database_access(tmp_path):\n    path = tmp_path / \"not-created.db\"\n    result = build_context(path, \"revenue by customer email\")\n    assert result[\"status\"] == \"restricted\"\n    assert result[\"tables\"] == result[\"joins\"] == []\n    assert result[\"latest_date\"] is None\n    assert not path.exists()\n\n\ndef test_projected_columns_and_sample_bounds(db):\n    result = build_context(db, \"revenue by country and genre\")\n    for table in result[\"tables\"]:\n        names = [column[\"name\"] for column in table[\"columns\"]]\n        assert set(names) == set(ALLOWED[table[\"table\"]])\n        assert len(table[\"sample_rows\"]) <= 3\n        assert all(len(row) == len(names) for row in table[\"sample_rows\"])\n        assert table[\"create_table\"].startswith('CREATE TABLE \"')\n    serialized = json.dumps(result)\n    for name in (\"FirstName\", \"LastName\", \"Email\", \"Phone\", \"BillingAddress\", \"SupportRepId\", \"Composer\", \"Employee\"):\n        assert name not in serialized\n\n\ndef test_sanitized_samples(tmp_path):\n    path = tmp_path / \"sentinel.db\"\n    initialize(path)\n    with closing(sqlite3.connect(path)) as conn:\n        conn.execute(\"UPDATE Customer SET Country=?, Email=? WHERE CustomerId=1\",\n                     (\"PRIVATE_TEXT_SENTINEL\", \"PRIVATE_EMAIL_SENTINEL\"))\n        conn.commit()\n    result = build_context(path, \"revenue by country\")\n    customer = next(table for table in result[\"tables\"] if table[\"table\"] == \"Customer\")\n    assert customer[\"sample_rows\"][0] == [1, \"<redacted>\"]\n    assert \"PRIVATE_TEXT_SENTINEL\" not in json.dumps(result)\n    assert \"PRIVATE_EMAIL_SENTINEL\" not in json.dumps(result)\n\n\ndef test_selected_metadata_and_sample_trace(db, monkeypatch):\n    trace = []\n    def traced(path):\n        conn = open_readonly(path)\n        conn.set_trace_callback(trace.append)\n        return conn\n    monkeypatch.setattr(\"schema_link.context.open_readonly\", traced)\n    result = build_context(db, \"revenue by genre\")\n",
      "highlight": [
        [
          139,
          146
        ]
      ],
      "goal": "Trace actual sample and schema reads to prove selected-only retrieval",
      "mentor": [
        "Instrument the real connection in a test without replacing its behavior. SQLite's trace hook records executed statements so we can verify which tables actually supplied sample rows."
      ],
      "check": "Why inspect real executed statements rather than only returned output?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:93"
    },
    {
      "id": 94,
      "title": "Assert sample queries are bounded and exclude unrelated columns",
      "phase": "Verify the access boundary",
      "path": "tests/test_context.py",
      "snapshot": "import json\nimport sqlite3\nfrom contextlib import closing\n\nimport pytest\nfrom chinook_gold.database import initialize\nfrom store_sql.database import open_readonly\nfrom schema_link.context import build_context, discover_database, bounded\nfrom schema_link.policy import ALLOWED, MAX_CONTEXT_BYTES\nfrom schema_link.schema import read_columns\nfrom schema_link.selection import connect_roots, parse_selection, TableSelection\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_discovery(db):\n    result = discover_database(db)\n    assert result[\"available_tables\"] == sorted(ALLOWED)\n    assert len(result[\"joins\"]) == 4\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    assert set(result) == {\"available_tables\", \"joins\", \"latest_date\"}\n\n\ndef test_genre_revenue_bridge(db):\n    result = build_context(db, \"Revenue by genres\")\n    assert result[\"status\"] == \"linked\"\n    assert result[\"required_tables\"] == [\"Genre\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert {item[\"id\"] for item in result[\"glossary\"]} == {\"revenue\", \"genre\"}\n\n\ndef test_genre_join_keys(db):\n    result = build_context(db, \"Revenue by genre\")\n    edges = {(j[\"table\"], j[\"column\"], j[\"target\"], j[\"target_column\"])\n             for j in result[\"joins\"]}\n    assert edges == {(\"InvoiceLine\", \"TrackId\", \"Track\", \"TrackId\"),\n                     (\"Track\", \"GenreId\", \"Genre\", \"GenreId\")}\n\n\ndef test_customer_country_bridge(db):\n    result = build_context(db, \"Revenue by country\")\n    assert result[\"required_tables\"] == [\"Customer\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Customer\", \"Invoice\", \"InvoiceLine\"]\n    assert result[\"added_bridges\"] == [\"Invoice\"]\n    assert [t[\"table\"] for t in result[\"tables\"]] == result[\"selected_tables\"]\n\n\ndef test_catalog_tracks_excludes_sales_tables(db):\n    result = build_context(db, \"catalog tracks by genre\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Track\"]\n    assert result[\"added_bridges\"] == []\n    assert all(not name.startswith(\"InvoiceLine.\") for item in result[\"glossary\"]\n               for name in item[\"dependencies\"])\n\n\ndef test_time_context(db):\n    result = build_context(db, \"Revenue by genre in 2025\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Invoice\", \"InvoiceLine\", \"Track\"]\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    active = build_context(db, \"active customers\")\n    assert active[\"selected_tables\"] == [\"Invoice\"]\n    assert \":latest_date\" in active[\"glossary\"][0][\"date_rule\"]\n\n\ndef test_provided_json_adds_bridge(db):\n    result = build_context(db, \"Revenue by genre\", '{\"tables\":[\"InvoiceLine\",\"Genre\"]}')\n    assert result[\"selection_mode\"] == \"provided_json\"\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n\n\n@pytest.mark.parametrize(\"raw\", [\n    \"{\", '{\"tables\":[]}', '{\"tables\":[42]}', '{\"tables\":\"Genre\"}',\n    '{\"tables\":[\"Genre\"],\"sql\":\"SELECT * FROM Customer\"}',\n    '{\"tables\":[\"Genre\",\"Genre\"]}'])\ndef test_invalid_selection_json(raw):\n    with pytest.raises(ValueError):\n        parse_selection(raw)\n\n\n@pytest.mark.parametrize(\"proposed\", [\n    [\"Genre\", \"InvoiceLine\", \"Invented\"], [\"Genre\", \"InvoiceLine\", \"Employee\"],\n    [\"Genre\", \"InvoiceLine\", \"Customer\"], [\"Genre\"]])\ndef test_invalid_semantic_selection(db, proposed):\n    with pytest.raises(ValueError):\n        build_context(db, \"Revenue by genre\", json.dumps({\"tables\": proposed}))\n\n\n@pytest.mark.parametrize(\"question,status\", [(\"Sales by country\", \"clarify\"), (\"Profit by country\", \"unknown\")])\ndef test_unresolved(db, question, status):\n    result = build_context(db, question)\n    assert result[\"status\"] == status\n    assert result[\"tables\"] == result[\"selected_tables\"] == []\n    assert result[\"joins\"] == []\n\n\ndef test_restricted_question_before_database_access(tmp_path):\n    path = tmp_path / \"not-created.db\"\n    result = build_context(path, \"revenue by customer email\")\n    assert result[\"status\"] == \"restricted\"\n    assert result[\"tables\"] == result[\"joins\"] == []\n    assert result[\"latest_date\"] is None\n    assert not path.exists()\n\n\ndef test_projected_columns_and_sample_bounds(db):\n    result = build_context(db, \"revenue by country and genre\")\n    for table in result[\"tables\"]:\n        names = [column[\"name\"] for column in table[\"columns\"]]\n        assert set(names) == set(ALLOWED[table[\"table\"]])\n        assert len(table[\"sample_rows\"]) <= 3\n        assert all(len(row) == len(names) for row in table[\"sample_rows\"])\n        assert table[\"create_table\"].startswith('CREATE TABLE \"')\n    serialized = json.dumps(result)\n    for name in (\"FirstName\", \"LastName\", \"Email\", \"Phone\", \"BillingAddress\", \"SupportRepId\", \"Composer\", \"Employee\"):\n        assert name not in serialized\n\n\ndef test_sanitized_samples(tmp_path):\n    path = tmp_path / \"sentinel.db\"\n    initialize(path)\n    with closing(sqlite3.connect(path)) as conn:\n        conn.execute(\"UPDATE Customer SET Country=?, Email=? WHERE CustomerId=1\",\n                     (\"PRIVATE_TEXT_SENTINEL\", \"PRIVATE_EMAIL_SENTINEL\"))\n        conn.commit()\n    result = build_context(path, \"revenue by country\")\n    customer = next(table for table in result[\"tables\"] if table[\"table\"] == \"Customer\")\n    assert customer[\"sample_rows\"][0] == [1, \"<redacted>\"]\n    assert \"PRIVATE_TEXT_SENTINEL\" not in json.dumps(result)\n    assert \"PRIVATE_EMAIL_SENTINEL\" not in json.dumps(result)\n\n\ndef test_selected_metadata_and_sample_trace(db, monkeypatch):\n    trace = []\n    def traced(path):\n        conn = open_readonly(path)\n        conn.set_trace_callback(trace.append)\n        return conn\n    monkeypatch.setattr(\"schema_link.context.open_readonly\", traced)\n    result = build_context(db, \"revenue by genre\")\n    samples = [sql for sql in trace if sql.startswith('SELECT \"') and \" LIMIT \" in sql]\n    assert len(samples) == 3\n    assert all(any(f'FROM \"{t}\"' in sql for t in result[\"selected_tables\"]) for sql in samples)\n    assert all(\"LIMIT 3\" in sql and \"*\" not in sql for sql in samples)\n    metadata = [sql for sql in trace if \"FROM pragma_table_info(\" in sql]\n    assert len(metadata) == 3\n    assert all(any(f\"pragma_table_info('{t}')\" in sql for t in result[\"selected_tables\"]) for sql in metadata)\n",
      "highlight": [
        [
          147,
          153
        ]
      ],
      "goal": "Assert sample queries are bounded and exclude unrelated columns",
      "mentor": [
        "Filter traced SELECT statements by their explicit quoted projection and row limit. Ensure exactly the selected tables are sampled and that column metadata is fetched only for those tables."
      ],
      "check": "Which three table sample queries must execute for the genre case?",
      "links": [
        37,
        28
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:94"
    },
    {
      "id": 95,
      "title": "Reject a missing required table in the actual database",
      "phase": "Verify the access boundary",
      "path": "tests/test_context.py",
      "snapshot": "import json\nimport sqlite3\nfrom contextlib import closing\n\nimport pytest\nfrom chinook_gold.database import initialize\nfrom store_sql.database import open_readonly\nfrom schema_link.context import build_context, discover_database, bounded\nfrom schema_link.policy import ALLOWED, MAX_CONTEXT_BYTES\nfrom schema_link.schema import read_columns\nfrom schema_link.selection import connect_roots, parse_selection, TableSelection\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_discovery(db):\n    result = discover_database(db)\n    assert result[\"available_tables\"] == sorted(ALLOWED)\n    assert len(result[\"joins\"]) == 4\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    assert set(result) == {\"available_tables\", \"joins\", \"latest_date\"}\n\n\ndef test_genre_revenue_bridge(db):\n    result = build_context(db, \"Revenue by genres\")\n    assert result[\"status\"] == \"linked\"\n    assert result[\"required_tables\"] == [\"Genre\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert {item[\"id\"] for item in result[\"glossary\"]} == {\"revenue\", \"genre\"}\n\n\ndef test_genre_join_keys(db):\n    result = build_context(db, \"Revenue by genre\")\n    edges = {(j[\"table\"], j[\"column\"], j[\"target\"], j[\"target_column\"])\n             for j in result[\"joins\"]}\n    assert edges == {(\"InvoiceLine\", \"TrackId\", \"Track\", \"TrackId\"),\n                     (\"Track\", \"GenreId\", \"Genre\", \"GenreId\")}\n\n\ndef test_customer_country_bridge(db):\n    result = build_context(db, \"Revenue by country\")\n    assert result[\"required_tables\"] == [\"Customer\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Customer\", \"Invoice\", \"InvoiceLine\"]\n    assert result[\"added_bridges\"] == [\"Invoice\"]\n    assert [t[\"table\"] for t in result[\"tables\"]] == result[\"selected_tables\"]\n\n\ndef test_catalog_tracks_excludes_sales_tables(db):\n    result = build_context(db, \"catalog tracks by genre\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Track\"]\n    assert result[\"added_bridges\"] == []\n    assert all(not name.startswith(\"InvoiceLine.\") for item in result[\"glossary\"]\n               for name in item[\"dependencies\"])\n\n\ndef test_time_context(db):\n    result = build_context(db, \"Revenue by genre in 2025\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Invoice\", \"InvoiceLine\", \"Track\"]\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    active = build_context(db, \"active customers\")\n    assert active[\"selected_tables\"] == [\"Invoice\"]\n    assert \":latest_date\" in active[\"glossary\"][0][\"date_rule\"]\n\n\ndef test_provided_json_adds_bridge(db):\n    result = build_context(db, \"Revenue by genre\", '{\"tables\":[\"InvoiceLine\",\"Genre\"]}')\n    assert result[\"selection_mode\"] == \"provided_json\"\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n\n\n@pytest.mark.parametrize(\"raw\", [\n    \"{\", '{\"tables\":[]}', '{\"tables\":[42]}', '{\"tables\":\"Genre\"}',\n    '{\"tables\":[\"Genre\"],\"sql\":\"SELECT * FROM Customer\"}',\n    '{\"tables\":[\"Genre\",\"Genre\"]}'])\ndef test_invalid_selection_json(raw):\n    with pytest.raises(ValueError):\n        parse_selection(raw)\n\n\n@pytest.mark.parametrize(\"proposed\", [\n    [\"Genre\", \"InvoiceLine\", \"Invented\"], [\"Genre\", \"InvoiceLine\", \"Employee\"],\n    [\"Genre\", \"InvoiceLine\", \"Customer\"], [\"Genre\"]])\ndef test_invalid_semantic_selection(db, proposed):\n    with pytest.raises(ValueError):\n        build_context(db, \"Revenue by genre\", json.dumps({\"tables\": proposed}))\n\n\n@pytest.mark.parametrize(\"question,status\", [(\"Sales by country\", \"clarify\"), (\"Profit by country\", \"unknown\")])\ndef test_unresolved(db, question, status):\n    result = build_context(db, question)\n    assert result[\"status\"] == status\n    assert result[\"tables\"] == result[\"selected_tables\"] == []\n    assert result[\"joins\"] == []\n\n\ndef test_restricted_question_before_database_access(tmp_path):\n    path = tmp_path / \"not-created.db\"\n    result = build_context(path, \"revenue by customer email\")\n    assert result[\"status\"] == \"restricted\"\n    assert result[\"tables\"] == result[\"joins\"] == []\n    assert result[\"latest_date\"] is None\n    assert not path.exists()\n\n\ndef test_projected_columns_and_sample_bounds(db):\n    result = build_context(db, \"revenue by country and genre\")\n    for table in result[\"tables\"]:\n        names = [column[\"name\"] for column in table[\"columns\"]]\n        assert set(names) == set(ALLOWED[table[\"table\"]])\n        assert len(table[\"sample_rows\"]) <= 3\n        assert all(len(row) == len(names) for row in table[\"sample_rows\"])\n        assert table[\"create_table\"].startswith('CREATE TABLE \"')\n    serialized = json.dumps(result)\n    for name in (\"FirstName\", \"LastName\", \"Email\", \"Phone\", \"BillingAddress\", \"SupportRepId\", \"Composer\", \"Employee\"):\n        assert name not in serialized\n\n\ndef test_sanitized_samples(tmp_path):\n    path = tmp_path / \"sentinel.db\"\n    initialize(path)\n    with closing(sqlite3.connect(path)) as conn:\n        conn.execute(\"UPDATE Customer SET Country=?, Email=? WHERE CustomerId=1\",\n                     (\"PRIVATE_TEXT_SENTINEL\", \"PRIVATE_EMAIL_SENTINEL\"))\n        conn.commit()\n    result = build_context(path, \"revenue by country\")\n    customer = next(table for table in result[\"tables\"] if table[\"table\"] == \"Customer\")\n    assert customer[\"sample_rows\"][0] == [1, \"<redacted>\"]\n    assert \"PRIVATE_TEXT_SENTINEL\" not in json.dumps(result)\n    assert \"PRIVATE_EMAIL_SENTINEL\" not in json.dumps(result)\n\n\ndef test_selected_metadata_and_sample_trace(db, monkeypatch):\n    trace = []\n    def traced(path):\n        conn = open_readonly(path)\n        conn.set_trace_callback(trace.append)\n        return conn\n    monkeypatch.setattr(\"schema_link.context.open_readonly\", traced)\n    result = build_context(db, \"revenue by genre\")\n    samples = [sql for sql in trace if sql.startswith('SELECT \"') and \" LIMIT \" in sql]\n    assert len(samples) == 3\n    assert all(any(f'FROM \"{t}\"' in sql for t in result[\"selected_tables\"]) for sql in samples)\n    assert all(\"LIMIT 3\" in sql and \"*\" not in sql for sql in samples)\n    metadata = [sql for sql in trace if \"FROM pragma_table_info(\" in sql]\n    assert len(metadata) == 3\n    assert all(any(f\"pragma_table_info('{t}')\" in sql for t in result[\"selected_tables\"]) for sql in metadata)\n\n\ndef test_missing_required_table(tmp_path):\n    path = tmp_path / \"missing-genre.db\"\n    initialize(path)\n    with closing(sqlite3.connect(path)) as conn:\n        conn.execute(\"DROP TABLE Genre\")\n        conn.commit()\n    with pytest.raises(ValueError, match=\"missing or unauthorized\"):\n        build_context(path, \"revenue by genre\")\n",
      "highlight": [
        [
          156,
          163
        ]
      ],
      "goal": "Reject a missing required table in the actual database",
      "mentor": [
        "Create a separate official fixture and deliberately remove Genre before running the genre revenue linker. A required table can be absent even when it is present in the policy."
      ],
      "check": "Does membership in the allowlist prove a table actually exists?",
      "links": [
        52
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:95"
    },
    {
      "id": 96,
      "title": "Reject a disconnected authorized graph instead of guessing joins",
      "phase": "Verify the access boundary",
      "path": "tests/test_context.py",
      "snapshot": "import json\nimport sqlite3\nfrom contextlib import closing\n\nimport pytest\nfrom chinook_gold.database import initialize\nfrom store_sql.database import open_readonly\nfrom schema_link.context import build_context, discover_database, bounded\nfrom schema_link.policy import ALLOWED, MAX_CONTEXT_BYTES\nfrom schema_link.schema import read_columns\nfrom schema_link.selection import connect_roots, parse_selection, TableSelection\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_discovery(db):\n    result = discover_database(db)\n    assert result[\"available_tables\"] == sorted(ALLOWED)\n    assert len(result[\"joins\"]) == 4\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    assert set(result) == {\"available_tables\", \"joins\", \"latest_date\"}\n\n\ndef test_genre_revenue_bridge(db):\n    result = build_context(db, \"Revenue by genres\")\n    assert result[\"status\"] == \"linked\"\n    assert result[\"required_tables\"] == [\"Genre\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert {item[\"id\"] for item in result[\"glossary\"]} == {\"revenue\", \"genre\"}\n\n\ndef test_genre_join_keys(db):\n    result = build_context(db, \"Revenue by genre\")\n    edges = {(j[\"table\"], j[\"column\"], j[\"target\"], j[\"target_column\"])\n             for j in result[\"joins\"]}\n    assert edges == {(\"InvoiceLine\", \"TrackId\", \"Track\", \"TrackId\"),\n                     (\"Track\", \"GenreId\", \"Genre\", \"GenreId\")}\n\n\ndef test_customer_country_bridge(db):\n    result = build_context(db, \"Revenue by country\")\n    assert result[\"required_tables\"] == [\"Customer\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Customer\", \"Invoice\", \"InvoiceLine\"]\n    assert result[\"added_bridges\"] == [\"Invoice\"]\n    assert [t[\"table\"] for t in result[\"tables\"]] == result[\"selected_tables\"]\n\n\ndef test_catalog_tracks_excludes_sales_tables(db):\n    result = build_context(db, \"catalog tracks by genre\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Track\"]\n    assert result[\"added_bridges\"] == []\n    assert all(not name.startswith(\"InvoiceLine.\") for item in result[\"glossary\"]\n               for name in item[\"dependencies\"])\n\n\ndef test_time_context(db):\n    result = build_context(db, \"Revenue by genre in 2025\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Invoice\", \"InvoiceLine\", \"Track\"]\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    active = build_context(db, \"active customers\")\n    assert active[\"selected_tables\"] == [\"Invoice\"]\n    assert \":latest_date\" in active[\"glossary\"][0][\"date_rule\"]\n\n\ndef test_provided_json_adds_bridge(db):\n    result = build_context(db, \"Revenue by genre\", '{\"tables\":[\"InvoiceLine\",\"Genre\"]}')\n    assert result[\"selection_mode\"] == \"provided_json\"\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n\n\n@pytest.mark.parametrize(\"raw\", [\n    \"{\", '{\"tables\":[]}', '{\"tables\":[42]}', '{\"tables\":\"Genre\"}',\n    '{\"tables\":[\"Genre\"],\"sql\":\"SELECT * FROM Customer\"}',\n    '{\"tables\":[\"Genre\",\"Genre\"]}'])\ndef test_invalid_selection_json(raw):\n    with pytest.raises(ValueError):\n        parse_selection(raw)\n\n\n@pytest.mark.parametrize(\"proposed\", [\n    [\"Genre\", \"InvoiceLine\", \"Invented\"], [\"Genre\", \"InvoiceLine\", \"Employee\"],\n    [\"Genre\", \"InvoiceLine\", \"Customer\"], [\"Genre\"]])\ndef test_invalid_semantic_selection(db, proposed):\n    with pytest.raises(ValueError):\n        build_context(db, \"Revenue by genre\", json.dumps({\"tables\": proposed}))\n\n\n@pytest.mark.parametrize(\"question,status\", [(\"Sales by country\", \"clarify\"), (\"Profit by country\", \"unknown\")])\ndef test_unresolved(db, question, status):\n    result = build_context(db, question)\n    assert result[\"status\"] == status\n    assert result[\"tables\"] == result[\"selected_tables\"] == []\n    assert result[\"joins\"] == []\n\n\ndef test_restricted_question_before_database_access(tmp_path):\n    path = tmp_path / \"not-created.db\"\n    result = build_context(path, \"revenue by customer email\")\n    assert result[\"status\"] == \"restricted\"\n    assert result[\"tables\"] == result[\"joins\"] == []\n    assert result[\"latest_date\"] is None\n    assert not path.exists()\n\n\ndef test_projected_columns_and_sample_bounds(db):\n    result = build_context(db, \"revenue by country and genre\")\n    for table in result[\"tables\"]:\n        names = [column[\"name\"] for column in table[\"columns\"]]\n        assert set(names) == set(ALLOWED[table[\"table\"]])\n        assert len(table[\"sample_rows\"]) <= 3\n        assert all(len(row) == len(names) for row in table[\"sample_rows\"])\n        assert table[\"create_table\"].startswith('CREATE TABLE \"')\n    serialized = json.dumps(result)\n    for name in (\"FirstName\", \"LastName\", \"Email\", \"Phone\", \"BillingAddress\", \"SupportRepId\", \"Composer\", \"Employee\"):\n        assert name not in serialized\n\n\ndef test_sanitized_samples(tmp_path):\n    path = tmp_path / \"sentinel.db\"\n    initialize(path)\n    with closing(sqlite3.connect(path)) as conn:\n        conn.execute(\"UPDATE Customer SET Country=?, Email=? WHERE CustomerId=1\",\n                     (\"PRIVATE_TEXT_SENTINEL\", \"PRIVATE_EMAIL_SENTINEL\"))\n        conn.commit()\n    result = build_context(path, \"revenue by country\")\n    customer = next(table for table in result[\"tables\"] if table[\"table\"] == \"Customer\")\n    assert customer[\"sample_rows\"][0] == [1, \"<redacted>\"]\n    assert \"PRIVATE_TEXT_SENTINEL\" not in json.dumps(result)\n    assert \"PRIVATE_EMAIL_SENTINEL\" not in json.dumps(result)\n\n\ndef test_selected_metadata_and_sample_trace(db, monkeypatch):\n    trace = []\n    def traced(path):\n        conn = open_readonly(path)\n        conn.set_trace_callback(trace.append)\n        return conn\n    monkeypatch.setattr(\"schema_link.context.open_readonly\", traced)\n    result = build_context(db, \"revenue by genre\")\n    samples = [sql for sql in trace if sql.startswith('SELECT \"') and \" LIMIT \" in sql]\n    assert len(samples) == 3\n    assert all(any(f'FROM \"{t}\"' in sql for t in result[\"selected_tables\"]) for sql in samples)\n    assert all(\"LIMIT 3\" in sql and \"*\" not in sql for sql in samples)\n    metadata = [sql for sql in trace if \"FROM pragma_table_info(\" in sql]\n    assert len(metadata) == 3\n    assert all(any(f\"pragma_table_info('{t}')\" in sql for t in result[\"selected_tables\"]) for sql in metadata)\n\n\ndef test_missing_required_table(tmp_path):\n    path = tmp_path / \"missing-genre.db\"\n    initialize(path)\n    with closing(sqlite3.connect(path)) as conn:\n        conn.execute(\"DROP TABLE Genre\")\n        conn.commit()\n    with pytest.raises(ValueError, match=\"missing or unauthorized\"):\n        build_context(path, \"revenue by genre\")\n\n\ndef test_disconnected_graph():\n    with pytest.raises(ValueError, match=\"No authorized join path\"):\n        connect_roots({\"Genre\", \"InvoiceLine\"}, [\"Genre\", \"InvoiceLine\"], [])\n",
      "highlight": [
        [
          166,
          168
        ]
      ],
      "goal": "Reject a disconnected authorized graph instead of guessing joins",
      "mentor": [
        "A set of required approved tables may still have no authorized path between them. Exercise the graph helper with disconnected nodes and confirm it fails rather than inventing relationships."
      ],
      "check": "Can the graph algorithm create a foreign key absent from metadata?",
      "links": [
        50
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:96"
    },
    {
      "id": 97,
      "title": "Verify input and output byte limits",
      "phase": "Verify the access boundary",
      "path": "tests/test_context.py",
      "snapshot": "import json\nimport sqlite3\nfrom contextlib import closing\n\nimport pytest\nfrom chinook_gold.database import initialize\nfrom store_sql.database import open_readonly\nfrom schema_link.context import build_context, discover_database, bounded\nfrom schema_link.policy import ALLOWED, MAX_CONTEXT_BYTES\nfrom schema_link.schema import read_columns\nfrom schema_link.selection import connect_roots, parse_selection, TableSelection\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_discovery(db):\n    result = discover_database(db)\n    assert result[\"available_tables\"] == sorted(ALLOWED)\n    assert len(result[\"joins\"]) == 4\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    assert set(result) == {\"available_tables\", \"joins\", \"latest_date\"}\n\n\ndef test_genre_revenue_bridge(db):\n    result = build_context(db, \"Revenue by genres\")\n    assert result[\"status\"] == \"linked\"\n    assert result[\"required_tables\"] == [\"Genre\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert {item[\"id\"] for item in result[\"glossary\"]} == {\"revenue\", \"genre\"}\n\n\ndef test_genre_join_keys(db):\n    result = build_context(db, \"Revenue by genre\")\n    edges = {(j[\"table\"], j[\"column\"], j[\"target\"], j[\"target_column\"])\n             for j in result[\"joins\"]}\n    assert edges == {(\"InvoiceLine\", \"TrackId\", \"Track\", \"TrackId\"),\n                     (\"Track\", \"GenreId\", \"Genre\", \"GenreId\")}\n\n\ndef test_customer_country_bridge(db):\n    result = build_context(db, \"Revenue by country\")\n    assert result[\"required_tables\"] == [\"Customer\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Customer\", \"Invoice\", \"InvoiceLine\"]\n    assert result[\"added_bridges\"] == [\"Invoice\"]\n    assert [t[\"table\"] for t in result[\"tables\"]] == result[\"selected_tables\"]\n\n\ndef test_catalog_tracks_excludes_sales_tables(db):\n    result = build_context(db, \"catalog tracks by genre\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Track\"]\n    assert result[\"added_bridges\"] == []\n    assert all(not name.startswith(\"InvoiceLine.\") for item in result[\"glossary\"]\n               for name in item[\"dependencies\"])\n\n\ndef test_time_context(db):\n    result = build_context(db, \"Revenue by genre in 2025\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Invoice\", \"InvoiceLine\", \"Track\"]\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    active = build_context(db, \"active customers\")\n    assert active[\"selected_tables\"] == [\"Invoice\"]\n    assert \":latest_date\" in active[\"glossary\"][0][\"date_rule\"]\n\n\ndef test_provided_json_adds_bridge(db):\n    result = build_context(db, \"Revenue by genre\", '{\"tables\":[\"InvoiceLine\",\"Genre\"]}')\n    assert result[\"selection_mode\"] == \"provided_json\"\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n\n\n@pytest.mark.parametrize(\"raw\", [\n    \"{\", '{\"tables\":[]}', '{\"tables\":[42]}', '{\"tables\":\"Genre\"}',\n    '{\"tables\":[\"Genre\"],\"sql\":\"SELECT * FROM Customer\"}',\n    '{\"tables\":[\"Genre\",\"Genre\"]}'])\ndef test_invalid_selection_json(raw):\n    with pytest.raises(ValueError):\n        parse_selection(raw)\n\n\n@pytest.mark.parametrize(\"proposed\", [\n    [\"Genre\", \"InvoiceLine\", \"Invented\"], [\"Genre\", \"InvoiceLine\", \"Employee\"],\n    [\"Genre\", \"InvoiceLine\", \"Customer\"], [\"Genre\"]])\ndef test_invalid_semantic_selection(db, proposed):\n    with pytest.raises(ValueError):\n        build_context(db, \"Revenue by genre\", json.dumps({\"tables\": proposed}))\n\n\n@pytest.mark.parametrize(\"question,status\", [(\"Sales by country\", \"clarify\"), (\"Profit by country\", \"unknown\")])\ndef test_unresolved(db, question, status):\n    result = build_context(db, question)\n    assert result[\"status\"] == status\n    assert result[\"tables\"] == result[\"selected_tables\"] == []\n    assert result[\"joins\"] == []\n\n\ndef test_restricted_question_before_database_access(tmp_path):\n    path = tmp_path / \"not-created.db\"\n    result = build_context(path, \"revenue by customer email\")\n    assert result[\"status\"] == \"restricted\"\n    assert result[\"tables\"] == result[\"joins\"] == []\n    assert result[\"latest_date\"] is None\n    assert not path.exists()\n\n\ndef test_projected_columns_and_sample_bounds(db):\n    result = build_context(db, \"revenue by country and genre\")\n    for table in result[\"tables\"]:\n        names = [column[\"name\"] for column in table[\"columns\"]]\n        assert set(names) == set(ALLOWED[table[\"table\"]])\n        assert len(table[\"sample_rows\"]) <= 3\n        assert all(len(row) == len(names) for row in table[\"sample_rows\"])\n        assert table[\"create_table\"].startswith('CREATE TABLE \"')\n    serialized = json.dumps(result)\n    for name in (\"FirstName\", \"LastName\", \"Email\", \"Phone\", \"BillingAddress\", \"SupportRepId\", \"Composer\", \"Employee\"):\n        assert name not in serialized\n\n\ndef test_sanitized_samples(tmp_path):\n    path = tmp_path / \"sentinel.db\"\n    initialize(path)\n    with closing(sqlite3.connect(path)) as conn:\n        conn.execute(\"UPDATE Customer SET Country=?, Email=? WHERE CustomerId=1\",\n                     (\"PRIVATE_TEXT_SENTINEL\", \"PRIVATE_EMAIL_SENTINEL\"))\n        conn.commit()\n    result = build_context(path, \"revenue by country\")\n    customer = next(table for table in result[\"tables\"] if table[\"table\"] == \"Customer\")\n    assert customer[\"sample_rows\"][0] == [1, \"<redacted>\"]\n    assert \"PRIVATE_TEXT_SENTINEL\" not in json.dumps(result)\n    assert \"PRIVATE_EMAIL_SENTINEL\" not in json.dumps(result)\n\n\ndef test_selected_metadata_and_sample_trace(db, monkeypatch):\n    trace = []\n    def traced(path):\n        conn = open_readonly(path)\n        conn.set_trace_callback(trace.append)\n        return conn\n    monkeypatch.setattr(\"schema_link.context.open_readonly\", traced)\n    result = build_context(db, \"revenue by genre\")\n    samples = [sql for sql in trace if sql.startswith('SELECT \"') and \" LIMIT \" in sql]\n    assert len(samples) == 3\n    assert all(any(f'FROM \"{t}\"' in sql for t in result[\"selected_tables\"]) for sql in samples)\n    assert all(\"LIMIT 3\" in sql and \"*\" not in sql for sql in samples)\n    metadata = [sql for sql in trace if \"FROM pragma_table_info(\" in sql]\n    assert len(metadata) == 3\n    assert all(any(f\"pragma_table_info('{t}')\" in sql for t in result[\"selected_tables\"]) for sql in metadata)\n\n\ndef test_missing_required_table(tmp_path):\n    path = tmp_path / \"missing-genre.db\"\n    initialize(path)\n    with closing(sqlite3.connect(path)) as conn:\n        conn.execute(\"DROP TABLE Genre\")\n        conn.commit()\n    with pytest.raises(ValueError, match=\"missing or unauthorized\"):\n        build_context(path, \"revenue by genre\")\n\n\ndef test_disconnected_graph():\n    with pytest.raises(ValueError, match=\"No authorized join path\"):\n        connect_roots({\"Genre\", \"InvoiceLine\"}, [\"Genre\", \"InvoiceLine\"], [])\n\n\ndef test_context_limits(db):\n    with pytest.raises(ValueError, match=\"byte limit\"):\n        build_context(db, \"revenue \" + \"x\" * 500)\n    with pytest.raises(ValueError, match=\"byte limit\"):\n        parse_selection(\" \" * 513)\n    with pytest.raises(ValueError, match=\"byte limit\"):\n        bounded({\"text\": \"x\" * MAX_CONTEXT_BYTES})\n",
      "highlight": [
        [
          171,
          177
        ]
      ],
      "goal": "Verify input and output byte limits",
      "mentor": [
        "Bound not only the number of rows but also question size, candidate JSON size and final serialized content. Oversized values should fail even if they contain otherwise valid text."
      ],
      "check": "Why use UTF-8 byte length for bounds?",
      "links": [
        59
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:97"
    },
    {
      "id": 98,
      "title": "Check unchanged database bytes and forbidden writes",
      "phase": "Verify the access boundary",
      "path": "tests/test_context.py",
      "snapshot": "import json\nimport sqlite3\nfrom contextlib import closing\n\nimport pytest\nfrom chinook_gold.database import initialize\nfrom store_sql.database import open_readonly\nfrom schema_link.context import build_context, discover_database, bounded\nfrom schema_link.policy import ALLOWED, MAX_CONTEXT_BYTES\nfrom schema_link.schema import read_columns\nfrom schema_link.selection import connect_roots, parse_selection, TableSelection\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_discovery(db):\n    result = discover_database(db)\n    assert result[\"available_tables\"] == sorted(ALLOWED)\n    assert len(result[\"joins\"]) == 4\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    assert set(result) == {\"available_tables\", \"joins\", \"latest_date\"}\n\n\ndef test_genre_revenue_bridge(db):\n    result = build_context(db, \"Revenue by genres\")\n    assert result[\"status\"] == \"linked\"\n    assert result[\"required_tables\"] == [\"Genre\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert {item[\"id\"] for item in result[\"glossary\"]} == {\"revenue\", \"genre\"}\n\n\ndef test_genre_join_keys(db):\n    result = build_context(db, \"Revenue by genre\")\n    edges = {(j[\"table\"], j[\"column\"], j[\"target\"], j[\"target_column\"])\n             for j in result[\"joins\"]}\n    assert edges == {(\"InvoiceLine\", \"TrackId\", \"Track\", \"TrackId\"),\n                     (\"Track\", \"GenreId\", \"Genre\", \"GenreId\")}\n\n\ndef test_customer_country_bridge(db):\n    result = build_context(db, \"Revenue by country\")\n    assert result[\"required_tables\"] == [\"Customer\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Customer\", \"Invoice\", \"InvoiceLine\"]\n    assert result[\"added_bridges\"] == [\"Invoice\"]\n    assert [t[\"table\"] for t in result[\"tables\"]] == result[\"selected_tables\"]\n\n\ndef test_catalog_tracks_excludes_sales_tables(db):\n    result = build_context(db, \"catalog tracks by genre\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Track\"]\n    assert result[\"added_bridges\"] == []\n    assert all(not name.startswith(\"InvoiceLine.\") for item in result[\"glossary\"]\n               for name in item[\"dependencies\"])\n\n\ndef test_time_context(db):\n    result = build_context(db, \"Revenue by genre in 2025\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Invoice\", \"InvoiceLine\", \"Track\"]\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    active = build_context(db, \"active customers\")\n    assert active[\"selected_tables\"] == [\"Invoice\"]\n    assert \":latest_date\" in active[\"glossary\"][0][\"date_rule\"]\n\n\ndef test_provided_json_adds_bridge(db):\n    result = build_context(db, \"Revenue by genre\", '{\"tables\":[\"InvoiceLine\",\"Genre\"]}')\n    assert result[\"selection_mode\"] == \"provided_json\"\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n\n\n@pytest.mark.parametrize(\"raw\", [\n    \"{\", '{\"tables\":[]}', '{\"tables\":[42]}', '{\"tables\":\"Genre\"}',\n    '{\"tables\":[\"Genre\"],\"sql\":\"SELECT * FROM Customer\"}',\n    '{\"tables\":[\"Genre\",\"Genre\"]}'])\ndef test_invalid_selection_json(raw):\n    with pytest.raises(ValueError):\n        parse_selection(raw)\n\n\n@pytest.mark.parametrize(\"proposed\", [\n    [\"Genre\", \"InvoiceLine\", \"Invented\"], [\"Genre\", \"InvoiceLine\", \"Employee\"],\n    [\"Genre\", \"InvoiceLine\", \"Customer\"], [\"Genre\"]])\ndef test_invalid_semantic_selection(db, proposed):\n    with pytest.raises(ValueError):\n        build_context(db, \"Revenue by genre\", json.dumps({\"tables\": proposed}))\n\n\n@pytest.mark.parametrize(\"question,status\", [(\"Sales by country\", \"clarify\"), (\"Profit by country\", \"unknown\")])\ndef test_unresolved(db, question, status):\n    result = build_context(db, question)\n    assert result[\"status\"] == status\n    assert result[\"tables\"] == result[\"selected_tables\"] == []\n    assert result[\"joins\"] == []\n\n\ndef test_restricted_question_before_database_access(tmp_path):\n    path = tmp_path / \"not-created.db\"\n    result = build_context(path, \"revenue by customer email\")\n    assert result[\"status\"] == \"restricted\"\n    assert result[\"tables\"] == result[\"joins\"] == []\n    assert result[\"latest_date\"] is None\n    assert not path.exists()\n\n\ndef test_projected_columns_and_sample_bounds(db):\n    result = build_context(db, \"revenue by country and genre\")\n    for table in result[\"tables\"]:\n        names = [column[\"name\"] for column in table[\"columns\"]]\n        assert set(names) == set(ALLOWED[table[\"table\"]])\n        assert len(table[\"sample_rows\"]) <= 3\n        assert all(len(row) == len(names) for row in table[\"sample_rows\"])\n        assert table[\"create_table\"].startswith('CREATE TABLE \"')\n    serialized = json.dumps(result)\n    for name in (\"FirstName\", \"LastName\", \"Email\", \"Phone\", \"BillingAddress\", \"SupportRepId\", \"Composer\", \"Employee\"):\n        assert name not in serialized\n\n\ndef test_sanitized_samples(tmp_path):\n    path = tmp_path / \"sentinel.db\"\n    initialize(path)\n    with closing(sqlite3.connect(path)) as conn:\n        conn.execute(\"UPDATE Customer SET Country=?, Email=? WHERE CustomerId=1\",\n                     (\"PRIVATE_TEXT_SENTINEL\", \"PRIVATE_EMAIL_SENTINEL\"))\n        conn.commit()\n    result = build_context(path, \"revenue by country\")\n    customer = next(table for table in result[\"tables\"] if table[\"table\"] == \"Customer\")\n    assert customer[\"sample_rows\"][0] == [1, \"<redacted>\"]\n    assert \"PRIVATE_TEXT_SENTINEL\" not in json.dumps(result)\n    assert \"PRIVATE_EMAIL_SENTINEL\" not in json.dumps(result)\n\n\ndef test_selected_metadata_and_sample_trace(db, monkeypatch):\n    trace = []\n    def traced(path):\n        conn = open_readonly(path)\n        conn.set_trace_callback(trace.append)\n        return conn\n    monkeypatch.setattr(\"schema_link.context.open_readonly\", traced)\n    result = build_context(db, \"revenue by genre\")\n    samples = [sql for sql in trace if sql.startswith('SELECT \"') and \" LIMIT \" in sql]\n    assert len(samples) == 3\n    assert all(any(f'FROM \"{t}\"' in sql for t in result[\"selected_tables\"]) for sql in samples)\n    assert all(\"LIMIT 3\" in sql and \"*\" not in sql for sql in samples)\n    metadata = [sql for sql in trace if \"FROM pragma_table_info(\" in sql]\n    assert len(metadata) == 3\n    assert all(any(f\"pragma_table_info('{t}')\" in sql for t in result[\"selected_tables\"]) for sql in metadata)\n\n\ndef test_missing_required_table(tmp_path):\n    path = tmp_path / \"missing-genre.db\"\n    initialize(path)\n    with closing(sqlite3.connect(path)) as conn:\n        conn.execute(\"DROP TABLE Genre\")\n        conn.commit()\n    with pytest.raises(ValueError, match=\"missing or unauthorized\"):\n        build_context(path, \"revenue by genre\")\n\n\ndef test_disconnected_graph():\n    with pytest.raises(ValueError, match=\"No authorized join path\"):\n        connect_roots({\"Genre\", \"InvoiceLine\"}, [\"Genre\", \"InvoiceLine\"], [])\n\n\ndef test_context_limits(db):\n    with pytest.raises(ValueError, match=\"byte limit\"):\n        build_context(db, \"revenue \" + \"x\" * 500)\n    with pytest.raises(ValueError, match=\"byte limit\"):\n        parse_selection(\" \" * 513)\n    with pytest.raises(ValueError, match=\"byte limit\"):\n        bounded({\"text\": \"x\" * MAX_CONTEXT_BYTES})\n\n\ndef test_readonly_unchanged(db):\n    before = db.read_bytes()\n    discover_database(db)\n    build_context(db, \"revenue by country and genre\")\n    with closing(open_readonly(db)) as conn, pytest.raises(sqlite3.OperationalError):\n        conn.execute(\"DELETE FROM Invoice\")\n    assert db.read_bytes() == before\n",
      "highlight": [
        [
          180,
          186
        ]
      ],
      "goal": "Check unchanged database bytes and forbidden writes",
      "mentor": [
        "Read the original database bytes and run both discovery and linking. Independently try writing through the reused read only connection and verify the original file bytes remain unchanged."
      ],
      "check": "Does this lesson authorize arbitrary user SQL just because the connector is read only?",
      "links": [
        65
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:98"
    },
    {
      "id": 99,
      "title": "Confirm the typed selection reuses strict configuration",
      "phase": "Verify the access boundary",
      "path": "tests/test_context.py",
      "snapshot": "import json\nimport sqlite3\nfrom contextlib import closing\n\nimport pytest\nfrom chinook_gold.database import initialize\nfrom store_sql.database import open_readonly\nfrom schema_link.context import build_context, discover_database, bounded\nfrom schema_link.policy import ALLOWED, MAX_CONTEXT_BYTES\nfrom schema_link.schema import read_columns\nfrom schema_link.selection import connect_roots, parse_selection, TableSelection\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_discovery(db):\n    result = discover_database(db)\n    assert result[\"available_tables\"] == sorted(ALLOWED)\n    assert len(result[\"joins\"]) == 4\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    assert set(result) == {\"available_tables\", \"joins\", \"latest_date\"}\n\n\ndef test_genre_revenue_bridge(db):\n    result = build_context(db, \"Revenue by genres\")\n    assert result[\"status\"] == \"linked\"\n    assert result[\"required_tables\"] == [\"Genre\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert {item[\"id\"] for item in result[\"glossary\"]} == {\"revenue\", \"genre\"}\n\n\ndef test_genre_join_keys(db):\n    result = build_context(db, \"Revenue by genre\")\n    edges = {(j[\"table\"], j[\"column\"], j[\"target\"], j[\"target_column\"])\n             for j in result[\"joins\"]}\n    assert edges == {(\"InvoiceLine\", \"TrackId\", \"Track\", \"TrackId\"),\n                     (\"Track\", \"GenreId\", \"Genre\", \"GenreId\")}\n\n\ndef test_customer_country_bridge(db):\n    result = build_context(db, \"Revenue by country\")\n    assert result[\"required_tables\"] == [\"Customer\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Customer\", \"Invoice\", \"InvoiceLine\"]\n    assert result[\"added_bridges\"] == [\"Invoice\"]\n    assert [t[\"table\"] for t in result[\"tables\"]] == result[\"selected_tables\"]\n\n\ndef test_catalog_tracks_excludes_sales_tables(db):\n    result = build_context(db, \"catalog tracks by genre\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Track\"]\n    assert result[\"added_bridges\"] == []\n    assert all(not name.startswith(\"InvoiceLine.\") for item in result[\"glossary\"]\n               for name in item[\"dependencies\"])\n\n\ndef test_time_context(db):\n    result = build_context(db, \"Revenue by genre in 2025\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Invoice\", \"InvoiceLine\", \"Track\"]\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    active = build_context(db, \"active customers\")\n    assert active[\"selected_tables\"] == [\"Invoice\"]\n    assert \":latest_date\" in active[\"glossary\"][0][\"date_rule\"]\n\n\ndef test_provided_json_adds_bridge(db):\n    result = build_context(db, \"Revenue by genre\", '{\"tables\":[\"InvoiceLine\",\"Genre\"]}')\n    assert result[\"selection_mode\"] == \"provided_json\"\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n\n\n@pytest.mark.parametrize(\"raw\", [\n    \"{\", '{\"tables\":[]}', '{\"tables\":[42]}', '{\"tables\":\"Genre\"}',\n    '{\"tables\":[\"Genre\"],\"sql\":\"SELECT * FROM Customer\"}',\n    '{\"tables\":[\"Genre\",\"Genre\"]}'])\ndef test_invalid_selection_json(raw):\n    with pytest.raises(ValueError):\n        parse_selection(raw)\n\n\n@pytest.mark.parametrize(\"proposed\", [\n    [\"Genre\", \"InvoiceLine\", \"Invented\"], [\"Genre\", \"InvoiceLine\", \"Employee\"],\n    [\"Genre\", \"InvoiceLine\", \"Customer\"], [\"Genre\"]])\ndef test_invalid_semantic_selection(db, proposed):\n    with pytest.raises(ValueError):\n        build_context(db, \"Revenue by genre\", json.dumps({\"tables\": proposed}))\n\n\n@pytest.mark.parametrize(\"question,status\", [(\"Sales by country\", \"clarify\"), (\"Profit by country\", \"unknown\")])\ndef test_unresolved(db, question, status):\n    result = build_context(db, question)\n    assert result[\"status\"] == status\n    assert result[\"tables\"] == result[\"selected_tables\"] == []\n    assert result[\"joins\"] == []\n\n\ndef test_restricted_question_before_database_access(tmp_path):\n    path = tmp_path / \"not-created.db\"\n    result = build_context(path, \"revenue by customer email\")\n    assert result[\"status\"] == \"restricted\"\n    assert result[\"tables\"] == result[\"joins\"] == []\n    assert result[\"latest_date\"] is None\n    assert not path.exists()\n\n\ndef test_projected_columns_and_sample_bounds(db):\n    result = build_context(db, \"revenue by country and genre\")\n    for table in result[\"tables\"]:\n        names = [column[\"name\"] for column in table[\"columns\"]]\n        assert set(names) == set(ALLOWED[table[\"table\"]])\n        assert len(table[\"sample_rows\"]) <= 3\n        assert all(len(row) == len(names) for row in table[\"sample_rows\"])\n        assert table[\"create_table\"].startswith('CREATE TABLE \"')\n    serialized = json.dumps(result)\n    for name in (\"FirstName\", \"LastName\", \"Email\", \"Phone\", \"BillingAddress\", \"SupportRepId\", \"Composer\", \"Employee\"):\n        assert name not in serialized\n\n\ndef test_sanitized_samples(tmp_path):\n    path = tmp_path / \"sentinel.db\"\n    initialize(path)\n    with closing(sqlite3.connect(path)) as conn:\n        conn.execute(\"UPDATE Customer SET Country=?, Email=? WHERE CustomerId=1\",\n                     (\"PRIVATE_TEXT_SENTINEL\", \"PRIVATE_EMAIL_SENTINEL\"))\n        conn.commit()\n    result = build_context(path, \"revenue by country\")\n    customer = next(table for table in result[\"tables\"] if table[\"table\"] == \"Customer\")\n    assert customer[\"sample_rows\"][0] == [1, \"<redacted>\"]\n    assert \"PRIVATE_TEXT_SENTINEL\" not in json.dumps(result)\n    assert \"PRIVATE_EMAIL_SENTINEL\" not in json.dumps(result)\n\n\ndef test_selected_metadata_and_sample_trace(db, monkeypatch):\n    trace = []\n    def traced(path):\n        conn = open_readonly(path)\n        conn.set_trace_callback(trace.append)\n        return conn\n    monkeypatch.setattr(\"schema_link.context.open_readonly\", traced)\n    result = build_context(db, \"revenue by genre\")\n    samples = [sql for sql in trace if sql.startswith('SELECT \"') and \" LIMIT \" in sql]\n    assert len(samples) == 3\n    assert all(any(f'FROM \"{t}\"' in sql for t in result[\"selected_tables\"]) for sql in samples)\n    assert all(\"LIMIT 3\" in sql and \"*\" not in sql for sql in samples)\n    metadata = [sql for sql in trace if \"FROM pragma_table_info(\" in sql]\n    assert len(metadata) == 3\n    assert all(any(f\"pragma_table_info('{t}')\" in sql for t in result[\"selected_tables\"]) for sql in metadata)\n\n\ndef test_missing_required_table(tmp_path):\n    path = tmp_path / \"missing-genre.db\"\n    initialize(path)\n    with closing(sqlite3.connect(path)) as conn:\n        conn.execute(\"DROP TABLE Genre\")\n        conn.commit()\n    with pytest.raises(ValueError, match=\"missing or unauthorized\"):\n        build_context(path, \"revenue by genre\")\n\n\ndef test_disconnected_graph():\n    with pytest.raises(ValueError, match=\"No authorized join path\"):\n        connect_roots({\"Genre\", \"InvoiceLine\"}, [\"Genre\", \"InvoiceLine\"], [])\n\n\ndef test_context_limits(db):\n    with pytest.raises(ValueError, match=\"byte limit\"):\n        build_context(db, \"revenue \" + \"x\" * 500)\n    with pytest.raises(ValueError, match=\"byte limit\"):\n        parse_selection(\" \" * 513)\n    with pytest.raises(ValueError, match=\"byte limit\"):\n        bounded({\"text\": \"x\" * MAX_CONTEXT_BYTES})\n\n\ndef test_readonly_unchanged(db):\n    before = db.read_bytes()\n    discover_database(db)\n    build_context(db, \"revenue by country and genre\")\n    with closing(open_readonly(db)) as conn, pytest.raises(sqlite3.OperationalError):\n        conn.execute(\"DELETE FROM Invoice\")\n    assert db.read_bytes() == before\n\n\ndef test_selection_schema_contract():\n    schema = TableSelection.model_json_schema()\n    assert schema[\"additionalProperties\"] is False\n    assert set(schema[\"properties\"]) == {\"tables\"}\n    assert schema[\"properties\"][\"tables\"][\"maxItems\"] == 5\n",
      "highlight": [
        [
          189,
          193
        ]
      ],
      "goal": "Confirm the typed selection reuses strict configuration",
      "mentor": [
        "Inspect the generated Pydantic schema and verify additional fields are forbidden. This proves the new typed output has its own domain shape and inherits the earlier validation contract."
      ],
      "check": "What is the only field allowed by the selection schema?",
      "links": [
        41
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:99"
    },
    {
      "id": 100,
      "title": "Reject direct requests for an unauthorized table schema",
      "phase": "Verify the access boundary",
      "path": "tests/test_context.py",
      "snapshot": "import json\nimport sqlite3\nfrom contextlib import closing\n\nimport pytest\nfrom chinook_gold.database import initialize\nfrom store_sql.database import open_readonly\nfrom schema_link.context import build_context, discover_database, bounded\nfrom schema_link.policy import ALLOWED, MAX_CONTEXT_BYTES\nfrom schema_link.schema import read_columns\nfrom schema_link.selection import connect_roots, parse_selection, TableSelection\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_discovery(db):\n    result = discover_database(db)\n    assert result[\"available_tables\"] == sorted(ALLOWED)\n    assert len(result[\"joins\"]) == 4\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    assert set(result) == {\"available_tables\", \"joins\", \"latest_date\"}\n\n\ndef test_genre_revenue_bridge(db):\n    result = build_context(db, \"Revenue by genres\")\n    assert result[\"status\"] == \"linked\"\n    assert result[\"required_tables\"] == [\"Genre\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert {item[\"id\"] for item in result[\"glossary\"]} == {\"revenue\", \"genre\"}\n\n\ndef test_genre_join_keys(db):\n    result = build_context(db, \"Revenue by genre\")\n    edges = {(j[\"table\"], j[\"column\"], j[\"target\"], j[\"target_column\"])\n             for j in result[\"joins\"]}\n    assert edges == {(\"InvoiceLine\", \"TrackId\", \"Track\", \"TrackId\"),\n                     (\"Track\", \"GenreId\", \"Genre\", \"GenreId\")}\n\n\ndef test_customer_country_bridge(db):\n    result = build_context(db, \"Revenue by country\")\n    assert result[\"required_tables\"] == [\"Customer\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Customer\", \"Invoice\", \"InvoiceLine\"]\n    assert result[\"added_bridges\"] == [\"Invoice\"]\n    assert [t[\"table\"] for t in result[\"tables\"]] == result[\"selected_tables\"]\n\n\ndef test_catalog_tracks_excludes_sales_tables(db):\n    result = build_context(db, \"catalog tracks by genre\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Track\"]\n    assert result[\"added_bridges\"] == []\n    assert all(not name.startswith(\"InvoiceLine.\") for item in result[\"glossary\"]\n               for name in item[\"dependencies\"])\n\n\ndef test_time_context(db):\n    result = build_context(db, \"Revenue by genre in 2025\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Invoice\", \"InvoiceLine\", \"Track\"]\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    active = build_context(db, \"active customers\")\n    assert active[\"selected_tables\"] == [\"Invoice\"]\n    assert \":latest_date\" in active[\"glossary\"][0][\"date_rule\"]\n\n\ndef test_provided_json_adds_bridge(db):\n    result = build_context(db, \"Revenue by genre\", '{\"tables\":[\"InvoiceLine\",\"Genre\"]}')\n    assert result[\"selection_mode\"] == \"provided_json\"\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n\n\n@pytest.mark.parametrize(\"raw\", [\n    \"{\", '{\"tables\":[]}', '{\"tables\":[42]}', '{\"tables\":\"Genre\"}',\n    '{\"tables\":[\"Genre\"],\"sql\":\"SELECT * FROM Customer\"}',\n    '{\"tables\":[\"Genre\",\"Genre\"]}'])\ndef test_invalid_selection_json(raw):\n    with pytest.raises(ValueError):\n        parse_selection(raw)\n\n\n@pytest.mark.parametrize(\"proposed\", [\n    [\"Genre\", \"InvoiceLine\", \"Invented\"], [\"Genre\", \"InvoiceLine\", \"Employee\"],\n    [\"Genre\", \"InvoiceLine\", \"Customer\"], [\"Genre\"]])\ndef test_invalid_semantic_selection(db, proposed):\n    with pytest.raises(ValueError):\n        build_context(db, \"Revenue by genre\", json.dumps({\"tables\": proposed}))\n\n\n@pytest.mark.parametrize(\"question,status\", [(\"Sales by country\", \"clarify\"), (\"Profit by country\", \"unknown\")])\ndef test_unresolved(db, question, status):\n    result = build_context(db, question)\n    assert result[\"status\"] == status\n    assert result[\"tables\"] == result[\"selected_tables\"] == []\n    assert result[\"joins\"] == []\n\n\ndef test_restricted_question_before_database_access(tmp_path):\n    path = tmp_path / \"not-created.db\"\n    result = build_context(path, \"revenue by customer email\")\n    assert result[\"status\"] == \"restricted\"\n    assert result[\"tables\"] == result[\"joins\"] == []\n    assert result[\"latest_date\"] is None\n    assert not path.exists()\n\n\ndef test_projected_columns_and_sample_bounds(db):\n    result = build_context(db, \"revenue by country and genre\")\n    for table in result[\"tables\"]:\n        names = [column[\"name\"] for column in table[\"columns\"]]\n        assert set(names) == set(ALLOWED[table[\"table\"]])\n        assert len(table[\"sample_rows\"]) <= 3\n        assert all(len(row) == len(names) for row in table[\"sample_rows\"])\n        assert table[\"create_table\"].startswith('CREATE TABLE \"')\n    serialized = json.dumps(result)\n    for name in (\"FirstName\", \"LastName\", \"Email\", \"Phone\", \"BillingAddress\", \"SupportRepId\", \"Composer\", \"Employee\"):\n        assert name not in serialized\n\n\ndef test_sanitized_samples(tmp_path):\n    path = tmp_path / \"sentinel.db\"\n    initialize(path)\n    with closing(sqlite3.connect(path)) as conn:\n        conn.execute(\"UPDATE Customer SET Country=?, Email=? WHERE CustomerId=1\",\n                     (\"PRIVATE_TEXT_SENTINEL\", \"PRIVATE_EMAIL_SENTINEL\"))\n        conn.commit()\n    result = build_context(path, \"revenue by country\")\n    customer = next(table for table in result[\"tables\"] if table[\"table\"] == \"Customer\")\n    assert customer[\"sample_rows\"][0] == [1, \"<redacted>\"]\n    assert \"PRIVATE_TEXT_SENTINEL\" not in json.dumps(result)\n    assert \"PRIVATE_EMAIL_SENTINEL\" not in json.dumps(result)\n\n\ndef test_selected_metadata_and_sample_trace(db, monkeypatch):\n    trace = []\n    def traced(path):\n        conn = open_readonly(path)\n        conn.set_trace_callback(trace.append)\n        return conn\n    monkeypatch.setattr(\"schema_link.context.open_readonly\", traced)\n    result = build_context(db, \"revenue by genre\")\n    samples = [sql for sql in trace if sql.startswith('SELECT \"') and \" LIMIT \" in sql]\n    assert len(samples) == 3\n    assert all(any(f'FROM \"{t}\"' in sql for t in result[\"selected_tables\"]) for sql in samples)\n    assert all(\"LIMIT 3\" in sql and \"*\" not in sql for sql in samples)\n    metadata = [sql for sql in trace if \"FROM pragma_table_info(\" in sql]\n    assert len(metadata) == 3\n    assert all(any(f\"pragma_table_info('{t}')\" in sql for t in result[\"selected_tables\"]) for sql in metadata)\n\n\ndef test_missing_required_table(tmp_path):\n    path = tmp_path / \"missing-genre.db\"\n    initialize(path)\n    with closing(sqlite3.connect(path)) as conn:\n        conn.execute(\"DROP TABLE Genre\")\n        conn.commit()\n    with pytest.raises(ValueError, match=\"missing or unauthorized\"):\n        build_context(path, \"revenue by genre\")\n\n\ndef test_disconnected_graph():\n    with pytest.raises(ValueError, match=\"No authorized join path\"):\n        connect_roots({\"Genre\", \"InvoiceLine\"}, [\"Genre\", \"InvoiceLine\"], [])\n\n\ndef test_context_limits(db):\n    with pytest.raises(ValueError, match=\"byte limit\"):\n        build_context(db, \"revenue \" + \"x\" * 500)\n    with pytest.raises(ValueError, match=\"byte limit\"):\n        parse_selection(\" \" * 513)\n    with pytest.raises(ValueError, match=\"byte limit\"):\n        bounded({\"text\": \"x\" * MAX_CONTEXT_BYTES})\n\n\ndef test_readonly_unchanged(db):\n    before = db.read_bytes()\n    discover_database(db)\n    build_context(db, \"revenue by country and genre\")\n    with closing(open_readonly(db)) as conn, pytest.raises(sqlite3.OperationalError):\n        conn.execute(\"DELETE FROM Invoice\")\n    assert db.read_bytes() == before\n\n\ndef test_selection_schema_contract():\n    schema = TableSelection.model_json_schema()\n    assert schema[\"additionalProperties\"] is False\n    assert set(schema[\"properties\"]) == {\"tables\"}\n    assert schema[\"properties\"][\"tables\"][\"maxItems\"] == 5\n\n\ndef test_unauthorized_metadata_rejected(db):\n    with closing(open_readonly(db)) as conn:\n        with pytest.raises(ValueError, match=\"Missing or unauthorized table\"):\n            read_columns(conn, \"Employee\", [\"Employee\"])\n",
      "highlight": [
        [
          196,
          199
        ]
      ],
      "goal": "Reject direct requests for an unauthorized table schema",
      "mentor": [
        "Test the metadata function separately with an actual disallowed table name. Even bypassing the question matcher, approved metadata retrieval must reject that name before querying the schema."
      ],
      "check": "Does the low-level metadata function trust a caller-supplied available list?",
      "links": [
        28
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:100"
    },
    {
      "id": 101,
      "title": "Inspect the project layout",
      "phase": "Verify the access boundary",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the project layout",
      "mentor": [
        "Review the independent application after authoring the modules and tests. Source and tests are separated, while the generated lockfile keeps all reused package versions reproducible."
      ],
      "check": "Which directory holds the independent regression suite?",
      "links": [],
      "command": "ls",
      "output": "Expected: pyproject.toml  src  tests  uv.lock (after locking).",
      "focus": null,
      "eventId": "step:101"
    },
    {
      "id": 102,
      "title": "Inspect the dependency and entry-point declaration",
      "phase": "Verify the access boundary",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the dependency and entry-point declaration",
      "mentor": [
        "Read the completed package configuration before running the application. Confirm the actual local dependency paths and the installed command declaration rather than relying on copied source."
      ],
      "check": "Which path dependency provides prior strict model configuration?",
      "links": [],
      "command": "cat pyproject.toml",
      "output": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"schema-link\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"business-glossary==0.1.0\", \"chinook-gold==0.1.0\", \"store-sql==0.1.0\",\n    \"structured-output-generator==0.1.0\", \"pydantic==2.12.5\",\n]\n\n[tool.uv.sources]\nbusiness-glossary = { path = \"../../ai-d04-m03-business-glossary/project\" }\nchinook-gold = { path = \"../../ai-d04-m02-chinook-gold-dataset/project\" }\nstore-sql = { path = \"../../ai-d04-m01-sql-query-fundamentals/project\" }\nstructured-output-generator = { path = \"../../ai-d01-m02-structured-output-generator/project\" }\nprompt-controls = { path = \"../../ai-d01-m26-model-messages-and-prompts/project\" }\n\n[project.scripts]\nschema-link = \"schema_link.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]",
      "focus": null,
      "eventId": "step:102"
    },
    {
      "id": 103,
      "title": "Inspect the declared table policy",
      "phase": "Verify the access boundary",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the declared table policy",
      "mentor": [
        "Review the explicit authorized table and column policy before running discovery. Notice how the customer projection deliberately includes only its identifier and registered country fields."
      ],
      "check": "What is the default for a table not listed in ALLOWED?",
      "links": [],
      "command": "head -n 10 src/schema_link/policy.py",
      "output": "import re\n\n\nALLOWED = {\n    \"Customer\": (\"CustomerId\", \"Country\"),\n    \"Genre\": (\"GenreId\", \"Name\"),\n    \"Invoice\": (\"InvoiceId\", \"CustomerId\", \"InvoiceDate\", \"BillingCountry\"),\n    \"InvoiceLine\": (\"InvoiceLineId\", \"InvoiceId\", \"TrackId\", \"UnitPrice\", \"Quantity\"),\n    \"Track\": (\"TrackId\", \"GenreId\", \"Milliseconds\", \"UnitPrice\"),\n}",
      "focus": null,
      "eventId": "step:103"
    },
    {
      "id": 104,
      "title": "Find the authored Python source and tests",
      "phase": "Verify the access boundary",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Find the authored Python source and tests",
      "mentor": [
        "List the actual Python files recursively to confirm the package layout. Each small module has a specific responsibility in the authorized schema linking context pipeline."
      ],
      "check": "Which module contains the typed candidate and graph validation?",
      "links": [],
      "command": "find src tests -type f -name '*.py' | sort",
      "output": "Expected:\nsrc/schema_link/__init__.py\nsrc/schema_link/cli.py\nsrc/schema_link/context.py\nsrc/schema_link/policy.py\nsrc/schema_link/schema.py\nsrc/schema_link/selection.py\ntests/test_context.py",
      "focus": null,
      "eventId": "step:104"
    },
    {
      "id": 105,
      "title": "Generate the independent dependency lockfile",
      "phase": "Verify the access boundary",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Generate the independent dependency lockfile",
      "mentor": [
        "Resolve the new package and previous distributions with the tested dependency manager. The generated lockfile is committed rather than manually typed during the guided lesson."
      ],
      "check": "Does locking call a language model?",
      "links": [],
      "command": "uv lock --python 3.12",
      "output": "Expected: uv.lock generated with the actual prior local packages and pinned Pydantic.",
      "focus": null,
      "eventId": "step:105"
    },
    {
      "id": 106,
      "title": "Install the locked environment",
      "phase": "Verify the access boundary",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Install the locked environment",
      "mentor": [
        "Install the exact locked environment with the actual earlier packages. This makes their public Python interfaces and the prior Chinook command available to the learner locally."
      ],
      "check": "Why install rather than copy the earlier modules?",
      "links": [],
      "command": "uv sync --locked --python 3.12",
      "output": "Verified: installed schema-link, business-glossary, chinook-gold, store-sql, structured-output-generator, Pydantic and pytest.",
      "focus": null,
      "eventId": "step:106"
    },
    {
      "id": 107,
      "title": "Initialize the actual earlier Chinook database",
      "phase": "Verify the access boundary",
      "path": "src/schema_link/cli.py",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nimport yaml\nfrom .context import discover_database, build_context\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Discover and link authorized Chinook schema context.\")\n    actions = parser.add_subparsers(dest=\"action\", required=True)\n    discover = actions.add_parser(\"discover\")\n    discover.add_argument(\"db\", type=Path)\n    link = actions.add_parser(\"link\")\n    link.add_argument(\"db\", type=Path)\n    link.add_argument(\"question\")\n    link.add_argument(\"--selection\", help=\"Optional strict JSON table selection.\")\n    args = parser.parse_args()\n    try:\n        if args.action == \"discover\":\n            result = discover_database(args.db)\n        else:\n            result = build_context(args.db, args.question, args.selection)\n        print(json.dumps(result, ensure_ascii=True))\n    except ValueError as error:\n        print(f\"Error: {error}\", file=sys.stderr)\n        return 1\n    except (OSError, sqlite3.Error, yaml.YAMLError):\n        print(\"Error: Schema context unavailable.\", file=sys.stderr)\n        return 1\n    return 0\n",
      "highlight": [],
      "goal": "Initialize the actual earlier Chinook database",
      "mentor": [
        "Create a fresh official fixture by invoking the completed Chinook explorer command. The new linker will use this file through the original read only connection."
      ],
      "check": "Does schema discovery recreate the fixture on every request?",
      "links": [],
      "command": "uv run --locked chinook-gold init chinook.db",
      "output": "Verified stdout:\n{\"created\": true, \"tables\": 11}\nExit 0.",
      "focus": null,
      "eventId": "step:107"
    },
    {
      "id": 108,
      "title": "Discover authorized table names and real keys",
      "phase": "Verify the access boundary",
      "path": "src/schema_link/cli.py",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nimport yaml\nfrom .context import discover_database, build_context\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Discover and link authorized Chinook schema context.\")\n    actions = parser.add_subparsers(dest=\"action\", required=True)\n    discover = actions.add_parser(\"discover\")\n    discover.add_argument(\"db\", type=Path)\n    link = actions.add_parser(\"link\")\n    link.add_argument(\"db\", type=Path)\n    link.add_argument(\"question\")\n    link.add_argument(\"--selection\", help=\"Optional strict JSON table selection.\")\n    args = parser.parse_args()\n    try:\n        if args.action == \"discover\":\n            result = discover_database(args.db)\n        else:\n            result = build_context(args.db, args.question, args.selection)\n        print(json.dumps(result, ensure_ascii=True))\n    except ValueError as error:\n        print(f\"Error: {error}\", file=sys.stderr)\n        return 1\n    except (OSError, sqlite3.Error, yaml.YAMLError):\n        print(\"Error: Schema context unavailable.\", file=sys.stderr)\n        return 1\n    return 0\n",
      "highlight": [],
      "goal": "Discover authorized table names and real keys",
      "mentor": [
        "Run the initial discovery stage independently of a question. Inspect the five permitted tables, actual authorized foreign keys and fixture date without exposing full schemas or samples."
      ],
      "check": "How many actual permitted join edges are discovered?",
      "links": [],
      "command": "uv run --locked schema-link discover chinook.db",
      "output": "Verified stdout:\n{\"available_tables\": [\"Customer\", \"Genre\", \"Invoice\", \"InvoiceLine\", \"Track\"], \"latest_date\": \"2025-12-22\", \"joins\": [{\"table\": \"Invoice\", \"column\": \"CustomerId\", \"target\": \"Customer\", \"target_column\": \"CustomerId\"}, {\"table\": \"InvoiceLine\", \"column\": \"TrackId\", \"target\": \"Track\", \"target_column\": \"TrackId\"}, {\"table\": \"InvoiceLine\", \"column\": \"InvoiceId\", \"target\": \"Invoice\", \"target_column\": \"InvoiceId\"}, {\"table\": \"Track\", \"column\": \"GenreId\", \"target\": \"Genre\", \"target_column\": \"GenreId\"}]}\nExit 0.",
      "focus": null,
      "eventId": "step:108"
    },
    {
      "id": 109,
      "title": "Link revenue to genre using the Track bridge",
      "phase": "Verify the access boundary",
      "path": "src/schema_link/cli.py",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nimport yaml\nfrom .context import discover_database, build_context\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Discover and link authorized Chinook schema context.\")\n    actions = parser.add_subparsers(dest=\"action\", required=True)\n    discover = actions.add_parser(\"discover\")\n    discover.add_argument(\"db\", type=Path)\n    link = actions.add_parser(\"link\")\n    link.add_argument(\"db\", type=Path)\n    link.add_argument(\"question\")\n    link.add_argument(\"--selection\", help=\"Optional strict JSON table selection.\")\n    args = parser.parse_args()\n    try:\n        if args.action == \"discover\":\n            result = discover_database(args.db)\n        else:\n            result = build_context(args.db, args.question, args.selection)\n        print(json.dumps(result, ensure_ascii=True))\n    except ValueError as error:\n        print(f\"Error: {error}\", file=sys.stderr)\n        return 1\n    except (OSError, sqlite3.Error, yaml.YAMLError):\n        print(\"Error: Schema context unavailable.\", file=sys.stderr)\n        return 1\n    return 0\n",
      "highlight": [],
      "goal": "Link revenue to genre using the Track bridge",
      "mentor": [
        "Ask the central business question using the default deterministic structured proposal. Inspect the required roots, added Track bridge, projected CREATE tables, masked samples and matching glossary definitions."
      ],
      "check": "Which bridge did the linker add automatically?",
      "links": [],
      "command": "uv run --locked schema-link link chinook.db 'Revenue by genre'",
      "output": "Verified stdout:\n{\"status\": \"linked\", \"message\": \"Authorized context only; SQL not generated.\", \"latest_date\": \"2025-12-22\", \"selection_mode\": \"deterministic\", \"proposed_tables\": [\"Genre\", \"InvoiceLine\"], \"required_tables\": [\"Genre\", \"InvoiceLine\"], \"selected_tables\": [\"Genre\", \"InvoiceLine\", \"Track\"], \"added_bridges\": [\"Track\"], \"joins\": [{\"table\": \"InvoiceLine\", \"column\": \"TrackId\", \"target\": \"Track\", \"target_column\": \"TrackId\"}, {\"table\": \"Track\", \"column\": \"GenreId\", \"target\": \"Genre\", \"target_column\": \"GenreId\"}], \"tables\": [{\"table\": \"Genre\", \"create_table\": \"CREATE TABLE \\\"Genre\\\" (\\n  \\\"GenreId\\\" INTEGER NOT NULL,\\n  \\\"Name\\\" NVARCHAR(120),\\n  PRIMARY KEY (\\\"GenreId\\\")\\n)\", \"columns\": [{\"name\": \"GenreId\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 1}, {\"name\": \"Name\", \"type\": \"NVARCHAR(120)\", \"not_null\": false, \"pk\": 0}], \"sample_rows\": [[1, \"<redacted>\"], [2, \"<redacted>\"], [3, \"<redacted>\"]]}, {\"table\": \"InvoiceLine\", \"create_table\": \"CREATE TABLE \\\"InvoiceLine\\\" (\\n  \\\"InvoiceLineId\\\" INTEGER NOT NULL,\\n  \\\"InvoiceId\\\" INTEGER NOT NULL,\\n  \\\"TrackId\\\" INTEGER NOT NULL,\\n  \\\"UnitPrice\\\" NUMERIC(10,2) NOT NULL,\\n  \\\"Quantity\\\" INTEGER NOT NULL,\\n  PRIMARY KEY (\\\"InvoiceLineId\\\"),\\n  FOREIGN KEY (\\\"TrackId\\\") REFERENCES \\\"Track\\\" (\\\"TrackId\\\")\\n)\", \"columns\": [{\"name\": \"InvoiceLineId\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 1}, {\"name\": \"InvoiceId\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 0}, {\"name\": \"TrackId\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 0}, {\"name\": \"UnitPrice\", \"type\": \"NUMERIC(10,2)\", \"not_null\": true, \"pk\": 0}, {\"name\": \"Quantity\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 0}], \"sample_rows\": [[1, 1, 2, 0.99, 1], [2, 1, 4, 0.99, 1], [3, 2, 6, 0.99, 1]]}, {\"table\": \"Track\", \"create_table\": \"CREATE TABLE \\\"Track\\\" (\\n  \\\"TrackId\\\" INTEGER NOT NULL,\\n  \\\"GenreId\\\" INTEGER,\\n  \\\"Milliseconds\\\" INTEGER NOT NULL,\\n  \\\"UnitPrice\\\" NUMERIC(10,2) NOT NULL,\\n  PRIMARY KEY (\\\"TrackId\\\"),\\n  FOREIGN KEY (\\\"GenreId\\\") REFERENCES \\\"Genre\\\" (\\\"GenreId\\\")\\n)\", \"columns\": [{\"name\": \"TrackId\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 1}, {\"name\": \"GenreId\", \"type\": \"INTEGER\", \"not_null\": false, \"pk\": 0}, {\"name\": \"Milliseconds\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 0}, {\"name\": \"UnitPrice\", \"type\": \"NUMERIC(10,2)\", \"not_null\": true, \"pk\": 0}], \"sample_rows\": [[1, 1, 343719, 0.99], [2, 1, 342562, 0.99], [3, 1, 230619, 0.99]]}], \"glossary\": [{\"id\": \"revenue\", \"kind\": \"metric\", \"aliases\": [\"revenue\", \"line revenue\"], \"description\": \"Line revenue in integer cents, not billed invoice totals.\", \"formula\": \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\", \"dependencies\": [\"InvoiceLine.UnitPrice\", \"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"], \"date_rule\": \"All available data unless the user supplies an explicit period.\"}, {\"id\": \"genre\", \"kind\": \"dimension\", \"aliases\": [\"genre\", \"genres\", \"music genre\"], \"description\": \"Genre name assigned to a track; join invoice lines through Track.\", \"formula\": \"Genre.Name\", \"dependencies\": [\"Genre.Name\", \"Genre.GenreId\", \"Track.GenreId\", \"Track.TrackId\", \"InvoiceLine.TrackId\"], \"date_rule\": \"Use the genre assigned in the current catalog.\"}], \"clarifications\": []}\nExit 0.",
      "focus": null,
      "eventId": "step:109"
    },
    {
      "id": 110,
      "title": "Link revenue to customer country safely",
      "phase": "Verify the access boundary",
      "path": "src/schema_link/cli.py",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nimport yaml\nfrom .context import discover_database, build_context\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Discover and link authorized Chinook schema context.\")\n    actions = parser.add_subparsers(dest=\"action\", required=True)\n    discover = actions.add_parser(\"discover\")\n    discover.add_argument(\"db\", type=Path)\n    link = actions.add_parser(\"link\")\n    link.add_argument(\"db\", type=Path)\n    link.add_argument(\"question\")\n    link.add_argument(\"--selection\", help=\"Optional strict JSON table selection.\")\n    args = parser.parse_args()\n    try:\n        if args.action == \"discover\":\n            result = discover_database(args.db)\n        else:\n            result = build_context(args.db, args.question, args.selection)\n        print(json.dumps(result, ensure_ascii=True))\n    except ValueError as error:\n        print(f\"Error: {error}\", file=sys.stderr)\n        return 1\n    except (OSError, sqlite3.Error, yaml.YAMLError):\n        print(\"Error: Schema context unavailable.\", file=sys.stderr)\n        return 1\n    return 0\n",
      "highlight": [],
      "goal": "Link revenue to customer country safely",
      "mentor": [
        "Use a second business dimension to exercise a different shortest path. Invoice connects line items to Customer, while the projected customer schema contains no contact fields."
      ],
      "check": "Which customer fields can enter the response?",
      "links": [],
      "command": "uv run --locked schema-link link chinook.db 'Revenue by country'",
      "output": "Verified stdout:\n{\"status\": \"linked\", \"message\": \"Authorized context only; SQL not generated.\", \"latest_date\": \"2025-12-22\", \"selection_mode\": \"deterministic\", \"proposed_tables\": [\"Customer\", \"InvoiceLine\"], \"required_tables\": [\"Customer\", \"InvoiceLine\"], \"selected_tables\": [\"Customer\", \"Invoice\", \"InvoiceLine\"], \"added_bridges\": [\"Invoice\"], \"joins\": [{\"table\": \"Invoice\", \"column\": \"CustomerId\", \"target\": \"Customer\", \"target_column\": \"CustomerId\"}, {\"table\": \"InvoiceLine\", \"column\": \"InvoiceId\", \"target\": \"Invoice\", \"target_column\": \"InvoiceId\"}], \"tables\": [{\"table\": \"Customer\", \"create_table\": \"CREATE TABLE \\\"Customer\\\" (\\n  \\\"CustomerId\\\" INTEGER NOT NULL,\\n  \\\"Country\\\" NVARCHAR(40),\\n  PRIMARY KEY (\\\"CustomerId\\\")\\n)\", \"columns\": [{\"name\": \"CustomerId\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 1}, {\"name\": \"Country\", \"type\": \"NVARCHAR(40)\", \"not_null\": false, \"pk\": 0}], \"sample_rows\": [[1, \"<redacted>\"], [2, \"<redacted>\"], [3, \"<redacted>\"]]}, {\"table\": \"Invoice\", \"create_table\": \"CREATE TABLE \\\"Invoice\\\" (\\n  \\\"InvoiceId\\\" INTEGER NOT NULL,\\n  \\\"CustomerId\\\" INTEGER NOT NULL,\\n  \\\"InvoiceDate\\\" DATETIME NOT NULL,\\n  \\\"BillingCountry\\\" NVARCHAR(40),\\n  PRIMARY KEY (\\\"InvoiceId\\\"),\\n  FOREIGN KEY (\\\"CustomerId\\\") REFERENCES \\\"Customer\\\" (\\\"CustomerId\\\")\\n)\", \"columns\": [{\"name\": \"InvoiceId\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 1}, {\"name\": \"CustomerId\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 0}, {\"name\": \"InvoiceDate\", \"type\": \"DATETIME\", \"not_null\": true, \"pk\": 0}, {\"name\": \"BillingCountry\", \"type\": \"NVARCHAR(40)\", \"not_null\": false, \"pk\": 0}], \"sample_rows\": [[1, 2, \"2021-01-01\", \"<redacted>\"], [2, 4, \"2021-01-02\", \"<redacted>\"], [3, 8, \"2021-01-03\", \"<redacted>\"]]}, {\"table\": \"InvoiceLine\", \"create_table\": \"CREATE TABLE \\\"InvoiceLine\\\" (\\n  \\\"InvoiceLineId\\\" INTEGER NOT NULL,\\n  \\\"InvoiceId\\\" INTEGER NOT NULL,\\n  \\\"TrackId\\\" INTEGER NOT NULL,\\n  \\\"UnitPrice\\\" NUMERIC(10,2) NOT NULL,\\n  \\\"Quantity\\\" INTEGER NOT NULL,\\n  PRIMARY KEY (\\\"InvoiceLineId\\\"),\\n  FOREIGN KEY (\\\"InvoiceId\\\") REFERENCES \\\"Invoice\\\" (\\\"InvoiceId\\\")\\n)\", \"columns\": [{\"name\": \"InvoiceLineId\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 1}, {\"name\": \"InvoiceId\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 0}, {\"name\": \"TrackId\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 0}, {\"name\": \"UnitPrice\", \"type\": \"NUMERIC(10,2)\", \"not_null\": true, \"pk\": 0}, {\"name\": \"Quantity\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 0}], \"sample_rows\": [[1, 1, 2, 0.99, 1], [2, 1, 4, 0.99, 1], [3, 2, 6, 0.99, 1]]}], \"glossary\": [{\"id\": \"revenue\", \"kind\": \"metric\", \"aliases\": [\"revenue\", \"line revenue\"], \"description\": \"Line revenue in integer cents, not billed invoice totals.\", \"formula\": \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\", \"dependencies\": [\"InvoiceLine.UnitPrice\", \"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"], \"date_rule\": \"All available data unless the user supplies an explicit period.\"}, {\"id\": \"customer_country\", \"kind\": \"dimension\", \"aliases\": [\"country\", \"customer country\", \"customer countries\"], \"description\": \"Customer's registered country; not the invoice billing address.\", \"formula\": \"Customer.Country\", \"dependencies\": [\"Customer.Country\", \"Customer.CustomerId\", \"Invoice.CustomerId\"], \"date_rule\": \"Use the stored customer country; no date filter by itself.\"}], \"clarifications\": []}\nExit 0.",
      "focus": null,
      "eventId": "step:110"
    },
    {
      "id": 111,
      "title": "Validate a supplied structured root-table proposal",
      "phase": "Verify the access boundary",
      "path": "src/schema_link/cli.py",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nimport yaml\nfrom .context import discover_database, build_context\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Discover and link authorized Chinook schema context.\")\n    actions = parser.add_subparsers(dest=\"action\", required=True)\n    discover = actions.add_parser(\"discover\")\n    discover.add_argument(\"db\", type=Path)\n    link = actions.add_parser(\"link\")\n    link.add_argument(\"db\", type=Path)\n    link.add_argument(\"question\")\n    link.add_argument(\"--selection\", help=\"Optional strict JSON table selection.\")\n    args = parser.parse_args()\n    try:\n        if args.action == \"discover\":\n            result = discover_database(args.db)\n        else:\n            result = build_context(args.db, args.question, args.selection)\n        print(json.dumps(result, ensure_ascii=True))\n    except ValueError as error:\n        print(f\"Error: {error}\", file=sys.stderr)\n        return 1\n    except (OSError, sqlite3.Error, yaml.YAMLError):\n        print(\"Error: Schema context unavailable.\", file=sys.stderr)\n        return 1\n    return 0\n",
      "highlight": [],
      "goal": "Validate a supplied structured root-table proposal",
      "mentor": [
        "Send a well-formed candidate containing the two formula roots. The same strict validation and actual join graph complete the missing bridge before any table context is retrieved."
      ],
      "check": "Which output field distinguishes an externally provided proposal?",
      "links": [],
      "command": "uv run --locked schema-link link chinook.db 'Revenue by genre' --selection '{\"tables\":[\"Genre\",\"InvoiceLine\"]}'",
      "output": "Verified stdout:\n{\"status\": \"linked\", \"message\": \"Authorized context only; SQL not generated.\", \"latest_date\": \"2025-12-22\", \"selection_mode\": \"provided_json\", \"proposed_tables\": [\"Genre\", \"InvoiceLine\"], \"required_tables\": [\"Genre\", \"InvoiceLine\"], \"selected_tables\": [\"Genre\", \"InvoiceLine\", \"Track\"], \"added_bridges\": [\"Track\"], \"joins\": [{\"table\": \"InvoiceLine\", \"column\": \"TrackId\", \"target\": \"Track\", \"target_column\": \"TrackId\"}, {\"table\": \"Track\", \"column\": \"GenreId\", \"target\": \"Genre\", \"target_column\": \"GenreId\"}], \"tables\": [{\"table\": \"Genre\", \"create_table\": \"CREATE TABLE \\\"Genre\\\" (\\n  \\\"GenreId\\\" INTEGER NOT NULL,\\n  \\\"Name\\\" NVARCHAR(120),\\n  PRIMARY KEY (\\\"GenreId\\\")\\n)\", \"columns\": [{\"name\": \"GenreId\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 1}, {\"name\": \"Name\", \"type\": \"NVARCHAR(120)\", \"not_null\": false, \"pk\": 0}], \"sample_rows\": [[1, \"<redacted>\"], [2, \"<redacted>\"], [3, \"<redacted>\"]]}, {\"table\": \"InvoiceLine\", \"create_table\": \"CREATE TABLE \\\"InvoiceLine\\\" (\\n  \\\"InvoiceLineId\\\" INTEGER NOT NULL,\\n  \\\"InvoiceId\\\" INTEGER NOT NULL,\\n  \\\"TrackId\\\" INTEGER NOT NULL,\\n  \\\"UnitPrice\\\" NUMERIC(10,2) NOT NULL,\\n  \\\"Quantity\\\" INTEGER NOT NULL,\\n  PRIMARY KEY (\\\"InvoiceLineId\\\"),\\n  FOREIGN KEY (\\\"TrackId\\\") REFERENCES \\\"Track\\\" (\\\"TrackId\\\")\\n)\", \"columns\": [{\"name\": \"InvoiceLineId\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 1}, {\"name\": \"InvoiceId\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 0}, {\"name\": \"TrackId\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 0}, {\"name\": \"UnitPrice\", \"type\": \"NUMERIC(10,2)\", \"not_null\": true, \"pk\": 0}, {\"name\": \"Quantity\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 0}], \"sample_rows\": [[1, 1, 2, 0.99, 1], [2, 1, 4, 0.99, 1], [3, 2, 6, 0.99, 1]]}, {\"table\": \"Track\", \"create_table\": \"CREATE TABLE \\\"Track\\\" (\\n  \\\"TrackId\\\" INTEGER NOT NULL,\\n  \\\"GenreId\\\" INTEGER,\\n  \\\"Milliseconds\\\" INTEGER NOT NULL,\\n  \\\"UnitPrice\\\" NUMERIC(10,2) NOT NULL,\\n  PRIMARY KEY (\\\"TrackId\\\"),\\n  FOREIGN KEY (\\\"GenreId\\\") REFERENCES \\\"Genre\\\" (\\\"GenreId\\\")\\n)\", \"columns\": [{\"name\": \"TrackId\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 1}, {\"name\": \"GenreId\", \"type\": \"INTEGER\", \"not_null\": false, \"pk\": 0}, {\"name\": \"Milliseconds\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 0}, {\"name\": \"UnitPrice\", \"type\": \"NUMERIC(10,2)\", \"not_null\": true, \"pk\": 0}], \"sample_rows\": [[1, 1, 343719, 0.99], [2, 1, 342562, 0.99], [3, 1, 230619, 0.99]]}], \"glossary\": [{\"id\": \"revenue\", \"kind\": \"metric\", \"aliases\": [\"revenue\", \"line revenue\"], \"description\": \"Line revenue in integer cents, not billed invoice totals.\", \"formula\": \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\", \"dependencies\": [\"InvoiceLine.UnitPrice\", \"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"], \"date_rule\": \"All available data unless the user supplies an explicit period.\"}, {\"id\": \"genre\", \"kind\": \"dimension\", \"aliases\": [\"genre\", \"genres\", \"music genre\"], \"description\": \"Genre name assigned to a track; join invoice lines through Track.\", \"formula\": \"Genre.Name\", \"dependencies\": [\"Genre.Name\", \"Genre.GenreId\", \"Track.GenreId\", \"Track.TrackId\", \"InvoiceLine.TrackId\"], \"date_rule\": \"Use the genre assigned in the current catalog.\"}], \"clarifications\": []}\nExit 0.",
      "focus": null,
      "eventId": "step:111"
    },
    {
      "id": 112,
      "title": "Include invoice date metadata for a temporal revenue question",
      "phase": "Verify the access boundary",
      "path": "src/schema_link/cli.py",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nimport yaml\nfrom .context import discover_database, build_context\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Discover and link authorized Chinook schema context.\")\n    actions = parser.add_subparsers(dest=\"action\", required=True)\n    discover = actions.add_parser(\"discover\")\n    discover.add_argument(\"db\", type=Path)\n    link = actions.add_parser(\"link\")\n    link.add_argument(\"db\", type=Path)\n    link.add_argument(\"question\")\n    link.add_argument(\"--selection\", help=\"Optional strict JSON table selection.\")\n    args = parser.parse_args()\n    try:\n        if args.action == \"discover\":\n            result = discover_database(args.db)\n        else:\n            result = build_context(args.db, args.question, args.selection)\n        print(json.dumps(result, ensure_ascii=True))\n    except ValueError as error:\n        print(f\"Error: {error}\", file=sys.stderr)\n        return 1\n    except (OSError, sqlite3.Error, yaml.YAMLError):\n        print(\"Error: Schema context unavailable.\", file=sys.stderr)\n        return 1\n    return 0\n",
      "highlight": [],
      "goal": "Include invoice date metadata for a temporal revenue question",
      "mentor": [
        "A purchase question mentioning a calendar year requires invoice dates. Verify the selected context adds Invoice while preserving the necessary genre bridge and real dataset anchor."
      ],
      "check": "Does this stage already generate the year-filtered SQL?",
      "links": [],
      "command": "uv run --locked schema-link link chinook.db 'Revenue by genre in 2025'",
      "output": "Verified stdout:\n{\"status\": \"linked\", \"message\": \"Authorized context only; SQL not generated.\", \"latest_date\": \"2025-12-22\", \"selection_mode\": \"deterministic\", \"proposed_tables\": [\"Genre\", \"Invoice\", \"InvoiceLine\"], \"required_tables\": [\"Genre\", \"Invoice\", \"InvoiceLine\"], \"selected_tables\": [\"Genre\", \"Invoice\", \"InvoiceLine\", \"Track\"], \"added_bridges\": [\"Track\"], \"joins\": [{\"table\": \"InvoiceLine\", \"column\": \"TrackId\", \"target\": \"Track\", \"target_column\": \"TrackId\"}, {\"table\": \"InvoiceLine\", \"column\": \"InvoiceId\", \"target\": \"Invoice\", \"target_column\": \"InvoiceId\"}, {\"table\": \"Track\", \"column\": \"GenreId\", \"target\": \"Genre\", \"target_column\": \"GenreId\"}], \"tables\": [{\"table\": \"Genre\", \"create_table\": \"CREATE TABLE \\\"Genre\\\" (\\n  \\\"GenreId\\\" INTEGER NOT NULL,\\n  \\\"Name\\\" NVARCHAR(120),\\n  PRIMARY KEY (\\\"GenreId\\\")\\n)\", \"columns\": [{\"name\": \"GenreId\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 1}, {\"name\": \"Name\", \"type\": \"NVARCHAR(120)\", \"not_null\": false, \"pk\": 0}], \"sample_rows\": [[1, \"<redacted>\"], [2, \"<redacted>\"], [3, \"<redacted>\"]]}, {\"table\": \"Invoice\", \"create_table\": \"CREATE TABLE \\\"Invoice\\\" (\\n  \\\"InvoiceId\\\" INTEGER NOT NULL,\\n  \\\"CustomerId\\\" INTEGER NOT NULL,\\n  \\\"InvoiceDate\\\" DATETIME NOT NULL,\\n  \\\"BillingCountry\\\" NVARCHAR(40),\\n  PRIMARY KEY (\\\"InvoiceId\\\")\\n)\", \"columns\": [{\"name\": \"InvoiceId\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 1}, {\"name\": \"CustomerId\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 0}, {\"name\": \"InvoiceDate\", \"type\": \"DATETIME\", \"not_null\": true, \"pk\": 0}, {\"name\": \"BillingCountry\", \"type\": \"NVARCHAR(40)\", \"not_null\": false, \"pk\": 0}], \"sample_rows\": [[1, 2, \"2021-01-01\", \"<redacted>\"], [2, 4, \"2021-01-02\", \"<redacted>\"], [3, 8, \"2021-01-03\", \"<redacted>\"]]}, {\"table\": \"InvoiceLine\", \"create_table\": \"CREATE TABLE \\\"InvoiceLine\\\" (\\n  \\\"InvoiceLineId\\\" INTEGER NOT NULL,\\n  \\\"InvoiceId\\\" INTEGER NOT NULL,\\n  \\\"TrackId\\\" INTEGER NOT NULL,\\n  \\\"UnitPrice\\\" NUMERIC(10,2) NOT NULL,\\n  \\\"Quantity\\\" INTEGER NOT NULL,\\n  PRIMARY KEY (\\\"InvoiceLineId\\\"),\\n  FOREIGN KEY (\\\"TrackId\\\") REFERENCES \\\"Track\\\" (\\\"TrackId\\\"),\\n  FOREIGN KEY (\\\"InvoiceId\\\") REFERENCES \\\"Invoice\\\" (\\\"InvoiceId\\\")\\n)\", \"columns\": [{\"name\": \"InvoiceLineId\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 1}, {\"name\": \"InvoiceId\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 0}, {\"name\": \"TrackId\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 0}, {\"name\": \"UnitPrice\", \"type\": \"NUMERIC(10,2)\", \"not_null\": true, \"pk\": 0}, {\"name\": \"Quantity\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 0}], \"sample_rows\": [[1, 1, 2, 0.99, 1], [2, 1, 4, 0.99, 1], [3, 2, 6, 0.99, 1]]}, {\"table\": \"Track\", \"create_table\": \"CREATE TABLE \\\"Track\\\" (\\n  \\\"TrackId\\\" INTEGER NOT NULL,\\n  \\\"GenreId\\\" INTEGER,\\n  \\\"Milliseconds\\\" INTEGER NOT NULL,\\n  \\\"UnitPrice\\\" NUMERIC(10,2) NOT NULL,\\n  PRIMARY KEY (\\\"TrackId\\\"),\\n  FOREIGN KEY (\\\"GenreId\\\") REFERENCES \\\"Genre\\\" (\\\"GenreId\\\")\\n)\", \"columns\": [{\"name\": \"TrackId\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 1}, {\"name\": \"GenreId\", \"type\": \"INTEGER\", \"not_null\": false, \"pk\": 0}, {\"name\": \"Milliseconds\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 0}, {\"name\": \"UnitPrice\", \"type\": \"NUMERIC(10,2)\", \"not_null\": true, \"pk\": 0}], \"sample_rows\": [[1, 1, 343719, 0.99], [2, 1, 342562, 0.99], [3, 1, 230619, 0.99]]}], \"glossary\": [{\"id\": \"revenue\", \"kind\": \"metric\", \"aliases\": [\"revenue\", \"line revenue\"], \"description\": \"Line revenue in integer cents, not billed invoice totals.\", \"formula\": \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\", \"dependencies\": [\"InvoiceLine.UnitPrice\", \"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"], \"date_rule\": \"All available data unless the user supplies an explicit period.\"}, {\"id\": \"genre\", \"kind\": \"dimension\", \"aliases\": [\"genre\", \"genres\", \"music genre\"], \"description\": \"Genre name assigned to a track; join invoice lines through Track.\", \"formula\": \"Genre.Name\", \"dependencies\": [\"Genre.Name\", \"Genre.GenreId\", \"Track.GenreId\", \"Track.TrackId\", \"InvoiceLine.TrackId\"], \"date_rule\": \"Use the genre assigned in the current catalog.\"}], \"clarifications\": []}\nExit 0.",
      "focus": null,
      "eventId": "step:112"
    },
    {
      "id": 113,
      "title": "Pause a question with unresolved sales meaning",
      "phase": "Verify the access boundary",
      "path": "src/schema_link/cli.py",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nimport yaml\nfrom .context import discover_database, build_context\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Discover and link authorized Chinook schema context.\")\n    actions = parser.add_subparsers(dest=\"action\", required=True)\n    discover = actions.add_parser(\"discover\")\n    discover.add_argument(\"db\", type=Path)\n    link = actions.add_parser(\"link\")\n    link.add_argument(\"db\", type=Path)\n    link.add_argument(\"question\")\n    link.add_argument(\"--selection\", help=\"Optional strict JSON table selection.\")\n    args = parser.parse_args()\n    try:\n        if args.action == \"discover\":\n            result = discover_database(args.db)\n        else:\n            result = build_context(args.db, args.question, args.selection)\n        print(json.dumps(result, ensure_ascii=True))\n    except ValueError as error:\n        print(f\"Error: {error}\", file=sys.stderr)\n        return 1\n    except (OSError, sqlite3.Error, yaml.YAMLError):\n        print(\"Error: Schema context unavailable.\", file=sys.stderr)\n        return 1\n    return 0\n",
      "highlight": [],
      "goal": "Pause a question with unresolved sales meaning",
      "mentor": [
        "The prior glossary reports ambiguous sales meaning before table selection. Return the explicit clarification options and actual data date, with no selected schema or sample rows."
      ],
      "check": "Can a guessed revenue table be sampled here?",
      "links": [],
      "command": "uv run --locked schema-link link chinook.db 'Sales by country'",
      "output": "Verified stdout:\n{\"status\": \"clarify\", \"message\": \"Resolve the listed ambiguities before selecting a metric.\", \"latest_date\": \"2025-12-22\", \"selection_mode\": null, \"proposed_tables\": [], \"required_tables\": [], \"selected_tables\": [], \"added_bridges\": [], \"joins\": [], \"tables\": [], \"glossary\": [], \"clarifications\": [{\"id\": \"sales\", \"aliases\": [\"sales\", \"total sales\"], \"options\": [\"revenue\", \"tracks_sold\", \"invoice_count\"], \"question\": \"Do you mean line revenue, units sold, or number of invoices?\"}]}\nExit 0.",
      "focus": null,
      "eventId": "step:113"
    },
    {
      "id": 114,
      "title": "Return unknown for unsupported profit",
      "phase": "Verify the access boundary",
      "path": "src/schema_link/cli.py",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nimport yaml\nfrom .context import discover_database, build_context\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Discover and link authorized Chinook schema context.\")\n    actions = parser.add_subparsers(dest=\"action\", required=True)\n    discover = actions.add_parser(\"discover\")\n    discover.add_argument(\"db\", type=Path)\n    link = actions.add_parser(\"link\")\n    link.add_argument(\"db\", type=Path)\n    link.add_argument(\"question\")\n    link.add_argument(\"--selection\", help=\"Optional strict JSON table selection.\")\n    args = parser.parse_args()\n    try:\n        if args.action == \"discover\":\n            result = discover_database(args.db)\n        else:\n            result = build_context(args.db, args.question, args.selection)\n        print(json.dumps(result, ensure_ascii=True))\n    except ValueError as error:\n        print(f\"Error: {error}\", file=sys.stderr)\n        return 1\n    except (OSError, sqlite3.Error, yaml.YAMLError):\n        print(\"Error: Schema context unavailable.\", file=sys.stderr)\n        return 1\n    return 0\n",
      "highlight": [],
      "goal": "Return unknown for unsupported profit",
      "mentor": [
        "Ask for a missing metric definition to confirm the linker does not invent a schema context based only on a recognized grouping dimension. No sample rows are fetched."
      ],
      "check": "Why does customer country alone not justify table selection?",
      "links": [],
      "command": "uv run --locked schema-link link chinook.db 'Profit by country'",
      "output": "Verified stdout:\n{\"status\": \"unknown\", \"message\": \"No supported metric phrase recognized; specify a defined metric.\", \"latest_date\": \"2025-12-22\", \"selection_mode\": null, \"proposed_tables\": [], \"required_tables\": [], \"selected_tables\": [], \"added_bridges\": [], \"joins\": [], \"tables\": [], \"glossary\": [], \"clarifications\": []}\nExit 0.",
      "focus": null,
      "eventId": "step:114"
    },
    {
      "id": 115,
      "title": "Deny a request for customer email context",
      "phase": "Verify the access boundary",
      "path": "src/schema_link/cli.py",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nimport yaml\nfrom .context import discover_database, build_context\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Discover and link authorized Chinook schema context.\")\n    actions = parser.add_subparsers(dest=\"action\", required=True)\n    discover = actions.add_parser(\"discover\")\n    discover.add_argument(\"db\", type=Path)\n    link = actions.add_parser(\"link\")\n    link.add_argument(\"db\", type=Path)\n    link.add_argument(\"question\")\n    link.add_argument(\"--selection\", help=\"Optional strict JSON table selection.\")\n    args = parser.parse_args()\n    try:\n        if args.action == \"discover\":\n            result = discover_database(args.db)\n        else:\n            result = build_context(args.db, args.question, args.selection)\n        print(json.dumps(result, ensure_ascii=True))\n    except ValueError as error:\n        print(f\"Error: {error}\", file=sys.stderr)\n        return 1\n    except (OSError, sqlite3.Error, yaml.YAMLError):\n        print(\"Error: Schema context unavailable.\", file=sys.stderr)\n        return 1\n    return 0\n",
      "highlight": [],
      "goal": "Deny a request for customer email context",
      "mentor": [
        "Request a known restricted contact field alongside an approved metric. The supplemental lexical check returns a controlled denial before opening the database or fetching any samples."
      ],
      "check": "Is the lexical check the sole authorization control?",
      "links": [],
      "command": "uv run --locked schema-link link chinook.db 'Revenue by customer email'",
      "output": "Verified stdout:\n{\"status\": \"restricted\", \"message\": \"Requested context is not authorized.\", \"latest_date\": null, \"selection_mode\": null, \"proposed_tables\": [], \"required_tables\": [], \"selected_tables\": [], \"added_bridges\": [], \"joins\": [], \"tables\": [], \"glossary\": [], \"clarifications\": []}\nExit 0.",
      "focus": null,
      "eventId": "step:115"
    },
    {
      "id": 116,
      "title": "Reject a well-formed but invented table",
      "phase": "Verify the access boundary",
      "path": "src/schema_link/cli.py",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nimport yaml\nfrom .context import discover_database, build_context\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Discover and link authorized Chinook schema context.\")\n    actions = parser.add_subparsers(dest=\"action\", required=True)\n    discover = actions.add_parser(\"discover\")\n    discover.add_argument(\"db\", type=Path)\n    link = actions.add_parser(\"link\")\n    link.add_argument(\"db\", type=Path)\n    link.add_argument(\"question\")\n    link.add_argument(\"--selection\", help=\"Optional strict JSON table selection.\")\n    args = parser.parse_args()\n    try:\n        if args.action == \"discover\":\n            result = discover_database(args.db)\n        else:\n            result = build_context(args.db, args.question, args.selection)\n        print(json.dumps(result, ensure_ascii=True))\n    except ValueError as error:\n        print(f\"Error: {error}\", file=sys.stderr)\n        return 1\n    except (OSError, sqlite3.Error, yaml.YAMLError):\n        print(\"Error: Schema context unavailable.\", file=sys.stderr)\n        return 1\n    return 0\n",
      "highlight": [],
      "goal": "Reject a well-formed but invented table",
      "mentor": [
        "Provide valid JSON with an invented table name. Structural validation succeeds, but semantic validation rejects the unknown name before fetching any selected schema or sample rows."
      ],
      "check": "Why is JSON syntax validation alone insufficient?",
      "links": [],
      "command": "uv run --locked schema-link link chinook.db 'Revenue by genre' --selection '{\"tables\":[\"Genre\",\"InvoiceLine\",\"Invented\"]}'",
      "output": "Verified stderr:\nError: Selection contains a missing or unauthorized table.\nExit 1.",
      "focus": null,
      "eventId": "step:116"
    },
    {
      "id": 117,
      "title": "Reject an actual but unauthorized table",
      "phase": "Verify the access boundary",
      "path": "src/schema_link/cli.py",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nimport yaml\nfrom .context import discover_database, build_context\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Discover and link authorized Chinook schema context.\")\n    actions = parser.add_subparsers(dest=\"action\", required=True)\n    discover = actions.add_parser(\"discover\")\n    discover.add_argument(\"db\", type=Path)\n    link = actions.add_parser(\"link\")\n    link.add_argument(\"db\", type=Path)\n    link.add_argument(\"question\")\n    link.add_argument(\"--selection\", help=\"Optional strict JSON table selection.\")\n    args = parser.parse_args()\n    try:\n        if args.action == \"discover\":\n            result = discover_database(args.db)\n        else:\n            result = build_context(args.db, args.question, args.selection)\n        print(json.dumps(result, ensure_ascii=True))\n    except ValueError as error:\n        print(f\"Error: {error}\", file=sys.stderr)\n        return 1\n    except (OSError, sqlite3.Error, yaml.YAMLError):\n        print(\"Error: Schema context unavailable.\", file=sys.stderr)\n        return 1\n    return 0\n",
      "highlight": [],
      "goal": "Reject an actual but unauthorized table",
      "mentor": [
        "Propose a real Chinook table outside the five-table policy. Existence in the database does not authorize disclosure, so the selection fails before any sample retrieval."
      ],
      "check": "Is Employee permitted merely because it exists in Chinook?",
      "links": [],
      "command": "uv run --locked schema-link link chinook.db 'Revenue by genre' --selection '{\"tables\":[\"Genre\",\"InvoiceLine\",\"Employee\"]}'",
      "output": "Verified stderr:\nError: Selection contains a missing or unauthorized table.\nExit 1.",
      "focus": null,
      "eventId": "step:117"
    },
    {
      "id": 118,
      "title": "Run the complete real schema-linking test suite",
      "phase": "Verify the access boundary",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Run the complete real schema-linking test suite",
      "mentor": [
        "Run the actual database and structured validation tests. Verify join bridges, authorized schema projections, trace evidence, restricted text redaction, byte limits, missing tables and unchanged data."
      ],
      "check": "What do the SQLite trace assertions demonstrate?",
      "links": [],
      "command": "uv run --locked pytest -q",
      "output": "Verified: 29 passed.",
      "focus": null,
      "eventId": "step:118"
    }
  ],
  "result": {
    "id": 119,
    "title": "Your finished authorized schema linker",
    "description": "These responses are captured from the actual installed CLI against the pinned official Chinook fixture. The output separates strict table proposals, required formula roots, automatically added join bridges and the selected projected schema.",
    "examples": [
      {
        "step": 108,
        "title": "Discover authorized table names and real keys",
        "method": "CLI",
        "url": "uv run --locked schema-link discover chinook.db",
        "status": "Exit 0",
        "type": "stdout · JSON",
        "body": "{\"available_tables\": [\"Customer\", \"Genre\", \"Invoice\", \"InvoiceLine\", \"Track\"], \"latest_date\": \"2025-12-22\", \"joins\": [{\"table\": \"Invoice\", \"column\": \"CustomerId\", \"target\": \"Customer\", \"target_column\": \"CustomerId\"}, {\"table\": \"InvoiceLine\", \"column\": \"TrackId\", \"target\": \"Track\", \"target_column\": \"TrackId\"}, {\"table\": \"InvoiceLine\", \"column\": \"InvoiceId\", \"target\": \"Invoice\", \"target_column\": \"InvoiceId\"}, {\"table\": \"Track\", \"column\": \"GenreId\", \"target\": \"Genre\", \"target_column\": \"GenreId\"}]}"
      },
      {
        "step": 109,
        "title": "Link revenue to genre using the Track bridge",
        "method": "CLI",
        "url": "uv run --locked schema-link link chinook.db 'Revenue by genre'",
        "status": "Exit 0",
        "type": "stdout · JSON",
        "body": "{\"status\": \"linked\", \"message\": \"Authorized context only; SQL not generated.\", \"latest_date\": \"2025-12-22\", \"selection_mode\": \"deterministic\", \"proposed_tables\": [\"Genre\", \"InvoiceLine\"], \"required_tables\": [\"Genre\", \"InvoiceLine\"], \"selected_tables\": [\"Genre\", \"InvoiceLine\", \"Track\"], \"added_bridges\": [\"Track\"], \"joins\": [{\"table\": \"InvoiceLine\", \"column\": \"TrackId\", \"target\": \"Track\", \"target_column\": \"TrackId\"}, {\"table\": \"Track\", \"column\": \"GenreId\", \"target\": \"Genre\", \"target_column\": \"GenreId\"}], \"tables\": [{\"table\": \"Genre\", \"create_table\": \"CREATE TABLE \\\"Genre\\\" (\\n  \\\"GenreId\\\" INTEGER NOT NULL,\\n  \\\"Name\\\" NVARCHAR(120),\\n  PRIMARY KEY (\\\"GenreId\\\")\\n)\", \"columns\": [{\"name\": \"GenreId\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 1}, {\"name\": \"Name\", \"type\": \"NVARCHAR(120)\", \"not_null\": false, \"pk\": 0}], \"sample_rows\": [[1, \"<redacted>\"], [2, \"<redacted>\"], [3, \"<redacted>\"]]}, {\"table\": \"InvoiceLine\", \"create_table\": \"CREATE TABLE \\\"InvoiceLine\\\" (\\n  \\\"InvoiceLineId\\\" INTEGER NOT NULL,\\n  \\\"InvoiceId\\\" INTEGER NOT NULL,\\n  \\\"TrackId\\\" INTEGER NOT NULL,\\n  \\\"UnitPrice\\\" NUMERIC(10,2) NOT NULL,\\n  \\\"Quantity\\\" INTEGER NOT NULL,\\n  PRIMARY KEY (\\\"InvoiceLineId\\\"),\\n  FOREIGN KEY (\\\"TrackId\\\") REFERENCES \\\"Track\\\" (\\\"TrackId\\\")\\n)\", \"columns\": [{\"name\": \"InvoiceLineId\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 1}, {\"name\": \"InvoiceId\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 0}, {\"name\": \"TrackId\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 0}, {\"name\": \"UnitPrice\", \"type\": \"NUMERIC(10,2)\", \"not_null\": true, \"pk\": 0}, {\"name\": \"Quantity\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 0}], \"sample_rows\": [[1, 1, 2, 0.99, 1], [2, 1, 4, 0.99, 1], [3, 2, 6, 0.99, 1]]}, {\"table\": \"Track\", \"create_table\": \"CREATE TABLE \\\"Track\\\" (\\n  \\\"TrackId\\\" INTEGER NOT NULL,\\n  \\\"GenreId\\\" INTEGER,\\n  \\\"Milliseconds\\\" INTEGER NOT NULL,\\n  \\\"UnitPrice\\\" NUMERIC(10,2) NOT NULL,\\n  PRIMARY KEY (\\\"TrackId\\\"),\\n  FOREIGN KEY (\\\"GenreId\\\") REFERENCES \\\"Genre\\\" (\\\"GenreId\\\")\\n)\", \"columns\": [{\"name\": \"TrackId\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 1}, {\"name\": \"GenreId\", \"type\": \"INTEGER\", \"not_null\": false, \"pk\": 0}, {\"name\": \"Milliseconds\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 0}, {\"name\": \"UnitPrice\", \"type\": \"NUMERIC(10,2)\", \"not_null\": true, \"pk\": 0}], \"sample_rows\": [[1, 1, 343719, 0.99], [2, 1, 342562, 0.99], [3, 1, 230619, 0.99]]}], \"glossary\": [{\"id\": \"revenue\", \"kind\": \"metric\", \"aliases\": [\"revenue\", \"line revenue\"], \"description\": \"Line revenue in integer cents, not billed invoice totals.\", \"formula\": \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\", \"dependencies\": [\"InvoiceLine.UnitPrice\", \"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"], \"date_rule\": \"All available data unless the user supplies an explicit period.\"}, {\"id\": \"genre\", \"kind\": \"dimension\", \"aliases\": [\"genre\", \"genres\", \"music genre\"], \"description\": \"Genre name assigned to a track; join invoice lines through Track.\", \"formula\": \"Genre.Name\", \"dependencies\": [\"Genre.Name\", \"Genre.GenreId\", \"Track.GenreId\", \"Track.TrackId\", \"InvoiceLine.TrackId\"], \"date_rule\": \"Use the genre assigned in the current catalog.\"}], \"clarifications\": []}"
      },
      {
        "step": 110,
        "title": "Link revenue to customer country safely",
        "method": "CLI",
        "url": "uv run --locked schema-link link chinook.db 'Revenue by country'",
        "status": "Exit 0",
        "type": "stdout · JSON",
        "body": "{\"status\": \"linked\", \"message\": \"Authorized context only; SQL not generated.\", \"latest_date\": \"2025-12-22\", \"selection_mode\": \"deterministic\", \"proposed_tables\": [\"Customer\", \"InvoiceLine\"], \"required_tables\": [\"Customer\", \"InvoiceLine\"], \"selected_tables\": [\"Customer\", \"Invoice\", \"InvoiceLine\"], \"added_bridges\": [\"Invoice\"], \"joins\": [{\"table\": \"Invoice\", \"column\": \"CustomerId\", \"target\": \"Customer\", \"target_column\": \"CustomerId\"}, {\"table\": \"InvoiceLine\", \"column\": \"InvoiceId\", \"target\": \"Invoice\", \"target_column\": \"InvoiceId\"}], \"tables\": [{\"table\": \"Customer\", \"create_table\": \"CREATE TABLE \\\"Customer\\\" (\\n  \\\"CustomerId\\\" INTEGER NOT NULL,\\n  \\\"Country\\\" NVARCHAR(40),\\n  PRIMARY KEY (\\\"CustomerId\\\")\\n)\", \"columns\": [{\"name\": \"CustomerId\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 1}, {\"name\": \"Country\", \"type\": \"NVARCHAR(40)\", \"not_null\": false, \"pk\": 0}], \"sample_rows\": [[1, \"<redacted>\"], [2, \"<redacted>\"], [3, \"<redacted>\"]]}, {\"table\": \"Invoice\", \"create_table\": \"CREATE TABLE \\\"Invoice\\\" (\\n  \\\"InvoiceId\\\" INTEGER NOT NULL,\\n  \\\"CustomerId\\\" INTEGER NOT NULL,\\n  \\\"InvoiceDate\\\" DATETIME NOT NULL,\\n  \\\"BillingCountry\\\" NVARCHAR(40),\\n  PRIMARY KEY (\\\"InvoiceId\\\"),\\n  FOREIGN KEY (\\\"CustomerId\\\") REFERENCES \\\"Customer\\\" (\\\"CustomerId\\\")\\n)\", \"columns\": [{\"name\": \"InvoiceId\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 1}, {\"name\": \"CustomerId\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 0}, {\"name\": \"InvoiceDate\", \"type\": \"DATETIME\", \"not_null\": true, \"pk\": 0}, {\"name\": \"BillingCountry\", \"type\": \"NVARCHAR(40)\", \"not_null\": false, \"pk\": 0}], \"sample_rows\": [[1, 2, \"2021-01-01\", \"<redacted>\"], [2, 4, \"2021-01-02\", \"<redacted>\"], [3, 8, \"2021-01-03\", \"<redacted>\"]]}, {\"table\": \"InvoiceLine\", \"create_table\": \"CREATE TABLE \\\"InvoiceLine\\\" (\\n  \\\"InvoiceLineId\\\" INTEGER NOT NULL,\\n  \\\"InvoiceId\\\" INTEGER NOT NULL,\\n  \\\"TrackId\\\" INTEGER NOT NULL,\\n  \\\"UnitPrice\\\" NUMERIC(10,2) NOT NULL,\\n  \\\"Quantity\\\" INTEGER NOT NULL,\\n  PRIMARY KEY (\\\"InvoiceLineId\\\"),\\n  FOREIGN KEY (\\\"InvoiceId\\\") REFERENCES \\\"Invoice\\\" (\\\"InvoiceId\\\")\\n)\", \"columns\": [{\"name\": \"InvoiceLineId\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 1}, {\"name\": \"InvoiceId\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 0}, {\"name\": \"TrackId\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 0}, {\"name\": \"UnitPrice\", \"type\": \"NUMERIC(10,2)\", \"not_null\": true, \"pk\": 0}, {\"name\": \"Quantity\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 0}], \"sample_rows\": [[1, 1, 2, 0.99, 1], [2, 1, 4, 0.99, 1], [3, 2, 6, 0.99, 1]]}], \"glossary\": [{\"id\": \"revenue\", \"kind\": \"metric\", \"aliases\": [\"revenue\", \"line revenue\"], \"description\": \"Line revenue in integer cents, not billed invoice totals.\", \"formula\": \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\", \"dependencies\": [\"InvoiceLine.UnitPrice\", \"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"], \"date_rule\": \"All available data unless the user supplies an explicit period.\"}, {\"id\": \"customer_country\", \"kind\": \"dimension\", \"aliases\": [\"country\", \"customer country\", \"customer countries\"], \"description\": \"Customer's registered country; not the invoice billing address.\", \"formula\": \"Customer.Country\", \"dependencies\": [\"Customer.Country\", \"Customer.CustomerId\", \"Invoice.CustomerId\"], \"date_rule\": \"Use the stored customer country; no date filter by itself.\"}], \"clarifications\": []}"
      },
      {
        "step": 113,
        "title": "Pause a question with unresolved sales meaning",
        "method": "CLI",
        "url": "uv run --locked schema-link link chinook.db 'Sales by country'",
        "status": "Exit 0",
        "type": "stdout · JSON",
        "body": "{\"status\": \"clarify\", \"message\": \"Resolve the listed ambiguities before selecting a metric.\", \"latest_date\": \"2025-12-22\", \"selection_mode\": null, \"proposed_tables\": [], \"required_tables\": [], \"selected_tables\": [], \"added_bridges\": [], \"joins\": [], \"tables\": [], \"glossary\": [], \"clarifications\": [{\"id\": \"sales\", \"aliases\": [\"sales\", \"total sales\"], \"options\": [\"revenue\", \"tracks_sold\", \"invoice_count\"], \"question\": \"Do you mean line revenue, units sold, or number of invoices?\"}]}"
      },
      {
        "step": 115,
        "title": "Deny a request for customer email context",
        "method": "CLI",
        "url": "uv run --locked schema-link link chinook.db 'Revenue by customer email'",
        "status": "Exit 0",
        "type": "stdout · JSON",
        "body": "{\"status\": \"restricted\", \"message\": \"Requested context is not authorized.\", \"latest_date\": null, \"selection_mode\": null, \"proposed_tables\": [], \"required_tables\": [], \"selected_tables\": [], \"added_bridges\": [], \"joins\": [], \"tables\": [], \"glossary\": [], \"clarifications\": []}"
      },
      {
        "step": 116,
        "title": "Reject a well-formed but invented table",
        "method": "CLI",
        "url": "uv run --locked schema-link link chinook.db 'Revenue by genre' --selection '{\"tables\":[\"Genre\",\"InvoiceLine\",\"Invented\"]}'",
        "status": "Exit 1",
        "type": "stderr",
        "body": "Error: Selection contains a missing or unauthorized table."
      }
    ],
    "tests": {
      "command": "uv run --locked pytest -q",
      "total": 29,
      "failures": 0,
      "errors": 0,
      "result": "29 passed",
      "step": 118
    },
    "note": "The default proposal is deterministic, not a live LLM. Projected DDL is an authorized description, not a migration. Free-text sample values are masked; numeric values in the approved fixture and validated ISO dates are retained. The authorization view is explicitly scoped to five tables, not a complete production security system. Known restricted question detection is supplementary, not full semantic understanding. No generated SQL is executed."
  },
  "review": {
    "id": 120,
    "title": "Learning and confidence checklist",
    "description": "Check only skills you can explain and reproduce independently. This is self-assessment, not measured mastery.",
    "items": [
      {
        "id": "dependencies",
        "label": "I can reuse the real earlier structured output, glossary and database packages.",
        "step": 11
      },
      {
        "id": "policy",
        "label": "I can define a table and column allowlist with deny-by-default behavior.",
        "step": 18
      },
      {
        "id": "metadata",
        "label": "I can discover authorized table names through bound metadata filters.",
        "step": 27
      },
      {
        "id": "columns",
        "label": "I can validate actual approved column metadata without exposing other columns.",
        "step": 29
      },
      {
        "id": "keys",
        "label": "I can read actual authorized foreign keys and avoid partial composite relationships.",
        "step": 31
      },
      {
        "id": "ddl",
        "label": "I can construct projected CREATE statements from selected approved columns and keys.",
        "step": 33
      },
      {
        "id": "mask",
        "label": "I can redact free-text samples and retain only validated safe value shapes.",
        "step": 35
      },
      {
        "id": "sample",
        "label": "I can retrieve at most three rows using explicit approved columns and primary-key ordering.",
        "step": 37
      },
      {
        "id": "structured",
        "label": "I can validate bounded strict table-selection JSON and reject duplicate names.",
        "step": 42
      },
      {
        "id": "roots",
        "label": "I can derive required formula roots and relevant date-source tables from the glossary.",
        "step": 47
      },
      {
        "id": "path",
        "label": "I can find real join bridges with deterministic breadth-first search.",
        "step": 51
      },
      {
        "id": "semantic",
        "label": "I can reject missing, unauthorized and irrelevant table proposals.",
        "step": 53
      },
      {
        "id": "pause",
        "label": "I can pause ambiguous or unknown questions before sampling schema.",
        "step": 66
      },
      {
        "id": "trace",
        "label": "I can verify actual selected-only sample and column metadata reads using SQLite tracing.",
        "step": 94
      },
      {
        "id": "bounds",
        "label": "I can enforce the question, table, sample and context size limits.",
        "step": 97
      },
      {
        "id": "verify",
        "label": "I can run the real regression suite and confirm the read-only database remains unchanged.",
        "step": 118
      }
    ]
  }
};
