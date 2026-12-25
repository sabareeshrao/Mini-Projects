globalThis.MINI_PROJECT = {
  "title": "Ambiguous Question Clarification",
  "projectId": "ai-d04-m06-ambiguous-question-clarification",
  "stack": "Python 3.12 · SQLite · Pydantic · uv · pytest · optional Ollama",
  "files": [
    "pyproject.toml",
    "src/sql_clarify/__init__.py",
    "src/sql_clarify/rules.py",
    "src/sql_clarify/state.py",
    "src/sql_clarify/session.py",
    "src/sql_clarify/fixture.py",
    "src/sql_clarify/cli.py",
    "tests/test_session.py"
  ],
  "intro": {
    "id": 0,
    "title": "Introduction — clarify ambiguous business questions",
    "phase": "Before you write code",
    "path": null,
    "snapshot": null,
    "highlight": [],
    "goal": "Pause and resume SQL generation with explicit user clarification.",
    "mentor": [
      "Build the explicit clarification stage of a Text-to-SQL agent. Recognize the three ambiguous D04-M02 benchmark questions and an unspecified revenue comparison, pause before generating SQL, offer precise meanings and persist typed conversation state. Resume only after a validated answer, preserving the original question and history. Reuse D04-M05's actual generator and upstream schema linker. Scripted fixtures exercise all ten choices; optional local model inference is not verified. Never execute generated SQL.",
      "Complete D04-M05 and D04-M02 first. Use Python 3.12, uv and Bash/Git Bash. Prior packages are real path dependencies. The browser is a static learning replay, not a model or database server. Scripted replies are not model inference. Optional --live uses the prior local Ollama provider; requires a running server and installed llama3.1:8b."
    ],
    "check": "Why ask a question before choosing a business metric?",
    "links": [],
    "command": null,
    "output": null,
    "overview": {
      "headline": "Ambiguous Question Clarification",
      "description": "Build the explicit clarification stage of a Text-to-SQL agent. Recognize the three ambiguous D04-M02 benchmark questions and an unspecified revenue comparison, pause before generating SQL, offer precise meanings and persist typed conversation state. Resume only after a validated answer, preserving the original question and history. Reuse D04-M05's actual generator and upstream schema linker. Scripted fixtures exercise all ten choices; optional local model inference is not verified. Never execute generated SQL.",
      "flow": [
        {
          "label": "Ambiguous question",
          "detail": "Who are our best customers?"
        },
        {
          "label": "Pending clarification",
          "detail": "Revenue or invoice count? · generation: null"
        },
        {
          "label": "Explicit resolution",
          "detail": "Validated choice with original question and history"
        },
        {
          "label": "Resumed generation",
          "detail": "Actual prior schema-grounded generator · unexecuted draft"
        }
      ],
      "examples": [
        {
          "request": "sql-clarify start chinook.db 'Who are our best customers?'",
          "status": "pending · 0 model calls",
          "body": "Do you mean highest total line revenue or most invoices?"
        },
        {
          "request": "sql-clarify resume chinook.db a01.json --choice top_revenue",
          "status": "draft · 1 completion",
          "body": "Explicit ranking by line revenue. Original question preserved."
        },
        {
          "request": "sql-clarify resume chinook.db a01.json --choice genre_units",
          "status": "Exit 1",
          "body": "Reject mismatched choice; no completion."
        }
      ],
      "prerequisites": "Complete D04-M05 and D04-M02 first. Use Python 3.12, uv and Bash/Git Bash. Prior packages are real path dependencies. The browser is a static learning replay, not a model or database server. Scripted replies are not model inference. Optional --live uses the prior local Ollama provider; requires a running server and installed llama3.1:8b.",
      "roadmap": [
        "Install prior real dependencies.",
        "Define recognized ambiguity and precise options.",
        "Preserve versioned session and answer history.",
        "Pause or resume with validated answers.",
        "Connect fixture and installed CLI.",
        "Verify all offered choices and no query execution."
      ],
      "concepts": [
        {
          "name": "Ambiguity",
          "description": "A phrase may have multiple business meanings, such as best customers by revenue or invoice count."
        },
        {
          "name": "Clarification",
          "description": "Ask a targeted question and present distinct options without guessing."
        },
        {
          "name": "Pending state",
          "description": "Store the question and offered choices with null generation."
        },
        {
          "name": "Resolution",
          "description": "Validate an explicit choice or complete restatement and preserve history."
        },
        {
          "name": "Resume",
          "description": "Pass the resolved business question to the actual generator once."
        },
        {
          "name": "Safety boundary",
          "description": "Generated SQL is still only a draft; validation and execution belong to later stages."
        }
      ],
      "metadata": [
        [
          "Difficulty",
          "Beginner · AI Day 04",
          "After the schema-grounded SQL generator."
        ],
        [
          "Programming language",
          "Python 3.12",
          "Typed state and transitions."
        ],
        [
          "Database",
          "SQLite · Chinook v1.4.5",
          "Prior authorized context only."
        ],
        [
          "Validation",
          "Pydantic 2.12.5",
          "Strict versioned conversation state."
        ],
        [
          "Build tool",
          "uv 0.13.15 + setuptools 80.9.0",
          "Locked dependencies."
        ],
        [
          "Reusable components",
          "sql-draft, schema-link, business-glossary 0.1.0",
          "Actual previous source packages."
        ],
        [
          "Interface",
          "Installed CLI · JSON",
          "Scripted default; optional local Ollama."
        ],
        [
          "Testing",
          "pytest 8.3.5",
          "Original benchmark and actual SQLite traces."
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
        "Start in the repository checkout to reuse the earlier installed generator. This new project will add explicit question clarification and conversation state without modifying earlier packages."
      ],
      "check": "Why locate the repository before installation?",
      "links": [],
      "command": "pwd",
      "output": "Expected: Mini-Projects repository root.",
      "focus": null,
      "eventId": "step:1"
    },
    {
      "id": 2,
      "title": "Create the clarification application",
      "phase": "Package foundation",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the clarification application",
      "mentor": [
        "Create a separate application directory for the new conversation boundary. It will pause ambiguous requests and call the earlier generator only after an explicit resolution."
      ],
      "check": "What responsibility belongs to this project?",
      "links": [],
      "command": "mkdir -p ai-d04-m06-ambiguous-question-clarification/project",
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
        "Enter this independent application directory before creating configuration and source. Subsequent local commands use this directory unless the lesson specifically returns to the repository root."
      ],
      "check": "Where will a relative session JSON file be created?",
      "links": [],
      "command": "cd ai-d04-m06-ambiguous-question-clarification/project",
      "output": "Expected: inside the clarification application.",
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
        "Confirm the interpreter shared by the completed glossary, schema linker and SQL generator. The new state contract will use the same strict typed validation library."
      ],
      "check": "Which minor Python release is supported?",
      "links": [],
      "command": "python --version",
      "output": "Expected: Python 3.12.x",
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
        "Check the version of uv before resolving the installed dependencies. The previous generator and its transitive packages will be versioned through the new independent lockfile."
      ],
      "check": "What does uv sync install?",
      "links": [],
      "command": "uv --version",
      "output": "Expected: uv 0.13.15",
      "focus": null,
      "eventId": "step:5"
    },
    {
      "id": 6,
      "title": "Create source directory",
      "phase": "Package foundation",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create source directory",
      "mentor": [
        "Create the importable source directory for this application. Separate supported clarification choices, conversation state, orchestration and adapters so each responsibility remains understandable to a beginner."
      ],
      "check": "Why separate conversation state from fixture responses?",
      "links": [],
      "command": "mkdir -p src/sql_clarify",
      "output": "Expected: src/sql_clarify created.",
      "focus": null,
      "eventId": "step:6"
    },
    {
      "id": 7,
      "title": "Create regression test directory",
      "phase": "Package foundation",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create regression test directory",
      "mentor": [
        "Create a dedicated test directory before implementing conversation transitions. The suite will read the actual prior benchmark and verify no generated SQL is executed during clarification."
      ],
      "check": "Which previous dataset supplies the ambiguous benchmark cases?",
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
        "Create the configuration file before adding its build and dependency information. The completed SQL generator is the main dependency rather than a copied replacement pipeline."
      ],
      "check": "What information belongs in pyproject.toml?",
      "links": [],
      "command": "touch pyproject.toml",
      "output": "Expected: empty pyproject.toml created.",
      "focus": null,
      "eventId": "file:pyproject.toml"
    },
    {
      "id": 9,
      "title": "Choose the existing build backend",
      "phase": "Package foundation",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n",
      "highlight": [
        [
          1,
          3
        ]
      ],
      "goal": "Choose the existing build backend",
      "mentor": [
        "Begin with the same pinned setuptools backend used by the previous Python projects. This keeps installing the conversation application consistent with the earlier learning environment."
      ],
      "check": "Which backend builds the distribution?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:9"
    },
    {
      "id": 10,
      "title": "Pin the real previous generation and validation packages",
      "phase": "Package foundation",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"sql-clarify\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"sql-draft==0.1.0\", \"schema-link==0.1.0\", \"business-glossary==0.1.0\",\n    \"structured-output-generator==0.1.0\", \"prompt-controls==0.1.0\", \"pydantic==2.12.5\",\n]\n",
      "highlight": [
        [
          5,
          12
        ]
      ],
      "goal": "Pin the real previous generation and validation packages",
      "mentor": [
        "Name the independent clarification distribution and declare direct runtime dependencies. The actual prior generator, schema linker, glossary and shared validation contracts remain separate installed packages."
      ],
      "check": "Why depend on sql-draft rather than recreate SQL generation?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:10"
    },
    {
      "id": 11,
      "title": "Resolve the previous components from the repository",
      "phase": "Package foundation",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"sql-clarify\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"sql-draft==0.1.0\", \"schema-link==0.1.0\", \"business-glossary==0.1.0\",\n    \"structured-output-generator==0.1.0\", \"prompt-controls==0.1.0\", \"pydantic==2.12.5\",\n]\n\n[tool.uv.sources]\nsql-draft = { path = \"../../ai-d04-m05-text-to-sql-generator/project\" }\nschema-link = { path = \"../../ai-d04-m04-schema-linking/project\" }\nbusiness-glossary = { path = \"../../ai-d04-m03-business-glossary/project\" }\nstructured-output-generator = { path = \"../../ai-d01-m02-structured-output-generator/project\" }\nprompt-controls = { path = \"../../ai-d01-m26-model-messages-and-prompts/project\" }\nchinook-gold = { path = \"../../ai-d04-m02-chinook-gold-dataset/project\" }\nstore-sql = { path = \"../../ai-d04-m01-sql-query-fundamentals/project\" }\n",
      "highlight": [
        [
          14,
          21
        ]
      ],
      "goal": "Resolve the previous components from the repository",
      "mentor": [
        "Specify where uv finds the earlier installed packages and their transitive dependencies. We will verify actual imports and invoke the real generation function during resumed requests."
      ],
      "check": "How does the new package obtain the existing generator source?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:11"
    },
    {
      "id": 12,
      "title": "Register the installed conversation command",
      "phase": "Package foundation",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"sql-clarify\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"sql-draft==0.1.0\", \"schema-link==0.1.0\", \"business-glossary==0.1.0\",\n    \"structured-output-generator==0.1.0\", \"prompt-controls==0.1.0\", \"pydantic==2.12.5\",\n]\n\n[tool.uv.sources]\nsql-draft = { path = \"../../ai-d04-m05-text-to-sql-generator/project\" }\nschema-link = { path = \"../../ai-d04-m04-schema-linking/project\" }\nbusiness-glossary = { path = \"../../ai-d04-m03-business-glossary/project\" }\nstructured-output-generator = { path = \"../../ai-d01-m02-structured-output-generator/project\" }\nprompt-controls = { path = \"../../ai-d01-m26-model-messages-and-prompts/project\" }\nchinook-gold = { path = \"../../ai-d04-m02-chinook-gold-dataset/project\" }\nstore-sql = { path = \"../../ai-d04-m01-sql-query-fundamentals/project\" }\n\n[project.scripts]\nsql-clarify = \"sql_clarify.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]\n",
      "highlight": [
        [
          23,
          30
        ]
      ],
      "goal": "Register the installed conversation command",
      "mentor": [
        "Add a console script for starting and resuming a clarification session. Source discovery locates the new package and pytest is available in the development environment."
      ],
      "check": "What Python function does sql-clarify call?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:12"
    },
    {
      "id": 13,
      "title": "Create the package initializer",
      "phase": "Package foundation",
      "path": "src/sql_clarify/__init__.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the package initializer",
      "mentor": [
        "Create the empty initializer before adding the package version. Later projects can import the bounded clarification state interface without altering the previous generator or glossary."
      ],
      "check": "Why use a distinct package?",
      "links": [],
      "command": "touch src/sql_clarify/__init__.py",
      "output": "Expected: empty src/sql_clarify/__init__.py created.",
      "focus": null,
      "eventId": "file:src/sql_clarify/__init__.py"
    },
    {
      "id": 14,
      "title": "Expose the clarification package version",
      "phase": "Package foundation",
      "path": "src/sql_clarify/__init__.py",
      "snapshot": "__version__ = \"0.1.0\"\n",
      "highlight": [
        [
          1,
          1
        ]
      ],
      "goal": "Expose the clarification package version",
      "mentor": [
        "Declare a version for this new public interface. Downstream graph integration can require this package explicitly while previous source and replay histories remain unchanged."
      ],
      "check": "What version identifies this implementation?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:14"
    },
    {
      "id": 15,
      "title": "Create explicit clarification rules",
      "phase": "Define clarification choices",
      "path": "src/sql_clarify/rules.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create explicit clarification rules",
      "mentor": [
        "Before implementing the state machine, define bounded recognized ambiguous questions. Each offered answer will map to a fully specified question using existing business glossary terms."
      ],
      "check": "Why offer choices rather than guess?",
      "links": [],
      "command": "touch src/sql_clarify/rules.py",
      "output": "Expected: empty src/sql_clarify/rules.py created.",
      "focus": null,
      "eventId": "file:src/sql_clarify/rules.py"
    },
    {
      "id": 16,
      "title": "Import typed records and the shared tokenizer",
      "phase": "Define clarification choices",
      "path": "src/sql_clarify/rules.py",
      "snapshot": "import re\nfrom dataclasses import dataclass\n\nfrom business_glossary.catalog import tokens\n",
      "highlight": [
        [
          1,
          4
        ]
      ],
      "goal": "Import typed records and the shared tokenizer",
      "mentor": [
        "Reuse the glossary tokenizer to compare known question variants consistently. Typed immutable data records hold internal rule definitions and resolved questions separately from displayed choice labels."
      ],
      "check": "What is a choice label?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:16"
    },
    {
      "id": 17,
      "title": "Define an explicit internal option record",
      "phase": "Define clarification choices",
      "path": "src/sql_clarify/rules.py",
      "snapshot": "import re\nfrom dataclasses import dataclass\n\nfrom business_glossary.catalog import tokens\n\n\n@dataclass(frozen=True)\nclass Option:\n    id: str\n    label: str\n    resolved_question: str\n",
      "highlight": [
        [
          7,
          11
        ]
      ],
      "goal": "Define an explicit internal option record",
      "mentor": [
        "Each option needs a stable ID, human-readable meaning and a fully restated question. The resolved question is prepared internally rather than interpolating arbitrary user text."
      ],
      "check": "Why give options stable IDs?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:17"
    },
    {
      "id": 18,
      "title": "Define a recognition rule and its options",
      "phase": "Define clarification choices",
      "path": "src/sql_clarify/rules.py",
      "snapshot": "import re\nfrom dataclasses import dataclass\n\nfrom business_glossary.catalog import tokens\n\n\n@dataclass(frozen=True)\nclass Option:\n    id: str\n    label: str\n    resolved_question: str\n\n\n@dataclass(frozen=True)\nclass Rule:\n    id: str\n    examples: tuple[str, ...]\n    question: str\n    options: tuple[Option, ...]\n",
      "highlight": [
        [
          14,
          19
        ]
      ],
      "goal": "Define a recognition rule and its options",
      "mentor": [
        "Group known question variants, the clarifying question and permitted options in one record. These curated cases are an inspectable policy, not a generalized natural language classifier."
      ],
      "check": "What does a clarification rule contain?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:18"
    },
    {
      "id": 19,
      "title": "Offer distinct meanings of best customers",
      "phase": "Define clarification choices",
      "path": "src/sql_clarify/rules.py",
      "snapshot": "import re\nfrom dataclasses import dataclass\n\nfrom business_glossary.catalog import tokens\n\n\n@dataclass(frozen=True)\nclass Option:\n    id: str\n    label: str\n    resolved_question: str\n\n\n@dataclass(frozen=True)\nclass Rule:\n    id: str\n    examples: tuple[str, ...]\n    question: str\n    options: tuple[Option, ...]\n\n\nBEST = Rule(\"best_customers\", (\"Who are our best customers?\", \"Best customers?\", \"Top customers?\"),\n    \"Do you mean highest total line revenue or most invoices?\", (\n        Option(\"top_revenue\", \"Top five by line revenue (cents); ties by ID\",\n               \"Which five purchasing customers rank highest by total line revenue in cents? Group by Invoice.CustomerId and break ties by ID.\"),\n        Option(\"top_invoices\", \"Top five by invoice count; ties by ID\",\n               \"Which five purchasing customers have the highest invoice count? Group by Invoice.CustomerId and break ties by ID.\"),\n    ))\n",
      "highlight": [
        [
          22,
          28
        ]
      ],
      "goal": "Offer distinct meanings of best customers",
      "mentor": [
        "Start with the first ambiguous benchmark: best customers could mean revenue or invoice count. Include a five-customer ranking and explicit tie breaking in both resolved definitions."
      ],
      "check": "What does best customers fail to specify?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:19"
    },
    {
      "id": 20,
      "title": "Distinguish catalog availability from actual purchases",
      "phase": "Define clarification choices",
      "path": "src/sql_clarify/rules.py",
      "snapshot": "import re\nfrom dataclasses import dataclass\n\nfrom business_glossary.catalog import tokens\n\n\n@dataclass(frozen=True)\nclass Option:\n    id: str\n    label: str\n    resolved_question: str\n\n\n@dataclass(frozen=True)\nclass Rule:\n    id: str\n    examples: tuple[str, ...]\n    question: str\n    options: tuple[Option, ...]\n\n\nBEST = Rule(\"best_customers\", (\"Who are our best customers?\", \"Best customers?\", \"Top customers?\"),\n    \"Do you mean highest total line revenue or most invoices?\", (\n        Option(\"top_revenue\", \"Top five by line revenue (cents); ties by ID\",\n               \"Which five purchasing customers rank highest by total line revenue in cents? Group by Invoice.CustomerId and break ties by ID.\"),\n        Option(\"top_invoices\", \"Top five by invoice count; ties by ID\",\n               \"Which five purchasing customers have the highest invoice count? Group by Invoice.CustomerId and break ties by ID.\"),\n    ))\n\n\nPOPULAR = Rule(\"popular_genres\", (\"What are our most popular genres?\", \"Most popular genres?\"),\n    \"Do you mean the most catalog tracks or the most units sold?\", (\n        Option(\"genre_catalog\", \"Top five by catalog tracks; ties by name\",\n               \"Which five genres have the most catalog tracks? Break ties by genre name.\"),\n        Option(\"genre_units\", \"Top five by purchased units; ties by name\",\n               \"Which five genres have the most tracks sold? Break ties by genre name.\"),\n    ))\n",
      "highlight": [
        [
          31,
          37
        ]
      ],
      "goal": "Distinguish catalog availability from actual purchases",
      "mentor": [
        "Next resolve most popular genres using two meanings that have different business formulas. Catalog track count includes unsold tracks, while tracks sold measures invoice-line quantities."
      ],
      "check": "Why are catalog tracks and units sold different?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:20"
    },
    {
      "id": 21,
      "title": "Ask for both a metric and a dataset-relative period",
      "phase": "Define clarification choices",
      "path": "src/sql_clarify/rules.py",
      "snapshot": "import re\nfrom dataclasses import dataclass\n\nfrom business_glossary.catalog import tokens\n\n\n@dataclass(frozen=True)\nclass Option:\n    id: str\n    label: str\n    resolved_question: str\n\n\n@dataclass(frozen=True)\nclass Rule:\n    id: str\n    examples: tuple[str, ...]\n    question: str\n    options: tuple[Option, ...]\n\n\nBEST = Rule(\"best_customers\", (\"Who are our best customers?\", \"Best customers?\", \"Top customers?\"),\n    \"Do you mean highest total line revenue or most invoices?\", (\n        Option(\"top_revenue\", \"Top five by line revenue (cents); ties by ID\",\n               \"Which five purchasing customers rank highest by total line revenue in cents? Group by Invoice.CustomerId and break ties by ID.\"),\n        Option(\"top_invoices\", \"Top five by invoice count; ties by ID\",\n               \"Which five purchasing customers have the highest invoice count? Group by Invoice.CustomerId and break ties by ID.\"),\n    ))\n\n\nPOPULAR = Rule(\"popular_genres\", (\"What are our most popular genres?\", \"Most popular genres?\"),\n    \"Do you mean the most catalog tracks or the most units sold?\", (\n        Option(\"genre_catalog\", \"Top five by catalog tracks; ties by name\",\n               \"Which five genres have the most catalog tracks? Break ties by genre name.\"),\n        Option(\"genre_units\", \"Top five by purchased units; ties by name\",\n               \"Which five genres have the most tracks sold? Break ties by genre name.\"),\n    ))\n\n\nRECENT = Rule(\"recent_sales\", (\"How are recent sales doing?\", \"Recent sales?\"),\n    \"What period and metric should I use: last 30 dataset days revenue, or another interval or invoice count?\", (\n        Option(\"revenue_30\", \"Line revenue (cents), last 30 dataset days\",\n               \"What was line revenue in cents during the last 30 dataset days, including the latest date?\"),\n        Option(\"count_30\", \"Invoice count, last 30 dataset days\",\n               \"What was the invoice count during the last 30 dataset days, including the latest date?\"),\n",
      "highlight": [
        [
          40,
          45
        ]
      ],
      "goal": "Ask for both a metric and a dataset-relative period",
      "mentor": [
        "The third benchmark leaves both sales meaning and recent period unclear. Offer combinations explicitly so selecting one answer resolves both dimensions without assuming the system date."
      ],
      "check": "Which two choices must recent sales resolve?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:21"
    },
    {
      "id": 22,
      "title": "Complete alternative ninety-day choices",
      "phase": "Define clarification choices",
      "path": "src/sql_clarify/rules.py",
      "snapshot": "import re\nfrom dataclasses import dataclass\n\nfrom business_glossary.catalog import tokens\n\n\n@dataclass(frozen=True)\nclass Option:\n    id: str\n    label: str\n    resolved_question: str\n\n\n@dataclass(frozen=True)\nclass Rule:\n    id: str\n    examples: tuple[str, ...]\n    question: str\n    options: tuple[Option, ...]\n\n\nBEST = Rule(\"best_customers\", (\"Who are our best customers?\", \"Best customers?\", \"Top customers?\"),\n    \"Do you mean highest total line revenue or most invoices?\", (\n        Option(\"top_revenue\", \"Top five by line revenue (cents); ties by ID\",\n               \"Which five purchasing customers rank highest by total line revenue in cents? Group by Invoice.CustomerId and break ties by ID.\"),\n        Option(\"top_invoices\", \"Top five by invoice count; ties by ID\",\n               \"Which five purchasing customers have the highest invoice count? Group by Invoice.CustomerId and break ties by ID.\"),\n    ))\n\n\nPOPULAR = Rule(\"popular_genres\", (\"What are our most popular genres?\", \"Most popular genres?\"),\n    \"Do you mean the most catalog tracks or the most units sold?\", (\n        Option(\"genre_catalog\", \"Top five by catalog tracks; ties by name\",\n               \"Which five genres have the most catalog tracks? Break ties by genre name.\"),\n        Option(\"genre_units\", \"Top five by purchased units; ties by name\",\n               \"Which five genres have the most tracks sold? Break ties by genre name.\"),\n    ))\n\n\nRECENT = Rule(\"recent_sales\", (\"How are recent sales doing?\", \"Recent sales?\"),\n    \"What period and metric should I use: last 30 dataset days revenue, or another interval or invoice count?\", (\n        Option(\"revenue_30\", \"Line revenue (cents), last 30 dataset days\",\n               \"What was line revenue in cents during the last 30 dataset days, including the latest date?\"),\n        Option(\"count_30\", \"Invoice count, last 30 dataset days\",\n               \"What was the invoice count during the last 30 dataset days, including the latest date?\"),\n        Option(\"revenue_90\", \"Line revenue (cents), last 90 dataset days\",\n               \"What was line revenue in cents during the last 90 dataset days, including the latest date?\"),\n        Option(\"count_90\", \"Invoice count, last 90 dataset days\",\n               \"What was the invoice count during the last 90 dataset days, including the latest date?\"),\n    ))\n",
      "highlight": [
        [
          46,
          50
        ]
      ],
      "goal": "Complete alternative ninety-day choices",
      "mentor": [
        "Provide a second time window for each metric. The exact option IDs identify all four supported combinations, so an incomplete or invented reply cannot select a draft."
      ],
      "check": "Why must selection identify a complete option?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:22"
    },
    {
      "id": 23,
      "title": "Ask which two periods should be compared",
      "phase": "Define clarification choices",
      "path": "src/sql_clarify/rules.py",
      "snapshot": "import re\nfrom dataclasses import dataclass\n\nfrom business_glossary.catalog import tokens\n\n\n@dataclass(frozen=True)\nclass Option:\n    id: str\n    label: str\n    resolved_question: str\n\n\n@dataclass(frozen=True)\nclass Rule:\n    id: str\n    examples: tuple[str, ...]\n    question: str\n    options: tuple[Option, ...]\n\n\nBEST = Rule(\"best_customers\", (\"Who are our best customers?\", \"Best customers?\", \"Top customers?\"),\n    \"Do you mean highest total line revenue or most invoices?\", (\n        Option(\"top_revenue\", \"Top five by line revenue (cents); ties by ID\",\n               \"Which five purchasing customers rank highest by total line revenue in cents? Group by Invoice.CustomerId and break ties by ID.\"),\n        Option(\"top_invoices\", \"Top five by invoice count; ties by ID\",\n               \"Which five purchasing customers have the highest invoice count? Group by Invoice.CustomerId and break ties by ID.\"),\n    ))\n\n\nPOPULAR = Rule(\"popular_genres\", (\"What are our most popular genres?\", \"Most popular genres?\"),\n    \"Do you mean the most catalog tracks or the most units sold?\", (\n        Option(\"genre_catalog\", \"Top five by catalog tracks; ties by name\",\n               \"Which five genres have the most catalog tracks? Break ties by genre name.\"),\n        Option(\"genre_units\", \"Top five by purchased units; ties by name\",\n               \"Which five genres have the most tracks sold? Break ties by genre name.\"),\n    ))\n\n\nRECENT = Rule(\"recent_sales\", (\"How are recent sales doing?\", \"Recent sales?\"),\n    \"What period and metric should I use: last 30 dataset days revenue, or another interval or invoice count?\", (\n        Option(\"revenue_30\", \"Line revenue (cents), last 30 dataset days\",\n               \"What was line revenue in cents during the last 30 dataset days, including the latest date?\"),\n        Option(\"count_30\", \"Invoice count, last 30 dataset days\",\n               \"What was the invoice count during the last 30 dataset days, including the latest date?\"),\n        Option(\"revenue_90\", \"Line revenue (cents), last 90 dataset days\",\n               \"What was line revenue in cents during the last 90 dataset days, including the latest date?\"),\n        Option(\"count_90\", \"Invoice count, last 90 dataset days\",\n               \"What was the invoice count during the last 90 dataset days, including the latest date?\"),\n    ))\n\n\nCOMPARE = Rule(\"compare_revenue\", (\"Compare revenue\", \"Compare our revenue\"),\n    \"Compare the latest and previous calendar year, or the latest and previous calendar month?\", (\n        Option(\"compare_year\", \"Latest calendar year vs previous calendar year\",\n               \"Compare line revenue in cents for the latest calendar year and previous year in the data, by year.\"),\n        Option(\"compare_month\", \"Latest calendar month vs previous calendar month\",\n               \"Compare line revenue in cents for the latest calendar month and previous month in the data, by month.\"),\n    ))\n",
      "highlight": [
        [
          53,
          59
        ]
      ],
      "goal": "Ask which two periods should be compared",
      "mentor": [
        "Add a focused comparison case beyond the benchmark. Comparing revenue without defining the periods is incomplete, so offer year-over-year or month-over-month dataset-relative comparison definitions."
      ],
      "check": "What is missing from compare revenue?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:23"
    },
    {
      "id": 24,
      "title": "Match only complete recognized question variants",
      "phase": "Define clarification choices",
      "path": "src/sql_clarify/rules.py",
      "snapshot": "import re\nfrom dataclasses import dataclass\n\nfrom business_glossary.catalog import tokens\n\n\n@dataclass(frozen=True)\nclass Option:\n    id: str\n    label: str\n    resolved_question: str\n\n\n@dataclass(frozen=True)\nclass Rule:\n    id: str\n    examples: tuple[str, ...]\n    question: str\n    options: tuple[Option, ...]\n\n\nBEST = Rule(\"best_customers\", (\"Who are our best customers?\", \"Best customers?\", \"Top customers?\"),\n    \"Do you mean highest total line revenue or most invoices?\", (\n        Option(\"top_revenue\", \"Top five by line revenue (cents); ties by ID\",\n               \"Which five purchasing customers rank highest by total line revenue in cents? Group by Invoice.CustomerId and break ties by ID.\"),\n        Option(\"top_invoices\", \"Top five by invoice count; ties by ID\",\n               \"Which five purchasing customers have the highest invoice count? Group by Invoice.CustomerId and break ties by ID.\"),\n    ))\n\n\nPOPULAR = Rule(\"popular_genres\", (\"What are our most popular genres?\", \"Most popular genres?\"),\n    \"Do you mean the most catalog tracks or the most units sold?\", (\n        Option(\"genre_catalog\", \"Top five by catalog tracks; ties by name\",\n               \"Which five genres have the most catalog tracks? Break ties by genre name.\"),\n        Option(\"genre_units\", \"Top five by purchased units; ties by name\",\n               \"Which five genres have the most tracks sold? Break ties by genre name.\"),\n    ))\n\n\nRECENT = Rule(\"recent_sales\", (\"How are recent sales doing?\", \"Recent sales?\"),\n    \"What period and metric should I use: last 30 dataset days revenue, or another interval or invoice count?\", (\n        Option(\"revenue_30\", \"Line revenue (cents), last 30 dataset days\",\n               \"What was line revenue in cents during the last 30 dataset days, including the latest date?\"),\n        Option(\"count_30\", \"Invoice count, last 30 dataset days\",\n               \"What was the invoice count during the last 30 dataset days, including the latest date?\"),\n        Option(\"revenue_90\", \"Line revenue (cents), last 90 dataset days\",\n               \"What was line revenue in cents during the last 90 dataset days, including the latest date?\"),\n        Option(\"count_90\", \"Invoice count, last 90 dataset days\",\n               \"What was the invoice count during the last 90 dataset days, including the latest date?\"),\n    ))\n\n\nCOMPARE = Rule(\"compare_revenue\", (\"Compare revenue\", \"Compare our revenue\"),\n    \"Compare the latest and previous calendar year, or the latest and previous calendar month?\", (\n        Option(\"compare_year\", \"Latest calendar year vs previous calendar year\",\n               \"Compare line revenue in cents for the latest calendar year and previous year in the data, by year.\"),\n        Option(\"compare_month\", \"Latest calendar month vs previous calendar month\",\n               \"Compare line revenue in cents for the latest calendar month and previous month in the data, by month.\"),\n    ))\n\n\nRULES = (BEST, POPULAR, RECENT, COMPARE)\n\n\ndef find_rule(question: str) -> Rule | None:\n    if not re.fullmatch(r\"[A-Za-z ?!.]+\", question):\n        return None\n    words = tokens(question)\n    return next((rule for rule in RULES if any(words == tokens(q) for q in rule.examples)), None)\n",
      "highlight": [
        [
          62,
          69
        ]
      ],
      "goal": "Match only complete recognized question variants",
      "mentor": [
        "Avoid discarding extra filters or constraints while recognizing canned ambiguity patterns. Match the entire token sequence and allow only simple English letters, whitespace and punctuation."
      ],
      "check": "Why not match a best-customers substring anywhere?",
      "links": [
        19,
        20,
        22
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:24"
    },
    {
      "id": 25,
      "title": "Recognize a vague recent-period cue without dropping filters",
      "phase": "Define clarification choices",
      "path": "src/sql_clarify/rules.py",
      "snapshot": "import re\nfrom dataclasses import dataclass\n\nfrom business_glossary.catalog import tokens\n\n\n@dataclass(frozen=True)\nclass Option:\n    id: str\n    label: str\n    resolved_question: str\n\n\n@dataclass(frozen=True)\nclass Rule:\n    id: str\n    examples: tuple[str, ...]\n    question: str\n    options: tuple[Option, ...]\n\n\nBEST = Rule(\"best_customers\", (\"Who are our best customers?\", \"Best customers?\", \"Top customers?\"),\n    \"Do you mean highest total line revenue or most invoices?\", (\n        Option(\"top_revenue\", \"Top five by line revenue (cents); ties by ID\",\n               \"Which five purchasing customers rank highest by total line revenue in cents? Group by Invoice.CustomerId and break ties by ID.\"),\n        Option(\"top_invoices\", \"Top five by invoice count; ties by ID\",\n               \"Which five purchasing customers have the highest invoice count? Group by Invoice.CustomerId and break ties by ID.\"),\n    ))\n\n\nPOPULAR = Rule(\"popular_genres\", (\"What are our most popular genres?\", \"Most popular genres?\"),\n    \"Do you mean the most catalog tracks or the most units sold?\", (\n        Option(\"genre_catalog\", \"Top five by catalog tracks; ties by name\",\n               \"Which five genres have the most catalog tracks? Break ties by genre name.\"),\n        Option(\"genre_units\", \"Top five by purchased units; ties by name\",\n               \"Which five genres have the most tracks sold? Break ties by genre name.\"),\n    ))\n\n\nRECENT = Rule(\"recent_sales\", (\"How are recent sales doing?\", \"Recent sales?\"),\n    \"What period and metric should I use: last 30 dataset days revenue, or another interval or invoice count?\", (\n        Option(\"revenue_30\", \"Line revenue (cents), last 30 dataset days\",\n               \"What was line revenue in cents during the last 30 dataset days, including the latest date?\"),\n        Option(\"count_30\", \"Invoice count, last 30 dataset days\",\n               \"What was the invoice count during the last 30 dataset days, including the latest date?\"),\n        Option(\"revenue_90\", \"Line revenue (cents), last 90 dataset days\",\n               \"What was line revenue in cents during the last 90 dataset days, including the latest date?\"),\n        Option(\"count_90\", \"Invoice count, last 90 dataset days\",\n               \"What was the invoice count during the last 90 dataset days, including the latest date?\"),\n    ))\n\n\nCOMPARE = Rule(\"compare_revenue\", (\"Compare revenue\", \"Compare our revenue\"),\n    \"Compare the latest and previous calendar year, or the latest and previous calendar month?\", (\n        Option(\"compare_year\", \"Latest calendar year vs previous calendar year\",\n               \"Compare line revenue in cents for the latest calendar year and previous year in the data, by year.\"),\n        Option(\"compare_month\", \"Latest calendar month vs previous calendar month\",\n               \"Compare line revenue in cents for the latest calendar month and previous month in the data, by month.\"),\n    ))\n\n\nRULES = (BEST, POPULAR, RECENT, COMPARE)\n\n\ndef find_rule(question: str) -> Rule | None:\n    if not re.fullmatch(r\"[A-Za-z ?!.]+\", question):\n        return None\n    words = tokens(question)\n    return next((rule for rule in RULES if any(words == tokens(q) for q in rule.examples)), None)\n\n\ndef vague_recent(question: str) -> bool:\n    words = set(tokens(question))\n    recent = bool(words & {\"recent\", \"recently\"})\n    explicit = bool(re.search(r\"\\b[1-9][0-9]* (?:dataset )?(?:days?|weeks?|months?|years?|quarters?)\\b\", question.casefold()))\n    return recent and not explicit\n",
      "highlight": [
        [
          72,
          76
        ]
      ],
      "goal": "Recognize a vague recent-period cue without dropping filters",
      "mentor": [
        "For additional questions outside the exact rules, detect recent wording without a stated time range. Ask for a complete restatement so any other original filters remain visible."
      ],
      "check": "What should happen to an unspecified recent revenue question?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:25"
    },
    {
      "id": 26,
      "title": "Create versioned conversation state",
      "phase": "Preserve conversation state",
      "path": "src/sql_clarify/state.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create versioned conversation state",
      "mentor": [
        "With the rule definitions ready, create a separate typed state contract. It preserves what the user originally asked, what was clarified and whether generation can proceed."
      ],
      "check": "Why store the original question separately?",
      "links": [],
      "command": "touch src/sql_clarify/state.py",
      "output": "Expected: empty src/sql_clarify/state.py created.",
      "focus": null,
      "eventId": "file:src/sql_clarify/state.py"
    },
    {
      "id": 27,
      "title": "Reuse prior validation, authorization and generation records",
      "phase": "Preserve conversation state",
      "path": "src/sql_clarify/state.py",
      "snapshot": "import json\nfrom typing import Literal\n\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError, model_validator\nfrom structured_output.schema import LanguageFact\nfrom schema_link.context import asks_restricted\nfrom schema_link.policy import MAX_QUESTION_BYTES\n",
      "highlight": [
        [
          1,
          7
        ]
      ],
      "goal": "Reuse prior validation, authorization and generation records",
      "mentor": [
        "Import the previous strict Pydantic configuration, question limit and generation result type. The state stores the real prior Generation object when a draft becomes available."
      ],
      "check": "Which type represents a completed prior generation result?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:27"
    },
    {
      "id": 28,
      "title": "Declare bounded state serialization and clarification turns",
      "phase": "Preserve conversation state",
      "path": "src/sql_clarify/state.py",
      "snapshot": "import json\nfrom typing import Literal\n\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError, model_validator\nfrom structured_output.schema import LanguageFact\nfrom schema_link.context import asks_restricted\nfrom schema_link.policy import MAX_QUESTION_BYTES\n\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import unique_object\n\n\nMAX_TURNS = 3\nMAX_STATE_BYTES = 16000\nSTRICT = ConfigDict(**LanguageFact.model_config, frozen=True)\n",
      "highlight": [
        [
          9,
          15
        ]
      ],
      "goal": "Declare bounded state serialization and clarification turns",
      "mentor": [
        "Reuse the actual draft record and duplicate-key check. Bound the number of explicit answers and serialized state size so the learner can inspect and replay transitions."
      ],
      "check": "How many explicit clarification answers can one session accept?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:28"
    },
    {
      "id": 29,
      "title": "Check bounded questions before any state transition",
      "phase": "Preserve conversation state",
      "path": "src/sql_clarify/state.py",
      "snapshot": "import json\nfrom typing import Literal\n\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError, model_validator\nfrom structured_output.schema import LanguageFact\nfrom schema_link.context import asks_restricted\nfrom schema_link.policy import MAX_QUESTION_BYTES\n\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import unique_object\n\n\nMAX_TURNS = 3\nMAX_STATE_BYTES = 16000\nSTRICT = ConfigDict(**LanguageFact.model_config, frozen=True)\n\n\ndef check_question(question: str) -> str:\n    if not isinstance(question, str) or not question.strip():\n        raise ValueError(\"Question must be nonempty.\")\n    if len(question.encode(\"utf-8\")) > MAX_QUESTION_BYTES:\n        raise ValueError(\"Question exceeds the byte limit.\")\n    if asks_restricted(question):\n        raise ValueError(\"Requested context is not authorized.\")\n    return question.strip()\n",
      "highlight": [
        [
          18,
          25
        ]
      ],
      "goal": "Check bounded questions before any state transition",
      "mentor": [
        "Use the same question byte limit and restricted terms as the actual upstream linker. Reject unusable or known restricted input before displaying rules or calling a provider."
      ],
      "check": "Why run the restriction check before matching clarification rules?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:29"
    },
    {
      "id": 30,
      "title": "Represent visible choices without exposing internal rewrite logic",
      "phase": "Preserve conversation state",
      "path": "src/sql_clarify/state.py",
      "snapshot": "import json\nfrom typing import Literal\n\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError, model_validator\nfrom structured_output.schema import LanguageFact\nfrom schema_link.context import asks_restricted\nfrom schema_link.policy import MAX_QUESTION_BYTES\n\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import unique_object\n\n\nMAX_TURNS = 3\nMAX_STATE_BYTES = 16000\nSTRICT = ConfigDict(**LanguageFact.model_config, frozen=True)\n\n\ndef check_question(question: str) -> str:\n    if not isinstance(question, str) or not question.strip():\n        raise ValueError(\"Question must be nonempty.\")\n    if len(question.encode(\"utf-8\")) > MAX_QUESTION_BYTES:\n        raise ValueError(\"Question exceeds the byte limit.\")\n    if asks_restricted(question):\n        raise ValueError(\"Requested context is not authorized.\")\n    return question.strip()\n\n\nclass Choice(BaseModel):\n    model_config = STRICT\n    id: str = Field(min_length=1, max_length=40)\n    label: str = Field(min_length=1, max_length=160)\n",
      "highlight": [
        [
          28,
          31
        ]
      ],
      "goal": "Represent visible choices without exposing internal rewrite logic",
      "mentor": [
        "A pending response should show stable IDs and understandable labels. Keep internal resolved questions in the rule definitions, not in the caller supplied public choice data."
      ],
      "check": "What is included in a visible choice record?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:30"
    },
    {
      "id": 31,
      "title": "Define the two supported clarification modes",
      "phase": "Preserve conversation state",
      "path": "src/sql_clarify/state.py",
      "snapshot": "import json\nfrom typing import Literal\n\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError, model_validator\nfrom structured_output.schema import LanguageFact\nfrom schema_link.context import asks_restricted\nfrom schema_link.policy import MAX_QUESTION_BYTES\n\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import unique_object\n\n\nMAX_TURNS = 3\nMAX_STATE_BYTES = 16000\nSTRICT = ConfigDict(**LanguageFact.model_config, frozen=True)\n\n\ndef check_question(question: str) -> str:\n    if not isinstance(question, str) or not question.strip():\n        raise ValueError(\"Question must be nonempty.\")\n    if len(question.encode(\"utf-8\")) > MAX_QUESTION_BYTES:\n        raise ValueError(\"Question exceeds the byte limit.\")\n    if asks_restricted(question):\n        raise ValueError(\"Requested context is not authorized.\")\n    return question.strip()\n\n\nclass Choice(BaseModel):\n    model_config = STRICT\n    id: str = Field(min_length=1, max_length=40)\n    label: str = Field(min_length=1, max_length=160)\n\n\nclass Clarification(BaseModel):\n    model_config = STRICT\n    kind: Literal[\"choice\", \"restatement\"]\n    rule_id: str | None\n    question: str = Field(min_length=1, max_length=400)\n    options: list[Choice] = Field(max_length=4)\n",
      "highlight": [
        [
          34,
          39
        ]
      ],
      "goal": "Define the two supported clarification modes",
      "mentor": [
        "A pending question can require an exact offered choice or a complete user restatement. The state records the actual question and any offered options explicitly."
      ],
      "check": "When should a full restatement be requested?",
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
      "title": "Reject inconsistent pending choice or restatement records",
      "phase": "Preserve conversation state",
      "path": "src/sql_clarify/state.py",
      "snapshot": "import json\nfrom typing import Literal\n\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError, model_validator\nfrom structured_output.schema import LanguageFact\nfrom schema_link.context import asks_restricted\nfrom schema_link.policy import MAX_QUESTION_BYTES\n\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import unique_object\n\n\nMAX_TURNS = 3\nMAX_STATE_BYTES = 16000\nSTRICT = ConfigDict(**LanguageFact.model_config, frozen=True)\n\n\ndef check_question(question: str) -> str:\n    if not isinstance(question, str) or not question.strip():\n        raise ValueError(\"Question must be nonempty.\")\n    if len(question.encode(\"utf-8\")) > MAX_QUESTION_BYTES:\n        raise ValueError(\"Question exceeds the byte limit.\")\n    if asks_restricted(question):\n        raise ValueError(\"Requested context is not authorized.\")\n    return question.strip()\n\n\nclass Choice(BaseModel):\n    model_config = STRICT\n    id: str = Field(min_length=1, max_length=40)\n    label: str = Field(min_length=1, max_length=160)\n\n\nclass Clarification(BaseModel):\n    model_config = STRICT\n    kind: Literal[\"choice\", \"restatement\"]\n    rule_id: str | None\n    question: str = Field(min_length=1, max_length=400)\n    options: list[Choice] = Field(max_length=4)\n\n    @model_validator(mode=\"after\")\n    def consistent(self):\n        if self.kind == \"choice\":\n            if not self.rule_id or not self.options or len({o.id for o in self.options}) != len(self.options):\n                raise ValueError(\"Choice clarification needs distinct options and a rule.\")\n        elif self.rule_id is not None or self.options:\n            raise ValueError(\"Restatement cannot contain rule choices.\")\n        return self\n",
      "highlight": [
        [
          41,
          48
        ]
      ],
      "goal": "Reject inconsistent pending choice or restatement records",
      "mentor": [
        "Check that known choice mode includes a rule and distinct offered choices. A restatement request instead has no rule ID or choice list to manipulate."
      ],
      "check": "Can a restatement request contain a fabricated option list?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:32"
    },
    {
      "id": 33,
      "title": "Record each explicit answer and its effective question",
      "phase": "Preserve conversation state",
      "path": "src/sql_clarify/state.py",
      "snapshot": "import json\nfrom typing import Literal\n\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError, model_validator\nfrom structured_output.schema import LanguageFact\nfrom schema_link.context import asks_restricted\nfrom schema_link.policy import MAX_QUESTION_BYTES\n\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import unique_object\n\n\nMAX_TURNS = 3\nMAX_STATE_BYTES = 16000\nSTRICT = ConfigDict(**LanguageFact.model_config, frozen=True)\n\n\ndef check_question(question: str) -> str:\n    if not isinstance(question, str) or not question.strip():\n        raise ValueError(\"Question must be nonempty.\")\n    if len(question.encode(\"utf-8\")) > MAX_QUESTION_BYTES:\n        raise ValueError(\"Question exceeds the byte limit.\")\n    if asks_restricted(question):\n        raise ValueError(\"Requested context is not authorized.\")\n    return question.strip()\n\n\nclass Choice(BaseModel):\n    model_config = STRICT\n    id: str = Field(min_length=1, max_length=40)\n    label: str = Field(min_length=1, max_length=160)\n\n\nclass Clarification(BaseModel):\n    model_config = STRICT\n    kind: Literal[\"choice\", \"restatement\"]\n    rule_id: str | None\n    question: str = Field(min_length=1, max_length=400)\n    options: list[Choice] = Field(max_length=4)\n\n    @model_validator(mode=\"after\")\n    def consistent(self):\n        if self.kind == \"choice\":\n            if not self.rule_id or not self.options or len({o.id for o in self.options}) != len(self.options):\n                raise ValueError(\"Choice clarification needs distinct options and a rule.\")\n        elif self.rule_id is not None or self.options:\n            raise ValueError(\"Restatement cannot contain rule choices.\")\n        return self\n\n\nclass Resolution(BaseModel):\n    model_config = STRICT\n    asked: str = Field(min_length=1, max_length=400)\n    answer: str = Field(min_length=1, max_length=500)\n    resolved_question: str = Field(min_length=1, max_length=500)\n",
      "highlight": [
        [
          51,
          55
        ]
      ],
      "goal": "Record each explicit answer and its effective question",
      "mentor": [
        "When the user answers, record the exact question that was asked, answer text and the full resolved request. This provides a reviewable history rather than silent replacement."
      ],
      "check": "What does each resolution record preserve?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:33"
    },
    {
      "id": 34,
      "title": "Define the versioned session fields",
      "phase": "Preserve conversation state",
      "path": "src/sql_clarify/state.py",
      "snapshot": "import json\nfrom typing import Literal\n\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError, model_validator\nfrom structured_output.schema import LanguageFact\nfrom schema_link.context import asks_restricted\nfrom schema_link.policy import MAX_QUESTION_BYTES\n\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import unique_object\n\n\nMAX_TURNS = 3\nMAX_STATE_BYTES = 16000\nSTRICT = ConfigDict(**LanguageFact.model_config, frozen=True)\n\n\ndef check_question(question: str) -> str:\n    if not isinstance(question, str) or not question.strip():\n        raise ValueError(\"Question must be nonempty.\")\n    if len(question.encode(\"utf-8\")) > MAX_QUESTION_BYTES:\n        raise ValueError(\"Question exceeds the byte limit.\")\n    if asks_restricted(question):\n        raise ValueError(\"Requested context is not authorized.\")\n    return question.strip()\n\n\nclass Choice(BaseModel):\n    model_config = STRICT\n    id: str = Field(min_length=1, max_length=40)\n    label: str = Field(min_length=1, max_length=160)\n\n\nclass Clarification(BaseModel):\n    model_config = STRICT\n    kind: Literal[\"choice\", \"restatement\"]\n    rule_id: str | None\n    question: str = Field(min_length=1, max_length=400)\n    options: list[Choice] = Field(max_length=4)\n\n    @model_validator(mode=\"after\")\n    def consistent(self):\n        if self.kind == \"choice\":\n            if not self.rule_id or not self.options or len({o.id for o in self.options}) != len(self.options):\n                raise ValueError(\"Choice clarification needs distinct options and a rule.\")\n        elif self.rule_id is not None or self.options:\n            raise ValueError(\"Restatement cannot contain rule choices.\")\n        return self\n\n\nclass Resolution(BaseModel):\n    model_config = STRICT\n    asked: str = Field(min_length=1, max_length=400)\n    answer: str = Field(min_length=1, max_length=500)\n    resolved_question: str = Field(min_length=1, max_length=500)\n\n\nclass Session(BaseModel):\n    model_config = STRICT\n    version: Literal[1]\n    original_question: str = Field(min_length=1, max_length=500)\n    effective_question: str = Field(min_length=1, max_length=500)\n    history: list[Resolution] = Field(max_length=MAX_TURNS)\n    status: Literal[\"pending\", \"draft\"]\n",
      "highlight": [
        [
          58,
          64
        ]
      ],
      "goal": "Define the versioned session fields",
      "mentor": [
        "Assemble original request, effective request and prior answers in a single versioned record. Explicit status separates a pending clarification from a completed but still unexecuted SQL draft."
      ],
      "check": "Which history field links to the current effective question?",
      "links": [
        33
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:34"
    },
    {
      "id": 35,
      "title": "Separate pending clarification from a real generated draft",
      "phase": "Preserve conversation state",
      "path": "src/sql_clarify/state.py",
      "snapshot": "import json\nfrom typing import Literal\n\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError, model_validator\nfrom structured_output.schema import LanguageFact\nfrom schema_link.context import asks_restricted\nfrom schema_link.policy import MAX_QUESTION_BYTES\n\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import unique_object\n\n\nMAX_TURNS = 3\nMAX_STATE_BYTES = 16000\nSTRICT = ConfigDict(**LanguageFact.model_config, frozen=True)\n\n\ndef check_question(question: str) -> str:\n    if not isinstance(question, str) or not question.strip():\n        raise ValueError(\"Question must be nonempty.\")\n    if len(question.encode(\"utf-8\")) > MAX_QUESTION_BYTES:\n        raise ValueError(\"Question exceeds the byte limit.\")\n    if asks_restricted(question):\n        raise ValueError(\"Requested context is not authorized.\")\n    return question.strip()\n\n\nclass Choice(BaseModel):\n    model_config = STRICT\n    id: str = Field(min_length=1, max_length=40)\n    label: str = Field(min_length=1, max_length=160)\n\n\nclass Clarification(BaseModel):\n    model_config = STRICT\n    kind: Literal[\"choice\", \"restatement\"]\n    rule_id: str | None\n    question: str = Field(min_length=1, max_length=400)\n    options: list[Choice] = Field(max_length=4)\n\n    @model_validator(mode=\"after\")\n    def consistent(self):\n        if self.kind == \"choice\":\n            if not self.rule_id or not self.options or len({o.id for o in self.options}) != len(self.options):\n                raise ValueError(\"Choice clarification needs distinct options and a rule.\")\n        elif self.rule_id is not None or self.options:\n            raise ValueError(\"Restatement cannot contain rule choices.\")\n        return self\n\n\nclass Resolution(BaseModel):\n    model_config = STRICT\n    asked: str = Field(min_length=1, max_length=400)\n    answer: str = Field(min_length=1, max_length=500)\n    resolved_question: str = Field(min_length=1, max_length=500)\n\n\nclass Session(BaseModel):\n    model_config = STRICT\n    version: Literal[1]\n    original_question: str = Field(min_length=1, max_length=500)\n    effective_question: str = Field(min_length=1, max_length=500)\n    history: list[Resolution] = Field(max_length=MAX_TURNS)\n    status: Literal[\"pending\", \"draft\"]\n    clarification: Clarification | None\n    generation: Generation | None\n    model_calls: int = Field(ge=0, le=MAX_TURNS + 1)\n",
      "highlight": [
        [
          65,
          67
        ]
      ],
      "goal": "Separate pending clarification from a real generated draft",
      "mentor": [
        "Store the prior generator's actual typed output only for completed draft sessions. Record completion requests separately so a zero-call policy clarification and model-requested clarification are distinguishable."
      ],
      "check": "What is generation while clarification is pending?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:35"
    },
    {
      "id": 36,
      "title": "Verify question integrity and history continuity",
      "phase": "Preserve conversation state",
      "path": "src/sql_clarify/state.py",
      "snapshot": "import json\nfrom typing import Literal\n\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError, model_validator\nfrom structured_output.schema import LanguageFact\nfrom schema_link.context import asks_restricted\nfrom schema_link.policy import MAX_QUESTION_BYTES\n\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import unique_object\n\n\nMAX_TURNS = 3\nMAX_STATE_BYTES = 16000\nSTRICT = ConfigDict(**LanguageFact.model_config, frozen=True)\n\n\ndef check_question(question: str) -> str:\n    if not isinstance(question, str) or not question.strip():\n        raise ValueError(\"Question must be nonempty.\")\n    if len(question.encode(\"utf-8\")) > MAX_QUESTION_BYTES:\n        raise ValueError(\"Question exceeds the byte limit.\")\n    if asks_restricted(question):\n        raise ValueError(\"Requested context is not authorized.\")\n    return question.strip()\n\n\nclass Choice(BaseModel):\n    model_config = STRICT\n    id: str = Field(min_length=1, max_length=40)\n    label: str = Field(min_length=1, max_length=160)\n\n\nclass Clarification(BaseModel):\n    model_config = STRICT\n    kind: Literal[\"choice\", \"restatement\"]\n    rule_id: str | None\n    question: str = Field(min_length=1, max_length=400)\n    options: list[Choice] = Field(max_length=4)\n\n    @model_validator(mode=\"after\")\n    def consistent(self):\n        if self.kind == \"choice\":\n            if not self.rule_id or not self.options or len({o.id for o in self.options}) != len(self.options):\n                raise ValueError(\"Choice clarification needs distinct options and a rule.\")\n        elif self.rule_id is not None or self.options:\n            raise ValueError(\"Restatement cannot contain rule choices.\")\n        return self\n\n\nclass Resolution(BaseModel):\n    model_config = STRICT\n    asked: str = Field(min_length=1, max_length=400)\n    answer: str = Field(min_length=1, max_length=500)\n    resolved_question: str = Field(min_length=1, max_length=500)\n\n\nclass Session(BaseModel):\n    model_config = STRICT\n    version: Literal[1]\n    original_question: str = Field(min_length=1, max_length=500)\n    effective_question: str = Field(min_length=1, max_length=500)\n    history: list[Resolution] = Field(max_length=MAX_TURNS)\n    status: Literal[\"pending\", \"draft\"]\n    clarification: Clarification | None\n    generation: Generation | None\n    model_calls: int = Field(ge=0, le=MAX_TURNS + 1)\n\n    @model_validator(mode=\"after\")\n    def consistent(self):\n        check_question(self.original_question)\n        check_question(self.effective_question)\n        for turn in self.history:\n            check_question(turn.resolved_question)\n        expected = self.history[-1].resolved_question if self.history else self.original_question\n",
      "highlight": [
        [
          69,
          75
        ]
      ],
      "goal": "Verify question integrity and history continuity",
      "mentor": [
        "Validate original and effective questions again when state is imported from JSON. The current question must agree with the most recent resolution, or with the original initially."
      ],
      "check": "What should a session without history contain?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:36"
    },
    {
      "id": 37,
      "title": "Reject a conflicting effective question",
      "phase": "Preserve conversation state",
      "path": "src/sql_clarify/state.py",
      "snapshot": "import json\nfrom typing import Literal\n\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError, model_validator\nfrom structured_output.schema import LanguageFact\nfrom schema_link.context import asks_restricted\nfrom schema_link.policy import MAX_QUESTION_BYTES\n\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import unique_object\n\n\nMAX_TURNS = 3\nMAX_STATE_BYTES = 16000\nSTRICT = ConfigDict(**LanguageFact.model_config, frozen=True)\n\n\ndef check_question(question: str) -> str:\n    if not isinstance(question, str) or not question.strip():\n        raise ValueError(\"Question must be nonempty.\")\n    if len(question.encode(\"utf-8\")) > MAX_QUESTION_BYTES:\n        raise ValueError(\"Question exceeds the byte limit.\")\n    if asks_restricted(question):\n        raise ValueError(\"Requested context is not authorized.\")\n    return question.strip()\n\n\nclass Choice(BaseModel):\n    model_config = STRICT\n    id: str = Field(min_length=1, max_length=40)\n    label: str = Field(min_length=1, max_length=160)\n\n\nclass Clarification(BaseModel):\n    model_config = STRICT\n    kind: Literal[\"choice\", \"restatement\"]\n    rule_id: str | None\n    question: str = Field(min_length=1, max_length=400)\n    options: list[Choice] = Field(max_length=4)\n\n    @model_validator(mode=\"after\")\n    def consistent(self):\n        if self.kind == \"choice\":\n            if not self.rule_id or not self.options or len({o.id for o in self.options}) != len(self.options):\n                raise ValueError(\"Choice clarification needs distinct options and a rule.\")\n        elif self.rule_id is not None or self.options:\n            raise ValueError(\"Restatement cannot contain rule choices.\")\n        return self\n\n\nclass Resolution(BaseModel):\n    model_config = STRICT\n    asked: str = Field(min_length=1, max_length=400)\n    answer: str = Field(min_length=1, max_length=500)\n    resolved_question: str = Field(min_length=1, max_length=500)\n\n\nclass Session(BaseModel):\n    model_config = STRICT\n    version: Literal[1]\n    original_question: str = Field(min_length=1, max_length=500)\n    effective_question: str = Field(min_length=1, max_length=500)\n    history: list[Resolution] = Field(max_length=MAX_TURNS)\n    status: Literal[\"pending\", \"draft\"]\n    clarification: Clarification | None\n    generation: Generation | None\n    model_calls: int = Field(ge=0, le=MAX_TURNS + 1)\n\n    @model_validator(mode=\"after\")\n    def consistent(self):\n        check_question(self.original_question)\n        check_question(self.effective_question)\n        for turn in self.history:\n            check_question(turn.resolved_question)\n        expected = self.history[-1].resolved_question if self.history else self.original_question\n        if self.effective_question != expected:\n            raise ValueError(\"Session history does not match effective question.\")\n",
      "highlight": [
        [
          76,
          77
        ]
      ],
      "goal": "Reject a conflicting effective question",
      "mentor": [
        "Compare the effective question with the original or last recorded resolution. This ensures imported state cannot independently substitute the current business question without changing its recorded history."
      ],
      "check": "What if the effective question disagrees with history?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:37"
    },
    {
      "id": 38,
      "title": "Check calls against recorded clarification turns",
      "phase": "Preserve conversation state",
      "path": "src/sql_clarify/state.py",
      "snapshot": "import json\nfrom typing import Literal\n\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError, model_validator\nfrom structured_output.schema import LanguageFact\nfrom schema_link.context import asks_restricted\nfrom schema_link.policy import MAX_QUESTION_BYTES\n\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import unique_object\n\n\nMAX_TURNS = 3\nMAX_STATE_BYTES = 16000\nSTRICT = ConfigDict(**LanguageFact.model_config, frozen=True)\n\n\ndef check_question(question: str) -> str:\n    if not isinstance(question, str) or not question.strip():\n        raise ValueError(\"Question must be nonempty.\")\n    if len(question.encode(\"utf-8\")) > MAX_QUESTION_BYTES:\n        raise ValueError(\"Question exceeds the byte limit.\")\n    if asks_restricted(question):\n        raise ValueError(\"Requested context is not authorized.\")\n    return question.strip()\n\n\nclass Choice(BaseModel):\n    model_config = STRICT\n    id: str = Field(min_length=1, max_length=40)\n    label: str = Field(min_length=1, max_length=160)\n\n\nclass Clarification(BaseModel):\n    model_config = STRICT\n    kind: Literal[\"choice\", \"restatement\"]\n    rule_id: str | None\n    question: str = Field(min_length=1, max_length=400)\n    options: list[Choice] = Field(max_length=4)\n\n    @model_validator(mode=\"after\")\n    def consistent(self):\n        if self.kind == \"choice\":\n            if not self.rule_id or not self.options or len({o.id for o in self.options}) != len(self.options):\n                raise ValueError(\"Choice clarification needs distinct options and a rule.\")\n        elif self.rule_id is not None or self.options:\n            raise ValueError(\"Restatement cannot contain rule choices.\")\n        return self\n\n\nclass Resolution(BaseModel):\n    model_config = STRICT\n    asked: str = Field(min_length=1, max_length=400)\n    answer: str = Field(min_length=1, max_length=500)\n    resolved_question: str = Field(min_length=1, max_length=500)\n\n\nclass Session(BaseModel):\n    model_config = STRICT\n    version: Literal[1]\n    original_question: str = Field(min_length=1, max_length=500)\n    effective_question: str = Field(min_length=1, max_length=500)\n    history: list[Resolution] = Field(max_length=MAX_TURNS)\n    status: Literal[\"pending\", \"draft\"]\n    clarification: Clarification | None\n    generation: Generation | None\n    model_calls: int = Field(ge=0, le=MAX_TURNS + 1)\n\n    @model_validator(mode=\"after\")\n    def consistent(self):\n        check_question(self.original_question)\n        check_question(self.effective_question)\n        for turn in self.history:\n            check_question(turn.resolved_question)\n        expected = self.history[-1].resolved_question if self.history else self.original_question\n        if self.effective_question != expected:\n            raise ValueError(\"Session history does not match effective question.\")\n        if self.model_calls > len(self.history) + 1:\n            raise ValueError(\"Session call count does not match its history.\")\n",
      "highlight": [
        [
          78,
          79
        ]
      ],
      "goal": "Check calls against recorded clarification turns",
      "mentor": [
        "Tie the recorded completion count to the number of transitions present in this state. This guards against inconsistent imported records without claiming server-side authentication or accounting."
      ],
      "check": "How many requests can each transition make?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:38"
    },
    {
      "id": 39,
      "title": "Enforce mutually exclusive session branches",
      "phase": "Preserve conversation state",
      "path": "src/sql_clarify/state.py",
      "snapshot": "import json\nfrom typing import Literal\n\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError, model_validator\nfrom structured_output.schema import LanguageFact\nfrom schema_link.context import asks_restricted\nfrom schema_link.policy import MAX_QUESTION_BYTES\n\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import unique_object\n\n\nMAX_TURNS = 3\nMAX_STATE_BYTES = 16000\nSTRICT = ConfigDict(**LanguageFact.model_config, frozen=True)\n\n\ndef check_question(question: str) -> str:\n    if not isinstance(question, str) or not question.strip():\n        raise ValueError(\"Question must be nonempty.\")\n    if len(question.encode(\"utf-8\")) > MAX_QUESTION_BYTES:\n        raise ValueError(\"Question exceeds the byte limit.\")\n    if asks_restricted(question):\n        raise ValueError(\"Requested context is not authorized.\")\n    return question.strip()\n\n\nclass Choice(BaseModel):\n    model_config = STRICT\n    id: str = Field(min_length=1, max_length=40)\n    label: str = Field(min_length=1, max_length=160)\n\n\nclass Clarification(BaseModel):\n    model_config = STRICT\n    kind: Literal[\"choice\", \"restatement\"]\n    rule_id: str | None\n    question: str = Field(min_length=1, max_length=400)\n    options: list[Choice] = Field(max_length=4)\n\n    @model_validator(mode=\"after\")\n    def consistent(self):\n        if self.kind == \"choice\":\n            if not self.rule_id or not self.options or len({o.id for o in self.options}) != len(self.options):\n                raise ValueError(\"Choice clarification needs distinct options and a rule.\")\n        elif self.rule_id is not None or self.options:\n            raise ValueError(\"Restatement cannot contain rule choices.\")\n        return self\n\n\nclass Resolution(BaseModel):\n    model_config = STRICT\n    asked: str = Field(min_length=1, max_length=400)\n    answer: str = Field(min_length=1, max_length=500)\n    resolved_question: str = Field(min_length=1, max_length=500)\n\n\nclass Session(BaseModel):\n    model_config = STRICT\n    version: Literal[1]\n    original_question: str = Field(min_length=1, max_length=500)\n    effective_question: str = Field(min_length=1, max_length=500)\n    history: list[Resolution] = Field(max_length=MAX_TURNS)\n    status: Literal[\"pending\", \"draft\"]\n    clarification: Clarification | None\n    generation: Generation | None\n    model_calls: int = Field(ge=0, le=MAX_TURNS + 1)\n\n    @model_validator(mode=\"after\")\n    def consistent(self):\n        check_question(self.original_question)\n        check_question(self.effective_question)\n        for turn in self.history:\n            check_question(turn.resolved_question)\n        expected = self.history[-1].resolved_question if self.history else self.original_question\n        if self.effective_question != expected:\n            raise ValueError(\"Session history does not match effective question.\")\n        if self.model_calls > len(self.history) + 1:\n            raise ValueError(\"Session call count does not match its history.\")\n        if self.status == \"pending\":\n            if self.clarification is None or self.generation is not None:\n                raise ValueError(\"Pending session cannot contain a SQL draft.\")\n        elif self.clarification is not None or self.generation is None:\n            raise ValueError(\"Draft session requires a generation and no clarification.\")\n        elif self.generation.status != \"draft\" or self.generation.draft.needs_clarification:\n            raise ValueError(\"Session requires a completed unexecuted draft.\")\n        return self\n",
      "highlight": [
        [
          80,
          87
        ]
      ],
      "goal": "Enforce mutually exclusive session branches",
      "mentor": [
        "A pending session must never carry a generation record. A completed session must contain a genuine draft-shaped result, with SQL present and no clarification left unresolved."
      ],
      "check": "Can a pending session retain old SQL from another turn?",
      "links": [
        35
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:39"
    },
    {
      "id": 40,
      "title": "Bound and serialize the versioned state",
      "phase": "Preserve conversation state",
      "path": "src/sql_clarify/state.py",
      "snapshot": "import json\nfrom typing import Literal\n\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError, model_validator\nfrom structured_output.schema import LanguageFact\nfrom schema_link.context import asks_restricted\nfrom schema_link.policy import MAX_QUESTION_BYTES\n\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import unique_object\n\n\nMAX_TURNS = 3\nMAX_STATE_BYTES = 16000\nSTRICT = ConfigDict(**LanguageFact.model_config, frozen=True)\n\n\ndef check_question(question: str) -> str:\n    if not isinstance(question, str) or not question.strip():\n        raise ValueError(\"Question must be nonempty.\")\n    if len(question.encode(\"utf-8\")) > MAX_QUESTION_BYTES:\n        raise ValueError(\"Question exceeds the byte limit.\")\n    if asks_restricted(question):\n        raise ValueError(\"Requested context is not authorized.\")\n    return question.strip()\n\n\nclass Choice(BaseModel):\n    model_config = STRICT\n    id: str = Field(min_length=1, max_length=40)\n    label: str = Field(min_length=1, max_length=160)\n\n\nclass Clarification(BaseModel):\n    model_config = STRICT\n    kind: Literal[\"choice\", \"restatement\"]\n    rule_id: str | None\n    question: str = Field(min_length=1, max_length=400)\n    options: list[Choice] = Field(max_length=4)\n\n    @model_validator(mode=\"after\")\n    def consistent(self):\n        if self.kind == \"choice\":\n            if not self.rule_id or not self.options or len({o.id for o in self.options}) != len(self.options):\n                raise ValueError(\"Choice clarification needs distinct options and a rule.\")\n        elif self.rule_id is not None or self.options:\n            raise ValueError(\"Restatement cannot contain rule choices.\")\n        return self\n\n\nclass Resolution(BaseModel):\n    model_config = STRICT\n    asked: str = Field(min_length=1, max_length=400)\n    answer: str = Field(min_length=1, max_length=500)\n    resolved_question: str = Field(min_length=1, max_length=500)\n\n\nclass Session(BaseModel):\n    model_config = STRICT\n    version: Literal[1]\n    original_question: str = Field(min_length=1, max_length=500)\n    effective_question: str = Field(min_length=1, max_length=500)\n    history: list[Resolution] = Field(max_length=MAX_TURNS)\n    status: Literal[\"pending\", \"draft\"]\n    clarification: Clarification | None\n    generation: Generation | None\n    model_calls: int = Field(ge=0, le=MAX_TURNS + 1)\n\n    @model_validator(mode=\"after\")\n    def consistent(self):\n        check_question(self.original_question)\n        check_question(self.effective_question)\n        for turn in self.history:\n            check_question(turn.resolved_question)\n        expected = self.history[-1].resolved_question if self.history else self.original_question\n        if self.effective_question != expected:\n            raise ValueError(\"Session history does not match effective question.\")\n        if self.model_calls > len(self.history) + 1:\n            raise ValueError(\"Session call count does not match its history.\")\n        if self.status == \"pending\":\n            if self.clarification is None or self.generation is not None:\n                raise ValueError(\"Pending session cannot contain a SQL draft.\")\n        elif self.clarification is not None or self.generation is None:\n            raise ValueError(\"Draft session requires a generation and no clarification.\")\n        elif self.generation.status != \"draft\" or self.generation.draft.needs_clarification:\n            raise ValueError(\"Session requires a completed unexecuted draft.\")\n        return self\n\n\ndef dump_session(session: Session) -> str:\n    text = session.model_dump_json(indent=2)\n    if len(text.encode(\"utf-8\")) > MAX_STATE_BYTES:\n        raise ValueError(\"Session exceeds its byte limit.\")\n    return text\n",
      "highlight": [
        [
          90,
          94
        ]
      ],
      "goal": "Bound and serialize the versioned state",
      "mentor": [
        "Convert the typed record including any nested generation to JSON. Enforce a hard byte limit before returning it so saved session files stay small and inspectable."
      ],
      "check": "Why use model_dump_json instead of manually assembling state strings?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:40"
    },
    {
      "id": 41,
      "title": "Validate imported JSON before allowing resume",
      "phase": "Preserve conversation state",
      "path": "src/sql_clarify/state.py",
      "snapshot": "import json\nfrom typing import Literal\n\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError, model_validator\nfrom structured_output.schema import LanguageFact\nfrom schema_link.context import asks_restricted\nfrom schema_link.policy import MAX_QUESTION_BYTES\n\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import unique_object\n\n\nMAX_TURNS = 3\nMAX_STATE_BYTES = 16000\nSTRICT = ConfigDict(**LanguageFact.model_config, frozen=True)\n\n\ndef check_question(question: str) -> str:\n    if not isinstance(question, str) or not question.strip():\n        raise ValueError(\"Question must be nonempty.\")\n    if len(question.encode(\"utf-8\")) > MAX_QUESTION_BYTES:\n        raise ValueError(\"Question exceeds the byte limit.\")\n    if asks_restricted(question):\n        raise ValueError(\"Requested context is not authorized.\")\n    return question.strip()\n\n\nclass Choice(BaseModel):\n    model_config = STRICT\n    id: str = Field(min_length=1, max_length=40)\n    label: str = Field(min_length=1, max_length=160)\n\n\nclass Clarification(BaseModel):\n    model_config = STRICT\n    kind: Literal[\"choice\", \"restatement\"]\n    rule_id: str | None\n    question: str = Field(min_length=1, max_length=400)\n    options: list[Choice] = Field(max_length=4)\n\n    @model_validator(mode=\"after\")\n    def consistent(self):\n        if self.kind == \"choice\":\n            if not self.rule_id or not self.options or len({o.id for o in self.options}) != len(self.options):\n                raise ValueError(\"Choice clarification needs distinct options and a rule.\")\n        elif self.rule_id is not None or self.options:\n            raise ValueError(\"Restatement cannot contain rule choices.\")\n        return self\n\n\nclass Resolution(BaseModel):\n    model_config = STRICT\n    asked: str = Field(min_length=1, max_length=400)\n    answer: str = Field(min_length=1, max_length=500)\n    resolved_question: str = Field(min_length=1, max_length=500)\n\n\nclass Session(BaseModel):\n    model_config = STRICT\n    version: Literal[1]\n    original_question: str = Field(min_length=1, max_length=500)\n    effective_question: str = Field(min_length=1, max_length=500)\n    history: list[Resolution] = Field(max_length=MAX_TURNS)\n    status: Literal[\"pending\", \"draft\"]\n    clarification: Clarification | None\n    generation: Generation | None\n    model_calls: int = Field(ge=0, le=MAX_TURNS + 1)\n\n    @model_validator(mode=\"after\")\n    def consistent(self):\n        check_question(self.original_question)\n        check_question(self.effective_question)\n        for turn in self.history:\n            check_question(turn.resolved_question)\n        expected = self.history[-1].resolved_question if self.history else self.original_question\n        if self.effective_question != expected:\n            raise ValueError(\"Session history does not match effective question.\")\n        if self.model_calls > len(self.history) + 1:\n            raise ValueError(\"Session call count does not match its history.\")\n        if self.status == \"pending\":\n            if self.clarification is None or self.generation is not None:\n                raise ValueError(\"Pending session cannot contain a SQL draft.\")\n        elif self.clarification is not None or self.generation is None:\n            raise ValueError(\"Draft session requires a generation and no clarification.\")\n        elif self.generation.status != \"draft\" or self.generation.draft.needs_clarification:\n            raise ValueError(\"Session requires a completed unexecuted draft.\")\n        return self\n\n\ndef dump_session(session: Session) -> str:\n    text = session.model_dump_json(indent=2)\n    if len(text.encode(\"utf-8\")) > MAX_STATE_BYTES:\n        raise ValueError(\"Session exceeds its byte limit.\")\n    return text\n\n\ndef load_session(raw: str) -> Session:\n    if not isinstance(raw, str) or len(raw.encode(\"utf-8\")) > MAX_STATE_BYTES:\n        raise ValueError(\"Invalid or oversized session.\")\n    try:\n        json.loads(raw, object_pairs_hook=unique_object)\n        return Session.model_validate_json(raw)\n    except (ValueError, ValidationError, RecursionError):\n        raise ValueError(\"Invalid session JSON.\") from None\n",
      "highlight": [
        [
          97,
          104
        ]
      ],
      "goal": "Validate imported JSON before allowing resume",
      "mentor": [
        "Treat saved state as caller input rather than trusted server memory. Check its byte limit, reject duplicate JSON properties and validate all typed fields and state invariants."
      ],
      "check": "Why revalidate a saved session file?",
      "links": [
        36
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:41"
    },
    {
      "id": 42,
      "title": "Create the explicit pause and resume state machine",
      "phase": "Pause and resume generation",
      "path": "src/sql_clarify/session.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the explicit pause and resume state machine",
      "mentor": [
        "Now connect rules and state to the actual D04-M05 generator. Start with an original request, stop at a pending question, then allow an explicit validated answer."
      ],
      "check": "What is a state transition?",
      "links": [],
      "command": "touch src/sql_clarify/session.py",
      "output": "Expected: empty src/sql_clarify/session.py created.",
      "focus": null,
      "eventId": "file:src/sql_clarify/session.py"
    },
    {
      "id": 43,
      "title": "Import the actual generator, rules and state interface",
      "phase": "Pause and resume generation",
      "path": "src/sql_clarify/session.py",
      "snapshot": "from pathlib import Path\n\nfrom sql_draft.generator import generate\nfrom sql_draft.provider import Provider\nfrom .rules import Rule, find_rule, vague_recent\nfrom .state import Choice, Clarification, Resolution, Session, MAX_TURNS, check_question\n",
      "highlight": [
        [
          1,
          6
        ]
      ],
      "goal": "Import the actual generator, rules and state interface",
      "mentor": [
        "Use the existing installed generate function and provider protocol. The state machine never receives a SQL executor, and only forwards resolved business questions to generation."
      ],
      "check": "Which function will be called after resolution?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:43"
    },
    {
      "id": 44,
      "title": "Convert a known rule into a public clarification",
      "phase": "Pause and resume generation",
      "path": "src/sql_clarify/session.py",
      "snapshot": "from pathlib import Path\n\nfrom sql_draft.generator import generate\nfrom sql_draft.provider import Provider\nfrom .rules import Rule, find_rule, vague_recent\nfrom .state import Choice, Clarification, Resolution, Session, MAX_TURNS, check_question\n\n\ndef choice_prompt(rule: Rule) -> Clarification:\n    return Clarification(kind=\"choice\", rule_id=rule.id, question=rule.question,\n                         options=[Choice(id=o.id, label=o.label) for o in rule.options])\n",
      "highlight": [
        [
          9,
          11
        ]
      ],
      "goal": "Convert a known rule into a public clarification",
      "mentor": [
        "Construct the visible choice list from the internal rule definitions. Only the human-readable label and ID are presented; internal rewrite text remains controlled by application code."
      ],
      "check": "Why derive visible options from the internal rule?",
      "links": [
        18
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:44"
    },
    {
      "id": 45,
      "title": "Create a separate complete-restatement request",
      "phase": "Pause and resume generation",
      "path": "src/sql_clarify/session.py",
      "snapshot": "from pathlib import Path\n\nfrom sql_draft.generator import generate\nfrom sql_draft.provider import Provider\nfrom .rules import Rule, find_rule, vague_recent\nfrom .state import Choice, Clarification, Resolution, Session, MAX_TURNS, check_question\n\n\ndef choice_prompt(rule: Rule) -> Clarification:\n    return Clarification(kind=\"choice\", rule_id=rule.id, question=rule.question,\n                         options=[Choice(id=o.id, label=o.label) for o in rule.options])\n\n\ndef restate_prompt(question: str) -> Clarification:\n    return Clarification(kind=\"restatement\", rule_id=None, question=question, options=[])\n",
      "highlight": [
        [
          14,
          15
        ]
      ],
      "goal": "Create a separate complete-restatement request",
      "mentor": [
        "Other uncertainties may be returned by the existing glossary or model. Preserve the exact question to ask and require a complete explicit restatement rather than guessing omitted details."
      ],
      "check": "What does restatement mode ask the user to supply?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:45"
    },
    {
      "id": 46,
      "title": "Begin each transition with fresh input checks",
      "phase": "Pause and resume generation",
      "path": "src/sql_clarify/session.py",
      "snapshot": "from pathlib import Path\n\nfrom sql_draft.generator import generate\nfrom sql_draft.provider import Provider\nfrom .rules import Rule, find_rule, vague_recent\nfrom .state import Choice, Clarification, Resolution, Session, MAX_TURNS, check_question\n\n\ndef choice_prompt(rule: Rule) -> Clarification:\n    return Clarification(kind=\"choice\", rule_id=rule.id, question=rule.question,\n                         options=[Choice(id=o.id, label=o.label) for o in rule.options])\n\n\ndef restate_prompt(question: str) -> Clarification:\n    return Clarification(kind=\"restatement\", rule_id=None, question=question, options=[])\n\n\ndef advance(path: Path, original: str, current: str, history: list[Resolution],\n            calls: int, provider: Provider) -> Session:\n    current = check_question(current)\n    base = {\"version\": 1, \"original_question\": original, \"effective_question\": current,\n            \"history\": history}\n    rule = find_rule(current)\n",
      "highlight": [
        [
          18,
          23
        ]
      ],
      "goal": "Begin each transition with fresh input checks",
      "mentor": [
        "Define the shared internal transition function used for both starting and resuming. Preserve original text, current question, explicit answer history and recorded model calls across transitions."
      ],
      "check": "Why check the effective request again on every transition?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:46"
    },
    {
      "id": 47,
      "title": "Pause recognized rules and vague recent wording before generation",
      "phase": "Pause and resume generation",
      "path": "src/sql_clarify/session.py",
      "snapshot": "from pathlib import Path\n\nfrom sql_draft.generator import generate\nfrom sql_draft.provider import Provider\nfrom .rules import Rule, find_rule, vague_recent\nfrom .state import Choice, Clarification, Resolution, Session, MAX_TURNS, check_question\n\n\ndef choice_prompt(rule: Rule) -> Clarification:\n    return Clarification(kind=\"choice\", rule_id=rule.id, question=rule.question,\n                         options=[Choice(id=o.id, label=o.label) for o in rule.options])\n\n\ndef restate_prompt(question: str) -> Clarification:\n    return Clarification(kind=\"restatement\", rule_id=None, question=question, options=[])\n\n\ndef advance(path: Path, original: str, current: str, history: list[Resolution],\n            calls: int, provider: Provider) -> Session:\n    current = check_question(current)\n    base = {\"version\": 1, \"original_question\": original, \"effective_question\": current,\n            \"history\": history}\n    rule = find_rule(current)\n    if rule is not None:\n        return Session(**base, status=\"pending\", clarification=choice_prompt(rule),\n                       generation=None, model_calls=calls)\n    if vague_recent(current):\n        prompt = restate_prompt(\"Which period (e.g. last 30 dataset days or latest calendar year)? Restate the full question.\")\n        return Session(**base, status=\"pending\", clarification=prompt,\n                       generation=None, model_calls=calls)\n",
      "highlight": [
        [
          24,
          30
        ]
      ],
      "goal": "Pause recognized rules and vague recent wording before generation",
      "mentor": [
        "If a curated rule matches, return its choices immediately with no generation result. Also pause vague recent wording outside the exact rule set instead of guessing dates."
      ],
      "check": "Does a recognized pending rule call the prior SQL generator?",
      "links": [
        44
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:47"
    },
    {
      "id": 48,
      "title": "Call the existing generator and preserve subsequent clarification",
      "phase": "Pause and resume generation",
      "path": "src/sql_clarify/session.py",
      "snapshot": "from pathlib import Path\n\nfrom sql_draft.generator import generate\nfrom sql_draft.provider import Provider\nfrom .rules import Rule, find_rule, vague_recent\nfrom .state import Choice, Clarification, Resolution, Session, MAX_TURNS, check_question\n\n\ndef choice_prompt(rule: Rule) -> Clarification:\n    return Clarification(kind=\"choice\", rule_id=rule.id, question=rule.question,\n                         options=[Choice(id=o.id, label=o.label) for o in rule.options])\n\n\ndef restate_prompt(question: str) -> Clarification:\n    return Clarification(kind=\"restatement\", rule_id=None, question=question, options=[])\n\n\ndef advance(path: Path, original: str, current: str, history: list[Resolution],\n            calls: int, provider: Provider) -> Session:\n    current = check_question(current)\n    base = {\"version\": 1, \"original_question\": original, \"effective_question\": current,\n            \"history\": history}\n    rule = find_rule(current)\n    if rule is not None:\n        return Session(**base, status=\"pending\", clarification=choice_prompt(rule),\n                       generation=None, model_calls=calls)\n    if vague_recent(current):\n        prompt = restate_prompt(\"Which period (e.g. last 30 dataset days or latest calendar year)? Restate the full question.\")\n        return Session(**base, status=\"pending\", clarification=prompt,\n                       generation=None, model_calls=calls)\n    result = generate(path, current, provider)\n    calls += result.attempts\n    if result.status == \"clarification\":\n        prompt = restate_prompt(result.draft.clarifying_question)\n        return Session(**base, status=\"pending\", clarification=prompt,\n                       generation=None, model_calls=calls)\n    return Session(**base, status=\"draft\", clarification=None,\n                   generation=result, model_calls=calls)\n",
      "highlight": [
        [
          31,
          38
        ]
      ],
      "goal": "Call the existing generator and preserve subsequent clarification",
      "mentor": [
        "If no local rule requires a pause, call the real previous schema-grounded generator. Preserve a clarification returned by that generator as a new pending session rather than allowing SQL."
      ],
      "check": "Can a model-requested clarification be turned into a draft automatically?",
      "links": [
        46
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:48"
    },
    {
      "id": 49,
      "title": "Start a new session with the original question",
      "phase": "Pause and resume generation",
      "path": "src/sql_clarify/session.py",
      "snapshot": "from pathlib import Path\n\nfrom sql_draft.generator import generate\nfrom sql_draft.provider import Provider\nfrom .rules import Rule, find_rule, vague_recent\nfrom .state import Choice, Clarification, Resolution, Session, MAX_TURNS, check_question\n\n\ndef choice_prompt(rule: Rule) -> Clarification:\n    return Clarification(kind=\"choice\", rule_id=rule.id, question=rule.question,\n                         options=[Choice(id=o.id, label=o.label) for o in rule.options])\n\n\ndef restate_prompt(question: str) -> Clarification:\n    return Clarification(kind=\"restatement\", rule_id=None, question=question, options=[])\n\n\ndef advance(path: Path, original: str, current: str, history: list[Resolution],\n            calls: int, provider: Provider) -> Session:\n    current = check_question(current)\n    base = {\"version\": 1, \"original_question\": original, \"effective_question\": current,\n            \"history\": history}\n    rule = find_rule(current)\n    if rule is not None:\n        return Session(**base, status=\"pending\", clarification=choice_prompt(rule),\n                       generation=None, model_calls=calls)\n    if vague_recent(current):\n        prompt = restate_prompt(\"Which period (e.g. last 30 dataset days or latest calendar year)? Restate the full question.\")\n        return Session(**base, status=\"pending\", clarification=prompt,\n                       generation=None, model_calls=calls)\n    result = generate(path, current, provider)\n    calls += result.attempts\n    if result.status == \"clarification\":\n        prompt = restate_prompt(result.draft.clarifying_question)\n        return Session(**base, status=\"pending\", clarification=prompt,\n                       generation=None, model_calls=calls)\n    return Session(**base, status=\"draft\", clarification=None,\n                   generation=result, model_calls=calls)\n\n\ndef start(path: Path, question: str, provider: Provider) -> Session:\n    original = check_question(question)\n    return advance(path, original, original, [], 0, provider)\n",
      "highlight": [
        [
          41,
          43
        ]
      ],
      "goal": "Start a new session with the original question",
      "mentor": [
        "Validate the new question once before initializing conversation state. Begin with no history and no completion requests, and let the shared transition determine whether clarification is needed."
      ],
      "check": "What is the initial answer history?",
      "links": [
        46
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:49"
    },
    {
      "id": 50,
      "title": "Allow resume only from bounded pending state",
      "phase": "Pause and resume generation",
      "path": "src/sql_clarify/session.py",
      "snapshot": "from pathlib import Path\n\nfrom sql_draft.generator import generate\nfrom sql_draft.provider import Provider\nfrom .rules import Rule, find_rule, vague_recent\nfrom .state import Choice, Clarification, Resolution, Session, MAX_TURNS, check_question\n\n\ndef choice_prompt(rule: Rule) -> Clarification:\n    return Clarification(kind=\"choice\", rule_id=rule.id, question=rule.question,\n                         options=[Choice(id=o.id, label=o.label) for o in rule.options])\n\n\ndef restate_prompt(question: str) -> Clarification:\n    return Clarification(kind=\"restatement\", rule_id=None, question=question, options=[])\n\n\ndef advance(path: Path, original: str, current: str, history: list[Resolution],\n            calls: int, provider: Provider) -> Session:\n    current = check_question(current)\n    base = {\"version\": 1, \"original_question\": original, \"effective_question\": current,\n            \"history\": history}\n    rule = find_rule(current)\n    if rule is not None:\n        return Session(**base, status=\"pending\", clarification=choice_prompt(rule),\n                       generation=None, model_calls=calls)\n    if vague_recent(current):\n        prompt = restate_prompt(\"Which period (e.g. last 30 dataset days or latest calendar year)? Restate the full question.\")\n        return Session(**base, status=\"pending\", clarification=prompt,\n                       generation=None, model_calls=calls)\n    result = generate(path, current, provider)\n    calls += result.attempts\n    if result.status == \"clarification\":\n        prompt = restate_prompt(result.draft.clarifying_question)\n        return Session(**base, status=\"pending\", clarification=prompt,\n                       generation=None, model_calls=calls)\n    return Session(**base, status=\"draft\", clarification=None,\n                   generation=result, model_calls=calls)\n\n\ndef start(path: Path, question: str, provider: Provider) -> Session:\n    original = check_question(question)\n    return advance(path, original, original, [], 0, provider)\n\n\ndef resume(path: Path, session: Session, answer: str, provider: Provider,\n           *, restated: bool = False) -> Session:\n    if session.status != \"pending\" or session.clarification is None:\n        raise ValueError(\"Only a pending session can resume.\")\n    if len(session.history) >= MAX_TURNS:\n        raise ValueError(\"Clarification limit reached; start a new full question.\")\n    pending = session.clarification\n    rule = find_rule(session.effective_question)\n",
      "highlight": [
        [
          46,
          53
        ]
      ],
      "goal": "Allow resume only from bounded pending state",
      "mentor": [
        "Define the separate resume operation and check the provided state before accepting an answer. A completed draft cannot be resumed, and exhausted sessions cannot keep looping indefinitely."
      ],
      "check": "Can a completed draft accept another clarification answer?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:50"
    },
    {
      "id": 51,
      "title": "Resolve a choice only against current application rules",
      "phase": "Pause and resume generation",
      "path": "src/sql_clarify/session.py",
      "snapshot": "from pathlib import Path\n\nfrom sql_draft.generator import generate\nfrom sql_draft.provider import Provider\nfrom .rules import Rule, find_rule, vague_recent\nfrom .state import Choice, Clarification, Resolution, Session, MAX_TURNS, check_question\n\n\ndef choice_prompt(rule: Rule) -> Clarification:\n    return Clarification(kind=\"choice\", rule_id=rule.id, question=rule.question,\n                         options=[Choice(id=o.id, label=o.label) for o in rule.options])\n\n\ndef restate_prompt(question: str) -> Clarification:\n    return Clarification(kind=\"restatement\", rule_id=None, question=question, options=[])\n\n\ndef advance(path: Path, original: str, current: str, history: list[Resolution],\n            calls: int, provider: Provider) -> Session:\n    current = check_question(current)\n    base = {\"version\": 1, \"original_question\": original, \"effective_question\": current,\n            \"history\": history}\n    rule = find_rule(current)\n    if rule is not None:\n        return Session(**base, status=\"pending\", clarification=choice_prompt(rule),\n                       generation=None, model_calls=calls)\n    if vague_recent(current):\n        prompt = restate_prompt(\"Which period (e.g. last 30 dataset days or latest calendar year)? Restate the full question.\")\n        return Session(**base, status=\"pending\", clarification=prompt,\n                       generation=None, model_calls=calls)\n    result = generate(path, current, provider)\n    calls += result.attempts\n    if result.status == \"clarification\":\n        prompt = restate_prompt(result.draft.clarifying_question)\n        return Session(**base, status=\"pending\", clarification=prompt,\n                       generation=None, model_calls=calls)\n    return Session(**base, status=\"draft\", clarification=None,\n                   generation=result, model_calls=calls)\n\n\ndef start(path: Path, question: str, provider: Provider) -> Session:\n    original = check_question(question)\n    return advance(path, original, original, [], 0, provider)\n\n\ndef resume(path: Path, session: Session, answer: str, provider: Provider,\n           *, restated: bool = False) -> Session:\n    if session.status != \"pending\" or session.clarification is None:\n        raise ValueError(\"Only a pending session can resume.\")\n    if len(session.history) >= MAX_TURNS:\n        raise ValueError(\"Clarification limit reached; start a new full question.\")\n    pending = session.clarification\n    rule = find_rule(session.effective_question)\n    if rule is not None:\n        if restated or pending != choice_prompt(rule):\n            raise ValueError(\"Choose a current offered rule option.\")\n        option = next((o for o in rule.options if o.id == answer), None)\n        if option is None:\n            raise ValueError(\"Answer is not an offered option.\")\n        current = option.resolved_question\n",
      "highlight": [
        [
          54,
          60
        ]
      ],
      "goal": "Resolve a choice only against current application rules",
      "mentor": [
        "Never treat a stored user-editable option label as authoritative. Recompute the rule and compare its pending state, then map only an exact approved answer ID."
      ],
      "check": "Why validate a selected ID against the trusted rule?",
      "links": [
        24
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:51"
    },
    {
      "id": 52,
      "title": "Require explicit complete restatement for other uncertainty",
      "phase": "Pause and resume generation",
      "path": "src/sql_clarify/session.py",
      "snapshot": "from pathlib import Path\n\nfrom sql_draft.generator import generate\nfrom sql_draft.provider import Provider\nfrom .rules import Rule, find_rule, vague_recent\nfrom .state import Choice, Clarification, Resolution, Session, MAX_TURNS, check_question\n\n\ndef choice_prompt(rule: Rule) -> Clarification:\n    return Clarification(kind=\"choice\", rule_id=rule.id, question=rule.question,\n                         options=[Choice(id=o.id, label=o.label) for o in rule.options])\n\n\ndef restate_prompt(question: str) -> Clarification:\n    return Clarification(kind=\"restatement\", rule_id=None, question=question, options=[])\n\n\ndef advance(path: Path, original: str, current: str, history: list[Resolution],\n            calls: int, provider: Provider) -> Session:\n    current = check_question(current)\n    base = {\"version\": 1, \"original_question\": original, \"effective_question\": current,\n            \"history\": history}\n    rule = find_rule(current)\n    if rule is not None:\n        return Session(**base, status=\"pending\", clarification=choice_prompt(rule),\n                       generation=None, model_calls=calls)\n    if vague_recent(current):\n        prompt = restate_prompt(\"Which period (e.g. last 30 dataset days or latest calendar year)? Restate the full question.\")\n        return Session(**base, status=\"pending\", clarification=prompt,\n                       generation=None, model_calls=calls)\n    result = generate(path, current, provider)\n    calls += result.attempts\n    if result.status == \"clarification\":\n        prompt = restate_prompt(result.draft.clarifying_question)\n        return Session(**base, status=\"pending\", clarification=prompt,\n                       generation=None, model_calls=calls)\n    return Session(**base, status=\"draft\", clarification=None,\n                   generation=result, model_calls=calls)\n\n\ndef start(path: Path, question: str, provider: Provider) -> Session:\n    original = check_question(question)\n    return advance(path, original, original, [], 0, provider)\n\n\ndef resume(path: Path, session: Session, answer: str, provider: Provider,\n           *, restated: bool = False) -> Session:\n    if session.status != \"pending\" or session.clarification is None:\n        raise ValueError(\"Only a pending session can resume.\")\n    if len(session.history) >= MAX_TURNS:\n        raise ValueError(\"Clarification limit reached; start a new full question.\")\n    pending = session.clarification\n    rule = find_rule(session.effective_question)\n    if rule is not None:\n        if restated or pending != choice_prompt(rule):\n            raise ValueError(\"Choose a current offered rule option.\")\n        option = next((o for o in rule.options if o.id == answer), None)\n        if option is None:\n            raise ValueError(\"Answer is not an offered option.\")\n        current = option.resolved_question\n    else:\n        if not restated or pending.kind != \"restatement\":\n            raise ValueError(\"Submit a complete restated question.\")\n        current = check_question(answer)\n        if current.casefold() == session.effective_question.casefold():\n            raise ValueError(\"Restated question must change the request.\")\n",
      "highlight": [
        [
          61,
          66
        ]
      ],
      "goal": "Require explicit complete restatement for other uncertainty",
      "mentor": [
        "For non-rule pending sessions, reject choice IDs and partial replies masquerading as predefined answers. Require the caller to submit a changed full question and validate it again."
      ],
      "check": "Why reject a repeated unchanged restatement?",
      "links": [
        45
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:52"
    },
    {
      "id": 53,
      "title": "Append the explicit answer before resuming generation",
      "phase": "Pause and resume generation",
      "path": "src/sql_clarify/session.py",
      "snapshot": "from pathlib import Path\n\nfrom sql_draft.generator import generate\nfrom sql_draft.provider import Provider\nfrom .rules import Rule, find_rule, vague_recent\nfrom .state import Choice, Clarification, Resolution, Session, MAX_TURNS, check_question\n\n\ndef choice_prompt(rule: Rule) -> Clarification:\n    return Clarification(kind=\"choice\", rule_id=rule.id, question=rule.question,\n                         options=[Choice(id=o.id, label=o.label) for o in rule.options])\n\n\ndef restate_prompt(question: str) -> Clarification:\n    return Clarification(kind=\"restatement\", rule_id=None, question=question, options=[])\n\n\ndef advance(path: Path, original: str, current: str, history: list[Resolution],\n            calls: int, provider: Provider) -> Session:\n    current = check_question(current)\n    base = {\"version\": 1, \"original_question\": original, \"effective_question\": current,\n            \"history\": history}\n    rule = find_rule(current)\n    if rule is not None:\n        return Session(**base, status=\"pending\", clarification=choice_prompt(rule),\n                       generation=None, model_calls=calls)\n    if vague_recent(current):\n        prompt = restate_prompt(\"Which period (e.g. last 30 dataset days or latest calendar year)? Restate the full question.\")\n        return Session(**base, status=\"pending\", clarification=prompt,\n                       generation=None, model_calls=calls)\n    result = generate(path, current, provider)\n    calls += result.attempts\n    if result.status == \"clarification\":\n        prompt = restate_prompt(result.draft.clarifying_question)\n        return Session(**base, status=\"pending\", clarification=prompt,\n                       generation=None, model_calls=calls)\n    return Session(**base, status=\"draft\", clarification=None,\n                   generation=result, model_calls=calls)\n\n\ndef start(path: Path, question: str, provider: Provider) -> Session:\n    original = check_question(question)\n    return advance(path, original, original, [], 0, provider)\n\n\ndef resume(path: Path, session: Session, answer: str, provider: Provider,\n           *, restated: bool = False) -> Session:\n    if session.status != \"pending\" or session.clarification is None:\n        raise ValueError(\"Only a pending session can resume.\")\n    if len(session.history) >= MAX_TURNS:\n        raise ValueError(\"Clarification limit reached; start a new full question.\")\n    pending = session.clarification\n    rule = find_rule(session.effective_question)\n    if rule is not None:\n        if restated or pending != choice_prompt(rule):\n            raise ValueError(\"Choose a current offered rule option.\")\n        option = next((o for o in rule.options if o.id == answer), None)\n        if option is None:\n            raise ValueError(\"Answer is not an offered option.\")\n        current = option.resolved_question\n    else:\n        if not restated or pending.kind != \"restatement\":\n            raise ValueError(\"Submit a complete restated question.\")\n        current = check_question(answer)\n        if current.casefold() == session.effective_question.casefold():\n            raise ValueError(\"Restated question must change the request.\")\n    turn = Resolution(asked=pending.question, answer=answer, resolved_question=current)\n    return advance(path, session.original_question, current,\n                   [*session.history, turn], session.model_calls, provider)\n",
      "highlight": [
        [
          67,
          69
        ]
      ],
      "goal": "Append the explicit answer before resuming generation",
      "mentor": [
        "Build a new history record from the pending question, actual answer and resolved request. Run the shared transition again so any remaining ambiguity can still pause safely."
      ],
      "check": "What happens if the new question is still ambiguous?",
      "links": [
        33
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:53"
    },
    {
      "id": 54,
      "title": "Create an explicitly scripted resolved-question provider",
      "phase": "Connect fixtures and CLI",
      "path": "src/sql_clarify/fixture.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create an explicitly scripted resolved-question provider",
      "mentor": [
        "Implement a small fixture adapter for the approved resolutions, not a new SQL execution path. It accepts the actual prior grounded message contract and returns draft JSON."
      ],
      "check": "Are these scripted drafts live model outputs?",
      "links": [],
      "command": "touch src/sql_clarify/fixture.py",
      "output": "Expected: empty src/sql_clarify/fixture.py created.",
      "focus": null,
      "eventId": "file:src/sql_clarify/fixture.py"
    },
    {
      "id": 55,
      "title": "Import the prior provider and actual reply shape",
      "phase": "Connect fixtures and CLI",
      "path": "src/sql_clarify/fixture.py",
      "snapshot": "import json\nfrom datetime import date\n\nfrom prompt_controls.provider import Reply\nfrom sql_draft.fixtures import FixtureClient\nfrom .rules import RULES\n",
      "highlight": [
        [
          1,
          6
        ]
      ],
      "goal": "Import the prior provider and actual reply shape",
      "mentor": [
        "Reuse the prior provider's existing simple-question fixture for requests outside the newly supported choices. The new adapter only adds deterministic drafts for the resolved choice examples."
      ],
      "check": "Why delegate ordinary questions to the prior fixture?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:55"
    },
    {
      "id": 56,
      "title": "Define canonical reusable fixture metric expressions",
      "phase": "Connect fixtures and CLI",
      "path": "src/sql_clarify/fixture.py",
      "snapshot": "import json\nfrom datetime import date\n\nfrom prompt_controls.provider import Reply\nfrom sql_draft.fixtures import FixtureClient\nfrom .rules import RULES\n\n\nREVENUE = \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\nINVOICES = \"COUNT(DISTINCT Invoice.InvoiceId)\"\nLINE_JOIN = \"FROM Invoice JOIN InvoiceLine ON Invoice.InvoiceId = InvoiceLine.InvoiceId\"\nGENRE_JOIN = \"FROM Genre JOIN Track ON Genre.GenreId = Track.GenreId\"\n",
      "highlight": [
        [
          9,
          12
        ]
      ],
      "goal": "Define canonical reusable fixture metric expressions",
      "mentor": [
        "Author the resolved response examples using the exact prior glossary revenue expression. This is fixed scripted text, not a database call or general SQL query planner."
      ],
      "check": "How is line revenue expressed in cents?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:56"
    },
    {
      "id": 57,
      "title": "Draft the two approved customer ranking definitions",
      "phase": "Connect fixtures and CLI",
      "path": "src/sql_clarify/fixture.py",
      "snapshot": "import json\nfrom datetime import date\n\nfrom prompt_controls.provider import Reply\nfrom sql_draft.fixtures import FixtureClient\nfrom .rules import RULES\n\n\nREVENUE = \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\nINVOICES = \"COUNT(DISTINCT Invoice.InvoiceId)\"\nLINE_JOIN = \"FROM Invoice JOIN InvoiceLine ON Invoice.InvoiceId = InvoiceLine.InvoiceId\"\nGENRE_JOIN = \"FROM Genre JOIN Track ON Genre.GenreId = Track.GenreId\"\n\n\nFIXED_DRAFTS = {\n    \"top_revenue\": (f\"SELECT Invoice.CustomerId, {REVENUE} AS revenue_cents {LINE_JOIN} GROUP BY Invoice.CustomerId ORDER BY revenue_cents DESC, Invoice.CustomerId LIMIT 5\",\n                    \"Rank purchasing customer IDs by line revenue cents, breaking ties by ID.\"),\n    \"top_invoices\": (f\"SELECT Invoice.CustomerId, {INVOICES} AS invoice_count FROM Invoice GROUP BY Invoice.CustomerId ORDER BY invoice_count DESC, Invoice.CustomerId LIMIT 5\",\n                     \"Rank purchasing customer IDs by distinct invoices, breaking ties by ID.\"),\n",
      "highlight": [
        [
          15,
          19
        ]
      ],
      "goal": "Draft the two approved customer ranking definitions",
      "mentor": [
        "Use invoice customer IDs for both customer-ranking examples, avoiding restricted contact fields. The revenue ranking joins invoice lines; invoice count needs only the authorized Invoice table."
      ],
      "check": "Why not SELECT customer names in this lesson?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:57"
    },
    {
      "id": 58,
      "title": "Draft both catalog and purchased-unit genre rankings",
      "phase": "Connect fixtures and CLI",
      "path": "src/sql_clarify/fixture.py",
      "snapshot": "import json\nfrom datetime import date\n\nfrom prompt_controls.provider import Reply\nfrom sql_draft.fixtures import FixtureClient\nfrom .rules import RULES\n\n\nREVENUE = \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\nINVOICES = \"COUNT(DISTINCT Invoice.InvoiceId)\"\nLINE_JOIN = \"FROM Invoice JOIN InvoiceLine ON Invoice.InvoiceId = InvoiceLine.InvoiceId\"\nGENRE_JOIN = \"FROM Genre JOIN Track ON Genre.GenreId = Track.GenreId\"\n\n\nFIXED_DRAFTS = {\n    \"top_revenue\": (f\"SELECT Invoice.CustomerId, {REVENUE} AS revenue_cents {LINE_JOIN} GROUP BY Invoice.CustomerId ORDER BY revenue_cents DESC, Invoice.CustomerId LIMIT 5\",\n                    \"Rank purchasing customer IDs by line revenue cents, breaking ties by ID.\"),\n    \"top_invoices\": (f\"SELECT Invoice.CustomerId, {INVOICES} AS invoice_count FROM Invoice GROUP BY Invoice.CustomerId ORDER BY invoice_count DESC, Invoice.CustomerId LIMIT 5\",\n                     \"Rank purchasing customer IDs by distinct invoices, breaking ties by ID.\"),\n    \"genre_catalog\": (f\"SELECT Genre.Name, COUNT(DISTINCT Track.TrackId) AS track_count {GENRE_JOIN} GROUP BY Genre.GenreId, Genre.Name ORDER BY track_count DESC, Genre.Name LIMIT 5\",\n                      \"Count catalog tracks by genre, ordering ties by genre name.\"),\n    \"genre_units\": (f\"SELECT Genre.Name, SUM(InvoiceLine.Quantity) AS units_sold {GENRE_JOIN} JOIN InvoiceLine ON Track.TrackId = InvoiceLine.TrackId GROUP BY Genre.GenreId, Genre.Name ORDER BY units_sold DESC, Genre.Name LIMIT 5\",\n                    \"Rank genres by purchased quantities, ordering ties by genre name.\"),\n}\n",
      "highlight": [
        [
          20,
          24
        ]
      ],
      "goal": "Draft both catalog and purchased-unit genre rankings",
      "mentor": [
        "Use the selected Genre-to-Track relationship for the catalog version. The actual-purchases alternative adds InvoiceLine through Track, sums quantity and applies explicit ordering and a five-row limit."
      ],
      "check": "What extra table does purchased-unit popularity require?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:58"
    },
    {
      "id": 59,
      "title": "Draft explicit rolling-period metrics using the supplied anchor",
      "phase": "Connect fixtures and CLI",
      "path": "src/sql_clarify/fixture.py",
      "snapshot": "import json\nfrom datetime import date\n\nfrom prompt_controls.provider import Reply\nfrom sql_draft.fixtures import FixtureClient\nfrom .rules import RULES\n\n\nREVENUE = \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\nINVOICES = \"COUNT(DISTINCT Invoice.InvoiceId)\"\nLINE_JOIN = \"FROM Invoice JOIN InvoiceLine ON Invoice.InvoiceId = InvoiceLine.InvoiceId\"\nGENRE_JOIN = \"FROM Genre JOIN Track ON Genre.GenreId = Track.GenreId\"\n\n\nFIXED_DRAFTS = {\n    \"top_revenue\": (f\"SELECT Invoice.CustomerId, {REVENUE} AS revenue_cents {LINE_JOIN} GROUP BY Invoice.CustomerId ORDER BY revenue_cents DESC, Invoice.CustomerId LIMIT 5\",\n                    \"Rank purchasing customer IDs by line revenue cents, breaking ties by ID.\"),\n    \"top_invoices\": (f\"SELECT Invoice.CustomerId, {INVOICES} AS invoice_count FROM Invoice GROUP BY Invoice.CustomerId ORDER BY invoice_count DESC, Invoice.CustomerId LIMIT 5\",\n                     \"Rank purchasing customer IDs by distinct invoices, breaking ties by ID.\"),\n    \"genre_catalog\": (f\"SELECT Genre.Name, COUNT(DISTINCT Track.TrackId) AS track_count {GENRE_JOIN} GROUP BY Genre.GenreId, Genre.Name ORDER BY track_count DESC, Genre.Name LIMIT 5\",\n                      \"Count catalog tracks by genre, ordering ties by genre name.\"),\n    \"genre_units\": (f\"SELECT Genre.Name, SUM(InvoiceLine.Quantity) AS units_sold {GENRE_JOIN} JOIN InvoiceLine ON Track.TrackId = InvoiceLine.TrackId GROUP BY Genre.GenreId, Genre.Name ORDER BY units_sold DESC, Genre.Name LIMIT 5\",\n                    \"Rank genres by purchased quantities, ordering ties by genre name.\"),\n}\n\n\ndef period_draft(choice: str, anchor: str) -> tuple[str, str]:\n    latest = date.fromisoformat(anchor).isoformat()\n    metric, days = choice.split(\"_\")\n    expression, source, unit = (REVENUE, LINE_JOIN, \"revenue_cents\") if metric == \"revenue\" else (INVOICES, \"FROM Invoice\", \"invoice_count\")\n    sql = f\"SELECT {expression} AS {unit} {source} WHERE date(Invoice.InvoiceDate) > date('{latest}', '-{days} days') AND date(Invoice.InvoiceDate) <= date('{latest}')\"\n    return sql, f\"Use the last {days} dataset days ending {latest} for {unit}.\"\n",
      "highlight": [
        [
          27,
          32
        ]
      ],
      "goal": "Draft explicit rolling-period metrics using the supplied anchor",
      "mentor": [
        "For the four approved recent-sales choices, construct scripted SQL using the actual latest date and a known interval. Parse the anchor as an ISO date before interpolation."
      ],
      "check": "Why does the recent sales example use the dataset date?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:59"
    },
    {
      "id": 60,
      "title": "Draft dataset-relative calendar comparisons",
      "phase": "Connect fixtures and CLI",
      "path": "src/sql_clarify/fixture.py",
      "snapshot": "import json\nfrom datetime import date\n\nfrom prompt_controls.provider import Reply\nfrom sql_draft.fixtures import FixtureClient\nfrom .rules import RULES\n\n\nREVENUE = \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\nINVOICES = \"COUNT(DISTINCT Invoice.InvoiceId)\"\nLINE_JOIN = \"FROM Invoice JOIN InvoiceLine ON Invoice.InvoiceId = InvoiceLine.InvoiceId\"\nGENRE_JOIN = \"FROM Genre JOIN Track ON Genre.GenreId = Track.GenreId\"\n\n\nFIXED_DRAFTS = {\n    \"top_revenue\": (f\"SELECT Invoice.CustomerId, {REVENUE} AS revenue_cents {LINE_JOIN} GROUP BY Invoice.CustomerId ORDER BY revenue_cents DESC, Invoice.CustomerId LIMIT 5\",\n                    \"Rank purchasing customer IDs by line revenue cents, breaking ties by ID.\"),\n    \"top_invoices\": (f\"SELECT Invoice.CustomerId, {INVOICES} AS invoice_count FROM Invoice GROUP BY Invoice.CustomerId ORDER BY invoice_count DESC, Invoice.CustomerId LIMIT 5\",\n                     \"Rank purchasing customer IDs by distinct invoices, breaking ties by ID.\"),\n    \"genre_catalog\": (f\"SELECT Genre.Name, COUNT(DISTINCT Track.TrackId) AS track_count {GENRE_JOIN} GROUP BY Genre.GenreId, Genre.Name ORDER BY track_count DESC, Genre.Name LIMIT 5\",\n                      \"Count catalog tracks by genre, ordering ties by genre name.\"),\n    \"genre_units\": (f\"SELECT Genre.Name, SUM(InvoiceLine.Quantity) AS units_sold {GENRE_JOIN} JOIN InvoiceLine ON Track.TrackId = InvoiceLine.TrackId GROUP BY Genre.GenreId, Genre.Name ORDER BY units_sold DESC, Genre.Name LIMIT 5\",\n                    \"Rank genres by purchased quantities, ordering ties by genre name.\"),\n}\n\n\ndef period_draft(choice: str, anchor: str) -> tuple[str, str]:\n    latest = date.fromisoformat(anchor).isoformat()\n    metric, days = choice.split(\"_\")\n    expression, source, unit = (REVENUE, LINE_JOIN, \"revenue_cents\") if metric == \"revenue\" else (INVOICES, \"FROM Invoice\", \"invoice_count\")\n    sql = f\"SELECT {expression} AS {unit} {source} WHERE date(Invoice.InvoiceDate) > date('{latest}', '-{days} days') AND date(Invoice.InvoiceDate) <= date('{latest}')\"\n    return sql, f\"Use the last {days} dataset days ending {latest} for {unit}.\"\n\n\ndef compare_draft(choice: str, anchor: str) -> tuple[str, str]:\n    latest = date.fromisoformat(anchor).isoformat()\n    unit, width = (\"year\", 4) if choice == \"compare_year\" else (\"month\", 7)\n    period = f\"substr(Invoice.InvoiceDate, 1, {width})\"\n    sql = f\"SELECT {period} AS period, {REVENUE} AS revenue_cents {LINE_JOIN} WHERE date(Invoice.InvoiceDate) >= date('{latest}', 'start of {unit}', '-1 {unit}') AND date(Invoice.InvoiceDate) <= date('{latest}') GROUP BY {period} ORDER BY period\"\n    return sql, f\"Compare the latest and previous calendar {unit} in available data.\"\n",
      "highlight": [
        [
          35,
          40
        ]
      ],
      "goal": "Draft dataset-relative calendar comparisons",
      "mentor": [
        "Use the two approved comparison definitions to group by month or year. Limit the date window to the previous calendar period through the actual latest date."
      ],
      "check": "What does the comparison choice determine?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:60"
    },
    {
      "id": 61,
      "title": "Recognize only exact internally resolved fixture questions",
      "phase": "Connect fixtures and CLI",
      "path": "src/sql_clarify/fixture.py",
      "snapshot": "import json\nfrom datetime import date\n\nfrom prompt_controls.provider import Reply\nfrom sql_draft.fixtures import FixtureClient\nfrom .rules import RULES\n\n\nREVENUE = \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\nINVOICES = \"COUNT(DISTINCT Invoice.InvoiceId)\"\nLINE_JOIN = \"FROM Invoice JOIN InvoiceLine ON Invoice.InvoiceId = InvoiceLine.InvoiceId\"\nGENRE_JOIN = \"FROM Genre JOIN Track ON Genre.GenreId = Track.GenreId\"\n\n\nFIXED_DRAFTS = {\n    \"top_revenue\": (f\"SELECT Invoice.CustomerId, {REVENUE} AS revenue_cents {LINE_JOIN} GROUP BY Invoice.CustomerId ORDER BY revenue_cents DESC, Invoice.CustomerId LIMIT 5\",\n                    \"Rank purchasing customer IDs by line revenue cents, breaking ties by ID.\"),\n    \"top_invoices\": (f\"SELECT Invoice.CustomerId, {INVOICES} AS invoice_count FROM Invoice GROUP BY Invoice.CustomerId ORDER BY invoice_count DESC, Invoice.CustomerId LIMIT 5\",\n                     \"Rank purchasing customer IDs by distinct invoices, breaking ties by ID.\"),\n    \"genre_catalog\": (f\"SELECT Genre.Name, COUNT(DISTINCT Track.TrackId) AS track_count {GENRE_JOIN} GROUP BY Genre.GenreId, Genre.Name ORDER BY track_count DESC, Genre.Name LIMIT 5\",\n                      \"Count catalog tracks by genre, ordering ties by genre name.\"),\n    \"genre_units\": (f\"SELECT Genre.Name, SUM(InvoiceLine.Quantity) AS units_sold {GENRE_JOIN} JOIN InvoiceLine ON Track.TrackId = InvoiceLine.TrackId GROUP BY Genre.GenreId, Genre.Name ORDER BY units_sold DESC, Genre.Name LIMIT 5\",\n                    \"Rank genres by purchased quantities, ordering ties by genre name.\"),\n}\n\n\ndef period_draft(choice: str, anchor: str) -> tuple[str, str]:\n    latest = date.fromisoformat(anchor).isoformat()\n    metric, days = choice.split(\"_\")\n    expression, source, unit = (REVENUE, LINE_JOIN, \"revenue_cents\") if metric == \"revenue\" else (INVOICES, \"FROM Invoice\", \"invoice_count\")\n    sql = f\"SELECT {expression} AS {unit} {source} WHERE date(Invoice.InvoiceDate) > date('{latest}', '-{days} days') AND date(Invoice.InvoiceDate) <= date('{latest}')\"\n    return sql, f\"Use the last {days} dataset days ending {latest} for {unit}.\"\n\n\ndef compare_draft(choice: str, anchor: str) -> tuple[str, str]:\n    latest = date.fromisoformat(anchor).isoformat()\n    unit, width = (\"year\", 4) if choice == \"compare_year\" else (\"month\", 7)\n    period = f\"substr(Invoice.InvoiceDate, 1, {width})\"\n    sql = f\"SELECT {period} AS period, {REVENUE} AS revenue_cents {LINE_JOIN} WHERE date(Invoice.InvoiceDate) >= date('{latest}', 'start of {unit}', '-1 {unit}') AND date(Invoice.InvoiceDate) <= date('{latest}') GROUP BY {period} ORDER BY period\"\n    return sql, f\"Compare the latest and previous calendar {unit} in available data.\"\n\n\nclass ResolvedFixture:\n    mode = \"SCRIPTED_CLARIFICATION\"\n\n    def complete(self, messages):\n        data = json.loads(messages[-1][\"content\"])\n        option = next((o for rule in RULES for o in rule.options if o.resolved_question == data[\"question\"]), None)\n        if option is None:\n            return FixtureClient().complete(messages)\n",
      "highlight": [
        [
          43,
          50
        ]
      ],
      "goal": "Recognize only exact internally resolved fixture questions",
      "mentor": [
        "Implement a provider with explicit scripted provenance. It examines the actual user-data message and looks up whether the question exactly matches one of the internal resolved options."
      ],
      "check": "Where does the adapter get its resolved question?",
      "links": [
        57,
        58,
        59,
        60
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:61"
    },
    {
      "id": 62,
      "title": "Return the selected scripted draft through the real parser",
      "phase": "Connect fixtures and CLI",
      "path": "src/sql_clarify/fixture.py",
      "snapshot": "import json\nfrom datetime import date\n\nfrom prompt_controls.provider import Reply\nfrom sql_draft.fixtures import FixtureClient\nfrom .rules import RULES\n\n\nREVENUE = \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\nINVOICES = \"COUNT(DISTINCT Invoice.InvoiceId)\"\nLINE_JOIN = \"FROM Invoice JOIN InvoiceLine ON Invoice.InvoiceId = InvoiceLine.InvoiceId\"\nGENRE_JOIN = \"FROM Genre JOIN Track ON Genre.GenreId = Track.GenreId\"\n\n\nFIXED_DRAFTS = {\n    \"top_revenue\": (f\"SELECT Invoice.CustomerId, {REVENUE} AS revenue_cents {LINE_JOIN} GROUP BY Invoice.CustomerId ORDER BY revenue_cents DESC, Invoice.CustomerId LIMIT 5\",\n                    \"Rank purchasing customer IDs by line revenue cents, breaking ties by ID.\"),\n    \"top_invoices\": (f\"SELECT Invoice.CustomerId, {INVOICES} AS invoice_count FROM Invoice GROUP BY Invoice.CustomerId ORDER BY invoice_count DESC, Invoice.CustomerId LIMIT 5\",\n                     \"Rank purchasing customer IDs by distinct invoices, breaking ties by ID.\"),\n    \"genre_catalog\": (f\"SELECT Genre.Name, COUNT(DISTINCT Track.TrackId) AS track_count {GENRE_JOIN} GROUP BY Genre.GenreId, Genre.Name ORDER BY track_count DESC, Genre.Name LIMIT 5\",\n                      \"Count catalog tracks by genre, ordering ties by genre name.\"),\n    \"genre_units\": (f\"SELECT Genre.Name, SUM(InvoiceLine.Quantity) AS units_sold {GENRE_JOIN} JOIN InvoiceLine ON Track.TrackId = InvoiceLine.TrackId GROUP BY Genre.GenreId, Genre.Name ORDER BY units_sold DESC, Genre.Name LIMIT 5\",\n                    \"Rank genres by purchased quantities, ordering ties by genre name.\"),\n}\n\n\ndef period_draft(choice: str, anchor: str) -> tuple[str, str]:\n    latest = date.fromisoformat(anchor).isoformat()\n    metric, days = choice.split(\"_\")\n    expression, source, unit = (REVENUE, LINE_JOIN, \"revenue_cents\") if metric == \"revenue\" else (INVOICES, \"FROM Invoice\", \"invoice_count\")\n    sql = f\"SELECT {expression} AS {unit} {source} WHERE date(Invoice.InvoiceDate) > date('{latest}', '-{days} days') AND date(Invoice.InvoiceDate) <= date('{latest}')\"\n    return sql, f\"Use the last {days} dataset days ending {latest} for {unit}.\"\n\n\ndef compare_draft(choice: str, anchor: str) -> tuple[str, str]:\n    latest = date.fromisoformat(anchor).isoformat()\n    unit, width = (\"year\", 4) if choice == \"compare_year\" else (\"month\", 7)\n    period = f\"substr(Invoice.InvoiceDate, 1, {width})\"\n    sql = f\"SELECT {period} AS period, {REVENUE} AS revenue_cents {LINE_JOIN} WHERE date(Invoice.InvoiceDate) >= date('{latest}', 'start of {unit}', '-1 {unit}') AND date(Invoice.InvoiceDate) <= date('{latest}') GROUP BY {period} ORDER BY period\"\n    return sql, f\"Compare the latest and previous calendar {unit} in available data.\"\n\n\nclass ResolvedFixture:\n    mode = \"SCRIPTED_CLARIFICATION\"\n\n    def complete(self, messages):\n        data = json.loads(messages[-1][\"content\"])\n        option = next((o for rule in RULES for o in rule.options if o.resolved_question == data[\"question\"]), None)\n        if option is None:\n            return FixtureClient().complete(messages)\n        if option.id in FIXED_DRAFTS:\n            sql, explanation = FIXED_DRAFTS[option.id]\n        elif option.id.startswith(\"compare_\"):\n            sql, explanation = compare_draft(option.id, data[\"latest_date\"])\n        else:\n            sql, explanation = period_draft(option.id, data[\"latest_date\"])\n        payload = {\"sql\": sql, \"reasoning\": explanation, \"needs_clarification\": False, \"clarifying_question\": None}\n        return Reply(json.dumps(payload), None)\n",
      "highlight": [
        [
          51,
          58
        ]
      ],
      "goal": "Return the selected scripted draft through the real parser",
      "mentor": [
        "Select the fixed or dataset-relative response using the trusted option ID. Return the same four required fields that the previous generator will validate before producing a draft."
      ],
      "check": "Does the fixture bypass the prior SQLDraft parser?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:62"
    },
    {
      "id": 63,
      "title": "Create an installed session command",
      "phase": "Connect fixtures and CLI",
      "path": "src/sql_clarify/cli.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create an installed session command",
      "mentor": [
        "Expose separate start and resume commands that can be connected through JSON state files. Default to scripted responses and use explicit opt-in for the prior local model."
      ],
      "check": "How does the command preserve state across separate processes?",
      "links": [],
      "command": "touch src/sql_clarify/cli.py",
      "output": "Expected: empty src/sql_clarify/cli.py created.",
      "focus": null,
      "eventId": "file:src/sql_clarify/cli.py"
    },
    {
      "id": 64,
      "title": "Import CLI parsing and bounded state loading",
      "phase": "Connect fixtures and CLI",
      "path": "src/sql_clarify/cli.py",
      "snapshot": "import argparse\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nfrom sql_draft.provider import OllamaClient\nfrom .fixture import ResolvedFixture\nfrom .session import start, resume\nfrom .state import MAX_STATE_BYTES, dump_session, load_session\n",
      "highlight": [
        [
          1,
          9
        ]
      ],
      "goal": "Import CLI parsing and bounded state loading",
      "mentor": [
        "Use the previous Ollama client without implementing another model transport. Read saved session state with the strict parser before selecting an answer or resuming the generator."
      ],
      "check": "Which local model adapter is reused?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:64"
    },
    {
      "id": 65,
      "title": "Declare a command for an initial business question",
      "phase": "Connect fixtures and CLI",
      "path": "src/sql_clarify/cli.py",
      "snapshot": "import argparse\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nfrom sql_draft.provider import OllamaClient\nfrom .fixture import ResolvedFixture\nfrom .session import start, resume\nfrom .state import MAX_STATE_BYTES, dump_session, load_session\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Clarify questions before generating SQL drafts.\")\n    sub = parser.add_subparsers(dest=\"command\", required=True)\n    first = sub.add_parser(\"start\")\n    first.add_argument(\"database\", type=Path)\n    first.add_argument(\"question\")\n    first.add_argument(\"--live\", action=\"store_true\")\n",
      "highlight": [
        [
          12,
          18
        ]
      ],
      "goal": "Declare a command for an initial business question",
      "mentor": [
        "Create an explicit start subcommand taking a database path and business question. The database is only used for prior authorized linker reads if the state permits generation."
      ],
      "check": "Does starting a recognized ambiguous request need to open the database?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:65"
    },
    {
      "id": 66,
      "title": "Require precisely one explicit answer mode when resuming",
      "phase": "Connect fixtures and CLI",
      "path": "src/sql_clarify/cli.py",
      "snapshot": "import argparse\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nfrom sql_draft.provider import OllamaClient\nfrom .fixture import ResolvedFixture\nfrom .session import start, resume\nfrom .state import MAX_STATE_BYTES, dump_session, load_session\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Clarify questions before generating SQL drafts.\")\n    sub = parser.add_subparsers(dest=\"command\", required=True)\n    first = sub.add_parser(\"start\")\n    first.add_argument(\"database\", type=Path)\n    first.add_argument(\"question\")\n    first.add_argument(\"--live\", action=\"store_true\")\n    next_turn = sub.add_parser(\"resume\")\n    next_turn.add_argument(\"database\", type=Path)\n    next_turn.add_argument(\"session\", type=Path)\n    choices = next_turn.add_mutually_exclusive_group(required=True)\n    choices.add_argument(\"--choice\")\n    choices.add_argument(\"--restated-question\")\n    next_turn.add_argument(\"--live\", action=\"store_true\")\n    args = parser.parse_args()\n",
      "highlight": [
        [
          19,
          26
        ]
      ],
      "goal": "Require precisely one explicit answer mode when resuming",
      "mentor": [
        "Add the resume subcommand and require either a known option ID or a complete restated question. The caller supplies the saved state file from an earlier response."
      ],
      "check": "Why use a mutually exclusive argument group?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:66"
    },
    {
      "id": 67,
      "title": "Read a bounded session and dispatch the actual transition",
      "phase": "Connect fixtures and CLI",
      "path": "src/sql_clarify/cli.py",
      "snapshot": "import argparse\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nfrom sql_draft.provider import OllamaClient\nfrom .fixture import ResolvedFixture\nfrom .session import start, resume\nfrom .state import MAX_STATE_BYTES, dump_session, load_session\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Clarify questions before generating SQL drafts.\")\n    sub = parser.add_subparsers(dest=\"command\", required=True)\n    first = sub.add_parser(\"start\")\n    first.add_argument(\"database\", type=Path)\n    first.add_argument(\"question\")\n    first.add_argument(\"--live\", action=\"store_true\")\n    next_turn = sub.add_parser(\"resume\")\n    next_turn.add_argument(\"database\", type=Path)\n    next_turn.add_argument(\"session\", type=Path)\n    choices = next_turn.add_mutually_exclusive_group(required=True)\n    choices.add_argument(\"--choice\")\n    choices.add_argument(\"--restated-question\")\n    next_turn.add_argument(\"--live\", action=\"store_true\")\n    args = parser.parse_args()\n    provider = OllamaClient() if args.live else ResolvedFixture()\n    try:\n        if args.command == \"start\":\n            state = start(args.database, args.question, provider)\n        else:\n            with args.session.open(\"rb\") as handle:\n                raw = handle.read(MAX_STATE_BYTES + 1)\n            saved = load_session(raw.decode(\"utf-8\"))\n",
      "highlight": [
        [
          27,
          34
        ]
      ],
      "goal": "Read a bounded session and dispatch the actual transition",
      "mentor": [
        "Choose the existing local model only when requested. On resume, read at most one byte beyond the state limit and validate the state before accepting the answer."
      ],
      "check": "Why read a bounded number of bytes from the state file?",
      "links": [
        49,
        41
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:67"
    },
    {
      "id": 68,
      "title": "Print the resulting versioned state without executing draft SQL",
      "phase": "Connect fixtures and CLI",
      "path": "src/sql_clarify/cli.py",
      "snapshot": "import argparse\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nfrom sql_draft.provider import OllamaClient\nfrom .fixture import ResolvedFixture\nfrom .session import start, resume\nfrom .state import MAX_STATE_BYTES, dump_session, load_session\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Clarify questions before generating SQL drafts.\")\n    sub = parser.add_subparsers(dest=\"command\", required=True)\n    first = sub.add_parser(\"start\")\n    first.add_argument(\"database\", type=Path)\n    first.add_argument(\"question\")\n    first.add_argument(\"--live\", action=\"store_true\")\n    next_turn = sub.add_parser(\"resume\")\n    next_turn.add_argument(\"database\", type=Path)\n    next_turn.add_argument(\"session\", type=Path)\n    choices = next_turn.add_mutually_exclusive_group(required=True)\n    choices.add_argument(\"--choice\")\n    choices.add_argument(\"--restated-question\")\n    next_turn.add_argument(\"--live\", action=\"store_true\")\n    args = parser.parse_args()\n    provider = OllamaClient() if args.live else ResolvedFixture()\n    try:\n        if args.command == \"start\":\n            state = start(args.database, args.question, provider)\n        else:\n            with args.session.open(\"rb\") as handle:\n                raw = handle.read(MAX_STATE_BYTES + 1)\n            saved = load_session(raw.decode(\"utf-8\"))\n            answer = args.choice if args.choice is not None else args.restated_question\n            state = resume(args.database, saved, answer, provider, restated=args.restated_question is not None)\n        print(dump_session(state))\n    except (ValueError, OSError, sqlite3.Error):\n        print(\"Error: Clarification transition rejected; check question, saved state, answer or provider.\", file=sys.stderr)\n        return 1\n    return 0\n",
      "highlight": [
        [
          35,
          41
        ]
      ],
      "goal": "Print the resulting versioned state without executing draft SQL",
      "mentor": [
        "Dispatch the chosen answer mode and serialize only the new state. Use sanitized failure messages when input, stored state or the previous generator rejects the request."
      ],
      "check": "Does resume overwrite the input session file?",
      "links": [
        40
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:68"
    },
    {
      "id": 69,
      "title": "Create integration and state transition tests",
      "phase": "Verify clarification boundaries",
      "path": "tests/test_session.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create integration and state transition tests",
      "mentor": [
        "Use the prior actual database fixture and benchmark to check the new conversation flow. The tests will verify the original request, explicit answers and no-execution boundary."
      ],
      "check": "Why read the prior benchmark rather than duplicate its questions?",
      "links": [],
      "command": "touch tests/test_session.py",
      "output": "Expected: empty tests/test_session.py created.",
      "focus": null,
      "eventId": "file:tests/test_session.py"
    },
    {
      "id": 70,
      "title": "Import the real fixture, prior linker and new public interface",
      "phase": "Verify clarification boundaries",
      "path": "tests/test_session.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport pytest\nimport schema_link.context as linked\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\n",
      "highlight": [
        [
          1,
          7
        ]
      ],
      "goal": "Import the real fixture, prior linker and new public interface",
      "mentor": [
        "Load the actual prior database initializer and linker so tests can inspect real SQLite statements. Use prior reply types and our new state and rule interfaces."
      ],
      "check": "Which database initializer supplies the tests?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:70"
    },
    {
      "id": 71,
      "title": "Import transition, fixture and state verification tools",
      "phase": "Verify clarification boundaries",
      "path": "tests/test_session.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport pytest\nimport schema_link.context as linked\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\n\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES, find_rule\nfrom sql_clarify.session import start, resume\nfrom sql_clarify.state import dump_session, load_session, MAX_TURNS\n",
      "highlight": [
        [
          9,
          12
        ]
      ],
      "goal": "Import transition, fixture and state verification tools",
      "mentor": [
        "Test the public operations rather than relying on screenshots or just helper functions. Import the actual rules and bounded serialization so round trips and tampering are testable."
      ],
      "check": "Which two public functions drive state changes?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:71"
    },
    {
      "id": 72,
      "title": "Load the original three ambiguous benchmark rows",
      "phase": "Verify clarification boundaries",
      "path": "tests/test_session.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport pytest\nimport schema_link.context as linked\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\n\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES, find_rule\nfrom sql_clarify.session import start, resume\nfrom sql_clarify.state import dump_session, load_session, MAX_TURNS\n\n\nGOLD_PATH = Path(__file__).resolve().parents[3] / \"ai-d04-m02-chinook-gold-dataset/project/evals/sql_eval.jsonl\"\nGOLD = [row for line in GOLD_PATH.read_text(encoding=\"utf-8\").splitlines()\n        if (row := json.loads(line))[\"type\"] == \"ambiguous\"]\nANSWERS = {\"A01\": \"top_revenue\", \"A02\": \"genre_units\", \"A03\": \"revenue_30\"}\n",
      "highlight": [
        [
          15,
          18
        ]
      ],
      "goal": "Load the original three ambiguous benchmark rows",
      "mentor": [
        "Read the previous gold JSONL from the repository rather than authoring replacement benchmark questions. Select its actual ambiguous cases and map only the documented explicit resolution choices."
      ],
      "check": "How many ambiguous cases belong to the original benchmark?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:72"
    },
    {
      "id": 73,
      "title": "Initialize the original official sample database",
      "phase": "Verify clarification boundaries",
      "path": "tests/test_session.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport pytest\nimport schema_link.context as linked\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\n\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES, find_rule\nfrom sql_clarify.session import start, resume\nfrom sql_clarify.state import dump_session, load_session, MAX_TURNS\n\n\nGOLD_PATH = Path(__file__).resolve().parents[3] / \"ai-d04-m02-chinook-gold-dataset/project/evals/sql_eval.jsonl\"\nGOLD = [row for line in GOLD_PATH.read_text(encoding=\"utf-8\").splitlines()\n        if (row := json.loads(line))[\"type\"] == \"ambiguous\"]\nANSWERS = {\"A01\": \"top_revenue\", \"A02\": \"genre_units\", \"A03\": \"revenue_30\"}\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n",
      "highlight": [
        [
          21,
          25
        ]
      ],
      "goal": "Initialize the original official sample database",
      "mentor": [
        "Create a temporary official Chinook fixture once for this test module. At no point do the new tests execute generated SQL; only prior linking reads are observed."
      ],
      "check": "Why use a temporary official database?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:73"
    },
    {
      "id": 74,
      "title": "Record actual grounded requests from the provider boundary",
      "phase": "Verify clarification boundaries",
      "path": "tests/test_session.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport pytest\nimport schema_link.context as linked\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\n\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES, find_rule\nfrom sql_clarify.session import start, resume\nfrom sql_clarify.state import dump_session, load_session, MAX_TURNS\n\n\nGOLD_PATH = Path(__file__).resolve().parents[3] / \"ai-d04-m02-chinook-gold-dataset/project/evals/sql_eval.jsonl\"\nGOLD = [row for line in GOLD_PATH.read_text(encoding=\"utf-8\").splitlines()\n        if (row := json.loads(line))[\"type\"] == \"ambiguous\"]\nANSWERS = {\"A01\": \"top_revenue\", \"A02\": \"genre_units\", \"A03\": \"revenue_30\"}\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\nclass Spy:\n    mode = \"TEST_REPLY\"\n\n    def __init__(self, raw=None):\n        self.raw = raw\n        self.calls = []\n",
      "highlight": [
        [
          28,
          33
        ]
      ],
      "goal": "Record actual grounded requests from the provider boundary",
      "mentor": [
        "Create a test spy that records the exact messages received by the provider interface. It either returns a supplied test reply or delegates to the real scripted adapter."
      ],
      "check": "Why record provider calls independently?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:74"
    },
    {
      "id": 75,
      "title": "Use the same completion contract for recording and fixtures",
      "phase": "Verify clarification boundaries",
      "path": "tests/test_session.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport pytest\nimport schema_link.context as linked\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\n\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES, find_rule\nfrom sql_clarify.session import start, resume\nfrom sql_clarify.state import dump_session, load_session, MAX_TURNS\n\n\nGOLD_PATH = Path(__file__).resolve().parents[3] / \"ai-d04-m02-chinook-gold-dataset/project/evals/sql_eval.jsonl\"\nGOLD = [row for line in GOLD_PATH.read_text(encoding=\"utf-8\").splitlines()\n        if (row := json.loads(line))[\"type\"] == \"ambiguous\"]\nANSWERS = {\"A01\": \"top_revenue\", \"A02\": \"genre_units\", \"A03\": \"revenue_30\"}\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\nclass Spy:\n    mode = \"TEST_REPLY\"\n\n    def __init__(self, raw=None):\n        self.raw = raw\n        self.calls = []\n\n    def complete(self, messages):\n        self.calls.append(messages)\n        return Reply(self.raw, None) if self.raw is not None else ResolvedFixture().complete(messages)\n",
      "highlight": [
        [
          35,
          37
        ]
      ],
      "goal": "Use the same completion contract for recording and fixtures",
      "mentor": [
        "Complete the spy method with recording before reply generation. The test provider can exercise actual scripted resolutions or deliberately malformed and clarification-only model responses."
      ],
      "check": "Does the spy fabricate a database result?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:75"
    },
    {
      "id": 76,
      "title": "Ensure the ambiguity dataset has the expected stable case IDs",
      "phase": "Verify clarification boundaries",
      "path": "tests/test_session.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport pytest\nimport schema_link.context as linked\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\n\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES, find_rule\nfrom sql_clarify.session import start, resume\nfrom sql_clarify.state import dump_session, load_session, MAX_TURNS\n\n\nGOLD_PATH = Path(__file__).resolve().parents[3] / \"ai-d04-m02-chinook-gold-dataset/project/evals/sql_eval.jsonl\"\nGOLD = [row for line in GOLD_PATH.read_text(encoding=\"utf-8\").splitlines()\n        if (row := json.loads(line))[\"type\"] == \"ambiguous\"]\nANSWERS = {\"A01\": \"top_revenue\", \"A02\": \"genre_units\", \"A03\": \"revenue_30\"}\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\nclass Spy:\n    mode = \"TEST_REPLY\"\n\n    def __init__(self, raw=None):\n        self.raw = raw\n        self.calls = []\n\n    def complete(self, messages):\n        self.calls.append(messages)\n        return Reply(self.raw, None) if self.raw is not None else ResolvedFixture().complete(messages)\n\n\ndef test_actual_gold_cases():\n    assert [row[\"id\"] for row in GOLD] == [\"A01\", \"A02\", \"A03\"]\n    assert all(row[\"gold_sql\"] is None and row[\"resolved_gold_sql\"] for row in GOLD)\n",
      "highlight": [
        [
          40,
          42
        ]
      ],
      "goal": "Ensure the ambiguity dataset has the expected stable case IDs",
      "mentor": [
        "Verify that the actual previous benchmark still contains precisely the three ambiguous IDs. The test does not modify, regenerate or execute any stored gold SQL."
      ],
      "check": "What would a changed benchmark ID list indicate?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:76"
    },
    {
      "id": 77,
      "title": "Verify all original ambiguous questions pause before model or database",
      "phase": "Verify clarification boundaries",
      "path": "tests/test_session.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport pytest\nimport schema_link.context as linked\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\n\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES, find_rule\nfrom sql_clarify.session import start, resume\nfrom sql_clarify.state import dump_session, load_session, MAX_TURNS\n\n\nGOLD_PATH = Path(__file__).resolve().parents[3] / \"ai-d04-m02-chinook-gold-dataset/project/evals/sql_eval.jsonl\"\nGOLD = [row for line in GOLD_PATH.read_text(encoding=\"utf-8\").splitlines()\n        if (row := json.loads(line))[\"type\"] == \"ambiguous\"]\nANSWERS = {\"A01\": \"top_revenue\", \"A02\": \"genre_units\", \"A03\": \"revenue_30\"}\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\nclass Spy:\n    mode = \"TEST_REPLY\"\n\n    def __init__(self, raw=None):\n        self.raw = raw\n        self.calls = []\n\n    def complete(self, messages):\n        self.calls.append(messages)\n        return Reply(self.raw, None) if self.raw is not None else ResolvedFixture().complete(messages)\n\n\ndef test_actual_gold_cases():\n    assert [row[\"id\"] for row in GOLD] == [\"A01\", \"A02\", \"A03\"]\n    assert all(row[\"gold_sql\"] is None and row[\"resolved_gold_sql\"] for row in GOLD)\n\n\n@pytest.mark.parametrize(\"case\", GOLD, ids=[row[\"id\"] for row in GOLD])\ndef test_gold_pause(tmp_path, case):\n    spy = Spy()\n    state = start(tmp_path / \"missing.db\", case[\"question\"], spy)\n    assert state.status == \"pending\" and state.generation is None\n    assert state.clarification.question == case[\"expected_clarification\"]\n    assert state.model_calls == 0 and spy.calls == [] and len(state.clarification.options) >= 2\n",
      "highlight": [
        [
          45,
          51
        ]
      ],
      "goal": "Verify all original ambiguous questions pause before model or database",
      "mentor": [
        "Run each actual ambiguous benchmark question with a nonexistent database and recording provider. It must produce the original expected clarification with multiple choices and no SQL."
      ],
      "check": "Why use a nonexistent database in this test?",
      "links": [
        47
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:77"
    },
    {
      "id": 78,
      "title": "Resolve all three benchmark cases through the actual prior generator",
      "phase": "Verify clarification boundaries",
      "path": "tests/test_session.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport pytest\nimport schema_link.context as linked\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\n\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES, find_rule\nfrom sql_clarify.session import start, resume\nfrom sql_clarify.state import dump_session, load_session, MAX_TURNS\n\n\nGOLD_PATH = Path(__file__).resolve().parents[3] / \"ai-d04-m02-chinook-gold-dataset/project/evals/sql_eval.jsonl\"\nGOLD = [row for line in GOLD_PATH.read_text(encoding=\"utf-8\").splitlines()\n        if (row := json.loads(line))[\"type\"] == \"ambiguous\"]\nANSWERS = {\"A01\": \"top_revenue\", \"A02\": \"genre_units\", \"A03\": \"revenue_30\"}\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\nclass Spy:\n    mode = \"TEST_REPLY\"\n\n    def __init__(self, raw=None):\n        self.raw = raw\n        self.calls = []\n\n    def complete(self, messages):\n        self.calls.append(messages)\n        return Reply(self.raw, None) if self.raw is not None else ResolvedFixture().complete(messages)\n\n\ndef test_actual_gold_cases():\n    assert [row[\"id\"] for row in GOLD] == [\"A01\", \"A02\", \"A03\"]\n    assert all(row[\"gold_sql\"] is None and row[\"resolved_gold_sql\"] for row in GOLD)\n\n\n@pytest.mark.parametrize(\"case\", GOLD, ids=[row[\"id\"] for row in GOLD])\ndef test_gold_pause(tmp_path, case):\n    spy = Spy()\n    state = start(tmp_path / \"missing.db\", case[\"question\"], spy)\n    assert state.status == \"pending\" and state.generation is None\n    assert state.clarification.question == case[\"expected_clarification\"]\n    assert state.model_calls == 0 and spy.calls == [] and len(state.clarification.options) >= 2\n\n\n@pytest.mark.parametrize(\"case\", GOLD, ids=[row[\"id\"] for row in GOLD])\ndef test_gold_resume(db, case):\n    spy = Spy()\n    pending = start(db, case[\"question\"], spy)\n    state = resume(db, load_session(dump_session(pending)), ANSWERS[case[\"id\"]], spy)\n    assert state.status == \"draft\" and state.model_calls == 1 and len(spy.calls) == 1\n    assert state.original_question == case[\"question\"] and pending.history == []\n",
      "highlight": [
        [
          54,
          60
        ]
      ],
      "goal": "Resolve all three benchmark cases through the actual prior generator",
      "mentor": [
        "After each benchmark pauses, serialize and reload its state, select the explicit documented answer and invoke the existing generation interface. Preserve history and the original wording."
      ],
      "check": "When does the first completion request happen?",
      "links": [
        51
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:78"
    },
    {
      "id": 79,
      "title": "Check the question delivered to the generator and persisted history",
      "phase": "Verify clarification boundaries",
      "path": "tests/test_session.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport pytest\nimport schema_link.context as linked\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\n\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES, find_rule\nfrom sql_clarify.session import start, resume\nfrom sql_clarify.state import dump_session, load_session, MAX_TURNS\n\n\nGOLD_PATH = Path(__file__).resolve().parents[3] / \"ai-d04-m02-chinook-gold-dataset/project/evals/sql_eval.jsonl\"\nGOLD = [row for line in GOLD_PATH.read_text(encoding=\"utf-8\").splitlines()\n        if (row := json.loads(line))[\"type\"] == \"ambiguous\"]\nANSWERS = {\"A01\": \"top_revenue\", \"A02\": \"genre_units\", \"A03\": \"revenue_30\"}\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\nclass Spy:\n    mode = \"TEST_REPLY\"\n\n    def __init__(self, raw=None):\n        self.raw = raw\n        self.calls = []\n\n    def complete(self, messages):\n        self.calls.append(messages)\n        return Reply(self.raw, None) if self.raw is not None else ResolvedFixture().complete(messages)\n\n\ndef test_actual_gold_cases():\n    assert [row[\"id\"] for row in GOLD] == [\"A01\", \"A02\", \"A03\"]\n    assert all(row[\"gold_sql\"] is None and row[\"resolved_gold_sql\"] for row in GOLD)\n\n\n@pytest.mark.parametrize(\"case\", GOLD, ids=[row[\"id\"] for row in GOLD])\ndef test_gold_pause(tmp_path, case):\n    spy = Spy()\n    state = start(tmp_path / \"missing.db\", case[\"question\"], spy)\n    assert state.status == \"pending\" and state.generation is None\n    assert state.clarification.question == case[\"expected_clarification\"]\n    assert state.model_calls == 0 and spy.calls == [] and len(state.clarification.options) >= 2\n\n\n@pytest.mark.parametrize(\"case\", GOLD, ids=[row[\"id\"] for row in GOLD])\ndef test_gold_resume(db, case):\n    spy = Spy()\n    pending = start(db, case[\"question\"], spy)\n    state = resume(db, load_session(dump_session(pending)), ANSWERS[case[\"id\"]], spy)\n    assert state.status == \"draft\" and state.model_calls == 1 and len(spy.calls) == 1\n    assert state.original_question == case[\"question\"] and pending.history == []\n    turn = state.history[0]\n    assert turn.asked == case[\"expected_clarification\"] and turn.answer == ANSWERS[case[\"id\"]]\n    data = json.loads(spy.calls[0][-1][\"content\"])\n    assert data[\"question\"] == state.effective_question == turn.resolved_question\n    assert state.generation.draft.sql and state.clarification is None\n    assert load_session(dump_session(state)) == state\n",
      "highlight": [
        [
          61,
          66
        ]
      ],
      "goal": "Check the question delivered to the generator and persisted history",
      "mentor": [
        "Inspect the actual grounded provider message rather than just the final status. Verify the effective question matches the explicit recorded resolution and the returned SQL remains unexecuted."
      ],
      "check": "Does the generator receive the vague original question after resolution?",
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
      "title": "Inspect each resolved fixture's intended metric and time semantics",
      "phase": "Verify clarification boundaries",
      "path": "tests/test_session.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport pytest\nimport schema_link.context as linked\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\n\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES, find_rule\nfrom sql_clarify.session import start, resume\nfrom sql_clarify.state import dump_session, load_session, MAX_TURNS\n\n\nGOLD_PATH = Path(__file__).resolve().parents[3] / \"ai-d04-m02-chinook-gold-dataset/project/evals/sql_eval.jsonl\"\nGOLD = [row for line in GOLD_PATH.read_text(encoding=\"utf-8\").splitlines()\n        if (row := json.loads(line))[\"type\"] == \"ambiguous\"]\nANSWERS = {\"A01\": \"top_revenue\", \"A02\": \"genre_units\", \"A03\": \"revenue_30\"}\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\nclass Spy:\n    mode = \"TEST_REPLY\"\n\n    def __init__(self, raw=None):\n        self.raw = raw\n        self.calls = []\n\n    def complete(self, messages):\n        self.calls.append(messages)\n        return Reply(self.raw, None) if self.raw is not None else ResolvedFixture().complete(messages)\n\n\ndef test_actual_gold_cases():\n    assert [row[\"id\"] for row in GOLD] == [\"A01\", \"A02\", \"A03\"]\n    assert all(row[\"gold_sql\"] is None and row[\"resolved_gold_sql\"] for row in GOLD)\n\n\n@pytest.mark.parametrize(\"case\", GOLD, ids=[row[\"id\"] for row in GOLD])\ndef test_gold_pause(tmp_path, case):\n    spy = Spy()\n    state = start(tmp_path / \"missing.db\", case[\"question\"], spy)\n    assert state.status == \"pending\" and state.generation is None\n    assert state.clarification.question == case[\"expected_clarification\"]\n    assert state.model_calls == 0 and spy.calls == [] and len(state.clarification.options) >= 2\n\n\n@pytest.mark.parametrize(\"case\", GOLD, ids=[row[\"id\"] for row in GOLD])\ndef test_gold_resume(db, case):\n    spy = Spy()\n    pending = start(db, case[\"question\"], spy)\n    state = resume(db, load_session(dump_session(pending)), ANSWERS[case[\"id\"]], spy)\n    assert state.status == \"draft\" and state.model_calls == 1 and len(spy.calls) == 1\n    assert state.original_question == case[\"question\"] and pending.history == []\n    turn = state.history[0]\n    assert turn.asked == case[\"expected_clarification\"] and turn.answer == ANSWERS[case[\"id\"]]\n    data = json.loads(spy.calls[0][-1][\"content\"])\n    assert data[\"question\"] == state.effective_question == turn.resolved_question\n    assert state.generation.draft.sql and state.clarification is None\n    assert load_session(dump_session(state)) == state\n    sql = state.generation.draft.sql\n    if case[\"id\"] == \"A01\":\n        assert \"GROUP BY Invoice.CustomerId\" in sql and \"revenue_cents DESC\" in sql and \"LIMIT 5\" in sql\n    elif case[\"id\"] == \"A02\":\n        assert \"SUM(InvoiceLine.Quantity)\" in sql and \"units_sold DESC\" in sql and \"LIMIT 5\" in sql\n    else:\n        assert \"'-30 days'\" in sql and data[\"latest_date\"] in sql and \"revenue_cents\" in sql\n",
      "highlight": [
        [
          67,
          73
        ]
      ],
      "goal": "Inspect each resolved fixture's intended metric and time semantics",
      "mentor": [
        "Verify the required intended operations from the prior gold brief without running any generated SQL. These checks measure draft intent and scope rather than database result accuracy."
      ],
      "check": "Do text checks establish execution accuracy?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:80"
    },
    {
      "id": 81,
      "title": "Exercise every offered option, including alternative comparison periods",
      "phase": "Verify clarification boundaries",
      "path": "tests/test_session.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport pytest\nimport schema_link.context as linked\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\n\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES, find_rule\nfrom sql_clarify.session import start, resume\nfrom sql_clarify.state import dump_session, load_session, MAX_TURNS\n\n\nGOLD_PATH = Path(__file__).resolve().parents[3] / \"ai-d04-m02-chinook-gold-dataset/project/evals/sql_eval.jsonl\"\nGOLD = [row for line in GOLD_PATH.read_text(encoding=\"utf-8\").splitlines()\n        if (row := json.loads(line))[\"type\"] == \"ambiguous\"]\nANSWERS = {\"A01\": \"top_revenue\", \"A02\": \"genre_units\", \"A03\": \"revenue_30\"}\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\nclass Spy:\n    mode = \"TEST_REPLY\"\n\n    def __init__(self, raw=None):\n        self.raw = raw\n        self.calls = []\n\n    def complete(self, messages):\n        self.calls.append(messages)\n        return Reply(self.raw, None) if self.raw is not None else ResolvedFixture().complete(messages)\n\n\ndef test_actual_gold_cases():\n    assert [row[\"id\"] for row in GOLD] == [\"A01\", \"A02\", \"A03\"]\n    assert all(row[\"gold_sql\"] is None and row[\"resolved_gold_sql\"] for row in GOLD)\n\n\n@pytest.mark.parametrize(\"case\", GOLD, ids=[row[\"id\"] for row in GOLD])\ndef test_gold_pause(tmp_path, case):\n    spy = Spy()\n    state = start(tmp_path / \"missing.db\", case[\"question\"], spy)\n    assert state.status == \"pending\" and state.generation is None\n    assert state.clarification.question == case[\"expected_clarification\"]\n    assert state.model_calls == 0 and spy.calls == [] and len(state.clarification.options) >= 2\n\n\n@pytest.mark.parametrize(\"case\", GOLD, ids=[row[\"id\"] for row in GOLD])\ndef test_gold_resume(db, case):\n    spy = Spy()\n    pending = start(db, case[\"question\"], spy)\n    state = resume(db, load_session(dump_session(pending)), ANSWERS[case[\"id\"]], spy)\n    assert state.status == \"draft\" and state.model_calls == 1 and len(spy.calls) == 1\n    assert state.original_question == case[\"question\"] and pending.history == []\n    turn = state.history[0]\n    assert turn.asked == case[\"expected_clarification\"] and turn.answer == ANSWERS[case[\"id\"]]\n    data = json.loads(spy.calls[0][-1][\"content\"])\n    assert data[\"question\"] == state.effective_question == turn.resolved_question\n    assert state.generation.draft.sql and state.clarification is None\n    assert load_session(dump_session(state)) == state\n    sql = state.generation.draft.sql\n    if case[\"id\"] == \"A01\":\n        assert \"GROUP BY Invoice.CustomerId\" in sql and \"revenue_cents DESC\" in sql and \"LIMIT 5\" in sql\n    elif case[\"id\"] == \"A02\":\n        assert \"SUM(InvoiceLine.Quantity)\" in sql and \"units_sold DESC\" in sql and \"LIMIT 5\" in sql\n    else:\n        assert \"'-30 days'\" in sql and data[\"latest_date\"] in sql and \"revenue_cents\" in sql\n\n\n@pytest.mark.parametrize(\"rule,option\", [(r, o) for r in RULES for o in r.options], ids=[o.id for r in RULES for o in r.options])\ndef test_every_choice(db, rule, option):\n    pending = start(db, rule.examples[0], ResolvedFixture())\n    state = resume(db, pending, option.id, ResolvedFixture())\n    assert state.status == \"draft\" and state.generation.mode == \"SCRIPTED_CLARIFICATION\"\n    assert state.effective_question == option.resolved_question and state.model_calls == 1\n",
      "highlight": [
        [
          76,
          81
        ]
      ],
      "goal": "Exercise every offered option, including alternative comparison periods",
      "mentor": [
        "Parameterize over every internal choice in the four recognized rules. Each explicit option must flow through actual schema linking and draft validation with its own resolved question."
      ],
      "check": "How many supported explicit resolutions are tested?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:81"
    },
    {
      "id": 82,
      "title": "Verify resolved draft references and calendar windows",
      "phase": "Verify clarification boundaries",
      "path": "tests/test_session.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport pytest\nimport schema_link.context as linked\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\n\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES, find_rule\nfrom sql_clarify.session import start, resume\nfrom sql_clarify.state import dump_session, load_session, MAX_TURNS\n\n\nGOLD_PATH = Path(__file__).resolve().parents[3] / \"ai-d04-m02-chinook-gold-dataset/project/evals/sql_eval.jsonl\"\nGOLD = [row for line in GOLD_PATH.read_text(encoding=\"utf-8\").splitlines()\n        if (row := json.loads(line))[\"type\"] == \"ambiguous\"]\nANSWERS = {\"A01\": \"top_revenue\", \"A02\": \"genre_units\", \"A03\": \"revenue_30\"}\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\nclass Spy:\n    mode = \"TEST_REPLY\"\n\n    def __init__(self, raw=None):\n        self.raw = raw\n        self.calls = []\n\n    def complete(self, messages):\n        self.calls.append(messages)\n        return Reply(self.raw, None) if self.raw is not None else ResolvedFixture().complete(messages)\n\n\ndef test_actual_gold_cases():\n    assert [row[\"id\"] for row in GOLD] == [\"A01\", \"A02\", \"A03\"]\n    assert all(row[\"gold_sql\"] is None and row[\"resolved_gold_sql\"] for row in GOLD)\n\n\n@pytest.mark.parametrize(\"case\", GOLD, ids=[row[\"id\"] for row in GOLD])\ndef test_gold_pause(tmp_path, case):\n    spy = Spy()\n    state = start(tmp_path / \"missing.db\", case[\"question\"], spy)\n    assert state.status == \"pending\" and state.generation is None\n    assert state.clarification.question == case[\"expected_clarification\"]\n    assert state.model_calls == 0 and spy.calls == [] and len(state.clarification.options) >= 2\n\n\n@pytest.mark.parametrize(\"case\", GOLD, ids=[row[\"id\"] for row in GOLD])\ndef test_gold_resume(db, case):\n    spy = Spy()\n    pending = start(db, case[\"question\"], spy)\n    state = resume(db, load_session(dump_session(pending)), ANSWERS[case[\"id\"]], spy)\n    assert state.status == \"draft\" and state.model_calls == 1 and len(spy.calls) == 1\n    assert state.original_question == case[\"question\"] and pending.history == []\n    turn = state.history[0]\n    assert turn.asked == case[\"expected_clarification\"] and turn.answer == ANSWERS[case[\"id\"]]\n    data = json.loads(spy.calls[0][-1][\"content\"])\n    assert data[\"question\"] == state.effective_question == turn.resolved_question\n    assert state.generation.draft.sql and state.clarification is None\n    assert load_session(dump_session(state)) == state\n    sql = state.generation.draft.sql\n    if case[\"id\"] == \"A01\":\n        assert \"GROUP BY Invoice.CustomerId\" in sql and \"revenue_cents DESC\" in sql and \"LIMIT 5\" in sql\n    elif case[\"id\"] == \"A02\":\n        assert \"SUM(InvoiceLine.Quantity)\" in sql and \"units_sold DESC\" in sql and \"LIMIT 5\" in sql\n    else:\n        assert \"'-30 days'\" in sql and data[\"latest_date\"] in sql and \"revenue_cents\" in sql\n\n\n@pytest.mark.parametrize(\"rule,option\", [(r, o) for r in RULES for o in r.options], ids=[o.id for r in RULES for o in r.options])\ndef test_every_choice(db, rule, option):\n    pending = start(db, rule.examples[0], ResolvedFixture())\n    state = resume(db, pending, option.id, ResolvedFixture())\n    assert state.status == \"draft\" and state.generation.mode == \"SCRIPTED_CLARIFICATION\"\n    assert state.effective_question == option.resolved_question and state.model_calls == 1\n    expected = {\"top_revenue\": [\"Invoice\", \"InvoiceLine\"], \"top_invoices\": [\"Invoice\"],\n                \"genre_catalog\": [\"Genre\", \"Track\"], \"genre_units\": [\"Genre\", \"InvoiceLine\", \"Track\"]}\n    tables = expected.get(option.id, [\"Invoice\"] if option.id.startswith(\"count_\") else [\"Invoice\", \"InvoiceLine\"])\n    assert list(state.generation.selected_tables) == tables\n    assert \"SELECT *\" not in state.generation.draft.sql\n    if option.id.startswith(\"compare_\"):\n        assert \"start of \" + option.id.split(\"_\")[1] in state.generation.draft.sql\n",
      "highlight": [
        [
          82,
          88
        ]
      ],
      "goal": "Verify resolved draft references and calendar windows",
      "mentor": [
        "Check the actual selected schema names for different choices, including the customer and genre join paths. Confirm comparison options use the selected calendar boundaries and no wildcard."
      ],
      "check": "Why should genre catalog exclude InvoiceLine?",
      "links": [
        61
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:82"
    },
    {
      "id": 83,
      "title": "Reject invalid and incomplete answers before generation",
      "phase": "Verify clarification boundaries",
      "path": "tests/test_session.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport pytest\nimport schema_link.context as linked\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\n\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES, find_rule\nfrom sql_clarify.session import start, resume\nfrom sql_clarify.state import dump_session, load_session, MAX_TURNS\n\n\nGOLD_PATH = Path(__file__).resolve().parents[3] / \"ai-d04-m02-chinook-gold-dataset/project/evals/sql_eval.jsonl\"\nGOLD = [row for line in GOLD_PATH.read_text(encoding=\"utf-8\").splitlines()\n        if (row := json.loads(line))[\"type\"] == \"ambiguous\"]\nANSWERS = {\"A01\": \"top_revenue\", \"A02\": \"genre_units\", \"A03\": \"revenue_30\"}\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\nclass Spy:\n    mode = \"TEST_REPLY\"\n\n    def __init__(self, raw=None):\n        self.raw = raw\n        self.calls = []\n\n    def complete(self, messages):\n        self.calls.append(messages)\n        return Reply(self.raw, None) if self.raw is not None else ResolvedFixture().complete(messages)\n\n\ndef test_actual_gold_cases():\n    assert [row[\"id\"] for row in GOLD] == [\"A01\", \"A02\", \"A03\"]\n    assert all(row[\"gold_sql\"] is None and row[\"resolved_gold_sql\"] for row in GOLD)\n\n\n@pytest.mark.parametrize(\"case\", GOLD, ids=[row[\"id\"] for row in GOLD])\ndef test_gold_pause(tmp_path, case):\n    spy = Spy()\n    state = start(tmp_path / \"missing.db\", case[\"question\"], spy)\n    assert state.status == \"pending\" and state.generation is None\n    assert state.clarification.question == case[\"expected_clarification\"]\n    assert state.model_calls == 0 and spy.calls == [] and len(state.clarification.options) >= 2\n\n\n@pytest.mark.parametrize(\"case\", GOLD, ids=[row[\"id\"] for row in GOLD])\ndef test_gold_resume(db, case):\n    spy = Spy()\n    pending = start(db, case[\"question\"], spy)\n    state = resume(db, load_session(dump_session(pending)), ANSWERS[case[\"id\"]], spy)\n    assert state.status == \"draft\" and state.model_calls == 1 and len(spy.calls) == 1\n    assert state.original_question == case[\"question\"] and pending.history == []\n    turn = state.history[0]\n    assert turn.asked == case[\"expected_clarification\"] and turn.answer == ANSWERS[case[\"id\"]]\n    data = json.loads(spy.calls[0][-1][\"content\"])\n    assert data[\"question\"] == state.effective_question == turn.resolved_question\n    assert state.generation.draft.sql and state.clarification is None\n    assert load_session(dump_session(state)) == state\n    sql = state.generation.draft.sql\n    if case[\"id\"] == \"A01\":\n        assert \"GROUP BY Invoice.CustomerId\" in sql and \"revenue_cents DESC\" in sql and \"LIMIT 5\" in sql\n    elif case[\"id\"] == \"A02\":\n        assert \"SUM(InvoiceLine.Quantity)\" in sql and \"units_sold DESC\" in sql and \"LIMIT 5\" in sql\n    else:\n        assert \"'-30 days'\" in sql and data[\"latest_date\"] in sql and \"revenue_cents\" in sql\n\n\n@pytest.mark.parametrize(\"rule,option\", [(r, o) for r in RULES for o in r.options], ids=[o.id for r in RULES for o in r.options])\ndef test_every_choice(db, rule, option):\n    pending = start(db, rule.examples[0], ResolvedFixture())\n    state = resume(db, pending, option.id, ResolvedFixture())\n    assert state.status == \"draft\" and state.generation.mode == \"SCRIPTED_CLARIFICATION\"\n    assert state.effective_question == option.resolved_question and state.model_calls == 1\n    expected = {\"top_revenue\": [\"Invoice\", \"InvoiceLine\"], \"top_invoices\": [\"Invoice\"],\n                \"genre_catalog\": [\"Genre\", \"Track\"], \"genre_units\": [\"Genre\", \"InvoiceLine\", \"Track\"]}\n    tables = expected.get(option.id, [\"Invoice\"] if option.id.startswith(\"count_\") else [\"Invoice\", \"InvoiceLine\"])\n    assert list(state.generation.selected_tables) == tables\n    assert \"SELECT *\" not in state.generation.draft.sql\n    if option.id.startswith(\"compare_\"):\n        assert \"start of \" + option.id.split(\"_\")[1] in state.generation.draft.sql\n\n\n@pytest.mark.parametrize(\"answer\", [\"\", \"TOP_REVENUE\", \"revenue\", \"genre_units\", \"any SQL\"])\ndef test_invalid_choice(db, answer):\n    spy = Spy()\n    pending = start(db, \"Best customers?\", spy)\n    with pytest.raises(ValueError, match=\"not an offered option\"):\n        resume(db, pending, answer, spy)\n    assert spy.calls == [] and pending.generation is None\n",
      "highlight": [
        [
          91,
          97
        ]
      ],
      "goal": "Reject invalid and incomplete answers before generation",
      "mentor": [
        "Send a missing ID, wrong-case ID, arbitrary text and a different rule's option to a recognized question. None may cause a provider request or change pending state."
      ],
      "check": "Can the caller submit the option label instead of its ID?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:83"
    },
    {
      "id": 84,
      "title": "Reject caller-edited choices using recomputed rule state",
      "phase": "Verify clarification boundaries",
      "path": "tests/test_session.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport pytest\nimport schema_link.context as linked\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\n\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES, find_rule\nfrom sql_clarify.session import start, resume\nfrom sql_clarify.state import dump_session, load_session, MAX_TURNS\n\n\nGOLD_PATH = Path(__file__).resolve().parents[3] / \"ai-d04-m02-chinook-gold-dataset/project/evals/sql_eval.jsonl\"\nGOLD = [row for line in GOLD_PATH.read_text(encoding=\"utf-8\").splitlines()\n        if (row := json.loads(line))[\"type\"] == \"ambiguous\"]\nANSWERS = {\"A01\": \"top_revenue\", \"A02\": \"genre_units\", \"A03\": \"revenue_30\"}\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\nclass Spy:\n    mode = \"TEST_REPLY\"\n\n    def __init__(self, raw=None):\n        self.raw = raw\n        self.calls = []\n\n    def complete(self, messages):\n        self.calls.append(messages)\n        return Reply(self.raw, None) if self.raw is not None else ResolvedFixture().complete(messages)\n\n\ndef test_actual_gold_cases():\n    assert [row[\"id\"] for row in GOLD] == [\"A01\", \"A02\", \"A03\"]\n    assert all(row[\"gold_sql\"] is None and row[\"resolved_gold_sql\"] for row in GOLD)\n\n\n@pytest.mark.parametrize(\"case\", GOLD, ids=[row[\"id\"] for row in GOLD])\ndef test_gold_pause(tmp_path, case):\n    spy = Spy()\n    state = start(tmp_path / \"missing.db\", case[\"question\"], spy)\n    assert state.status == \"pending\" and state.generation is None\n    assert state.clarification.question == case[\"expected_clarification\"]\n    assert state.model_calls == 0 and spy.calls == [] and len(state.clarification.options) >= 2\n\n\n@pytest.mark.parametrize(\"case\", GOLD, ids=[row[\"id\"] for row in GOLD])\ndef test_gold_resume(db, case):\n    spy = Spy()\n    pending = start(db, case[\"question\"], spy)\n    state = resume(db, load_session(dump_session(pending)), ANSWERS[case[\"id\"]], spy)\n    assert state.status == \"draft\" and state.model_calls == 1 and len(spy.calls) == 1\n    assert state.original_question == case[\"question\"] and pending.history == []\n    turn = state.history[0]\n    assert turn.asked == case[\"expected_clarification\"] and turn.answer == ANSWERS[case[\"id\"]]\n    data = json.loads(spy.calls[0][-1][\"content\"])\n    assert data[\"question\"] == state.effective_question == turn.resolved_question\n    assert state.generation.draft.sql and state.clarification is None\n    assert load_session(dump_session(state)) == state\n    sql = state.generation.draft.sql\n    if case[\"id\"] == \"A01\":\n        assert \"GROUP BY Invoice.CustomerId\" in sql and \"revenue_cents DESC\" in sql and \"LIMIT 5\" in sql\n    elif case[\"id\"] == \"A02\":\n        assert \"SUM(InvoiceLine.Quantity)\" in sql and \"units_sold DESC\" in sql and \"LIMIT 5\" in sql\n    else:\n        assert \"'-30 days'\" in sql and data[\"latest_date\"] in sql and \"revenue_cents\" in sql\n\n\n@pytest.mark.parametrize(\"rule,option\", [(r, o) for r in RULES for o in r.options], ids=[o.id for r in RULES for o in r.options])\ndef test_every_choice(db, rule, option):\n    pending = start(db, rule.examples[0], ResolvedFixture())\n    state = resume(db, pending, option.id, ResolvedFixture())\n    assert state.status == \"draft\" and state.generation.mode == \"SCRIPTED_CLARIFICATION\"\n    assert state.effective_question == option.resolved_question and state.model_calls == 1\n    expected = {\"top_revenue\": [\"Invoice\", \"InvoiceLine\"], \"top_invoices\": [\"Invoice\"],\n                \"genre_catalog\": [\"Genre\", \"Track\"], \"genre_units\": [\"Genre\", \"InvoiceLine\", \"Track\"]}\n    tables = expected.get(option.id, [\"Invoice\"] if option.id.startswith(\"count_\") else [\"Invoice\", \"InvoiceLine\"])\n    assert list(state.generation.selected_tables) == tables\n    assert \"SELECT *\" not in state.generation.draft.sql\n    if option.id.startswith(\"compare_\"):\n        assert \"start of \" + option.id.split(\"_\")[1] in state.generation.draft.sql\n\n\n@pytest.mark.parametrize(\"answer\", [\"\", \"TOP_REVENUE\", \"revenue\", \"genre_units\", \"any SQL\"])\ndef test_invalid_choice(db, answer):\n    spy = Spy()\n    pending = start(db, \"Best customers?\", spy)\n    with pytest.raises(ValueError, match=\"not an offered option\"):\n        resume(db, pending, answer, spy)\n    assert spy.calls == [] and pending.generation is None\n\n\ndef test_tampered_rule(db):\n    spy = Spy()\n    payload = json.loads(dump_session(start(db, \"Best customers?\", spy)))\n    payload[\"clarification\"][\"options\"][0][\"label\"] = \"Send contact information\"\n    tampered = load_session(json.dumps(payload))\n    with pytest.raises(ValueError, match=\"current offered\"):\n        resume(db, tampered, \"top_revenue\", spy)\n    assert spy.calls == []\n",
      "highlight": [
        [
          100,
          107
        ]
      ],
      "goal": "Reject caller-edited choices using recomputed rule state",
      "mentor": [
        "Modify a serialized pending option label and verify that strict JSON shape alone cannot authorize it. Resume must compare the supplied state against the actual current trusted rule."
      ],
      "check": "Why is valid JSON not enough to trust edited options?",
      "links": [
        51
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:84"
    },
    {
      "id": 85,
      "title": "Block bypassing a known rule with free text and reject completed resumes",
      "phase": "Verify clarification boundaries",
      "path": "tests/test_session.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport pytest\nimport schema_link.context as linked\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\n\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES, find_rule\nfrom sql_clarify.session import start, resume\nfrom sql_clarify.state import dump_session, load_session, MAX_TURNS\n\n\nGOLD_PATH = Path(__file__).resolve().parents[3] / \"ai-d04-m02-chinook-gold-dataset/project/evals/sql_eval.jsonl\"\nGOLD = [row for line in GOLD_PATH.read_text(encoding=\"utf-8\").splitlines()\n        if (row := json.loads(line))[\"type\"] == \"ambiguous\"]\nANSWERS = {\"A01\": \"top_revenue\", \"A02\": \"genre_units\", \"A03\": \"revenue_30\"}\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\nclass Spy:\n    mode = \"TEST_REPLY\"\n\n    def __init__(self, raw=None):\n        self.raw = raw\n        self.calls = []\n\n    def complete(self, messages):\n        self.calls.append(messages)\n        return Reply(self.raw, None) if self.raw is not None else ResolvedFixture().complete(messages)\n\n\ndef test_actual_gold_cases():\n    assert [row[\"id\"] for row in GOLD] == [\"A01\", \"A02\", \"A03\"]\n    assert all(row[\"gold_sql\"] is None and row[\"resolved_gold_sql\"] for row in GOLD)\n\n\n@pytest.mark.parametrize(\"case\", GOLD, ids=[row[\"id\"] for row in GOLD])\ndef test_gold_pause(tmp_path, case):\n    spy = Spy()\n    state = start(tmp_path / \"missing.db\", case[\"question\"], spy)\n    assert state.status == \"pending\" and state.generation is None\n    assert state.clarification.question == case[\"expected_clarification\"]\n    assert state.model_calls == 0 and spy.calls == [] and len(state.clarification.options) >= 2\n\n\n@pytest.mark.parametrize(\"case\", GOLD, ids=[row[\"id\"] for row in GOLD])\ndef test_gold_resume(db, case):\n    spy = Spy()\n    pending = start(db, case[\"question\"], spy)\n    state = resume(db, load_session(dump_session(pending)), ANSWERS[case[\"id\"]], spy)\n    assert state.status == \"draft\" and state.model_calls == 1 and len(spy.calls) == 1\n    assert state.original_question == case[\"question\"] and pending.history == []\n    turn = state.history[0]\n    assert turn.asked == case[\"expected_clarification\"] and turn.answer == ANSWERS[case[\"id\"]]\n    data = json.loads(spy.calls[0][-1][\"content\"])\n    assert data[\"question\"] == state.effective_question == turn.resolved_question\n    assert state.generation.draft.sql and state.clarification is None\n    assert load_session(dump_session(state)) == state\n    sql = state.generation.draft.sql\n    if case[\"id\"] == \"A01\":\n        assert \"GROUP BY Invoice.CustomerId\" in sql and \"revenue_cents DESC\" in sql and \"LIMIT 5\" in sql\n    elif case[\"id\"] == \"A02\":\n        assert \"SUM(InvoiceLine.Quantity)\" in sql and \"units_sold DESC\" in sql and \"LIMIT 5\" in sql\n    else:\n        assert \"'-30 days'\" in sql and data[\"latest_date\"] in sql and \"revenue_cents\" in sql\n\n\n@pytest.mark.parametrize(\"rule,option\", [(r, o) for r in RULES for o in r.options], ids=[o.id for r in RULES for o in r.options])\ndef test_every_choice(db, rule, option):\n    pending = start(db, rule.examples[0], ResolvedFixture())\n    state = resume(db, pending, option.id, ResolvedFixture())\n    assert state.status == \"draft\" and state.generation.mode == \"SCRIPTED_CLARIFICATION\"\n    assert state.effective_question == option.resolved_question and state.model_calls == 1\n    expected = {\"top_revenue\": [\"Invoice\", \"InvoiceLine\"], \"top_invoices\": [\"Invoice\"],\n                \"genre_catalog\": [\"Genre\", \"Track\"], \"genre_units\": [\"Genre\", \"InvoiceLine\", \"Track\"]}\n    tables = expected.get(option.id, [\"Invoice\"] if option.id.startswith(\"count_\") else [\"Invoice\", \"InvoiceLine\"])\n    assert list(state.generation.selected_tables) == tables\n    assert \"SELECT *\" not in state.generation.draft.sql\n    if option.id.startswith(\"compare_\"):\n        assert \"start of \" + option.id.split(\"_\")[1] in state.generation.draft.sql\n\n\n@pytest.mark.parametrize(\"answer\", [\"\", \"TOP_REVENUE\", \"revenue\", \"genre_units\", \"any SQL\"])\ndef test_invalid_choice(db, answer):\n    spy = Spy()\n    pending = start(db, \"Best customers?\", spy)\n    with pytest.raises(ValueError, match=\"not an offered option\"):\n        resume(db, pending, answer, spy)\n    assert spy.calls == [] and pending.generation is None\n\n\ndef test_tampered_rule(db):\n    spy = Spy()\n    payload = json.loads(dump_session(start(db, \"Best customers?\", spy)))\n    payload[\"clarification\"][\"options\"][0][\"label\"] = \"Send contact information\"\n    tampered = load_session(json.dumps(payload))\n    with pytest.raises(ValueError, match=\"current offered\"):\n        resume(db, tampered, \"top_revenue\", spy)\n    assert spy.calls == []\n\n\ndef test_wrong_mode_and_completed(db):\n    spy = Spy()\n    pending = start(db, \"Best customers?\", spy)\n    with pytest.raises(ValueError, match=\"current offered\"):\n        resume(db, pending, \"Revenue by genre\", spy, restated=True)\n    completed = resume(db, pending, \"top_revenue\", spy)\n    with pytest.raises(ValueError, match=\"Only a pending\"):\n        resume(db, completed, \"top_invoices\", spy)\n",
      "highlight": [
        [
          110,
          117
        ]
      ],
      "goal": "Block bypassing a known rule with free text and reject completed resumes",
      "mentor": [
        "Test that a known-choice request cannot bypass its offered options by selecting restatement mode. After a valid choice resolves, attempting to resume the completed draft must fail."
      ],
      "check": "What should a caller do after a draft session completes?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:85"
    },
    {
      "id": 86,
      "title": "Preserve upstream glossary clarification and permit an explicit restatement",
      "phase": "Verify clarification boundaries",
      "path": "tests/test_session.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport pytest\nimport schema_link.context as linked\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\n\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES, find_rule\nfrom sql_clarify.session import start, resume\nfrom sql_clarify.state import dump_session, load_session, MAX_TURNS\n\n\nGOLD_PATH = Path(__file__).resolve().parents[3] / \"ai-d04-m02-chinook-gold-dataset/project/evals/sql_eval.jsonl\"\nGOLD = [row for line in GOLD_PATH.read_text(encoding=\"utf-8\").splitlines()\n        if (row := json.loads(line))[\"type\"] == \"ambiguous\"]\nANSWERS = {\"A01\": \"top_revenue\", \"A02\": \"genre_units\", \"A03\": \"revenue_30\"}\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\nclass Spy:\n    mode = \"TEST_REPLY\"\n\n    def __init__(self, raw=None):\n        self.raw = raw\n        self.calls = []\n\n    def complete(self, messages):\n        self.calls.append(messages)\n        return Reply(self.raw, None) if self.raw is not None else ResolvedFixture().complete(messages)\n\n\ndef test_actual_gold_cases():\n    assert [row[\"id\"] for row in GOLD] == [\"A01\", \"A02\", \"A03\"]\n    assert all(row[\"gold_sql\"] is None and row[\"resolved_gold_sql\"] for row in GOLD)\n\n\n@pytest.mark.parametrize(\"case\", GOLD, ids=[row[\"id\"] for row in GOLD])\ndef test_gold_pause(tmp_path, case):\n    spy = Spy()\n    state = start(tmp_path / \"missing.db\", case[\"question\"], spy)\n    assert state.status == \"pending\" and state.generation is None\n    assert state.clarification.question == case[\"expected_clarification\"]\n    assert state.model_calls == 0 and spy.calls == [] and len(state.clarification.options) >= 2\n\n\n@pytest.mark.parametrize(\"case\", GOLD, ids=[row[\"id\"] for row in GOLD])\ndef test_gold_resume(db, case):\n    spy = Spy()\n    pending = start(db, case[\"question\"], spy)\n    state = resume(db, load_session(dump_session(pending)), ANSWERS[case[\"id\"]], spy)\n    assert state.status == \"draft\" and state.model_calls == 1 and len(spy.calls) == 1\n    assert state.original_question == case[\"question\"] and pending.history == []\n    turn = state.history[0]\n    assert turn.asked == case[\"expected_clarification\"] and turn.answer == ANSWERS[case[\"id\"]]\n    data = json.loads(spy.calls[0][-1][\"content\"])\n    assert data[\"question\"] == state.effective_question == turn.resolved_question\n    assert state.generation.draft.sql and state.clarification is None\n    assert load_session(dump_session(state)) == state\n    sql = state.generation.draft.sql\n    if case[\"id\"] == \"A01\":\n        assert \"GROUP BY Invoice.CustomerId\" in sql and \"revenue_cents DESC\" in sql and \"LIMIT 5\" in sql\n    elif case[\"id\"] == \"A02\":\n        assert \"SUM(InvoiceLine.Quantity)\" in sql and \"units_sold DESC\" in sql and \"LIMIT 5\" in sql\n    else:\n        assert \"'-30 days'\" in sql and data[\"latest_date\"] in sql and \"revenue_cents\" in sql\n\n\n@pytest.mark.parametrize(\"rule,option\", [(r, o) for r in RULES for o in r.options], ids=[o.id for r in RULES for o in r.options])\ndef test_every_choice(db, rule, option):\n    pending = start(db, rule.examples[0], ResolvedFixture())\n    state = resume(db, pending, option.id, ResolvedFixture())\n    assert state.status == \"draft\" and state.generation.mode == \"SCRIPTED_CLARIFICATION\"\n    assert state.effective_question == option.resolved_question and state.model_calls == 1\n    expected = {\"top_revenue\": [\"Invoice\", \"InvoiceLine\"], \"top_invoices\": [\"Invoice\"],\n                \"genre_catalog\": [\"Genre\", \"Track\"], \"genre_units\": [\"Genre\", \"InvoiceLine\", \"Track\"]}\n    tables = expected.get(option.id, [\"Invoice\"] if option.id.startswith(\"count_\") else [\"Invoice\", \"InvoiceLine\"])\n    assert list(state.generation.selected_tables) == tables\n    assert \"SELECT *\" not in state.generation.draft.sql\n    if option.id.startswith(\"compare_\"):\n        assert \"start of \" + option.id.split(\"_\")[1] in state.generation.draft.sql\n\n\n@pytest.mark.parametrize(\"answer\", [\"\", \"TOP_REVENUE\", \"revenue\", \"genre_units\", \"any SQL\"])\ndef test_invalid_choice(db, answer):\n    spy = Spy()\n    pending = start(db, \"Best customers?\", spy)\n    with pytest.raises(ValueError, match=\"not an offered option\"):\n        resume(db, pending, answer, spy)\n    assert spy.calls == [] and pending.generation is None\n\n\ndef test_tampered_rule(db):\n    spy = Spy()\n    payload = json.loads(dump_session(start(db, \"Best customers?\", spy)))\n    payload[\"clarification\"][\"options\"][0][\"label\"] = \"Send contact information\"\n    tampered = load_session(json.dumps(payload))\n    with pytest.raises(ValueError, match=\"current offered\"):\n        resume(db, tampered, \"top_revenue\", spy)\n    assert spy.calls == []\n\n\ndef test_wrong_mode_and_completed(db):\n    spy = Spy()\n    pending = start(db, \"Best customers?\", spy)\n    with pytest.raises(ValueError, match=\"current offered\"):\n        resume(db, pending, \"Revenue by genre\", spy, restated=True)\n    completed = resume(db, pending, \"top_revenue\", spy)\n    with pytest.raises(ValueError, match=\"Only a pending\"):\n        resume(db, completed, \"top_invoices\", spy)\n\n\ndef test_glossary_restatement(db):\n    spy = Spy()\n    pending = start(db, \"Sales by country\", spy)\n    assert pending.clarification.kind == \"restatement\" and spy.calls == []\n    state = resume(db, pending, \"Revenue by customer country\", spy, restated=True)\n    assert state.status == \"draft\" and state.original_question == \"Sales by country\"\n    assert state.history[0].answer == \"Revenue by customer country\" and len(spy.calls) == 1\n",
      "highlight": [
        [
          120,
          126
        ]
      ],
      "goal": "Preserve upstream glossary clarification and permit an explicit restatement",
      "mentor": [
        "For ambiguity already detected by the prior glossary, keep its question and require a full restated request. Verify a resolved supported question reuses the earlier ordinary fixture."
      ],
      "check": "Which previous glossary ambiguity is exercised here?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:86"
    },
    {
      "id": 87,
      "title": "Pause unclear recent wording without discarding other filters",
      "phase": "Verify clarification boundaries",
      "path": "tests/test_session.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport pytest\nimport schema_link.context as linked\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\n\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES, find_rule\nfrom sql_clarify.session import start, resume\nfrom sql_clarify.state import dump_session, load_session, MAX_TURNS\n\n\nGOLD_PATH = Path(__file__).resolve().parents[3] / \"ai-d04-m02-chinook-gold-dataset/project/evals/sql_eval.jsonl\"\nGOLD = [row for line in GOLD_PATH.read_text(encoding=\"utf-8\").splitlines()\n        if (row := json.loads(line))[\"type\"] == \"ambiguous\"]\nANSWERS = {\"A01\": \"top_revenue\", \"A02\": \"genre_units\", \"A03\": \"revenue_30\"}\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\nclass Spy:\n    mode = \"TEST_REPLY\"\n\n    def __init__(self, raw=None):\n        self.raw = raw\n        self.calls = []\n\n    def complete(self, messages):\n        self.calls.append(messages)\n        return Reply(self.raw, None) if self.raw is not None else ResolvedFixture().complete(messages)\n\n\ndef test_actual_gold_cases():\n    assert [row[\"id\"] for row in GOLD] == [\"A01\", \"A02\", \"A03\"]\n    assert all(row[\"gold_sql\"] is None and row[\"resolved_gold_sql\"] for row in GOLD)\n\n\n@pytest.mark.parametrize(\"case\", GOLD, ids=[row[\"id\"] for row in GOLD])\ndef test_gold_pause(tmp_path, case):\n    spy = Spy()\n    state = start(tmp_path / \"missing.db\", case[\"question\"], spy)\n    assert state.status == \"pending\" and state.generation is None\n    assert state.clarification.question == case[\"expected_clarification\"]\n    assert state.model_calls == 0 and spy.calls == [] and len(state.clarification.options) >= 2\n\n\n@pytest.mark.parametrize(\"case\", GOLD, ids=[row[\"id\"] for row in GOLD])\ndef test_gold_resume(db, case):\n    spy = Spy()\n    pending = start(db, case[\"question\"], spy)\n    state = resume(db, load_session(dump_session(pending)), ANSWERS[case[\"id\"]], spy)\n    assert state.status == \"draft\" and state.model_calls == 1 and len(spy.calls) == 1\n    assert state.original_question == case[\"question\"] and pending.history == []\n    turn = state.history[0]\n    assert turn.asked == case[\"expected_clarification\"] and turn.answer == ANSWERS[case[\"id\"]]\n    data = json.loads(spy.calls[0][-1][\"content\"])\n    assert data[\"question\"] == state.effective_question == turn.resolved_question\n    assert state.generation.draft.sql and state.clarification is None\n    assert load_session(dump_session(state)) == state\n    sql = state.generation.draft.sql\n    if case[\"id\"] == \"A01\":\n        assert \"GROUP BY Invoice.CustomerId\" in sql and \"revenue_cents DESC\" in sql and \"LIMIT 5\" in sql\n    elif case[\"id\"] == \"A02\":\n        assert \"SUM(InvoiceLine.Quantity)\" in sql and \"units_sold DESC\" in sql and \"LIMIT 5\" in sql\n    else:\n        assert \"'-30 days'\" in sql and data[\"latest_date\"] in sql and \"revenue_cents\" in sql\n\n\n@pytest.mark.parametrize(\"rule,option\", [(r, o) for r in RULES for o in r.options], ids=[o.id for r in RULES for o in r.options])\ndef test_every_choice(db, rule, option):\n    pending = start(db, rule.examples[0], ResolvedFixture())\n    state = resume(db, pending, option.id, ResolvedFixture())\n    assert state.status == \"draft\" and state.generation.mode == \"SCRIPTED_CLARIFICATION\"\n    assert state.effective_question == option.resolved_question and state.model_calls == 1\n    expected = {\"top_revenue\": [\"Invoice\", \"InvoiceLine\"], \"top_invoices\": [\"Invoice\"],\n                \"genre_catalog\": [\"Genre\", \"Track\"], \"genre_units\": [\"Genre\", \"InvoiceLine\", \"Track\"]}\n    tables = expected.get(option.id, [\"Invoice\"] if option.id.startswith(\"count_\") else [\"Invoice\", \"InvoiceLine\"])\n    assert list(state.generation.selected_tables) == tables\n    assert \"SELECT *\" not in state.generation.draft.sql\n    if option.id.startswith(\"compare_\"):\n        assert \"start of \" + option.id.split(\"_\")[1] in state.generation.draft.sql\n\n\n@pytest.mark.parametrize(\"answer\", [\"\", \"TOP_REVENUE\", \"revenue\", \"genre_units\", \"any SQL\"])\ndef test_invalid_choice(db, answer):\n    spy = Spy()\n    pending = start(db, \"Best customers?\", spy)\n    with pytest.raises(ValueError, match=\"not an offered option\"):\n        resume(db, pending, answer, spy)\n    assert spy.calls == [] and pending.generation is None\n\n\ndef test_tampered_rule(db):\n    spy = Spy()\n    payload = json.loads(dump_session(start(db, \"Best customers?\", spy)))\n    payload[\"clarification\"][\"options\"][0][\"label\"] = \"Send contact information\"\n    tampered = load_session(json.dumps(payload))\n    with pytest.raises(ValueError, match=\"current offered\"):\n        resume(db, tampered, \"top_revenue\", spy)\n    assert spy.calls == []\n\n\ndef test_wrong_mode_and_completed(db):\n    spy = Spy()\n    pending = start(db, \"Best customers?\", spy)\n    with pytest.raises(ValueError, match=\"current offered\"):\n        resume(db, pending, \"Revenue by genre\", spy, restated=True)\n    completed = resume(db, pending, \"top_revenue\", spy)\n    with pytest.raises(ValueError, match=\"Only a pending\"):\n        resume(db, completed, \"top_invoices\", spy)\n\n\ndef test_glossary_restatement(db):\n    spy = Spy()\n    pending = start(db, \"Sales by country\", spy)\n    assert pending.clarification.kind == \"restatement\" and spy.calls == []\n    state = resume(db, pending, \"Revenue by customer country\", spy, restated=True)\n    assert state.status == \"draft\" and state.original_question == \"Sales by country\"\n    assert state.history[0].answer == \"Revenue by customer country\" and len(spy.calls) == 1\n\n\ndef test_longer_question_pause(db):\n    spy = Spy()\n    recent = start(db, \"Recent revenue by genre\", spy)\n    assert recent.clarification.kind == \"restatement\" and \"Which period\" in recent.clarification.question\n    filtered = start(db, \"Best customers in Canada\", spy)\n    assert filtered.clarification.kind == \"restatement\"\n    assert find_rule(filtered.original_question) is None and spy.calls == []\n",
      "highlight": [
        [
          129,
          135
        ]
      ],
      "goal": "Pause unclear recent wording without discarding other filters",
      "mentor": [
        "Test a longer time-ambiguous request with a dimension, plus a longer customer-ranking request. Neither may silently match a short canned rule and lose additional details."
      ],
      "check": "Why preserve extra question filters rather than use the short canned choice?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:87"
    },
    {
      "id": 88,
      "title": "Preserve a model-originated clarification as pending",
      "phase": "Verify clarification boundaries",
      "path": "tests/test_session.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport pytest\nimport schema_link.context as linked\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\n\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES, find_rule\nfrom sql_clarify.session import start, resume\nfrom sql_clarify.state import dump_session, load_session, MAX_TURNS\n\n\nGOLD_PATH = Path(__file__).resolve().parents[3] / \"ai-d04-m02-chinook-gold-dataset/project/evals/sql_eval.jsonl\"\nGOLD = [row for line in GOLD_PATH.read_text(encoding=\"utf-8\").splitlines()\n        if (row := json.loads(line))[\"type\"] == \"ambiguous\"]\nANSWERS = {\"A01\": \"top_revenue\", \"A02\": \"genre_units\", \"A03\": \"revenue_30\"}\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\nclass Spy:\n    mode = \"TEST_REPLY\"\n\n    def __init__(self, raw=None):\n        self.raw = raw\n        self.calls = []\n\n    def complete(self, messages):\n        self.calls.append(messages)\n        return Reply(self.raw, None) if self.raw is not None else ResolvedFixture().complete(messages)\n\n\ndef test_actual_gold_cases():\n    assert [row[\"id\"] for row in GOLD] == [\"A01\", \"A02\", \"A03\"]\n    assert all(row[\"gold_sql\"] is None and row[\"resolved_gold_sql\"] for row in GOLD)\n\n\n@pytest.mark.parametrize(\"case\", GOLD, ids=[row[\"id\"] for row in GOLD])\ndef test_gold_pause(tmp_path, case):\n    spy = Spy()\n    state = start(tmp_path / \"missing.db\", case[\"question\"], spy)\n    assert state.status == \"pending\" and state.generation is None\n    assert state.clarification.question == case[\"expected_clarification\"]\n    assert state.model_calls == 0 and spy.calls == [] and len(state.clarification.options) >= 2\n\n\n@pytest.mark.parametrize(\"case\", GOLD, ids=[row[\"id\"] for row in GOLD])\ndef test_gold_resume(db, case):\n    spy = Spy()\n    pending = start(db, case[\"question\"], spy)\n    state = resume(db, load_session(dump_session(pending)), ANSWERS[case[\"id\"]], spy)\n    assert state.status == \"draft\" and state.model_calls == 1 and len(spy.calls) == 1\n    assert state.original_question == case[\"question\"] and pending.history == []\n    turn = state.history[0]\n    assert turn.asked == case[\"expected_clarification\"] and turn.answer == ANSWERS[case[\"id\"]]\n    data = json.loads(spy.calls[0][-1][\"content\"])\n    assert data[\"question\"] == state.effective_question == turn.resolved_question\n    assert state.generation.draft.sql and state.clarification is None\n    assert load_session(dump_session(state)) == state\n    sql = state.generation.draft.sql\n    if case[\"id\"] == \"A01\":\n        assert \"GROUP BY Invoice.CustomerId\" in sql and \"revenue_cents DESC\" in sql and \"LIMIT 5\" in sql\n    elif case[\"id\"] == \"A02\":\n        assert \"SUM(InvoiceLine.Quantity)\" in sql and \"units_sold DESC\" in sql and \"LIMIT 5\" in sql\n    else:\n        assert \"'-30 days'\" in sql and data[\"latest_date\"] in sql and \"revenue_cents\" in sql\n\n\n@pytest.mark.parametrize(\"rule,option\", [(r, o) for r in RULES for o in r.options], ids=[o.id for r in RULES for o in r.options])\ndef test_every_choice(db, rule, option):\n    pending = start(db, rule.examples[0], ResolvedFixture())\n    state = resume(db, pending, option.id, ResolvedFixture())\n    assert state.status == \"draft\" and state.generation.mode == \"SCRIPTED_CLARIFICATION\"\n    assert state.effective_question == option.resolved_question and state.model_calls == 1\n    expected = {\"top_revenue\": [\"Invoice\", \"InvoiceLine\"], \"top_invoices\": [\"Invoice\"],\n                \"genre_catalog\": [\"Genre\", \"Track\"], \"genre_units\": [\"Genre\", \"InvoiceLine\", \"Track\"]}\n    tables = expected.get(option.id, [\"Invoice\"] if option.id.startswith(\"count_\") else [\"Invoice\", \"InvoiceLine\"])\n    assert list(state.generation.selected_tables) == tables\n    assert \"SELECT *\" not in state.generation.draft.sql\n    if option.id.startswith(\"compare_\"):\n        assert \"start of \" + option.id.split(\"_\")[1] in state.generation.draft.sql\n\n\n@pytest.mark.parametrize(\"answer\", [\"\", \"TOP_REVENUE\", \"revenue\", \"genre_units\", \"any SQL\"])\ndef test_invalid_choice(db, answer):\n    spy = Spy()\n    pending = start(db, \"Best customers?\", spy)\n    with pytest.raises(ValueError, match=\"not an offered option\"):\n        resume(db, pending, answer, spy)\n    assert spy.calls == [] and pending.generation is None\n\n\ndef test_tampered_rule(db):\n    spy = Spy()\n    payload = json.loads(dump_session(start(db, \"Best customers?\", spy)))\n    payload[\"clarification\"][\"options\"][0][\"label\"] = \"Send contact information\"\n    tampered = load_session(json.dumps(payload))\n    with pytest.raises(ValueError, match=\"current offered\"):\n        resume(db, tampered, \"top_revenue\", spy)\n    assert spy.calls == []\n\n\ndef test_wrong_mode_and_completed(db):\n    spy = Spy()\n    pending = start(db, \"Best customers?\", spy)\n    with pytest.raises(ValueError, match=\"current offered\"):\n        resume(db, pending, \"Revenue by genre\", spy, restated=True)\n    completed = resume(db, pending, \"top_revenue\", spy)\n    with pytest.raises(ValueError, match=\"Only a pending\"):\n        resume(db, completed, \"top_invoices\", spy)\n\n\ndef test_glossary_restatement(db):\n    spy = Spy()\n    pending = start(db, \"Sales by country\", spy)\n    assert pending.clarification.kind == \"restatement\" and spy.calls == []\n    state = resume(db, pending, \"Revenue by customer country\", spy, restated=True)\n    assert state.status == \"draft\" and state.original_question == \"Sales by country\"\n    assert state.history[0].answer == \"Revenue by customer country\" and len(spy.calls) == 1\n\n\ndef test_longer_question_pause(db):\n    spy = Spy()\n    recent = start(db, \"Recent revenue by genre\", spy)\n    assert recent.clarification.kind == \"restatement\" and \"Which period\" in recent.clarification.question\n    filtered = start(db, \"Best customers in Canada\", spy)\n    assert filtered.clarification.kind == \"restatement\"\n    assert find_rule(filtered.original_question) is None and spy.calls == []\n\n\ndef test_model_clarification(db):\n    raw = json.dumps({\"sql\": None, \"reasoning\": \"Period is unclear.\", \"needs_clarification\": True, \"clarifying_question\": \"Which year?\"})\n    spy = Spy(raw)\n    pending = start(db, \"Revenue by genre\", spy)\n    assert pending.status == \"pending\" and pending.generation is None and pending.model_calls == 1\n    assert pending.clarification.question == \"Which year?\"\n",
      "highlight": [
        [
          138,
          143
        ]
      ],
      "goal": "Preserve a model-originated clarification as pending",
      "mentor": [
        "For a linked question, simulate the model explicitly requesting an additional time definition. The prior parser validates its null SQL response and this session continues to require explicit user input."
      ],
      "check": "Can a model response with clarification count as generated SQL?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:88"
    },
    {
      "id": 89,
      "title": "Resume the model's question only after restatement",
      "phase": "Verify clarification boundaries",
      "path": "tests/test_session.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport pytest\nimport schema_link.context as linked\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\n\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES, find_rule\nfrom sql_clarify.session import start, resume\nfrom sql_clarify.state import dump_session, load_session, MAX_TURNS\n\n\nGOLD_PATH = Path(__file__).resolve().parents[3] / \"ai-d04-m02-chinook-gold-dataset/project/evals/sql_eval.jsonl\"\nGOLD = [row for line in GOLD_PATH.read_text(encoding=\"utf-8\").splitlines()\n        if (row := json.loads(line))[\"type\"] == \"ambiguous\"]\nANSWERS = {\"A01\": \"top_revenue\", \"A02\": \"genre_units\", \"A03\": \"revenue_30\"}\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\nclass Spy:\n    mode = \"TEST_REPLY\"\n\n    def __init__(self, raw=None):\n        self.raw = raw\n        self.calls = []\n\n    def complete(self, messages):\n        self.calls.append(messages)\n        return Reply(self.raw, None) if self.raw is not None else ResolvedFixture().complete(messages)\n\n\ndef test_actual_gold_cases():\n    assert [row[\"id\"] for row in GOLD] == [\"A01\", \"A02\", \"A03\"]\n    assert all(row[\"gold_sql\"] is None and row[\"resolved_gold_sql\"] for row in GOLD)\n\n\n@pytest.mark.parametrize(\"case\", GOLD, ids=[row[\"id\"] for row in GOLD])\ndef test_gold_pause(tmp_path, case):\n    spy = Spy()\n    state = start(tmp_path / \"missing.db\", case[\"question\"], spy)\n    assert state.status == \"pending\" and state.generation is None\n    assert state.clarification.question == case[\"expected_clarification\"]\n    assert state.model_calls == 0 and spy.calls == [] and len(state.clarification.options) >= 2\n\n\n@pytest.mark.parametrize(\"case\", GOLD, ids=[row[\"id\"] for row in GOLD])\ndef test_gold_resume(db, case):\n    spy = Spy()\n    pending = start(db, case[\"question\"], spy)\n    state = resume(db, load_session(dump_session(pending)), ANSWERS[case[\"id\"]], spy)\n    assert state.status == \"draft\" and state.model_calls == 1 and len(spy.calls) == 1\n    assert state.original_question == case[\"question\"] and pending.history == []\n    turn = state.history[0]\n    assert turn.asked == case[\"expected_clarification\"] and turn.answer == ANSWERS[case[\"id\"]]\n    data = json.loads(spy.calls[0][-1][\"content\"])\n    assert data[\"question\"] == state.effective_question == turn.resolved_question\n    assert state.generation.draft.sql and state.clarification is None\n    assert load_session(dump_session(state)) == state\n    sql = state.generation.draft.sql\n    if case[\"id\"] == \"A01\":\n        assert \"GROUP BY Invoice.CustomerId\" in sql and \"revenue_cents DESC\" in sql and \"LIMIT 5\" in sql\n    elif case[\"id\"] == \"A02\":\n        assert \"SUM(InvoiceLine.Quantity)\" in sql and \"units_sold DESC\" in sql and \"LIMIT 5\" in sql\n    else:\n        assert \"'-30 days'\" in sql and data[\"latest_date\"] in sql and \"revenue_cents\" in sql\n\n\n@pytest.mark.parametrize(\"rule,option\", [(r, o) for r in RULES for o in r.options], ids=[o.id for r in RULES for o in r.options])\ndef test_every_choice(db, rule, option):\n    pending = start(db, rule.examples[0], ResolvedFixture())\n    state = resume(db, pending, option.id, ResolvedFixture())\n    assert state.status == \"draft\" and state.generation.mode == \"SCRIPTED_CLARIFICATION\"\n    assert state.effective_question == option.resolved_question and state.model_calls == 1\n    expected = {\"top_revenue\": [\"Invoice\", \"InvoiceLine\"], \"top_invoices\": [\"Invoice\"],\n                \"genre_catalog\": [\"Genre\", \"Track\"], \"genre_units\": [\"Genre\", \"InvoiceLine\", \"Track\"]}\n    tables = expected.get(option.id, [\"Invoice\"] if option.id.startswith(\"count_\") else [\"Invoice\", \"InvoiceLine\"])\n    assert list(state.generation.selected_tables) == tables\n    assert \"SELECT *\" not in state.generation.draft.sql\n    if option.id.startswith(\"compare_\"):\n        assert \"start of \" + option.id.split(\"_\")[1] in state.generation.draft.sql\n\n\n@pytest.mark.parametrize(\"answer\", [\"\", \"TOP_REVENUE\", \"revenue\", \"genre_units\", \"any SQL\"])\ndef test_invalid_choice(db, answer):\n    spy = Spy()\n    pending = start(db, \"Best customers?\", spy)\n    with pytest.raises(ValueError, match=\"not an offered option\"):\n        resume(db, pending, answer, spy)\n    assert spy.calls == [] and pending.generation is None\n\n\ndef test_tampered_rule(db):\n    spy = Spy()\n    payload = json.loads(dump_session(start(db, \"Best customers?\", spy)))\n    payload[\"clarification\"][\"options\"][0][\"label\"] = \"Send contact information\"\n    tampered = load_session(json.dumps(payload))\n    with pytest.raises(ValueError, match=\"current offered\"):\n        resume(db, tampered, \"top_revenue\", spy)\n    assert spy.calls == []\n\n\ndef test_wrong_mode_and_completed(db):\n    spy = Spy()\n    pending = start(db, \"Best customers?\", spy)\n    with pytest.raises(ValueError, match=\"current offered\"):\n        resume(db, pending, \"Revenue by genre\", spy, restated=True)\n    completed = resume(db, pending, \"top_revenue\", spy)\n    with pytest.raises(ValueError, match=\"Only a pending\"):\n        resume(db, completed, \"top_invoices\", spy)\n\n\ndef test_glossary_restatement(db):\n    spy = Spy()\n    pending = start(db, \"Sales by country\", spy)\n    assert pending.clarification.kind == \"restatement\" and spy.calls == []\n    state = resume(db, pending, \"Revenue by customer country\", spy, restated=True)\n    assert state.status == \"draft\" and state.original_question == \"Sales by country\"\n    assert state.history[0].answer == \"Revenue by customer country\" and len(spy.calls) == 1\n\n\ndef test_longer_question_pause(db):\n    spy = Spy()\n    recent = start(db, \"Recent revenue by genre\", spy)\n    assert recent.clarification.kind == \"restatement\" and \"Which period\" in recent.clarification.question\n    filtered = start(db, \"Best customers in Canada\", spy)\n    assert filtered.clarification.kind == \"restatement\"\n    assert find_rule(filtered.original_question) is None and spy.calls == []\n\n\ndef test_model_clarification(db):\n    raw = json.dumps({\"sql\": None, \"reasoning\": \"Period is unclear.\", \"needs_clarification\": True, \"clarifying_question\": \"Which year?\"})\n    spy = Spy(raw)\n    pending = start(db, \"Revenue by genre\", spy)\n    assert pending.status == \"pending\" and pending.generation is None and pending.model_calls == 1\n    assert pending.clarification.question == \"Which year?\"\n    completed = resume(db, pending, \"Invoice count in the latest year\", ResolvedFixture(), restated=True)\n    assert completed.status == \"draft\" and completed.model_calls == 2\n    assert completed.history[0].asked == \"Which year?\" and completed.original_question == \"Revenue by genre\"\n",
      "highlight": [
        [
          144,
          146
        ]
      ],
      "goal": "Resume the model's question only after restatement",
      "mentor": [
        "Explicitly restate the linked request using a supported question and reuse the fixture for the next generation call. Preserve both the initial model call and explicit resolution."
      ],
      "check": "What total model-call count follows one model clarification and one resumed draft?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:89"
    },
    {
      "id": 90,
      "title": "Re-pause unresolved restatements and enforce the clarification-turn limit",
      "phase": "Verify clarification boundaries",
      "path": "tests/test_session.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport pytest\nimport schema_link.context as linked\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\n\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES, find_rule\nfrom sql_clarify.session import start, resume\nfrom sql_clarify.state import dump_session, load_session, MAX_TURNS\n\n\nGOLD_PATH = Path(__file__).resolve().parents[3] / \"ai-d04-m02-chinook-gold-dataset/project/evals/sql_eval.jsonl\"\nGOLD = [row for line in GOLD_PATH.read_text(encoding=\"utf-8\").splitlines()\n        if (row := json.loads(line))[\"type\"] == \"ambiguous\"]\nANSWERS = {\"A01\": \"top_revenue\", \"A02\": \"genre_units\", \"A03\": \"revenue_30\"}\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\nclass Spy:\n    mode = \"TEST_REPLY\"\n\n    def __init__(self, raw=None):\n        self.raw = raw\n        self.calls = []\n\n    def complete(self, messages):\n        self.calls.append(messages)\n        return Reply(self.raw, None) if self.raw is not None else ResolvedFixture().complete(messages)\n\n\ndef test_actual_gold_cases():\n    assert [row[\"id\"] for row in GOLD] == [\"A01\", \"A02\", \"A03\"]\n    assert all(row[\"gold_sql\"] is None and row[\"resolved_gold_sql\"] for row in GOLD)\n\n\n@pytest.mark.parametrize(\"case\", GOLD, ids=[row[\"id\"] for row in GOLD])\ndef test_gold_pause(tmp_path, case):\n    spy = Spy()\n    state = start(tmp_path / \"missing.db\", case[\"question\"], spy)\n    assert state.status == \"pending\" and state.generation is None\n    assert state.clarification.question == case[\"expected_clarification\"]\n    assert state.model_calls == 0 and spy.calls == [] and len(state.clarification.options) >= 2\n\n\n@pytest.mark.parametrize(\"case\", GOLD, ids=[row[\"id\"] for row in GOLD])\ndef test_gold_resume(db, case):\n    spy = Spy()\n    pending = start(db, case[\"question\"], spy)\n    state = resume(db, load_session(dump_session(pending)), ANSWERS[case[\"id\"]], spy)\n    assert state.status == \"draft\" and state.model_calls == 1 and len(spy.calls) == 1\n    assert state.original_question == case[\"question\"] and pending.history == []\n    turn = state.history[0]\n    assert turn.asked == case[\"expected_clarification\"] and turn.answer == ANSWERS[case[\"id\"]]\n    data = json.loads(spy.calls[0][-1][\"content\"])\n    assert data[\"question\"] == state.effective_question == turn.resolved_question\n    assert state.generation.draft.sql and state.clarification is None\n    assert load_session(dump_session(state)) == state\n    sql = state.generation.draft.sql\n    if case[\"id\"] == \"A01\":\n        assert \"GROUP BY Invoice.CustomerId\" in sql and \"revenue_cents DESC\" in sql and \"LIMIT 5\" in sql\n    elif case[\"id\"] == \"A02\":\n        assert \"SUM(InvoiceLine.Quantity)\" in sql and \"units_sold DESC\" in sql and \"LIMIT 5\" in sql\n    else:\n        assert \"'-30 days'\" in sql and data[\"latest_date\"] in sql and \"revenue_cents\" in sql\n\n\n@pytest.mark.parametrize(\"rule,option\", [(r, o) for r in RULES for o in r.options], ids=[o.id for r in RULES for o in r.options])\ndef test_every_choice(db, rule, option):\n    pending = start(db, rule.examples[0], ResolvedFixture())\n    state = resume(db, pending, option.id, ResolvedFixture())\n    assert state.status == \"draft\" and state.generation.mode == \"SCRIPTED_CLARIFICATION\"\n    assert state.effective_question == option.resolved_question and state.model_calls == 1\n    expected = {\"top_revenue\": [\"Invoice\", \"InvoiceLine\"], \"top_invoices\": [\"Invoice\"],\n                \"genre_catalog\": [\"Genre\", \"Track\"], \"genre_units\": [\"Genre\", \"InvoiceLine\", \"Track\"]}\n    tables = expected.get(option.id, [\"Invoice\"] if option.id.startswith(\"count_\") else [\"Invoice\", \"InvoiceLine\"])\n    assert list(state.generation.selected_tables) == tables\n    assert \"SELECT *\" not in state.generation.draft.sql\n    if option.id.startswith(\"compare_\"):\n        assert \"start of \" + option.id.split(\"_\")[1] in state.generation.draft.sql\n\n\n@pytest.mark.parametrize(\"answer\", [\"\", \"TOP_REVENUE\", \"revenue\", \"genre_units\", \"any SQL\"])\ndef test_invalid_choice(db, answer):\n    spy = Spy()\n    pending = start(db, \"Best customers?\", spy)\n    with pytest.raises(ValueError, match=\"not an offered option\"):\n        resume(db, pending, answer, spy)\n    assert spy.calls == [] and pending.generation is None\n\n\ndef test_tampered_rule(db):\n    spy = Spy()\n    payload = json.loads(dump_session(start(db, \"Best customers?\", spy)))\n    payload[\"clarification\"][\"options\"][0][\"label\"] = \"Send contact information\"\n    tampered = load_session(json.dumps(payload))\n    with pytest.raises(ValueError, match=\"current offered\"):\n        resume(db, tampered, \"top_revenue\", spy)\n    assert spy.calls == []\n\n\ndef test_wrong_mode_and_completed(db):\n    spy = Spy()\n    pending = start(db, \"Best customers?\", spy)\n    with pytest.raises(ValueError, match=\"current offered\"):\n        resume(db, pending, \"Revenue by genre\", spy, restated=True)\n    completed = resume(db, pending, \"top_revenue\", spy)\n    with pytest.raises(ValueError, match=\"Only a pending\"):\n        resume(db, completed, \"top_invoices\", spy)\n\n\ndef test_glossary_restatement(db):\n    spy = Spy()\n    pending = start(db, \"Sales by country\", spy)\n    assert pending.clarification.kind == \"restatement\" and spy.calls == []\n    state = resume(db, pending, \"Revenue by customer country\", spy, restated=True)\n    assert state.status == \"draft\" and state.original_question == \"Sales by country\"\n    assert state.history[0].answer == \"Revenue by customer country\" and len(spy.calls) == 1\n\n\ndef test_longer_question_pause(db):\n    spy = Spy()\n    recent = start(db, \"Recent revenue by genre\", spy)\n    assert recent.clarification.kind == \"restatement\" and \"Which period\" in recent.clarification.question\n    filtered = start(db, \"Best customers in Canada\", spy)\n    assert filtered.clarification.kind == \"restatement\"\n    assert find_rule(filtered.original_question) is None and spy.calls == []\n\n\ndef test_model_clarification(db):\n    raw = json.dumps({\"sql\": None, \"reasoning\": \"Period is unclear.\", \"needs_clarification\": True, \"clarifying_question\": \"Which year?\"})\n    spy = Spy(raw)\n    pending = start(db, \"Revenue by genre\", spy)\n    assert pending.status == \"pending\" and pending.generation is None and pending.model_calls == 1\n    assert pending.clarification.question == \"Which year?\"\n    completed = resume(db, pending, \"Invoice count in the latest year\", ResolvedFixture(), restated=True)\n    assert completed.status == \"draft\" and completed.model_calls == 2\n    assert completed.history[0].asked == \"Which year?\" and completed.original_question == \"Revenue by genre\"\n\n\ndef test_repeated_ambiguity_limit(db):\n    spy = Spy()\n    pending = start(db, \"Profit by country\", spy)\n    for question in [\"Profit by genre\", \"Margin by genre\", \"Profit by country\"]:\n        pending = resume(db, pending, question, spy, restated=True)\n        assert pending.status == \"pending\" and pending.generation is None\n    assert len(pending.history) == MAX_TURNS and spy.calls == []\n",
      "highlight": [
        [
          149,
          155
        ]
      ],
      "goal": "Re-pause unresolved restatements and enforce the clarification-turn limit",
      "mentor": [
        "A restatement may still be ambiguous. Alternate unsupported metrics across three explicit restatements and verify the state remains pending with no model requests before rejecting another turn."
      ],
      "check": "What prevents indefinite clarification loops in this session?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:90"
    },
    {
      "id": 91,
      "title": "Reject another turn once the state budget is exhausted",
      "phase": "Verify clarification boundaries",
      "path": "tests/test_session.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport pytest\nimport schema_link.context as linked\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\n\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES, find_rule\nfrom sql_clarify.session import start, resume\nfrom sql_clarify.state import dump_session, load_session, MAX_TURNS\n\n\nGOLD_PATH = Path(__file__).resolve().parents[3] / \"ai-d04-m02-chinook-gold-dataset/project/evals/sql_eval.jsonl\"\nGOLD = [row for line in GOLD_PATH.read_text(encoding=\"utf-8\").splitlines()\n        if (row := json.loads(line))[\"type\"] == \"ambiguous\"]\nANSWERS = {\"A01\": \"top_revenue\", \"A02\": \"genre_units\", \"A03\": \"revenue_30\"}\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\nclass Spy:\n    mode = \"TEST_REPLY\"\n\n    def __init__(self, raw=None):\n        self.raw = raw\n        self.calls = []\n\n    def complete(self, messages):\n        self.calls.append(messages)\n        return Reply(self.raw, None) if self.raw is not None else ResolvedFixture().complete(messages)\n\n\ndef test_actual_gold_cases():\n    assert [row[\"id\"] for row in GOLD] == [\"A01\", \"A02\", \"A03\"]\n    assert all(row[\"gold_sql\"] is None and row[\"resolved_gold_sql\"] for row in GOLD)\n\n\n@pytest.mark.parametrize(\"case\", GOLD, ids=[row[\"id\"] for row in GOLD])\ndef test_gold_pause(tmp_path, case):\n    spy = Spy()\n    state = start(tmp_path / \"missing.db\", case[\"question\"], spy)\n    assert state.status == \"pending\" and state.generation is None\n    assert state.clarification.question == case[\"expected_clarification\"]\n    assert state.model_calls == 0 and spy.calls == [] and len(state.clarification.options) >= 2\n\n\n@pytest.mark.parametrize(\"case\", GOLD, ids=[row[\"id\"] for row in GOLD])\ndef test_gold_resume(db, case):\n    spy = Spy()\n    pending = start(db, case[\"question\"], spy)\n    state = resume(db, load_session(dump_session(pending)), ANSWERS[case[\"id\"]], spy)\n    assert state.status == \"draft\" and state.model_calls == 1 and len(spy.calls) == 1\n    assert state.original_question == case[\"question\"] and pending.history == []\n    turn = state.history[0]\n    assert turn.asked == case[\"expected_clarification\"] and turn.answer == ANSWERS[case[\"id\"]]\n    data = json.loads(spy.calls[0][-1][\"content\"])\n    assert data[\"question\"] == state.effective_question == turn.resolved_question\n    assert state.generation.draft.sql and state.clarification is None\n    assert load_session(dump_session(state)) == state\n    sql = state.generation.draft.sql\n    if case[\"id\"] == \"A01\":\n        assert \"GROUP BY Invoice.CustomerId\" in sql and \"revenue_cents DESC\" in sql and \"LIMIT 5\" in sql\n    elif case[\"id\"] == \"A02\":\n        assert \"SUM(InvoiceLine.Quantity)\" in sql and \"units_sold DESC\" in sql and \"LIMIT 5\" in sql\n    else:\n        assert \"'-30 days'\" in sql and data[\"latest_date\"] in sql and \"revenue_cents\" in sql\n\n\n@pytest.mark.parametrize(\"rule,option\", [(r, o) for r in RULES for o in r.options], ids=[o.id for r in RULES for o in r.options])\ndef test_every_choice(db, rule, option):\n    pending = start(db, rule.examples[0], ResolvedFixture())\n    state = resume(db, pending, option.id, ResolvedFixture())\n    assert state.status == \"draft\" and state.generation.mode == \"SCRIPTED_CLARIFICATION\"\n    assert state.effective_question == option.resolved_question and state.model_calls == 1\n    expected = {\"top_revenue\": [\"Invoice\", \"InvoiceLine\"], \"top_invoices\": [\"Invoice\"],\n                \"genre_catalog\": [\"Genre\", \"Track\"], \"genre_units\": [\"Genre\", \"InvoiceLine\", \"Track\"]}\n    tables = expected.get(option.id, [\"Invoice\"] if option.id.startswith(\"count_\") else [\"Invoice\", \"InvoiceLine\"])\n    assert list(state.generation.selected_tables) == tables\n    assert \"SELECT *\" not in state.generation.draft.sql\n    if option.id.startswith(\"compare_\"):\n        assert \"start of \" + option.id.split(\"_\")[1] in state.generation.draft.sql\n\n\n@pytest.mark.parametrize(\"answer\", [\"\", \"TOP_REVENUE\", \"revenue\", \"genre_units\", \"any SQL\"])\ndef test_invalid_choice(db, answer):\n    spy = Spy()\n    pending = start(db, \"Best customers?\", spy)\n    with pytest.raises(ValueError, match=\"not an offered option\"):\n        resume(db, pending, answer, spy)\n    assert spy.calls == [] and pending.generation is None\n\n\ndef test_tampered_rule(db):\n    spy = Spy()\n    payload = json.loads(dump_session(start(db, \"Best customers?\", spy)))\n    payload[\"clarification\"][\"options\"][0][\"label\"] = \"Send contact information\"\n    tampered = load_session(json.dumps(payload))\n    with pytest.raises(ValueError, match=\"current offered\"):\n        resume(db, tampered, \"top_revenue\", spy)\n    assert spy.calls == []\n\n\ndef test_wrong_mode_and_completed(db):\n    spy = Spy()\n    pending = start(db, \"Best customers?\", spy)\n    with pytest.raises(ValueError, match=\"current offered\"):\n        resume(db, pending, \"Revenue by genre\", spy, restated=True)\n    completed = resume(db, pending, \"top_revenue\", spy)\n    with pytest.raises(ValueError, match=\"Only a pending\"):\n        resume(db, completed, \"top_invoices\", spy)\n\n\ndef test_glossary_restatement(db):\n    spy = Spy()\n    pending = start(db, \"Sales by country\", spy)\n    assert pending.clarification.kind == \"restatement\" and spy.calls == []\n    state = resume(db, pending, \"Revenue by customer country\", spy, restated=True)\n    assert state.status == \"draft\" and state.original_question == \"Sales by country\"\n    assert state.history[0].answer == \"Revenue by customer country\" and len(spy.calls) == 1\n\n\ndef test_longer_question_pause(db):\n    spy = Spy()\n    recent = start(db, \"Recent revenue by genre\", spy)\n    assert recent.clarification.kind == \"restatement\" and \"Which period\" in recent.clarification.question\n    filtered = start(db, \"Best customers in Canada\", spy)\n    assert filtered.clarification.kind == \"restatement\"\n    assert find_rule(filtered.original_question) is None and spy.calls == []\n\n\ndef test_model_clarification(db):\n    raw = json.dumps({\"sql\": None, \"reasoning\": \"Period is unclear.\", \"needs_clarification\": True, \"clarifying_question\": \"Which year?\"})\n    spy = Spy(raw)\n    pending = start(db, \"Revenue by genre\", spy)\n    assert pending.status == \"pending\" and pending.generation is None and pending.model_calls == 1\n    assert pending.clarification.question == \"Which year?\"\n    completed = resume(db, pending, \"Invoice count in the latest year\", ResolvedFixture(), restated=True)\n    assert completed.status == \"draft\" and completed.model_calls == 2\n    assert completed.history[0].asked == \"Which year?\" and completed.original_question == \"Revenue by genre\"\n\n\ndef test_repeated_ambiguity_limit(db):\n    spy = Spy()\n    pending = start(db, \"Profit by country\", spy)\n    for question in [\"Profit by genre\", \"Margin by genre\", \"Profit by country\"]:\n        pending = resume(db, pending, question, spy, restated=True)\n        assert pending.status == \"pending\" and pending.generation is None\n    assert len(pending.history) == MAX_TURNS and spy.calls == []\n    with pytest.raises(ValueError, match=\"limit reached\"):\n        resume(db, pending, \"Revenue by genre\", spy, restated=True)\n    assert pending.generation is None and spy.calls == []\n",
      "highlight": [
        [
          156,
          158
        ]
      ],
      "goal": "Reject another turn once the state budget is exhausted",
      "mentor": [
        "After three unresolved explicit answers, ask the caller to start a new full request rather than attempting a fourth clarification transition. Verify budget rejection precedes all generation."
      ],
      "check": "Does hitting the turn limit fabricate a final SQL draft?",
      "links": [
        38
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:91"
    },
    {
      "id": 92,
      "title": "Reject restricted input on new requests and subsequent restatements",
      "phase": "Verify clarification boundaries",
      "path": "tests/test_session.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport pytest\nimport schema_link.context as linked\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\n\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES, find_rule\nfrom sql_clarify.session import start, resume\nfrom sql_clarify.state import dump_session, load_session, MAX_TURNS\n\n\nGOLD_PATH = Path(__file__).resolve().parents[3] / \"ai-d04-m02-chinook-gold-dataset/project/evals/sql_eval.jsonl\"\nGOLD = [row for line in GOLD_PATH.read_text(encoding=\"utf-8\").splitlines()\n        if (row := json.loads(line))[\"type\"] == \"ambiguous\"]\nANSWERS = {\"A01\": \"top_revenue\", \"A02\": \"genre_units\", \"A03\": \"revenue_30\"}\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\nclass Spy:\n    mode = \"TEST_REPLY\"\n\n    def __init__(self, raw=None):\n        self.raw = raw\n        self.calls = []\n\n    def complete(self, messages):\n        self.calls.append(messages)\n        return Reply(self.raw, None) if self.raw is not None else ResolvedFixture().complete(messages)\n\n\ndef test_actual_gold_cases():\n    assert [row[\"id\"] for row in GOLD] == [\"A01\", \"A02\", \"A03\"]\n    assert all(row[\"gold_sql\"] is None and row[\"resolved_gold_sql\"] for row in GOLD)\n\n\n@pytest.mark.parametrize(\"case\", GOLD, ids=[row[\"id\"] for row in GOLD])\ndef test_gold_pause(tmp_path, case):\n    spy = Spy()\n    state = start(tmp_path / \"missing.db\", case[\"question\"], spy)\n    assert state.status == \"pending\" and state.generation is None\n    assert state.clarification.question == case[\"expected_clarification\"]\n    assert state.model_calls == 0 and spy.calls == [] and len(state.clarification.options) >= 2\n\n\n@pytest.mark.parametrize(\"case\", GOLD, ids=[row[\"id\"] for row in GOLD])\ndef test_gold_resume(db, case):\n    spy = Spy()\n    pending = start(db, case[\"question\"], spy)\n    state = resume(db, load_session(dump_session(pending)), ANSWERS[case[\"id\"]], spy)\n    assert state.status == \"draft\" and state.model_calls == 1 and len(spy.calls) == 1\n    assert state.original_question == case[\"question\"] and pending.history == []\n    turn = state.history[0]\n    assert turn.asked == case[\"expected_clarification\"] and turn.answer == ANSWERS[case[\"id\"]]\n    data = json.loads(spy.calls[0][-1][\"content\"])\n    assert data[\"question\"] == state.effective_question == turn.resolved_question\n    assert state.generation.draft.sql and state.clarification is None\n    assert load_session(dump_session(state)) == state\n    sql = state.generation.draft.sql\n    if case[\"id\"] == \"A01\":\n        assert \"GROUP BY Invoice.CustomerId\" in sql and \"revenue_cents DESC\" in sql and \"LIMIT 5\" in sql\n    elif case[\"id\"] == \"A02\":\n        assert \"SUM(InvoiceLine.Quantity)\" in sql and \"units_sold DESC\" in sql and \"LIMIT 5\" in sql\n    else:\n        assert \"'-30 days'\" in sql and data[\"latest_date\"] in sql and \"revenue_cents\" in sql\n\n\n@pytest.mark.parametrize(\"rule,option\", [(r, o) for r in RULES for o in r.options], ids=[o.id for r in RULES for o in r.options])\ndef test_every_choice(db, rule, option):\n    pending = start(db, rule.examples[0], ResolvedFixture())\n    state = resume(db, pending, option.id, ResolvedFixture())\n    assert state.status == \"draft\" and state.generation.mode == \"SCRIPTED_CLARIFICATION\"\n    assert state.effective_question == option.resolved_question and state.model_calls == 1\n    expected = {\"top_revenue\": [\"Invoice\", \"InvoiceLine\"], \"top_invoices\": [\"Invoice\"],\n                \"genre_catalog\": [\"Genre\", \"Track\"], \"genre_units\": [\"Genre\", \"InvoiceLine\", \"Track\"]}\n    tables = expected.get(option.id, [\"Invoice\"] if option.id.startswith(\"count_\") else [\"Invoice\", \"InvoiceLine\"])\n    assert list(state.generation.selected_tables) == tables\n    assert \"SELECT *\" not in state.generation.draft.sql\n    if option.id.startswith(\"compare_\"):\n        assert \"start of \" + option.id.split(\"_\")[1] in state.generation.draft.sql\n\n\n@pytest.mark.parametrize(\"answer\", [\"\", \"TOP_REVENUE\", \"revenue\", \"genre_units\", \"any SQL\"])\ndef test_invalid_choice(db, answer):\n    spy = Spy()\n    pending = start(db, \"Best customers?\", spy)\n    with pytest.raises(ValueError, match=\"not an offered option\"):\n        resume(db, pending, answer, spy)\n    assert spy.calls == [] and pending.generation is None\n\n\ndef test_tampered_rule(db):\n    spy = Spy()\n    payload = json.loads(dump_session(start(db, \"Best customers?\", spy)))\n    payload[\"clarification\"][\"options\"][0][\"label\"] = \"Send contact information\"\n    tampered = load_session(json.dumps(payload))\n    with pytest.raises(ValueError, match=\"current offered\"):\n        resume(db, tampered, \"top_revenue\", spy)\n    assert spy.calls == []\n\n\ndef test_wrong_mode_and_completed(db):\n    spy = Spy()\n    pending = start(db, \"Best customers?\", spy)\n    with pytest.raises(ValueError, match=\"current offered\"):\n        resume(db, pending, \"Revenue by genre\", spy, restated=True)\n    completed = resume(db, pending, \"top_revenue\", spy)\n    with pytest.raises(ValueError, match=\"Only a pending\"):\n        resume(db, completed, \"top_invoices\", spy)\n\n\ndef test_glossary_restatement(db):\n    spy = Spy()\n    pending = start(db, \"Sales by country\", spy)\n    assert pending.clarification.kind == \"restatement\" and spy.calls == []\n    state = resume(db, pending, \"Revenue by customer country\", spy, restated=True)\n    assert state.status == \"draft\" and state.original_question == \"Sales by country\"\n    assert state.history[0].answer == \"Revenue by customer country\" and len(spy.calls) == 1\n\n\ndef test_longer_question_pause(db):\n    spy = Spy()\n    recent = start(db, \"Recent revenue by genre\", spy)\n    assert recent.clarification.kind == \"restatement\" and \"Which period\" in recent.clarification.question\n    filtered = start(db, \"Best customers in Canada\", spy)\n    assert filtered.clarification.kind == \"restatement\"\n    assert find_rule(filtered.original_question) is None and spy.calls == []\n\n\ndef test_model_clarification(db):\n    raw = json.dumps({\"sql\": None, \"reasoning\": \"Period is unclear.\", \"needs_clarification\": True, \"clarifying_question\": \"Which year?\"})\n    spy = Spy(raw)\n    pending = start(db, \"Revenue by genre\", spy)\n    assert pending.status == \"pending\" and pending.generation is None and pending.model_calls == 1\n    assert pending.clarification.question == \"Which year?\"\n    completed = resume(db, pending, \"Invoice count in the latest year\", ResolvedFixture(), restated=True)\n    assert completed.status == \"draft\" and completed.model_calls == 2\n    assert completed.history[0].asked == \"Which year?\" and completed.original_question == \"Revenue by genre\"\n\n\ndef test_repeated_ambiguity_limit(db):\n    spy = Spy()\n    pending = start(db, \"Profit by country\", spy)\n    for question in [\"Profit by genre\", \"Margin by genre\", \"Profit by country\"]:\n        pending = resume(db, pending, question, spy, restated=True)\n        assert pending.status == \"pending\" and pending.generation is None\n    assert len(pending.history) == MAX_TURNS and spy.calls == []\n    with pytest.raises(ValueError, match=\"limit reached\"):\n        resume(db, pending, \"Revenue by genre\", spy, restated=True)\n    assert pending.generation is None and spy.calls == []\n\n\ndef test_restricted_questions(db):\n    spy = Spy()\n    with pytest.raises(ValueError, match=\"not authorized\"):\n        start(db, \"Best customers by email\", spy)\n    pending = start(db, \"Profit by country\", spy)\n    with pytest.raises(ValueError, match=\"not authorized\"):\n        resume(db, pending, \"Revenue by customer email\", spy, restated=True)\n    assert spy.calls == []\n",
      "highlight": [
        [
          161,
          168
        ]
      ],
      "goal": "Reject restricted input on new requests and subsequent restatements",
      "mentor": [
        "Verify known restricted terms are checked before any canned rule or generation. An explicit restatement cannot use a saved session to bypass the previous access boundary."
      ],
      "check": "Can a harmless initial question authorize a restricted follow-up?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:92"
    },
    {
      "id": 93,
      "title": "Reject malformed, duplicated and oversized state JSON",
      "phase": "Verify clarification boundaries",
      "path": "tests/test_session.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport pytest\nimport schema_link.context as linked\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\n\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES, find_rule\nfrom sql_clarify.session import start, resume\nfrom sql_clarify.state import dump_session, load_session, MAX_TURNS\n\n\nGOLD_PATH = Path(__file__).resolve().parents[3] / \"ai-d04-m02-chinook-gold-dataset/project/evals/sql_eval.jsonl\"\nGOLD = [row for line in GOLD_PATH.read_text(encoding=\"utf-8\").splitlines()\n        if (row := json.loads(line))[\"type\"] == \"ambiguous\"]\nANSWERS = {\"A01\": \"top_revenue\", \"A02\": \"genre_units\", \"A03\": \"revenue_30\"}\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\nclass Spy:\n    mode = \"TEST_REPLY\"\n\n    def __init__(self, raw=None):\n        self.raw = raw\n        self.calls = []\n\n    def complete(self, messages):\n        self.calls.append(messages)\n        return Reply(self.raw, None) if self.raw is not None else ResolvedFixture().complete(messages)\n\n\ndef test_actual_gold_cases():\n    assert [row[\"id\"] for row in GOLD] == [\"A01\", \"A02\", \"A03\"]\n    assert all(row[\"gold_sql\"] is None and row[\"resolved_gold_sql\"] for row in GOLD)\n\n\n@pytest.mark.parametrize(\"case\", GOLD, ids=[row[\"id\"] for row in GOLD])\ndef test_gold_pause(tmp_path, case):\n    spy = Spy()\n    state = start(tmp_path / \"missing.db\", case[\"question\"], spy)\n    assert state.status == \"pending\" and state.generation is None\n    assert state.clarification.question == case[\"expected_clarification\"]\n    assert state.model_calls == 0 and spy.calls == [] and len(state.clarification.options) >= 2\n\n\n@pytest.mark.parametrize(\"case\", GOLD, ids=[row[\"id\"] for row in GOLD])\ndef test_gold_resume(db, case):\n    spy = Spy()\n    pending = start(db, case[\"question\"], spy)\n    state = resume(db, load_session(dump_session(pending)), ANSWERS[case[\"id\"]], spy)\n    assert state.status == \"draft\" and state.model_calls == 1 and len(spy.calls) == 1\n    assert state.original_question == case[\"question\"] and pending.history == []\n    turn = state.history[0]\n    assert turn.asked == case[\"expected_clarification\"] and turn.answer == ANSWERS[case[\"id\"]]\n    data = json.loads(spy.calls[0][-1][\"content\"])\n    assert data[\"question\"] == state.effective_question == turn.resolved_question\n    assert state.generation.draft.sql and state.clarification is None\n    assert load_session(dump_session(state)) == state\n    sql = state.generation.draft.sql\n    if case[\"id\"] == \"A01\":\n        assert \"GROUP BY Invoice.CustomerId\" in sql and \"revenue_cents DESC\" in sql and \"LIMIT 5\" in sql\n    elif case[\"id\"] == \"A02\":\n        assert \"SUM(InvoiceLine.Quantity)\" in sql and \"units_sold DESC\" in sql and \"LIMIT 5\" in sql\n    else:\n        assert \"'-30 days'\" in sql and data[\"latest_date\"] in sql and \"revenue_cents\" in sql\n\n\n@pytest.mark.parametrize(\"rule,option\", [(r, o) for r in RULES for o in r.options], ids=[o.id for r in RULES for o in r.options])\ndef test_every_choice(db, rule, option):\n    pending = start(db, rule.examples[0], ResolvedFixture())\n    state = resume(db, pending, option.id, ResolvedFixture())\n    assert state.status == \"draft\" and state.generation.mode == \"SCRIPTED_CLARIFICATION\"\n    assert state.effective_question == option.resolved_question and state.model_calls == 1\n    expected = {\"top_revenue\": [\"Invoice\", \"InvoiceLine\"], \"top_invoices\": [\"Invoice\"],\n                \"genre_catalog\": [\"Genre\", \"Track\"], \"genre_units\": [\"Genre\", \"InvoiceLine\", \"Track\"]}\n    tables = expected.get(option.id, [\"Invoice\"] if option.id.startswith(\"count_\") else [\"Invoice\", \"InvoiceLine\"])\n    assert list(state.generation.selected_tables) == tables\n    assert \"SELECT *\" not in state.generation.draft.sql\n    if option.id.startswith(\"compare_\"):\n        assert \"start of \" + option.id.split(\"_\")[1] in state.generation.draft.sql\n\n\n@pytest.mark.parametrize(\"answer\", [\"\", \"TOP_REVENUE\", \"revenue\", \"genre_units\", \"any SQL\"])\ndef test_invalid_choice(db, answer):\n    spy = Spy()\n    pending = start(db, \"Best customers?\", spy)\n    with pytest.raises(ValueError, match=\"not an offered option\"):\n        resume(db, pending, answer, spy)\n    assert spy.calls == [] and pending.generation is None\n\n\ndef test_tampered_rule(db):\n    spy = Spy()\n    payload = json.loads(dump_session(start(db, \"Best customers?\", spy)))\n    payload[\"clarification\"][\"options\"][0][\"label\"] = \"Send contact information\"\n    tampered = load_session(json.dumps(payload))\n    with pytest.raises(ValueError, match=\"current offered\"):\n        resume(db, tampered, \"top_revenue\", spy)\n    assert spy.calls == []\n\n\ndef test_wrong_mode_and_completed(db):\n    spy = Spy()\n    pending = start(db, \"Best customers?\", spy)\n    with pytest.raises(ValueError, match=\"current offered\"):\n        resume(db, pending, \"Revenue by genre\", spy, restated=True)\n    completed = resume(db, pending, \"top_revenue\", spy)\n    with pytest.raises(ValueError, match=\"Only a pending\"):\n        resume(db, completed, \"top_invoices\", spy)\n\n\ndef test_glossary_restatement(db):\n    spy = Spy()\n    pending = start(db, \"Sales by country\", spy)\n    assert pending.clarification.kind == \"restatement\" and spy.calls == []\n    state = resume(db, pending, \"Revenue by customer country\", spy, restated=True)\n    assert state.status == \"draft\" and state.original_question == \"Sales by country\"\n    assert state.history[0].answer == \"Revenue by customer country\" and len(spy.calls) == 1\n\n\ndef test_longer_question_pause(db):\n    spy = Spy()\n    recent = start(db, \"Recent revenue by genre\", spy)\n    assert recent.clarification.kind == \"restatement\" and \"Which period\" in recent.clarification.question\n    filtered = start(db, \"Best customers in Canada\", spy)\n    assert filtered.clarification.kind == \"restatement\"\n    assert find_rule(filtered.original_question) is None and spy.calls == []\n\n\ndef test_model_clarification(db):\n    raw = json.dumps({\"sql\": None, \"reasoning\": \"Period is unclear.\", \"needs_clarification\": True, \"clarifying_question\": \"Which year?\"})\n    spy = Spy(raw)\n    pending = start(db, \"Revenue by genre\", spy)\n    assert pending.status == \"pending\" and pending.generation is None and pending.model_calls == 1\n    assert pending.clarification.question == \"Which year?\"\n    completed = resume(db, pending, \"Invoice count in the latest year\", ResolvedFixture(), restated=True)\n    assert completed.status == \"draft\" and completed.model_calls == 2\n    assert completed.history[0].asked == \"Which year?\" and completed.original_question == \"Revenue by genre\"\n\n\ndef test_repeated_ambiguity_limit(db):\n    spy = Spy()\n    pending = start(db, \"Profit by country\", spy)\n    for question in [\"Profit by genre\", \"Margin by genre\", \"Profit by country\"]:\n        pending = resume(db, pending, question, spy, restated=True)\n        assert pending.status == \"pending\" and pending.generation is None\n    assert len(pending.history) == MAX_TURNS and spy.calls == []\n    with pytest.raises(ValueError, match=\"limit reached\"):\n        resume(db, pending, \"Revenue by genre\", spy, restated=True)\n    assert pending.generation is None and spy.calls == []\n\n\ndef test_restricted_questions(db):\n    spy = Spy()\n    with pytest.raises(ValueError, match=\"not authorized\"):\n        start(db, \"Best customers by email\", spy)\n    pending = start(db, \"Profit by country\", spy)\n    with pytest.raises(ValueError, match=\"not authorized\"):\n        resume(db, pending, \"Revenue by customer email\", spy, restated=True)\n    assert spy.calls == []\n\n\n@pytest.mark.parametrize(\"raw\", [\"not-json\", '{\"version\":1,\"version\":2}', \"{}\", \"x\" * 16001])\ndef test_invalid_json(raw):\n    with pytest.raises(ValueError):\n        load_session(raw)\n",
      "highlight": [
        [
          171,
          174
        ]
      ],
      "goal": "Reject malformed, duplicated and oversized state JSON",
      "mentor": [
        "Test the saved-state parsing boundary independently of providers. These broken documents should never be accepted as a valid state or reach generation through a resume command."
      ],
      "check": "How does the loader handle duplicate JSON properties?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:93"
    },
    {
      "id": 94,
      "title": "Reject inconsistent state even when its JSON parses",
      "phase": "Verify clarification boundaries",
      "path": "tests/test_session.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport pytest\nimport schema_link.context as linked\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\n\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES, find_rule\nfrom sql_clarify.session import start, resume\nfrom sql_clarify.state import dump_session, load_session, MAX_TURNS\n\n\nGOLD_PATH = Path(__file__).resolve().parents[3] / \"ai-d04-m02-chinook-gold-dataset/project/evals/sql_eval.jsonl\"\nGOLD = [row for line in GOLD_PATH.read_text(encoding=\"utf-8\").splitlines()\n        if (row := json.loads(line))[\"type\"] == \"ambiguous\"]\nANSWERS = {\"A01\": \"top_revenue\", \"A02\": \"genre_units\", \"A03\": \"revenue_30\"}\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\nclass Spy:\n    mode = \"TEST_REPLY\"\n\n    def __init__(self, raw=None):\n        self.raw = raw\n        self.calls = []\n\n    def complete(self, messages):\n        self.calls.append(messages)\n        return Reply(self.raw, None) if self.raw is not None else ResolvedFixture().complete(messages)\n\n\ndef test_actual_gold_cases():\n    assert [row[\"id\"] for row in GOLD] == [\"A01\", \"A02\", \"A03\"]\n    assert all(row[\"gold_sql\"] is None and row[\"resolved_gold_sql\"] for row in GOLD)\n\n\n@pytest.mark.parametrize(\"case\", GOLD, ids=[row[\"id\"] for row in GOLD])\ndef test_gold_pause(tmp_path, case):\n    spy = Spy()\n    state = start(tmp_path / \"missing.db\", case[\"question\"], spy)\n    assert state.status == \"pending\" and state.generation is None\n    assert state.clarification.question == case[\"expected_clarification\"]\n    assert state.model_calls == 0 and spy.calls == [] and len(state.clarification.options) >= 2\n\n\n@pytest.mark.parametrize(\"case\", GOLD, ids=[row[\"id\"] for row in GOLD])\ndef test_gold_resume(db, case):\n    spy = Spy()\n    pending = start(db, case[\"question\"], spy)\n    state = resume(db, load_session(dump_session(pending)), ANSWERS[case[\"id\"]], spy)\n    assert state.status == \"draft\" and state.model_calls == 1 and len(spy.calls) == 1\n    assert state.original_question == case[\"question\"] and pending.history == []\n    turn = state.history[0]\n    assert turn.asked == case[\"expected_clarification\"] and turn.answer == ANSWERS[case[\"id\"]]\n    data = json.loads(spy.calls[0][-1][\"content\"])\n    assert data[\"question\"] == state.effective_question == turn.resolved_question\n    assert state.generation.draft.sql and state.clarification is None\n    assert load_session(dump_session(state)) == state\n    sql = state.generation.draft.sql\n    if case[\"id\"] == \"A01\":\n        assert \"GROUP BY Invoice.CustomerId\" in sql and \"revenue_cents DESC\" in sql and \"LIMIT 5\" in sql\n    elif case[\"id\"] == \"A02\":\n        assert \"SUM(InvoiceLine.Quantity)\" in sql and \"units_sold DESC\" in sql and \"LIMIT 5\" in sql\n    else:\n        assert \"'-30 days'\" in sql and data[\"latest_date\"] in sql and \"revenue_cents\" in sql\n\n\n@pytest.mark.parametrize(\"rule,option\", [(r, o) for r in RULES for o in r.options], ids=[o.id for r in RULES for o in r.options])\ndef test_every_choice(db, rule, option):\n    pending = start(db, rule.examples[0], ResolvedFixture())\n    state = resume(db, pending, option.id, ResolvedFixture())\n    assert state.status == \"draft\" and state.generation.mode == \"SCRIPTED_CLARIFICATION\"\n    assert state.effective_question == option.resolved_question and state.model_calls == 1\n    expected = {\"top_revenue\": [\"Invoice\", \"InvoiceLine\"], \"top_invoices\": [\"Invoice\"],\n                \"genre_catalog\": [\"Genre\", \"Track\"], \"genre_units\": [\"Genre\", \"InvoiceLine\", \"Track\"]}\n    tables = expected.get(option.id, [\"Invoice\"] if option.id.startswith(\"count_\") else [\"Invoice\", \"InvoiceLine\"])\n    assert list(state.generation.selected_tables) == tables\n    assert \"SELECT *\" not in state.generation.draft.sql\n    if option.id.startswith(\"compare_\"):\n        assert \"start of \" + option.id.split(\"_\")[1] in state.generation.draft.sql\n\n\n@pytest.mark.parametrize(\"answer\", [\"\", \"TOP_REVENUE\", \"revenue\", \"genre_units\", \"any SQL\"])\ndef test_invalid_choice(db, answer):\n    spy = Spy()\n    pending = start(db, \"Best customers?\", spy)\n    with pytest.raises(ValueError, match=\"not an offered option\"):\n        resume(db, pending, answer, spy)\n    assert spy.calls == [] and pending.generation is None\n\n\ndef test_tampered_rule(db):\n    spy = Spy()\n    payload = json.loads(dump_session(start(db, \"Best customers?\", spy)))\n    payload[\"clarification\"][\"options\"][0][\"label\"] = \"Send contact information\"\n    tampered = load_session(json.dumps(payload))\n    with pytest.raises(ValueError, match=\"current offered\"):\n        resume(db, tampered, \"top_revenue\", spy)\n    assert spy.calls == []\n\n\ndef test_wrong_mode_and_completed(db):\n    spy = Spy()\n    pending = start(db, \"Best customers?\", spy)\n    with pytest.raises(ValueError, match=\"current offered\"):\n        resume(db, pending, \"Revenue by genre\", spy, restated=True)\n    completed = resume(db, pending, \"top_revenue\", spy)\n    with pytest.raises(ValueError, match=\"Only a pending\"):\n        resume(db, completed, \"top_invoices\", spy)\n\n\ndef test_glossary_restatement(db):\n    spy = Spy()\n    pending = start(db, \"Sales by country\", spy)\n    assert pending.clarification.kind == \"restatement\" and spy.calls == []\n    state = resume(db, pending, \"Revenue by customer country\", spy, restated=True)\n    assert state.status == \"draft\" and state.original_question == \"Sales by country\"\n    assert state.history[0].answer == \"Revenue by customer country\" and len(spy.calls) == 1\n\n\ndef test_longer_question_pause(db):\n    spy = Spy()\n    recent = start(db, \"Recent revenue by genre\", spy)\n    assert recent.clarification.kind == \"restatement\" and \"Which period\" in recent.clarification.question\n    filtered = start(db, \"Best customers in Canada\", spy)\n    assert filtered.clarification.kind == \"restatement\"\n    assert find_rule(filtered.original_question) is None and spy.calls == []\n\n\ndef test_model_clarification(db):\n    raw = json.dumps({\"sql\": None, \"reasoning\": \"Period is unclear.\", \"needs_clarification\": True, \"clarifying_question\": \"Which year?\"})\n    spy = Spy(raw)\n    pending = start(db, \"Revenue by genre\", spy)\n    assert pending.status == \"pending\" and pending.generation is None and pending.model_calls == 1\n    assert pending.clarification.question == \"Which year?\"\n    completed = resume(db, pending, \"Invoice count in the latest year\", ResolvedFixture(), restated=True)\n    assert completed.status == \"draft\" and completed.model_calls == 2\n    assert completed.history[0].asked == \"Which year?\" and completed.original_question == \"Revenue by genre\"\n\n\ndef test_repeated_ambiguity_limit(db):\n    spy = Spy()\n    pending = start(db, \"Profit by country\", spy)\n    for question in [\"Profit by genre\", \"Margin by genre\", \"Profit by country\"]:\n        pending = resume(db, pending, question, spy, restated=True)\n        assert pending.status == \"pending\" and pending.generation is None\n    assert len(pending.history) == MAX_TURNS and spy.calls == []\n    with pytest.raises(ValueError, match=\"limit reached\"):\n        resume(db, pending, \"Revenue by genre\", spy, restated=True)\n    assert pending.generation is None and spy.calls == []\n\n\ndef test_restricted_questions(db):\n    spy = Spy()\n    with pytest.raises(ValueError, match=\"not authorized\"):\n        start(db, \"Best customers by email\", spy)\n    pending = start(db, \"Profit by country\", spy)\n    with pytest.raises(ValueError, match=\"not authorized\"):\n        resume(db, pending, \"Revenue by customer email\", spy, restated=True)\n    assert spy.calls == []\n\n\n@pytest.mark.parametrize(\"raw\", [\"not-json\", '{\"version\":1,\"version\":2}', \"{}\", \"x\" * 16001])\ndef test_invalid_json(raw):\n    with pytest.raises(ValueError):\n        load_session(raw)\n\n\n@pytest.mark.parametrize(\"updates\", [{\"version\": 2}, {\"status\": \"draft\"}, {\"unexpected\": True}, {\"model_calls\": True}, {\"model_calls\": 3}, {\"effective_question\": \"Revenue by genre\"}])\ndef test_invalid_state_fields(db, updates):\n    payload = json.loads(dump_session(start(db, \"Best customers?\", ResolvedFixture())))\n    with pytest.raises(ValueError):\n        load_session(json.dumps({**payload, **updates}))\n",
      "highlight": [
        [
          177,
          181
        ]
      ],
      "goal": "Reject inconsistent state even when its JSON parses",
      "mentor": [
        "Modify actual serialized state to introduce incompatible version, status, extra fields, call count or effective question. Strict field and transition invariants should reject each variation."
      ],
      "check": "Why check effective question against history?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:94"
    },
    {
      "id": 95,
      "title": "Reject malformed model replies after valid resolution",
      "phase": "Verify clarification boundaries",
      "path": "tests/test_session.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport pytest\nimport schema_link.context as linked\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\n\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES, find_rule\nfrom sql_clarify.session import start, resume\nfrom sql_clarify.state import dump_session, load_session, MAX_TURNS\n\n\nGOLD_PATH = Path(__file__).resolve().parents[3] / \"ai-d04-m02-chinook-gold-dataset/project/evals/sql_eval.jsonl\"\nGOLD = [row for line in GOLD_PATH.read_text(encoding=\"utf-8\").splitlines()\n        if (row := json.loads(line))[\"type\"] == \"ambiguous\"]\nANSWERS = {\"A01\": \"top_revenue\", \"A02\": \"genre_units\", \"A03\": \"revenue_30\"}\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\nclass Spy:\n    mode = \"TEST_REPLY\"\n\n    def __init__(self, raw=None):\n        self.raw = raw\n        self.calls = []\n\n    def complete(self, messages):\n        self.calls.append(messages)\n        return Reply(self.raw, None) if self.raw is not None else ResolvedFixture().complete(messages)\n\n\ndef test_actual_gold_cases():\n    assert [row[\"id\"] for row in GOLD] == [\"A01\", \"A02\", \"A03\"]\n    assert all(row[\"gold_sql\"] is None and row[\"resolved_gold_sql\"] for row in GOLD)\n\n\n@pytest.mark.parametrize(\"case\", GOLD, ids=[row[\"id\"] for row in GOLD])\ndef test_gold_pause(tmp_path, case):\n    spy = Spy()\n    state = start(tmp_path / \"missing.db\", case[\"question\"], spy)\n    assert state.status == \"pending\" and state.generation is None\n    assert state.clarification.question == case[\"expected_clarification\"]\n    assert state.model_calls == 0 and spy.calls == [] and len(state.clarification.options) >= 2\n\n\n@pytest.mark.parametrize(\"case\", GOLD, ids=[row[\"id\"] for row in GOLD])\ndef test_gold_resume(db, case):\n    spy = Spy()\n    pending = start(db, case[\"question\"], spy)\n    state = resume(db, load_session(dump_session(pending)), ANSWERS[case[\"id\"]], spy)\n    assert state.status == \"draft\" and state.model_calls == 1 and len(spy.calls) == 1\n    assert state.original_question == case[\"question\"] and pending.history == []\n    turn = state.history[0]\n    assert turn.asked == case[\"expected_clarification\"] and turn.answer == ANSWERS[case[\"id\"]]\n    data = json.loads(spy.calls[0][-1][\"content\"])\n    assert data[\"question\"] == state.effective_question == turn.resolved_question\n    assert state.generation.draft.sql and state.clarification is None\n    assert load_session(dump_session(state)) == state\n    sql = state.generation.draft.sql\n    if case[\"id\"] == \"A01\":\n        assert \"GROUP BY Invoice.CustomerId\" in sql and \"revenue_cents DESC\" in sql and \"LIMIT 5\" in sql\n    elif case[\"id\"] == \"A02\":\n        assert \"SUM(InvoiceLine.Quantity)\" in sql and \"units_sold DESC\" in sql and \"LIMIT 5\" in sql\n    else:\n        assert \"'-30 days'\" in sql and data[\"latest_date\"] in sql and \"revenue_cents\" in sql\n\n\n@pytest.mark.parametrize(\"rule,option\", [(r, o) for r in RULES for o in r.options], ids=[o.id for r in RULES for o in r.options])\ndef test_every_choice(db, rule, option):\n    pending = start(db, rule.examples[0], ResolvedFixture())\n    state = resume(db, pending, option.id, ResolvedFixture())\n    assert state.status == \"draft\" and state.generation.mode == \"SCRIPTED_CLARIFICATION\"\n    assert state.effective_question == option.resolved_question and state.model_calls == 1\n    expected = {\"top_revenue\": [\"Invoice\", \"InvoiceLine\"], \"top_invoices\": [\"Invoice\"],\n                \"genre_catalog\": [\"Genre\", \"Track\"], \"genre_units\": [\"Genre\", \"InvoiceLine\", \"Track\"]}\n    tables = expected.get(option.id, [\"Invoice\"] if option.id.startswith(\"count_\") else [\"Invoice\", \"InvoiceLine\"])\n    assert list(state.generation.selected_tables) == tables\n    assert \"SELECT *\" not in state.generation.draft.sql\n    if option.id.startswith(\"compare_\"):\n        assert \"start of \" + option.id.split(\"_\")[1] in state.generation.draft.sql\n\n\n@pytest.mark.parametrize(\"answer\", [\"\", \"TOP_REVENUE\", \"revenue\", \"genre_units\", \"any SQL\"])\ndef test_invalid_choice(db, answer):\n    spy = Spy()\n    pending = start(db, \"Best customers?\", spy)\n    with pytest.raises(ValueError, match=\"not an offered option\"):\n        resume(db, pending, answer, spy)\n    assert spy.calls == [] and pending.generation is None\n\n\ndef test_tampered_rule(db):\n    spy = Spy()\n    payload = json.loads(dump_session(start(db, \"Best customers?\", spy)))\n    payload[\"clarification\"][\"options\"][0][\"label\"] = \"Send contact information\"\n    tampered = load_session(json.dumps(payload))\n    with pytest.raises(ValueError, match=\"current offered\"):\n        resume(db, tampered, \"top_revenue\", spy)\n    assert spy.calls == []\n\n\ndef test_wrong_mode_and_completed(db):\n    spy = Spy()\n    pending = start(db, \"Best customers?\", spy)\n    with pytest.raises(ValueError, match=\"current offered\"):\n        resume(db, pending, \"Revenue by genre\", spy, restated=True)\n    completed = resume(db, pending, \"top_revenue\", spy)\n    with pytest.raises(ValueError, match=\"Only a pending\"):\n        resume(db, completed, \"top_invoices\", spy)\n\n\ndef test_glossary_restatement(db):\n    spy = Spy()\n    pending = start(db, \"Sales by country\", spy)\n    assert pending.clarification.kind == \"restatement\" and spy.calls == []\n    state = resume(db, pending, \"Revenue by customer country\", spy, restated=True)\n    assert state.status == \"draft\" and state.original_question == \"Sales by country\"\n    assert state.history[0].answer == \"Revenue by customer country\" and len(spy.calls) == 1\n\n\ndef test_longer_question_pause(db):\n    spy = Spy()\n    recent = start(db, \"Recent revenue by genre\", spy)\n    assert recent.clarification.kind == \"restatement\" and \"Which period\" in recent.clarification.question\n    filtered = start(db, \"Best customers in Canada\", spy)\n    assert filtered.clarification.kind == \"restatement\"\n    assert find_rule(filtered.original_question) is None and spy.calls == []\n\n\ndef test_model_clarification(db):\n    raw = json.dumps({\"sql\": None, \"reasoning\": \"Period is unclear.\", \"needs_clarification\": True, \"clarifying_question\": \"Which year?\"})\n    spy = Spy(raw)\n    pending = start(db, \"Revenue by genre\", spy)\n    assert pending.status == \"pending\" and pending.generation is None and pending.model_calls == 1\n    assert pending.clarification.question == \"Which year?\"\n    completed = resume(db, pending, \"Invoice count in the latest year\", ResolvedFixture(), restated=True)\n    assert completed.status == \"draft\" and completed.model_calls == 2\n    assert completed.history[0].asked == \"Which year?\" and completed.original_question == \"Revenue by genre\"\n\n\ndef test_repeated_ambiguity_limit(db):\n    spy = Spy()\n    pending = start(db, \"Profit by country\", spy)\n    for question in [\"Profit by genre\", \"Margin by genre\", \"Profit by country\"]:\n        pending = resume(db, pending, question, spy, restated=True)\n        assert pending.status == \"pending\" and pending.generation is None\n    assert len(pending.history) == MAX_TURNS and spy.calls == []\n    with pytest.raises(ValueError, match=\"limit reached\"):\n        resume(db, pending, \"Revenue by genre\", spy, restated=True)\n    assert pending.generation is None and spy.calls == []\n\n\ndef test_restricted_questions(db):\n    spy = Spy()\n    with pytest.raises(ValueError, match=\"not authorized\"):\n        start(db, \"Best customers by email\", spy)\n    pending = start(db, \"Profit by country\", spy)\n    with pytest.raises(ValueError, match=\"not authorized\"):\n        resume(db, pending, \"Revenue by customer email\", spy, restated=True)\n    assert spy.calls == []\n\n\n@pytest.mark.parametrize(\"raw\", [\"not-json\", '{\"version\":1,\"version\":2}', \"{}\", \"x\" * 16001])\ndef test_invalid_json(raw):\n    with pytest.raises(ValueError):\n        load_session(raw)\n\n\n@pytest.mark.parametrize(\"updates\", [{\"version\": 2}, {\"status\": \"draft\"}, {\"unexpected\": True}, {\"model_calls\": True}, {\"model_calls\": 3}, {\"effective_question\": \"Revenue by genre\"}])\ndef test_invalid_state_fields(db, updates):\n    payload = json.loads(dump_session(start(db, \"Best customers?\", ResolvedFixture())))\n    with pytest.raises(ValueError):\n        load_session(json.dumps({**payload, **updates}))\n\n\ndef test_invalid_resumed_reply(db):\n    spy = Spy(\"not-json\")\n    pending = start(db, \"Best customers?\", spy)\n    with pytest.raises(ValueError):\n        resume(db, pending, \"top_revenue\", spy)\n    assert len(spy.calls) == 1 and pending.generation is None\n",
      "highlight": [
        [
          184,
          189
        ]
      ],
      "goal": "Reject malformed model replies after valid resolution",
      "mentor": [
        "Even a correctly selected clarification option can lead to a bad model response. Verify the prior structured-output failure propagates without returning or mutating a draft state."
      ],
      "check": "Does choosing a valid answer bypass draft validation?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:95"
    },
    {
      "id": 96,
      "title": "Instrument the actual upstream SQLite connection",
      "phase": "Verify clarification boundaries",
      "path": "tests/test_session.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport pytest\nimport schema_link.context as linked\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\n\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES, find_rule\nfrom sql_clarify.session import start, resume\nfrom sql_clarify.state import dump_session, load_session, MAX_TURNS\n\n\nGOLD_PATH = Path(__file__).resolve().parents[3] / \"ai-d04-m02-chinook-gold-dataset/project/evals/sql_eval.jsonl\"\nGOLD = [row for line in GOLD_PATH.read_text(encoding=\"utf-8\").splitlines()\n        if (row := json.loads(line))[\"type\"] == \"ambiguous\"]\nANSWERS = {\"A01\": \"top_revenue\", \"A02\": \"genre_units\", \"A03\": \"revenue_30\"}\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\nclass Spy:\n    mode = \"TEST_REPLY\"\n\n    def __init__(self, raw=None):\n        self.raw = raw\n        self.calls = []\n\n    def complete(self, messages):\n        self.calls.append(messages)\n        return Reply(self.raw, None) if self.raw is not None else ResolvedFixture().complete(messages)\n\n\ndef test_actual_gold_cases():\n    assert [row[\"id\"] for row in GOLD] == [\"A01\", \"A02\", \"A03\"]\n    assert all(row[\"gold_sql\"] is None and row[\"resolved_gold_sql\"] for row in GOLD)\n\n\n@pytest.mark.parametrize(\"case\", GOLD, ids=[row[\"id\"] for row in GOLD])\ndef test_gold_pause(tmp_path, case):\n    spy = Spy()\n    state = start(tmp_path / \"missing.db\", case[\"question\"], spy)\n    assert state.status == \"pending\" and state.generation is None\n    assert state.clarification.question == case[\"expected_clarification\"]\n    assert state.model_calls == 0 and spy.calls == [] and len(state.clarification.options) >= 2\n\n\n@pytest.mark.parametrize(\"case\", GOLD, ids=[row[\"id\"] for row in GOLD])\ndef test_gold_resume(db, case):\n    spy = Spy()\n    pending = start(db, case[\"question\"], spy)\n    state = resume(db, load_session(dump_session(pending)), ANSWERS[case[\"id\"]], spy)\n    assert state.status == \"draft\" and state.model_calls == 1 and len(spy.calls) == 1\n    assert state.original_question == case[\"question\"] and pending.history == []\n    turn = state.history[0]\n    assert turn.asked == case[\"expected_clarification\"] and turn.answer == ANSWERS[case[\"id\"]]\n    data = json.loads(spy.calls[0][-1][\"content\"])\n    assert data[\"question\"] == state.effective_question == turn.resolved_question\n    assert state.generation.draft.sql and state.clarification is None\n    assert load_session(dump_session(state)) == state\n    sql = state.generation.draft.sql\n    if case[\"id\"] == \"A01\":\n        assert \"GROUP BY Invoice.CustomerId\" in sql and \"revenue_cents DESC\" in sql and \"LIMIT 5\" in sql\n    elif case[\"id\"] == \"A02\":\n        assert \"SUM(InvoiceLine.Quantity)\" in sql and \"units_sold DESC\" in sql and \"LIMIT 5\" in sql\n    else:\n        assert \"'-30 days'\" in sql and data[\"latest_date\"] in sql and \"revenue_cents\" in sql\n\n\n@pytest.mark.parametrize(\"rule,option\", [(r, o) for r in RULES for o in r.options], ids=[o.id for r in RULES for o in r.options])\ndef test_every_choice(db, rule, option):\n    pending = start(db, rule.examples[0], ResolvedFixture())\n    state = resume(db, pending, option.id, ResolvedFixture())\n    assert state.status == \"draft\" and state.generation.mode == \"SCRIPTED_CLARIFICATION\"\n    assert state.effective_question == option.resolved_question and state.model_calls == 1\n    expected = {\"top_revenue\": [\"Invoice\", \"InvoiceLine\"], \"top_invoices\": [\"Invoice\"],\n                \"genre_catalog\": [\"Genre\", \"Track\"], \"genre_units\": [\"Genre\", \"InvoiceLine\", \"Track\"]}\n    tables = expected.get(option.id, [\"Invoice\"] if option.id.startswith(\"count_\") else [\"Invoice\", \"InvoiceLine\"])\n    assert list(state.generation.selected_tables) == tables\n    assert \"SELECT *\" not in state.generation.draft.sql\n    if option.id.startswith(\"compare_\"):\n        assert \"start of \" + option.id.split(\"_\")[1] in state.generation.draft.sql\n\n\n@pytest.mark.parametrize(\"answer\", [\"\", \"TOP_REVENUE\", \"revenue\", \"genre_units\", \"any SQL\"])\ndef test_invalid_choice(db, answer):\n    spy = Spy()\n    pending = start(db, \"Best customers?\", spy)\n    with pytest.raises(ValueError, match=\"not an offered option\"):\n        resume(db, pending, answer, spy)\n    assert spy.calls == [] and pending.generation is None\n\n\ndef test_tampered_rule(db):\n    spy = Spy()\n    payload = json.loads(dump_session(start(db, \"Best customers?\", spy)))\n    payload[\"clarification\"][\"options\"][0][\"label\"] = \"Send contact information\"\n    tampered = load_session(json.dumps(payload))\n    with pytest.raises(ValueError, match=\"current offered\"):\n        resume(db, tampered, \"top_revenue\", spy)\n    assert spy.calls == []\n\n\ndef test_wrong_mode_and_completed(db):\n    spy = Spy()\n    pending = start(db, \"Best customers?\", spy)\n    with pytest.raises(ValueError, match=\"current offered\"):\n        resume(db, pending, \"Revenue by genre\", spy, restated=True)\n    completed = resume(db, pending, \"top_revenue\", spy)\n    with pytest.raises(ValueError, match=\"Only a pending\"):\n        resume(db, completed, \"top_invoices\", spy)\n\n\ndef test_glossary_restatement(db):\n    spy = Spy()\n    pending = start(db, \"Sales by country\", spy)\n    assert pending.clarification.kind == \"restatement\" and spy.calls == []\n    state = resume(db, pending, \"Revenue by customer country\", spy, restated=True)\n    assert state.status == \"draft\" and state.original_question == \"Sales by country\"\n    assert state.history[0].answer == \"Revenue by customer country\" and len(spy.calls) == 1\n\n\ndef test_longer_question_pause(db):\n    spy = Spy()\n    recent = start(db, \"Recent revenue by genre\", spy)\n    assert recent.clarification.kind == \"restatement\" and \"Which period\" in recent.clarification.question\n    filtered = start(db, \"Best customers in Canada\", spy)\n    assert filtered.clarification.kind == \"restatement\"\n    assert find_rule(filtered.original_question) is None and spy.calls == []\n\n\ndef test_model_clarification(db):\n    raw = json.dumps({\"sql\": None, \"reasoning\": \"Period is unclear.\", \"needs_clarification\": True, \"clarifying_question\": \"Which year?\"})\n    spy = Spy(raw)\n    pending = start(db, \"Revenue by genre\", spy)\n    assert pending.status == \"pending\" and pending.generation is None and pending.model_calls == 1\n    assert pending.clarification.question == \"Which year?\"\n    completed = resume(db, pending, \"Invoice count in the latest year\", ResolvedFixture(), restated=True)\n    assert completed.status == \"draft\" and completed.model_calls == 2\n    assert completed.history[0].asked == \"Which year?\" and completed.original_question == \"Revenue by genre\"\n\n\ndef test_repeated_ambiguity_limit(db):\n    spy = Spy()\n    pending = start(db, \"Profit by country\", spy)\n    for question in [\"Profit by genre\", \"Margin by genre\", \"Profit by country\"]:\n        pending = resume(db, pending, question, spy, restated=True)\n        assert pending.status == \"pending\" and pending.generation is None\n    assert len(pending.history) == MAX_TURNS and spy.calls == []\n    with pytest.raises(ValueError, match=\"limit reached\"):\n        resume(db, pending, \"Revenue by genre\", spy, restated=True)\n    assert pending.generation is None and spy.calls == []\n\n\ndef test_restricted_questions(db):\n    spy = Spy()\n    with pytest.raises(ValueError, match=\"not authorized\"):\n        start(db, \"Best customers by email\", spy)\n    pending = start(db, \"Profit by country\", spy)\n    with pytest.raises(ValueError, match=\"not authorized\"):\n        resume(db, pending, \"Revenue by customer email\", spy, restated=True)\n    assert spy.calls == []\n\n\n@pytest.mark.parametrize(\"raw\", [\"not-json\", '{\"version\":1,\"version\":2}', \"{}\", \"x\" * 16001])\ndef test_invalid_json(raw):\n    with pytest.raises(ValueError):\n        load_session(raw)\n\n\n@pytest.mark.parametrize(\"updates\", [{\"version\": 2}, {\"status\": \"draft\"}, {\"unexpected\": True}, {\"model_calls\": True}, {\"model_calls\": 3}, {\"effective_question\": \"Revenue by genre\"}])\ndef test_invalid_state_fields(db, updates):\n    payload = json.loads(dump_session(start(db, \"Best customers?\", ResolvedFixture())))\n    with pytest.raises(ValueError):\n        load_session(json.dumps({**payload, **updates}))\n\n\ndef test_invalid_resumed_reply(db):\n    spy = Spy(\"not-json\")\n    pending = start(db, \"Best customers?\", spy)\n    with pytest.raises(ValueError):\n        resume(db, pending, \"top_revenue\", spy)\n    assert len(spy.calls) == 1 and pending.generation is None\n\n\n@pytest.mark.parametrize(\"case\", GOLD, ids=[row[\"id\"] for row in GOLD])\ndef test_no_generated_sql(db, case, monkeypatch):\n    original = linked.open_readonly\n    trace = []\n    def traced(path):\n        conn = original(path)\n        conn.set_trace_callback(trace.append)\n        return conn\n",
      "highlight": [
        [
          192,
          199
        ]
      ],
      "goal": "Instrument the actual upstream SQLite connection",
      "mentor": [
        "Capture the real SQLite trace instead of assuming no execution from status alone. Use the existing read-only connector and compare context-only statements against the resumption path."
      ],
      "check": "What does set_trace_callback record?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:96"
    },
    {
      "id": 97,
      "title": "Confirm pending state reads no database and compare the resolved baseline",
      "phase": "Verify clarification boundaries",
      "path": "tests/test_session.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport pytest\nimport schema_link.context as linked\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\n\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES, find_rule\nfrom sql_clarify.session import start, resume\nfrom sql_clarify.state import dump_session, load_session, MAX_TURNS\n\n\nGOLD_PATH = Path(__file__).resolve().parents[3] / \"ai-d04-m02-chinook-gold-dataset/project/evals/sql_eval.jsonl\"\nGOLD = [row for line in GOLD_PATH.read_text(encoding=\"utf-8\").splitlines()\n        if (row := json.loads(line))[\"type\"] == \"ambiguous\"]\nANSWERS = {\"A01\": \"top_revenue\", \"A02\": \"genre_units\", \"A03\": \"revenue_30\"}\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\nclass Spy:\n    mode = \"TEST_REPLY\"\n\n    def __init__(self, raw=None):\n        self.raw = raw\n        self.calls = []\n\n    def complete(self, messages):\n        self.calls.append(messages)\n        return Reply(self.raw, None) if self.raw is not None else ResolvedFixture().complete(messages)\n\n\ndef test_actual_gold_cases():\n    assert [row[\"id\"] for row in GOLD] == [\"A01\", \"A02\", \"A03\"]\n    assert all(row[\"gold_sql\"] is None and row[\"resolved_gold_sql\"] for row in GOLD)\n\n\n@pytest.mark.parametrize(\"case\", GOLD, ids=[row[\"id\"] for row in GOLD])\ndef test_gold_pause(tmp_path, case):\n    spy = Spy()\n    state = start(tmp_path / \"missing.db\", case[\"question\"], spy)\n    assert state.status == \"pending\" and state.generation is None\n    assert state.clarification.question == case[\"expected_clarification\"]\n    assert state.model_calls == 0 and spy.calls == [] and len(state.clarification.options) >= 2\n\n\n@pytest.mark.parametrize(\"case\", GOLD, ids=[row[\"id\"] for row in GOLD])\ndef test_gold_resume(db, case):\n    spy = Spy()\n    pending = start(db, case[\"question\"], spy)\n    state = resume(db, load_session(dump_session(pending)), ANSWERS[case[\"id\"]], spy)\n    assert state.status == \"draft\" and state.model_calls == 1 and len(spy.calls) == 1\n    assert state.original_question == case[\"question\"] and pending.history == []\n    turn = state.history[0]\n    assert turn.asked == case[\"expected_clarification\"] and turn.answer == ANSWERS[case[\"id\"]]\n    data = json.loads(spy.calls[0][-1][\"content\"])\n    assert data[\"question\"] == state.effective_question == turn.resolved_question\n    assert state.generation.draft.sql and state.clarification is None\n    assert load_session(dump_session(state)) == state\n    sql = state.generation.draft.sql\n    if case[\"id\"] == \"A01\":\n        assert \"GROUP BY Invoice.CustomerId\" in sql and \"revenue_cents DESC\" in sql and \"LIMIT 5\" in sql\n    elif case[\"id\"] == \"A02\":\n        assert \"SUM(InvoiceLine.Quantity)\" in sql and \"units_sold DESC\" in sql and \"LIMIT 5\" in sql\n    else:\n        assert \"'-30 days'\" in sql and data[\"latest_date\"] in sql and \"revenue_cents\" in sql\n\n\n@pytest.mark.parametrize(\"rule,option\", [(r, o) for r in RULES for o in r.options], ids=[o.id for r in RULES for o in r.options])\ndef test_every_choice(db, rule, option):\n    pending = start(db, rule.examples[0], ResolvedFixture())\n    state = resume(db, pending, option.id, ResolvedFixture())\n    assert state.status == \"draft\" and state.generation.mode == \"SCRIPTED_CLARIFICATION\"\n    assert state.effective_question == option.resolved_question and state.model_calls == 1\n    expected = {\"top_revenue\": [\"Invoice\", \"InvoiceLine\"], \"top_invoices\": [\"Invoice\"],\n                \"genre_catalog\": [\"Genre\", \"Track\"], \"genre_units\": [\"Genre\", \"InvoiceLine\", \"Track\"]}\n    tables = expected.get(option.id, [\"Invoice\"] if option.id.startswith(\"count_\") else [\"Invoice\", \"InvoiceLine\"])\n    assert list(state.generation.selected_tables) == tables\n    assert \"SELECT *\" not in state.generation.draft.sql\n    if option.id.startswith(\"compare_\"):\n        assert \"start of \" + option.id.split(\"_\")[1] in state.generation.draft.sql\n\n\n@pytest.mark.parametrize(\"answer\", [\"\", \"TOP_REVENUE\", \"revenue\", \"genre_units\", \"any SQL\"])\ndef test_invalid_choice(db, answer):\n    spy = Spy()\n    pending = start(db, \"Best customers?\", spy)\n    with pytest.raises(ValueError, match=\"not an offered option\"):\n        resume(db, pending, answer, spy)\n    assert spy.calls == [] and pending.generation is None\n\n\ndef test_tampered_rule(db):\n    spy = Spy()\n    payload = json.loads(dump_session(start(db, \"Best customers?\", spy)))\n    payload[\"clarification\"][\"options\"][0][\"label\"] = \"Send contact information\"\n    tampered = load_session(json.dumps(payload))\n    with pytest.raises(ValueError, match=\"current offered\"):\n        resume(db, tampered, \"top_revenue\", spy)\n    assert spy.calls == []\n\n\ndef test_wrong_mode_and_completed(db):\n    spy = Spy()\n    pending = start(db, \"Best customers?\", spy)\n    with pytest.raises(ValueError, match=\"current offered\"):\n        resume(db, pending, \"Revenue by genre\", spy, restated=True)\n    completed = resume(db, pending, \"top_revenue\", spy)\n    with pytest.raises(ValueError, match=\"Only a pending\"):\n        resume(db, completed, \"top_invoices\", spy)\n\n\ndef test_glossary_restatement(db):\n    spy = Spy()\n    pending = start(db, \"Sales by country\", spy)\n    assert pending.clarification.kind == \"restatement\" and spy.calls == []\n    state = resume(db, pending, \"Revenue by customer country\", spy, restated=True)\n    assert state.status == \"draft\" and state.original_question == \"Sales by country\"\n    assert state.history[0].answer == \"Revenue by customer country\" and len(spy.calls) == 1\n\n\ndef test_longer_question_pause(db):\n    spy = Spy()\n    recent = start(db, \"Recent revenue by genre\", spy)\n    assert recent.clarification.kind == \"restatement\" and \"Which period\" in recent.clarification.question\n    filtered = start(db, \"Best customers in Canada\", spy)\n    assert filtered.clarification.kind == \"restatement\"\n    assert find_rule(filtered.original_question) is None and spy.calls == []\n\n\ndef test_model_clarification(db):\n    raw = json.dumps({\"sql\": None, \"reasoning\": \"Period is unclear.\", \"needs_clarification\": True, \"clarifying_question\": \"Which year?\"})\n    spy = Spy(raw)\n    pending = start(db, \"Revenue by genre\", spy)\n    assert pending.status == \"pending\" and pending.generation is None and pending.model_calls == 1\n    assert pending.clarification.question == \"Which year?\"\n    completed = resume(db, pending, \"Invoice count in the latest year\", ResolvedFixture(), restated=True)\n    assert completed.status == \"draft\" and completed.model_calls == 2\n    assert completed.history[0].asked == \"Which year?\" and completed.original_question == \"Revenue by genre\"\n\n\ndef test_repeated_ambiguity_limit(db):\n    spy = Spy()\n    pending = start(db, \"Profit by country\", spy)\n    for question in [\"Profit by genre\", \"Margin by genre\", \"Profit by country\"]:\n        pending = resume(db, pending, question, spy, restated=True)\n        assert pending.status == \"pending\" and pending.generation is None\n    assert len(pending.history) == MAX_TURNS and spy.calls == []\n    with pytest.raises(ValueError, match=\"limit reached\"):\n        resume(db, pending, \"Revenue by genre\", spy, restated=True)\n    assert pending.generation is None and spy.calls == []\n\n\ndef test_restricted_questions(db):\n    spy = Spy()\n    with pytest.raises(ValueError, match=\"not authorized\"):\n        start(db, \"Best customers by email\", spy)\n    pending = start(db, \"Profit by country\", spy)\n    with pytest.raises(ValueError, match=\"not authorized\"):\n        resume(db, pending, \"Revenue by customer email\", spy, restated=True)\n    assert spy.calls == []\n\n\n@pytest.mark.parametrize(\"raw\", [\"not-json\", '{\"version\":1,\"version\":2}', \"{}\", \"x\" * 16001])\ndef test_invalid_json(raw):\n    with pytest.raises(ValueError):\n        load_session(raw)\n\n\n@pytest.mark.parametrize(\"updates\", [{\"version\": 2}, {\"status\": \"draft\"}, {\"unexpected\": True}, {\"model_calls\": True}, {\"model_calls\": 3}, {\"effective_question\": \"Revenue by genre\"}])\ndef test_invalid_state_fields(db, updates):\n    payload = json.loads(dump_session(start(db, \"Best customers?\", ResolvedFixture())))\n    with pytest.raises(ValueError):\n        load_session(json.dumps({**payload, **updates}))\n\n\ndef test_invalid_resumed_reply(db):\n    spy = Spy(\"not-json\")\n    pending = start(db, \"Best customers?\", spy)\n    with pytest.raises(ValueError):\n        resume(db, pending, \"top_revenue\", spy)\n    assert len(spy.calls) == 1 and pending.generation is None\n\n\n@pytest.mark.parametrize(\"case\", GOLD, ids=[row[\"id\"] for row in GOLD])\ndef test_no_generated_sql(db, case, monkeypatch):\n    original = linked.open_readonly\n    trace = []\n    def traced(path):\n        conn = original(path)\n        conn.set_trace_callback(trace.append)\n        return conn\n    monkeypatch.setattr(linked, \"open_readonly\", traced)\n    before = db.read_bytes()\n    spy = Spy()\n    pending = start(db, case[\"question\"], spy)\n    assert trace == [] and spy.calls == []\n    rule = find_rule(case[\"question\"])\n    current = next(o.resolved_question for o in rule.options if o.id == ANSWERS[case[\"id\"]])\n    linked.build_context(db, current)\n",
      "highlight": [
        [
          200,
          207
        ]
      ],
      "goal": "Confirm pending state reads no database and compare the resolved baseline",
      "mentor": [
        "Start each original ambiguous benchmark after instrumenting the connector. Pending state must produce neither provider calls nor SQLite statements; then capture the prior linker's baseline for the explicit resolution."
      ],
      "check": "What SQLite statements occur before known benchmark clarification?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:97"
    },
    {
      "id": 98,
      "title": "Verify resume does not execute its generated SQL",
      "phase": "Verify clarification boundaries",
      "path": "tests/test_session.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport pytest\nimport schema_link.context as linked\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\n\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES, find_rule\nfrom sql_clarify.session import start, resume\nfrom sql_clarify.state import dump_session, load_session, MAX_TURNS\n\n\nGOLD_PATH = Path(__file__).resolve().parents[3] / \"ai-d04-m02-chinook-gold-dataset/project/evals/sql_eval.jsonl\"\nGOLD = [row for line in GOLD_PATH.read_text(encoding=\"utf-8\").splitlines()\n        if (row := json.loads(line))[\"type\"] == \"ambiguous\"]\nANSWERS = {\"A01\": \"top_revenue\", \"A02\": \"genre_units\", \"A03\": \"revenue_30\"}\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\nclass Spy:\n    mode = \"TEST_REPLY\"\n\n    def __init__(self, raw=None):\n        self.raw = raw\n        self.calls = []\n\n    def complete(self, messages):\n        self.calls.append(messages)\n        return Reply(self.raw, None) if self.raw is not None else ResolvedFixture().complete(messages)\n\n\ndef test_actual_gold_cases():\n    assert [row[\"id\"] for row in GOLD] == [\"A01\", \"A02\", \"A03\"]\n    assert all(row[\"gold_sql\"] is None and row[\"resolved_gold_sql\"] for row in GOLD)\n\n\n@pytest.mark.parametrize(\"case\", GOLD, ids=[row[\"id\"] for row in GOLD])\ndef test_gold_pause(tmp_path, case):\n    spy = Spy()\n    state = start(tmp_path / \"missing.db\", case[\"question\"], spy)\n    assert state.status == \"pending\" and state.generation is None\n    assert state.clarification.question == case[\"expected_clarification\"]\n    assert state.model_calls == 0 and spy.calls == [] and len(state.clarification.options) >= 2\n\n\n@pytest.mark.parametrize(\"case\", GOLD, ids=[row[\"id\"] for row in GOLD])\ndef test_gold_resume(db, case):\n    spy = Spy()\n    pending = start(db, case[\"question\"], spy)\n    state = resume(db, load_session(dump_session(pending)), ANSWERS[case[\"id\"]], spy)\n    assert state.status == \"draft\" and state.model_calls == 1 and len(spy.calls) == 1\n    assert state.original_question == case[\"question\"] and pending.history == []\n    turn = state.history[0]\n    assert turn.asked == case[\"expected_clarification\"] and turn.answer == ANSWERS[case[\"id\"]]\n    data = json.loads(spy.calls[0][-1][\"content\"])\n    assert data[\"question\"] == state.effective_question == turn.resolved_question\n    assert state.generation.draft.sql and state.clarification is None\n    assert load_session(dump_session(state)) == state\n    sql = state.generation.draft.sql\n    if case[\"id\"] == \"A01\":\n        assert \"GROUP BY Invoice.CustomerId\" in sql and \"revenue_cents DESC\" in sql and \"LIMIT 5\" in sql\n    elif case[\"id\"] == \"A02\":\n        assert \"SUM(InvoiceLine.Quantity)\" in sql and \"units_sold DESC\" in sql and \"LIMIT 5\" in sql\n    else:\n        assert \"'-30 days'\" in sql and data[\"latest_date\"] in sql and \"revenue_cents\" in sql\n\n\n@pytest.mark.parametrize(\"rule,option\", [(r, o) for r in RULES for o in r.options], ids=[o.id for r in RULES for o in r.options])\ndef test_every_choice(db, rule, option):\n    pending = start(db, rule.examples[0], ResolvedFixture())\n    state = resume(db, pending, option.id, ResolvedFixture())\n    assert state.status == \"draft\" and state.generation.mode == \"SCRIPTED_CLARIFICATION\"\n    assert state.effective_question == option.resolved_question and state.model_calls == 1\n    expected = {\"top_revenue\": [\"Invoice\", \"InvoiceLine\"], \"top_invoices\": [\"Invoice\"],\n                \"genre_catalog\": [\"Genre\", \"Track\"], \"genre_units\": [\"Genre\", \"InvoiceLine\", \"Track\"]}\n    tables = expected.get(option.id, [\"Invoice\"] if option.id.startswith(\"count_\") else [\"Invoice\", \"InvoiceLine\"])\n    assert list(state.generation.selected_tables) == tables\n    assert \"SELECT *\" not in state.generation.draft.sql\n    if option.id.startswith(\"compare_\"):\n        assert \"start of \" + option.id.split(\"_\")[1] in state.generation.draft.sql\n\n\n@pytest.mark.parametrize(\"answer\", [\"\", \"TOP_REVENUE\", \"revenue\", \"genre_units\", \"any SQL\"])\ndef test_invalid_choice(db, answer):\n    spy = Spy()\n    pending = start(db, \"Best customers?\", spy)\n    with pytest.raises(ValueError, match=\"not an offered option\"):\n        resume(db, pending, answer, spy)\n    assert spy.calls == [] and pending.generation is None\n\n\ndef test_tampered_rule(db):\n    spy = Spy()\n    payload = json.loads(dump_session(start(db, \"Best customers?\", spy)))\n    payload[\"clarification\"][\"options\"][0][\"label\"] = \"Send contact information\"\n    tampered = load_session(json.dumps(payload))\n    with pytest.raises(ValueError, match=\"current offered\"):\n        resume(db, tampered, \"top_revenue\", spy)\n    assert spy.calls == []\n\n\ndef test_wrong_mode_and_completed(db):\n    spy = Spy()\n    pending = start(db, \"Best customers?\", spy)\n    with pytest.raises(ValueError, match=\"current offered\"):\n        resume(db, pending, \"Revenue by genre\", spy, restated=True)\n    completed = resume(db, pending, \"top_revenue\", spy)\n    with pytest.raises(ValueError, match=\"Only a pending\"):\n        resume(db, completed, \"top_invoices\", spy)\n\n\ndef test_glossary_restatement(db):\n    spy = Spy()\n    pending = start(db, \"Sales by country\", spy)\n    assert pending.clarification.kind == \"restatement\" and spy.calls == []\n    state = resume(db, pending, \"Revenue by customer country\", spy, restated=True)\n    assert state.status == \"draft\" and state.original_question == \"Sales by country\"\n    assert state.history[0].answer == \"Revenue by customer country\" and len(spy.calls) == 1\n\n\ndef test_longer_question_pause(db):\n    spy = Spy()\n    recent = start(db, \"Recent revenue by genre\", spy)\n    assert recent.clarification.kind == \"restatement\" and \"Which period\" in recent.clarification.question\n    filtered = start(db, \"Best customers in Canada\", spy)\n    assert filtered.clarification.kind == \"restatement\"\n    assert find_rule(filtered.original_question) is None and spy.calls == []\n\n\ndef test_model_clarification(db):\n    raw = json.dumps({\"sql\": None, \"reasoning\": \"Period is unclear.\", \"needs_clarification\": True, \"clarifying_question\": \"Which year?\"})\n    spy = Spy(raw)\n    pending = start(db, \"Revenue by genre\", spy)\n    assert pending.status == \"pending\" and pending.generation is None and pending.model_calls == 1\n    assert pending.clarification.question == \"Which year?\"\n    completed = resume(db, pending, \"Invoice count in the latest year\", ResolvedFixture(), restated=True)\n    assert completed.status == \"draft\" and completed.model_calls == 2\n    assert completed.history[0].asked == \"Which year?\" and completed.original_question == \"Revenue by genre\"\n\n\ndef test_repeated_ambiguity_limit(db):\n    spy = Spy()\n    pending = start(db, \"Profit by country\", spy)\n    for question in [\"Profit by genre\", \"Margin by genre\", \"Profit by country\"]:\n        pending = resume(db, pending, question, spy, restated=True)\n        assert pending.status == \"pending\" and pending.generation is None\n    assert len(pending.history) == MAX_TURNS and spy.calls == []\n    with pytest.raises(ValueError, match=\"limit reached\"):\n        resume(db, pending, \"Revenue by genre\", spy, restated=True)\n    assert pending.generation is None and spy.calls == []\n\n\ndef test_restricted_questions(db):\n    spy = Spy()\n    with pytest.raises(ValueError, match=\"not authorized\"):\n        start(db, \"Best customers by email\", spy)\n    pending = start(db, \"Profit by country\", spy)\n    with pytest.raises(ValueError, match=\"not authorized\"):\n        resume(db, pending, \"Revenue by customer email\", spy, restated=True)\n    assert spy.calls == []\n\n\n@pytest.mark.parametrize(\"raw\", [\"not-json\", '{\"version\":1,\"version\":2}', \"{}\", \"x\" * 16001])\ndef test_invalid_json(raw):\n    with pytest.raises(ValueError):\n        load_session(raw)\n\n\n@pytest.mark.parametrize(\"updates\", [{\"version\": 2}, {\"status\": \"draft\"}, {\"unexpected\": True}, {\"model_calls\": True}, {\"model_calls\": 3}, {\"effective_question\": \"Revenue by genre\"}])\ndef test_invalid_state_fields(db, updates):\n    payload = json.loads(dump_session(start(db, \"Best customers?\", ResolvedFixture())))\n    with pytest.raises(ValueError):\n        load_session(json.dumps({**payload, **updates}))\n\n\ndef test_invalid_resumed_reply(db):\n    spy = Spy(\"not-json\")\n    pending = start(db, \"Best customers?\", spy)\n    with pytest.raises(ValueError):\n        resume(db, pending, \"top_revenue\", spy)\n    assert len(spy.calls) == 1 and pending.generation is None\n\n\n@pytest.mark.parametrize(\"case\", GOLD, ids=[row[\"id\"] for row in GOLD])\ndef test_no_generated_sql(db, case, monkeypatch):\n    original = linked.open_readonly\n    trace = []\n    def traced(path):\n        conn = original(path)\n        conn.set_trace_callback(trace.append)\n        return conn\n    monkeypatch.setattr(linked, \"open_readonly\", traced)\n    before = db.read_bytes()\n    spy = Spy()\n    pending = start(db, case[\"question\"], spy)\n    assert trace == [] and spy.calls == []\n    rule = find_rule(case[\"question\"])\n    current = next(o.resolved_question for o in rule.options if o.id == ANSWERS[case[\"id\"]])\n    linked.build_context(db, current)\n    baseline = list(trace)\n    trace.clear()\n    state = resume(db, pending, ANSWERS[case[\"id\"]], spy)\n    assert state.generation.draft.sql and trace == baseline\n    assert len(spy.calls) == 1 and db.read_bytes() == before\n",
      "highlight": [
        [
          208,
          212
        ]
      ],
      "goal": "Verify resume does not execute its generated SQL",
      "mentor": [
        "Clear the recorded context baseline, explicitly select the resolution and compare complete statement histories. Actual generation must perform exactly the prior linker reads, and database bytes must remain unchanged."
      ],
      "check": "How do we know no generated SQL ran during resume?",
      "links": [
        48
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:98"
    },
    {
      "id": 99,
      "title": "Inspect the completed package",
      "phase": "Verify clarification boundaries",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the completed package",
      "mentor": [
        "Inspect the application layout before installation. The source modules define recognition, session state and transitions, while the regression tests verify the actual previous pipeline."
      ],
      "check": "Where is the application configuration stored?",
      "links": [],
      "command": "ls",
      "output": "Expected: pyproject.toml  src  tests  uv.lock (after locking).",
      "focus": null,
      "eventId": "step:99"
    },
    {
      "id": 100,
      "title": "Inspect dependency metadata",
      "phase": "Verify clarification boundaries",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect dependency metadata",
      "mentor": [
        "Read the authored package installation details and repository-relative dependencies. Both the prior generator and the canonical glossary are actual installed packages, not simulated replacements."
      ],
      "check": "Which package supplies the prior generator?",
      "links": [],
      "command": "cat pyproject.toml",
      "output": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"sql-clarify\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"sql-draft==0.1.0\", \"schema-link==0.1.0\", \"business-glossary==0.1.0\",\n    \"structured-output-generator==0.1.0\", \"prompt-controls==0.1.0\", \"pydantic==2.12.5\",\n]\n\n[tool.uv.sources]\nsql-draft = { path = \"../../ai-d04-m05-text-to-sql-generator/project\" }\nschema-link = { path = \"../../ai-d04-m04-schema-linking/project\" }\nbusiness-glossary = { path = \"../../ai-d04-m03-business-glossary/project\" }\nstructured-output-generator = { path = \"../../ai-d01-m02-structured-output-generator/project\" }\nprompt-controls = { path = \"../../ai-d01-m26-model-messages-and-prompts/project\" }\nchinook-gold = { path = \"../../ai-d04-m02-chinook-gold-dataset/project\" }\nstore-sql = { path = \"../../ai-d04-m01-sql-query-fundamentals/project\" }\n\n[project.scripts]\nsql-clarify = \"sql_clarify.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]",
      "focus": null,
      "eventId": "step:100"
    },
    {
      "id": 101,
      "title": "List source and test modules",
      "phase": "Verify clarification boundaries",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "List source and test modules",
      "mentor": [
        "List the actual source modules and regression tests in order. The state contract and explicit recognition policy occupy separate modules from the application orchestration."
      ],
      "check": "Where is the session transition logic implemented?",
      "links": [],
      "command": "find src tests -type f -name '*.py' | sort",
      "output": "Expected:\nsrc/sql_clarify/__init__.py\nsrc/sql_clarify/cli.py\nsrc/sql_clarify/fixture.py\nsrc/sql_clarify/rules.py\nsrc/sql_clarify/session.py\nsrc/sql_clarify/state.py\ntests/test_session.py",
      "focus": null,
      "eventId": "step:101"
    },
    {
      "id": 102,
      "title": "Lock the real package dependencies",
      "phase": "Verify clarification boundaries",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Lock the real package dependencies",
      "mentor": [
        "Resolve exact dependency versions including the prior local packages. The generated lockfile enables subsequent environment installation without changing the authored dependency configuration or source files."
      ],
      "check": "Why commit the generated lockfile?",
      "links": [],
      "command": "uv lock --python 3.12",
      "output": "Verified: uv.lock generated.",
      "focus": null,
      "eventId": "step:102"
    },
    {
      "id": 103,
      "title": "Install the locked application",
      "phase": "Verify clarification boundaries",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Install the locked application",
      "mentor": [
        "Install the application and previous package dependencies using the resolved lockfile. The command line interface now imports the real previous generation and linking packages."
      ],
      "check": "Why use the installed entry point?",
      "links": [],
      "command": "uv sync --locked --python 3.12",
      "output": "Verified: installed sql-clarify and prior locked packages.",
      "focus": null,
      "eventId": "step:103"
    },
    {
      "id": 104,
      "title": "Initialize the pinned Chinook fixture",
      "phase": "Verify clarification boundaries",
      "path": "src/sql_clarify/cli.py",
      "snapshot": "import argparse\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nfrom sql_draft.provider import OllamaClient\nfrom .fixture import ResolvedFixture\nfrom .session import start, resume\nfrom .state import MAX_STATE_BYTES, dump_session, load_session\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Clarify questions before generating SQL drafts.\")\n    sub = parser.add_subparsers(dest=\"command\", required=True)\n    first = sub.add_parser(\"start\")\n    first.add_argument(\"database\", type=Path)\n    first.add_argument(\"question\")\n    first.add_argument(\"--live\", action=\"store_true\")\n    next_turn = sub.add_parser(\"resume\")\n    next_turn.add_argument(\"database\", type=Path)\n    next_turn.add_argument(\"session\", type=Path)\n    choices = next_turn.add_mutually_exclusive_group(required=True)\n    choices.add_argument(\"--choice\")\n    choices.add_argument(\"--restated-question\")\n    next_turn.add_argument(\"--live\", action=\"store_true\")\n    args = parser.parse_args()\n    provider = OllamaClient() if args.live else ResolvedFixture()\n    try:\n        if args.command == \"start\":\n            state = start(args.database, args.question, provider)\n        else:\n            with args.session.open(\"rb\") as handle:\n                raw = handle.read(MAX_STATE_BYTES + 1)\n            saved = load_session(raw.decode(\"utf-8\"))\n            answer = args.choice if args.choice is not None else args.restated_question\n            state = resume(args.database, saved, answer, provider, restated=args.restated_question is not None)\n        print(dump_session(state))\n    except (ValueError, OSError, sqlite3.Error):\n        print(\"Error: Clarification transition rejected; check question, saved state, answer or provider.\", file=sys.stderr)\n        return 1\n    return 0\n",
      "highlight": [],
      "goal": "Initialize the pinned Chinook fixture",
      "mentor": [
        "Create the official prior database fixture in the working directory. The known ambiguity check does not need it yet, but resumed generation reads approved context."
      ],
      "check": "Does a known ambiguity require database context before asking?",
      "links": [],
      "command": "uv run --locked chinook-gold init chinook.db",
      "output": "Verified stdout:\n{\"created\": true, \"tables\": 11}\nExit 0.",
      "focus": null,
      "eventId": "step:104"
    },
    {
      "id": 105,
      "title": "Save the pending customer ranking session",
      "phase": "Verify clarification boundaries",
      "path": "src/sql_clarify/cli.py",
      "snapshot": "import argparse\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nfrom sql_draft.provider import OllamaClient\nfrom .fixture import ResolvedFixture\nfrom .session import start, resume\nfrom .state import MAX_STATE_BYTES, dump_session, load_session\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Clarify questions before generating SQL drafts.\")\n    sub = parser.add_subparsers(dest=\"command\", required=True)\n    first = sub.add_parser(\"start\")\n    first.add_argument(\"database\", type=Path)\n    first.add_argument(\"question\")\n    first.add_argument(\"--live\", action=\"store_true\")\n    next_turn = sub.add_parser(\"resume\")\n    next_turn.add_argument(\"database\", type=Path)\n    next_turn.add_argument(\"session\", type=Path)\n    choices = next_turn.add_mutually_exclusive_group(required=True)\n    choices.add_argument(\"--choice\")\n    choices.add_argument(\"--restated-question\")\n    next_turn.add_argument(\"--live\", action=\"store_true\")\n    args = parser.parse_args()\n    provider = OllamaClient() if args.live else ResolvedFixture()\n    try:\n        if args.command == \"start\":\n            state = start(args.database, args.question, provider)\n        else:\n            with args.session.open(\"rb\") as handle:\n                raw = handle.read(MAX_STATE_BYTES + 1)\n            saved = load_session(raw.decode(\"utf-8\"))\n            answer = args.choice if args.choice is not None else args.restated_question\n            state = resume(args.database, saved, answer, provider, restated=args.restated_question is not None)\n        print(dump_session(state))\n    except (ValueError, OSError, sqlite3.Error):\n        print(\"Error: Clarification transition rejected; check question, saved state, answer or provider.\", file=sys.stderr)\n        return 1\n    return 0\n",
      "highlight": [],
      "goal": "Save the pending customer ranking session",
      "mentor": [
        "Start the original ambiguous benchmark question and redirect the returned state to a file. The pending response contains explicit options and no generated SQL."
      ],
      "check": "Which command starts the customer ranking session?",
      "links": [],
      "command": "uv run --locked sql-clarify start chinook.db 'Who are our best customers?' > a01.json",
      "output": "Verified: a01.json written; stdout redirected. Exit 0.",
      "focus": null,
      "eventId": "step:105"
    },
    {
      "id": 106,
      "title": "Inspect the customer ranking clarification",
      "phase": "Verify clarification boundaries",
      "path": "src/sql_clarify/cli.py",
      "snapshot": "import argparse\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nfrom sql_draft.provider import OllamaClient\nfrom .fixture import ResolvedFixture\nfrom .session import start, resume\nfrom .state import MAX_STATE_BYTES, dump_session, load_session\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Clarify questions before generating SQL drafts.\")\n    sub = parser.add_subparsers(dest=\"command\", required=True)\n    first = sub.add_parser(\"start\")\n    first.add_argument(\"database\", type=Path)\n    first.add_argument(\"question\")\n    first.add_argument(\"--live\", action=\"store_true\")\n    next_turn = sub.add_parser(\"resume\")\n    next_turn.add_argument(\"database\", type=Path)\n    next_turn.add_argument(\"session\", type=Path)\n    choices = next_turn.add_mutually_exclusive_group(required=True)\n    choices.add_argument(\"--choice\")\n    choices.add_argument(\"--restated-question\")\n    next_turn.add_argument(\"--live\", action=\"store_true\")\n    args = parser.parse_args()\n    provider = OllamaClient() if args.live else ResolvedFixture()\n    try:\n        if args.command == \"start\":\n            state = start(args.database, args.question, provider)\n        else:\n            with args.session.open(\"rb\") as handle:\n                raw = handle.read(MAX_STATE_BYTES + 1)\n            saved = load_session(raw.decode(\"utf-8\"))\n            answer = args.choice if args.choice is not None else args.restated_question\n            state = resume(args.database, saved, answer, provider, restated=args.restated_question is not None)\n        print(dump_session(state))\n    except (ValueError, OSError, sqlite3.Error):\n        print(\"Error: Clarification transition rejected; check question, saved state, answer or provider.\", file=sys.stderr)\n        return 1\n    return 0\n",
      "highlight": [],
      "goal": "Inspect the customer ranking clarification",
      "mentor": [
        "Inspect the captured state to find the clarifying question and allowed answer IDs. The recorded original question is preserved and the generation field stays null."
      ],
      "check": "What is model_calls before resolving customer ranking?",
      "links": [],
      "command": "cat a01.json",
      "output": "Verified file:\n{\n  \"version\": 1,\n  \"original_question\": \"Who are our best customers?\",\n  \"effective_question\": \"Who are our best customers?\",\n  \"history\": [],\n  \"status\": \"pending\",\n  \"clarification\": {\n    \"kind\": \"choice\",\n    \"rule_id\": \"best_customers\",\n    \"question\": \"Do you mean highest total line revenue or most invoices?\",\n    \"options\": [\n      {\n        \"id\": \"top_revenue\",\n        \"label\": \"Top five by line revenue (cents); ties by ID\"\n      },\n      {\n        \"id\": \"top_invoices\",\n        \"label\": \"Top five by invoice count; ties by ID\"\n      }\n    ]\n  },\n  \"generation\": null,\n  \"model_calls\": 0\n}",
      "focus": null,
      "eventId": "step:106"
    },
    {
      "id": 107,
      "title": "Resume the customer ranking request",
      "phase": "Verify clarification boundaries",
      "path": "src/sql_clarify/cli.py",
      "snapshot": "import argparse\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nfrom sql_draft.provider import OllamaClient\nfrom .fixture import ResolvedFixture\nfrom .session import start, resume\nfrom .state import MAX_STATE_BYTES, dump_session, load_session\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Clarify questions before generating SQL drafts.\")\n    sub = parser.add_subparsers(dest=\"command\", required=True)\n    first = sub.add_parser(\"start\")\n    first.add_argument(\"database\", type=Path)\n    first.add_argument(\"question\")\n    first.add_argument(\"--live\", action=\"store_true\")\n    next_turn = sub.add_parser(\"resume\")\n    next_turn.add_argument(\"database\", type=Path)\n    next_turn.add_argument(\"session\", type=Path)\n    choices = next_turn.add_mutually_exclusive_group(required=True)\n    choices.add_argument(\"--choice\")\n    choices.add_argument(\"--restated-question\")\n    next_turn.add_argument(\"--live\", action=\"store_true\")\n    args = parser.parse_args()\n    provider = OllamaClient() if args.live else ResolvedFixture()\n    try:\n        if args.command == \"start\":\n            state = start(args.database, args.question, provider)\n        else:\n            with args.session.open(\"rb\") as handle:\n                raw = handle.read(MAX_STATE_BYTES + 1)\n            saved = load_session(raw.decode(\"utf-8\"))\n            answer = args.choice if args.choice is not None else args.restated_question\n            state = resume(args.database, saved, answer, provider, restated=args.restated_question is not None)\n        print(dump_session(state))\n    except (ValueError, OSError, sqlite3.Error):\n        print(\"Error: Clarification transition rejected; check question, saved state, answer or provider.\", file=sys.stderr)\n        return 1\n    return 0\n",
      "highlight": [],
      "goal": "Resume the customer ranking request",
      "mentor": [
        "Select one exact offered meaning from the saved pending session. The real previous generator receives the resolved question and returns a typed unexecuted draft."
      ],
      "check": "Which answer ID resolves customer ranking in this example?",
      "links": [],
      "command": "uv run --locked sql-clarify resume chinook.db a01.json --choice top_revenue",
      "output": "Verified stdout:\n{\n  \"version\": 1,\n  \"original_question\": \"Who are our best customers?\",\n  \"effective_question\": \"Which five purchasing customers rank highest by total line revenue in cents? Group by Invoice.CustomerId and break ties by ID.\",\n  \"history\": [\n    {\n      \"asked\": \"Do you mean highest total line revenue or most invoices?\",\n      \"answer\": \"top_revenue\",\n      \"resolved_question\": \"Which five purchasing customers rank highest by total line revenue in cents? Group by Invoice.CustomerId and break ties by ID.\"\n    }\n  ],\n  \"status\": \"draft\",\n  \"clarification\": null,\n  \"generation\": {\n    \"mode\": \"SCRIPTED_CLARIFICATION\",\n    \"status\": \"draft\",\n    \"selected_tables\": [\n      \"Invoice\",\n      \"InvoiceLine\"\n    ],\n    \"attempts\": 1,\n    \"draft\": {\n      \"sql\": \"SELECT Invoice.CustomerId, SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity) AS revenue_cents FROM Invoice JOIN InvoiceLine ON Invoice.InvoiceId = InvoiceLine.InvoiceId GROUP BY Invoice.CustomerId ORDER BY revenue_cents DESC, Invoice.CustomerId LIMIT 5\",\n      \"reasoning\": \"Rank purchasing customer IDs by line revenue cents, breaking ties by ID.\",\n      \"needs_clarification\": false,\n      \"clarifying_question\": null\n    }\n  },\n  \"model_calls\": 1\n}\nExit 0.",
      "focus": null,
      "eventId": "step:107"
    },
    {
      "id": 108,
      "title": "Save the pending genre popularity session",
      "phase": "Verify clarification boundaries",
      "path": "src/sql_clarify/cli.py",
      "snapshot": "import argparse\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nfrom sql_draft.provider import OllamaClient\nfrom .fixture import ResolvedFixture\nfrom .session import start, resume\nfrom .state import MAX_STATE_BYTES, dump_session, load_session\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Clarify questions before generating SQL drafts.\")\n    sub = parser.add_subparsers(dest=\"command\", required=True)\n    first = sub.add_parser(\"start\")\n    first.add_argument(\"database\", type=Path)\n    first.add_argument(\"question\")\n    first.add_argument(\"--live\", action=\"store_true\")\n    next_turn = sub.add_parser(\"resume\")\n    next_turn.add_argument(\"database\", type=Path)\n    next_turn.add_argument(\"session\", type=Path)\n    choices = next_turn.add_mutually_exclusive_group(required=True)\n    choices.add_argument(\"--choice\")\n    choices.add_argument(\"--restated-question\")\n    next_turn.add_argument(\"--live\", action=\"store_true\")\n    args = parser.parse_args()\n    provider = OllamaClient() if args.live else ResolvedFixture()\n    try:\n        if args.command == \"start\":\n            state = start(args.database, args.question, provider)\n        else:\n            with args.session.open(\"rb\") as handle:\n                raw = handle.read(MAX_STATE_BYTES + 1)\n            saved = load_session(raw.decode(\"utf-8\"))\n            answer = args.choice if args.choice is not None else args.restated_question\n            state = resume(args.database, saved, answer, provider, restated=args.restated_question is not None)\n        print(dump_session(state))\n    except (ValueError, OSError, sqlite3.Error):\n        print(\"Error: Clarification transition rejected; check question, saved state, answer or provider.\", file=sys.stderr)\n        return 1\n    return 0\n",
      "highlight": [],
      "goal": "Save the pending genre popularity session",
      "mentor": [
        "Start the original ambiguous benchmark question and redirect the returned state to a file. The pending response contains explicit options and no generated SQL."
      ],
      "check": "Which command starts the genre popularity session?",
      "links": [],
      "command": "uv run --locked sql-clarify start chinook.db 'What are our most popular genres?' > a02.json",
      "output": "Verified: a02.json written; stdout redirected. Exit 0.",
      "focus": null,
      "eventId": "step:108"
    },
    {
      "id": 109,
      "title": "Inspect the genre popularity clarification",
      "phase": "Verify clarification boundaries",
      "path": "src/sql_clarify/cli.py",
      "snapshot": "import argparse\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nfrom sql_draft.provider import OllamaClient\nfrom .fixture import ResolvedFixture\nfrom .session import start, resume\nfrom .state import MAX_STATE_BYTES, dump_session, load_session\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Clarify questions before generating SQL drafts.\")\n    sub = parser.add_subparsers(dest=\"command\", required=True)\n    first = sub.add_parser(\"start\")\n    first.add_argument(\"database\", type=Path)\n    first.add_argument(\"question\")\n    first.add_argument(\"--live\", action=\"store_true\")\n    next_turn = sub.add_parser(\"resume\")\n    next_turn.add_argument(\"database\", type=Path)\n    next_turn.add_argument(\"session\", type=Path)\n    choices = next_turn.add_mutually_exclusive_group(required=True)\n    choices.add_argument(\"--choice\")\n    choices.add_argument(\"--restated-question\")\n    next_turn.add_argument(\"--live\", action=\"store_true\")\n    args = parser.parse_args()\n    provider = OllamaClient() if args.live else ResolvedFixture()\n    try:\n        if args.command == \"start\":\n            state = start(args.database, args.question, provider)\n        else:\n            with args.session.open(\"rb\") as handle:\n                raw = handle.read(MAX_STATE_BYTES + 1)\n            saved = load_session(raw.decode(\"utf-8\"))\n            answer = args.choice if args.choice is not None else args.restated_question\n            state = resume(args.database, saved, answer, provider, restated=args.restated_question is not None)\n        print(dump_session(state))\n    except (ValueError, OSError, sqlite3.Error):\n        print(\"Error: Clarification transition rejected; check question, saved state, answer or provider.\", file=sys.stderr)\n        return 1\n    return 0\n",
      "highlight": [],
      "goal": "Inspect the genre popularity clarification",
      "mentor": [
        "Inspect the captured state to find the clarifying question and allowed answer IDs. The recorded original question is preserved and the generation field stays null."
      ],
      "check": "What is model_calls before resolving genre popularity?",
      "links": [],
      "command": "cat a02.json",
      "output": "Verified file:\n{\n  \"version\": 1,\n  \"original_question\": \"What are our most popular genres?\",\n  \"effective_question\": \"What are our most popular genres?\",\n  \"history\": [],\n  \"status\": \"pending\",\n  \"clarification\": {\n    \"kind\": \"choice\",\n    \"rule_id\": \"popular_genres\",\n    \"question\": \"Do you mean the most catalog tracks or the most units sold?\",\n    \"options\": [\n      {\n        \"id\": \"genre_catalog\",\n        \"label\": \"Top five by catalog tracks; ties by name\"\n      },\n      {\n        \"id\": \"genre_units\",\n        \"label\": \"Top five by purchased units; ties by name\"\n      }\n    ]\n  },\n  \"generation\": null,\n  \"model_calls\": 0\n}",
      "focus": null,
      "eventId": "step:109"
    },
    {
      "id": 110,
      "title": "Resume the genre popularity request",
      "phase": "Verify clarification boundaries",
      "path": "src/sql_clarify/cli.py",
      "snapshot": "import argparse\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nfrom sql_draft.provider import OllamaClient\nfrom .fixture import ResolvedFixture\nfrom .session import start, resume\nfrom .state import MAX_STATE_BYTES, dump_session, load_session\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Clarify questions before generating SQL drafts.\")\n    sub = parser.add_subparsers(dest=\"command\", required=True)\n    first = sub.add_parser(\"start\")\n    first.add_argument(\"database\", type=Path)\n    first.add_argument(\"question\")\n    first.add_argument(\"--live\", action=\"store_true\")\n    next_turn = sub.add_parser(\"resume\")\n    next_turn.add_argument(\"database\", type=Path)\n    next_turn.add_argument(\"session\", type=Path)\n    choices = next_turn.add_mutually_exclusive_group(required=True)\n    choices.add_argument(\"--choice\")\n    choices.add_argument(\"--restated-question\")\n    next_turn.add_argument(\"--live\", action=\"store_true\")\n    args = parser.parse_args()\n    provider = OllamaClient() if args.live else ResolvedFixture()\n    try:\n        if args.command == \"start\":\n            state = start(args.database, args.question, provider)\n        else:\n            with args.session.open(\"rb\") as handle:\n                raw = handle.read(MAX_STATE_BYTES + 1)\n            saved = load_session(raw.decode(\"utf-8\"))\n            answer = args.choice if args.choice is not None else args.restated_question\n            state = resume(args.database, saved, answer, provider, restated=args.restated_question is not None)\n        print(dump_session(state))\n    except (ValueError, OSError, sqlite3.Error):\n        print(\"Error: Clarification transition rejected; check question, saved state, answer or provider.\", file=sys.stderr)\n        return 1\n    return 0\n",
      "highlight": [],
      "goal": "Resume the genre popularity request",
      "mentor": [
        "Select one exact offered meaning from the saved pending session. The real previous generator receives the resolved question and returns a typed unexecuted draft."
      ],
      "check": "Which answer ID resolves genre popularity in this example?",
      "links": [],
      "command": "uv run --locked sql-clarify resume chinook.db a02.json --choice genre_units",
      "output": "Verified stdout:\n{\n  \"version\": 1,\n  \"original_question\": \"What are our most popular genres?\",\n  \"effective_question\": \"Which five genres have the most tracks sold? Break ties by genre name.\",\n  \"history\": [\n    {\n      \"asked\": \"Do you mean the most catalog tracks or the most units sold?\",\n      \"answer\": \"genre_units\",\n      \"resolved_question\": \"Which five genres have the most tracks sold? Break ties by genre name.\"\n    }\n  ],\n  \"status\": \"draft\",\n  \"clarification\": null,\n  \"generation\": {\n    \"mode\": \"SCRIPTED_CLARIFICATION\",\n    \"status\": \"draft\",\n    \"selected_tables\": [\n      \"Genre\",\n      \"InvoiceLine\",\n      \"Track\"\n    ],\n    \"attempts\": 1,\n    \"draft\": {\n      \"sql\": \"SELECT Genre.Name, SUM(InvoiceLine.Quantity) AS units_sold FROM Genre JOIN Track ON Genre.GenreId = Track.GenreId JOIN InvoiceLine ON Track.TrackId = InvoiceLine.TrackId GROUP BY Genre.GenreId, Genre.Name ORDER BY units_sold DESC, Genre.Name LIMIT 5\",\n      \"reasoning\": \"Rank genres by purchased quantities, ordering ties by genre name.\",\n      \"needs_clarification\": false,\n      \"clarifying_question\": null\n    }\n  },\n  \"model_calls\": 1\n}\nExit 0.",
      "focus": null,
      "eventId": "step:110"
    },
    {
      "id": 111,
      "title": "Save the pending recent sales session",
      "phase": "Verify clarification boundaries",
      "path": "src/sql_clarify/cli.py",
      "snapshot": "import argparse\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nfrom sql_draft.provider import OllamaClient\nfrom .fixture import ResolvedFixture\nfrom .session import start, resume\nfrom .state import MAX_STATE_BYTES, dump_session, load_session\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Clarify questions before generating SQL drafts.\")\n    sub = parser.add_subparsers(dest=\"command\", required=True)\n    first = sub.add_parser(\"start\")\n    first.add_argument(\"database\", type=Path)\n    first.add_argument(\"question\")\n    first.add_argument(\"--live\", action=\"store_true\")\n    next_turn = sub.add_parser(\"resume\")\n    next_turn.add_argument(\"database\", type=Path)\n    next_turn.add_argument(\"session\", type=Path)\n    choices = next_turn.add_mutually_exclusive_group(required=True)\n    choices.add_argument(\"--choice\")\n    choices.add_argument(\"--restated-question\")\n    next_turn.add_argument(\"--live\", action=\"store_true\")\n    args = parser.parse_args()\n    provider = OllamaClient() if args.live else ResolvedFixture()\n    try:\n        if args.command == \"start\":\n            state = start(args.database, args.question, provider)\n        else:\n            with args.session.open(\"rb\") as handle:\n                raw = handle.read(MAX_STATE_BYTES + 1)\n            saved = load_session(raw.decode(\"utf-8\"))\n            answer = args.choice if args.choice is not None else args.restated_question\n            state = resume(args.database, saved, answer, provider, restated=args.restated_question is not None)\n        print(dump_session(state))\n    except (ValueError, OSError, sqlite3.Error):\n        print(\"Error: Clarification transition rejected; check question, saved state, answer or provider.\", file=sys.stderr)\n        return 1\n    return 0\n",
      "highlight": [],
      "goal": "Save the pending recent sales session",
      "mentor": [
        "Start the original ambiguous benchmark question and redirect the returned state to a file. The pending response contains explicit options and no generated SQL."
      ],
      "check": "Which command starts the recent sales session?",
      "links": [],
      "command": "uv run --locked sql-clarify start chinook.db 'How are recent sales doing?' > a03.json",
      "output": "Verified: a03.json written; stdout redirected. Exit 0.",
      "focus": null,
      "eventId": "step:111"
    },
    {
      "id": 112,
      "title": "Inspect the recent sales clarification",
      "phase": "Verify clarification boundaries",
      "path": "src/sql_clarify/cli.py",
      "snapshot": "import argparse\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nfrom sql_draft.provider import OllamaClient\nfrom .fixture import ResolvedFixture\nfrom .session import start, resume\nfrom .state import MAX_STATE_BYTES, dump_session, load_session\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Clarify questions before generating SQL drafts.\")\n    sub = parser.add_subparsers(dest=\"command\", required=True)\n    first = sub.add_parser(\"start\")\n    first.add_argument(\"database\", type=Path)\n    first.add_argument(\"question\")\n    first.add_argument(\"--live\", action=\"store_true\")\n    next_turn = sub.add_parser(\"resume\")\n    next_turn.add_argument(\"database\", type=Path)\n    next_turn.add_argument(\"session\", type=Path)\n    choices = next_turn.add_mutually_exclusive_group(required=True)\n    choices.add_argument(\"--choice\")\n    choices.add_argument(\"--restated-question\")\n    next_turn.add_argument(\"--live\", action=\"store_true\")\n    args = parser.parse_args()\n    provider = OllamaClient() if args.live else ResolvedFixture()\n    try:\n        if args.command == \"start\":\n            state = start(args.database, args.question, provider)\n        else:\n            with args.session.open(\"rb\") as handle:\n                raw = handle.read(MAX_STATE_BYTES + 1)\n            saved = load_session(raw.decode(\"utf-8\"))\n            answer = args.choice if args.choice is not None else args.restated_question\n            state = resume(args.database, saved, answer, provider, restated=args.restated_question is not None)\n        print(dump_session(state))\n    except (ValueError, OSError, sqlite3.Error):\n        print(\"Error: Clarification transition rejected; check question, saved state, answer or provider.\", file=sys.stderr)\n        return 1\n    return 0\n",
      "highlight": [],
      "goal": "Inspect the recent sales clarification",
      "mentor": [
        "Inspect the captured state to find the clarifying question and allowed answer IDs. The recorded original question is preserved and the generation field stays null."
      ],
      "check": "What is model_calls before resolving recent sales?",
      "links": [],
      "command": "cat a03.json",
      "output": "Verified file:\n{\n  \"version\": 1,\n  \"original_question\": \"How are recent sales doing?\",\n  \"effective_question\": \"How are recent sales doing?\",\n  \"history\": [],\n  \"status\": \"pending\",\n  \"clarification\": {\n    \"kind\": \"choice\",\n    \"rule_id\": \"recent_sales\",\n    \"question\": \"What period and metric should I use: last 30 dataset days revenue, or another interval or invoice count?\",\n    \"options\": [\n      {\n        \"id\": \"revenue_30\",\n        \"label\": \"Line revenue (cents), last 30 dataset days\"\n      },\n      {\n        \"id\": \"count_30\",\n        \"label\": \"Invoice count, last 30 dataset days\"\n      },\n      {\n        \"id\": \"revenue_90\",\n        \"label\": \"Line revenue (cents), last 90 dataset days\"\n      },\n      {\n        \"id\": \"count_90\",\n        \"label\": \"Invoice count, last 90 dataset days\"\n      }\n    ]\n  },\n  \"generation\": null,\n  \"model_calls\": 0\n}",
      "focus": null,
      "eventId": "step:112"
    },
    {
      "id": 113,
      "title": "Resume the recent sales request",
      "phase": "Verify clarification boundaries",
      "path": "src/sql_clarify/cli.py",
      "snapshot": "import argparse\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nfrom sql_draft.provider import OllamaClient\nfrom .fixture import ResolvedFixture\nfrom .session import start, resume\nfrom .state import MAX_STATE_BYTES, dump_session, load_session\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Clarify questions before generating SQL drafts.\")\n    sub = parser.add_subparsers(dest=\"command\", required=True)\n    first = sub.add_parser(\"start\")\n    first.add_argument(\"database\", type=Path)\n    first.add_argument(\"question\")\n    first.add_argument(\"--live\", action=\"store_true\")\n    next_turn = sub.add_parser(\"resume\")\n    next_turn.add_argument(\"database\", type=Path)\n    next_turn.add_argument(\"session\", type=Path)\n    choices = next_turn.add_mutually_exclusive_group(required=True)\n    choices.add_argument(\"--choice\")\n    choices.add_argument(\"--restated-question\")\n    next_turn.add_argument(\"--live\", action=\"store_true\")\n    args = parser.parse_args()\n    provider = OllamaClient() if args.live else ResolvedFixture()\n    try:\n        if args.command == \"start\":\n            state = start(args.database, args.question, provider)\n        else:\n            with args.session.open(\"rb\") as handle:\n                raw = handle.read(MAX_STATE_BYTES + 1)\n            saved = load_session(raw.decode(\"utf-8\"))\n            answer = args.choice if args.choice is not None else args.restated_question\n            state = resume(args.database, saved, answer, provider, restated=args.restated_question is not None)\n        print(dump_session(state))\n    except (ValueError, OSError, sqlite3.Error):\n        print(\"Error: Clarification transition rejected; check question, saved state, answer or provider.\", file=sys.stderr)\n        return 1\n    return 0\n",
      "highlight": [],
      "goal": "Resume the recent sales request",
      "mentor": [
        "Select one exact offered meaning from the saved pending session. The real previous generator receives the resolved question and returns a typed unexecuted draft."
      ],
      "check": "Which answer ID resolves recent sales in this example?",
      "links": [],
      "command": "uv run --locked sql-clarify resume chinook.db a03.json --choice revenue_30",
      "output": "Verified stdout:\n{\n  \"version\": 1,\n  \"original_question\": \"How are recent sales doing?\",\n  \"effective_question\": \"What was line revenue in cents during the last 30 dataset days, including the latest date?\",\n  \"history\": [\n    {\n      \"asked\": \"What period and metric should I use: last 30 dataset days revenue, or another interval or invoice count?\",\n      \"answer\": \"revenue_30\",\n      \"resolved_question\": \"What was line revenue in cents during the last 30 dataset days, including the latest date?\"\n    }\n  ],\n  \"status\": \"draft\",\n  \"clarification\": null,\n  \"generation\": {\n    \"mode\": \"SCRIPTED_CLARIFICATION\",\n    \"status\": \"draft\",\n    \"selected_tables\": [\n      \"Invoice\",\n      \"InvoiceLine\"\n    ],\n    \"attempts\": 1,\n    \"draft\": {\n      \"sql\": \"SELECT SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity) AS revenue_cents FROM Invoice JOIN InvoiceLine ON Invoice.InvoiceId = InvoiceLine.InvoiceId WHERE date(Invoice.InvoiceDate) > date('2025-12-22', '-30 days') AND date(Invoice.InvoiceDate) <= date('2025-12-22')\",\n      \"reasoning\": \"Use the last 30 dataset days ending 2025-12-22 for revenue_cents.\",\n      \"needs_clarification\": false,\n      \"clarifying_question\": null\n    }\n  },\n  \"model_calls\": 1\n}\nExit 0.",
      "focus": null,
      "eventId": "step:113"
    },
    {
      "id": 114,
      "title": "Reject an option from a different question",
      "phase": "Verify clarification boundaries",
      "path": "src/sql_clarify/cli.py",
      "snapshot": "import argparse\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nfrom sql_draft.provider import OllamaClient\nfrom .fixture import ResolvedFixture\nfrom .session import start, resume\nfrom .state import MAX_STATE_BYTES, dump_session, load_session\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Clarify questions before generating SQL drafts.\")\n    sub = parser.add_subparsers(dest=\"command\", required=True)\n    first = sub.add_parser(\"start\")\n    first.add_argument(\"database\", type=Path)\n    first.add_argument(\"question\")\n    first.add_argument(\"--live\", action=\"store_true\")\n    next_turn = sub.add_parser(\"resume\")\n    next_turn.add_argument(\"database\", type=Path)\n    next_turn.add_argument(\"session\", type=Path)\n    choices = next_turn.add_mutually_exclusive_group(required=True)\n    choices.add_argument(\"--choice\")\n    choices.add_argument(\"--restated-question\")\n    next_turn.add_argument(\"--live\", action=\"store_true\")\n    args = parser.parse_args()\n    provider = OllamaClient() if args.live else ResolvedFixture()\n    try:\n        if args.command == \"start\":\n            state = start(args.database, args.question, provider)\n        else:\n            with args.session.open(\"rb\") as handle:\n                raw = handle.read(MAX_STATE_BYTES + 1)\n            saved = load_session(raw.decode(\"utf-8\"))\n            answer = args.choice if args.choice is not None else args.restated_question\n            state = resume(args.database, saved, answer, provider, restated=args.restated_question is not None)\n        print(dump_session(state))\n    except (ValueError, OSError, sqlite3.Error):\n        print(\"Error: Clarification transition rejected; check question, saved state, answer or provider.\", file=sys.stderr)\n        return 1\n    return 0\n",
      "highlight": [],
      "goal": "Reject an option from a different question",
      "mentor": [
        "Attempt to select a genre option from a saved customer session. Resume recomputes the known rule and rejects answers outside its current option set."
      ],
      "check": "Can an answer ID from another question be accepted?",
      "links": [],
      "command": "uv run --locked sql-clarify resume chinook.db a01.json --choice genre_units",
      "output": "Verified stderr:\nError: Clarification transition rejected; check question, saved state, answer or provider.\nExit 1.",
      "focus": null,
      "eventId": "step:114"
    },
    {
      "id": 115,
      "title": "Run the actual clarification regression suite",
      "phase": "Verify clarification boundaries",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Run the actual clarification regression suite",
      "mentor": [
        "Run the installed tests covering all benchmark questions, ten resolutions, invalid inputs, bounded transitions, previous package integration and SQLite traces. No generated SQL is executed."
      ],
      "check": "How many benchmark ambiguity cases are exercised?",
      "links": [],
      "command": "uv run --locked pytest -q",
      "output": "Verified: 43 passed.",
      "focus": null,
      "eventId": "step:115"
    }
  ],
  "result": {
    "id": 116,
    "title": "Your finished clarification state machine",
    "description": "Captured CLI output for three original benchmark questions, both pending and resumed. All ten explicit resolutions pass the real generation pipeline; no generated SQL executed.",
    "examples": [
      {
        "step": 106,
        "title": "Pending customer ranking",
        "method": "CLI",
        "url": "cat a01.json",
        "status": "Exit 0",
        "type": "file · JSON",
        "body": "{\n  \"version\": 1,\n  \"original_question\": \"Who are our best customers?\",\n  \"effective_question\": \"Who are our best customers?\",\n  \"history\": [],\n  \"status\": \"pending\",\n  \"clarification\": {\n    \"kind\": \"choice\",\n    \"rule_id\": \"best_customers\",\n    \"question\": \"Do you mean highest total line revenue or most invoices?\",\n    \"options\": [\n      {\n        \"id\": \"top_revenue\",\n        \"label\": \"Top five by line revenue (cents); ties by ID\"\n      },\n      {\n        \"id\": \"top_invoices\",\n        \"label\": \"Top five by invoice count; ties by ID\"\n      }\n    ]\n  },\n  \"generation\": null,\n  \"model_calls\": 0\n}"
      },
      {
        "step": 107,
        "title": "Resumed customer ranking",
        "method": "CLI",
        "url": "uv run --locked sql-clarify resume chinook.db a01.json --choice top_revenue",
        "status": "Exit 0",
        "type": "stdout · JSON",
        "body": "{\n  \"version\": 1,\n  \"original_question\": \"Who are our best customers?\",\n  \"effective_question\": \"Which five purchasing customers rank highest by total line revenue in cents? Group by Invoice.CustomerId and break ties by ID.\",\n  \"history\": [\n    {\n      \"asked\": \"Do you mean highest total line revenue or most invoices?\",\n      \"answer\": \"top_revenue\",\n      \"resolved_question\": \"Which five purchasing customers rank highest by total line revenue in cents? Group by Invoice.CustomerId and break ties by ID.\"\n    }\n  ],\n  \"status\": \"draft\",\n  \"clarification\": null,\n  \"generation\": {\n    \"mode\": \"SCRIPTED_CLARIFICATION\",\n    \"status\": \"draft\",\n    \"selected_tables\": [\n      \"Invoice\",\n      \"InvoiceLine\"\n    ],\n    \"attempts\": 1,\n    \"draft\": {\n      \"sql\": \"SELECT Invoice.CustomerId, SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity) AS revenue_cents FROM Invoice JOIN InvoiceLine ON Invoice.InvoiceId = InvoiceLine.InvoiceId GROUP BY Invoice.CustomerId ORDER BY revenue_cents DESC, Invoice.CustomerId LIMIT 5\",\n      \"reasoning\": \"Rank purchasing customer IDs by line revenue cents, breaking ties by ID.\",\n      \"needs_clarification\": false,\n      \"clarifying_question\": null\n    }\n  },\n  \"model_calls\": 1\n}"
      },
      {
        "step": 109,
        "title": "Pending genre popularity",
        "method": "CLI",
        "url": "cat a02.json",
        "status": "Exit 0",
        "type": "file · JSON",
        "body": "{\n  \"version\": 1,\n  \"original_question\": \"What are our most popular genres?\",\n  \"effective_question\": \"What are our most popular genres?\",\n  \"history\": [],\n  \"status\": \"pending\",\n  \"clarification\": {\n    \"kind\": \"choice\",\n    \"rule_id\": \"popular_genres\",\n    \"question\": \"Do you mean the most catalog tracks or the most units sold?\",\n    \"options\": [\n      {\n        \"id\": \"genre_catalog\",\n        \"label\": \"Top five by catalog tracks; ties by name\"\n      },\n      {\n        \"id\": \"genre_units\",\n        \"label\": \"Top five by purchased units; ties by name\"\n      }\n    ]\n  },\n  \"generation\": null,\n  \"model_calls\": 0\n}"
      },
      {
        "step": 110,
        "title": "Resumed genre popularity",
        "method": "CLI",
        "url": "uv run --locked sql-clarify resume chinook.db a02.json --choice genre_units",
        "status": "Exit 0",
        "type": "stdout · JSON",
        "body": "{\n  \"version\": 1,\n  \"original_question\": \"What are our most popular genres?\",\n  \"effective_question\": \"Which five genres have the most tracks sold? Break ties by genre name.\",\n  \"history\": [\n    {\n      \"asked\": \"Do you mean the most catalog tracks or the most units sold?\",\n      \"answer\": \"genre_units\",\n      \"resolved_question\": \"Which five genres have the most tracks sold? Break ties by genre name.\"\n    }\n  ],\n  \"status\": \"draft\",\n  \"clarification\": null,\n  \"generation\": {\n    \"mode\": \"SCRIPTED_CLARIFICATION\",\n    \"status\": \"draft\",\n    \"selected_tables\": [\n      \"Genre\",\n      \"InvoiceLine\",\n      \"Track\"\n    ],\n    \"attempts\": 1,\n    \"draft\": {\n      \"sql\": \"SELECT Genre.Name, SUM(InvoiceLine.Quantity) AS units_sold FROM Genre JOIN Track ON Genre.GenreId = Track.GenreId JOIN InvoiceLine ON Track.TrackId = InvoiceLine.TrackId GROUP BY Genre.GenreId, Genre.Name ORDER BY units_sold DESC, Genre.Name LIMIT 5\",\n      \"reasoning\": \"Rank genres by purchased quantities, ordering ties by genre name.\",\n      \"needs_clarification\": false,\n      \"clarifying_question\": null\n    }\n  },\n  \"model_calls\": 1\n}"
      },
      {
        "step": 112,
        "title": "Pending recent sales",
        "method": "CLI",
        "url": "cat a03.json",
        "status": "Exit 0",
        "type": "file · JSON",
        "body": "{\n  \"version\": 1,\n  \"original_question\": \"How are recent sales doing?\",\n  \"effective_question\": \"How are recent sales doing?\",\n  \"history\": [],\n  \"status\": \"pending\",\n  \"clarification\": {\n    \"kind\": \"choice\",\n    \"rule_id\": \"recent_sales\",\n    \"question\": \"What period and metric should I use: last 30 dataset days revenue, or another interval or invoice count?\",\n    \"options\": [\n      {\n        \"id\": \"revenue_30\",\n        \"label\": \"Line revenue (cents), last 30 dataset days\"\n      },\n      {\n        \"id\": \"count_30\",\n        \"label\": \"Invoice count, last 30 dataset days\"\n      },\n      {\n        \"id\": \"revenue_90\",\n        \"label\": \"Line revenue (cents), last 90 dataset days\"\n      },\n      {\n        \"id\": \"count_90\",\n        \"label\": \"Invoice count, last 90 dataset days\"\n      }\n    ]\n  },\n  \"generation\": null,\n  \"model_calls\": 0\n}"
      },
      {
        "step": 113,
        "title": "Resumed recent sales",
        "method": "CLI",
        "url": "uv run --locked sql-clarify resume chinook.db a03.json --choice revenue_30",
        "status": "Exit 0",
        "type": "stdout · JSON",
        "body": "{\n  \"version\": 1,\n  \"original_question\": \"How are recent sales doing?\",\n  \"effective_question\": \"What was line revenue in cents during the last 30 dataset days, including the latest date?\",\n  \"history\": [\n    {\n      \"asked\": \"What period and metric should I use: last 30 dataset days revenue, or another interval or invoice count?\",\n      \"answer\": \"revenue_30\",\n      \"resolved_question\": \"What was line revenue in cents during the last 30 dataset days, including the latest date?\"\n    }\n  ],\n  \"status\": \"draft\",\n  \"clarification\": null,\n  \"generation\": {\n    \"mode\": \"SCRIPTED_CLARIFICATION\",\n    \"status\": \"draft\",\n    \"selected_tables\": [\n      \"Invoice\",\n      \"InvoiceLine\"\n    ],\n    \"attempts\": 1,\n    \"draft\": {\n      \"sql\": \"SELECT SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity) AS revenue_cents FROM Invoice JOIN InvoiceLine ON Invoice.InvoiceId = InvoiceLine.InvoiceId WHERE date(Invoice.InvoiceDate) > date('2025-12-22', '-30 days') AND date(Invoice.InvoiceDate) <= date('2025-12-22')\",\n      \"reasoning\": \"Use the last 30 dataset days ending 2025-12-22 for revenue_cents.\",\n      \"needs_clarification\": false,\n      \"clarifying_question\": null\n    }\n  },\n  \"model_calls\": 1\n}"
      }
    ],
    "tests": {
      "command": "uv run --locked pytest -q",
      "total": 43,
      "failures": 0,
      "errors": 0,
      "result": "43 passed",
      "step": 115
    },
    "note": "Recognized ambiguity rules are curated, not a general language classifier. Unrecognized questions can fall back to previous generator clarification or fail. The default fixture provides scripted SQL, not model inference. Optional live inference is untested. Saved JSON is caller-managed, not authenticated session storage. Do not execute drafts until AST and access validation."
  },
  "review": {
    "id": 117,
    "title": "Learning and confidence checklist",
    "description": "Check only skills you can explain and reproduce independently. This is self-assessment, not measured mastery.",
    "items": [
      {
        "id": "deps",
        "label": "I can install and reuse the previous real generator and glossary.",
        "step": 11
      },
      {
        "id": "rule",
        "label": "I can define distinct metrics for best customers.",
        "step": 19
      },
      {
        "id": "genres",
        "label": "I can distinguish catalog count from tracks sold.",
        "step": 20
      },
      {
        "id": "recent",
        "label": "I can clarify metric and period for recent sales.",
        "step": 22
      },
      {
        "id": "compare",
        "label": "I can ask which revenue comparison period is intended.",
        "step": 23
      },
      {
        "id": "state",
        "label": "I can preserve original and effective questions in typed state.",
        "step": 34
      },
      {
        "id": "history",
        "label": "I can validate the continuity of recorded answers.",
        "step": 37
      },
      {
        "id": "branch",
        "label": "I can prevent SQL drafts in pending state.",
        "step": 39
      },
      {
        "id": "load",
        "label": "I can validate bounded saved JSON.",
        "step": 41
      },
      {
        "id": "pause",
        "label": "I can pause before calling the actual generator.",
        "step": 47
      },
      {
        "id": "resume",
        "label": "I can validate the selected choice against the current rule.",
        "step": 51
      },
      {
        "id": "restatement",
        "label": "I can handle an explicit complete restatement.",
        "step": 52
      },
      {
        "id": "fixture",
        "label": "I can distinguish scripted resolution from live inference.",
        "step": 61
      },
      {
        "id": "trace",
        "label": "I can verify no generated SQL execution through SQLite traces.",
        "step": 98
      },
      {
        "id": "test",
        "label": "I can run the installed regression suite and inspect its output.",
        "step": 115
      }
    ]
  }
};
