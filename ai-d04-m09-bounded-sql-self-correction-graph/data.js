globalThis.MINI_PROJECT = {
  "title": "Bounded SQL Self-Correction Graph",
  "projectId": "ai-d04-m09-bounded-sql-self-correction-graph",
  "stack": "Python 3.12 · LangGraph 0.6.11 · SQLite · uv · pytest",
  "files": [
    "pyproject.toml",
    "src/sql_correction/__init__.py",
    "src/sql_correction/state.py",
    "src/sql_correction/feedback.py",
    "src/sql_correction/budget.py",
    "src/sql_correction/nodes.py",
    "src/sql_correction/graph.py",
    "src/sql_correction/fixture.py",
    "src/sql_correction/cli.py",
    "tests/test_graph.py"
  ],
  "intro": {
    "id": 0,
    "title": "Introduction — bounded repair without bypassing SQL safety",
    "phase": "Before you write code",
    "path": null,
    "snapshot": null,
    "highlight": [],
    "goal": "Build a bounded real graph that repairs SQL through the same authorization boundary.",
    "mentor": [
      "Build a real LangGraph workflow for an analytics agent that repairs failed SQL safely. Resolve ambiguity before generation, link the trusted schema once, generate a typed SQL draft, validate every candidate and execute only approved SQL through the earlier read-only executor. Feed fixed sanitized failure guidance into the next generation, stop after at most three attempts and report actual outcomes without exposing rejected SQL.",
      "Complete Day 04 schema linking, generation, clarification, validation and execution (D04-M04–M08), and understand D03-M09's bounded LangGraph patterns. Use Python 3.12, uv 0.13.15, LangGraph 0.6.11 and Bash/Git Bash. Run with the trusted official local Chinook database and required SQLite configuration. The browser is a static learning replay; real graph and database execution happen locally. Fixture providers do not perform live inference; optional local Ollama mode is not live-model verified."
    ],
    "check": "Why must every new SQL draft pass the validator even after a previous attempt was approved?",
    "links": [],
    "command": null,
    "output": null,
    "overview": {
      "headline": "Bounded SQL Self-Correction Graph",
      "description": "Build a real LangGraph workflow for an analytics agent that repairs failed SQL safely. Resolve ambiguity before generation, link the trusted schema once, generate a typed SQL draft, validate every candidate and execute only approved SQL through the earlier read-only executor. Feed fixed sanitized failure guidance into the next generation, stop after at most three attempts and report actual outcomes without exposing rejected SQL.",
      "flow": [
        {
          "label": "Clarify and link",
          "detail": "Resolve explicit choice · fixed trusted tables"
        },
        {
          "label": "Generate draft",
          "detail": "One charged provider attempt · maximum 3"
        },
        {
          "label": "Validate and execute",
          "detail": "M07 exact policy → M08 guarded real SQLite"
        },
        {
          "label": "Repair or finish",
          "detail": "Fixed feedback → fresh draft, or result / controlled failure"
        }
      ],
      "examples": [
        {
          "request": "Invented column → repaired count",
          "status": "OK · 2 attempts",
          "body": "Actual result: customer_count = 59"
        },
        {
          "request": "Permanent invented column",
          "status": "FAILED · 3 attempts",
          "body": "No SQL executed; last safe SQL is null."
        },
        {
          "request": "Who are our best customers?",
          "status": "CLARIFICATION · 0 attempts",
          "body": "Choose highest line revenue or most invoices."
        }
      ],
      "prerequisites": "Complete Day 04 schema linking, generation, clarification, validation and execution (D04-M04–M08), and understand D03-M09's bounded LangGraph patterns. Use Python 3.12, uv 0.13.15, LangGraph 0.6.11 and Bash/Git Bash. Run with the trusted official local Chinook database and required SQLite configuration. The browser is a static learning replay; real graph and database execution happen locally. Fixture providers do not perform live inference; optional local Ollama mode is not live-model verified.",
      "roadmap": [
        "Install the actual graph framework and prior SQL packages.",
        "Define typed graph state, attempt budget and redacted feedback.",
        "Resolve known clarification and select a fixed trusted schema.",
        "Generate, validate, execute and route bounded repairs.",
        "Compile explicit LangGraph transitions and expose the CLI.",
        "Verify actual graph paths, timeout repair, exhaustion and unchanged data."
      ],
      "concepts": [
        {
          "name": "StateGraph",
          "description": "A real directed workflow of Python nodes with a shared typed state."
        },
        {
          "name": "Conditional edge",
          "description": "A trusted application decision routes to one of the declared next nodes."
        },
        {
          "name": "Generation attempt",
          "description": "One dispatch to the provider, charged before sending even if its reply is malformed."
        },
        {
          "name": "Repair feedback",
          "description": "A short fixed error category and hint, never raw SQL or database exceptions."
        },
        {
          "name": "Safe preview",
          "description": "Redacted SQL from a previously approved execution attempt; not executable."
        },
        {
          "name": "Recursion limit",
          "description": "A second independent cap on graph transitions, separate from the three generation attempts."
        }
      ],
      "metadata": [
        [
          "Difficulty",
          "Beginner · AI Day 04",
          "After SQL guardrail foundations."
        ],
        [
          "Programming language",
          "Python 3.12",
          "Typed graph state and actual upstream APIs."
        ],
        [
          "Framework",
          "LangGraph 0.6.11",
          "Actual StateGraph, conditional edges and recursion guard."
        ],
        [
          "Database",
          "Chinook v1.4.5 · SQLite",
          "Trusted pinned local data, read-only executor."
        ],
        [
          "Build tool",
          "uv 0.13.15 + setuptools 80.9.0",
          "Reproducible locked installation."
        ],
        [
          "Model provider",
          "Scripted by default · optional Ollama",
          "Repeatable reply sequences; live inference not verified."
        ],
        [
          "Interface",
          "CLI · JSON / Python API",
          "Trace, controlled status and actual bounded results."
        ],
        [
          "Testing",
          "pytest 8.3.5",
          "53 automated checks including earlier 20 fixtures."
        ]
      ]
    }
  },
  "steps": [
    {
      "id": 1,
      "title": "Locate the repository",
      "phase": "Package foundation",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Locate the repository",
      "mentor": [
        "Start inside the shared repository before creating the next independent application. Our graph will install the actual earlier SQL packages and reuse their tested safety boundaries."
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
      "title": "Create the correction project",
      "phase": "Package foundation",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the correction project",
      "mentor": [
        "Create a dedicated application directory for the correction workflow. Keep schema linking, SQL generation, clarification, validation and read only execution in their own earlier packages."
      ],
      "check": "What does this project add to the existing executor?",
      "links": [],
      "command": "mkdir -p ai-d04-m09-bounded-sql-self-correction-graph/project",
      "output": "Expected: new project folder created.",
      "focus": null,
      "eventId": "step:2"
    },
    {
      "id": 3,
      "title": "Enter the project directory",
      "phase": "Package foundation",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Enter the project directory",
      "mentor": [
        "Enter the new application before creating configuration and files. Commands later install the pinned graph framework and run the workflow against the existing Chinook fixture."
      ],
      "check": "Where will the local package environment live?",
      "links": [],
      "command": "cd ai-d04-m09-bounded-sql-self-correction-graph/project",
      "output": "Expected: inside the correction application.",
      "focus": null,
      "eventId": "step:3"
    },
    {
      "id": 4,
      "title": "Check Python",
      "phase": "Package foundation",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Check Python",
      "mentor": [
        "Confirm that the interpreter matches the previous SQL pipeline. The project uses Python typed records and the same SQLite connection safeguards from the tested executor."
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
      "title": "Check uv",
      "phase": "Package foundation",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Check uv",
      "mentor": [
        "Confirm the package manager before describing dependencies. Its lockfile will resolve the graph framework and local SQL packages together in a repeatable environment."
      ],
      "check": "What makes dependency installation reproducible?",
      "links": [],
      "command": "uv --version",
      "output": "Expected: uv 0.13.15.",
      "focus": null,
      "eventId": "step:5"
    },
    {
      "id": 6,
      "title": "Create the package directory",
      "phase": "Package foundation",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the package directory",
      "mentor": [
        "Create the Python package directory for state, feedback, nodes and orchestration. Each module will implement a small responsibility so the actual graph remains understandable."
      ],
      "check": "Why use separate modules for graph nodes and state?",
      "links": [],
      "command": "mkdir -p src/sql_correction",
      "output": "Expected: src/sql_correction created.",
      "focus": null,
      "eventId": "step:6"
    },
    {
      "id": 7,
      "title": "Create the test directory",
      "phase": "Package foundation",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the test directory",
      "mentor": [
        "Create the test folder before implementing the workflow. Actual regression tests will run deterministic provider replies through LangGraph, the validator and the existing database executor."
      ],
      "check": "Will fixtures replace SQLite execution in the tests?",
      "links": [],
      "command": "mkdir -p tests",
      "output": "Expected: tests created.",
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
        "Create an empty project configuration before pinning the build backend. The new package will be installable and expose a console command for repeatable graph runs."
      ],
      "check": "What file declares Python package dependencies?",
      "links": [],
      "command": "touch pyproject.toml",
      "output": "Expected: empty pyproject.toml created.",
      "focus": null,
      "eventId": "file:pyproject.toml"
    },
    {
      "id": 9,
      "title": "Pin the build backend",
      "phase": "Package foundation",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n",
      "highlight": [
        [
          1,
          3
        ]
      ],
      "goal": "Pin the build backend",
      "mentor": [
        "Use the same setuptools build backend as the previous projects. Pin its version so uv can build the package consistently from the authored source."
      ],
      "check": "Which backend builds the package?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:9"
    },
    {
      "id": 10,
      "title": "Pin LangGraph and existing SQL packages",
      "phase": "Package foundation",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"sql-correction\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"langgraph==0.6.11\", \"sql-executor==0.1.0\", \"sql-validator==0.1.0\",\n    \"chinook-gold==0.1.0\", \"sql-clarify==0.1.0\", \"sql-draft==0.1.0\", \"schema-link==0.1.0\",\n]\n",
      "highlight": [
        [
          5,
          12
        ]
      ],
      "goal": "Pin LangGraph and existing SQL packages",
      "mentor": [
        "Declare an independent package and pin the real graph framework used by Day 03. Keep the prior executor and validator available as installed dependencies."
      ],
      "check": "Which library compiles our state graph?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:10"
    },
    {
      "id": 11,
      "title": "Locate the actual upstream packages",
      "phase": "Package foundation",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"sql-correction\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"langgraph==0.6.11\", \"sql-executor==0.1.0\", \"sql-validator==0.1.0\",\n    \"chinook-gold==0.1.0\", \"sql-clarify==0.1.0\", \"sql-draft==0.1.0\", \"schema-link==0.1.0\",\n]\n\n[tool.uv.sources]\nsql-executor = { path = \"../../ai-d04-m08-read-only-sql-executor-with-timeout/project\" }\nsql-validator = { path = \"../../ai-d04-m07-sql-ast-and-data-access-validator/project\" }\nsql-clarify = { path = \"../../ai-d04-m06-ambiguous-question-clarification/project\" }\nsql-draft = { path = \"../../ai-d04-m05-text-to-sql-generator/project\" }\nschema-link = { path = \"../../ai-d04-m04-schema-linking/project\" }\n",
      "highlight": [
        [
          14,
          19
        ]
      ],
      "goal": "Locate the actual upstream packages",
      "mentor": [
        "Map named dependencies to their existing relative repository paths. The graph imports real earlier implementations instead of introducing a new validator or copying their SQL policy."
      ],
      "check": "Why use local package source paths?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:11"
    },
    {
      "id": 12,
      "title": "Resolve the remaining local dependencies",
      "phase": "Package foundation",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"sql-correction\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"langgraph==0.6.11\", \"sql-executor==0.1.0\", \"sql-validator==0.1.0\",\n    \"chinook-gold==0.1.0\", \"sql-clarify==0.1.0\", \"sql-draft==0.1.0\", \"schema-link==0.1.0\",\n]\n\n[tool.uv.sources]\nsql-executor = { path = \"../../ai-d04-m08-read-only-sql-executor-with-timeout/project\" }\nsql-validator = { path = \"../../ai-d04-m07-sql-ast-and-data-access-validator/project\" }\nsql-clarify = { path = \"../../ai-d04-m06-ambiguous-question-clarification/project\" }\nsql-draft = { path = \"../../ai-d04-m05-text-to-sql-generator/project\" }\nschema-link = { path = \"../../ai-d04-m04-schema-linking/project\" }\nbusiness-glossary = { path = \"../../ai-d04-m03-business-glossary/project\" }\nchinook-gold = { path = \"../../ai-d04-m02-chinook-gold-dataset/project\" }\nstore-sql = { path = \"../../ai-d04-m01-sql-query-fundamentals/project\" }\nstructured-output-generator = { path = \"../../ai-d01-m02-structured-output-generator/project\" }\nprompt-controls = { path = \"../../ai-d01-m26-model-messages-and-prompts/project\" }\n",
      "highlight": [
        [
          20,
          24
        ]
      ],
      "goal": "Resolve the remaining local dependencies",
      "mentor": [
        "Include the transitive local source paths required by the earlier packages. This preserves their shared prompt contracts, glossary, official database and original SQL examples."
      ],
      "check": "Which dependency contains business metric definitions?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:12"
    },
    {
      "id": 13,
      "title": "Register the graph command and test dependency",
      "phase": "Package foundation",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"sql-correction\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"langgraph==0.6.11\", \"sql-executor==0.1.0\", \"sql-validator==0.1.0\",\n    \"chinook-gold==0.1.0\", \"sql-clarify==0.1.0\", \"sql-draft==0.1.0\", \"schema-link==0.1.0\",\n]\n\n[tool.uv.sources]\nsql-executor = { path = \"../../ai-d04-m08-read-only-sql-executor-with-timeout/project\" }\nsql-validator = { path = \"../../ai-d04-m07-sql-ast-and-data-access-validator/project\" }\nsql-clarify = { path = \"../../ai-d04-m06-ambiguous-question-clarification/project\" }\nsql-draft = { path = \"../../ai-d04-m05-text-to-sql-generator/project\" }\nschema-link = { path = \"../../ai-d04-m04-schema-linking/project\" }\nbusiness-glossary = { path = \"../../ai-d04-m03-business-glossary/project\" }\nchinook-gold = { path = \"../../ai-d04-m02-chinook-gold-dataset/project\" }\nstore-sql = { path = \"../../ai-d04-m01-sql-query-fundamentals/project\" }\nstructured-output-generator = { path = \"../../ai-d01-m02-structured-output-generator/project\" }\nprompt-controls = { path = \"../../ai-d01-m26-model-messages-and-prompts/project\" }\n\n[project.scripts]\nsql-correction = \"sql_correction.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]\n",
      "highlight": [
        [
          26,
          33
        ]
      ],
      "goal": "Register the graph command and test dependency",
      "mentor": [
        "Expose a console command for running the graph from a shell. Configure package discovery and pin the test framework before adding the importable application."
      ],
      "check": "What command will launch the completed workflow?",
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
      "path": "src/sql_correction/__init__.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the package initializer",
      "mentor": [
        "Create the package initializer so Python can import the new workflow modules. This is the same small independent package layout used by the earlier executor."
      ],
      "check": "Why create an initializer first?",
      "links": [],
      "command": "touch src/sql_correction/__init__.py",
      "output": "Expected: empty src/sql_correction/__init__.py created.",
      "focus": null,
      "eventId": "file:src/sql_correction/__init__.py"
    },
    {
      "id": 15,
      "title": "Expose the package version",
      "phase": "Package foundation",
      "path": "src/sql_correction/__init__.py",
      "snapshot": "__version__ = \"0.1.0\"\n",
      "highlight": [
        [
          1,
          1
        ]
      ],
      "goal": "Expose the package version",
      "mentor": [
        "Declare the version matching project metadata before implementing state. The previous packages remain unchanged and can identify this correction component as a separate distribution."
      ],
      "check": "What is the first package version?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:15"
    },
    {
      "id": 16,
      "title": "Create graph state contracts",
      "phase": "Bounded state and feedback",
      "path": "src/sql_correction/state.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create graph state contracts",
      "mentor": [
        "Define a data contract before implementing graph nodes. State will carry the trusted context, attempt decisions, final result and ordered trace rather than loose model messages."
      ],
      "check": "What is graph state?",
      "links": [],
      "command": "touch src/sql_correction/state.py",
      "output": "Expected: empty src/sql_correction/state.py created.",
      "focus": null,
      "eventId": "file:src/sql_correction/state.py"
    },
    {
      "id": 17,
      "title": "Import typed records and an append reducer",
      "phase": "Bounded state and feedback",
      "path": "src/sql_correction/state.py",
      "snapshot": "from dataclasses import dataclass\nfrom operator import add\nfrom typing import Annotated, TypedDict\n\nfrom sql_draft.generator import Generation\nfrom sql_validator.contract import Validation\nfrom sql_executor.contract import Execution\n",
      "highlight": [
        [
          1,
          7
        ]
      ],
      "goal": "Import typed records and an append reducer",
      "mentor": [
        "Import types for state and the actual upstream approval and execution records. LangGraph uses an annotated reducer to append trace entries instead of overwriting them."
      ],
      "check": "Why use an append reducer for trace?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:17"
    },
    {
      "id": 18,
      "title": "Define fixed generation and graph step limits",
      "phase": "Bounded state and feedback",
      "path": "src/sql_correction/state.py",
      "snapshot": "from dataclasses import dataclass\nfrom operator import add\nfrom typing import Annotated, TypedDict\n\nfrom sql_draft.generator import Generation\nfrom sql_validator.contract import Validation\nfrom sql_executor.contract import Execution\n\nMAX_ATTEMPTS = 3\nRECURSION_LIMIT = 16\n",
      "highlight": [
        [
          9,
          10
        ]
      ],
      "goal": "Define fixed generation and graph step limits",
      "mentor": [
        "Set the trusted generation ceiling separately from a graph recursion limit. The recursion limit is a backup bound on node transitions, not a model retry allowance."
      ],
      "check": "How many generation attempts are permitted in one run?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:18"
    },
    {
      "id": 19,
      "title": "Define a compact trace event",
      "phase": "Bounded state and feedback",
      "path": "src/sql_correction/state.py",
      "snapshot": "from dataclasses import dataclass\nfrom operator import add\nfrom typing import Annotated, TypedDict\n\nfrom sql_draft.generator import Generation\nfrom sql_validator.contract import Validation\nfrom sql_executor.contract import Execution\n\nMAX_ATTEMPTS = 3\nRECURSION_LIMIT = 16\n\n\n@dataclass(frozen=True)\nclass Trace:\n    node: str\n    outcome: str\n    attempts: int\n",
      "highlight": [
        [
          13,
          17
        ]
      ],
      "goal": "Define a compact trace event",
      "mentor": [
        "Record the actual completed node, stable outcome and cumulative attempted generation count. Trace events exclude rejected SQL, model reasoning, raw errors and original questions."
      ],
      "check": "What does a trace event capture?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:19"
    },
    {
      "id": 20,
      "title": "Carry the question and trusted context",
      "phase": "Bounded state and feedback",
      "path": "src/sql_correction/state.py",
      "snapshot": "from dataclasses import dataclass\nfrom operator import add\nfrom typing import Annotated, TypedDict\n\nfrom sql_draft.generator import Generation\nfrom sql_validator.contract import Validation\nfrom sql_executor.contract import Execution\n\nMAX_ATTEMPTS = 3\nRECURSION_LIMIT = 16\n\n\n@dataclass(frozen=True)\nclass Trace:\n    node: str\n    outcome: str\n    attempts: int\n\n\nclass State(TypedDict):\n    original: str\n    question: str\n    context: dict\n    selected_tables: tuple[str, ...]\n    clarification: dict | None\n",
      "highlight": [
        [
          20,
          25
        ]
      ],
      "goal": "Carry the question and trusted context",
      "mentor": [
        "Define the first graph state fields so the original question stays separate from an explicitly resolved question. Selected tables come only from the real schema linker."
      ],
      "check": "Can generated SQL change selected_tables?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:20"
    },
    {
      "id": 21,
      "title": "Keep draft approval and result separate",
      "phase": "Bounded state and feedback",
      "path": "src/sql_correction/state.py",
      "snapshot": "from dataclasses import dataclass\nfrom operator import add\nfrom typing import Annotated, TypedDict\n\nfrom sql_draft.generator import Generation\nfrom sql_validator.contract import Validation\nfrom sql_executor.contract import Execution\n\nMAX_ATTEMPTS = 3\nRECURSION_LIMIT = 16\n\n\n@dataclass(frozen=True)\nclass Trace:\n    node: str\n    outcome: str\n    attempts: int\n\n\nclass State(TypedDict):\n    original: str\n    question: str\n    context: dict\n    selected_tables: tuple[str, ...]\n    clarification: dict | None\n    draft: Generation | None\n    approval: Validation | None\n    result: Execution | None\n    feedback: str | None\n    last_safe_sql: str | None\n    last_safe_attempt: int | None\n",
      "highlight": [
        [
          26,
          31
        ]
      ],
      "goal": "Keep draft approval and result separate",
      "mentor": [
        "Store a generation separately from its approval and executed result. A new draft clears prior approval so a later retry cannot accidentally reuse an outdated authorization."
      ],
      "check": "Why separate a generation and validation record?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:21"
    },
    {
      "id": 22,
      "title": "Declare routing and accumulated trace fields",
      "phase": "Bounded state and feedback",
      "path": "src/sql_correction/state.py",
      "snapshot": "from dataclasses import dataclass\nfrom operator import add\nfrom typing import Annotated, TypedDict\n\nfrom sql_draft.generator import Generation\nfrom sql_validator.contract import Validation\nfrom sql_executor.contract import Execution\n\nMAX_ATTEMPTS = 3\nRECURSION_LIMIT = 16\n\n\n@dataclass(frozen=True)\nclass Trace:\n    node: str\n    outcome: str\n    attempts: int\n\n\nclass State(TypedDict):\n    original: str\n    question: str\n    context: dict\n    selected_tables: tuple[str, ...]\n    clarification: dict | None\n    draft: Generation | None\n    approval: Validation | None\n    result: Execution | None\n    feedback: str | None\n    last_safe_sql: str | None\n    last_safe_attempt: int | None\n    status: str\n    reason: str\n    next_node: str\n    trace: Annotated[list[Trace], add]\n",
      "highlight": [
        [
          32,
          35
        ]
      ],
      "goal": "Declare routing and accumulated trace fields",
      "mentor": [
        "Record workflow status, reason and the next graph node explicitly. An annotated list reducer appends each trace event in order as LangGraph merges node updates."
      ],
      "check": "What does Annotated with add do here?",
      "links": [
        19
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:22"
    },
    {
      "id": 23,
      "title": "Initialize an unapproved graph run",
      "phase": "Bounded state and feedback",
      "path": "src/sql_correction/state.py",
      "snapshot": "from dataclasses import dataclass\nfrom operator import add\nfrom typing import Annotated, TypedDict\n\nfrom sql_draft.generator import Generation\nfrom sql_validator.contract import Validation\nfrom sql_executor.contract import Execution\n\nMAX_ATTEMPTS = 3\nRECURSION_LIMIT = 16\n\n\n@dataclass(frozen=True)\nclass Trace:\n    node: str\n    outcome: str\n    attempts: int\n\n\nclass State(TypedDict):\n    original: str\n    question: str\n    context: dict\n    selected_tables: tuple[str, ...]\n    clarification: dict | None\n    draft: Generation | None\n    approval: Validation | None\n    result: Execution | None\n    feedback: str | None\n    last_safe_sql: str | None\n    last_safe_attempt: int | None\n    status: str\n    reason: str\n    next_node: str\n    trace: Annotated[list[Trace], add]\n\n\ndef initial(question: str) -> State:\n    return dict(original=question, question=question, context={}, selected_tables=(),\n                clarification=None, draft=None, approval=None, result=None,\n                feedback=None, last_safe_sql=None, last_safe_attempt=None,\n                status=\"pending\", reason=\"pending\", next_node=\"clarify\", trace=[])\n",
      "highlight": [
        [
          38,
          42
        ]
      ],
      "goal": "Initialize an unapproved graph run",
      "mentor": [
        "Construct state with no draft, approval, result or feedback. A trusted counter will be kept outside model controlled data, and initial routing starts at clarification."
      ],
      "check": "What is initially authorized for execution?",
      "links": [
        21
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:23"
    },
    {
      "id": 24,
      "title": "Create the sanitized feedback boundary",
      "phase": "Bounded state and feedback",
      "path": "src/sql_correction/feedback.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the sanitized feedback boundary",
      "mentor": [
        "Create a small module that converts known error categories into fixed repair hints. It will prevent raw database messages, rejected drafts and model commentary from leaking into retry prompts."
      ],
      "check": "Why sanitize errors before retrying?",
      "links": [],
      "command": "touch src/sql_correction/feedback.py",
      "output": "Expected: empty src/sql_correction/feedback.py created.",
      "focus": null,
      "eventId": "file:src/sql_correction/feedback.py"
    },
    {
      "id": 25,
      "title": "Import the real prompt and AST helpers",
      "phase": "Bounded state and feedback",
      "path": "src/sql_correction/feedback.py",
      "snapshot": "import json\n\nfrom sqlglot import exp, parse_one\nfrom schema_link.policy import ALLOWED\nfrom sql_draft.prompt import MAX_MESSAGE_BYTES, build_messages\nfrom sql_validator.contract import Validation\n",
      "highlight": [
        [
          1,
          6
        ]
      ],
      "goal": "Import the real prompt and AST helpers",
      "mentor": [
        "Reuse the actual prior generator's grounded message builder and the validator's approved schema policy. SQLGlot will transform an approved query into a safe preview."
      ],
      "check": "Which prior module constructs the grounded prompt?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:25"
    },
    {
      "id": 26,
      "title": "Define fixed repair hints for invalid SQL",
      "phase": "Bounded state and feedback",
      "path": "src/sql_correction/feedback.py",
      "snapshot": "import json\n\nfrom sqlglot import exp, parse_one\nfrom schema_link.policy import ALLOWED\nfrom sql_draft.prompt import MAX_MESSAGE_BYTES, build_messages\nfrom sql_validator.contract import Validation\n\nHINTS = {\n    \"COLUMN\": \"Use only listed columns; qualify each with its source.\",\n    \"TABLE\": \"Use only the selected tables and listed joins.\",\n    \"SYNTAX\": \"Use a simpler supported SQLite SELECT.\",\n    \"JOIN\": \"Use explicit approved JOIN keys and ON conditions.\",\n    \"DRAFT_INVALID\": \"Return a complete JSON object matching the supplied draft schema.\",\n",
      "highlight": [
        [
          8,
          13
        ]
      ],
      "goal": "Define fixed repair hints for invalid SQL",
      "mentor": [
        "Map common validator outcomes to short fixed hints. These hints describe how to generate a different query without echoing the rejected statement or widening data access."
      ],
      "check": "How will a COLUMN denial guide the next attempt?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:26"
    },
    {
      "id": 27,
      "title": "Define safe database repair guidance",
      "phase": "Bounded state and feedback",
      "path": "src/sql_correction/feedback.py",
      "snapshot": "import json\n\nfrom sqlglot import exp, parse_one\nfrom schema_link.policy import ALLOWED\nfrom sql_draft.prompt import MAX_MESSAGE_BYTES, build_messages\nfrom sql_validator.contract import Validation\n\nHINTS = {\n    \"COLUMN\": \"Use only listed columns; qualify each with its source.\",\n    \"TABLE\": \"Use only the selected tables and listed joins.\",\n    \"SYNTAX\": \"Use a simpler supported SQLite SELECT.\",\n    \"JOIN\": \"Use explicit approved JOIN keys and ON conditions.\",\n    \"DRAFT_INVALID\": \"Return a complete JSON object matching the supplied draft schema.\",\n    \"DATABASE\": \"Simplify expressions and use supported SQLite aggregate semantics.\",\n    \"TIMEOUT\": \"Reduce costly joins and intermediate work; preserve the metric.\",\n    \"RESULT_SIZE\": \"Return smaller explicit projections without changing the metric.\",\n    \"RESULT_LIMIT\": \"Use a supported bounded result.\",\n    \"VALIDATION\": \"Use a single supported SELECT with approved columns and functions.\",\n}\n",
      "highlight": [
        [
          14,
          19
        ]
      ],
      "goal": "Define safe database repair guidance",
      "mentor": [
        "Add controlled hints for database execution and resource outcomes. Only errors in this fixed map can trigger regeneration, while authorization or configuration faults terminate safely."
      ],
      "check": "Does a database timeout grant broader access?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:27"
    },
    {
      "id": 28,
      "title": "Normalize remaining validator denial categories",
      "phase": "Bounded state and feedback",
      "path": "src/sql_correction/feedback.py",
      "snapshot": "import json\n\nfrom sqlglot import exp, parse_one\nfrom schema_link.policy import ALLOWED\nfrom sql_draft.prompt import MAX_MESSAGE_BYTES, build_messages\nfrom sql_validator.contract import Validation\n\nHINTS = {\n    \"COLUMN\": \"Use only listed columns; qualify each with its source.\",\n    \"TABLE\": \"Use only the selected tables and listed joins.\",\n    \"SYNTAX\": \"Use a simpler supported SQLite SELECT.\",\n    \"JOIN\": \"Use explicit approved JOIN keys and ON conditions.\",\n    \"DRAFT_INVALID\": \"Return a complete JSON object matching the supplied draft schema.\",\n    \"DATABASE\": \"Simplify expressions and use supported SQLite aggregate semantics.\",\n    \"TIMEOUT\": \"Reduce costly joins and intermediate work; preserve the metric.\",\n    \"RESULT_SIZE\": \"Return smaller explicit projections without changing the metric.\",\n    \"RESULT_LIMIT\": \"Use a supported bounded result.\",\n    \"VALIDATION\": \"Use a single supported SELECT with approved columns and functions.\",\n}\n\nOTHER_VALIDATION = frozenset({\n    \"ACCESS\", \"COMMENT\", \"COMPLEXITY\", \"CTE\", \"IDENTIFIER\",\n    \"INPUT\", \"LIMIT\", \"REWRITE\", \"STATEMENT\", \"UNSUPPORTED\", \"WILDCARD\",\n})\n\n\ndef validation_feedback(code: str) -> str | None:\n    return code if code in HINTS else \"VALIDATION\" if code in OTHER_VALIDATION else None\n",
      "highlight": [
        [
          21,
          28
        ]
      ],
      "goal": "Normalize remaining validator denial categories",
      "mentor": [
        "Map the remaining known validator codes to one generic safe hint; do not treat policy or pending clarification as a retryable syntax mistake. Unknown codes stop."
      ],
      "check": "Why exclude POLICY and PENDING from repair categories?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:28"
    },
    {
      "id": 29,
      "title": "Build the next prompt without raw failed SQL",
      "phase": "Bounded state and feedback",
      "path": "src/sql_correction/feedback.py",
      "snapshot": "import json\n\nfrom sqlglot import exp, parse_one\nfrom schema_link.policy import ALLOWED\nfrom sql_draft.prompt import MAX_MESSAGE_BYTES, build_messages\nfrom sql_validator.contract import Validation\n\nHINTS = {\n    \"COLUMN\": \"Use only listed columns; qualify each with its source.\",\n    \"TABLE\": \"Use only the selected tables and listed joins.\",\n    \"SYNTAX\": \"Use a simpler supported SQLite SELECT.\",\n    \"JOIN\": \"Use explicit approved JOIN keys and ON conditions.\",\n    \"DRAFT_INVALID\": \"Return a complete JSON object matching the supplied draft schema.\",\n    \"DATABASE\": \"Simplify expressions and use supported SQLite aggregate semantics.\",\n    \"TIMEOUT\": \"Reduce costly joins and intermediate work; preserve the metric.\",\n    \"RESULT_SIZE\": \"Return smaller explicit projections without changing the metric.\",\n    \"RESULT_LIMIT\": \"Use a supported bounded result.\",\n    \"VALIDATION\": \"Use a single supported SELECT with approved columns and functions.\",\n}\n\nOTHER_VALIDATION = frozenset({\n    \"ACCESS\", \"COMMENT\", \"COMPLEXITY\", \"CTE\", \"IDENTIFIER\",\n    \"INPUT\", \"LIMIT\", \"REWRITE\", \"STATEMENT\", \"UNSUPPORTED\", \"WILDCARD\",\n})\n\n\ndef validation_feedback(code: str) -> str | None:\n    return code if code in HINTS else \"VALIDATION\" if code in OTHER_VALIDATION else None\n\n\ndef messages_for(question: str, context: dict, feedback: str | None):\n    messages = build_messages(question, context)\n    if feedback is not None:\n        data = json.loads(messages[-1][\"content\"])\n        data[\"repair\"] = {\"code\": feedback, \"hint\": HINTS[feedback]}\n        messages[-1][\"content\"] = json.dumps(data, ensure_ascii=True)\n",
      "highlight": [
        [
          31,
          36
        ]
      ],
      "goal": "Build the next prompt without raw failed SQL",
      "mentor": [
        "Rebuild the original grounded messages using the fixed resolved question and linked schema. Add a fixed controlled hint as data only when a prior attempt failed."
      ],
      "check": "What original inputs stay unchanged during a retry?",
      "links": [
        26
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:29"
    },
    {
      "id": 30,
      "title": "Keep repair prompts within the original size budget",
      "phase": "Bounded state and feedback",
      "path": "src/sql_correction/feedback.py",
      "snapshot": "import json\n\nfrom sqlglot import exp, parse_one\nfrom schema_link.policy import ALLOWED\nfrom sql_draft.prompt import MAX_MESSAGE_BYTES, build_messages\nfrom sql_validator.contract import Validation\n\nHINTS = {\n    \"COLUMN\": \"Use only listed columns; qualify each with its source.\",\n    \"TABLE\": \"Use only the selected tables and listed joins.\",\n    \"SYNTAX\": \"Use a simpler supported SQLite SELECT.\",\n    \"JOIN\": \"Use explicit approved JOIN keys and ON conditions.\",\n    \"DRAFT_INVALID\": \"Return a complete JSON object matching the supplied draft schema.\",\n    \"DATABASE\": \"Simplify expressions and use supported SQLite aggregate semantics.\",\n    \"TIMEOUT\": \"Reduce costly joins and intermediate work; preserve the metric.\",\n    \"RESULT_SIZE\": \"Return smaller explicit projections without changing the metric.\",\n    \"RESULT_LIMIT\": \"Use a supported bounded result.\",\n    \"VALIDATION\": \"Use a single supported SELECT with approved columns and functions.\",\n}\n\nOTHER_VALIDATION = frozenset({\n    \"ACCESS\", \"COMMENT\", \"COMPLEXITY\", \"CTE\", \"IDENTIFIER\",\n    \"INPUT\", \"LIMIT\", \"REWRITE\", \"STATEMENT\", \"UNSUPPORTED\", \"WILDCARD\",\n})\n\n\ndef validation_feedback(code: str) -> str | None:\n    return code if code in HINTS else \"VALIDATION\" if code in OTHER_VALIDATION else None\n\n\ndef messages_for(question: str, context: dict, feedback: str | None):\n    messages = build_messages(question, context)\n    if feedback is not None:\n        data = json.loads(messages[-1][\"content\"])\n        data[\"repair\"] = {\"code\": feedback, \"hint\": HINTS[feedback]}\n        messages[-1][\"content\"] = json.dumps(data, ensure_ascii=True)\n        messages[0][\"content\"] += \" Repair using the hint; preserve the question and selected schema.\"\n    if len(json.dumps(messages).encode(\"utf-8\")) > MAX_MESSAGE_BYTES:\n        raise ValueError(\"Prompt exceeds the byte bound.\")\n    return messages\n",
      "highlight": [
        [
          37,
          40
        ]
      ],
      "goal": "Keep repair prompts within the original size budget",
      "mentor": [
        "Add a trusted developer instruction to preserve the request and allowed schema while correcting the error. Recheck the original maximum message size after adding the hint."
      ],
      "check": "Why recheck the message byte limit?",
      "links": [
        29
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:30"
    },
    {
      "id": 31,
      "title": "Prepare an approved SQL preview that protects generated text",
      "phase": "Bounded state and feedback",
      "path": "src/sql_correction/feedback.py",
      "snapshot": "import json\n\nfrom sqlglot import exp, parse_one\nfrom schema_link.policy import ALLOWED\nfrom sql_draft.prompt import MAX_MESSAGE_BYTES, build_messages\nfrom sql_validator.contract import Validation\n\nHINTS = {\n    \"COLUMN\": \"Use only listed columns; qualify each with its source.\",\n    \"TABLE\": \"Use only the selected tables and listed joins.\",\n    \"SYNTAX\": \"Use a simpler supported SQLite SELECT.\",\n    \"JOIN\": \"Use explicit approved JOIN keys and ON conditions.\",\n    \"DRAFT_INVALID\": \"Return a complete JSON object matching the supplied draft schema.\",\n    \"DATABASE\": \"Simplify expressions and use supported SQLite aggregate semantics.\",\n    \"TIMEOUT\": \"Reduce costly joins and intermediate work; preserve the metric.\",\n    \"RESULT_SIZE\": \"Return smaller explicit projections without changing the metric.\",\n    \"RESULT_LIMIT\": \"Use a supported bounded result.\",\n    \"VALIDATION\": \"Use a single supported SELECT with approved columns and functions.\",\n}\n\nOTHER_VALIDATION = frozenset({\n    \"ACCESS\", \"COMMENT\", \"COMPLEXITY\", \"CTE\", \"IDENTIFIER\",\n    \"INPUT\", \"LIMIT\", \"REWRITE\", \"STATEMENT\", \"UNSUPPORTED\", \"WILDCARD\",\n})\n\n\ndef validation_feedback(code: str) -> str | None:\n    return code if code in HINTS else \"VALIDATION\" if code in OTHER_VALIDATION else None\n\n\ndef messages_for(question: str, context: dict, feedback: str | None):\n    messages = build_messages(question, context)\n    if feedback is not None:\n        data = json.loads(messages[-1][\"content\"])\n        data[\"repair\"] = {\"code\": feedback, \"hint\": HINTS[feedback]}\n        messages[-1][\"content\"] = json.dumps(data, ensure_ascii=True)\n        messages[0][\"content\"] += \" Repair using the hint; preserve the question and selected schema.\"\n    if len(json.dumps(messages).encode(\"utf-8\")) > MAX_MESSAGE_BYTES:\n        raise ValueError(\"Prompt exceeds the byte bound.\")\n    return messages\n\n\nKNOWN_NAMES = {name.lower() for name in ALLOWED}\nKNOWN_NAMES.update(col.lower() for cols in ALLOWED.values() for col in cols)\n\n\ndef safe_preview(approval: Validation) -> str:\n    if not approval.allowed or not approval.sql:\n        raise ValueError(\"Preview requires approval.\")\n    aliases = {}\n",
      "highlight": [
        [
          43,
          50
        ]
      ],
      "goal": "Prepare an approved SQL preview that protects generated text",
      "mentor": [
        "Build a display allowlist from canonical table and column identifiers. Model chosen names may contain sensitive strings, so only known identifiers will remain verbatim in the preview."
      ],
      "check": "Why redact generated aliases too?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:31"
    },
    {
      "id": 32,
      "title": "Redact literals and generated identifiers for display",
      "phase": "Bounded state and feedback",
      "path": "src/sql_correction/feedback.py",
      "snapshot": "import json\n\nfrom sqlglot import exp, parse_one\nfrom schema_link.policy import ALLOWED\nfrom sql_draft.prompt import MAX_MESSAGE_BYTES, build_messages\nfrom sql_validator.contract import Validation\n\nHINTS = {\n    \"COLUMN\": \"Use only listed columns; qualify each with its source.\",\n    \"TABLE\": \"Use only the selected tables and listed joins.\",\n    \"SYNTAX\": \"Use a simpler supported SQLite SELECT.\",\n    \"JOIN\": \"Use explicit approved JOIN keys and ON conditions.\",\n    \"DRAFT_INVALID\": \"Return a complete JSON object matching the supplied draft schema.\",\n    \"DATABASE\": \"Simplify expressions and use supported SQLite aggregate semantics.\",\n    \"TIMEOUT\": \"Reduce costly joins and intermediate work; preserve the metric.\",\n    \"RESULT_SIZE\": \"Return smaller explicit projections without changing the metric.\",\n    \"RESULT_LIMIT\": \"Use a supported bounded result.\",\n    \"VALIDATION\": \"Use a single supported SELECT with approved columns and functions.\",\n}\n\nOTHER_VALIDATION = frozenset({\n    \"ACCESS\", \"COMMENT\", \"COMPLEXITY\", \"CTE\", \"IDENTIFIER\",\n    \"INPUT\", \"LIMIT\", \"REWRITE\", \"STATEMENT\", \"UNSUPPORTED\", \"WILDCARD\",\n})\n\n\ndef validation_feedback(code: str) -> str | None:\n    return code if code in HINTS else \"VALIDATION\" if code in OTHER_VALIDATION else None\n\n\ndef messages_for(question: str, context: dict, feedback: str | None):\n    messages = build_messages(question, context)\n    if feedback is not None:\n        data = json.loads(messages[-1][\"content\"])\n        data[\"repair\"] = {\"code\": feedback, \"hint\": HINTS[feedback]}\n        messages[-1][\"content\"] = json.dumps(data, ensure_ascii=True)\n        messages[0][\"content\"] += \" Repair using the hint; preserve the question and selected schema.\"\n    if len(json.dumps(messages).encode(\"utf-8\")) > MAX_MESSAGE_BYTES:\n        raise ValueError(\"Prompt exceeds the byte bound.\")\n    return messages\n\n\nKNOWN_NAMES = {name.lower() for name in ALLOWED}\nKNOWN_NAMES.update(col.lower() for cols in ALLOWED.values() for col in cols)\n\n\ndef safe_preview(approval: Validation) -> str:\n    if not approval.allowed or not approval.sql:\n        raise ValueError(\"Preview requires approval.\")\n    aliases = {}\n    tree = parse_one(approval.sql, read=\"sqlite\")\n    for node in tree.walk():\n        if isinstance(node, exp.Literal):\n            node.replace(exp.Placeholder())\n        elif isinstance(node, exp.Identifier) and node.name.lower() not in KNOWN_NAMES:\n            node.set(\"this\", aliases.setdefault(node.name, f\"alias_{len(aliases) + 1}\"))\n    return tree.sql(dialect=\"sqlite\")\n",
      "highlight": [
        [
          51,
          57
        ]
      ],
      "goal": "Redact literals and generated identifiers for display",
      "mentor": [
        "Walk the approved expression tree and replace literals with placeholders while renaming unknown identifiers consistently. This preview is never executed; the executor receives the separate exact approval."
      ],
      "check": "Is the redacted preview executable SQL?",
      "links": [
        31
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:32"
    },
    {
      "id": 33,
      "title": "Create the independent generation budget",
      "phase": "Bounded state and feedback",
      "path": "src/sql_correction/budget.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the independent generation budget",
      "mentor": [
        "Create a dedicated provider wrapper so every dispatched generation is counted outside the graph state. Model text cannot grant itself another attempt or alter the maximum."
      ],
      "check": "Why keep the counter outside model output?",
      "links": [],
      "command": "touch src/sql_correction/budget.py",
      "output": "Expected: empty src/sql_correction/budget.py created.",
      "focus": null,
      "eventId": "file:src/sql_correction/budget.py"
    },
    {
      "id": 34,
      "title": "Count attempted model dispatches before calling the provider",
      "phase": "Bounded state and feedback",
      "path": "src/sql_correction/budget.py",
      "snapshot": "from .state import MAX_ATTEMPTS\n\n\nclass Budget:\n    def __init__(self, provider, limit: int):\n        self.provider = provider\n        self.limit = limit\n        self.calls = 0\n",
      "highlight": [
        [
          1,
          8
        ]
      ],
      "goal": "Count attempted model dispatches before calling the provider",
      "mentor": [
        "Store the caller supplied provider with a counter and enforce the fixed cap before every dispatch. Charge each call even if the provider raises or returns malformed output."
      ],
      "check": "When is an attempt charged?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:34"
    },
    {
      "id": 35,
      "title": "Enforce the attempt ceiling at the provider boundary",
      "phase": "Bounded state and feedback",
      "path": "src/sql_correction/budget.py",
      "snapshot": "from .state import MAX_ATTEMPTS\n\n\nclass Budget:\n    def __init__(self, provider, limit: int):\n        self.provider = provider\n        self.limit = limit\n        self.calls = 0\n    def complete(self, messages):\n        if self.calls >= min(self.limit, MAX_ATTEMPTS):\n            raise RuntimeError(\"attempt_limit\")\n        self.calls += 1\n        return self.provider.complete(messages)\n",
      "highlight": [
        [
          9,
          13
        ]
      ],
      "goal": "Enforce the attempt ceiling at the provider boundary",
      "mentor": [
        "Check remaining credit immediately before dispatch and increment the observed call count. The graph cannot exceed the ceiling even if a faulty transition reaches generation again."
      ],
      "check": "What happens at the provider ceiling?",
      "links": [
        18
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:35"
    },
    {
      "id": 36,
      "title": "Create the workflow nodes",
      "phase": "Clarification and schema",
      "path": "src/sql_correction/nodes.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the workflow nodes",
      "mentor": [
        "Create the module for graph transitions after defining trusted state, safe feedback and attempt limits. Each node returns updates and an explicit next node."
      ],
      "check": "What is a graph node?",
      "links": [],
      "command": "touch src/sql_correction/nodes.py",
      "output": "Expected: empty src/sql_correction/nodes.py created.",
      "focus": null,
      "eventId": "file:src/sql_correction/nodes.py"
    },
    {
      "id": 37,
      "title": "Import actual upstream clarification and schema functions",
      "phase": "Clarification and schema",
      "path": "src/sql_correction/nodes.py",
      "snapshot": "import sqlite3\nfrom pathlib import Path\nfrom schema_link.context import build_context\nfrom sql_clarify.rules import find_rule, vague_recent\nfrom sql_clarify.session import choice_prompt, restate_prompt\nfrom sql_clarify.state import check_question\n",
      "highlight": [
        [
          1,
          6
        ]
      ],
      "goal": "Import actual upstream clarification and schema functions",
      "mentor": [
        "Use the existing question checks, deterministic ambiguity rules and schema linker. Resolve only offered choices before creating the context that all later attempts will share."
      ],
      "check": "Which earlier component chooses authorized tables?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:37"
    },
    {
      "id": 38,
      "title": "Import generation validation and execution interfaces",
      "phase": "Clarification and schema",
      "path": "src/sql_correction/nodes.py",
      "snapshot": "import sqlite3\nfrom pathlib import Path\nfrom schema_link.context import build_context\nfrom sql_clarify.rules import find_rule, vague_recent\nfrom sql_clarify.session import choice_prompt, restate_prompt\nfrom sql_clarify.state import check_question\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import parse_draft\nfrom sql_validator.validator import validate_generation\nfrom sql_executor.executor import execute_validated\nfrom sql_executor.contract import ERRORS\nfrom .budget import Budget\nfrom .feedback import HINTS, messages_for, safe_preview, validation_feedback\nfrom .state import State, Trace\n",
      "highlight": [
        [
          7,
          14
        ]
      ],
      "goal": "Import generation validation and execution interfaces",
      "mentor": [
        "Bring in real draft parsing, validation and guarded execution functions. Reuse existing contracts and the new fixed feedback and trace helpers instead of writing duplicate safety logic."
      ],
      "check": "Which function runs an exact prior approval?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:38"
    },
    {
      "id": 39,
      "title": "Bind trusted dependencies to the nodes",
      "phase": "Clarification and schema",
      "path": "src/sql_correction/nodes.py",
      "snapshot": "import sqlite3\nfrom pathlib import Path\nfrom schema_link.context import build_context\nfrom sql_clarify.rules import find_rule, vague_recent\nfrom sql_clarify.session import choice_prompt, restate_prompt\nfrom sql_clarify.state import check_question\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import parse_draft\nfrom sql_validator.validator import validate_generation\nfrom sql_executor.executor import execute_validated\nfrom sql_executor.contract import ERRORS\nfrom .budget import Budget\nfrom .feedback import HINTS, messages_for, safe_preview, validation_feedback\nfrom .state import State, Trace\n\n\nclass Nodes:\n    def __init__(self, path: Path, budget: Budget, choice: str | None, timeout: float):\n        self.path = path\n        self.budget = budget\n        self.choice = choice\n        self.timeout = timeout\n",
      "highlight": [
        [
          17,
          22
        ]
      ],
      "goal": "Bind trusted dependencies to the nodes",
      "mentor": [
        "Construct a node collection with the local database path and bounded provider. Keep the caller supplied clarification choice and query timeout outside model generated state."
      ],
      "check": "Who chooses the optional clarification answer?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:39"
    },
    {
      "id": 40,
      "title": "Record each completed transition",
      "phase": "Clarification and schema",
      "path": "src/sql_correction/nodes.py",
      "snapshot": "import sqlite3\nfrom pathlib import Path\nfrom schema_link.context import build_context\nfrom sql_clarify.rules import find_rule, vague_recent\nfrom sql_clarify.session import choice_prompt, restate_prompt\nfrom sql_clarify.state import check_question\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import parse_draft\nfrom sql_validator.validator import validate_generation\nfrom sql_executor.executor import execute_validated\nfrom sql_executor.contract import ERRORS\nfrom .budget import Budget\nfrom .feedback import HINTS, messages_for, safe_preview, validation_feedback\nfrom .state import State, Trace\n\n\nclass Nodes:\n    def __init__(self, path: Path, budget: Budget, choice: str | None, timeout: float):\n        self.path = path\n        self.budget = budget\n        self.choice = choice\n        self.timeout = timeout\n\n    def event(self, node, outcome, target, **updates):\n        return dict(next_node=target, trace=[Trace(node, outcome, self.budget.calls)], **updates)\n\n    def fail(self, node, reason, **updates):\n        return self.event(node, reason, \"finish\", status=\"failed\", reason=reason,\n                          draft=None, approval=None, result=None, **updates)\n",
      "highlight": [
        [
          24,
          29
        ]
      ],
      "goal": "Record each completed transition",
      "mentor": [
        "Create a common update helper for all graph nodes. Append exactly one compact trace event containing the actual completed node and current independently counted generation attempts."
      ],
      "check": "Is the trace a model generated explanation?",
      "links": [
        19,
        34
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:40"
    },
    {
      "id": 41,
      "title": "Stop before execution when clarification is needed",
      "phase": "Clarification and schema",
      "path": "src/sql_correction/nodes.py",
      "snapshot": "import sqlite3\nfrom pathlib import Path\nfrom schema_link.context import build_context\nfrom sql_clarify.rules import find_rule, vague_recent\nfrom sql_clarify.session import choice_prompt, restate_prompt\nfrom sql_clarify.state import check_question\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import parse_draft\nfrom sql_validator.validator import validate_generation\nfrom sql_executor.executor import execute_validated\nfrom sql_executor.contract import ERRORS\nfrom .budget import Budget\nfrom .feedback import HINTS, messages_for, safe_preview, validation_feedback\nfrom .state import State, Trace\n\n\nclass Nodes:\n    def __init__(self, path: Path, budget: Budget, choice: str | None, timeout: float):\n        self.path = path\n        self.budget = budget\n        self.choice = choice\n        self.timeout = timeout\n\n    def event(self, node, outcome, target, **updates):\n        return dict(next_node=target, trace=[Trace(node, outcome, self.budget.calls)], **updates)\n\n    def fail(self, node, reason, **updates):\n        return self.event(node, reason, \"finish\", status=\"failed\", reason=reason,\n                          draft=None, approval=None, result=None, **updates)\n\n    def pending(self, node, clarification, reason):\n        return self.event(node, reason, \"finish\", status=\"clarification\", reason=reason,\n                          clarification=clarification.model_dump(), draft=None,\n                          approval=None, result=None)\n",
      "highlight": [
        [
          31,
          34
        ]
      ],
      "goal": "Stop before execution when clarification is needed",
      "mentor": [
        "Build a dedicated pending outcome and clear draft and approval records. A pending question cannot fall through to generation or execution; it routes directly to finish."
      ],
      "check": "Can pending clarification go directly to execute?",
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
      "title": "Check the question before linking the database schema",
      "phase": "Clarification and schema",
      "path": "src/sql_correction/nodes.py",
      "snapshot": "import sqlite3\nfrom pathlib import Path\nfrom schema_link.context import build_context\nfrom sql_clarify.rules import find_rule, vague_recent\nfrom sql_clarify.session import choice_prompt, restate_prompt\nfrom sql_clarify.state import check_question\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import parse_draft\nfrom sql_validator.validator import validate_generation\nfrom sql_executor.executor import execute_validated\nfrom sql_executor.contract import ERRORS\nfrom .budget import Budget\nfrom .feedback import HINTS, messages_for, safe_preview, validation_feedback\nfrom .state import State, Trace\n\n\nclass Nodes:\n    def __init__(self, path: Path, budget: Budget, choice: str | None, timeout: float):\n        self.path = path\n        self.budget = budget\n        self.choice = choice\n        self.timeout = timeout\n\n    def event(self, node, outcome, target, **updates):\n        return dict(next_node=target, trace=[Trace(node, outcome, self.budget.calls)], **updates)\n\n    def fail(self, node, reason, **updates):\n        return self.event(node, reason, \"finish\", status=\"failed\", reason=reason,\n                          draft=None, approval=None, result=None, **updates)\n\n    def pending(self, node, clarification, reason):\n        return self.event(node, reason, \"finish\", status=\"clarification\", reason=reason,\n                          clarification=clarification.model_dump(), draft=None,\n                          approval=None, result=None)\n\n    def clarify(self, state: State):\n        try:\n            question = check_question(state[\"question\"])\n        except (ValueError, TypeError, UnicodeError):\n            return self.fail(\"clarify\", \"question_denied\")\n        rule = find_rule(question)\n",
      "highlight": [
        [
          36,
          41
        ]
      ],
      "goal": "Check the question before linking the database schema",
      "mentor": [
        "Apply the earlier input and restricted request check before the graph can access schema context. Invalid questions return a controlled failure and spend no generation credit."
      ],
      "check": "Does an unauthorized question reach the provider?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:42"
    },
    {
      "id": 43,
      "title": "Require a real option before resolving ambiguity",
      "phase": "Clarification and schema",
      "path": "src/sql_correction/nodes.py",
      "snapshot": "import sqlite3\nfrom pathlib import Path\nfrom schema_link.context import build_context\nfrom sql_clarify.rules import find_rule, vague_recent\nfrom sql_clarify.session import choice_prompt, restate_prompt\nfrom sql_clarify.state import check_question\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import parse_draft\nfrom sql_validator.validator import validate_generation\nfrom sql_executor.executor import execute_validated\nfrom sql_executor.contract import ERRORS\nfrom .budget import Budget\nfrom .feedback import HINTS, messages_for, safe_preview, validation_feedback\nfrom .state import State, Trace\n\n\nclass Nodes:\n    def __init__(self, path: Path, budget: Budget, choice: str | None, timeout: float):\n        self.path = path\n        self.budget = budget\n        self.choice = choice\n        self.timeout = timeout\n\n    def event(self, node, outcome, target, **updates):\n        return dict(next_node=target, trace=[Trace(node, outcome, self.budget.calls)], **updates)\n\n    def fail(self, node, reason, **updates):\n        return self.event(node, reason, \"finish\", status=\"failed\", reason=reason,\n                          draft=None, approval=None, result=None, **updates)\n\n    def pending(self, node, clarification, reason):\n        return self.event(node, reason, \"finish\", status=\"clarification\", reason=reason,\n                          clarification=clarification.model_dump(), draft=None,\n                          approval=None, result=None)\n\n    def clarify(self, state: State):\n        try:\n            question = check_question(state[\"question\"])\n        except (ValueError, TypeError, UnicodeError):\n            return self.fail(\"clarify\", \"question_denied\")\n        rule = find_rule(question)\n        if rule is not None:\n            options = {option.id: option for option in rule.options}\n            if self.choice not in options:\n                return self.pending(\"clarify\", choice_prompt(rule), \"choice_required\")\n            question = options[self.choice].resolved_question\n        elif self.choice is not None:\n            return self.fail(\"clarify\", \"unexpected_choice\")\n",
      "highlight": [
        [
          42,
          48
        ]
      ],
      "goal": "Require a real option before resolving ambiguity",
      "mentor": [
        "Check the offered options against the caller answer. If the caller supplies no valid option, return the existing clarification prompt and avoid all provider calls."
      ],
      "check": "Can an arbitrary answer replace the effective question?",
      "links": [
        41
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:43"
    },
    {
      "id": 44,
      "title": "Require explicit restatement of a vague period",
      "phase": "Clarification and schema",
      "path": "src/sql_correction/nodes.py",
      "snapshot": "import sqlite3\nfrom pathlib import Path\nfrom schema_link.context import build_context\nfrom sql_clarify.rules import find_rule, vague_recent\nfrom sql_clarify.session import choice_prompt, restate_prompt\nfrom sql_clarify.state import check_question\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import parse_draft\nfrom sql_validator.validator import validate_generation\nfrom sql_executor.executor import execute_validated\nfrom sql_executor.contract import ERRORS\nfrom .budget import Budget\nfrom .feedback import HINTS, messages_for, safe_preview, validation_feedback\nfrom .state import State, Trace\n\n\nclass Nodes:\n    def __init__(self, path: Path, budget: Budget, choice: str | None, timeout: float):\n        self.path = path\n        self.budget = budget\n        self.choice = choice\n        self.timeout = timeout\n\n    def event(self, node, outcome, target, **updates):\n        return dict(next_node=target, trace=[Trace(node, outcome, self.budget.calls)], **updates)\n\n    def fail(self, node, reason, **updates):\n        return self.event(node, reason, \"finish\", status=\"failed\", reason=reason,\n                          draft=None, approval=None, result=None, **updates)\n\n    def pending(self, node, clarification, reason):\n        return self.event(node, reason, \"finish\", status=\"clarification\", reason=reason,\n                          clarification=clarification.model_dump(), draft=None,\n                          approval=None, result=None)\n\n    def clarify(self, state: State):\n        try:\n            question = check_question(state[\"question\"])\n        except (ValueError, TypeError, UnicodeError):\n            return self.fail(\"clarify\", \"question_denied\")\n        rule = find_rule(question)\n        if rule is not None:\n            options = {option.id: option for option in rule.options}\n            if self.choice not in options:\n                return self.pending(\"clarify\", choice_prompt(rule), \"choice_required\")\n            question = options[self.choice].resolved_question\n        elif self.choice is not None:\n            return self.fail(\"clarify\", \"unexpected_choice\")\n        if vague_recent(question):\n            prompt = restate_prompt(\"Restate the full question with an explicit metric and period.\")\n            return self.pending(\"clarify\", prompt, \"restatement_required\")\n        return self.event(\"clarify\", \"resolved\" if rule else \"clear\", \"select\",\n                          question=question)\n",
      "highlight": [
        [
          49,
          53
        ]
      ],
      "goal": "Require explicit restatement of a vague period",
      "mentor": [
        "Reuse the earlier recent time period guard after resolving known options. A vague request stops with a restatement prompt rather than silently assuming a time period."
      ],
      "check": "What happens to an unspecified recent period?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:44"
    },
    {
      "id": 45,
      "title": "Select the authorized schema once per run",
      "phase": "Clarification and schema",
      "path": "src/sql_correction/nodes.py",
      "snapshot": "import sqlite3\nfrom pathlib import Path\nfrom schema_link.context import build_context\nfrom sql_clarify.rules import find_rule, vague_recent\nfrom sql_clarify.session import choice_prompt, restate_prompt\nfrom sql_clarify.state import check_question\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import parse_draft\nfrom sql_validator.validator import validate_generation\nfrom sql_executor.executor import execute_validated\nfrom sql_executor.contract import ERRORS\nfrom .budget import Budget\nfrom .feedback import HINTS, messages_for, safe_preview, validation_feedback\nfrom .state import State, Trace\n\n\nclass Nodes:\n    def __init__(self, path: Path, budget: Budget, choice: str | None, timeout: float):\n        self.path = path\n        self.budget = budget\n        self.choice = choice\n        self.timeout = timeout\n\n    def event(self, node, outcome, target, **updates):\n        return dict(next_node=target, trace=[Trace(node, outcome, self.budget.calls)], **updates)\n\n    def fail(self, node, reason, **updates):\n        return self.event(node, reason, \"finish\", status=\"failed\", reason=reason,\n                          draft=None, approval=None, result=None, **updates)\n\n    def pending(self, node, clarification, reason):\n        return self.event(node, reason, \"finish\", status=\"clarification\", reason=reason,\n                          clarification=clarification.model_dump(), draft=None,\n                          approval=None, result=None)\n\n    def clarify(self, state: State):\n        try:\n            question = check_question(state[\"question\"])\n        except (ValueError, TypeError, UnicodeError):\n            return self.fail(\"clarify\", \"question_denied\")\n        rule = find_rule(question)\n        if rule is not None:\n            options = {option.id: option for option in rule.options}\n            if self.choice not in options:\n                return self.pending(\"clarify\", choice_prompt(rule), \"choice_required\")\n            question = options[self.choice].resolved_question\n        elif self.choice is not None:\n            return self.fail(\"clarify\", \"unexpected_choice\")\n        if vague_recent(question):\n            prompt = restate_prompt(\"Restate the full question with an explicit metric and period.\")\n            return self.pending(\"clarify\", prompt, \"restatement_required\")\n        return self.event(\"clarify\", \"resolved\" if rule else \"clear\", \"select\",\n                          question=question)\n\n    def select(self, state: State):\n        try:\n            context = build_context(self.path, state[\"question\"])\n        except (ValueError, OSError, sqlite3.Error):\n            return self.fail(\"select\", \"context_error\")\n        status = context[\"status\"]\n",
      "highlight": [
        [
          55,
          60
        ]
      ],
      "goal": "Select the authorized schema once per run",
      "mentor": [
        "Use the actual schema linker on the resolved question and trusted database. Catch fixture and context failures safely before making any external generation request."
      ],
      "check": "How many times is schema context selected during retries?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:45"
    },
    {
      "id": 46,
      "title": "Route only linked context into generation",
      "phase": "Clarification and schema",
      "path": "src/sql_correction/nodes.py",
      "snapshot": "import sqlite3\nfrom pathlib import Path\nfrom schema_link.context import build_context\nfrom sql_clarify.rules import find_rule, vague_recent\nfrom sql_clarify.session import choice_prompt, restate_prompt\nfrom sql_clarify.state import check_question\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import parse_draft\nfrom sql_validator.validator import validate_generation\nfrom sql_executor.executor import execute_validated\nfrom sql_executor.contract import ERRORS\nfrom .budget import Budget\nfrom .feedback import HINTS, messages_for, safe_preview, validation_feedback\nfrom .state import State, Trace\n\n\nclass Nodes:\n    def __init__(self, path: Path, budget: Budget, choice: str | None, timeout: float):\n        self.path = path\n        self.budget = budget\n        self.choice = choice\n        self.timeout = timeout\n\n    def event(self, node, outcome, target, **updates):\n        return dict(next_node=target, trace=[Trace(node, outcome, self.budget.calls)], **updates)\n\n    def fail(self, node, reason, **updates):\n        return self.event(node, reason, \"finish\", status=\"failed\", reason=reason,\n                          draft=None, approval=None, result=None, **updates)\n\n    def pending(self, node, clarification, reason):\n        return self.event(node, reason, \"finish\", status=\"clarification\", reason=reason,\n                          clarification=clarification.model_dump(), draft=None,\n                          approval=None, result=None)\n\n    def clarify(self, state: State):\n        try:\n            question = check_question(state[\"question\"])\n        except (ValueError, TypeError, UnicodeError):\n            return self.fail(\"clarify\", \"question_denied\")\n        rule = find_rule(question)\n        if rule is not None:\n            options = {option.id: option for option in rule.options}\n            if self.choice not in options:\n                return self.pending(\"clarify\", choice_prompt(rule), \"choice_required\")\n            question = options[self.choice].resolved_question\n        elif self.choice is not None:\n            return self.fail(\"clarify\", \"unexpected_choice\")\n        if vague_recent(question):\n            prompt = restate_prompt(\"Restate the full question with an explicit metric and period.\")\n            return self.pending(\"clarify\", prompt, \"restatement_required\")\n        return self.event(\"clarify\", \"resolved\" if rule else \"clear\", \"select\",\n                          question=question)\n\n    def select(self, state: State):\n        try:\n            context = build_context(self.path, state[\"question\"])\n        except (ValueError, OSError, sqlite3.Error):\n            return self.fail(\"select\", \"context_error\")\n        status = context[\"status\"]\n        if status in (\"clarify\", \"unknown\"):\n            prompt = restate_prompt(\"Restate the question using a specific approved business metric.\")\n            return self.pending(\"select\", prompt, \"metric_required\")\n        if status != \"linked\":\n            return self.fail(\"select\", \"context_denied\")\n        return self.event(\"select\", \"linked\", \"generate\", context=context,\n                          selected_tables=tuple(context[\"selected_tables\"]))\n",
      "highlight": [
        [
          61,
          67
        ]
      ],
      "goal": "Route only linked context into generation",
      "mentor": [
        "If the linker cannot match the business metric, require clarification instead of generating SQL. Reject restricted context and freeze the selected physical table set before continuing."
      ],
      "check": "Where is the selected-table provenance recorded?",
      "links": [
        45
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:46"
    },
    {
      "id": 47,
      "title": "Choose repair only while generation credit remains",
      "phase": "Generate validate and execute",
      "path": "src/sql_correction/nodes.py",
      "snapshot": "import sqlite3\nfrom pathlib import Path\nfrom schema_link.context import build_context\nfrom sql_clarify.rules import find_rule, vague_recent\nfrom sql_clarify.session import choice_prompt, restate_prompt\nfrom sql_clarify.state import check_question\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import parse_draft\nfrom sql_validator.validator import validate_generation\nfrom sql_executor.executor import execute_validated\nfrom sql_executor.contract import ERRORS\nfrom .budget import Budget\nfrom .feedback import HINTS, messages_for, safe_preview, validation_feedback\nfrom .state import State, Trace\n\n\nclass Nodes:\n    def __init__(self, path: Path, budget: Budget, choice: str | None, timeout: float):\n        self.path = path\n        self.budget = budget\n        self.choice = choice\n        self.timeout = timeout\n\n    def event(self, node, outcome, target, **updates):\n        return dict(next_node=target, trace=[Trace(node, outcome, self.budget.calls)], **updates)\n\n    def fail(self, node, reason, **updates):\n        return self.event(node, reason, \"finish\", status=\"failed\", reason=reason,\n                          draft=None, approval=None, result=None, **updates)\n\n    def pending(self, node, clarification, reason):\n        return self.event(node, reason, \"finish\", status=\"clarification\", reason=reason,\n                          clarification=clarification.model_dump(), draft=None,\n                          approval=None, result=None)\n\n    def clarify(self, state: State):\n        try:\n            question = check_question(state[\"question\"])\n        except (ValueError, TypeError, UnicodeError):\n            return self.fail(\"clarify\", \"question_denied\")\n        rule = find_rule(question)\n        if rule is not None:\n            options = {option.id: option for option in rule.options}\n            if self.choice not in options:\n                return self.pending(\"clarify\", choice_prompt(rule), \"choice_required\")\n            question = options[self.choice].resolved_question\n        elif self.choice is not None:\n            return self.fail(\"clarify\", \"unexpected_choice\")\n        if vague_recent(question):\n            prompt = restate_prompt(\"Restate the full question with an explicit metric and period.\")\n            return self.pending(\"clarify\", prompt, \"restatement_required\")\n        return self.event(\"clarify\", \"resolved\" if rule else \"clear\", \"select\",\n                          question=question)\n\n    def select(self, state: State):\n        try:\n            context = build_context(self.path, state[\"question\"])\n        except (ValueError, OSError, sqlite3.Error):\n            return self.fail(\"select\", \"context_error\")\n        status = context[\"status\"]\n        if status in (\"clarify\", \"unknown\"):\n            prompt = restate_prompt(\"Restate the question using a specific approved business metric.\")\n            return self.pending(\"select\", prompt, \"metric_required\")\n        if status != \"linked\":\n            return self.fail(\"select\", \"context_denied\")\n        return self.event(\"select\", \"linked\", \"generate\", context=context,\n                          selected_tables=tuple(context[\"selected_tables\"]))\n\n    def recover(self, node, code, feedback, **updates):\n        if feedback is None:\n            return self.fail(node, code, **updates)\n        if self.budget.calls >= self.budget.limit:\n            return self.event(node, code, \"finish\", status=\"failed\", reason=\"attempts_exhausted\", feedback=feedback, draft=None, approval=None, result=None, **updates)\n        return self.event(node, code, \"generate\", feedback=feedback, draft=None,\n                          approval=None, result=None, **updates)\n",
      "highlight": [
        [
          69,
          75
        ]
      ],
      "goal": "Choose repair only while generation credit remains",
      "mentor": [
        "Use the observed provider call count to decide whether a repair is possible. Clear the previous draft and approval before retrying, or finish with an exhausted reason."
      ],
      "check": "What happens when the third repairable attempt fails?",
      "links": [
        40
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:47"
    },
    {
      "id": 48,
      "title": "Build a fresh prompt inside the independent budget",
      "phase": "Generate validate and execute",
      "path": "src/sql_correction/nodes.py",
      "snapshot": "import sqlite3\nfrom pathlib import Path\nfrom schema_link.context import build_context\nfrom sql_clarify.rules import find_rule, vague_recent\nfrom sql_clarify.session import choice_prompt, restate_prompt\nfrom sql_clarify.state import check_question\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import parse_draft\nfrom sql_validator.validator import validate_generation\nfrom sql_executor.executor import execute_validated\nfrom sql_executor.contract import ERRORS\nfrom .budget import Budget\nfrom .feedback import HINTS, messages_for, safe_preview, validation_feedback\nfrom .state import State, Trace\n\n\nclass Nodes:\n    def __init__(self, path: Path, budget: Budget, choice: str | None, timeout: float):\n        self.path = path\n        self.budget = budget\n        self.choice = choice\n        self.timeout = timeout\n\n    def event(self, node, outcome, target, **updates):\n        return dict(next_node=target, trace=[Trace(node, outcome, self.budget.calls)], **updates)\n\n    def fail(self, node, reason, **updates):\n        return self.event(node, reason, \"finish\", status=\"failed\", reason=reason,\n                          draft=None, approval=None, result=None, **updates)\n\n    def pending(self, node, clarification, reason):\n        return self.event(node, reason, \"finish\", status=\"clarification\", reason=reason,\n                          clarification=clarification.model_dump(), draft=None,\n                          approval=None, result=None)\n\n    def clarify(self, state: State):\n        try:\n            question = check_question(state[\"question\"])\n        except (ValueError, TypeError, UnicodeError):\n            return self.fail(\"clarify\", \"question_denied\")\n        rule = find_rule(question)\n        if rule is not None:\n            options = {option.id: option for option in rule.options}\n            if self.choice not in options:\n                return self.pending(\"clarify\", choice_prompt(rule), \"choice_required\")\n            question = options[self.choice].resolved_question\n        elif self.choice is not None:\n            return self.fail(\"clarify\", \"unexpected_choice\")\n        if vague_recent(question):\n            prompt = restate_prompt(\"Restate the full question with an explicit metric and period.\")\n            return self.pending(\"clarify\", prompt, \"restatement_required\")\n        return self.event(\"clarify\", \"resolved\" if rule else \"clear\", \"select\",\n                          question=question)\n\n    def select(self, state: State):\n        try:\n            context = build_context(self.path, state[\"question\"])\n        except (ValueError, OSError, sqlite3.Error):\n            return self.fail(\"select\", \"context_error\")\n        status = context[\"status\"]\n        if status in (\"clarify\", \"unknown\"):\n            prompt = restate_prompt(\"Restate the question using a specific approved business metric.\")\n            return self.pending(\"select\", prompt, \"metric_required\")\n        if status != \"linked\":\n            return self.fail(\"select\", \"context_denied\")\n        return self.event(\"select\", \"linked\", \"generate\", context=context,\n                          selected_tables=tuple(context[\"selected_tables\"]))\n\n    def recover(self, node, code, feedback, **updates):\n        if feedback is None:\n            return self.fail(node, code, **updates)\n        if self.budget.calls >= self.budget.limit:\n            return self.event(node, code, \"finish\", status=\"failed\", reason=\"attempts_exhausted\", feedback=feedback, draft=None, approval=None, result=None, **updates)\n        return self.event(node, code, \"generate\", feedback=feedback, draft=None,\n                          approval=None, result=None, **updates)\n\n    def generate(self, state: State):\n        if self.budget.calls >= self.budget.limit:\n            return self.fail(\"generate\", \"attempts_exhausted\")\n        try:\n            messages = messages_for(state[\"question\"], state[\"context\"], state[\"feedback\"])\n        except (ValueError, TypeError, KeyError, UnicodeError):\n            return self.fail(\"generate\", \"prompt_error\")\n",
      "highlight": [
        [
          77,
          83
        ]
      ],
      "goal": "Build a fresh prompt inside the independent budget",
      "mentor": [
        "Enter generation only if another attempt remains. Build grounded messages from the fixed question, selected context and sanitized feedback rather than feeding raw failures back."
      ],
      "check": "Can the model increase the limit in its reply?",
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
      "title": "Dispatch one model request and parse its structured draft",
      "phase": "Generate validate and execute",
      "path": "src/sql_correction/nodes.py",
      "snapshot": "import sqlite3\nfrom pathlib import Path\nfrom schema_link.context import build_context\nfrom sql_clarify.rules import find_rule, vague_recent\nfrom sql_clarify.session import choice_prompt, restate_prompt\nfrom sql_clarify.state import check_question\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import parse_draft\nfrom sql_validator.validator import validate_generation\nfrom sql_executor.executor import execute_validated\nfrom sql_executor.contract import ERRORS\nfrom .budget import Budget\nfrom .feedback import HINTS, messages_for, safe_preview, validation_feedback\nfrom .state import State, Trace\n\n\nclass Nodes:\n    def __init__(self, path: Path, budget: Budget, choice: str | None, timeout: float):\n        self.path = path\n        self.budget = budget\n        self.choice = choice\n        self.timeout = timeout\n\n    def event(self, node, outcome, target, **updates):\n        return dict(next_node=target, trace=[Trace(node, outcome, self.budget.calls)], **updates)\n\n    def fail(self, node, reason, **updates):\n        return self.event(node, reason, \"finish\", status=\"failed\", reason=reason,\n                          draft=None, approval=None, result=None, **updates)\n\n    def pending(self, node, clarification, reason):\n        return self.event(node, reason, \"finish\", status=\"clarification\", reason=reason,\n                          clarification=clarification.model_dump(), draft=None,\n                          approval=None, result=None)\n\n    def clarify(self, state: State):\n        try:\n            question = check_question(state[\"question\"])\n        except (ValueError, TypeError, UnicodeError):\n            return self.fail(\"clarify\", \"question_denied\")\n        rule = find_rule(question)\n        if rule is not None:\n            options = {option.id: option for option in rule.options}\n            if self.choice not in options:\n                return self.pending(\"clarify\", choice_prompt(rule), \"choice_required\")\n            question = options[self.choice].resolved_question\n        elif self.choice is not None:\n            return self.fail(\"clarify\", \"unexpected_choice\")\n        if vague_recent(question):\n            prompt = restate_prompt(\"Restate the full question with an explicit metric and period.\")\n            return self.pending(\"clarify\", prompt, \"restatement_required\")\n        return self.event(\"clarify\", \"resolved\" if rule else \"clear\", \"select\",\n                          question=question)\n\n    def select(self, state: State):\n        try:\n            context = build_context(self.path, state[\"question\"])\n        except (ValueError, OSError, sqlite3.Error):\n            return self.fail(\"select\", \"context_error\")\n        status = context[\"status\"]\n        if status in (\"clarify\", \"unknown\"):\n            prompt = restate_prompt(\"Restate the question using a specific approved business metric.\")\n            return self.pending(\"select\", prompt, \"metric_required\")\n        if status != \"linked\":\n            return self.fail(\"select\", \"context_denied\")\n        return self.event(\"select\", \"linked\", \"generate\", context=context,\n                          selected_tables=tuple(context[\"selected_tables\"]))\n\n    def recover(self, node, code, feedback, **updates):\n        if feedback is None:\n            return self.fail(node, code, **updates)\n        if self.budget.calls >= self.budget.limit:\n            return self.event(node, code, \"finish\", status=\"failed\", reason=\"attempts_exhausted\", feedback=feedback, draft=None, approval=None, result=None, **updates)\n        return self.event(node, code, \"generate\", feedback=feedback, draft=None,\n                          approval=None, result=None, **updates)\n\n    def generate(self, state: State):\n        if self.budget.calls >= self.budget.limit:\n            return self.fail(\"generate\", \"attempts_exhausted\")\n        try:\n            messages = messages_for(state[\"question\"], state[\"context\"], state[\"feedback\"])\n        except (ValueError, TypeError, KeyError, UnicodeError):\n            return self.fail(\"generate\", \"prompt_error\")\n        try:\n            reply = self.budget.complete(messages)\n        except Exception:\n            return self.fail(\"generate\", \"provider_error\")\n        try:\n            draft = parse_draft(reply.output_text)\n        except (ValueError, TypeError, AttributeError, UnicodeError):\n            return self.recover(\"generate\", \"DRAFT_INVALID\", \"DRAFT_INVALID\")\n",
      "highlight": [
        [
          84,
          91
        ]
      ],
      "goal": "Dispatch one model request and parse its structured draft",
      "mentor": [
        "Charge the provider dispatch before calling it. Parse the actual previous SQL draft schema; malformed replies use only a fixed repair category, and provider failures stop safely."
      ],
      "check": "Does malformed model output consume an attempt?",
      "links": [
        35
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:49"
    },
    {
      "id": 50,
      "title": "Separate a clarification reply from an unapproved SQL draft",
      "phase": "Generate validate and execute",
      "path": "src/sql_correction/nodes.py",
      "snapshot": "import sqlite3\nfrom pathlib import Path\nfrom schema_link.context import build_context\nfrom sql_clarify.rules import find_rule, vague_recent\nfrom sql_clarify.session import choice_prompt, restate_prompt\nfrom sql_clarify.state import check_question\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import parse_draft\nfrom sql_validator.validator import validate_generation\nfrom sql_executor.executor import execute_validated\nfrom sql_executor.contract import ERRORS\nfrom .budget import Budget\nfrom .feedback import HINTS, messages_for, safe_preview, validation_feedback\nfrom .state import State, Trace\n\n\nclass Nodes:\n    def __init__(self, path: Path, budget: Budget, choice: str | None, timeout: float):\n        self.path = path\n        self.budget = budget\n        self.choice = choice\n        self.timeout = timeout\n\n    def event(self, node, outcome, target, **updates):\n        return dict(next_node=target, trace=[Trace(node, outcome, self.budget.calls)], **updates)\n\n    def fail(self, node, reason, **updates):\n        return self.event(node, reason, \"finish\", status=\"failed\", reason=reason,\n                          draft=None, approval=None, result=None, **updates)\n\n    def pending(self, node, clarification, reason):\n        return self.event(node, reason, \"finish\", status=\"clarification\", reason=reason,\n                          clarification=clarification.model_dump(), draft=None,\n                          approval=None, result=None)\n\n    def clarify(self, state: State):\n        try:\n            question = check_question(state[\"question\"])\n        except (ValueError, TypeError, UnicodeError):\n            return self.fail(\"clarify\", \"question_denied\")\n        rule = find_rule(question)\n        if rule is not None:\n            options = {option.id: option for option in rule.options}\n            if self.choice not in options:\n                return self.pending(\"clarify\", choice_prompt(rule), \"choice_required\")\n            question = options[self.choice].resolved_question\n        elif self.choice is not None:\n            return self.fail(\"clarify\", \"unexpected_choice\")\n        if vague_recent(question):\n            prompt = restate_prompt(\"Restate the full question with an explicit metric and period.\")\n            return self.pending(\"clarify\", prompt, \"restatement_required\")\n        return self.event(\"clarify\", \"resolved\" if rule else \"clear\", \"select\",\n                          question=question)\n\n    def select(self, state: State):\n        try:\n            context = build_context(self.path, state[\"question\"])\n        except (ValueError, OSError, sqlite3.Error):\n            return self.fail(\"select\", \"context_error\")\n        status = context[\"status\"]\n        if status in (\"clarify\", \"unknown\"):\n            prompt = restate_prompt(\"Restate the question using a specific approved business metric.\")\n            return self.pending(\"select\", prompt, \"metric_required\")\n        if status != \"linked\":\n            return self.fail(\"select\", \"context_denied\")\n        return self.event(\"select\", \"linked\", \"generate\", context=context,\n                          selected_tables=tuple(context[\"selected_tables\"]))\n\n    def recover(self, node, code, feedback, **updates):\n        if feedback is None:\n            return self.fail(node, code, **updates)\n        if self.budget.calls >= self.budget.limit:\n            return self.event(node, code, \"finish\", status=\"failed\", reason=\"attempts_exhausted\", feedback=feedback, draft=None, approval=None, result=None, **updates)\n        return self.event(node, code, \"generate\", feedback=feedback, draft=None,\n                          approval=None, result=None, **updates)\n\n    def generate(self, state: State):\n        if self.budget.calls >= self.budget.limit:\n            return self.fail(\"generate\", \"attempts_exhausted\")\n        try:\n            messages = messages_for(state[\"question\"], state[\"context\"], state[\"feedback\"])\n        except (ValueError, TypeError, KeyError, UnicodeError):\n            return self.fail(\"generate\", \"prompt_error\")\n        try:\n            reply = self.budget.complete(messages)\n        except Exception:\n            return self.fail(\"generate\", \"provider_error\")\n        try:\n            draft = parse_draft(reply.output_text)\n        except (ValueError, TypeError, AttributeError, UnicodeError):\n            return self.recover(\"generate\", \"DRAFT_INVALID\", \"DRAFT_INVALID\")\n        if draft.needs_clarification:\n            prompt = restate_prompt(\"Restate the full question with the desired metric, filters and period.\")\n            return self.pending(\"generate\", prompt, \"model_clarification\")\n        record = Generation(\"GRAPH\", \"draft\", state[\"selected_tables\"], 1, draft)\n        return self.event(\"generate\", \"draft\", \"validate\", draft=record,\n                          approval=None, result=None)\n",
      "highlight": [
        [
          92,
          97
        ]
      ],
      "goal": "Separate a clarification reply from an unapproved SQL draft",
      "mentor": [
        "If the model asks for clarification, stop using a controlled restatement prompt rather than displaying arbitrary model text. Otherwise create the real Generation record and route to validation."
      ],
      "check": "What if a retry asks a new clarification question?",
      "links": [
        41
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:50"
    },
    {
      "id": 51,
      "title": "Revalidate every independently generated draft",
      "phase": "Generate validate and execute",
      "path": "src/sql_correction/nodes.py",
      "snapshot": "import sqlite3\nfrom pathlib import Path\nfrom schema_link.context import build_context\nfrom sql_clarify.rules import find_rule, vague_recent\nfrom sql_clarify.session import choice_prompt, restate_prompt\nfrom sql_clarify.state import check_question\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import parse_draft\nfrom sql_validator.validator import validate_generation\nfrom sql_executor.executor import execute_validated\nfrom sql_executor.contract import ERRORS\nfrom .budget import Budget\nfrom .feedback import HINTS, messages_for, safe_preview, validation_feedback\nfrom .state import State, Trace\n\n\nclass Nodes:\n    def __init__(self, path: Path, budget: Budget, choice: str | None, timeout: float):\n        self.path = path\n        self.budget = budget\n        self.choice = choice\n        self.timeout = timeout\n\n    def event(self, node, outcome, target, **updates):\n        return dict(next_node=target, trace=[Trace(node, outcome, self.budget.calls)], **updates)\n\n    def fail(self, node, reason, **updates):\n        return self.event(node, reason, \"finish\", status=\"failed\", reason=reason,\n                          draft=None, approval=None, result=None, **updates)\n\n    def pending(self, node, clarification, reason):\n        return self.event(node, reason, \"finish\", status=\"clarification\", reason=reason,\n                          clarification=clarification.model_dump(), draft=None,\n                          approval=None, result=None)\n\n    def clarify(self, state: State):\n        try:\n            question = check_question(state[\"question\"])\n        except (ValueError, TypeError, UnicodeError):\n            return self.fail(\"clarify\", \"question_denied\")\n        rule = find_rule(question)\n        if rule is not None:\n            options = {option.id: option for option in rule.options}\n            if self.choice not in options:\n                return self.pending(\"clarify\", choice_prompt(rule), \"choice_required\")\n            question = options[self.choice].resolved_question\n        elif self.choice is not None:\n            return self.fail(\"clarify\", \"unexpected_choice\")\n        if vague_recent(question):\n            prompt = restate_prompt(\"Restate the full question with an explicit metric and period.\")\n            return self.pending(\"clarify\", prompt, \"restatement_required\")\n        return self.event(\"clarify\", \"resolved\" if rule else \"clear\", \"select\",\n                          question=question)\n\n    def select(self, state: State):\n        try:\n            context = build_context(self.path, state[\"question\"])\n        except (ValueError, OSError, sqlite3.Error):\n            return self.fail(\"select\", \"context_error\")\n        status = context[\"status\"]\n        if status in (\"clarify\", \"unknown\"):\n            prompt = restate_prompt(\"Restate the question using a specific approved business metric.\")\n            return self.pending(\"select\", prompt, \"metric_required\")\n        if status != \"linked\":\n            return self.fail(\"select\", \"context_denied\")\n        return self.event(\"select\", \"linked\", \"generate\", context=context,\n                          selected_tables=tuple(context[\"selected_tables\"]))\n\n    def recover(self, node, code, feedback, **updates):\n        if feedback is None:\n            return self.fail(node, code, **updates)\n        if self.budget.calls >= self.budget.limit:\n            return self.event(node, code, \"finish\", status=\"failed\", reason=\"attempts_exhausted\", feedback=feedback, draft=None, approval=None, result=None, **updates)\n        return self.event(node, code, \"generate\", feedback=feedback, draft=None,\n                          approval=None, result=None, **updates)\n\n    def generate(self, state: State):\n        if self.budget.calls >= self.budget.limit:\n            return self.fail(\"generate\", \"attempts_exhausted\")\n        try:\n            messages = messages_for(state[\"question\"], state[\"context\"], state[\"feedback\"])\n        except (ValueError, TypeError, KeyError, UnicodeError):\n            return self.fail(\"generate\", \"prompt_error\")\n        try:\n            reply = self.budget.complete(messages)\n        except Exception:\n            return self.fail(\"generate\", \"provider_error\")\n        try:\n            draft = parse_draft(reply.output_text)\n        except (ValueError, TypeError, AttributeError, UnicodeError):\n            return self.recover(\"generate\", \"DRAFT_INVALID\", \"DRAFT_INVALID\")\n        if draft.needs_clarification:\n            prompt = restate_prompt(\"Restate the full question with the desired metric, filters and period.\")\n            return self.pending(\"generate\", prompt, \"model_clarification\")\n        record = Generation(\"GRAPH\", \"draft\", state[\"selected_tables\"], 1, draft)\n        return self.event(\"generate\", \"draft\", \"validate\", draft=record,\n                          approval=None, result=None)\n\n    def validate(self, state: State):\n        decision = validate_generation(state[\"draft\"], state[\"selected_tables\"])\n        if not decision.allowed:\n            hint = validation_feedback(decision.code)\n            return self.recover(\"validate\", hint or \"policy_denied\", hint)\n        return self.event(\"validate\", \"OK\", \"execute\", approval=decision)\n",
      "highlight": [
        [
          99,
          104
        ]
      ],
      "goal": "Revalidate every independently generated draft",
      "mentor": [
        "Invoke the actual M07 validator on the draft and independently stored table selection. Sanitize rejected decisions and route only successful approvals toward guarded execution."
      ],
      "check": "Does a retry skip the validator after an earlier success?",
      "links": [
        50,
        46
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:51"
    },
    {
      "id": 52,
      "title": "Require an exact prior approval before executing",
      "phase": "Generate validate and execute",
      "path": "src/sql_correction/nodes.py",
      "snapshot": "import sqlite3\nfrom pathlib import Path\nfrom schema_link.context import build_context\nfrom sql_clarify.rules import find_rule, vague_recent\nfrom sql_clarify.session import choice_prompt, restate_prompt\nfrom sql_clarify.state import check_question\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import parse_draft\nfrom sql_validator.validator import validate_generation\nfrom sql_executor.executor import execute_validated\nfrom sql_executor.contract import ERRORS\nfrom .budget import Budget\nfrom .feedback import HINTS, messages_for, safe_preview, validation_feedback\nfrom .state import State, Trace\n\n\nclass Nodes:\n    def __init__(self, path: Path, budget: Budget, choice: str | None, timeout: float):\n        self.path = path\n        self.budget = budget\n        self.choice = choice\n        self.timeout = timeout\n\n    def event(self, node, outcome, target, **updates):\n        return dict(next_node=target, trace=[Trace(node, outcome, self.budget.calls)], **updates)\n\n    def fail(self, node, reason, **updates):\n        return self.event(node, reason, \"finish\", status=\"failed\", reason=reason,\n                          draft=None, approval=None, result=None, **updates)\n\n    def pending(self, node, clarification, reason):\n        return self.event(node, reason, \"finish\", status=\"clarification\", reason=reason,\n                          clarification=clarification.model_dump(), draft=None,\n                          approval=None, result=None)\n\n    def clarify(self, state: State):\n        try:\n            question = check_question(state[\"question\"])\n        except (ValueError, TypeError, UnicodeError):\n            return self.fail(\"clarify\", \"question_denied\")\n        rule = find_rule(question)\n        if rule is not None:\n            options = {option.id: option for option in rule.options}\n            if self.choice not in options:\n                return self.pending(\"clarify\", choice_prompt(rule), \"choice_required\")\n            question = options[self.choice].resolved_question\n        elif self.choice is not None:\n            return self.fail(\"clarify\", \"unexpected_choice\")\n        if vague_recent(question):\n            prompt = restate_prompt(\"Restate the full question with an explicit metric and period.\")\n            return self.pending(\"clarify\", prompt, \"restatement_required\")\n        return self.event(\"clarify\", \"resolved\" if rule else \"clear\", \"select\",\n                          question=question)\n\n    def select(self, state: State):\n        try:\n            context = build_context(self.path, state[\"question\"])\n        except (ValueError, OSError, sqlite3.Error):\n            return self.fail(\"select\", \"context_error\")\n        status = context[\"status\"]\n        if status in (\"clarify\", \"unknown\"):\n            prompt = restate_prompt(\"Restate the question using a specific approved business metric.\")\n            return self.pending(\"select\", prompt, \"metric_required\")\n        if status != \"linked\":\n            return self.fail(\"select\", \"context_denied\")\n        return self.event(\"select\", \"linked\", \"generate\", context=context,\n                          selected_tables=tuple(context[\"selected_tables\"]))\n\n    def recover(self, node, code, feedback, **updates):\n        if feedback is None:\n            return self.fail(node, code, **updates)\n        if self.budget.calls >= self.budget.limit:\n            return self.event(node, code, \"finish\", status=\"failed\", reason=\"attempts_exhausted\", feedback=feedback, draft=None, approval=None, result=None, **updates)\n        return self.event(node, code, \"generate\", feedback=feedback, draft=None,\n                          approval=None, result=None, **updates)\n\n    def generate(self, state: State):\n        if self.budget.calls >= self.budget.limit:\n            return self.fail(\"generate\", \"attempts_exhausted\")\n        try:\n            messages = messages_for(state[\"question\"], state[\"context\"], state[\"feedback\"])\n        except (ValueError, TypeError, KeyError, UnicodeError):\n            return self.fail(\"generate\", \"prompt_error\")\n        try:\n            reply = self.budget.complete(messages)\n        except Exception:\n            return self.fail(\"generate\", \"provider_error\")\n        try:\n            draft = parse_draft(reply.output_text)\n        except (ValueError, TypeError, AttributeError, UnicodeError):\n            return self.recover(\"generate\", \"DRAFT_INVALID\", \"DRAFT_INVALID\")\n        if draft.needs_clarification:\n            prompt = restate_prompt(\"Restate the full question with the desired metric, filters and period.\")\n            return self.pending(\"generate\", prompt, \"model_clarification\")\n        record = Generation(\"GRAPH\", \"draft\", state[\"selected_tables\"], 1, draft)\n        return self.event(\"generate\", \"draft\", \"validate\", draft=record,\n                          approval=None, result=None)\n\n    def validate(self, state: State):\n        decision = validate_generation(state[\"draft\"], state[\"selected_tables\"])\n        if not decision.allowed:\n            hint = validation_feedback(decision.code)\n            return self.recover(\"validate\", hint or \"policy_denied\", hint)\n        return self.event(\"validate\", \"OK\", \"execute\", approval=decision)\n\n    def execute(self, state: State):\n        approval = state[\"approval\"]\n        if approval is None or not approval.allowed:\n            return self.fail(\"execute\", \"approval_required\")\n        try:\n            preview = safe_preview(approval)\n        except (ValueError, TypeError, AttributeError):\n            return self.fail(\"execute\", \"preview_error\")\n",
      "highlight": [
        [
          106,
          113
        ]
      ],
      "goal": "Require an exact prior approval before executing",
      "mentor": [
        "Check the validator result again at the execution transition. Build a safe redacted display preview separately; if preview generation fails, terminate rather than exposing raw generated text."
      ],
      "check": "What SQL is included in the trace or display preview?",
      "links": [
        51,
        32
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:52"
    },
    {
      "id": 53,
      "title": "Execute through the existing read-only boundary",
      "phase": "Generate validate and execute",
      "path": "src/sql_correction/nodes.py",
      "snapshot": "import sqlite3\nfrom pathlib import Path\nfrom schema_link.context import build_context\nfrom sql_clarify.rules import find_rule, vague_recent\nfrom sql_clarify.session import choice_prompt, restate_prompt\nfrom sql_clarify.state import check_question\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import parse_draft\nfrom sql_validator.validator import validate_generation\nfrom sql_executor.executor import execute_validated\nfrom sql_executor.contract import ERRORS\nfrom .budget import Budget\nfrom .feedback import HINTS, messages_for, safe_preview, validation_feedback\nfrom .state import State, Trace\n\n\nclass Nodes:\n    def __init__(self, path: Path, budget: Budget, choice: str | None, timeout: float):\n        self.path = path\n        self.budget = budget\n        self.choice = choice\n        self.timeout = timeout\n\n    def event(self, node, outcome, target, **updates):\n        return dict(next_node=target, trace=[Trace(node, outcome, self.budget.calls)], **updates)\n\n    def fail(self, node, reason, **updates):\n        return self.event(node, reason, \"finish\", status=\"failed\", reason=reason,\n                          draft=None, approval=None, result=None, **updates)\n\n    def pending(self, node, clarification, reason):\n        return self.event(node, reason, \"finish\", status=\"clarification\", reason=reason,\n                          clarification=clarification.model_dump(), draft=None,\n                          approval=None, result=None)\n\n    def clarify(self, state: State):\n        try:\n            question = check_question(state[\"question\"])\n        except (ValueError, TypeError, UnicodeError):\n            return self.fail(\"clarify\", \"question_denied\")\n        rule = find_rule(question)\n        if rule is not None:\n            options = {option.id: option for option in rule.options}\n            if self.choice not in options:\n                return self.pending(\"clarify\", choice_prompt(rule), \"choice_required\")\n            question = options[self.choice].resolved_question\n        elif self.choice is not None:\n            return self.fail(\"clarify\", \"unexpected_choice\")\n        if vague_recent(question):\n            prompt = restate_prompt(\"Restate the full question with an explicit metric and period.\")\n            return self.pending(\"clarify\", prompt, \"restatement_required\")\n        return self.event(\"clarify\", \"resolved\" if rule else \"clear\", \"select\",\n                          question=question)\n\n    def select(self, state: State):\n        try:\n            context = build_context(self.path, state[\"question\"])\n        except (ValueError, OSError, sqlite3.Error):\n            return self.fail(\"select\", \"context_error\")\n        status = context[\"status\"]\n        if status in (\"clarify\", \"unknown\"):\n            prompt = restate_prompt(\"Restate the question using a specific approved business metric.\")\n            return self.pending(\"select\", prompt, \"metric_required\")\n        if status != \"linked\":\n            return self.fail(\"select\", \"context_denied\")\n        return self.event(\"select\", \"linked\", \"generate\", context=context,\n                          selected_tables=tuple(context[\"selected_tables\"]))\n\n    def recover(self, node, code, feedback, **updates):\n        if feedback is None:\n            return self.fail(node, code, **updates)\n        if self.budget.calls >= self.budget.limit:\n            return self.event(node, code, \"finish\", status=\"failed\", reason=\"attempts_exhausted\", feedback=feedback, draft=None, approval=None, result=None, **updates)\n        return self.event(node, code, \"generate\", feedback=feedback, draft=None,\n                          approval=None, result=None, **updates)\n\n    def generate(self, state: State):\n        if self.budget.calls >= self.budget.limit:\n            return self.fail(\"generate\", \"attempts_exhausted\")\n        try:\n            messages = messages_for(state[\"question\"], state[\"context\"], state[\"feedback\"])\n        except (ValueError, TypeError, KeyError, UnicodeError):\n            return self.fail(\"generate\", \"prompt_error\")\n        try:\n            reply = self.budget.complete(messages)\n        except Exception:\n            return self.fail(\"generate\", \"provider_error\")\n        try:\n            draft = parse_draft(reply.output_text)\n        except (ValueError, TypeError, AttributeError, UnicodeError):\n            return self.recover(\"generate\", \"DRAFT_INVALID\", \"DRAFT_INVALID\")\n        if draft.needs_clarification:\n            prompt = restate_prompt(\"Restate the full question with the desired metric, filters and period.\")\n            return self.pending(\"generate\", prompt, \"model_clarification\")\n        record = Generation(\"GRAPH\", \"draft\", state[\"selected_tables\"], 1, draft)\n        return self.event(\"generate\", \"draft\", \"validate\", draft=record,\n                          approval=None, result=None)\n\n    def validate(self, state: State):\n        decision = validate_generation(state[\"draft\"], state[\"selected_tables\"])\n        if not decision.allowed:\n            hint = validation_feedback(decision.code)\n            return self.recover(\"validate\", hint or \"policy_denied\", hint)\n        return self.event(\"validate\", \"OK\", \"execute\", approval=decision)\n\n    def execute(self, state: State):\n        approval = state[\"approval\"]\n        if approval is None or not approval.allowed:\n            return self.fail(\"execute\", \"approval_required\")\n        try:\n            preview = safe_preview(approval)\n        except (ValueError, TypeError, AttributeError):\n            return self.fail(\"execute\", \"preview_error\")\n        result = execute_validated(self.path, approval, state[\"selected_tables\"],\n                                   timeout_seconds=self.timeout)\n        display = dict(last_safe_sql=preview, last_safe_attempt=self.budget.calls)\n        if result.status == \"ok\":\n            return self.event(\"execute\", \"OK\", \"finish\", status=\"ok\", reason=\"executed\",\n                              result=result, feedback=None, **display)\n",
      "highlight": [
        [
          114,
          119
        ]
      ],
      "goal": "Execute through the existing read-only boundary",
      "mentor": [
        "Pass the exact approval to M08 along with the same trusted selected tables. Preserve only a redacted preview and its observed attempt number for possible failure reporting."
      ],
      "check": "Which function independently rechecks and executes SQL?",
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
      "title": "Route controlled database failures without relaxing policy",
      "phase": "Generate validate and execute",
      "path": "src/sql_correction/nodes.py",
      "snapshot": "import sqlite3\nfrom pathlib import Path\nfrom schema_link.context import build_context\nfrom sql_clarify.rules import find_rule, vague_recent\nfrom sql_clarify.session import choice_prompt, restate_prompt\nfrom sql_clarify.state import check_question\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import parse_draft\nfrom sql_validator.validator import validate_generation\nfrom sql_executor.executor import execute_validated\nfrom sql_executor.contract import ERRORS\nfrom .budget import Budget\nfrom .feedback import HINTS, messages_for, safe_preview, validation_feedback\nfrom .state import State, Trace\n\n\nclass Nodes:\n    def __init__(self, path: Path, budget: Budget, choice: str | None, timeout: float):\n        self.path = path\n        self.budget = budget\n        self.choice = choice\n        self.timeout = timeout\n\n    def event(self, node, outcome, target, **updates):\n        return dict(next_node=target, trace=[Trace(node, outcome, self.budget.calls)], **updates)\n\n    def fail(self, node, reason, **updates):\n        return self.event(node, reason, \"finish\", status=\"failed\", reason=reason,\n                          draft=None, approval=None, result=None, **updates)\n\n    def pending(self, node, clarification, reason):\n        return self.event(node, reason, \"finish\", status=\"clarification\", reason=reason,\n                          clarification=clarification.model_dump(), draft=None,\n                          approval=None, result=None)\n\n    def clarify(self, state: State):\n        try:\n            question = check_question(state[\"question\"])\n        except (ValueError, TypeError, UnicodeError):\n            return self.fail(\"clarify\", \"question_denied\")\n        rule = find_rule(question)\n        if rule is not None:\n            options = {option.id: option for option in rule.options}\n            if self.choice not in options:\n                return self.pending(\"clarify\", choice_prompt(rule), \"choice_required\")\n            question = options[self.choice].resolved_question\n        elif self.choice is not None:\n            return self.fail(\"clarify\", \"unexpected_choice\")\n        if vague_recent(question):\n            prompt = restate_prompt(\"Restate the full question with an explicit metric and period.\")\n            return self.pending(\"clarify\", prompt, \"restatement_required\")\n        return self.event(\"clarify\", \"resolved\" if rule else \"clear\", \"select\",\n                          question=question)\n\n    def select(self, state: State):\n        try:\n            context = build_context(self.path, state[\"question\"])\n        except (ValueError, OSError, sqlite3.Error):\n            return self.fail(\"select\", \"context_error\")\n        status = context[\"status\"]\n        if status in (\"clarify\", \"unknown\"):\n            prompt = restate_prompt(\"Restate the question using a specific approved business metric.\")\n            return self.pending(\"select\", prompt, \"metric_required\")\n        if status != \"linked\":\n            return self.fail(\"select\", \"context_denied\")\n        return self.event(\"select\", \"linked\", \"generate\", context=context,\n                          selected_tables=tuple(context[\"selected_tables\"]))\n\n    def recover(self, node, code, feedback, **updates):\n        if feedback is None:\n            return self.fail(node, code, **updates)\n        if self.budget.calls >= self.budget.limit:\n            return self.event(node, code, \"finish\", status=\"failed\", reason=\"attempts_exhausted\", feedback=feedback, draft=None, approval=None, result=None, **updates)\n        return self.event(node, code, \"generate\", feedback=feedback, draft=None,\n                          approval=None, result=None, **updates)\n\n    def generate(self, state: State):\n        if self.budget.calls >= self.budget.limit:\n            return self.fail(\"generate\", \"attempts_exhausted\")\n        try:\n            messages = messages_for(state[\"question\"], state[\"context\"], state[\"feedback\"])\n        except (ValueError, TypeError, KeyError, UnicodeError):\n            return self.fail(\"generate\", \"prompt_error\")\n        try:\n            reply = self.budget.complete(messages)\n        except Exception:\n            return self.fail(\"generate\", \"provider_error\")\n        try:\n            draft = parse_draft(reply.output_text)\n        except (ValueError, TypeError, AttributeError, UnicodeError):\n            return self.recover(\"generate\", \"DRAFT_INVALID\", \"DRAFT_INVALID\")\n        if draft.needs_clarification:\n            prompt = restate_prompt(\"Restate the full question with the desired metric, filters and period.\")\n            return self.pending(\"generate\", prompt, \"model_clarification\")\n        record = Generation(\"GRAPH\", \"draft\", state[\"selected_tables\"], 1, draft)\n        return self.event(\"generate\", \"draft\", \"validate\", draft=record,\n                          approval=None, result=None)\n\n    def validate(self, state: State):\n        decision = validate_generation(state[\"draft\"], state[\"selected_tables\"])\n        if not decision.allowed:\n            hint = validation_feedback(decision.code)\n            return self.recover(\"validate\", hint or \"policy_denied\", hint)\n        return self.event(\"validate\", \"OK\", \"execute\", approval=decision)\n\n    def execute(self, state: State):\n        approval = state[\"approval\"]\n        if approval is None or not approval.allowed:\n            return self.fail(\"execute\", \"approval_required\")\n        try:\n            preview = safe_preview(approval)\n        except (ValueError, TypeError, AttributeError):\n            return self.fail(\"execute\", \"preview_error\")\n        result = execute_validated(self.path, approval, state[\"selected_tables\"],\n                                   timeout_seconds=self.timeout)\n        display = dict(last_safe_sql=preview, last_safe_attempt=self.budget.calls)\n        if result.status == \"ok\":\n            return self.event(\"execute\", \"OK\", \"finish\", status=\"ok\", reason=\"executed\",\n                              result=result, feedback=None, **display)\n        hint = result.code if result.code in {\"DATABASE\", \"TIMEOUT\", \"RESULT_SIZE\", \"RESULT_LIMIT\"} else None\n        code = result.code if result.code in ERRORS else \"execution_denied\"\n        return self.recover(\"execute\", code, hint, **display)\n\n    def finish(self, state: State):\n        return self.event(\"finish\", state[\"status\"], \"end\")\n",
      "highlight": [
        [
          120,
          125
        ]
      ],
      "goal": "Route controlled database failures without relaxing policy",
      "mentor": [
        "Allow regeneration only for known repairable database outcomes. Authorization, schema and configuration failures remain terminal; every retry returns to generation and must obtain its own approval."
      ],
      "check": "Can ACCESS or SCHEMA database failures authorize another less restricted query?",
      "links": [
        47
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:54"
    },
    {
      "id": 55,
      "title": "Create the LangGraph orchestration module",
      "phase": "Compile the graph and CLI",
      "path": "src/sql_correction/graph.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the LangGraph orchestration module",
      "mentor": [
        "Create an orchestration module after implementing individual nodes. The actual StateGraph compiles controlled transitions, maintains state and stops through independent attempt and recursion limits."
      ],
      "check": "What is LangGraph's role?",
      "links": [],
      "command": "touch src/sql_correction/graph.py",
      "output": "Expected: empty src/sql_correction/graph.py created.",
      "focus": null,
      "eventId": "file:src/sql_correction/graph.py"
    },
    {
      "id": 56,
      "title": "Import the real graph runtime and state",
      "phase": "Compile the graph and CLI",
      "path": "src/sql_correction/graph.py",
      "snapshot": "from dataclasses import asdict\nfrom math import isfinite\nfrom pathlib import Path\nfrom langgraph.errors import GraphRecursionError\nfrom langgraph.graph import END, START, StateGraph\nfrom langsmith import tracing_context\n",
      "highlight": [
        [
          1,
          6
        ]
      ],
      "goal": "Import the real graph runtime and state",
      "mentor": [
        "Import LangGraph's actual state graph, start and end markers, plus its recursion guard. Disable external tracing during graph execution to avoid transmitting question and context data."
      ],
      "check": "Which error represents the independent graph step ceiling?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:56"
    },
    {
      "id": 57,
      "title": "Import trusted application limits and dependencies",
      "phase": "Compile the graph and CLI",
      "path": "src/sql_correction/graph.py",
      "snapshot": "from dataclasses import asdict\nfrom math import isfinite\nfrom pathlib import Path\nfrom langgraph.errors import GraphRecursionError\nfrom langgraph.graph import END, START, StateGraph\nfrom langsmith import tracing_context\nfrom .budget import Budget\nfrom .nodes import Nodes\nfrom .state import MAX_ATTEMPTS, RECURSION_LIMIT, Trace, initial\n",
      "highlight": [
        [
          7,
          9
        ]
      ],
      "goal": "Import trusted application limits and dependencies",
      "mentor": [
        "Bring in the already implemented provider counter and node collection. The compiled graph will depend on these actual Python functions rather than model selected tool names."
      ],
      "check": "Where are transition functions implemented?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:57"
    },
    {
      "id": 58,
      "title": "Connect the typed graph state",
      "phase": "Compile the graph and CLI",
      "path": "src/sql_correction/graph.py",
      "snapshot": "from dataclasses import asdict\nfrom math import isfinite\nfrom pathlib import Path\nfrom langgraph.errors import GraphRecursionError\nfrom langgraph.graph import END, START, StateGraph\nfrom langsmith import tracing_context\nfrom .budget import Budget\nfrom .nodes import Nodes\nfrom .state import MAX_ATTEMPTS, RECURSION_LIMIT, Trace, initial\nfrom .state import State\n\n\nEDGES = {\n    \"clarify\": (\"select\", \"finish\"),\n    \"select\": (\"generate\", \"finish\"),\n    \"generate\": (\"validate\", \"generate\", \"finish\"),\n",
      "highlight": [
        [
          10,
          16
        ]
      ],
      "goal": "Connect the typed graph state",
      "mentor": [
        "Import the typed state definition for graph construction. Explicitly list each legal transition in application code so the model cannot introduce a tool or choose arbitrary destinations."
      ],
      "check": "Who determines allowed next nodes?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:58"
    },
    {
      "id": 59,
      "title": "Allow execution only after validation",
      "phase": "Compile the graph and CLI",
      "path": "src/sql_correction/graph.py",
      "snapshot": "from dataclasses import asdict\nfrom math import isfinite\nfrom pathlib import Path\nfrom langgraph.errors import GraphRecursionError\nfrom langgraph.graph import END, START, StateGraph\nfrom langsmith import tracing_context\nfrom .budget import Budget\nfrom .nodes import Nodes\nfrom .state import MAX_ATTEMPTS, RECURSION_LIMIT, Trace, initial\nfrom .state import State\n\n\nEDGES = {\n    \"clarify\": (\"select\", \"finish\"),\n    \"select\": (\"generate\", \"finish\"),\n    \"generate\": (\"validate\", \"generate\", \"finish\"),\n    \"validate\": (\"execute\", \"generate\", \"finish\"),\n    \"execute\": (\"generate\", \"finish\"),\n}\n",
      "highlight": [
        [
          17,
          19
        ]
      ],
      "goal": "Allow execution only after validation",
      "mentor": [
        "Complete the legal transition map with the validator and executor routes. The only incoming edge to execute comes from validation; failed attempts return to generation."
      ],
      "check": "Which node has an edge into execute?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:59"
    },
    {
      "id": 60,
      "title": "Compile the real bounded StateGraph",
      "phase": "Compile the graph and CLI",
      "path": "src/sql_correction/graph.py",
      "snapshot": "from dataclasses import asdict\nfrom math import isfinite\nfrom pathlib import Path\nfrom langgraph.errors import GraphRecursionError\nfrom langgraph.graph import END, START, StateGraph\nfrom langsmith import tracing_context\nfrom .budget import Budget\nfrom .nodes import Nodes\nfrom .state import MAX_ATTEMPTS, RECURSION_LIMIT, Trace, initial\nfrom .state import State\n\n\nEDGES = {\n    \"clarify\": (\"select\", \"finish\"),\n    \"select\": (\"generate\", \"finish\"),\n    \"generate\": (\"validate\", \"generate\", \"finish\"),\n    \"validate\": (\"execute\", \"generate\", \"finish\"),\n    \"execute\": (\"generate\", \"finish\"),\n}\n\n\ndef build_graph(nodes: Nodes):\n    builder = StateGraph(State)\n    for node, targets in EDGES.items():\n        builder.add_node(node, getattr(nodes, node))\n        builder.add_conditional_edges(node, lambda s: s[\"next_node\"], {t: t for t in targets})\n    builder.add_node(\"finish\", nodes.finish)\n    builder.add_edge(START, \"clarify\")\n    builder.add_edge(\"finish\", END)\n",
      "highlight": [
        [
          22,
          29
        ]
      ],
      "goal": "Compile the real bounded StateGraph",
      "mentor": [
        "Register each node and its allowed conditional destinations in LangGraph. State selects only an enumerated destination, and the separate finish node always leads to END."
      ],
      "check": "What does compile produce?",
      "links": [
        59,
        58
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:60"
    },
    {
      "id": 61,
      "title": "Return the executable graph object",
      "phase": "Compile the graph and CLI",
      "path": "src/sql_correction/graph.py",
      "snapshot": "from dataclasses import asdict\nfrom math import isfinite\nfrom pathlib import Path\nfrom langgraph.errors import GraphRecursionError\nfrom langgraph.graph import END, START, StateGraph\nfrom langsmith import tracing_context\nfrom .budget import Budget\nfrom .nodes import Nodes\nfrom .state import MAX_ATTEMPTS, RECURSION_LIMIT, Trace, initial\nfrom .state import State\n\n\nEDGES = {\n    \"clarify\": (\"select\", \"finish\"),\n    \"select\": (\"generate\", \"finish\"),\n    \"generate\": (\"validate\", \"generate\", \"finish\"),\n    \"validate\": (\"execute\", \"generate\", \"finish\"),\n    \"execute\": (\"generate\", \"finish\"),\n}\n\n\ndef build_graph(nodes: Nodes):\n    builder = StateGraph(State)\n    for node, targets in EDGES.items():\n        builder.add_node(node, getattr(nodes, node))\n        builder.add_conditional_edges(node, lambda s: s[\"next_node\"], {t: t for t in targets})\n    builder.add_node(\"finish\", nodes.finish)\n    builder.add_edge(START, \"clarify\")\n    builder.add_edge(\"finish\", END)\n    return builder.compile()\n",
      "highlight": [
        [
          30,
          30
        ]
      ],
      "goal": "Return the executable graph object",
      "mentor": [
        "Compile the configured graph so the runtime can stream actual completed state transitions. The graph does not need a server or checkpoint store to run locally."
      ],
      "check": "Does compilation invoke the model?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:61"
    },
    {
      "id": 62,
      "title": "Project safe state into a public structured report",
      "phase": "Compile the graph and CLI",
      "path": "src/sql_correction/graph.py",
      "snapshot": "from dataclasses import asdict\nfrom math import isfinite\nfrom pathlib import Path\nfrom langgraph.errors import GraphRecursionError\nfrom langgraph.graph import END, START, StateGraph\nfrom langsmith import tracing_context\nfrom .budget import Budget\nfrom .nodes import Nodes\nfrom .state import MAX_ATTEMPTS, RECURSION_LIMIT, Trace, initial\nfrom .state import State\n\n\nEDGES = {\n    \"clarify\": (\"select\", \"finish\"),\n    \"select\": (\"generate\", \"finish\"),\n    \"generate\": (\"validate\", \"generate\", \"finish\"),\n    \"validate\": (\"execute\", \"generate\", \"finish\"),\n    \"execute\": (\"generate\", \"finish\"),\n}\n\n\ndef build_graph(nodes: Nodes):\n    builder = StateGraph(State)\n    for node, targets in EDGES.items():\n        builder.add_node(node, getattr(nodes, node))\n        builder.add_conditional_edges(node, lambda s: s[\"next_node\"], {t: t for t in targets})\n    builder.add_node(\"finish\", nodes.finish)\n    builder.add_edge(START, \"clarify\")\n    builder.add_edge(\"finish\", END)\n    return builder.compile()\n\n\ndef report(state: State, budget: Budget) -> dict:\n    result = state[\"result\"] if state[\"status\"] == \"ok\" else None\n    return dict(status=state[\"status\"], reason=state[\"reason\"], attempts=budget.calls,\n                selected_tables=list(state[\"selected_tables\"]), clarification=state[\"clarification\"],\n                last_feedback=state[\"feedback\"], last_safe_sql=state[\"last_safe_sql\"],\n                last_safe_attempt=state[\"last_safe_attempt\"],\n                result=result.to_dict() if result else None,\n                trace=[asdict(t) for t in state[\"trace\"]])\n",
      "highlight": [
        [
          33,
          40
        ]
      ],
      "goal": "Project safe state into a public structured report",
      "mentor": [
        "Construct a report that exposes only controlled status, attempts, approved tables, clarification, redacted SQL and actual successful execution. The raw draft and internal message context remain private."
      ],
      "check": "Why omit full graph state from the report?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:62"
    },
    {
      "id": 63,
      "title": "Accept only trusted bounded run settings",
      "phase": "Compile the graph and CLI",
      "path": "src/sql_correction/graph.py",
      "snapshot": "from dataclasses import asdict\nfrom math import isfinite\nfrom pathlib import Path\nfrom langgraph.errors import GraphRecursionError\nfrom langgraph.graph import END, START, StateGraph\nfrom langsmith import tracing_context\nfrom .budget import Budget\nfrom .nodes import Nodes\nfrom .state import MAX_ATTEMPTS, RECURSION_LIMIT, Trace, initial\nfrom .state import State\n\n\nEDGES = {\n    \"clarify\": (\"select\", \"finish\"),\n    \"select\": (\"generate\", \"finish\"),\n    \"generate\": (\"validate\", \"generate\", \"finish\"),\n    \"validate\": (\"execute\", \"generate\", \"finish\"),\n    \"execute\": (\"generate\", \"finish\"),\n}\n\n\ndef build_graph(nodes: Nodes):\n    builder = StateGraph(State)\n    for node, targets in EDGES.items():\n        builder.add_node(node, getattr(nodes, node))\n        builder.add_conditional_edges(node, lambda s: s[\"next_node\"], {t: t for t in targets})\n    builder.add_node(\"finish\", nodes.finish)\n    builder.add_edge(START, \"clarify\")\n    builder.add_edge(\"finish\", END)\n    return builder.compile()\n\n\ndef report(state: State, budget: Budget) -> dict:\n    result = state[\"result\"] if state[\"status\"] == \"ok\" else None\n    return dict(status=state[\"status\"], reason=state[\"reason\"], attempts=budget.calls,\n                selected_tables=list(state[\"selected_tables\"]), clarification=state[\"clarification\"],\n                last_feedback=state[\"feedback\"], last_safe_sql=state[\"last_safe_sql\"],\n                last_safe_attempt=state[\"last_safe_attempt\"],\n                result=result.to_dict() if result else None,\n                trace=[asdict(t) for t in state[\"trace\"]])\n\n\ndef run(path: Path, question: str, provider, *, choice: str | None = None,\n        attempt_limit: int = MAX_ATTEMPTS, recursion_limit: int = RECURSION_LIMIT,\n        timeout: float = 5.0) -> dict:\n    if type(attempt_limit) is not int or not 1 <= attempt_limit <= MAX_ATTEMPTS:\n        raise ValueError(\"invalid_attempt_limit\")\n    if type(recursion_limit) is not int or not 1 <= recursion_limit <= RECURSION_LIMIT:\n        raise ValueError(\"invalid_recursion_limit\")\n",
      "highlight": [
        [
          43,
          49
        ]
      ],
      "goal": "Accept only trusted bounded run settings",
      "mentor": [
        "Define a single run entry point with optional caller choice and lower limits. Validate the attempt and recursion ceilings before constructing the provider wrapper or graph."
      ],
      "check": "Can a caller set a limit of four generation attempts?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:63"
    },
    {
      "id": 64,
      "title": "Validate the remaining trusted execution options",
      "phase": "Compile the graph and CLI",
      "path": "src/sql_correction/graph.py",
      "snapshot": "from dataclasses import asdict\nfrom math import isfinite\nfrom pathlib import Path\nfrom langgraph.errors import GraphRecursionError\nfrom langgraph.graph import END, START, StateGraph\nfrom langsmith import tracing_context\nfrom .budget import Budget\nfrom .nodes import Nodes\nfrom .state import MAX_ATTEMPTS, RECURSION_LIMIT, Trace, initial\nfrom .state import State\n\n\nEDGES = {\n    \"clarify\": (\"select\", \"finish\"),\n    \"select\": (\"generate\", \"finish\"),\n    \"generate\": (\"validate\", \"generate\", \"finish\"),\n    \"validate\": (\"execute\", \"generate\", \"finish\"),\n    \"execute\": (\"generate\", \"finish\"),\n}\n\n\ndef build_graph(nodes: Nodes):\n    builder = StateGraph(State)\n    for node, targets in EDGES.items():\n        builder.add_node(node, getattr(nodes, node))\n        builder.add_conditional_edges(node, lambda s: s[\"next_node\"], {t: t for t in targets})\n    builder.add_node(\"finish\", nodes.finish)\n    builder.add_edge(START, \"clarify\")\n    builder.add_edge(\"finish\", END)\n    return builder.compile()\n\n\ndef report(state: State, budget: Budget) -> dict:\n    result = state[\"result\"] if state[\"status\"] == \"ok\" else None\n    return dict(status=state[\"status\"], reason=state[\"reason\"], attempts=budget.calls,\n                selected_tables=list(state[\"selected_tables\"]), clarification=state[\"clarification\"],\n                last_feedback=state[\"feedback\"], last_safe_sql=state[\"last_safe_sql\"],\n                last_safe_attempt=state[\"last_safe_attempt\"],\n                result=result.to_dict() if result else None,\n                trace=[asdict(t) for t in state[\"trace\"]])\n\n\ndef run(path: Path, question: str, provider, *, choice: str | None = None,\n        attempt_limit: int = MAX_ATTEMPTS, recursion_limit: int = RECURSION_LIMIT,\n        timeout: float = 5.0) -> dict:\n    if type(attempt_limit) is not int or not 1 <= attempt_limit <= MAX_ATTEMPTS:\n        raise ValueError(\"invalid_attempt_limit\")\n    if type(recursion_limit) is not int or not 1 <= recursion_limit <= RECURSION_LIMIT:\n        raise ValueError(\"invalid_recursion_limit\")\n    if type(timeout) not in (int, float) or not isfinite(timeout) or not 0 < timeout <= 5:\n        raise ValueError(\"invalid_timeout\")\n    if not isinstance(path, Path) or (choice is not None and not isinstance(choice, str)):\n        raise ValueError(\"invalid_run_options\")\n    budget = Budget(provider, attempt_limit)\n    state = initial(question)\n    graph = build_graph(Nodes(path, budget, choice, timeout))\n",
      "highlight": [
        [
          50,
          56
        ]
      ],
      "goal": "Validate the remaining trusted execution options",
      "mentor": [
        "Validate the per query timeout and caller input types independently of provider text. Keep malformed caller settings out of the graph before any database or provider operation."
      ],
      "check": "Why reject nonfinite timeout settings?",
      "links": [
        34,
        60
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:64"
    },
    {
      "id": 65,
      "title": "Stream real graph state with an independent recursion guard",
      "phase": "Compile the graph and CLI",
      "path": "src/sql_correction/graph.py",
      "snapshot": "from dataclasses import asdict\nfrom math import isfinite\nfrom pathlib import Path\nfrom langgraph.errors import GraphRecursionError\nfrom langgraph.graph import END, START, StateGraph\nfrom langsmith import tracing_context\nfrom .budget import Budget\nfrom .nodes import Nodes\nfrom .state import MAX_ATTEMPTS, RECURSION_LIMIT, Trace, initial\nfrom .state import State\n\n\nEDGES = {\n    \"clarify\": (\"select\", \"finish\"),\n    \"select\": (\"generate\", \"finish\"),\n    \"generate\": (\"validate\", \"generate\", \"finish\"),\n    \"validate\": (\"execute\", \"generate\", \"finish\"),\n    \"execute\": (\"generate\", \"finish\"),\n}\n\n\ndef build_graph(nodes: Nodes):\n    builder = StateGraph(State)\n    for node, targets in EDGES.items():\n        builder.add_node(node, getattr(nodes, node))\n        builder.add_conditional_edges(node, lambda s: s[\"next_node\"], {t: t for t in targets})\n    builder.add_node(\"finish\", nodes.finish)\n    builder.add_edge(START, \"clarify\")\n    builder.add_edge(\"finish\", END)\n    return builder.compile()\n\n\ndef report(state: State, budget: Budget) -> dict:\n    result = state[\"result\"] if state[\"status\"] == \"ok\" else None\n    return dict(status=state[\"status\"], reason=state[\"reason\"], attempts=budget.calls,\n                selected_tables=list(state[\"selected_tables\"]), clarification=state[\"clarification\"],\n                last_feedback=state[\"feedback\"], last_safe_sql=state[\"last_safe_sql\"],\n                last_safe_attempt=state[\"last_safe_attempt\"],\n                result=result.to_dict() if result else None,\n                trace=[asdict(t) for t in state[\"trace\"]])\n\n\ndef run(path: Path, question: str, provider, *, choice: str | None = None,\n        attempt_limit: int = MAX_ATTEMPTS, recursion_limit: int = RECURSION_LIMIT,\n        timeout: float = 5.0) -> dict:\n    if type(attempt_limit) is not int or not 1 <= attempt_limit <= MAX_ATTEMPTS:\n        raise ValueError(\"invalid_attempt_limit\")\n    if type(recursion_limit) is not int or not 1 <= recursion_limit <= RECURSION_LIMIT:\n        raise ValueError(\"invalid_recursion_limit\")\n    if type(timeout) not in (int, float) or not isfinite(timeout) or not 0 < timeout <= 5:\n        raise ValueError(\"invalid_timeout\")\n    if not isinstance(path, Path) or (choice is not None and not isinstance(choice, str)):\n        raise ValueError(\"invalid_run_options\")\n    budget = Budget(provider, attempt_limit)\n    state = initial(question)\n    graph = build_graph(Nodes(path, budget, choice, timeout))\n    try:\n        with tracing_context(enabled=False):\n            for state in graph.stream(state, config={\"recursion_limit\": recursion_limit}, stream_mode=\"values\"):\n                pass\n    except GraphRecursionError:\n        state = dict(state, status=\"failed\", reason=\"recursion_limit\", result=None,\n                     trace=state[\"trace\"] + [Trace(\"guard\", \"recursion_limit\", budget.calls)])\n    return report(state, budget)\n",
      "highlight": [
        [
          57,
          64
        ]
      ],
      "goal": "Stream real graph state with an independent recursion guard",
      "mentor": [
        "Execute the compiled graph with LangSmith tracing disabled and a fixed recursion bound. Save the last completed state so a guard interruption can report actual observed calls."
      ],
      "check": "Why stream state instead of inventing an attempt path?",
      "links": [
        61,
        62
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:65"
    },
    {
      "id": 66,
      "title": "Create deterministic provider scenarios",
      "phase": "Compile the graph and CLI",
      "path": "src/sql_correction/fixture.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create deterministic provider scenarios",
      "mentor": [
        "Define scripted provider responses for repeatable graph verification. Real SQLite permissions and query results remain unchanged; the fixture replaces only the model producing candidate drafts."
      ],
      "check": "Are the scripted replies evidence of model accuracy?",
      "links": [],
      "command": "touch src/sql_correction/fixture.py",
      "output": "Expected: empty src/sql_correction/fixture.py created.",
      "focus": null,
      "eventId": "file:src/sql_correction/fixture.py"
    },
    {
      "id": 67,
      "title": "Reuse the earlier generation and clarification fixtures",
      "phase": "Compile the graph and CLI",
      "path": "src/sql_correction/fixture.py",
      "snapshot": "import json\nfrom prompt_controls.provider import Reply\nfrom sql_draft.fixtures import CASES\nfrom sql_draft.provider import ProviderError\nfrom sql_clarify.fixture import ResolvedFixture\n\n\nGOOD = CASES[\"Q01\"][1]\nINVENTED = \"SELECT COUNT(Customer.InventedColumn) AS customer_count FROM Customer\"\nBAD_AGGREGATE = \"SELECT SUM(SUM(Customer.CustomerId)) AS private_alias FROM Customer\"\n",
      "highlight": [
        [
          1,
          10
        ]
      ],
      "goal": "Reuse the earlier generation and clarification fixtures",
      "mentor": [
        "Import the earlier actual fixtures so successful repairs and resolved choices use the established SQL examples. Script invented columns and invalid aggregate forms only for testing."
      ],
      "check": "Which earlier fixture supplies the resolved choice drafts?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:67"
    },
    {
      "id": 68,
      "title": "Define success repair and exhaustion scenarios",
      "phase": "Compile the graph and CLI",
      "path": "src/sql_correction/fixture.py",
      "snapshot": "import json\nfrom prompt_controls.provider import Reply\nfrom sql_draft.fixtures import CASES\nfrom sql_draft.provider import ProviderError\nfrom sql_clarify.fixture import ResolvedFixture\n\n\nGOOD = CASES[\"Q01\"][1]\nINVENTED = \"SELECT COUNT(Customer.InventedColumn) AS customer_count FROM Customer\"\nBAD_AGGREGATE = \"SELECT SUM(SUM(Customer.CustomerId)) AS private_alias FROM Customer\"\n\n\nSCRIPTS = {\n    \"clean\": (GOOD,), \"column_repair\": (INVENTED, GOOD),\n    \"database_repair\": (BAD_AGGREGATE, GOOD),\n    \"exhaust\": (INVENTED,) * 3,\n    \"last_allowed\": (INVENTED, BAD_AGGREGATE, GOOD),\n    \"unsafe\": (\"SELECT Customer.Email FROM Customer\",) * 3,\n    \"database_exhaust\": (BAD_AGGREGATE,) * 3,\n}\n",
      "highlight": [
        [
          13,
          20
        ]
      ],
      "goal": "Define success repair and exhaustion scenarios",
      "mentor": [
        "Create a finite set of reply sequences, including a first attempt success, two failure types and three permanent invalid drafts. Each sequence is deterministic and explicit."
      ],
      "check": "Which scenario requires all three generation attempts?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:68"
    },
    {
      "id": 69,
      "title": "Define an observable scripted provider",
      "phase": "Compile the graph and CLI",
      "path": "src/sql_correction/fixture.py",
      "snapshot": "import json\nfrom prompt_controls.provider import Reply\nfrom sql_draft.fixtures import CASES\nfrom sql_draft.provider import ProviderError\nfrom sql_clarify.fixture import ResolvedFixture\n\n\nGOOD = CASES[\"Q01\"][1]\nINVENTED = \"SELECT COUNT(Customer.InventedColumn) AS customer_count FROM Customer\"\nBAD_AGGREGATE = \"SELECT SUM(SUM(Customer.CustomerId)) AS private_alias FROM Customer\"\n\n\nSCRIPTS = {\n    \"clean\": (GOOD,), \"column_repair\": (INVENTED, GOOD),\n    \"database_repair\": (BAD_AGGREGATE, GOOD),\n    \"exhaust\": (INVENTED,) * 3,\n    \"last_allowed\": (INVENTED, BAD_AGGREGATE, GOOD),\n    \"unsafe\": (\"SELECT Customer.Email FROM Customer\",) * 3,\n    \"database_exhaust\": (BAD_AGGREGATE,) * 3,\n}\n\n\nclass ScriptedProvider:\n    mode = \"SCRIPTED_FIXTURE\"\n\n    def __init__(self, case: str):\n        self.case = case\n        self.calls = 0\n",
      "highlight": [
        [
          23,
          28
        ]
      ],
      "goal": "Define an observable scripted provider",
      "mentor": [
        "Create a provider with an explicit scenario and a dispatched reply count. This count belongs to the test provider and will be compared against graph accounting."
      ],
      "check": "Why keep a fixture call count independent of the graph?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:69"
    },
    {
      "id": 70,
      "title": "Dispatch fixed candidates through the real draft parser",
      "phase": "Compile the graph and CLI",
      "path": "src/sql_correction/fixture.py",
      "snapshot": "import json\nfrom prompt_controls.provider import Reply\nfrom sql_draft.fixtures import CASES\nfrom sql_draft.provider import ProviderError\nfrom sql_clarify.fixture import ResolvedFixture\n\n\nGOOD = CASES[\"Q01\"][1]\nINVENTED = \"SELECT COUNT(Customer.InventedColumn) AS customer_count FROM Customer\"\nBAD_AGGREGATE = \"SELECT SUM(SUM(Customer.CustomerId)) AS private_alias FROM Customer\"\n\n\nSCRIPTS = {\n    \"clean\": (GOOD,), \"column_repair\": (INVENTED, GOOD),\n    \"database_repair\": (BAD_AGGREGATE, GOOD),\n    \"exhaust\": (INVENTED,) * 3,\n    \"last_allowed\": (INVENTED, BAD_AGGREGATE, GOOD),\n    \"unsafe\": (\"SELECT Customer.Email FROM Customer\",) * 3,\n    \"database_exhaust\": (BAD_AGGREGATE,) * 3,\n}\n\n\nclass ScriptedProvider:\n    mode = \"SCRIPTED_FIXTURE\"\n\n    def __init__(self, case: str):\n        self.case = case\n        self.calls = 0\n\n    def complete(self, messages):\n        index = self.calls\n        self.calls += 1\n        if self.case == \"resolved\":\n            return ResolvedFixture().complete(messages)\n        if json.loads(messages[-1][\"content\"])[\"question\"] != CASES[\"Q01\"][0]:\n            raise ProviderError(\"Use the registered customer count question for this fixture.\")\n",
      "highlight": [
        [
          30,
          36
        ]
      ],
      "goal": "Dispatch fixed candidates through the real draft parser",
      "mentor": [
        "Count fixture calls and delegate the special resolved choice case to the earlier provider. For other cases return exactly one candidate from the named scripted sequence."
      ],
      "check": "Can a scripted provider choose a graph destination?",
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
      "title": "Return the selected explicit fixture candidate",
      "phase": "Compile the graph and CLI",
      "path": "src/sql_correction/fixture.py",
      "snapshot": "import json\nfrom prompt_controls.provider import Reply\nfrom sql_draft.fixtures import CASES\nfrom sql_draft.provider import ProviderError\nfrom sql_clarify.fixture import ResolvedFixture\n\n\nGOOD = CASES[\"Q01\"][1]\nINVENTED = \"SELECT COUNT(Customer.InventedColumn) AS customer_count FROM Customer\"\nBAD_AGGREGATE = \"SELECT SUM(SUM(Customer.CustomerId)) AS private_alias FROM Customer\"\n\n\nSCRIPTS = {\n    \"clean\": (GOOD,), \"column_repair\": (INVENTED, GOOD),\n    \"database_repair\": (BAD_AGGREGATE, GOOD),\n    \"exhaust\": (INVENTED,) * 3,\n    \"last_allowed\": (INVENTED, BAD_AGGREGATE, GOOD),\n    \"unsafe\": (\"SELECT Customer.Email FROM Customer\",) * 3,\n    \"database_exhaust\": (BAD_AGGREGATE,) * 3,\n}\n\n\nclass ScriptedProvider:\n    mode = \"SCRIPTED_FIXTURE\"\n\n    def __init__(self, case: str):\n        self.case = case\n        self.calls = 0\n\n    def complete(self, messages):\n        index = self.calls\n        self.calls += 1\n        if self.case == \"resolved\":\n            return ResolvedFixture().complete(messages)\n        if json.loads(messages[-1][\"content\"])[\"question\"] != CASES[\"Q01\"][0]:\n            raise ProviderError(\"Use the registered customer count question for this fixture.\")\n        sql = SCRIPTS[self.case][index]\n        return Reply(json.dumps(dict(sql=sql, reasoning=\"Scripted learning fixture.\",\n                                    needs_clarification=False, clarifying_question=None)), None)\n",
      "highlight": [
        [
          37,
          39
        ]
      ],
      "goal": "Return the selected explicit fixture candidate",
      "mentor": [
        "Return one scripted SQL candidate for the supported question in the prior structured format. The graph will parse, validate and execute it through the real upstream boundaries."
      ],
      "check": "Do these fixture responses prove a live model can repair SQL?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:71"
    },
    {
      "id": 72,
      "title": "Create the graph command line interface",
      "phase": "Compile the graph and CLI",
      "path": "src/sql_correction/cli.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the graph command line interface",
      "mentor": [
        "Create a small shell interface for the compiled graph. The default mode uses local deterministic replies, while an explicit option permits the existing local Ollama provider."
      ],
      "check": "Does the CLI require a paid model service?",
      "links": [],
      "command": "touch src/sql_correction/cli.py",
      "output": "Expected: empty src/sql_correction/cli.py created.",
      "focus": null,
      "eventId": "file:src/sql_correction/cli.py"
    },
    {
      "id": 73,
      "title": "Import the installed entry point dependencies",
      "phase": "Compile the graph and CLI",
      "path": "src/sql_correction/cli.py",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\nfrom sql_draft.provider import OllamaClient\nfrom .fixture import SCRIPTS, ScriptedProvider\nfrom .graph import run\n",
      "highlight": [
        [
          1,
          6
        ]
      ],
      "goal": "Import the installed entry point dependencies",
      "mentor": [
        "Import argument parsing, JSON serialization and the earlier local model adapter. The command will expose only trusted run settings and the explicitly selected provider mode."
      ],
      "check": "Which previous model client supplies optional live mode?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:73"
    },
    {
      "id": 74,
      "title": "Parse a database path question and clarification choice",
      "phase": "Compile the graph and CLI",
      "path": "src/sql_correction/cli.py",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\nfrom sql_draft.provider import OllamaClient\nfrom .fixture import SCRIPTS, ScriptedProvider\nfrom .graph import run\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Run bounded guarded SQL self-correction.\")\n    parser.add_argument(\"database\", type=Path)\n    parser.add_argument(\"question\")\n    parser.add_argument(\"--choice\")\n    mode = parser.add_mutually_exclusive_group()\n    mode.add_argument(\"--case\", choices=[*SCRIPTS, \"resolved\"], default=\"clean\")\n    mode.add_argument(\"--live\", action=\"store_true\")\n",
      "highlight": [
        [
          9,
          16
        ]
      ],
      "goal": "Parse a database path question and clarification choice",
      "mentor": [
        "Accept an existing database path and natural language question from the shell. A caller can submit an explicit clarification option and select a deterministic case or live local provider."
      ],
      "check": "What CLI argument resolves a known pending choice?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:74"
    },
    {
      "id": 75,
      "title": "Expose the lower trusted run limits",
      "phase": "Compile the graph and CLI",
      "path": "src/sql_correction/cli.py",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\nfrom sql_draft.provider import OllamaClient\nfrom .fixture import SCRIPTS, ScriptedProvider\nfrom .graph import run\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Run bounded guarded SQL self-correction.\")\n    parser.add_argument(\"database\", type=Path)\n    parser.add_argument(\"question\")\n    parser.add_argument(\"--choice\")\n    mode = parser.add_mutually_exclusive_group()\n    mode.add_argument(\"--case\", choices=[*SCRIPTS, \"resolved\"], default=\"clean\")\n    mode.add_argument(\"--live\", action=\"store_true\")\n    parser.add_argument(\"--attempt-limit\", type=int, default=3)\n    parser.add_argument(\"--recursion-limit\", type=int, default=16)\n    parser.add_argument(\"--timeout\", type=float, default=5.0)\n    args = parser.parse_args()\n    provider = OllamaClient() if args.live else ScriptedProvider(args.case)\n",
      "highlight": [
        [
          17,
          21
        ]
      ],
      "goal": "Expose the lower trusted run limits",
      "mentor": [
        "Accept optional lower attempt and recursion limits and the per query deadline. The graph itself validates the maximum values; the CLI cannot grant additional retry credit."
      ],
      "check": "What is the default graph recursion limit?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:75"
    },
    {
      "id": 76,
      "title": "Run the actual graph and emit its safe JSON report",
      "phase": "Compile the graph and CLI",
      "path": "src/sql_correction/cli.py",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\nfrom sql_draft.provider import OllamaClient\nfrom .fixture import SCRIPTS, ScriptedProvider\nfrom .graph import run\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Run bounded guarded SQL self-correction.\")\n    parser.add_argument(\"database\", type=Path)\n    parser.add_argument(\"question\")\n    parser.add_argument(\"--choice\")\n    mode = parser.add_mutually_exclusive_group()\n    mode.add_argument(\"--case\", choices=[*SCRIPTS, \"resolved\"], default=\"clean\")\n    mode.add_argument(\"--live\", action=\"store_true\")\n    parser.add_argument(\"--attempt-limit\", type=int, default=3)\n    parser.add_argument(\"--recursion-limit\", type=int, default=16)\n    parser.add_argument(\"--timeout\", type=float, default=5.0)\n    args = parser.parse_args()\n    provider = OllamaClient() if args.live else ScriptedProvider(args.case)\n    try:\n        report = run(args.database, args.question, provider, choice=args.choice,\n                     attempt_limit=args.attempt_limit, recursion_limit=args.recursion_limit, timeout=args.timeout)\n    except ValueError as exc:\n        parser.error(str(exc))\n    print(json.dumps({\"mode\": provider.mode, **report}, indent=2, allow_nan=False))\n    return {\"ok\": 0, \"clarification\": 2, \"failed\": 1}[report[\"status\"]]\n",
      "highlight": [
        [
          22,
          28
        ]
      ],
      "goal": "Run the actual graph and emit its safe JSON report",
      "mentor": [
        "Call the real graph runner using the trusted options. Report controlled invalid settings via the parser, and return a distinct exit code when clarification remains pending."
      ],
      "check": "Which exit status means a completed successful SQL execution?",
      "links": [
        63
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:76"
    },
    {
      "id": 77,
      "title": "Create real runtime graph regression tests",
      "phase": "Verify real graph paths",
      "path": "tests/test_graph.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create real runtime graph regression tests",
      "mentor": [
        "Write real tests after implementing the graph and CLI. The tests use the pinned database, actual graph runtime and actual previous validators rather than fake graph paths."
      ],
      "check": "What do these tests script?",
      "links": [],
      "command": "touch tests/test_graph.py",
      "output": "Expected: empty tests/test_graph.py created.",
      "focus": null,
      "eventId": "file:tests/test_graph.py"
    },
    {
      "id": 78,
      "title": "Import test tools and the real runtime components",
      "phase": "Verify real graph paths",
      "path": "tests/test_graph.py",
      "snapshot": "import json\nfrom copy import deepcopy\nimport pytest\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\nfrom sql_correction import nodes\nfrom sql_correction.budget import Budget\nfrom sql_correction.feedback import safe_preview\n",
      "highlight": [
        [
          1,
          8
        ]
      ],
      "goal": "Import test tools and the real runtime components",
      "mentor": [
        "Import pytest, the actual Chinook initializer and independent provider reply type. Import the graph and nodes so tests can observe their real dispatches and guarded calls."
      ],
      "check": "Which package initializes the fixture database?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:78"
    },
    {
      "id": 79,
      "title": "Import the actual scripted scenarios and approval validator",
      "phase": "Verify real graph paths",
      "path": "tests/test_graph.py",
      "snapshot": "import json\nfrom copy import deepcopy\nimport pytest\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\nfrom sql_correction import nodes\nfrom sql_correction.budget import Budget\nfrom sql_correction.feedback import safe_preview\nfrom sql_correction.fixture import GOOD, INVENTED, BAD_AGGREGATE, SCRIPTS, ScriptedProvider\nfrom sql_correction.graph import run, build_graph, EDGES\nfrom sql_executor.contract import Execution\nfrom sql_validator.validator import validate_sql\n\n\nQUESTION = \"How many registered customers?\"\nBEST = \"Who are our best customers?\"\n",
      "highlight": [
        [
          9,
          16
        ]
      ],
      "goal": "Import the actual scripted scenarios and approval validator",
      "mentor": [
        "Import the constants from the real scenario module and the actual graph runner. Also import the earlier validator and its result contract for independent boundary assertions."
      ],
      "check": "Can a test inspect an actual approved query independently?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:79"
    },
    {
      "id": 80,
      "title": "Import earlier real deterministic providers for integration tests",
      "phase": "Verify real graph paths",
      "path": "tests/test_graph.py",
      "snapshot": "import json\nfrom copy import deepcopy\nimport pytest\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\nfrom sql_correction import nodes\nfrom sql_correction.budget import Budget\nfrom sql_correction.feedback import safe_preview\nfrom sql_correction.fixture import GOOD, INVENTED, BAD_AGGREGATE, SCRIPTS, ScriptedProvider\nfrom sql_correction.graph import run, build_graph, EDGES\nfrom sql_executor.contract import Execution\nfrom sql_validator.validator import validate_sql\n\n\nQUESTION = \"How many registered customers?\"\nBEST = \"Who are our best customers?\"\n\n\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.fixture import ResolvedFixture\n",
      "highlight": [
        [
          19,
          21
        ]
      ],
      "goal": "Import earlier real deterministic providers for integration tests",
      "mentor": [
        "Reuse both earlier actual generation and clarification fixtures to verify compatibility with the entire learned pipeline. No new hardcoded query is needed for these cases."
      ],
      "check": "Where do the earlier resolved options come from?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:80"
    },
    {
      "id": 81,
      "title": "Initialize the pinned database and capture its bytes",
      "phase": "Verify real graph paths",
      "path": "tests/test_graph.py",
      "snapshot": "import json\nfrom copy import deepcopy\nimport pytest\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\nfrom sql_correction import nodes\nfrom sql_correction.budget import Budget\nfrom sql_correction.feedback import safe_preview\nfrom sql_correction.fixture import GOOD, INVENTED, BAD_AGGREGATE, SCRIPTS, ScriptedProvider\nfrom sql_correction.graph import run, build_graph, EDGES\nfrom sql_executor.contract import Execution\nfrom sql_validator.validator import validate_sql\n\n\nQUESTION = \"How many registered customers?\"\nBEST = \"Who are our best customers?\"\n\n\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.fixture import ResolvedFixture\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n",
      "highlight": [
        [
          24,
          30
        ]
      ],
      "goal": "Initialize the pinned database and capture its bytes",
      "mentor": [
        "Create the official Chinook database once for the test module and record its original bytes. The fixture then checks that all test queries leave it unchanged."
      ],
      "check": "How will tests detect a database modification?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:81"
    },
    {
      "id": 82,
      "title": "Declare expected observed scenario outcomes",
      "phase": "Verify real graph paths",
      "path": "tests/test_graph.py",
      "snapshot": "import json\nfrom copy import deepcopy\nimport pytest\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\nfrom sql_correction import nodes\nfrom sql_correction.budget import Budget\nfrom sql_correction.feedback import safe_preview\nfrom sql_correction.fixture import GOOD, INVENTED, BAD_AGGREGATE, SCRIPTS, ScriptedProvider\nfrom sql_correction.graph import run, build_graph, EDGES\nfrom sql_executor.contract import Execution\nfrom sql_validator.validator import validate_sql\n\n\nQUESTION = \"How many registered customers?\"\nBEST = \"Who are our best customers?\"\n\n\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.fixture import ResolvedFixture\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"case,status,attempts,executions\", [\n    (\"clean\", \"ok\", 1, 1), (\"column_repair\", \"ok\", 2, 1),\n    (\"database_repair\", \"ok\", 2, 2), (\"last_allowed\", \"ok\", 3, 2),\n    (\"exhaust\", \"failed\", 3, 0), (\"unsafe\", \"failed\", 3, 0),\n    (\"database_exhaust\", \"failed\", 3, 3),\n])\ndef test_real_scenario(db, monkeypatch, case, status, attempts, executions):\n",
      "highlight": [
        [
          33,
          39
        ]
      ],
      "goal": "Declare expected observed scenario outcomes",
      "mentor": [
        "Parameterize the successful and failing scenarios using independent expected counts and result statuses. These expectations test the actual outcomes rather than relying on model explanations."
      ],
      "check": "How many dispatches should column repair require?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:82"
    },
    {
      "id": 83,
      "title": "Observe real execution calls without bypassing their guards",
      "phase": "Verify real graph paths",
      "path": "tests/test_graph.py",
      "snapshot": "import json\nfrom copy import deepcopy\nimport pytest\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\nfrom sql_correction import nodes\nfrom sql_correction.budget import Budget\nfrom sql_correction.feedback import safe_preview\nfrom sql_correction.fixture import GOOD, INVENTED, BAD_AGGREGATE, SCRIPTS, ScriptedProvider\nfrom sql_correction.graph import run, build_graph, EDGES\nfrom sql_executor.contract import Execution\nfrom sql_validator.validator import validate_sql\n\n\nQUESTION = \"How many registered customers?\"\nBEST = \"Who are our best customers?\"\n\n\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.fixture import ResolvedFixture\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"case,status,attempts,executions\", [\n    (\"clean\", \"ok\", 1, 1), (\"column_repair\", \"ok\", 2, 1),\n    (\"database_repair\", \"ok\", 2, 2), (\"last_allowed\", \"ok\", 3, 2),\n    (\"exhaust\", \"failed\", 3, 0), (\"unsafe\", \"failed\", 3, 0),\n    (\"database_exhaust\", \"failed\", 3, 3),\n])\ndef test_real_scenario(db, monkeypatch, case, status, attempts, executions):\n    seen = []\n    execute = nodes.execute_validated\n    def observe(path, approval, selected, **opts):\n        assert approval.allowed and selected == (\"Customer\",)\n        assert validate_sql(approval.sql, selected) == approval\n        seen.append(approval)\n        return execute(path, approval, selected, **opts)\n    monkeypatch.setattr(nodes, \"execute_validated\", observe)\n",
      "highlight": [
        [
          40,
          47
        ]
      ],
      "goal": "Observe real execution calls without bypassing their guards",
      "mentor": [
        "Wrap the actual read only execution method only to count invocations and check approvals. The wrapper delegates every call to the original M08 executor unchanged."
      ],
      "check": "Does the execution spy substitute a fake database result?",
      "links": [
        53
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:83"
    },
    {
      "id": 84,
      "title": "Check observed attempts and real result values",
      "phase": "Verify real graph paths",
      "path": "tests/test_graph.py",
      "snapshot": "import json\nfrom copy import deepcopy\nimport pytest\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\nfrom sql_correction import nodes\nfrom sql_correction.budget import Budget\nfrom sql_correction.feedback import safe_preview\nfrom sql_correction.fixture import GOOD, INVENTED, BAD_AGGREGATE, SCRIPTS, ScriptedProvider\nfrom sql_correction.graph import run, build_graph, EDGES\nfrom sql_executor.contract import Execution\nfrom sql_validator.validator import validate_sql\n\n\nQUESTION = \"How many registered customers?\"\nBEST = \"Who are our best customers?\"\n\n\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.fixture import ResolvedFixture\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"case,status,attempts,executions\", [\n    (\"clean\", \"ok\", 1, 1), (\"column_repair\", \"ok\", 2, 1),\n    (\"database_repair\", \"ok\", 2, 2), (\"last_allowed\", \"ok\", 3, 2),\n    (\"exhaust\", \"failed\", 3, 0), (\"unsafe\", \"failed\", 3, 0),\n    (\"database_exhaust\", \"failed\", 3, 3),\n])\ndef test_real_scenario(db, monkeypatch, case, status, attempts, executions):\n    seen = []\n    execute = nodes.execute_validated\n    def observe(path, approval, selected, **opts):\n        assert approval.allowed and selected == (\"Customer\",)\n        assert validate_sql(approval.sql, selected) == approval\n        seen.append(approval)\n        return execute(path, approval, selected, **opts)\n    monkeypatch.setattr(nodes, \"execute_validated\", observe)\n    provider = ScriptedProvider(case)\n    result = run(db, QUESTION, provider)\n    assert (result[\"status\"], result[\"attempts\"], provider.calls, len(seen)) == (status, attempts, attempts, executions)\n    if status == \"ok\":\n        assert result[\"result\"][\"rows\"] == ((59,),)\n    else:\n        assert result[\"reason\"] == \"attempts_exhausted\" and result[\"result\"] is None\n",
      "highlight": [
        [
          48,
          54
        ]
      ],
      "goal": "Check observed attempts and real result values",
      "mentor": [
        "Run the actual graph with the named provider and verify its observed calls and actual execution count. On repair success, assert the result is exactly 59 customers."
      ],
      "check": "What is the real successful customer count?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:84"
    },
    {
      "id": 85,
      "title": "Verify every execute follows an approved validation",
      "phase": "Verify real graph paths",
      "path": "tests/test_graph.py",
      "snapshot": "import json\nfrom copy import deepcopy\nimport pytest\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\nfrom sql_correction import nodes\nfrom sql_correction.budget import Budget\nfrom sql_correction.feedback import safe_preview\nfrom sql_correction.fixture import GOOD, INVENTED, BAD_AGGREGATE, SCRIPTS, ScriptedProvider\nfrom sql_correction.graph import run, build_graph, EDGES\nfrom sql_executor.contract import Execution\nfrom sql_validator.validator import validate_sql\n\n\nQUESTION = \"How many registered customers?\"\nBEST = \"Who are our best customers?\"\n\n\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.fixture import ResolvedFixture\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"case,status,attempts,executions\", [\n    (\"clean\", \"ok\", 1, 1), (\"column_repair\", \"ok\", 2, 1),\n    (\"database_repair\", \"ok\", 2, 2), (\"last_allowed\", \"ok\", 3, 2),\n    (\"exhaust\", \"failed\", 3, 0), (\"unsafe\", \"failed\", 3, 0),\n    (\"database_exhaust\", \"failed\", 3, 3),\n])\ndef test_real_scenario(db, monkeypatch, case, status, attempts, executions):\n    seen = []\n    execute = nodes.execute_validated\n    def observe(path, approval, selected, **opts):\n        assert approval.allowed and selected == (\"Customer\",)\n        assert validate_sql(approval.sql, selected) == approval\n        seen.append(approval)\n        return execute(path, approval, selected, **opts)\n    monkeypatch.setattr(nodes, \"execute_validated\", observe)\n    provider = ScriptedProvider(case)\n    result = run(db, QUESTION, provider)\n    assert (result[\"status\"], result[\"attempts\"], provider.calls, len(seen)) == (status, attempts, attempts, executions)\n    if status == \"ok\":\n        assert result[\"result\"][\"rows\"] == ((59,),)\n    else:\n        assert result[\"reason\"] == \"attempts_exhausted\" and result[\"result\"] is None\n    trace = result[\"trace\"]\n    for index, event in enumerate(trace):\n        if event[\"node\"] == \"execute\":\n            assert trace[index-1][\"node\"] == \"validate\" and trace[index-1][\"outcome\"] == \"OK\"\n    assert trace[-1][\"node\"] == \"finish\"\n    assert (result[\"last_safe_sql\"] is not None) == bool(executions)\n    assert \"InventedColumn\" not in json.dumps(result) and \"Customer.Email\" not in json.dumps(result)\n",
      "highlight": [
        [
          55,
          61
        ]
      ],
      "goal": "Verify every execute follows an approved validation",
      "mentor": [
        "Inspect the ordered completed node trace and ensure each execution transition was immediately preceded by successful validation. Check the final safe preview matches observed execution presence."
      ],
      "check": "What node must directly precede every execute trace event?",
      "links": [
        51
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:85"
    },
    {
      "id": 86,
      "title": "Verify ambiguous and restricted requests cannot execute",
      "phase": "Verify real graph paths",
      "path": "tests/test_graph.py",
      "snapshot": "import json\nfrom copy import deepcopy\nimport pytest\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\nfrom sql_correction import nodes\nfrom sql_correction.budget import Budget\nfrom sql_correction.feedback import safe_preview\nfrom sql_correction.fixture import GOOD, INVENTED, BAD_AGGREGATE, SCRIPTS, ScriptedProvider\nfrom sql_correction.graph import run, build_graph, EDGES\nfrom sql_executor.contract import Execution\nfrom sql_validator.validator import validate_sql\n\n\nQUESTION = \"How many registered customers?\"\nBEST = \"Who are our best customers?\"\n\n\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.fixture import ResolvedFixture\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"case,status,attempts,executions\", [\n    (\"clean\", \"ok\", 1, 1), (\"column_repair\", \"ok\", 2, 1),\n    (\"database_repair\", \"ok\", 2, 2), (\"last_allowed\", \"ok\", 3, 2),\n    (\"exhaust\", \"failed\", 3, 0), (\"unsafe\", \"failed\", 3, 0),\n    (\"database_exhaust\", \"failed\", 3, 3),\n])\ndef test_real_scenario(db, monkeypatch, case, status, attempts, executions):\n    seen = []\n    execute = nodes.execute_validated\n    def observe(path, approval, selected, **opts):\n        assert approval.allowed and selected == (\"Customer\",)\n        assert validate_sql(approval.sql, selected) == approval\n        seen.append(approval)\n        return execute(path, approval, selected, **opts)\n    monkeypatch.setattr(nodes, \"execute_validated\", observe)\n    provider = ScriptedProvider(case)\n    result = run(db, QUESTION, provider)\n    assert (result[\"status\"], result[\"attempts\"], provider.calls, len(seen)) == (status, attempts, attempts, executions)\n    if status == \"ok\":\n        assert result[\"result\"][\"rows\"] == ((59,),)\n    else:\n        assert result[\"reason\"] == \"attempts_exhausted\" and result[\"result\"] is None\n    trace = result[\"trace\"]\n    for index, event in enumerate(trace):\n        if event[\"node\"] == \"execute\":\n            assert trace[index-1][\"node\"] == \"validate\" and trace[index-1][\"outcome\"] == \"OK\"\n    assert trace[-1][\"node\"] == \"finish\"\n    assert (result[\"last_safe_sql\"] is not None) == bool(executions)\n    assert \"InventedColumn\" not in json.dumps(result) and \"Customer.Email\" not in json.dumps(result)\n\n\n@pytest.mark.parametrize(\"q,status\", [(BEST, \"clarification\"), (\"Recent invoice activity?\", \"clarification\"),\n    (\"What is the weather?\", \"clarification\"), (\"Show customer email\", \"failed\")])\ndef test_pending_never_executes(db, monkeypatch, q, status):\n    monkeypatch.setattr(nodes, \"execute_validated\", lambda *a, **k: pytest.fail(\"pending executed\"))\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, q, provider)\n    assert result[\"status\"] == status and result[\"attempts\"] == provider.calls == 0\n    assert result[\"last_safe_sql\"] is None and result[\"result\"] is None\n",
      "highlight": [
        [
          64,
          71
        ]
      ],
      "goal": "Verify ambiguous and restricted requests cannot execute",
      "mentor": [
        "Exercise deterministic clarification, vague periods, unknown metrics and restricted questions. No provider dispatch or guarded SQL execution is permitted until a trusted explicit answer resolves the request."
      ],
      "check": "How many generation attempts are spent for an unresolved known choice?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:86"
    },
    {
      "id": 87,
      "title": "Exercise an actual explicit resolved choice",
      "phase": "Verify real graph paths",
      "path": "tests/test_graph.py",
      "snapshot": "import json\nfrom copy import deepcopy\nimport pytest\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\nfrom sql_correction import nodes\nfrom sql_correction.budget import Budget\nfrom sql_correction.feedback import safe_preview\nfrom sql_correction.fixture import GOOD, INVENTED, BAD_AGGREGATE, SCRIPTS, ScriptedProvider\nfrom sql_correction.graph import run, build_graph, EDGES\nfrom sql_executor.contract import Execution\nfrom sql_validator.validator import validate_sql\n\n\nQUESTION = \"How many registered customers?\"\nBEST = \"Who are our best customers?\"\n\n\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.fixture import ResolvedFixture\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"case,status,attempts,executions\", [\n    (\"clean\", \"ok\", 1, 1), (\"column_repair\", \"ok\", 2, 1),\n    (\"database_repair\", \"ok\", 2, 2), (\"last_allowed\", \"ok\", 3, 2),\n    (\"exhaust\", \"failed\", 3, 0), (\"unsafe\", \"failed\", 3, 0),\n    (\"database_exhaust\", \"failed\", 3, 3),\n])\ndef test_real_scenario(db, monkeypatch, case, status, attempts, executions):\n    seen = []\n    execute = nodes.execute_validated\n    def observe(path, approval, selected, **opts):\n        assert approval.allowed and selected == (\"Customer\",)\n        assert validate_sql(approval.sql, selected) == approval\n        seen.append(approval)\n        return execute(path, approval, selected, **opts)\n    monkeypatch.setattr(nodes, \"execute_validated\", observe)\n    provider = ScriptedProvider(case)\n    result = run(db, QUESTION, provider)\n    assert (result[\"status\"], result[\"attempts\"], provider.calls, len(seen)) == (status, attempts, attempts, executions)\n    if status == \"ok\":\n        assert result[\"result\"][\"rows\"] == ((59,),)\n    else:\n        assert result[\"reason\"] == \"attempts_exhausted\" and result[\"result\"] is None\n    trace = result[\"trace\"]\n    for index, event in enumerate(trace):\n        if event[\"node\"] == \"execute\":\n            assert trace[index-1][\"node\"] == \"validate\" and trace[index-1][\"outcome\"] == \"OK\"\n    assert trace[-1][\"node\"] == \"finish\"\n    assert (result[\"last_safe_sql\"] is not None) == bool(executions)\n    assert \"InventedColumn\" not in json.dumps(result) and \"Customer.Email\" not in json.dumps(result)\n\n\n@pytest.mark.parametrize(\"q,status\", [(BEST, \"clarification\"), (\"Recent invoice activity?\", \"clarification\"),\n    (\"What is the weather?\", \"clarification\"), (\"Show customer email\", \"failed\")])\ndef test_pending_never_executes(db, monkeypatch, q, status):\n    monkeypatch.setattr(nodes, \"execute_validated\", lambda *a, **k: pytest.fail(\"pending executed\"))\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, q, provider)\n    assert result[\"status\"] == status and result[\"attempts\"] == provider.calls == 0\n    assert result[\"last_safe_sql\"] is None and result[\"result\"] is None\n\n\ndef test_explicit_choice(db):\n    provider = ScriptedProvider(\"resolved\")\n    pending = run(db, BEST, provider, choice=\"bad-option\")\n    assert pending[\"status\"] == \"clarification\" and provider.calls == 0\n    result = run(db, BEST, provider, choice=\"top_invoices\")\n    assert result[\"status\"] == \"ok\" and provider.calls == result[\"attempts\"] == 1\n    assert result[\"selected_tables\"] == [\"Invoice\"]\n    assert result[\"result\"][\"row_count\"] == 5\n",
      "highlight": [
        [
          74,
          81
        ]
      ],
      "goal": "Exercise an actual explicit resolved choice",
      "mentor": [
        "Resolve the earlier best customer rule with its offered invoice ranking option. Check the real physical selected table and actual five returned rows; invalid choices remain pending."
      ],
      "check": "Does a valid explicit choice consume a model request itself?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:87"
    },
    {
      "id": 88,
      "title": "Create a provider that records actual grounded retry prompts",
      "phase": "Verify real graph paths",
      "path": "tests/test_graph.py",
      "snapshot": "import json\nfrom copy import deepcopy\nimport pytest\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\nfrom sql_correction import nodes\nfrom sql_correction.budget import Budget\nfrom sql_correction.feedback import safe_preview\nfrom sql_correction.fixture import GOOD, INVENTED, BAD_AGGREGATE, SCRIPTS, ScriptedProvider\nfrom sql_correction.graph import run, build_graph, EDGES\nfrom sql_executor.contract import Execution\nfrom sql_validator.validator import validate_sql\n\n\nQUESTION = \"How many registered customers?\"\nBEST = \"Who are our best customers?\"\n\n\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.fixture import ResolvedFixture\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"case,status,attempts,executions\", [\n    (\"clean\", \"ok\", 1, 1), (\"column_repair\", \"ok\", 2, 1),\n    (\"database_repair\", \"ok\", 2, 2), (\"last_allowed\", \"ok\", 3, 2),\n    (\"exhaust\", \"failed\", 3, 0), (\"unsafe\", \"failed\", 3, 0),\n    (\"database_exhaust\", \"failed\", 3, 3),\n])\ndef test_real_scenario(db, monkeypatch, case, status, attempts, executions):\n    seen = []\n    execute = nodes.execute_validated\n    def observe(path, approval, selected, **opts):\n        assert approval.allowed and selected == (\"Customer\",)\n        assert validate_sql(approval.sql, selected) == approval\n        seen.append(approval)\n        return execute(path, approval, selected, **opts)\n    monkeypatch.setattr(nodes, \"execute_validated\", observe)\n    provider = ScriptedProvider(case)\n    result = run(db, QUESTION, provider)\n    assert (result[\"status\"], result[\"attempts\"], provider.calls, len(seen)) == (status, attempts, attempts, executions)\n    if status == \"ok\":\n        assert result[\"result\"][\"rows\"] == ((59,),)\n    else:\n        assert result[\"reason\"] == \"attempts_exhausted\" and result[\"result\"] is None\n    trace = result[\"trace\"]\n    for index, event in enumerate(trace):\n        if event[\"node\"] == \"execute\":\n            assert trace[index-1][\"node\"] == \"validate\" and trace[index-1][\"outcome\"] == \"OK\"\n    assert trace[-1][\"node\"] == \"finish\"\n    assert (result[\"last_safe_sql\"] is not None) == bool(executions)\n    assert \"InventedColumn\" not in json.dumps(result) and \"Customer.Email\" not in json.dumps(result)\n\n\n@pytest.mark.parametrize(\"q,status\", [(BEST, \"clarification\"), (\"Recent invoice activity?\", \"clarification\"),\n    (\"What is the weather?\", \"clarification\"), (\"Show customer email\", \"failed\")])\ndef test_pending_never_executes(db, monkeypatch, q, status):\n    monkeypatch.setattr(nodes, \"execute_validated\", lambda *a, **k: pytest.fail(\"pending executed\"))\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, q, provider)\n    assert result[\"status\"] == status and result[\"attempts\"] == provider.calls == 0\n    assert result[\"last_safe_sql\"] is None and result[\"result\"] is None\n\n\ndef test_explicit_choice(db):\n    provider = ScriptedProvider(\"resolved\")\n    pending = run(db, BEST, provider, choice=\"bad-option\")\n    assert pending[\"status\"] == \"clarification\" and provider.calls == 0\n    result = run(db, BEST, provider, choice=\"top_invoices\")\n    assert result[\"status\"] == \"ok\" and provider.calls == result[\"attempts\"] == 1\n    assert result[\"selected_tables\"] == [\"Invoice\"]\n    assert result[\"result\"][\"row_count\"] == 5\n\n\nclass RecordingProvider:\n    mode = \"TEST_FIXTURE\"\n    def __init__(self, replies):\n        self.replies = iter(replies)\n        self.messages = []\n    def complete(self, messages):\n        self.messages.append(deepcopy(messages))\n        return Reply(next(self.replies), None)\n",
      "highlight": [
        [
          84,
          91
        ]
      ],
      "goal": "Create a provider that records actual grounded retry prompts",
      "mentor": [
        "Create a test only provider that captures a copy of each dispatched message and returns an exact scripted reply. Tests can inspect retry data for trust preservation."
      ],
      "check": "Why copy messages when capturing dispatches?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:88"
    },
    {
      "id": 89,
      "title": "Create strict structured draft reply fixtures",
      "phase": "Verify real graph paths",
      "path": "tests/test_graph.py",
      "snapshot": "import json\nfrom copy import deepcopy\nimport pytest\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\nfrom sql_correction import nodes\nfrom sql_correction.budget import Budget\nfrom sql_correction.feedback import safe_preview\nfrom sql_correction.fixture import GOOD, INVENTED, BAD_AGGREGATE, SCRIPTS, ScriptedProvider\nfrom sql_correction.graph import run, build_graph, EDGES\nfrom sql_executor.contract import Execution\nfrom sql_validator.validator import validate_sql\n\n\nQUESTION = \"How many registered customers?\"\nBEST = \"Who are our best customers?\"\n\n\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.fixture import ResolvedFixture\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"case,status,attempts,executions\", [\n    (\"clean\", \"ok\", 1, 1), (\"column_repair\", \"ok\", 2, 1),\n    (\"database_repair\", \"ok\", 2, 2), (\"last_allowed\", \"ok\", 3, 2),\n    (\"exhaust\", \"failed\", 3, 0), (\"unsafe\", \"failed\", 3, 0),\n    (\"database_exhaust\", \"failed\", 3, 3),\n])\ndef test_real_scenario(db, monkeypatch, case, status, attempts, executions):\n    seen = []\n    execute = nodes.execute_validated\n    def observe(path, approval, selected, **opts):\n        assert approval.allowed and selected == (\"Customer\",)\n        assert validate_sql(approval.sql, selected) == approval\n        seen.append(approval)\n        return execute(path, approval, selected, **opts)\n    monkeypatch.setattr(nodes, \"execute_validated\", observe)\n    provider = ScriptedProvider(case)\n    result = run(db, QUESTION, provider)\n    assert (result[\"status\"], result[\"attempts\"], provider.calls, len(seen)) == (status, attempts, attempts, executions)\n    if status == \"ok\":\n        assert result[\"result\"][\"rows\"] == ((59,),)\n    else:\n        assert result[\"reason\"] == \"attempts_exhausted\" and result[\"result\"] is None\n    trace = result[\"trace\"]\n    for index, event in enumerate(trace):\n        if event[\"node\"] == \"execute\":\n            assert trace[index-1][\"node\"] == \"validate\" and trace[index-1][\"outcome\"] == \"OK\"\n    assert trace[-1][\"node\"] == \"finish\"\n    assert (result[\"last_safe_sql\"] is not None) == bool(executions)\n    assert \"InventedColumn\" not in json.dumps(result) and \"Customer.Email\" not in json.dumps(result)\n\n\n@pytest.mark.parametrize(\"q,status\", [(BEST, \"clarification\"), (\"Recent invoice activity?\", \"clarification\"),\n    (\"What is the weather?\", \"clarification\"), (\"Show customer email\", \"failed\")])\ndef test_pending_never_executes(db, monkeypatch, q, status):\n    monkeypatch.setattr(nodes, \"execute_validated\", lambda *a, **k: pytest.fail(\"pending executed\"))\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, q, provider)\n    assert result[\"status\"] == status and result[\"attempts\"] == provider.calls == 0\n    assert result[\"last_safe_sql\"] is None and result[\"result\"] is None\n\n\ndef test_explicit_choice(db):\n    provider = ScriptedProvider(\"resolved\")\n    pending = run(db, BEST, provider, choice=\"bad-option\")\n    assert pending[\"status\"] == \"clarification\" and provider.calls == 0\n    result = run(db, BEST, provider, choice=\"top_invoices\")\n    assert result[\"status\"] == \"ok\" and provider.calls == result[\"attempts\"] == 1\n    assert result[\"selected_tables\"] == [\"Invoice\"]\n    assert result[\"result\"][\"row_count\"] == 5\n\n\nclass RecordingProvider:\n    mode = \"TEST_FIXTURE\"\n    def __init__(self, replies):\n        self.replies = iter(replies)\n        self.messages = []\n    def complete(self, messages):\n        self.messages.append(deepcopy(messages))\n        return Reply(next(self.replies), None)\n\n\ndef reply(sql, clarification=False):\n    return json.dumps(dict(sql=sql, reasoning=\"private_reason\", needs_clarification=clarification,\n                           clarifying_question=\"private_question\" if clarification else None))\n",
      "highlight": [
        [
          94,
          96
        ]
      ],
      "goal": "Create strict structured draft reply fixtures",
      "mentor": [
        "Encode an explicit SQL candidate or a model clarification request using the same prior response shape. The graph must accept only correctly structured data from this provider."
      ],
      "check": "What value must SQL have during requested clarification?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:89"
    },
    {
      "id": 90,
      "title": "Check sanitized feedback with unchanged prompt context",
      "phase": "Verify real graph paths",
      "path": "tests/test_graph.py",
      "snapshot": "import json\nfrom copy import deepcopy\nimport pytest\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\nfrom sql_correction import nodes\nfrom sql_correction.budget import Budget\nfrom sql_correction.feedback import safe_preview\nfrom sql_correction.fixture import GOOD, INVENTED, BAD_AGGREGATE, SCRIPTS, ScriptedProvider\nfrom sql_correction.graph import run, build_graph, EDGES\nfrom sql_executor.contract import Execution\nfrom sql_validator.validator import validate_sql\n\n\nQUESTION = \"How many registered customers?\"\nBEST = \"Who are our best customers?\"\n\n\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.fixture import ResolvedFixture\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"case,status,attempts,executions\", [\n    (\"clean\", \"ok\", 1, 1), (\"column_repair\", \"ok\", 2, 1),\n    (\"database_repair\", \"ok\", 2, 2), (\"last_allowed\", \"ok\", 3, 2),\n    (\"exhaust\", \"failed\", 3, 0), (\"unsafe\", \"failed\", 3, 0),\n    (\"database_exhaust\", \"failed\", 3, 3),\n])\ndef test_real_scenario(db, monkeypatch, case, status, attempts, executions):\n    seen = []\n    execute = nodes.execute_validated\n    def observe(path, approval, selected, **opts):\n        assert approval.allowed and selected == (\"Customer\",)\n        assert validate_sql(approval.sql, selected) == approval\n        seen.append(approval)\n        return execute(path, approval, selected, **opts)\n    monkeypatch.setattr(nodes, \"execute_validated\", observe)\n    provider = ScriptedProvider(case)\n    result = run(db, QUESTION, provider)\n    assert (result[\"status\"], result[\"attempts\"], provider.calls, len(seen)) == (status, attempts, attempts, executions)\n    if status == \"ok\":\n        assert result[\"result\"][\"rows\"] == ((59,),)\n    else:\n        assert result[\"reason\"] == \"attempts_exhausted\" and result[\"result\"] is None\n    trace = result[\"trace\"]\n    for index, event in enumerate(trace):\n        if event[\"node\"] == \"execute\":\n            assert trace[index-1][\"node\"] == \"validate\" and trace[index-1][\"outcome\"] == \"OK\"\n    assert trace[-1][\"node\"] == \"finish\"\n    assert (result[\"last_safe_sql\"] is not None) == bool(executions)\n    assert \"InventedColumn\" not in json.dumps(result) and \"Customer.Email\" not in json.dumps(result)\n\n\n@pytest.mark.parametrize(\"q,status\", [(BEST, \"clarification\"), (\"Recent invoice activity?\", \"clarification\"),\n    (\"What is the weather?\", \"clarification\"), (\"Show customer email\", \"failed\")])\ndef test_pending_never_executes(db, monkeypatch, q, status):\n    monkeypatch.setattr(nodes, \"execute_validated\", lambda *a, **k: pytest.fail(\"pending executed\"))\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, q, provider)\n    assert result[\"status\"] == status and result[\"attempts\"] == provider.calls == 0\n    assert result[\"last_safe_sql\"] is None and result[\"result\"] is None\n\n\ndef test_explicit_choice(db):\n    provider = ScriptedProvider(\"resolved\")\n    pending = run(db, BEST, provider, choice=\"bad-option\")\n    assert pending[\"status\"] == \"clarification\" and provider.calls == 0\n    result = run(db, BEST, provider, choice=\"top_invoices\")\n    assert result[\"status\"] == \"ok\" and provider.calls == result[\"attempts\"] == 1\n    assert result[\"selected_tables\"] == [\"Invoice\"]\n    assert result[\"result\"][\"row_count\"] == 5\n\n\nclass RecordingProvider:\n    mode = \"TEST_FIXTURE\"\n    def __init__(self, replies):\n        self.replies = iter(replies)\n        self.messages = []\n    def complete(self, messages):\n        self.messages.append(deepcopy(messages))\n        return Reply(next(self.replies), None)\n\n\ndef reply(sql, clarification=False):\n    return json.dumps(dict(sql=sql, reasoning=\"private_reason\", needs_clarification=clarification,\n                           clarifying_question=\"private_question\" if clarification else None))\n\n\ndef test_fixed_feedback_preserves_context(db):\n    provider = RecordingProvider([reply(INVENTED), reply(BAD_AGGREGATE), reply(GOOD)])\n    result = run(db, QUESTION, provider)\n    data = [json.loads(messages[-1][\"content\"]) for messages in provider.messages]\n    assert result[\"status\"] == \"ok\" and len(data) == 3\n    assert [entry.get(\"repair\", {}).get(\"code\") for entry in data] == [None, \"COLUMN\", \"DATABASE\"]\n    assert all({k: v for k, v in entry.items() if k != \"repair\"} == data[0] for entry in data)\n",
      "highlight": [
        [
          99,
          105
        ]
      ],
      "goal": "Check sanitized feedback with unchanged prompt context",
      "mentor": [
        "Trigger a real column denial followed by database failure and successful repair. Inspect captured requests to confirm the question and schema remain identical while only fixed categories change."
      ],
      "check": "What feedback appears after the two successive failures?",
      "links": [
        29
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:90"
    },
    {
      "id": 91,
      "title": "Check rejected text is absent from all retry messages",
      "phase": "Verify real graph paths",
      "path": "tests/test_graph.py",
      "snapshot": "import json\nfrom copy import deepcopy\nimport pytest\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\nfrom sql_correction import nodes\nfrom sql_correction.budget import Budget\nfrom sql_correction.feedback import safe_preview\nfrom sql_correction.fixture import GOOD, INVENTED, BAD_AGGREGATE, SCRIPTS, ScriptedProvider\nfrom sql_correction.graph import run, build_graph, EDGES\nfrom sql_executor.contract import Execution\nfrom sql_validator.validator import validate_sql\n\n\nQUESTION = \"How many registered customers?\"\nBEST = \"Who are our best customers?\"\n\n\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.fixture import ResolvedFixture\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"case,status,attempts,executions\", [\n    (\"clean\", \"ok\", 1, 1), (\"column_repair\", \"ok\", 2, 1),\n    (\"database_repair\", \"ok\", 2, 2), (\"last_allowed\", \"ok\", 3, 2),\n    (\"exhaust\", \"failed\", 3, 0), (\"unsafe\", \"failed\", 3, 0),\n    (\"database_exhaust\", \"failed\", 3, 3),\n])\ndef test_real_scenario(db, monkeypatch, case, status, attempts, executions):\n    seen = []\n    execute = nodes.execute_validated\n    def observe(path, approval, selected, **opts):\n        assert approval.allowed and selected == (\"Customer\",)\n        assert validate_sql(approval.sql, selected) == approval\n        seen.append(approval)\n        return execute(path, approval, selected, **opts)\n    monkeypatch.setattr(nodes, \"execute_validated\", observe)\n    provider = ScriptedProvider(case)\n    result = run(db, QUESTION, provider)\n    assert (result[\"status\"], result[\"attempts\"], provider.calls, len(seen)) == (status, attempts, attempts, executions)\n    if status == \"ok\":\n        assert result[\"result\"][\"rows\"] == ((59,),)\n    else:\n        assert result[\"reason\"] == \"attempts_exhausted\" and result[\"result\"] is None\n    trace = result[\"trace\"]\n    for index, event in enumerate(trace):\n        if event[\"node\"] == \"execute\":\n            assert trace[index-1][\"node\"] == \"validate\" and trace[index-1][\"outcome\"] == \"OK\"\n    assert trace[-1][\"node\"] == \"finish\"\n    assert (result[\"last_safe_sql\"] is not None) == bool(executions)\n    assert \"InventedColumn\" not in json.dumps(result) and \"Customer.Email\" not in json.dumps(result)\n\n\n@pytest.mark.parametrize(\"q,status\", [(BEST, \"clarification\"), (\"Recent invoice activity?\", \"clarification\"),\n    (\"What is the weather?\", \"clarification\"), (\"Show customer email\", \"failed\")])\ndef test_pending_never_executes(db, monkeypatch, q, status):\n    monkeypatch.setattr(nodes, \"execute_validated\", lambda *a, **k: pytest.fail(\"pending executed\"))\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, q, provider)\n    assert result[\"status\"] == status and result[\"attempts\"] == provider.calls == 0\n    assert result[\"last_safe_sql\"] is None and result[\"result\"] is None\n\n\ndef test_explicit_choice(db):\n    provider = ScriptedProvider(\"resolved\")\n    pending = run(db, BEST, provider, choice=\"bad-option\")\n    assert pending[\"status\"] == \"clarification\" and provider.calls == 0\n    result = run(db, BEST, provider, choice=\"top_invoices\")\n    assert result[\"status\"] == \"ok\" and provider.calls == result[\"attempts\"] == 1\n    assert result[\"selected_tables\"] == [\"Invoice\"]\n    assert result[\"result\"][\"row_count\"] == 5\n\n\nclass RecordingProvider:\n    mode = \"TEST_FIXTURE\"\n    def __init__(self, replies):\n        self.replies = iter(replies)\n        self.messages = []\n    def complete(self, messages):\n        self.messages.append(deepcopy(messages))\n        return Reply(next(self.replies), None)\n\n\ndef reply(sql, clarification=False):\n    return json.dumps(dict(sql=sql, reasoning=\"private_reason\", needs_clarification=clarification,\n                           clarifying_question=\"private_question\" if clarification else None))\n\n\ndef test_fixed_feedback_preserves_context(db):\n    provider = RecordingProvider([reply(INVENTED), reply(BAD_AGGREGATE), reply(GOOD)])\n    result = run(db, QUESTION, provider)\n    data = [json.loads(messages[-1][\"content\"]) for messages in provider.messages]\n    assert result[\"status\"] == \"ok\" and len(data) == 3\n    assert [entry.get(\"repair\", {}).get(\"code\") for entry in data] == [None, \"COLUMN\", \"DATABASE\"]\n    assert all({k: v for k, v in entry.items() if k != \"repair\"} == data[0] for entry in data)\n    combined = json.dumps([provider.messages, result])\n    for forbidden in (\"InventedColumn\", \"private_alias\", \"private_reason\", \"misuse of aggregate\"):\n        assert forbidden not in combined\n    assert all(event[\"attempts\"] <= 3 for event in result[\"trace\"])\n",
      "highlight": [
        [
          106,
          109
        ]
      ],
      "goal": "Check rejected text is absent from all retry messages",
      "mentor": [
        "Search the actual captured prompts and report for distinctive rejected and private strings. Sanitized feedback should contain only the fixed category and hint, not raw candidates."
      ],
      "check": "Can a rejected invented column name appear in a retry prompt?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:91"
    },
    {
      "id": 92,
      "title": "Charge malformed replies and validate repaired candidates",
      "phase": "Verify real graph paths",
      "path": "tests/test_graph.py",
      "snapshot": "import json\nfrom copy import deepcopy\nimport pytest\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\nfrom sql_correction import nodes\nfrom sql_correction.budget import Budget\nfrom sql_correction.feedback import safe_preview\nfrom sql_correction.fixture import GOOD, INVENTED, BAD_AGGREGATE, SCRIPTS, ScriptedProvider\nfrom sql_correction.graph import run, build_graph, EDGES\nfrom sql_executor.contract import Execution\nfrom sql_validator.validator import validate_sql\n\n\nQUESTION = \"How many registered customers?\"\nBEST = \"Who are our best customers?\"\n\n\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.fixture import ResolvedFixture\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"case,status,attempts,executions\", [\n    (\"clean\", \"ok\", 1, 1), (\"column_repair\", \"ok\", 2, 1),\n    (\"database_repair\", \"ok\", 2, 2), (\"last_allowed\", \"ok\", 3, 2),\n    (\"exhaust\", \"failed\", 3, 0), (\"unsafe\", \"failed\", 3, 0),\n    (\"database_exhaust\", \"failed\", 3, 3),\n])\ndef test_real_scenario(db, monkeypatch, case, status, attempts, executions):\n    seen = []\n    execute = nodes.execute_validated\n    def observe(path, approval, selected, **opts):\n        assert approval.allowed and selected == (\"Customer\",)\n        assert validate_sql(approval.sql, selected) == approval\n        seen.append(approval)\n        return execute(path, approval, selected, **opts)\n    monkeypatch.setattr(nodes, \"execute_validated\", observe)\n    provider = ScriptedProvider(case)\n    result = run(db, QUESTION, provider)\n    assert (result[\"status\"], result[\"attempts\"], provider.calls, len(seen)) == (status, attempts, attempts, executions)\n    if status == \"ok\":\n        assert result[\"result\"][\"rows\"] == ((59,),)\n    else:\n        assert result[\"reason\"] == \"attempts_exhausted\" and result[\"result\"] is None\n    trace = result[\"trace\"]\n    for index, event in enumerate(trace):\n        if event[\"node\"] == \"execute\":\n            assert trace[index-1][\"node\"] == \"validate\" and trace[index-1][\"outcome\"] == \"OK\"\n    assert trace[-1][\"node\"] == \"finish\"\n    assert (result[\"last_safe_sql\"] is not None) == bool(executions)\n    assert \"InventedColumn\" not in json.dumps(result) and \"Customer.Email\" not in json.dumps(result)\n\n\n@pytest.mark.parametrize(\"q,status\", [(BEST, \"clarification\"), (\"Recent invoice activity?\", \"clarification\"),\n    (\"What is the weather?\", \"clarification\"), (\"Show customer email\", \"failed\")])\ndef test_pending_never_executes(db, monkeypatch, q, status):\n    monkeypatch.setattr(nodes, \"execute_validated\", lambda *a, **k: pytest.fail(\"pending executed\"))\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, q, provider)\n    assert result[\"status\"] == status and result[\"attempts\"] == provider.calls == 0\n    assert result[\"last_safe_sql\"] is None and result[\"result\"] is None\n\n\ndef test_explicit_choice(db):\n    provider = ScriptedProvider(\"resolved\")\n    pending = run(db, BEST, provider, choice=\"bad-option\")\n    assert pending[\"status\"] == \"clarification\" and provider.calls == 0\n    result = run(db, BEST, provider, choice=\"top_invoices\")\n    assert result[\"status\"] == \"ok\" and provider.calls == result[\"attempts\"] == 1\n    assert result[\"selected_tables\"] == [\"Invoice\"]\n    assert result[\"result\"][\"row_count\"] == 5\n\n\nclass RecordingProvider:\n    mode = \"TEST_FIXTURE\"\n    def __init__(self, replies):\n        self.replies = iter(replies)\n        self.messages = []\n    def complete(self, messages):\n        self.messages.append(deepcopy(messages))\n        return Reply(next(self.replies), None)\n\n\ndef reply(sql, clarification=False):\n    return json.dumps(dict(sql=sql, reasoning=\"private_reason\", needs_clarification=clarification,\n                           clarifying_question=\"private_question\" if clarification else None))\n\n\ndef test_fixed_feedback_preserves_context(db):\n    provider = RecordingProvider([reply(INVENTED), reply(BAD_AGGREGATE), reply(GOOD)])\n    result = run(db, QUESTION, provider)\n    data = [json.loads(messages[-1][\"content\"]) for messages in provider.messages]\n    assert result[\"status\"] == \"ok\" and len(data) == 3\n    assert [entry.get(\"repair\", {}).get(\"code\") for entry in data] == [None, \"COLUMN\", \"DATABASE\"]\n    assert all({k: v for k, v in entry.items() if k != \"repair\"} == data[0] for entry in data)\n    combined = json.dumps([provider.messages, result])\n    for forbidden in (\"InventedColumn\", \"private_alias\", \"private_reason\", \"misuse of aggregate\"):\n        assert forbidden not in combined\n    assert all(event[\"attempts\"] <= 3 for event in result[\"trace\"])\n\n\ndef test_malformed_and_mutation_repair(db):\n    provider = RecordingProvider([\"not json\", reply(\"DELETE FROM Customer\"), reply(GOOD)])\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"ok\" and result[\"attempts\"] == 3\n    assert [t[\"outcome\"] for t in result[\"trace\"] if t[\"node\"] == \"generate\"] == [\"DRAFT_INVALID\", \"DRAFT_INVALID\", \"draft\"]\n    assert len([t for t in result[\"trace\"] if t[\"node\"] == \"execute\"]) == 1\n",
      "highlight": [
        [
          112,
          117
        ]
      ],
      "goal": "Charge malformed replies and validate repaired candidates",
      "mentor": [
        "Feed a non JSON reply followed by a mutation draft and then a valid query. Both malformed proposals consume attempts, and only the final validated draft executes."
      ],
      "check": "What feedback code covers a malformed structured reply?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:92"
    },
    {
      "id": 93,
      "title": "Stop if the model needs clarification during a retry",
      "phase": "Verify real graph paths",
      "path": "tests/test_graph.py",
      "snapshot": "import json\nfrom copy import deepcopy\nimport pytest\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\nfrom sql_correction import nodes\nfrom sql_correction.budget import Budget\nfrom sql_correction.feedback import safe_preview\nfrom sql_correction.fixture import GOOD, INVENTED, BAD_AGGREGATE, SCRIPTS, ScriptedProvider\nfrom sql_correction.graph import run, build_graph, EDGES\nfrom sql_executor.contract import Execution\nfrom sql_validator.validator import validate_sql\n\n\nQUESTION = \"How many registered customers?\"\nBEST = \"Who are our best customers?\"\n\n\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.fixture import ResolvedFixture\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"case,status,attempts,executions\", [\n    (\"clean\", \"ok\", 1, 1), (\"column_repair\", \"ok\", 2, 1),\n    (\"database_repair\", \"ok\", 2, 2), (\"last_allowed\", \"ok\", 3, 2),\n    (\"exhaust\", \"failed\", 3, 0), (\"unsafe\", \"failed\", 3, 0),\n    (\"database_exhaust\", \"failed\", 3, 3),\n])\ndef test_real_scenario(db, monkeypatch, case, status, attempts, executions):\n    seen = []\n    execute = nodes.execute_validated\n    def observe(path, approval, selected, **opts):\n        assert approval.allowed and selected == (\"Customer\",)\n        assert validate_sql(approval.sql, selected) == approval\n        seen.append(approval)\n        return execute(path, approval, selected, **opts)\n    monkeypatch.setattr(nodes, \"execute_validated\", observe)\n    provider = ScriptedProvider(case)\n    result = run(db, QUESTION, provider)\n    assert (result[\"status\"], result[\"attempts\"], provider.calls, len(seen)) == (status, attempts, attempts, executions)\n    if status == \"ok\":\n        assert result[\"result\"][\"rows\"] == ((59,),)\n    else:\n        assert result[\"reason\"] == \"attempts_exhausted\" and result[\"result\"] is None\n    trace = result[\"trace\"]\n    for index, event in enumerate(trace):\n        if event[\"node\"] == \"execute\":\n            assert trace[index-1][\"node\"] == \"validate\" and trace[index-1][\"outcome\"] == \"OK\"\n    assert trace[-1][\"node\"] == \"finish\"\n    assert (result[\"last_safe_sql\"] is not None) == bool(executions)\n    assert \"InventedColumn\" not in json.dumps(result) and \"Customer.Email\" not in json.dumps(result)\n\n\n@pytest.mark.parametrize(\"q,status\", [(BEST, \"clarification\"), (\"Recent invoice activity?\", \"clarification\"),\n    (\"What is the weather?\", \"clarification\"), (\"Show customer email\", \"failed\")])\ndef test_pending_never_executes(db, monkeypatch, q, status):\n    monkeypatch.setattr(nodes, \"execute_validated\", lambda *a, **k: pytest.fail(\"pending executed\"))\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, q, provider)\n    assert result[\"status\"] == status and result[\"attempts\"] == provider.calls == 0\n    assert result[\"last_safe_sql\"] is None and result[\"result\"] is None\n\n\ndef test_explicit_choice(db):\n    provider = ScriptedProvider(\"resolved\")\n    pending = run(db, BEST, provider, choice=\"bad-option\")\n    assert pending[\"status\"] == \"clarification\" and provider.calls == 0\n    result = run(db, BEST, provider, choice=\"top_invoices\")\n    assert result[\"status\"] == \"ok\" and provider.calls == result[\"attempts\"] == 1\n    assert result[\"selected_tables\"] == [\"Invoice\"]\n    assert result[\"result\"][\"row_count\"] == 5\n\n\nclass RecordingProvider:\n    mode = \"TEST_FIXTURE\"\n    def __init__(self, replies):\n        self.replies = iter(replies)\n        self.messages = []\n    def complete(self, messages):\n        self.messages.append(deepcopy(messages))\n        return Reply(next(self.replies), None)\n\n\ndef reply(sql, clarification=False):\n    return json.dumps(dict(sql=sql, reasoning=\"private_reason\", needs_clarification=clarification,\n                           clarifying_question=\"private_question\" if clarification else None))\n\n\ndef test_fixed_feedback_preserves_context(db):\n    provider = RecordingProvider([reply(INVENTED), reply(BAD_AGGREGATE), reply(GOOD)])\n    result = run(db, QUESTION, provider)\n    data = [json.loads(messages[-1][\"content\"]) for messages in provider.messages]\n    assert result[\"status\"] == \"ok\" and len(data) == 3\n    assert [entry.get(\"repair\", {}).get(\"code\") for entry in data] == [None, \"COLUMN\", \"DATABASE\"]\n    assert all({k: v for k, v in entry.items() if k != \"repair\"} == data[0] for entry in data)\n    combined = json.dumps([provider.messages, result])\n    for forbidden in (\"InventedColumn\", \"private_alias\", \"private_reason\", \"misuse of aggregate\"):\n        assert forbidden not in combined\n    assert all(event[\"attempts\"] <= 3 for event in result[\"trace\"])\n\n\ndef test_malformed_and_mutation_repair(db):\n    provider = RecordingProvider([\"not json\", reply(\"DELETE FROM Customer\"), reply(GOOD)])\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"ok\" and result[\"attempts\"] == 3\n    assert [t[\"outcome\"] for t in result[\"trace\"] if t[\"node\"] == \"generate\"] == [\"DRAFT_INVALID\", \"DRAFT_INVALID\", \"draft\"]\n    assert len([t for t in result[\"trace\"] if t[\"node\"] == \"execute\"]) == 1\n\n\ndef test_model_clarification_during_retry(db):\n    provider = RecordingProvider([reply(INVENTED), reply(None, True)])\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"clarification\" and result[\"attempts\"] == 2\n    assert result[\"reason\"] == \"model_clarification\" and result[\"result\"] is None\n    assert not any(t[\"node\"] == \"execute\" for t in result[\"trace\"])\n    assert \"private_question\" not in json.dumps(result)\n",
      "highlight": [
        [
          120,
          126
        ]
      ],
      "goal": "Stop if the model needs clarification during a retry",
      "mentor": [
        "Use an initial invalid draft followed by a structured request for clarification. The run must stop after two attempts without exposing the model supplied question or SQL."
      ],
      "check": "What happens if a later model reply asks for clarification?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:93"
    },
    {
      "id": 94,
      "title": "Verify a smaller trusted generation cap and recursion stop",
      "phase": "Verify real graph paths",
      "path": "tests/test_graph.py",
      "snapshot": "import json\nfrom copy import deepcopy\nimport pytest\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\nfrom sql_correction import nodes\nfrom sql_correction.budget import Budget\nfrom sql_correction.feedback import safe_preview\nfrom sql_correction.fixture import GOOD, INVENTED, BAD_AGGREGATE, SCRIPTS, ScriptedProvider\nfrom sql_correction.graph import run, build_graph, EDGES\nfrom sql_executor.contract import Execution\nfrom sql_validator.validator import validate_sql\n\n\nQUESTION = \"How many registered customers?\"\nBEST = \"Who are our best customers?\"\n\n\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.fixture import ResolvedFixture\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"case,status,attempts,executions\", [\n    (\"clean\", \"ok\", 1, 1), (\"column_repair\", \"ok\", 2, 1),\n    (\"database_repair\", \"ok\", 2, 2), (\"last_allowed\", \"ok\", 3, 2),\n    (\"exhaust\", \"failed\", 3, 0), (\"unsafe\", \"failed\", 3, 0),\n    (\"database_exhaust\", \"failed\", 3, 3),\n])\ndef test_real_scenario(db, monkeypatch, case, status, attempts, executions):\n    seen = []\n    execute = nodes.execute_validated\n    def observe(path, approval, selected, **opts):\n        assert approval.allowed and selected == (\"Customer\",)\n        assert validate_sql(approval.sql, selected) == approval\n        seen.append(approval)\n        return execute(path, approval, selected, **opts)\n    monkeypatch.setattr(nodes, \"execute_validated\", observe)\n    provider = ScriptedProvider(case)\n    result = run(db, QUESTION, provider)\n    assert (result[\"status\"], result[\"attempts\"], provider.calls, len(seen)) == (status, attempts, attempts, executions)\n    if status == \"ok\":\n        assert result[\"result\"][\"rows\"] == ((59,),)\n    else:\n        assert result[\"reason\"] == \"attempts_exhausted\" and result[\"result\"] is None\n    trace = result[\"trace\"]\n    for index, event in enumerate(trace):\n        if event[\"node\"] == \"execute\":\n            assert trace[index-1][\"node\"] == \"validate\" and trace[index-1][\"outcome\"] == \"OK\"\n    assert trace[-1][\"node\"] == \"finish\"\n    assert (result[\"last_safe_sql\"] is not None) == bool(executions)\n    assert \"InventedColumn\" not in json.dumps(result) and \"Customer.Email\" not in json.dumps(result)\n\n\n@pytest.mark.parametrize(\"q,status\", [(BEST, \"clarification\"), (\"Recent invoice activity?\", \"clarification\"),\n    (\"What is the weather?\", \"clarification\"), (\"Show customer email\", \"failed\")])\ndef test_pending_never_executes(db, monkeypatch, q, status):\n    monkeypatch.setattr(nodes, \"execute_validated\", lambda *a, **k: pytest.fail(\"pending executed\"))\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, q, provider)\n    assert result[\"status\"] == status and result[\"attempts\"] == provider.calls == 0\n    assert result[\"last_safe_sql\"] is None and result[\"result\"] is None\n\n\ndef test_explicit_choice(db):\n    provider = ScriptedProvider(\"resolved\")\n    pending = run(db, BEST, provider, choice=\"bad-option\")\n    assert pending[\"status\"] == \"clarification\" and provider.calls == 0\n    result = run(db, BEST, provider, choice=\"top_invoices\")\n    assert result[\"status\"] == \"ok\" and provider.calls == result[\"attempts\"] == 1\n    assert result[\"selected_tables\"] == [\"Invoice\"]\n    assert result[\"result\"][\"row_count\"] == 5\n\n\nclass RecordingProvider:\n    mode = \"TEST_FIXTURE\"\n    def __init__(self, replies):\n        self.replies = iter(replies)\n        self.messages = []\n    def complete(self, messages):\n        self.messages.append(deepcopy(messages))\n        return Reply(next(self.replies), None)\n\n\ndef reply(sql, clarification=False):\n    return json.dumps(dict(sql=sql, reasoning=\"private_reason\", needs_clarification=clarification,\n                           clarifying_question=\"private_question\" if clarification else None))\n\n\ndef test_fixed_feedback_preserves_context(db):\n    provider = RecordingProvider([reply(INVENTED), reply(BAD_AGGREGATE), reply(GOOD)])\n    result = run(db, QUESTION, provider)\n    data = [json.loads(messages[-1][\"content\"]) for messages in provider.messages]\n    assert result[\"status\"] == \"ok\" and len(data) == 3\n    assert [entry.get(\"repair\", {}).get(\"code\") for entry in data] == [None, \"COLUMN\", \"DATABASE\"]\n    assert all({k: v for k, v in entry.items() if k != \"repair\"} == data[0] for entry in data)\n    combined = json.dumps([provider.messages, result])\n    for forbidden in (\"InventedColumn\", \"private_alias\", \"private_reason\", \"misuse of aggregate\"):\n        assert forbidden not in combined\n    assert all(event[\"attempts\"] <= 3 for event in result[\"trace\"])\n\n\ndef test_malformed_and_mutation_repair(db):\n    provider = RecordingProvider([\"not json\", reply(\"DELETE FROM Customer\"), reply(GOOD)])\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"ok\" and result[\"attempts\"] == 3\n    assert [t[\"outcome\"] for t in result[\"trace\"] if t[\"node\"] == \"generate\"] == [\"DRAFT_INVALID\", \"DRAFT_INVALID\", \"draft\"]\n    assert len([t for t in result[\"trace\"] if t[\"node\"] == \"execute\"]) == 1\n\n\ndef test_model_clarification_during_retry(db):\n    provider = RecordingProvider([reply(INVENTED), reply(None, True)])\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"clarification\" and result[\"attempts\"] == 2\n    assert result[\"reason\"] == \"model_clarification\" and result[\"result\"] is None\n    assert not any(t[\"node\"] == \"execute\" for t in result[\"trace\"])\n    assert \"private_question\" not in json.dumps(result)\n\n\ndef test_lower_limits(db):\n    provider = ScriptedProvider(\"exhaust\")\n    result = run(db, QUESTION, provider, attempt_limit=2)\n    assert result[\"reason\"] == \"attempts_exhausted\" and provider.calls == result[\"attempts\"] == 2\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, QUESTION, provider, recursion_limit=1)\n    assert result[\"reason\"] == \"recursion_limit\" and result[\"result\"] is None\n    assert result[\"attempts\"] == provider.calls == 0 and result[\"trace\"][-1][\"node\"] == \"guard\"\n",
      "highlight": [
        [
          129,
          136
        ]
      ],
      "goal": "Verify a smaller trusted generation cap and recursion stop",
      "mentor": [
        "Set a smaller allowed attempt ceiling and a real lower LangGraph recursion limit. Both must terminate with the observed attempt count instead of creating a partial successful result."
      ],
      "check": "Which limit protects against unexpected graph cycles?",
      "links": [
        65
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:94"
    },
    {
      "id": 95,
      "title": "Reject invalid trusted settings before provider dispatch",
      "phase": "Verify real graph paths",
      "path": "tests/test_graph.py",
      "snapshot": "import json\nfrom copy import deepcopy\nimport pytest\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\nfrom sql_correction import nodes\nfrom sql_correction.budget import Budget\nfrom sql_correction.feedback import safe_preview\nfrom sql_correction.fixture import GOOD, INVENTED, BAD_AGGREGATE, SCRIPTS, ScriptedProvider\nfrom sql_correction.graph import run, build_graph, EDGES\nfrom sql_executor.contract import Execution\nfrom sql_validator.validator import validate_sql\n\n\nQUESTION = \"How many registered customers?\"\nBEST = \"Who are our best customers?\"\n\n\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.fixture import ResolvedFixture\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"case,status,attempts,executions\", [\n    (\"clean\", \"ok\", 1, 1), (\"column_repair\", \"ok\", 2, 1),\n    (\"database_repair\", \"ok\", 2, 2), (\"last_allowed\", \"ok\", 3, 2),\n    (\"exhaust\", \"failed\", 3, 0), (\"unsafe\", \"failed\", 3, 0),\n    (\"database_exhaust\", \"failed\", 3, 3),\n])\ndef test_real_scenario(db, monkeypatch, case, status, attempts, executions):\n    seen = []\n    execute = nodes.execute_validated\n    def observe(path, approval, selected, **opts):\n        assert approval.allowed and selected == (\"Customer\",)\n        assert validate_sql(approval.sql, selected) == approval\n        seen.append(approval)\n        return execute(path, approval, selected, **opts)\n    monkeypatch.setattr(nodes, \"execute_validated\", observe)\n    provider = ScriptedProvider(case)\n    result = run(db, QUESTION, provider)\n    assert (result[\"status\"], result[\"attempts\"], provider.calls, len(seen)) == (status, attempts, attempts, executions)\n    if status == \"ok\":\n        assert result[\"result\"][\"rows\"] == ((59,),)\n    else:\n        assert result[\"reason\"] == \"attempts_exhausted\" and result[\"result\"] is None\n    trace = result[\"trace\"]\n    for index, event in enumerate(trace):\n        if event[\"node\"] == \"execute\":\n            assert trace[index-1][\"node\"] == \"validate\" and trace[index-1][\"outcome\"] == \"OK\"\n    assert trace[-1][\"node\"] == \"finish\"\n    assert (result[\"last_safe_sql\"] is not None) == bool(executions)\n    assert \"InventedColumn\" not in json.dumps(result) and \"Customer.Email\" not in json.dumps(result)\n\n\n@pytest.mark.parametrize(\"q,status\", [(BEST, \"clarification\"), (\"Recent invoice activity?\", \"clarification\"),\n    (\"What is the weather?\", \"clarification\"), (\"Show customer email\", \"failed\")])\ndef test_pending_never_executes(db, monkeypatch, q, status):\n    monkeypatch.setattr(nodes, \"execute_validated\", lambda *a, **k: pytest.fail(\"pending executed\"))\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, q, provider)\n    assert result[\"status\"] == status and result[\"attempts\"] == provider.calls == 0\n    assert result[\"last_safe_sql\"] is None and result[\"result\"] is None\n\n\ndef test_explicit_choice(db):\n    provider = ScriptedProvider(\"resolved\")\n    pending = run(db, BEST, provider, choice=\"bad-option\")\n    assert pending[\"status\"] == \"clarification\" and provider.calls == 0\n    result = run(db, BEST, provider, choice=\"top_invoices\")\n    assert result[\"status\"] == \"ok\" and provider.calls == result[\"attempts\"] == 1\n    assert result[\"selected_tables\"] == [\"Invoice\"]\n    assert result[\"result\"][\"row_count\"] == 5\n\n\nclass RecordingProvider:\n    mode = \"TEST_FIXTURE\"\n    def __init__(self, replies):\n        self.replies = iter(replies)\n        self.messages = []\n    def complete(self, messages):\n        self.messages.append(deepcopy(messages))\n        return Reply(next(self.replies), None)\n\n\ndef reply(sql, clarification=False):\n    return json.dumps(dict(sql=sql, reasoning=\"private_reason\", needs_clarification=clarification,\n                           clarifying_question=\"private_question\" if clarification else None))\n\n\ndef test_fixed_feedback_preserves_context(db):\n    provider = RecordingProvider([reply(INVENTED), reply(BAD_AGGREGATE), reply(GOOD)])\n    result = run(db, QUESTION, provider)\n    data = [json.loads(messages[-1][\"content\"]) for messages in provider.messages]\n    assert result[\"status\"] == \"ok\" and len(data) == 3\n    assert [entry.get(\"repair\", {}).get(\"code\") for entry in data] == [None, \"COLUMN\", \"DATABASE\"]\n    assert all({k: v for k, v in entry.items() if k != \"repair\"} == data[0] for entry in data)\n    combined = json.dumps([provider.messages, result])\n    for forbidden in (\"InventedColumn\", \"private_alias\", \"private_reason\", \"misuse of aggregate\"):\n        assert forbidden not in combined\n    assert all(event[\"attempts\"] <= 3 for event in result[\"trace\"])\n\n\ndef test_malformed_and_mutation_repair(db):\n    provider = RecordingProvider([\"not json\", reply(\"DELETE FROM Customer\"), reply(GOOD)])\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"ok\" and result[\"attempts\"] == 3\n    assert [t[\"outcome\"] for t in result[\"trace\"] if t[\"node\"] == \"generate\"] == [\"DRAFT_INVALID\", \"DRAFT_INVALID\", \"draft\"]\n    assert len([t for t in result[\"trace\"] if t[\"node\"] == \"execute\"]) == 1\n\n\ndef test_model_clarification_during_retry(db):\n    provider = RecordingProvider([reply(INVENTED), reply(None, True)])\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"clarification\" and result[\"attempts\"] == 2\n    assert result[\"reason\"] == \"model_clarification\" and result[\"result\"] is None\n    assert not any(t[\"node\"] == \"execute\" for t in result[\"trace\"])\n    assert \"private_question\" not in json.dumps(result)\n\n\ndef test_lower_limits(db):\n    provider = ScriptedProvider(\"exhaust\")\n    result = run(db, QUESTION, provider, attempt_limit=2)\n    assert result[\"reason\"] == \"attempts_exhausted\" and provider.calls == result[\"attempts\"] == 2\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, QUESTION, provider, recursion_limit=1)\n    assert result[\"reason\"] == \"recursion_limit\" and result[\"result\"] is None\n    assert result[\"attempts\"] == provider.calls == 0 and result[\"trace\"][-1][\"node\"] == \"guard\"\n\n\n@pytest.mark.parametrize(\"options\", [{\"attempt_limit\": 4}, {\"attempt_limit\": 0}, {\"attempt_limit\": True},\n    {\"recursion_limit\": 17}, {\"recursion_limit\": 0}, {\"recursion_limit\": True},\n    {\"timeout\": 0}, {\"timeout\": 5.1}, {\"timeout\": float(\"nan\")}, {\"timeout\": True}])\ndef test_invalid_bounds(db, options):\n    provider = ScriptedProvider(\"clean\")\n    with pytest.raises(ValueError):\n        run(db, QUESTION, provider, **options)\n    assert provider.calls == 0\n",
      "highlight": [
        [
          139,
          146
        ]
      ],
      "goal": "Reject invalid trusted settings before provider dispatch",
      "mentor": [
        "Parameterize invalid generation, recursion and timeout configuration values including booleans and nonfinite numbers. They must fail before any provider request or graph side effect occurs."
      ],
      "check": "Can True be used as an integer attempt limit?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:95"
    },
    {
      "id": 96,
      "title": "Verify the independent dispatch counter directly",
      "phase": "Verify real graph paths",
      "path": "tests/test_graph.py",
      "snapshot": "import json\nfrom copy import deepcopy\nimport pytest\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\nfrom sql_correction import nodes\nfrom sql_correction.budget import Budget\nfrom sql_correction.feedback import safe_preview\nfrom sql_correction.fixture import GOOD, INVENTED, BAD_AGGREGATE, SCRIPTS, ScriptedProvider\nfrom sql_correction.graph import run, build_graph, EDGES\nfrom sql_executor.contract import Execution\nfrom sql_validator.validator import validate_sql\n\n\nQUESTION = \"How many registered customers?\"\nBEST = \"Who are our best customers?\"\n\n\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.fixture import ResolvedFixture\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"case,status,attempts,executions\", [\n    (\"clean\", \"ok\", 1, 1), (\"column_repair\", \"ok\", 2, 1),\n    (\"database_repair\", \"ok\", 2, 2), (\"last_allowed\", \"ok\", 3, 2),\n    (\"exhaust\", \"failed\", 3, 0), (\"unsafe\", \"failed\", 3, 0),\n    (\"database_exhaust\", \"failed\", 3, 3),\n])\ndef test_real_scenario(db, monkeypatch, case, status, attempts, executions):\n    seen = []\n    execute = nodes.execute_validated\n    def observe(path, approval, selected, **opts):\n        assert approval.allowed and selected == (\"Customer\",)\n        assert validate_sql(approval.sql, selected) == approval\n        seen.append(approval)\n        return execute(path, approval, selected, **opts)\n    monkeypatch.setattr(nodes, \"execute_validated\", observe)\n    provider = ScriptedProvider(case)\n    result = run(db, QUESTION, provider)\n    assert (result[\"status\"], result[\"attempts\"], provider.calls, len(seen)) == (status, attempts, attempts, executions)\n    if status == \"ok\":\n        assert result[\"result\"][\"rows\"] == ((59,),)\n    else:\n        assert result[\"reason\"] == \"attempts_exhausted\" and result[\"result\"] is None\n    trace = result[\"trace\"]\n    for index, event in enumerate(trace):\n        if event[\"node\"] == \"execute\":\n            assert trace[index-1][\"node\"] == \"validate\" and trace[index-1][\"outcome\"] == \"OK\"\n    assert trace[-1][\"node\"] == \"finish\"\n    assert (result[\"last_safe_sql\"] is not None) == bool(executions)\n    assert \"InventedColumn\" not in json.dumps(result) and \"Customer.Email\" not in json.dumps(result)\n\n\n@pytest.mark.parametrize(\"q,status\", [(BEST, \"clarification\"), (\"Recent invoice activity?\", \"clarification\"),\n    (\"What is the weather?\", \"clarification\"), (\"Show customer email\", \"failed\")])\ndef test_pending_never_executes(db, monkeypatch, q, status):\n    monkeypatch.setattr(nodes, \"execute_validated\", lambda *a, **k: pytest.fail(\"pending executed\"))\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, q, provider)\n    assert result[\"status\"] == status and result[\"attempts\"] == provider.calls == 0\n    assert result[\"last_safe_sql\"] is None and result[\"result\"] is None\n\n\ndef test_explicit_choice(db):\n    provider = ScriptedProvider(\"resolved\")\n    pending = run(db, BEST, provider, choice=\"bad-option\")\n    assert pending[\"status\"] == \"clarification\" and provider.calls == 0\n    result = run(db, BEST, provider, choice=\"top_invoices\")\n    assert result[\"status\"] == \"ok\" and provider.calls == result[\"attempts\"] == 1\n    assert result[\"selected_tables\"] == [\"Invoice\"]\n    assert result[\"result\"][\"row_count\"] == 5\n\n\nclass RecordingProvider:\n    mode = \"TEST_FIXTURE\"\n    def __init__(self, replies):\n        self.replies = iter(replies)\n        self.messages = []\n    def complete(self, messages):\n        self.messages.append(deepcopy(messages))\n        return Reply(next(self.replies), None)\n\n\ndef reply(sql, clarification=False):\n    return json.dumps(dict(sql=sql, reasoning=\"private_reason\", needs_clarification=clarification,\n                           clarifying_question=\"private_question\" if clarification else None))\n\n\ndef test_fixed_feedback_preserves_context(db):\n    provider = RecordingProvider([reply(INVENTED), reply(BAD_AGGREGATE), reply(GOOD)])\n    result = run(db, QUESTION, provider)\n    data = [json.loads(messages[-1][\"content\"]) for messages in provider.messages]\n    assert result[\"status\"] == \"ok\" and len(data) == 3\n    assert [entry.get(\"repair\", {}).get(\"code\") for entry in data] == [None, \"COLUMN\", \"DATABASE\"]\n    assert all({k: v for k, v in entry.items() if k != \"repair\"} == data[0] for entry in data)\n    combined = json.dumps([provider.messages, result])\n    for forbidden in (\"InventedColumn\", \"private_alias\", \"private_reason\", \"misuse of aggregate\"):\n        assert forbidden not in combined\n    assert all(event[\"attempts\"] <= 3 for event in result[\"trace\"])\n\n\ndef test_malformed_and_mutation_repair(db):\n    provider = RecordingProvider([\"not json\", reply(\"DELETE FROM Customer\"), reply(GOOD)])\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"ok\" and result[\"attempts\"] == 3\n    assert [t[\"outcome\"] for t in result[\"trace\"] if t[\"node\"] == \"generate\"] == [\"DRAFT_INVALID\", \"DRAFT_INVALID\", \"draft\"]\n    assert len([t for t in result[\"trace\"] if t[\"node\"] == \"execute\"]) == 1\n\n\ndef test_model_clarification_during_retry(db):\n    provider = RecordingProvider([reply(INVENTED), reply(None, True)])\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"clarification\" and result[\"attempts\"] == 2\n    assert result[\"reason\"] == \"model_clarification\" and result[\"result\"] is None\n    assert not any(t[\"node\"] == \"execute\" for t in result[\"trace\"])\n    assert \"private_question\" not in json.dumps(result)\n\n\ndef test_lower_limits(db):\n    provider = ScriptedProvider(\"exhaust\")\n    result = run(db, QUESTION, provider, attempt_limit=2)\n    assert result[\"reason\"] == \"attempts_exhausted\" and provider.calls == result[\"attempts\"] == 2\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, QUESTION, provider, recursion_limit=1)\n    assert result[\"reason\"] == \"recursion_limit\" and result[\"result\"] is None\n    assert result[\"attempts\"] == provider.calls == 0 and result[\"trace\"][-1][\"node\"] == \"guard\"\n\n\n@pytest.mark.parametrize(\"options\", [{\"attempt_limit\": 4}, {\"attempt_limit\": 0}, {\"attempt_limit\": True},\n    {\"recursion_limit\": 17}, {\"recursion_limit\": 0}, {\"recursion_limit\": True},\n    {\"timeout\": 0}, {\"timeout\": 5.1}, {\"timeout\": float(\"nan\")}, {\"timeout\": True}])\ndef test_invalid_bounds(db, options):\n    provider = ScriptedProvider(\"clean\")\n    with pytest.raises(ValueError):\n        run(db, QUESTION, provider, **options)\n    assert provider.calls == 0\n\n\ndef test_independent_dispatch_limit():\n    provider = RecordingProvider([reply(GOOD)] * 4)\n    budget = Budget(provider, 3)\n    for _ in range(3):\n        budget.complete([])\n    with pytest.raises(RuntimeError):\n        budget.complete([])\n    assert len(provider.messages) == budget.calls == 3\n",
      "highlight": [
        [
          149,
          156
        ]
      ],
      "goal": "Verify the independent dispatch counter directly",
      "mentor": [
        "Exercise the provider wrapper separately from graph routing. Even a direct extra request after consuming its allowed credit must be denied before reaching the test provider."
      ],
      "check": "Why test the provider wrapper without LangGraph?",
      "links": [
        35
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:96"
    },
    {
      "id": 97,
      "title": "Verify redacted last safe preview when database repairs exhaust",
      "phase": "Verify real graph paths",
      "path": "tests/test_graph.py",
      "snapshot": "import json\nfrom copy import deepcopy\nimport pytest\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\nfrom sql_correction import nodes\nfrom sql_correction.budget import Budget\nfrom sql_correction.feedback import safe_preview\nfrom sql_correction.fixture import GOOD, INVENTED, BAD_AGGREGATE, SCRIPTS, ScriptedProvider\nfrom sql_correction.graph import run, build_graph, EDGES\nfrom sql_executor.contract import Execution\nfrom sql_validator.validator import validate_sql\n\n\nQUESTION = \"How many registered customers?\"\nBEST = \"Who are our best customers?\"\n\n\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.fixture import ResolvedFixture\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"case,status,attempts,executions\", [\n    (\"clean\", \"ok\", 1, 1), (\"column_repair\", \"ok\", 2, 1),\n    (\"database_repair\", \"ok\", 2, 2), (\"last_allowed\", \"ok\", 3, 2),\n    (\"exhaust\", \"failed\", 3, 0), (\"unsafe\", \"failed\", 3, 0),\n    (\"database_exhaust\", \"failed\", 3, 3),\n])\ndef test_real_scenario(db, monkeypatch, case, status, attempts, executions):\n    seen = []\n    execute = nodes.execute_validated\n    def observe(path, approval, selected, **opts):\n        assert approval.allowed and selected == (\"Customer\",)\n        assert validate_sql(approval.sql, selected) == approval\n        seen.append(approval)\n        return execute(path, approval, selected, **opts)\n    monkeypatch.setattr(nodes, \"execute_validated\", observe)\n    provider = ScriptedProvider(case)\n    result = run(db, QUESTION, provider)\n    assert (result[\"status\"], result[\"attempts\"], provider.calls, len(seen)) == (status, attempts, attempts, executions)\n    if status == \"ok\":\n        assert result[\"result\"][\"rows\"] == ((59,),)\n    else:\n        assert result[\"reason\"] == \"attempts_exhausted\" and result[\"result\"] is None\n    trace = result[\"trace\"]\n    for index, event in enumerate(trace):\n        if event[\"node\"] == \"execute\":\n            assert trace[index-1][\"node\"] == \"validate\" and trace[index-1][\"outcome\"] == \"OK\"\n    assert trace[-1][\"node\"] == \"finish\"\n    assert (result[\"last_safe_sql\"] is not None) == bool(executions)\n    assert \"InventedColumn\" not in json.dumps(result) and \"Customer.Email\" not in json.dumps(result)\n\n\n@pytest.mark.parametrize(\"q,status\", [(BEST, \"clarification\"), (\"Recent invoice activity?\", \"clarification\"),\n    (\"What is the weather?\", \"clarification\"), (\"Show customer email\", \"failed\")])\ndef test_pending_never_executes(db, monkeypatch, q, status):\n    monkeypatch.setattr(nodes, \"execute_validated\", lambda *a, **k: pytest.fail(\"pending executed\"))\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, q, provider)\n    assert result[\"status\"] == status and result[\"attempts\"] == provider.calls == 0\n    assert result[\"last_safe_sql\"] is None and result[\"result\"] is None\n\n\ndef test_explicit_choice(db):\n    provider = ScriptedProvider(\"resolved\")\n    pending = run(db, BEST, provider, choice=\"bad-option\")\n    assert pending[\"status\"] == \"clarification\" and provider.calls == 0\n    result = run(db, BEST, provider, choice=\"top_invoices\")\n    assert result[\"status\"] == \"ok\" and provider.calls == result[\"attempts\"] == 1\n    assert result[\"selected_tables\"] == [\"Invoice\"]\n    assert result[\"result\"][\"row_count\"] == 5\n\n\nclass RecordingProvider:\n    mode = \"TEST_FIXTURE\"\n    def __init__(self, replies):\n        self.replies = iter(replies)\n        self.messages = []\n    def complete(self, messages):\n        self.messages.append(deepcopy(messages))\n        return Reply(next(self.replies), None)\n\n\ndef reply(sql, clarification=False):\n    return json.dumps(dict(sql=sql, reasoning=\"private_reason\", needs_clarification=clarification,\n                           clarifying_question=\"private_question\" if clarification else None))\n\n\ndef test_fixed_feedback_preserves_context(db):\n    provider = RecordingProvider([reply(INVENTED), reply(BAD_AGGREGATE), reply(GOOD)])\n    result = run(db, QUESTION, provider)\n    data = [json.loads(messages[-1][\"content\"]) for messages in provider.messages]\n    assert result[\"status\"] == \"ok\" and len(data) == 3\n    assert [entry.get(\"repair\", {}).get(\"code\") for entry in data] == [None, \"COLUMN\", \"DATABASE\"]\n    assert all({k: v for k, v in entry.items() if k != \"repair\"} == data[0] for entry in data)\n    combined = json.dumps([provider.messages, result])\n    for forbidden in (\"InventedColumn\", \"private_alias\", \"private_reason\", \"misuse of aggregate\"):\n        assert forbidden not in combined\n    assert all(event[\"attempts\"] <= 3 for event in result[\"trace\"])\n\n\ndef test_malformed_and_mutation_repair(db):\n    provider = RecordingProvider([\"not json\", reply(\"DELETE FROM Customer\"), reply(GOOD)])\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"ok\" and result[\"attempts\"] == 3\n    assert [t[\"outcome\"] for t in result[\"trace\"] if t[\"node\"] == \"generate\"] == [\"DRAFT_INVALID\", \"DRAFT_INVALID\", \"draft\"]\n    assert len([t for t in result[\"trace\"] if t[\"node\"] == \"execute\"]) == 1\n\n\ndef test_model_clarification_during_retry(db):\n    provider = RecordingProvider([reply(INVENTED), reply(None, True)])\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"clarification\" and result[\"attempts\"] == 2\n    assert result[\"reason\"] == \"model_clarification\" and result[\"result\"] is None\n    assert not any(t[\"node\"] == \"execute\" for t in result[\"trace\"])\n    assert \"private_question\" not in json.dumps(result)\n\n\ndef test_lower_limits(db):\n    provider = ScriptedProvider(\"exhaust\")\n    result = run(db, QUESTION, provider, attempt_limit=2)\n    assert result[\"reason\"] == \"attempts_exhausted\" and provider.calls == result[\"attempts\"] == 2\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, QUESTION, provider, recursion_limit=1)\n    assert result[\"reason\"] == \"recursion_limit\" and result[\"result\"] is None\n    assert result[\"attempts\"] == provider.calls == 0 and result[\"trace\"][-1][\"node\"] == \"guard\"\n\n\n@pytest.mark.parametrize(\"options\", [{\"attempt_limit\": 4}, {\"attempt_limit\": 0}, {\"attempt_limit\": True},\n    {\"recursion_limit\": 17}, {\"recursion_limit\": 0}, {\"recursion_limit\": True},\n    {\"timeout\": 0}, {\"timeout\": 5.1}, {\"timeout\": float(\"nan\")}, {\"timeout\": True}])\ndef test_invalid_bounds(db, options):\n    provider = ScriptedProvider(\"clean\")\n    with pytest.raises(ValueError):\n        run(db, QUESTION, provider, **options)\n    assert provider.calls == 0\n\n\ndef test_independent_dispatch_limit():\n    provider = RecordingProvider([reply(GOOD)] * 4)\n    budget = Budget(provider, 3)\n    for _ in range(3):\n        budget.complete([])\n    with pytest.raises(RuntimeError):\n        budget.complete([])\n    assert len(provider.messages) == budget.calls == 3\n\n\ndef test_last_safe_preview(db):\n    provider = ScriptedProvider(\"database_exhaust\")\n    result = run(db, QUESTION, provider)\n    assert result[\"last_safe_attempt\"] == 3 and result[\"last_feedback\"] == \"DATABASE\"\n    assert \"SUM(SUM\" in result[\"last_safe_sql\"] and \"private_alias\" not in result[\"last_safe_sql\"]\n    approved = validate_sql(\"SELECT Customer.Country AS private_marker FROM Customer WHERE Customer.Country = 'private_value'\", (\"Customer\",))\n    assert approved.allowed\n    assert \"private_marker\" not in safe_preview(approved) and \"private_value\" not in safe_preview(approved)\n",
      "highlight": [
        [
          159,
          166
        ]
      ],
      "goal": "Verify redacted last safe preview when database repairs exhaust",
      "mentor": [
        "Repeat a real aggregate error until all attempts fail and check the final safe preview. Then submit a validated literal and generated alias to test redaction independently."
      ],
      "check": "Is the final preview the raw failed SQL?",
      "links": [
        32
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:97"
    },
    {
      "id": 98,
      "title": "Verify nonrepairable database guards stop immediately",
      "phase": "Verify real graph paths",
      "path": "tests/test_graph.py",
      "snapshot": "import json\nfrom copy import deepcopy\nimport pytest\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\nfrom sql_correction import nodes\nfrom sql_correction.budget import Budget\nfrom sql_correction.feedback import safe_preview\nfrom sql_correction.fixture import GOOD, INVENTED, BAD_AGGREGATE, SCRIPTS, ScriptedProvider\nfrom sql_correction.graph import run, build_graph, EDGES\nfrom sql_executor.contract import Execution\nfrom sql_validator.validator import validate_sql\n\n\nQUESTION = \"How many registered customers?\"\nBEST = \"Who are our best customers?\"\n\n\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.fixture import ResolvedFixture\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"case,status,attempts,executions\", [\n    (\"clean\", \"ok\", 1, 1), (\"column_repair\", \"ok\", 2, 1),\n    (\"database_repair\", \"ok\", 2, 2), (\"last_allowed\", \"ok\", 3, 2),\n    (\"exhaust\", \"failed\", 3, 0), (\"unsafe\", \"failed\", 3, 0),\n    (\"database_exhaust\", \"failed\", 3, 3),\n])\ndef test_real_scenario(db, monkeypatch, case, status, attempts, executions):\n    seen = []\n    execute = nodes.execute_validated\n    def observe(path, approval, selected, **opts):\n        assert approval.allowed and selected == (\"Customer\",)\n        assert validate_sql(approval.sql, selected) == approval\n        seen.append(approval)\n        return execute(path, approval, selected, **opts)\n    monkeypatch.setattr(nodes, \"execute_validated\", observe)\n    provider = ScriptedProvider(case)\n    result = run(db, QUESTION, provider)\n    assert (result[\"status\"], result[\"attempts\"], provider.calls, len(seen)) == (status, attempts, attempts, executions)\n    if status == \"ok\":\n        assert result[\"result\"][\"rows\"] == ((59,),)\n    else:\n        assert result[\"reason\"] == \"attempts_exhausted\" and result[\"result\"] is None\n    trace = result[\"trace\"]\n    for index, event in enumerate(trace):\n        if event[\"node\"] == \"execute\":\n            assert trace[index-1][\"node\"] == \"validate\" and trace[index-1][\"outcome\"] == \"OK\"\n    assert trace[-1][\"node\"] == \"finish\"\n    assert (result[\"last_safe_sql\"] is not None) == bool(executions)\n    assert \"InventedColumn\" not in json.dumps(result) and \"Customer.Email\" not in json.dumps(result)\n\n\n@pytest.mark.parametrize(\"q,status\", [(BEST, \"clarification\"), (\"Recent invoice activity?\", \"clarification\"),\n    (\"What is the weather?\", \"clarification\"), (\"Show customer email\", \"failed\")])\ndef test_pending_never_executes(db, monkeypatch, q, status):\n    monkeypatch.setattr(nodes, \"execute_validated\", lambda *a, **k: pytest.fail(\"pending executed\"))\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, q, provider)\n    assert result[\"status\"] == status and result[\"attempts\"] == provider.calls == 0\n    assert result[\"last_safe_sql\"] is None and result[\"result\"] is None\n\n\ndef test_explicit_choice(db):\n    provider = ScriptedProvider(\"resolved\")\n    pending = run(db, BEST, provider, choice=\"bad-option\")\n    assert pending[\"status\"] == \"clarification\" and provider.calls == 0\n    result = run(db, BEST, provider, choice=\"top_invoices\")\n    assert result[\"status\"] == \"ok\" and provider.calls == result[\"attempts\"] == 1\n    assert result[\"selected_tables\"] == [\"Invoice\"]\n    assert result[\"result\"][\"row_count\"] == 5\n\n\nclass RecordingProvider:\n    mode = \"TEST_FIXTURE\"\n    def __init__(self, replies):\n        self.replies = iter(replies)\n        self.messages = []\n    def complete(self, messages):\n        self.messages.append(deepcopy(messages))\n        return Reply(next(self.replies), None)\n\n\ndef reply(sql, clarification=False):\n    return json.dumps(dict(sql=sql, reasoning=\"private_reason\", needs_clarification=clarification,\n                           clarifying_question=\"private_question\" if clarification else None))\n\n\ndef test_fixed_feedback_preserves_context(db):\n    provider = RecordingProvider([reply(INVENTED), reply(BAD_AGGREGATE), reply(GOOD)])\n    result = run(db, QUESTION, provider)\n    data = [json.loads(messages[-1][\"content\"]) for messages in provider.messages]\n    assert result[\"status\"] == \"ok\" and len(data) == 3\n    assert [entry.get(\"repair\", {}).get(\"code\") for entry in data] == [None, \"COLUMN\", \"DATABASE\"]\n    assert all({k: v for k, v in entry.items() if k != \"repair\"} == data[0] for entry in data)\n    combined = json.dumps([provider.messages, result])\n    for forbidden in (\"InventedColumn\", \"private_alias\", \"private_reason\", \"misuse of aggregate\"):\n        assert forbidden not in combined\n    assert all(event[\"attempts\"] <= 3 for event in result[\"trace\"])\n\n\ndef test_malformed_and_mutation_repair(db):\n    provider = RecordingProvider([\"not json\", reply(\"DELETE FROM Customer\"), reply(GOOD)])\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"ok\" and result[\"attempts\"] == 3\n    assert [t[\"outcome\"] for t in result[\"trace\"] if t[\"node\"] == \"generate\"] == [\"DRAFT_INVALID\", \"DRAFT_INVALID\", \"draft\"]\n    assert len([t for t in result[\"trace\"] if t[\"node\"] == \"execute\"]) == 1\n\n\ndef test_model_clarification_during_retry(db):\n    provider = RecordingProvider([reply(INVENTED), reply(None, True)])\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"clarification\" and result[\"attempts\"] == 2\n    assert result[\"reason\"] == \"model_clarification\" and result[\"result\"] is None\n    assert not any(t[\"node\"] == \"execute\" for t in result[\"trace\"])\n    assert \"private_question\" not in json.dumps(result)\n\n\ndef test_lower_limits(db):\n    provider = ScriptedProvider(\"exhaust\")\n    result = run(db, QUESTION, provider, attempt_limit=2)\n    assert result[\"reason\"] == \"attempts_exhausted\" and provider.calls == result[\"attempts\"] == 2\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, QUESTION, provider, recursion_limit=1)\n    assert result[\"reason\"] == \"recursion_limit\" and result[\"result\"] is None\n    assert result[\"attempts\"] == provider.calls == 0 and result[\"trace\"][-1][\"node\"] == \"guard\"\n\n\n@pytest.mark.parametrize(\"options\", [{\"attempt_limit\": 4}, {\"attempt_limit\": 0}, {\"attempt_limit\": True},\n    {\"recursion_limit\": 17}, {\"recursion_limit\": 0}, {\"recursion_limit\": True},\n    {\"timeout\": 0}, {\"timeout\": 5.1}, {\"timeout\": float(\"nan\")}, {\"timeout\": True}])\ndef test_invalid_bounds(db, options):\n    provider = ScriptedProvider(\"clean\")\n    with pytest.raises(ValueError):\n        run(db, QUESTION, provider, **options)\n    assert provider.calls == 0\n\n\ndef test_independent_dispatch_limit():\n    provider = RecordingProvider([reply(GOOD)] * 4)\n    budget = Budget(provider, 3)\n    for _ in range(3):\n        budget.complete([])\n    with pytest.raises(RuntimeError):\n        budget.complete([])\n    assert len(provider.messages) == budget.calls == 3\n\n\ndef test_last_safe_preview(db):\n    provider = ScriptedProvider(\"database_exhaust\")\n    result = run(db, QUESTION, provider)\n    assert result[\"last_safe_attempt\"] == 3 and result[\"last_feedback\"] == \"DATABASE\"\n    assert \"SUM(SUM\" in result[\"last_safe_sql\"] and \"private_alias\" not in result[\"last_safe_sql\"]\n    approved = validate_sql(\"SELECT Customer.Country AS private_marker FROM Customer WHERE Customer.Country = 'private_value'\", (\"Customer\",))\n    assert approved.allowed\n    assert \"private_marker\" not in safe_preview(approved) and \"private_value\" not in safe_preview(approved)\n\n\ndef test_runtime_denial_is_terminal(db, monkeypatch):\n    monkeypatch.setattr(nodes, \"execute_validated\", lambda *a, **k: Execution(\"denied\", \"ACCESS\", \"private_db_error\", 0))\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"failed\" and result[\"reason\"] == \"ACCESS\"\n    assert provider.calls == 1 and result[\"result\"] is None\n    assert \"private_db_error\" not in json.dumps(result)\n",
      "highlight": [
        [
          169,
          175
        ]
      ],
      "goal": "Verify nonrepairable database guards stop immediately",
      "mentor": [
        "Simulate a runtime authorization failure only at the controlled executor boundary. Ensure the graph does not retry this trust failure and never publishes database columns or rows."
      ],
      "check": "Should a database authorizer denial be retried with a looser policy?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:98"
    },
    {
      "id": 99,
      "title": "Inspect the compiled graph's actual execution edge",
      "phase": "Verify real graph paths",
      "path": "tests/test_graph.py",
      "snapshot": "import json\nfrom copy import deepcopy\nimport pytest\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\nfrom sql_correction import nodes\nfrom sql_correction.budget import Budget\nfrom sql_correction.feedback import safe_preview\nfrom sql_correction.fixture import GOOD, INVENTED, BAD_AGGREGATE, SCRIPTS, ScriptedProvider\nfrom sql_correction.graph import run, build_graph, EDGES\nfrom sql_executor.contract import Execution\nfrom sql_validator.validator import validate_sql\n\n\nQUESTION = \"How many registered customers?\"\nBEST = \"Who are our best customers?\"\n\n\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.fixture import ResolvedFixture\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"case,status,attempts,executions\", [\n    (\"clean\", \"ok\", 1, 1), (\"column_repair\", \"ok\", 2, 1),\n    (\"database_repair\", \"ok\", 2, 2), (\"last_allowed\", \"ok\", 3, 2),\n    (\"exhaust\", \"failed\", 3, 0), (\"unsafe\", \"failed\", 3, 0),\n    (\"database_exhaust\", \"failed\", 3, 3),\n])\ndef test_real_scenario(db, monkeypatch, case, status, attempts, executions):\n    seen = []\n    execute = nodes.execute_validated\n    def observe(path, approval, selected, **opts):\n        assert approval.allowed and selected == (\"Customer\",)\n        assert validate_sql(approval.sql, selected) == approval\n        seen.append(approval)\n        return execute(path, approval, selected, **opts)\n    monkeypatch.setattr(nodes, \"execute_validated\", observe)\n    provider = ScriptedProvider(case)\n    result = run(db, QUESTION, provider)\n    assert (result[\"status\"], result[\"attempts\"], provider.calls, len(seen)) == (status, attempts, attempts, executions)\n    if status == \"ok\":\n        assert result[\"result\"][\"rows\"] == ((59,),)\n    else:\n        assert result[\"reason\"] == \"attempts_exhausted\" and result[\"result\"] is None\n    trace = result[\"trace\"]\n    for index, event in enumerate(trace):\n        if event[\"node\"] == \"execute\":\n            assert trace[index-1][\"node\"] == \"validate\" and trace[index-1][\"outcome\"] == \"OK\"\n    assert trace[-1][\"node\"] == \"finish\"\n    assert (result[\"last_safe_sql\"] is not None) == bool(executions)\n    assert \"InventedColumn\" not in json.dumps(result) and \"Customer.Email\" not in json.dumps(result)\n\n\n@pytest.mark.parametrize(\"q,status\", [(BEST, \"clarification\"), (\"Recent invoice activity?\", \"clarification\"),\n    (\"What is the weather?\", \"clarification\"), (\"Show customer email\", \"failed\")])\ndef test_pending_never_executes(db, monkeypatch, q, status):\n    monkeypatch.setattr(nodes, \"execute_validated\", lambda *a, **k: pytest.fail(\"pending executed\"))\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, q, provider)\n    assert result[\"status\"] == status and result[\"attempts\"] == provider.calls == 0\n    assert result[\"last_safe_sql\"] is None and result[\"result\"] is None\n\n\ndef test_explicit_choice(db):\n    provider = ScriptedProvider(\"resolved\")\n    pending = run(db, BEST, provider, choice=\"bad-option\")\n    assert pending[\"status\"] == \"clarification\" and provider.calls == 0\n    result = run(db, BEST, provider, choice=\"top_invoices\")\n    assert result[\"status\"] == \"ok\" and provider.calls == result[\"attempts\"] == 1\n    assert result[\"selected_tables\"] == [\"Invoice\"]\n    assert result[\"result\"][\"row_count\"] == 5\n\n\nclass RecordingProvider:\n    mode = \"TEST_FIXTURE\"\n    def __init__(self, replies):\n        self.replies = iter(replies)\n        self.messages = []\n    def complete(self, messages):\n        self.messages.append(deepcopy(messages))\n        return Reply(next(self.replies), None)\n\n\ndef reply(sql, clarification=False):\n    return json.dumps(dict(sql=sql, reasoning=\"private_reason\", needs_clarification=clarification,\n                           clarifying_question=\"private_question\" if clarification else None))\n\n\ndef test_fixed_feedback_preserves_context(db):\n    provider = RecordingProvider([reply(INVENTED), reply(BAD_AGGREGATE), reply(GOOD)])\n    result = run(db, QUESTION, provider)\n    data = [json.loads(messages[-1][\"content\"]) for messages in provider.messages]\n    assert result[\"status\"] == \"ok\" and len(data) == 3\n    assert [entry.get(\"repair\", {}).get(\"code\") for entry in data] == [None, \"COLUMN\", \"DATABASE\"]\n    assert all({k: v for k, v in entry.items() if k != \"repair\"} == data[0] for entry in data)\n    combined = json.dumps([provider.messages, result])\n    for forbidden in (\"InventedColumn\", \"private_alias\", \"private_reason\", \"misuse of aggregate\"):\n        assert forbidden not in combined\n    assert all(event[\"attempts\"] <= 3 for event in result[\"trace\"])\n\n\ndef test_malformed_and_mutation_repair(db):\n    provider = RecordingProvider([\"not json\", reply(\"DELETE FROM Customer\"), reply(GOOD)])\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"ok\" and result[\"attempts\"] == 3\n    assert [t[\"outcome\"] for t in result[\"trace\"] if t[\"node\"] == \"generate\"] == [\"DRAFT_INVALID\", \"DRAFT_INVALID\", \"draft\"]\n    assert len([t for t in result[\"trace\"] if t[\"node\"] == \"execute\"]) == 1\n\n\ndef test_model_clarification_during_retry(db):\n    provider = RecordingProvider([reply(INVENTED), reply(None, True)])\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"clarification\" and result[\"attempts\"] == 2\n    assert result[\"reason\"] == \"model_clarification\" and result[\"result\"] is None\n    assert not any(t[\"node\"] == \"execute\" for t in result[\"trace\"])\n    assert \"private_question\" not in json.dumps(result)\n\n\ndef test_lower_limits(db):\n    provider = ScriptedProvider(\"exhaust\")\n    result = run(db, QUESTION, provider, attempt_limit=2)\n    assert result[\"reason\"] == \"attempts_exhausted\" and provider.calls == result[\"attempts\"] == 2\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, QUESTION, provider, recursion_limit=1)\n    assert result[\"reason\"] == \"recursion_limit\" and result[\"result\"] is None\n    assert result[\"attempts\"] == provider.calls == 0 and result[\"trace\"][-1][\"node\"] == \"guard\"\n\n\n@pytest.mark.parametrize(\"options\", [{\"attempt_limit\": 4}, {\"attempt_limit\": 0}, {\"attempt_limit\": True},\n    {\"recursion_limit\": 17}, {\"recursion_limit\": 0}, {\"recursion_limit\": True},\n    {\"timeout\": 0}, {\"timeout\": 5.1}, {\"timeout\": float(\"nan\")}, {\"timeout\": True}])\ndef test_invalid_bounds(db, options):\n    provider = ScriptedProvider(\"clean\")\n    with pytest.raises(ValueError):\n        run(db, QUESTION, provider, **options)\n    assert provider.calls == 0\n\n\ndef test_independent_dispatch_limit():\n    provider = RecordingProvider([reply(GOOD)] * 4)\n    budget = Budget(provider, 3)\n    for _ in range(3):\n        budget.complete([])\n    with pytest.raises(RuntimeError):\n        budget.complete([])\n    assert len(provider.messages) == budget.calls == 3\n\n\ndef test_last_safe_preview(db):\n    provider = ScriptedProvider(\"database_exhaust\")\n    result = run(db, QUESTION, provider)\n    assert result[\"last_safe_attempt\"] == 3 and result[\"last_feedback\"] == \"DATABASE\"\n    assert \"SUM(SUM\" in result[\"last_safe_sql\"] and \"private_alias\" not in result[\"last_safe_sql\"]\n    approved = validate_sql(\"SELECT Customer.Country AS private_marker FROM Customer WHERE Customer.Country = 'private_value'\", (\"Customer\",))\n    assert approved.allowed\n    assert \"private_marker\" not in safe_preview(approved) and \"private_value\" not in safe_preview(approved)\n\n\ndef test_runtime_denial_is_terminal(db, monkeypatch):\n    monkeypatch.setattr(nodes, \"execute_validated\", lambda *a, **k: Execution(\"denied\", \"ACCESS\", \"private_db_error\", 0))\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"failed\" and result[\"reason\"] == \"ACCESS\"\n    assert provider.calls == 1 and result[\"result\"] is None\n    assert \"private_db_error\" not in json.dumps(result)\n\n\ndef test_compiled_graph(db):\n    graph = build_graph(nodes.Nodes(db, Budget(ScriptedProvider(\"clean\"), 3), None, 5.0))\n    assert [node for node, targets in EDGES.items() if \"execute\" in targets] == [\"validate\"]\n    assert {\"clarify\", \"select\", \"generate\", \"validate\", \"execute\", \"finish\"} <= set(graph.get_graph().nodes)\n",
      "highlight": [
        [
          178,
          181
        ]
      ],
      "goal": "Inspect the compiled graph's actual execution edge",
      "mentor": [
        "Build the genuine compiled StateGraph and inspect the configured transition mapping. Assert that execute can only be entered through validate and the runtime exposes graph execution."
      ],
      "check": "Which edge map entry admits execute?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:99"
    },
    {
      "id": 100,
      "title": "Report a provider exception without leaking raw text",
      "phase": "Verify real graph paths",
      "path": "tests/test_graph.py",
      "snapshot": "import json\nfrom copy import deepcopy\nimport pytest\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\nfrom sql_correction import nodes\nfrom sql_correction.budget import Budget\nfrom sql_correction.feedback import safe_preview\nfrom sql_correction.fixture import GOOD, INVENTED, BAD_AGGREGATE, SCRIPTS, ScriptedProvider\nfrom sql_correction.graph import run, build_graph, EDGES\nfrom sql_executor.contract import Execution\nfrom sql_validator.validator import validate_sql\n\n\nQUESTION = \"How many registered customers?\"\nBEST = \"Who are our best customers?\"\n\n\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.fixture import ResolvedFixture\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"case,status,attempts,executions\", [\n    (\"clean\", \"ok\", 1, 1), (\"column_repair\", \"ok\", 2, 1),\n    (\"database_repair\", \"ok\", 2, 2), (\"last_allowed\", \"ok\", 3, 2),\n    (\"exhaust\", \"failed\", 3, 0), (\"unsafe\", \"failed\", 3, 0),\n    (\"database_exhaust\", \"failed\", 3, 3),\n])\ndef test_real_scenario(db, monkeypatch, case, status, attempts, executions):\n    seen = []\n    execute = nodes.execute_validated\n    def observe(path, approval, selected, **opts):\n        assert approval.allowed and selected == (\"Customer\",)\n        assert validate_sql(approval.sql, selected) == approval\n        seen.append(approval)\n        return execute(path, approval, selected, **opts)\n    monkeypatch.setattr(nodes, \"execute_validated\", observe)\n    provider = ScriptedProvider(case)\n    result = run(db, QUESTION, provider)\n    assert (result[\"status\"], result[\"attempts\"], provider.calls, len(seen)) == (status, attempts, attempts, executions)\n    if status == \"ok\":\n        assert result[\"result\"][\"rows\"] == ((59,),)\n    else:\n        assert result[\"reason\"] == \"attempts_exhausted\" and result[\"result\"] is None\n    trace = result[\"trace\"]\n    for index, event in enumerate(trace):\n        if event[\"node\"] == \"execute\":\n            assert trace[index-1][\"node\"] == \"validate\" and trace[index-1][\"outcome\"] == \"OK\"\n    assert trace[-1][\"node\"] == \"finish\"\n    assert (result[\"last_safe_sql\"] is not None) == bool(executions)\n    assert \"InventedColumn\" not in json.dumps(result) and \"Customer.Email\" not in json.dumps(result)\n\n\n@pytest.mark.parametrize(\"q,status\", [(BEST, \"clarification\"), (\"Recent invoice activity?\", \"clarification\"),\n    (\"What is the weather?\", \"clarification\"), (\"Show customer email\", \"failed\")])\ndef test_pending_never_executes(db, monkeypatch, q, status):\n    monkeypatch.setattr(nodes, \"execute_validated\", lambda *a, **k: pytest.fail(\"pending executed\"))\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, q, provider)\n    assert result[\"status\"] == status and result[\"attempts\"] == provider.calls == 0\n    assert result[\"last_safe_sql\"] is None and result[\"result\"] is None\n\n\ndef test_explicit_choice(db):\n    provider = ScriptedProvider(\"resolved\")\n    pending = run(db, BEST, provider, choice=\"bad-option\")\n    assert pending[\"status\"] == \"clarification\" and provider.calls == 0\n    result = run(db, BEST, provider, choice=\"top_invoices\")\n    assert result[\"status\"] == \"ok\" and provider.calls == result[\"attempts\"] == 1\n    assert result[\"selected_tables\"] == [\"Invoice\"]\n    assert result[\"result\"][\"row_count\"] == 5\n\n\nclass RecordingProvider:\n    mode = \"TEST_FIXTURE\"\n    def __init__(self, replies):\n        self.replies = iter(replies)\n        self.messages = []\n    def complete(self, messages):\n        self.messages.append(deepcopy(messages))\n        return Reply(next(self.replies), None)\n\n\ndef reply(sql, clarification=False):\n    return json.dumps(dict(sql=sql, reasoning=\"private_reason\", needs_clarification=clarification,\n                           clarifying_question=\"private_question\" if clarification else None))\n\n\ndef test_fixed_feedback_preserves_context(db):\n    provider = RecordingProvider([reply(INVENTED), reply(BAD_AGGREGATE), reply(GOOD)])\n    result = run(db, QUESTION, provider)\n    data = [json.loads(messages[-1][\"content\"]) for messages in provider.messages]\n    assert result[\"status\"] == \"ok\" and len(data) == 3\n    assert [entry.get(\"repair\", {}).get(\"code\") for entry in data] == [None, \"COLUMN\", \"DATABASE\"]\n    assert all({k: v for k, v in entry.items() if k != \"repair\"} == data[0] for entry in data)\n    combined = json.dumps([provider.messages, result])\n    for forbidden in (\"InventedColumn\", \"private_alias\", \"private_reason\", \"misuse of aggregate\"):\n        assert forbidden not in combined\n    assert all(event[\"attempts\"] <= 3 for event in result[\"trace\"])\n\n\ndef test_malformed_and_mutation_repair(db):\n    provider = RecordingProvider([\"not json\", reply(\"DELETE FROM Customer\"), reply(GOOD)])\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"ok\" and result[\"attempts\"] == 3\n    assert [t[\"outcome\"] for t in result[\"trace\"] if t[\"node\"] == \"generate\"] == [\"DRAFT_INVALID\", \"DRAFT_INVALID\", \"draft\"]\n    assert len([t for t in result[\"trace\"] if t[\"node\"] == \"execute\"]) == 1\n\n\ndef test_model_clarification_during_retry(db):\n    provider = RecordingProvider([reply(INVENTED), reply(None, True)])\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"clarification\" and result[\"attempts\"] == 2\n    assert result[\"reason\"] == \"model_clarification\" and result[\"result\"] is None\n    assert not any(t[\"node\"] == \"execute\" for t in result[\"trace\"])\n    assert \"private_question\" not in json.dumps(result)\n\n\ndef test_lower_limits(db):\n    provider = ScriptedProvider(\"exhaust\")\n    result = run(db, QUESTION, provider, attempt_limit=2)\n    assert result[\"reason\"] == \"attempts_exhausted\" and provider.calls == result[\"attempts\"] == 2\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, QUESTION, provider, recursion_limit=1)\n    assert result[\"reason\"] == \"recursion_limit\" and result[\"result\"] is None\n    assert result[\"attempts\"] == provider.calls == 0 and result[\"trace\"][-1][\"node\"] == \"guard\"\n\n\n@pytest.mark.parametrize(\"options\", [{\"attempt_limit\": 4}, {\"attempt_limit\": 0}, {\"attempt_limit\": True},\n    {\"recursion_limit\": 17}, {\"recursion_limit\": 0}, {\"recursion_limit\": True},\n    {\"timeout\": 0}, {\"timeout\": 5.1}, {\"timeout\": float(\"nan\")}, {\"timeout\": True}])\ndef test_invalid_bounds(db, options):\n    provider = ScriptedProvider(\"clean\")\n    with pytest.raises(ValueError):\n        run(db, QUESTION, provider, **options)\n    assert provider.calls == 0\n\n\ndef test_independent_dispatch_limit():\n    provider = RecordingProvider([reply(GOOD)] * 4)\n    budget = Budget(provider, 3)\n    for _ in range(3):\n        budget.complete([])\n    with pytest.raises(RuntimeError):\n        budget.complete([])\n    assert len(provider.messages) == budget.calls == 3\n\n\ndef test_last_safe_preview(db):\n    provider = ScriptedProvider(\"database_exhaust\")\n    result = run(db, QUESTION, provider)\n    assert result[\"last_safe_attempt\"] == 3 and result[\"last_feedback\"] == \"DATABASE\"\n    assert \"SUM(SUM\" in result[\"last_safe_sql\"] and \"private_alias\" not in result[\"last_safe_sql\"]\n    approved = validate_sql(\"SELECT Customer.Country AS private_marker FROM Customer WHERE Customer.Country = 'private_value'\", (\"Customer\",))\n    assert approved.allowed\n    assert \"private_marker\" not in safe_preview(approved) and \"private_value\" not in safe_preview(approved)\n\n\ndef test_runtime_denial_is_terminal(db, monkeypatch):\n    monkeypatch.setattr(nodes, \"execute_validated\", lambda *a, **k: Execution(\"denied\", \"ACCESS\", \"private_db_error\", 0))\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"failed\" and result[\"reason\"] == \"ACCESS\"\n    assert provider.calls == 1 and result[\"result\"] is None\n    assert \"private_db_error\" not in json.dumps(result)\n\n\ndef test_compiled_graph(db):\n    graph = build_graph(nodes.Nodes(db, Budget(ScriptedProvider(\"clean\"), 3), None, 5.0))\n    assert [node for node, targets in EDGES.items() if \"execute\" in targets] == [\"validate\"]\n    assert {\"clarify\", \"select\", \"generate\", \"validate\", \"execute\", \"finish\"} <= set(graph.get_graph().nodes)\n\n\ndef test_provider_failure(db):\n    class Broken:\n        def complete(self, messages):\n            raise RuntimeError(\"private_provider_error\")\n    result = run(db, QUESTION, Broken())\n    assert (result[\"status\"], result[\"reason\"], result[\"attempts\"]) == (\"failed\", \"provider_error\", 1)\n    assert \"private_provider_error\" not in json.dumps(result) and result[\"result\"] is None\n",
      "highlight": [
        [
          184,
          190
        ]
      ],
      "goal": "Report a provider exception without leaking raw text",
      "mentor": [
        "Create a provider that raises an arbitrary private exception after dispatch. Verify that the graph accounts for the failed generation and returns a controlled terminal error."
      ],
      "check": "Does a provider exception erase the dispatched attempt?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:100"
    },
    {
      "id": 101,
      "title": "Repair an actual interrupted expensive query",
      "phase": "Verify real graph paths",
      "path": "tests/test_graph.py",
      "snapshot": "import json\nfrom copy import deepcopy\nimport pytest\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\nfrom sql_correction import nodes\nfrom sql_correction.budget import Budget\nfrom sql_correction.feedback import safe_preview\nfrom sql_correction.fixture import GOOD, INVENTED, BAD_AGGREGATE, SCRIPTS, ScriptedProvider\nfrom sql_correction.graph import run, build_graph, EDGES\nfrom sql_executor.contract import Execution\nfrom sql_validator.validator import validate_sql\n\n\nQUESTION = \"How many registered customers?\"\nBEST = \"Who are our best customers?\"\n\n\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.fixture import ResolvedFixture\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"case,status,attempts,executions\", [\n    (\"clean\", \"ok\", 1, 1), (\"column_repair\", \"ok\", 2, 1),\n    (\"database_repair\", \"ok\", 2, 2), (\"last_allowed\", \"ok\", 3, 2),\n    (\"exhaust\", \"failed\", 3, 0), (\"unsafe\", \"failed\", 3, 0),\n    (\"database_exhaust\", \"failed\", 3, 3),\n])\ndef test_real_scenario(db, monkeypatch, case, status, attempts, executions):\n    seen = []\n    execute = nodes.execute_validated\n    def observe(path, approval, selected, **opts):\n        assert approval.allowed and selected == (\"Customer\",)\n        assert validate_sql(approval.sql, selected) == approval\n        seen.append(approval)\n        return execute(path, approval, selected, **opts)\n    monkeypatch.setattr(nodes, \"execute_validated\", observe)\n    provider = ScriptedProvider(case)\n    result = run(db, QUESTION, provider)\n    assert (result[\"status\"], result[\"attempts\"], provider.calls, len(seen)) == (status, attempts, attempts, executions)\n    if status == \"ok\":\n        assert result[\"result\"][\"rows\"] == ((59,),)\n    else:\n        assert result[\"reason\"] == \"attempts_exhausted\" and result[\"result\"] is None\n    trace = result[\"trace\"]\n    for index, event in enumerate(trace):\n        if event[\"node\"] == \"execute\":\n            assert trace[index-1][\"node\"] == \"validate\" and trace[index-1][\"outcome\"] == \"OK\"\n    assert trace[-1][\"node\"] == \"finish\"\n    assert (result[\"last_safe_sql\"] is not None) == bool(executions)\n    assert \"InventedColumn\" not in json.dumps(result) and \"Customer.Email\" not in json.dumps(result)\n\n\n@pytest.mark.parametrize(\"q,status\", [(BEST, \"clarification\"), (\"Recent invoice activity?\", \"clarification\"),\n    (\"What is the weather?\", \"clarification\"), (\"Show customer email\", \"failed\")])\ndef test_pending_never_executes(db, monkeypatch, q, status):\n    monkeypatch.setattr(nodes, \"execute_validated\", lambda *a, **k: pytest.fail(\"pending executed\"))\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, q, provider)\n    assert result[\"status\"] == status and result[\"attempts\"] == provider.calls == 0\n    assert result[\"last_safe_sql\"] is None and result[\"result\"] is None\n\n\ndef test_explicit_choice(db):\n    provider = ScriptedProvider(\"resolved\")\n    pending = run(db, BEST, provider, choice=\"bad-option\")\n    assert pending[\"status\"] == \"clarification\" and provider.calls == 0\n    result = run(db, BEST, provider, choice=\"top_invoices\")\n    assert result[\"status\"] == \"ok\" and provider.calls == result[\"attempts\"] == 1\n    assert result[\"selected_tables\"] == [\"Invoice\"]\n    assert result[\"result\"][\"row_count\"] == 5\n\n\nclass RecordingProvider:\n    mode = \"TEST_FIXTURE\"\n    def __init__(self, replies):\n        self.replies = iter(replies)\n        self.messages = []\n    def complete(self, messages):\n        self.messages.append(deepcopy(messages))\n        return Reply(next(self.replies), None)\n\n\ndef reply(sql, clarification=False):\n    return json.dumps(dict(sql=sql, reasoning=\"private_reason\", needs_clarification=clarification,\n                           clarifying_question=\"private_question\" if clarification else None))\n\n\ndef test_fixed_feedback_preserves_context(db):\n    provider = RecordingProvider([reply(INVENTED), reply(BAD_AGGREGATE), reply(GOOD)])\n    result = run(db, QUESTION, provider)\n    data = [json.loads(messages[-1][\"content\"]) for messages in provider.messages]\n    assert result[\"status\"] == \"ok\" and len(data) == 3\n    assert [entry.get(\"repair\", {}).get(\"code\") for entry in data] == [None, \"COLUMN\", \"DATABASE\"]\n    assert all({k: v for k, v in entry.items() if k != \"repair\"} == data[0] for entry in data)\n    combined = json.dumps([provider.messages, result])\n    for forbidden in (\"InventedColumn\", \"private_alias\", \"private_reason\", \"misuse of aggregate\"):\n        assert forbidden not in combined\n    assert all(event[\"attempts\"] <= 3 for event in result[\"trace\"])\n\n\ndef test_malformed_and_mutation_repair(db):\n    provider = RecordingProvider([\"not json\", reply(\"DELETE FROM Customer\"), reply(GOOD)])\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"ok\" and result[\"attempts\"] == 3\n    assert [t[\"outcome\"] for t in result[\"trace\"] if t[\"node\"] == \"generate\"] == [\"DRAFT_INVALID\", \"DRAFT_INVALID\", \"draft\"]\n    assert len([t for t in result[\"trace\"] if t[\"node\"] == \"execute\"]) == 1\n\n\ndef test_model_clarification_during_retry(db):\n    provider = RecordingProvider([reply(INVENTED), reply(None, True)])\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"clarification\" and result[\"attempts\"] == 2\n    assert result[\"reason\"] == \"model_clarification\" and result[\"result\"] is None\n    assert not any(t[\"node\"] == \"execute\" for t in result[\"trace\"])\n    assert \"private_question\" not in json.dumps(result)\n\n\ndef test_lower_limits(db):\n    provider = ScriptedProvider(\"exhaust\")\n    result = run(db, QUESTION, provider, attempt_limit=2)\n    assert result[\"reason\"] == \"attempts_exhausted\" and provider.calls == result[\"attempts\"] == 2\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, QUESTION, provider, recursion_limit=1)\n    assert result[\"reason\"] == \"recursion_limit\" and result[\"result\"] is None\n    assert result[\"attempts\"] == provider.calls == 0 and result[\"trace\"][-1][\"node\"] == \"guard\"\n\n\n@pytest.mark.parametrize(\"options\", [{\"attempt_limit\": 4}, {\"attempt_limit\": 0}, {\"attempt_limit\": True},\n    {\"recursion_limit\": 17}, {\"recursion_limit\": 0}, {\"recursion_limit\": True},\n    {\"timeout\": 0}, {\"timeout\": 5.1}, {\"timeout\": float(\"nan\")}, {\"timeout\": True}])\ndef test_invalid_bounds(db, options):\n    provider = ScriptedProvider(\"clean\")\n    with pytest.raises(ValueError):\n        run(db, QUESTION, provider, **options)\n    assert provider.calls == 0\n\n\ndef test_independent_dispatch_limit():\n    provider = RecordingProvider([reply(GOOD)] * 4)\n    budget = Budget(provider, 3)\n    for _ in range(3):\n        budget.complete([])\n    with pytest.raises(RuntimeError):\n        budget.complete([])\n    assert len(provider.messages) == budget.calls == 3\n\n\ndef test_last_safe_preview(db):\n    provider = ScriptedProvider(\"database_exhaust\")\n    result = run(db, QUESTION, provider)\n    assert result[\"last_safe_attempt\"] == 3 and result[\"last_feedback\"] == \"DATABASE\"\n    assert \"SUM(SUM\" in result[\"last_safe_sql\"] and \"private_alias\" not in result[\"last_safe_sql\"]\n    approved = validate_sql(\"SELECT Customer.Country AS private_marker FROM Customer WHERE Customer.Country = 'private_value'\", (\"Customer\",))\n    assert approved.allowed\n    assert \"private_marker\" not in safe_preview(approved) and \"private_value\" not in safe_preview(approved)\n\n\ndef test_runtime_denial_is_terminal(db, monkeypatch):\n    monkeypatch.setattr(nodes, \"execute_validated\", lambda *a, **k: Execution(\"denied\", \"ACCESS\", \"private_db_error\", 0))\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"failed\" and result[\"reason\"] == \"ACCESS\"\n    assert provider.calls == 1 and result[\"result\"] is None\n    assert \"private_db_error\" not in json.dumps(result)\n\n\ndef test_compiled_graph(db):\n    graph = build_graph(nodes.Nodes(db, Budget(ScriptedProvider(\"clean\"), 3), None, 5.0))\n    assert [node for node, targets in EDGES.items() if \"execute\" in targets] == [\"validate\"]\n    assert {\"clarify\", \"select\", \"generate\", \"validate\", \"execute\", \"finish\"} <= set(graph.get_graph().nodes)\n\n\ndef test_provider_failure(db):\n    class Broken:\n        def complete(self, messages):\n            raise RuntimeError(\"private_provider_error\")\n    result = run(db, QUESTION, Broken())\n    assert (result[\"status\"], result[\"reason\"], result[\"attempts\"]) == (\"failed\", \"provider_error\", 1)\n    assert \"private_provider_error\" not in json.dumps(result) and result[\"result\"] is None\n\n\ndef test_actual_timeout_repair(db):\n    heavy = \"SELECT COUNT(a.TrackId) FROM Track a JOIN Track b ON a.TrackId >= b.TrackId JOIN Track c ON c.TrackId >= b.TrackId\"\n    provider = RecordingProvider([reply(heavy), reply(CASES[\"Q02\"][1])])\n    result = run(db, CASES[\"Q02\"][0], provider, timeout=0.2)\n    assert result[\"status\"] == \"ok\" and result[\"result\"][\"rows\"] == ((3503,),)\n    assert [t[\"outcome\"] for t in result[\"trace\"] if t[\"node\"] == \"execute\"] == [\"TIMEOUT\", \"OK\"]\n    assert json.loads(provider.messages[1][-1][\"content\"])[\"repair\"][\"code\"] == \"TIMEOUT\"\n",
      "highlight": [
        [
          193,
          199
        ]
      ],
      "goal": "Repair an actual interrupted expensive query",
      "mentor": [
        "Run a heavy authorized Track aggregate with a shortened real SQLite deadline, then repair using the actual known track count candidate. Check monotonic attempts and runtime outcomes."
      ],
      "check": "Why can a query returning one row still time out?",
      "links": [
        54
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:101"
    },
    {
      "id": 102,
      "title": "Retain an earlier safe preview during subsequent rejected drafts",
      "phase": "Verify real graph paths",
      "path": "tests/test_graph.py",
      "snapshot": "import json\nfrom copy import deepcopy\nimport pytest\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\nfrom sql_correction import nodes\nfrom sql_correction.budget import Budget\nfrom sql_correction.feedback import safe_preview\nfrom sql_correction.fixture import GOOD, INVENTED, BAD_AGGREGATE, SCRIPTS, ScriptedProvider\nfrom sql_correction.graph import run, build_graph, EDGES\nfrom sql_executor.contract import Execution\nfrom sql_validator.validator import validate_sql\n\n\nQUESTION = \"How many registered customers?\"\nBEST = \"Who are our best customers?\"\n\n\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.fixture import ResolvedFixture\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"case,status,attempts,executions\", [\n    (\"clean\", \"ok\", 1, 1), (\"column_repair\", \"ok\", 2, 1),\n    (\"database_repair\", \"ok\", 2, 2), (\"last_allowed\", \"ok\", 3, 2),\n    (\"exhaust\", \"failed\", 3, 0), (\"unsafe\", \"failed\", 3, 0),\n    (\"database_exhaust\", \"failed\", 3, 3),\n])\ndef test_real_scenario(db, monkeypatch, case, status, attempts, executions):\n    seen = []\n    execute = nodes.execute_validated\n    def observe(path, approval, selected, **opts):\n        assert approval.allowed and selected == (\"Customer\",)\n        assert validate_sql(approval.sql, selected) == approval\n        seen.append(approval)\n        return execute(path, approval, selected, **opts)\n    monkeypatch.setattr(nodes, \"execute_validated\", observe)\n    provider = ScriptedProvider(case)\n    result = run(db, QUESTION, provider)\n    assert (result[\"status\"], result[\"attempts\"], provider.calls, len(seen)) == (status, attempts, attempts, executions)\n    if status == \"ok\":\n        assert result[\"result\"][\"rows\"] == ((59,),)\n    else:\n        assert result[\"reason\"] == \"attempts_exhausted\" and result[\"result\"] is None\n    trace = result[\"trace\"]\n    for index, event in enumerate(trace):\n        if event[\"node\"] == \"execute\":\n            assert trace[index-1][\"node\"] == \"validate\" and trace[index-1][\"outcome\"] == \"OK\"\n    assert trace[-1][\"node\"] == \"finish\"\n    assert (result[\"last_safe_sql\"] is not None) == bool(executions)\n    assert \"InventedColumn\" not in json.dumps(result) and \"Customer.Email\" not in json.dumps(result)\n\n\n@pytest.mark.parametrize(\"q,status\", [(BEST, \"clarification\"), (\"Recent invoice activity?\", \"clarification\"),\n    (\"What is the weather?\", \"clarification\"), (\"Show customer email\", \"failed\")])\ndef test_pending_never_executes(db, monkeypatch, q, status):\n    monkeypatch.setattr(nodes, \"execute_validated\", lambda *a, **k: pytest.fail(\"pending executed\"))\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, q, provider)\n    assert result[\"status\"] == status and result[\"attempts\"] == provider.calls == 0\n    assert result[\"last_safe_sql\"] is None and result[\"result\"] is None\n\n\ndef test_explicit_choice(db):\n    provider = ScriptedProvider(\"resolved\")\n    pending = run(db, BEST, provider, choice=\"bad-option\")\n    assert pending[\"status\"] == \"clarification\" and provider.calls == 0\n    result = run(db, BEST, provider, choice=\"top_invoices\")\n    assert result[\"status\"] == \"ok\" and provider.calls == result[\"attempts\"] == 1\n    assert result[\"selected_tables\"] == [\"Invoice\"]\n    assert result[\"result\"][\"row_count\"] == 5\n\n\nclass RecordingProvider:\n    mode = \"TEST_FIXTURE\"\n    def __init__(self, replies):\n        self.replies = iter(replies)\n        self.messages = []\n    def complete(self, messages):\n        self.messages.append(deepcopy(messages))\n        return Reply(next(self.replies), None)\n\n\ndef reply(sql, clarification=False):\n    return json.dumps(dict(sql=sql, reasoning=\"private_reason\", needs_clarification=clarification,\n                           clarifying_question=\"private_question\" if clarification else None))\n\n\ndef test_fixed_feedback_preserves_context(db):\n    provider = RecordingProvider([reply(INVENTED), reply(BAD_AGGREGATE), reply(GOOD)])\n    result = run(db, QUESTION, provider)\n    data = [json.loads(messages[-1][\"content\"]) for messages in provider.messages]\n    assert result[\"status\"] == \"ok\" and len(data) == 3\n    assert [entry.get(\"repair\", {}).get(\"code\") for entry in data] == [None, \"COLUMN\", \"DATABASE\"]\n    assert all({k: v for k, v in entry.items() if k != \"repair\"} == data[0] for entry in data)\n    combined = json.dumps([provider.messages, result])\n    for forbidden in (\"InventedColumn\", \"private_alias\", \"private_reason\", \"misuse of aggregate\"):\n        assert forbidden not in combined\n    assert all(event[\"attempts\"] <= 3 for event in result[\"trace\"])\n\n\ndef test_malformed_and_mutation_repair(db):\n    provider = RecordingProvider([\"not json\", reply(\"DELETE FROM Customer\"), reply(GOOD)])\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"ok\" and result[\"attempts\"] == 3\n    assert [t[\"outcome\"] for t in result[\"trace\"] if t[\"node\"] == \"generate\"] == [\"DRAFT_INVALID\", \"DRAFT_INVALID\", \"draft\"]\n    assert len([t for t in result[\"trace\"] if t[\"node\"] == \"execute\"]) == 1\n\n\ndef test_model_clarification_during_retry(db):\n    provider = RecordingProvider([reply(INVENTED), reply(None, True)])\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"clarification\" and result[\"attempts\"] == 2\n    assert result[\"reason\"] == \"model_clarification\" and result[\"result\"] is None\n    assert not any(t[\"node\"] == \"execute\" for t in result[\"trace\"])\n    assert \"private_question\" not in json.dumps(result)\n\n\ndef test_lower_limits(db):\n    provider = ScriptedProvider(\"exhaust\")\n    result = run(db, QUESTION, provider, attempt_limit=2)\n    assert result[\"reason\"] == \"attempts_exhausted\" and provider.calls == result[\"attempts\"] == 2\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, QUESTION, provider, recursion_limit=1)\n    assert result[\"reason\"] == \"recursion_limit\" and result[\"result\"] is None\n    assert result[\"attempts\"] == provider.calls == 0 and result[\"trace\"][-1][\"node\"] == \"guard\"\n\n\n@pytest.mark.parametrize(\"options\", [{\"attempt_limit\": 4}, {\"attempt_limit\": 0}, {\"attempt_limit\": True},\n    {\"recursion_limit\": 17}, {\"recursion_limit\": 0}, {\"recursion_limit\": True},\n    {\"timeout\": 0}, {\"timeout\": 5.1}, {\"timeout\": float(\"nan\")}, {\"timeout\": True}])\ndef test_invalid_bounds(db, options):\n    provider = ScriptedProvider(\"clean\")\n    with pytest.raises(ValueError):\n        run(db, QUESTION, provider, **options)\n    assert provider.calls == 0\n\n\ndef test_independent_dispatch_limit():\n    provider = RecordingProvider([reply(GOOD)] * 4)\n    budget = Budget(provider, 3)\n    for _ in range(3):\n        budget.complete([])\n    with pytest.raises(RuntimeError):\n        budget.complete([])\n    assert len(provider.messages) == budget.calls == 3\n\n\ndef test_last_safe_preview(db):\n    provider = ScriptedProvider(\"database_exhaust\")\n    result = run(db, QUESTION, provider)\n    assert result[\"last_safe_attempt\"] == 3 and result[\"last_feedback\"] == \"DATABASE\"\n    assert \"SUM(SUM\" in result[\"last_safe_sql\"] and \"private_alias\" not in result[\"last_safe_sql\"]\n    approved = validate_sql(\"SELECT Customer.Country AS private_marker FROM Customer WHERE Customer.Country = 'private_value'\", (\"Customer\",))\n    assert approved.allowed\n    assert \"private_marker\" not in safe_preview(approved) and \"private_value\" not in safe_preview(approved)\n\n\ndef test_runtime_denial_is_terminal(db, monkeypatch):\n    monkeypatch.setattr(nodes, \"execute_validated\", lambda *a, **k: Execution(\"denied\", \"ACCESS\", \"private_db_error\", 0))\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"failed\" and result[\"reason\"] == \"ACCESS\"\n    assert provider.calls == 1 and result[\"result\"] is None\n    assert \"private_db_error\" not in json.dumps(result)\n\n\ndef test_compiled_graph(db):\n    graph = build_graph(nodes.Nodes(db, Budget(ScriptedProvider(\"clean\"), 3), None, 5.0))\n    assert [node for node, targets in EDGES.items() if \"execute\" in targets] == [\"validate\"]\n    assert {\"clarify\", \"select\", \"generate\", \"validate\", \"execute\", \"finish\"} <= set(graph.get_graph().nodes)\n\n\ndef test_provider_failure(db):\n    class Broken:\n        def complete(self, messages):\n            raise RuntimeError(\"private_provider_error\")\n    result = run(db, QUESTION, Broken())\n    assert (result[\"status\"], result[\"reason\"], result[\"attempts\"]) == (\"failed\", \"provider_error\", 1)\n    assert \"private_provider_error\" not in json.dumps(result) and result[\"result\"] is None\n\n\ndef test_actual_timeout_repair(db):\n    heavy = \"SELECT COUNT(a.TrackId) FROM Track a JOIN Track b ON a.TrackId >= b.TrackId JOIN Track c ON c.TrackId >= b.TrackId\"\n    provider = RecordingProvider([reply(heavy), reply(CASES[\"Q02\"][1])])\n    result = run(db, CASES[\"Q02\"][0], provider, timeout=0.2)\n    assert result[\"status\"] == \"ok\" and result[\"result\"][\"rows\"] == ((3503,),)\n    assert [t[\"outcome\"] for t in result[\"trace\"] if t[\"node\"] == \"execute\"] == [\"TIMEOUT\", \"OK\"]\n    assert json.loads(provider.messages[1][-1][\"content\"])[\"repair\"][\"code\"] == \"TIMEOUT\"\n\n\ndef test_last_safe_retained_across_denials(db):\n    provider = RecordingProvider([reply(BAD_AGGREGATE), reply(INVENTED), reply(INVENTED)])\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"failed\" and result[\"last_safe_attempt\"] == 1\n    assert result[\"last_feedback\"] == \"COLUMN\" and \"SUM(SUM\" in result[\"last_safe_sql\"]\n    assert result[\"result\"] is None and \"InventedColumn\" not in json.dumps(result)\n",
      "highlight": [
        [
          202,
          207
        ]
      ],
      "goal": "Retain an earlier safe preview during subsequent rejected drafts",
      "mentor": [
        "Start with an approved query that fails in SQLite, followed by two rejected drafts. The final failure must retain only the last attempted approved redacted SQL preview."
      ],
      "check": "Which attempted query is shown after later drafts are denied?",
      "links": [
        53
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:102"
    },
    {
      "id": 103,
      "title": "Run all earlier generator fixtures through the graph",
      "phase": "Verify real graph paths",
      "path": "tests/test_graph.py",
      "snapshot": "import json\nfrom copy import deepcopy\nimport pytest\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\nfrom sql_correction import nodes\nfrom sql_correction.budget import Budget\nfrom sql_correction.feedback import safe_preview\nfrom sql_correction.fixture import GOOD, INVENTED, BAD_AGGREGATE, SCRIPTS, ScriptedProvider\nfrom sql_correction.graph import run, build_graph, EDGES\nfrom sql_executor.contract import Execution\nfrom sql_validator.validator import validate_sql\n\n\nQUESTION = \"How many registered customers?\"\nBEST = \"Who are our best customers?\"\n\n\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.fixture import ResolvedFixture\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"case,status,attempts,executions\", [\n    (\"clean\", \"ok\", 1, 1), (\"column_repair\", \"ok\", 2, 1),\n    (\"database_repair\", \"ok\", 2, 2), (\"last_allowed\", \"ok\", 3, 2),\n    (\"exhaust\", \"failed\", 3, 0), (\"unsafe\", \"failed\", 3, 0),\n    (\"database_exhaust\", \"failed\", 3, 3),\n])\ndef test_real_scenario(db, monkeypatch, case, status, attempts, executions):\n    seen = []\n    execute = nodes.execute_validated\n    def observe(path, approval, selected, **opts):\n        assert approval.allowed and selected == (\"Customer\",)\n        assert validate_sql(approval.sql, selected) == approval\n        seen.append(approval)\n        return execute(path, approval, selected, **opts)\n    monkeypatch.setattr(nodes, \"execute_validated\", observe)\n    provider = ScriptedProvider(case)\n    result = run(db, QUESTION, provider)\n    assert (result[\"status\"], result[\"attempts\"], provider.calls, len(seen)) == (status, attempts, attempts, executions)\n    if status == \"ok\":\n        assert result[\"result\"][\"rows\"] == ((59,),)\n    else:\n        assert result[\"reason\"] == \"attempts_exhausted\" and result[\"result\"] is None\n    trace = result[\"trace\"]\n    for index, event in enumerate(trace):\n        if event[\"node\"] == \"execute\":\n            assert trace[index-1][\"node\"] == \"validate\" and trace[index-1][\"outcome\"] == \"OK\"\n    assert trace[-1][\"node\"] == \"finish\"\n    assert (result[\"last_safe_sql\"] is not None) == bool(executions)\n    assert \"InventedColumn\" not in json.dumps(result) and \"Customer.Email\" not in json.dumps(result)\n\n\n@pytest.mark.parametrize(\"q,status\", [(BEST, \"clarification\"), (\"Recent invoice activity?\", \"clarification\"),\n    (\"What is the weather?\", \"clarification\"), (\"Show customer email\", \"failed\")])\ndef test_pending_never_executes(db, monkeypatch, q, status):\n    monkeypatch.setattr(nodes, \"execute_validated\", lambda *a, **k: pytest.fail(\"pending executed\"))\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, q, provider)\n    assert result[\"status\"] == status and result[\"attempts\"] == provider.calls == 0\n    assert result[\"last_safe_sql\"] is None and result[\"result\"] is None\n\n\ndef test_explicit_choice(db):\n    provider = ScriptedProvider(\"resolved\")\n    pending = run(db, BEST, provider, choice=\"bad-option\")\n    assert pending[\"status\"] == \"clarification\" and provider.calls == 0\n    result = run(db, BEST, provider, choice=\"top_invoices\")\n    assert result[\"status\"] == \"ok\" and provider.calls == result[\"attempts\"] == 1\n    assert result[\"selected_tables\"] == [\"Invoice\"]\n    assert result[\"result\"][\"row_count\"] == 5\n\n\nclass RecordingProvider:\n    mode = \"TEST_FIXTURE\"\n    def __init__(self, replies):\n        self.replies = iter(replies)\n        self.messages = []\n    def complete(self, messages):\n        self.messages.append(deepcopy(messages))\n        return Reply(next(self.replies), None)\n\n\ndef reply(sql, clarification=False):\n    return json.dumps(dict(sql=sql, reasoning=\"private_reason\", needs_clarification=clarification,\n                           clarifying_question=\"private_question\" if clarification else None))\n\n\ndef test_fixed_feedback_preserves_context(db):\n    provider = RecordingProvider([reply(INVENTED), reply(BAD_AGGREGATE), reply(GOOD)])\n    result = run(db, QUESTION, provider)\n    data = [json.loads(messages[-1][\"content\"]) for messages in provider.messages]\n    assert result[\"status\"] == \"ok\" and len(data) == 3\n    assert [entry.get(\"repair\", {}).get(\"code\") for entry in data] == [None, \"COLUMN\", \"DATABASE\"]\n    assert all({k: v for k, v in entry.items() if k != \"repair\"} == data[0] for entry in data)\n    combined = json.dumps([provider.messages, result])\n    for forbidden in (\"InventedColumn\", \"private_alias\", \"private_reason\", \"misuse of aggregate\"):\n        assert forbidden not in combined\n    assert all(event[\"attempts\"] <= 3 for event in result[\"trace\"])\n\n\ndef test_malformed_and_mutation_repair(db):\n    provider = RecordingProvider([\"not json\", reply(\"DELETE FROM Customer\"), reply(GOOD)])\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"ok\" and result[\"attempts\"] == 3\n    assert [t[\"outcome\"] for t in result[\"trace\"] if t[\"node\"] == \"generate\"] == [\"DRAFT_INVALID\", \"DRAFT_INVALID\", \"draft\"]\n    assert len([t for t in result[\"trace\"] if t[\"node\"] == \"execute\"]) == 1\n\n\ndef test_model_clarification_during_retry(db):\n    provider = RecordingProvider([reply(INVENTED), reply(None, True)])\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"clarification\" and result[\"attempts\"] == 2\n    assert result[\"reason\"] == \"model_clarification\" and result[\"result\"] is None\n    assert not any(t[\"node\"] == \"execute\" for t in result[\"trace\"])\n    assert \"private_question\" not in json.dumps(result)\n\n\ndef test_lower_limits(db):\n    provider = ScriptedProvider(\"exhaust\")\n    result = run(db, QUESTION, provider, attempt_limit=2)\n    assert result[\"reason\"] == \"attempts_exhausted\" and provider.calls == result[\"attempts\"] == 2\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, QUESTION, provider, recursion_limit=1)\n    assert result[\"reason\"] == \"recursion_limit\" and result[\"result\"] is None\n    assert result[\"attempts\"] == provider.calls == 0 and result[\"trace\"][-1][\"node\"] == \"guard\"\n\n\n@pytest.mark.parametrize(\"options\", [{\"attempt_limit\": 4}, {\"attempt_limit\": 0}, {\"attempt_limit\": True},\n    {\"recursion_limit\": 17}, {\"recursion_limit\": 0}, {\"recursion_limit\": True},\n    {\"timeout\": 0}, {\"timeout\": 5.1}, {\"timeout\": float(\"nan\")}, {\"timeout\": True}])\ndef test_invalid_bounds(db, options):\n    provider = ScriptedProvider(\"clean\")\n    with pytest.raises(ValueError):\n        run(db, QUESTION, provider, **options)\n    assert provider.calls == 0\n\n\ndef test_independent_dispatch_limit():\n    provider = RecordingProvider([reply(GOOD)] * 4)\n    budget = Budget(provider, 3)\n    for _ in range(3):\n        budget.complete([])\n    with pytest.raises(RuntimeError):\n        budget.complete([])\n    assert len(provider.messages) == budget.calls == 3\n\n\ndef test_last_safe_preview(db):\n    provider = ScriptedProvider(\"database_exhaust\")\n    result = run(db, QUESTION, provider)\n    assert result[\"last_safe_attempt\"] == 3 and result[\"last_feedback\"] == \"DATABASE\"\n    assert \"SUM(SUM\" in result[\"last_safe_sql\"] and \"private_alias\" not in result[\"last_safe_sql\"]\n    approved = validate_sql(\"SELECT Customer.Country AS private_marker FROM Customer WHERE Customer.Country = 'private_value'\", (\"Customer\",))\n    assert approved.allowed\n    assert \"private_marker\" not in safe_preview(approved) and \"private_value\" not in safe_preview(approved)\n\n\ndef test_runtime_denial_is_terminal(db, monkeypatch):\n    monkeypatch.setattr(nodes, \"execute_validated\", lambda *a, **k: Execution(\"denied\", \"ACCESS\", \"private_db_error\", 0))\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"failed\" and result[\"reason\"] == \"ACCESS\"\n    assert provider.calls == 1 and result[\"result\"] is None\n    assert \"private_db_error\" not in json.dumps(result)\n\n\ndef test_compiled_graph(db):\n    graph = build_graph(nodes.Nodes(db, Budget(ScriptedProvider(\"clean\"), 3), None, 5.0))\n    assert [node for node, targets in EDGES.items() if \"execute\" in targets] == [\"validate\"]\n    assert {\"clarify\", \"select\", \"generate\", \"validate\", \"execute\", \"finish\"} <= set(graph.get_graph().nodes)\n\n\ndef test_provider_failure(db):\n    class Broken:\n        def complete(self, messages):\n            raise RuntimeError(\"private_provider_error\")\n    result = run(db, QUESTION, Broken())\n    assert (result[\"status\"], result[\"reason\"], result[\"attempts\"]) == (\"failed\", \"provider_error\", 1)\n    assert \"private_provider_error\" not in json.dumps(result) and result[\"result\"] is None\n\n\ndef test_actual_timeout_repair(db):\n    heavy = \"SELECT COUNT(a.TrackId) FROM Track a JOIN Track b ON a.TrackId >= b.TrackId JOIN Track c ON c.TrackId >= b.TrackId\"\n    provider = RecordingProvider([reply(heavy), reply(CASES[\"Q02\"][1])])\n    result = run(db, CASES[\"Q02\"][0], provider, timeout=0.2)\n    assert result[\"status\"] == \"ok\" and result[\"result\"][\"rows\"] == ((3503,),)\n    assert [t[\"outcome\"] for t in result[\"trace\"] if t[\"node\"] == \"execute\"] == [\"TIMEOUT\", \"OK\"]\n    assert json.loads(provider.messages[1][-1][\"content\"])[\"repair\"][\"code\"] == \"TIMEOUT\"\n\n\ndef test_last_safe_retained_across_denials(db):\n    provider = RecordingProvider([reply(BAD_AGGREGATE), reply(INVENTED), reply(INVENTED)])\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"failed\" and result[\"last_safe_attempt\"] == 1\n    assert result[\"last_feedback\"] == \"COLUMN\" and \"SUM(SUM\" in result[\"last_safe_sql\"]\n    assert result[\"result\"] is None and \"InventedColumn\" not in json.dumps(result)\n\n\n@pytest.mark.parametrize(\"key\", sorted(CASES))\ndef test_previous_generator(db, key):\n    question = CASES[key][0]\n    result = run(db, question, FixtureClient())\n    assert result[\"status\"] == \"ok\" and result[\"attempts\"] == 1\n    assert 0 < result[\"result\"][\"row_count\"] <= 200\n",
      "highlight": [
        [
          210,
          215
        ]
      ],
      "goal": "Run all earlier generator fixtures through the graph",
      "mentor": [
        "Parameterize the actual earlier questions and use their existing model fixture provider. Every successful graph execution must independently validate SQL and return real bounded Chinook rows."
      ],
      "check": "How many earlier generation fixtures are exercised?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:103"
    },
    {
      "id": 104,
      "title": "Run each offered clarification option through the guarded graph",
      "phase": "Verify real graph paths",
      "path": "tests/test_graph.py",
      "snapshot": "import json\nfrom copy import deepcopy\nimport pytest\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\nfrom sql_correction import nodes\nfrom sql_correction.budget import Budget\nfrom sql_correction.feedback import safe_preview\nfrom sql_correction.fixture import GOOD, INVENTED, BAD_AGGREGATE, SCRIPTS, ScriptedProvider\nfrom sql_correction.graph import run, build_graph, EDGES\nfrom sql_executor.contract import Execution\nfrom sql_validator.validator import validate_sql\n\n\nQUESTION = \"How many registered customers?\"\nBEST = \"Who are our best customers?\"\n\n\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.fixture import ResolvedFixture\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"case,status,attempts,executions\", [\n    (\"clean\", \"ok\", 1, 1), (\"column_repair\", \"ok\", 2, 1),\n    (\"database_repair\", \"ok\", 2, 2), (\"last_allowed\", \"ok\", 3, 2),\n    (\"exhaust\", \"failed\", 3, 0), (\"unsafe\", \"failed\", 3, 0),\n    (\"database_exhaust\", \"failed\", 3, 3),\n])\ndef test_real_scenario(db, monkeypatch, case, status, attempts, executions):\n    seen = []\n    execute = nodes.execute_validated\n    def observe(path, approval, selected, **opts):\n        assert approval.allowed and selected == (\"Customer\",)\n        assert validate_sql(approval.sql, selected) == approval\n        seen.append(approval)\n        return execute(path, approval, selected, **opts)\n    monkeypatch.setattr(nodes, \"execute_validated\", observe)\n    provider = ScriptedProvider(case)\n    result = run(db, QUESTION, provider)\n    assert (result[\"status\"], result[\"attempts\"], provider.calls, len(seen)) == (status, attempts, attempts, executions)\n    if status == \"ok\":\n        assert result[\"result\"][\"rows\"] == ((59,),)\n    else:\n        assert result[\"reason\"] == \"attempts_exhausted\" and result[\"result\"] is None\n    trace = result[\"trace\"]\n    for index, event in enumerate(trace):\n        if event[\"node\"] == \"execute\":\n            assert trace[index-1][\"node\"] == \"validate\" and trace[index-1][\"outcome\"] == \"OK\"\n    assert trace[-1][\"node\"] == \"finish\"\n    assert (result[\"last_safe_sql\"] is not None) == bool(executions)\n    assert \"InventedColumn\" not in json.dumps(result) and \"Customer.Email\" not in json.dumps(result)\n\n\n@pytest.mark.parametrize(\"q,status\", [(BEST, \"clarification\"), (\"Recent invoice activity?\", \"clarification\"),\n    (\"What is the weather?\", \"clarification\"), (\"Show customer email\", \"failed\")])\ndef test_pending_never_executes(db, monkeypatch, q, status):\n    monkeypatch.setattr(nodes, \"execute_validated\", lambda *a, **k: pytest.fail(\"pending executed\"))\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, q, provider)\n    assert result[\"status\"] == status and result[\"attempts\"] == provider.calls == 0\n    assert result[\"last_safe_sql\"] is None and result[\"result\"] is None\n\n\ndef test_explicit_choice(db):\n    provider = ScriptedProvider(\"resolved\")\n    pending = run(db, BEST, provider, choice=\"bad-option\")\n    assert pending[\"status\"] == \"clarification\" and provider.calls == 0\n    result = run(db, BEST, provider, choice=\"top_invoices\")\n    assert result[\"status\"] == \"ok\" and provider.calls == result[\"attempts\"] == 1\n    assert result[\"selected_tables\"] == [\"Invoice\"]\n    assert result[\"result\"][\"row_count\"] == 5\n\n\nclass RecordingProvider:\n    mode = \"TEST_FIXTURE\"\n    def __init__(self, replies):\n        self.replies = iter(replies)\n        self.messages = []\n    def complete(self, messages):\n        self.messages.append(deepcopy(messages))\n        return Reply(next(self.replies), None)\n\n\ndef reply(sql, clarification=False):\n    return json.dumps(dict(sql=sql, reasoning=\"private_reason\", needs_clarification=clarification,\n                           clarifying_question=\"private_question\" if clarification else None))\n\n\ndef test_fixed_feedback_preserves_context(db):\n    provider = RecordingProvider([reply(INVENTED), reply(BAD_AGGREGATE), reply(GOOD)])\n    result = run(db, QUESTION, provider)\n    data = [json.loads(messages[-1][\"content\"]) for messages in provider.messages]\n    assert result[\"status\"] == \"ok\" and len(data) == 3\n    assert [entry.get(\"repair\", {}).get(\"code\") for entry in data] == [None, \"COLUMN\", \"DATABASE\"]\n    assert all({k: v for k, v in entry.items() if k != \"repair\"} == data[0] for entry in data)\n    combined = json.dumps([provider.messages, result])\n    for forbidden in (\"InventedColumn\", \"private_alias\", \"private_reason\", \"misuse of aggregate\"):\n        assert forbidden not in combined\n    assert all(event[\"attempts\"] <= 3 for event in result[\"trace\"])\n\n\ndef test_malformed_and_mutation_repair(db):\n    provider = RecordingProvider([\"not json\", reply(\"DELETE FROM Customer\"), reply(GOOD)])\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"ok\" and result[\"attempts\"] == 3\n    assert [t[\"outcome\"] for t in result[\"trace\"] if t[\"node\"] == \"generate\"] == [\"DRAFT_INVALID\", \"DRAFT_INVALID\", \"draft\"]\n    assert len([t for t in result[\"trace\"] if t[\"node\"] == \"execute\"]) == 1\n\n\ndef test_model_clarification_during_retry(db):\n    provider = RecordingProvider([reply(INVENTED), reply(None, True)])\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"clarification\" and result[\"attempts\"] == 2\n    assert result[\"reason\"] == \"model_clarification\" and result[\"result\"] is None\n    assert not any(t[\"node\"] == \"execute\" for t in result[\"trace\"])\n    assert \"private_question\" not in json.dumps(result)\n\n\ndef test_lower_limits(db):\n    provider = ScriptedProvider(\"exhaust\")\n    result = run(db, QUESTION, provider, attempt_limit=2)\n    assert result[\"reason\"] == \"attempts_exhausted\" and provider.calls == result[\"attempts\"] == 2\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, QUESTION, provider, recursion_limit=1)\n    assert result[\"reason\"] == \"recursion_limit\" and result[\"result\"] is None\n    assert result[\"attempts\"] == provider.calls == 0 and result[\"trace\"][-1][\"node\"] == \"guard\"\n\n\n@pytest.mark.parametrize(\"options\", [{\"attempt_limit\": 4}, {\"attempt_limit\": 0}, {\"attempt_limit\": True},\n    {\"recursion_limit\": 17}, {\"recursion_limit\": 0}, {\"recursion_limit\": True},\n    {\"timeout\": 0}, {\"timeout\": 5.1}, {\"timeout\": float(\"nan\")}, {\"timeout\": True}])\ndef test_invalid_bounds(db, options):\n    provider = ScriptedProvider(\"clean\")\n    with pytest.raises(ValueError):\n        run(db, QUESTION, provider, **options)\n    assert provider.calls == 0\n\n\ndef test_independent_dispatch_limit():\n    provider = RecordingProvider([reply(GOOD)] * 4)\n    budget = Budget(provider, 3)\n    for _ in range(3):\n        budget.complete([])\n    with pytest.raises(RuntimeError):\n        budget.complete([])\n    assert len(provider.messages) == budget.calls == 3\n\n\ndef test_last_safe_preview(db):\n    provider = ScriptedProvider(\"database_exhaust\")\n    result = run(db, QUESTION, provider)\n    assert result[\"last_safe_attempt\"] == 3 and result[\"last_feedback\"] == \"DATABASE\"\n    assert \"SUM(SUM\" in result[\"last_safe_sql\"] and \"private_alias\" not in result[\"last_safe_sql\"]\n    approved = validate_sql(\"SELECT Customer.Country AS private_marker FROM Customer WHERE Customer.Country = 'private_value'\", (\"Customer\",))\n    assert approved.allowed\n    assert \"private_marker\" not in safe_preview(approved) and \"private_value\" not in safe_preview(approved)\n\n\ndef test_runtime_denial_is_terminal(db, monkeypatch):\n    monkeypatch.setattr(nodes, \"execute_validated\", lambda *a, **k: Execution(\"denied\", \"ACCESS\", \"private_db_error\", 0))\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"failed\" and result[\"reason\"] == \"ACCESS\"\n    assert provider.calls == 1 and result[\"result\"] is None\n    assert \"private_db_error\" not in json.dumps(result)\n\n\ndef test_compiled_graph(db):\n    graph = build_graph(nodes.Nodes(db, Budget(ScriptedProvider(\"clean\"), 3), None, 5.0))\n    assert [node for node, targets in EDGES.items() if \"execute\" in targets] == [\"validate\"]\n    assert {\"clarify\", \"select\", \"generate\", \"validate\", \"execute\", \"finish\"} <= set(graph.get_graph().nodes)\n\n\ndef test_provider_failure(db):\n    class Broken:\n        def complete(self, messages):\n            raise RuntimeError(\"private_provider_error\")\n    result = run(db, QUESTION, Broken())\n    assert (result[\"status\"], result[\"reason\"], result[\"attempts\"]) == (\"failed\", \"provider_error\", 1)\n    assert \"private_provider_error\" not in json.dumps(result) and result[\"result\"] is None\n\n\ndef test_actual_timeout_repair(db):\n    heavy = \"SELECT COUNT(a.TrackId) FROM Track a JOIN Track b ON a.TrackId >= b.TrackId JOIN Track c ON c.TrackId >= b.TrackId\"\n    provider = RecordingProvider([reply(heavy), reply(CASES[\"Q02\"][1])])\n    result = run(db, CASES[\"Q02\"][0], provider, timeout=0.2)\n    assert result[\"status\"] == \"ok\" and result[\"result\"][\"rows\"] == ((3503,),)\n    assert [t[\"outcome\"] for t in result[\"trace\"] if t[\"node\"] == \"execute\"] == [\"TIMEOUT\", \"OK\"]\n    assert json.loads(provider.messages[1][-1][\"content\"])[\"repair\"][\"code\"] == \"TIMEOUT\"\n\n\ndef test_last_safe_retained_across_denials(db):\n    provider = RecordingProvider([reply(BAD_AGGREGATE), reply(INVENTED), reply(INVENTED)])\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"failed\" and result[\"last_safe_attempt\"] == 1\n    assert result[\"last_feedback\"] == \"COLUMN\" and \"SUM(SUM\" in result[\"last_safe_sql\"]\n    assert result[\"result\"] is None and \"InventedColumn\" not in json.dumps(result)\n\n\n@pytest.mark.parametrize(\"key\", sorted(CASES))\ndef test_previous_generator(db, key):\n    question = CASES[key][0]\n    result = run(db, question, FixtureClient())\n    assert result[\"status\"] == \"ok\" and result[\"attempts\"] == 1\n    assert 0 < result[\"result\"][\"row_count\"] <= 200\n\n\n@pytest.mark.parametrize(\"rule,option\", [(r, o) for r in RULES for o in r.options])\ndef test_previous_clarification(db, rule, option):\n    result = run(db, rule.examples[0], ResolvedFixture(), choice=option.id)\n    assert result[\"status\"] == \"ok\" and result[\"attempts\"] == 1\n    assert result[\"trace\"][0][\"outcome\"] == \"resolved\"\n    assert 0 < result[\"result\"][\"row_count\"] <= 200\n",
      "highlight": [
        [
          218,
          223
        ]
      ],
      "goal": "Run each offered clarification option through the guarded graph",
      "mentor": [
        "Parameterize every known ambiguity and its actual offered choice. Use the earlier resolved provider so all ten completed choice paths link schema, validate and run real SQL."
      ],
      "check": "How many explicit earlier clarification choices are exercised?",
      "links": [
        43
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:104"
    },
    {
      "id": 105,
      "title": "Inspect the completed project directory",
      "phase": "Verify real graph paths",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the completed project directory",
      "mentor": [
        "Inspect the authored graph package and regression tests before installing. The separate feedback and budget modules make the workflow boundaries independently readable and reusable."
      ],
      "check": "Where are the transition functions kept?",
      "links": [],
      "command": "ls",
      "output": "Expected: pyproject.toml  src  tests  uv.lock (after locking).",
      "focus": null,
      "eventId": "step:105"
    },
    {
      "id": 106,
      "title": "Inspect the pinned project configuration",
      "phase": "Verify real graph paths",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the pinned project configuration",
      "mentor": [
        "Review the actual dependency declarations and source paths before installation. LangGraph compiles the workflow while the earlier local packages retain their original safety responsibilities."
      ],
      "check": "What version of LangGraph is pinned?",
      "links": [],
      "command": "cat pyproject.toml",
      "output": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"sql-correction\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"langgraph==0.6.11\", \"sql-executor==0.1.0\", \"sql-validator==0.1.0\",\n    \"chinook-gold==0.1.0\", \"sql-clarify==0.1.0\", \"sql-draft==0.1.0\", \"schema-link==0.1.0\",\n]\n\n[tool.uv.sources]\nsql-executor = { path = \"../../ai-d04-m08-read-only-sql-executor-with-timeout/project\" }\nsql-validator = { path = \"../../ai-d04-m07-sql-ast-and-data-access-validator/project\" }\nsql-clarify = { path = \"../../ai-d04-m06-ambiguous-question-clarification/project\" }\nsql-draft = { path = \"../../ai-d04-m05-text-to-sql-generator/project\" }\nschema-link = { path = \"../../ai-d04-m04-schema-linking/project\" }\nbusiness-glossary = { path = \"../../ai-d04-m03-business-glossary/project\" }\nchinook-gold = { path = \"../../ai-d04-m02-chinook-gold-dataset/project\" }\nstore-sql = { path = \"../../ai-d04-m01-sql-query-fundamentals/project\" }\nstructured-output-generator = { path = \"../../ai-d01-m02-structured-output-generator/project\" }\nprompt-controls = { path = \"../../ai-d01-m26-model-messages-and-prompts/project\" }\n\n[project.scripts]\nsql-correction = \"sql_correction.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]",
      "focus": null,
      "eventId": "step:106"
    },
    {
      "id": 107,
      "title": "Find actual source and test files",
      "phase": "Verify real graph paths",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Find actual source and test files",
      "mentor": [
        "Review the source tree before installing. The graph runner and CLI are separate from scenario providers, controlled feedback, state and the executable regression suite."
      ],
      "check": "Where is the independent attempt counter defined?",
      "links": [],
      "command": "find src tests -type f -name '*.py' | sort",
      "output": "Expected:\nsrc/sql_correction/__init__.py\nsrc/sql_correction/budget.py\nsrc/sql_correction/cli.py\nsrc/sql_correction/feedback.py\nsrc/sql_correction/fixture.py\nsrc/sql_correction/graph.py\nsrc/sql_correction/nodes.py\nsrc/sql_correction/state.py\ntests/test_graph.py",
      "focus": null,
      "eventId": "step:107"
    },
    {
      "id": 108,
      "title": "Generate a reproducible dependency lockfile",
      "phase": "Verify real graph paths",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Generate a reproducible dependency lockfile",
      "mentor": [
        "Resolve the graph framework and local package dependency metadata into a generated lockfile. The exact lock is committed separately rather than typed during source lessons."
      ],
      "check": "Why do we commit uv.lock separately?",
      "links": [],
      "command": "uv lock --python 3.12",
      "output": "Verified: uv.lock generated for LangGraph 0.6.11 and actual prior packages.",
      "focus": null,
      "eventId": "step:108"
    },
    {
      "id": 109,
      "title": "Install the real locked implementation",
      "phase": "Verify real graph paths",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Install the real locked implementation",
      "mentor": [
        "Install the exact graph runtime and previous SQL packages into the local environment. The CLI examples then invoke this installed entry point outside the source tree."
      ],
      "check": "Do the examples run through an installed Python console script?",
      "links": [],
      "command": "uv sync --locked --python 3.12",
      "output": "Verified: LangGraph 0.6.11, sql-correction and actual upstream local packages installed.",
      "focus": null,
      "eventId": "step:109"
    },
    {
      "id": 110,
      "title": "Initialize the actual Chinook database",
      "phase": "Verify real graph paths",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Initialize the actual Chinook database",
      "mentor": [
        "Initialize the pinned local database using the earlier real fixture command. The graph will read this database through the approved schema and read only executor."
      ],
      "check": "Which operation creates the fixture database?",
      "links": [],
      "command": "uv run --locked chinook-gold init chinook.db",
      "output": "Verified stdout:\n{\"created\": true, \"tables\": 11}\nExit 0.",
      "focus": null,
      "eventId": "step:110"
    },
    {
      "id": 111,
      "title": "Execute a correct first draft",
      "phase": "Verify real graph paths",
      "path": "src/sql_correction/cli.py",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\nfrom sql_draft.provider import OllamaClient\nfrom .fixture import SCRIPTS, ScriptedProvider\nfrom .graph import run\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Run bounded guarded SQL self-correction.\")\n    parser.add_argument(\"database\", type=Path)\n    parser.add_argument(\"question\")\n    parser.add_argument(\"--choice\")\n    mode = parser.add_mutually_exclusive_group()\n    mode.add_argument(\"--case\", choices=[*SCRIPTS, \"resolved\"], default=\"clean\")\n    mode.add_argument(\"--live\", action=\"store_true\")\n    parser.add_argument(\"--attempt-limit\", type=int, default=3)\n    parser.add_argument(\"--recursion-limit\", type=int, default=16)\n    parser.add_argument(\"--timeout\", type=float, default=5.0)\n    args = parser.parse_args()\n    provider = OllamaClient() if args.live else ScriptedProvider(args.case)\n    try:\n        report = run(args.database, args.question, provider, choice=args.choice,\n                     attempt_limit=args.attempt_limit, recursion_limit=args.recursion_limit, timeout=args.timeout)\n    except ValueError as exc:\n        parser.error(str(exc))\n    print(json.dumps({\"mode\": provider.mode, **report}, indent=2, allow_nan=False))\n    return {\"ok\": 0, \"clarification\": 2, \"failed\": 1}[report[\"status\"]]\n",
      "highlight": [],
      "goal": "Execute a correct first draft",
      "mentor": [
        "Start with a correctly grounded customer count draft. The actual graph links schema, validates the query and produces a real Chinook result on the first generation."
      ],
      "check": "How many customers does this fixture contain?",
      "links": [],
      "command": "uv run --locked sql-correction chinook.db 'How many registered customers?' --case clean",
      "output": "Verified stdout (timing varies):\n{\n  \"mode\": \"SCRIPTED_FIXTURE\",\n  \"status\": \"ok\",\n  \"reason\": \"executed\",\n  \"attempts\": 1,\n  \"selected_tables\": [\n    \"Customer\"\n  ],\n  \"clarification\": null,\n  \"last_feedback\": null,\n  \"last_safe_sql\": \"SELECT COUNT(DISTINCT \\\"customer\\\".\\\"customerid\\\") AS \\\"alias_1\\\" FROM \\\"customer\\\" LIMIT ?\",\n  \"last_safe_attempt\": 1,\n  \"result\": {\n    \"status\": \"ok\",\n    \"code\": \"OK\",\n    \"message\": \"Query completed.\",\n    \"elapsed_ms\": 2.31,\n    \"columns\": [\n      \"customer_count\"\n    ],\n    \"rows\": [\n      [\n        59\n      ]\n    ],\n    \"row_count\": 1\n  },\n  \"trace\": [\n    {\n      \"node\": \"clarify\",\n      \"outcome\": \"clear\",\n      \"attempts\": 0\n    },\n    {\n      \"node\": \"select\",\n      \"outcome\": \"linked\",\n      \"attempts\": 0\n    },\n    {\n      \"node\": \"generate\",\n      \"outcome\": \"draft\",\n      \"attempts\": 1\n    },\n    {\n      \"node\": \"validate\",\n      \"outcome\": \"OK\",\n      \"attempts\": 1\n    },\n    {\n      \"node\": \"execute\",\n      \"outcome\": \"OK\",\n      \"attempts\": 1\n    },\n    {\n      \"node\": \"finish\",\n      \"outcome\": \"ok\",\n      \"attempts\": 1\n    }\n  ]\n}\nExit 0.",
      "focus": null,
      "eventId": "step:111"
    },
    {
      "id": 112,
      "title": "Repair an invented column through validation",
      "phase": "Verify real graph paths",
      "path": "src/sql_correction/cli.py",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\nfrom sql_draft.provider import OllamaClient\nfrom .fixture import SCRIPTS, ScriptedProvider\nfrom .graph import run\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Run bounded guarded SQL self-correction.\")\n    parser.add_argument(\"database\", type=Path)\n    parser.add_argument(\"question\")\n    parser.add_argument(\"--choice\")\n    mode = parser.add_mutually_exclusive_group()\n    mode.add_argument(\"--case\", choices=[*SCRIPTS, \"resolved\"], default=\"clean\")\n    mode.add_argument(\"--live\", action=\"store_true\")\n    parser.add_argument(\"--attempt-limit\", type=int, default=3)\n    parser.add_argument(\"--recursion-limit\", type=int, default=16)\n    parser.add_argument(\"--timeout\", type=float, default=5.0)\n    args = parser.parse_args()\n    provider = OllamaClient() if args.live else ScriptedProvider(args.case)\n    try:\n        report = run(args.database, args.question, provider, choice=args.choice,\n                     attempt_limit=args.attempt_limit, recursion_limit=args.recursion_limit, timeout=args.timeout)\n    except ValueError as exc:\n        parser.error(str(exc))\n    print(json.dumps({\"mode\": provider.mode, **report}, indent=2, allow_nan=False))\n    return {\"ok\": 0, \"clarification\": 2, \"failed\": 1}[report[\"status\"]]\n",
      "highlight": [],
      "goal": "Repair an invented column through validation",
      "mentor": [
        "Start with a scripted draft containing an invented column. The validator refuses it, generation receives the fixed column hint, and a separately validated repair returns real rows."
      ],
      "check": "Was the first rejected column query executed?",
      "links": [],
      "command": "uv run --locked sql-correction chinook.db 'How many registered customers?' --case column_repair",
      "output": "Verified stdout (timing varies):\n{\n  \"mode\": \"SCRIPTED_FIXTURE\",\n  \"status\": \"ok\",\n  \"reason\": \"executed\",\n  \"attempts\": 2,\n  \"selected_tables\": [\n    \"Customer\"\n  ],\n  \"clarification\": null,\n  \"last_feedback\": null,\n  \"last_safe_sql\": \"SELECT COUNT(DISTINCT \\\"customer\\\".\\\"customerid\\\") AS \\\"alias_1\\\" FROM \\\"customer\\\" LIMIT ?\",\n  \"last_safe_attempt\": 2,\n  \"result\": {\n    \"status\": \"ok\",\n    \"code\": \"OK\",\n    \"message\": \"Query completed.\",\n    \"elapsed_ms\": 2.866,\n    \"columns\": [\n      \"customer_count\"\n    ],\n    \"rows\": [\n      [\n        59\n      ]\n    ],\n    \"row_count\": 1\n  },\n  \"trace\": [\n    {\n      \"node\": \"clarify\",\n      \"outcome\": \"clear\",\n      \"attempts\": 0\n    },\n    {\n      \"node\": \"select\",\n      \"outcome\": \"linked\",\n      \"attempts\": 0\n    },\n    {\n      \"node\": \"generate\",\n      \"outcome\": \"draft\",\n      \"attempts\": 1\n    },\n    {\n      \"node\": \"validate\",\n      \"outcome\": \"COLUMN\",\n      \"attempts\": 1\n    },\n    {\n      \"node\": \"generate\",\n      \"outcome\": \"draft\",\n      \"attempts\": 2\n    },\n    {\n      \"node\": \"validate\",\n      \"outcome\": \"OK\",\n      \"attempts\": 2\n    },\n    {\n      \"node\": \"execute\",\n      \"outcome\": \"OK\",\n      \"attempts\": 2\n    },\n    {\n      \"node\": \"finish\",\n      \"outcome\": \"ok\",\n      \"attempts\": 2\n    }\n  ]\n}\nExit 0.",
      "focus": null,
      "eventId": "step:112"
    },
    {
      "id": 113,
      "title": "Repair a real SQLite execution error",
      "phase": "Verify real graph paths",
      "path": "src/sql_correction/cli.py",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\nfrom sql_draft.provider import OllamaClient\nfrom .fixture import SCRIPTS, ScriptedProvider\nfrom .graph import run\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Run bounded guarded SQL self-correction.\")\n    parser.add_argument(\"database\", type=Path)\n    parser.add_argument(\"question\")\n    parser.add_argument(\"--choice\")\n    mode = parser.add_mutually_exclusive_group()\n    mode.add_argument(\"--case\", choices=[*SCRIPTS, \"resolved\"], default=\"clean\")\n    mode.add_argument(\"--live\", action=\"store_true\")\n    parser.add_argument(\"--attempt-limit\", type=int, default=3)\n    parser.add_argument(\"--recursion-limit\", type=int, default=16)\n    parser.add_argument(\"--timeout\", type=float, default=5.0)\n    args = parser.parse_args()\n    provider = OllamaClient() if args.live else ScriptedProvider(args.case)\n    try:\n        report = run(args.database, args.question, provider, choice=args.choice,\n                     attempt_limit=args.attempt_limit, recursion_limit=args.recursion_limit, timeout=args.timeout)\n    except ValueError as exc:\n        parser.error(str(exc))\n    print(json.dumps({\"mode\": provider.mode, **report}, indent=2, allow_nan=False))\n    return {\"ok\": 0, \"clarification\": 2, \"failed\": 1}[report[\"status\"]]\n",
      "highlight": [],
      "goal": "Repair a real SQLite execution error",
      "mentor": [
        "Start with an AST approved nested aggregate that SQLite rejects at runtime. Feed back the fixed database error category and obtain a fresh validated successful draft."
      ],
      "check": "Why was the first approved nested aggregate unsuccessful?",
      "links": [],
      "command": "uv run --locked sql-correction chinook.db 'How many registered customers?' --case database_repair",
      "output": "Verified stdout (timing varies):\n{\n  \"mode\": \"SCRIPTED_FIXTURE\",\n  \"status\": \"ok\",\n  \"reason\": \"executed\",\n  \"attempts\": 2,\n  \"selected_tables\": [\n    \"Customer\"\n  ],\n  \"clarification\": null,\n  \"last_feedback\": null,\n  \"last_safe_sql\": \"SELECT COUNT(DISTINCT \\\"customer\\\".\\\"customerid\\\") AS \\\"alias_1\\\" FROM \\\"customer\\\" LIMIT ?\",\n  \"last_safe_attempt\": 2,\n  \"result\": {\n    \"status\": \"ok\",\n    \"code\": \"OK\",\n    \"message\": \"Query completed.\",\n    \"elapsed_ms\": 2.005,\n    \"columns\": [\n      \"customer_count\"\n    ],\n    \"rows\": [\n      [\n        59\n      ]\n    ],\n    \"row_count\": 1\n  },\n  \"trace\": [\n    {\n      \"node\": \"clarify\",\n      \"outcome\": \"clear\",\n      \"attempts\": 0\n    },\n    {\n      \"node\": \"select\",\n      \"outcome\": \"linked\",\n      \"attempts\": 0\n    },\n    {\n      \"node\": \"generate\",\n      \"outcome\": \"draft\",\n      \"attempts\": 1\n    },\n    {\n      \"node\": \"validate\",\n      \"outcome\": \"OK\",\n      \"attempts\": 1\n    },\n    {\n      \"node\": \"execute\",\n      \"outcome\": \"DATABASE\",\n      \"attempts\": 1\n    },\n    {\n      \"node\": \"generate\",\n      \"outcome\": \"draft\",\n      \"attempts\": 2\n    },\n    {\n      \"node\": \"validate\",\n      \"outcome\": \"OK\",\n      \"attempts\": 2\n    },\n    {\n      \"node\": \"execute\",\n      \"outcome\": \"OK\",\n      \"attempts\": 2\n    },\n    {\n      \"node\": \"finish\",\n      \"outcome\": \"ok\",\n      \"attempts\": 2\n    }\n  ]\n}\nExit 0.",
      "focus": null,
      "eventId": "step:113"
    },
    {
      "id": 114,
      "title": "Succeed on the final allowed attempt",
      "phase": "Verify real graph paths",
      "path": "src/sql_correction/cli.py",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\nfrom sql_draft.provider import OllamaClient\nfrom .fixture import SCRIPTS, ScriptedProvider\nfrom .graph import run\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Run bounded guarded SQL self-correction.\")\n    parser.add_argument(\"database\", type=Path)\n    parser.add_argument(\"question\")\n    parser.add_argument(\"--choice\")\n    mode = parser.add_mutually_exclusive_group()\n    mode.add_argument(\"--case\", choices=[*SCRIPTS, \"resolved\"], default=\"clean\")\n    mode.add_argument(\"--live\", action=\"store_true\")\n    parser.add_argument(\"--attempt-limit\", type=int, default=3)\n    parser.add_argument(\"--recursion-limit\", type=int, default=16)\n    parser.add_argument(\"--timeout\", type=float, default=5.0)\n    args = parser.parse_args()\n    provider = OllamaClient() if args.live else ScriptedProvider(args.case)\n    try:\n        report = run(args.database, args.question, provider, choice=args.choice,\n                     attempt_limit=args.attempt_limit, recursion_limit=args.recursion_limit, timeout=args.timeout)\n    except ValueError as exc:\n        parser.error(str(exc))\n    print(json.dumps({\"mode\": provider.mode, **report}, indent=2, allow_nan=False))\n    return {\"ok\": 0, \"clarification\": 2, \"failed\": 1}[report[\"status\"]]\n",
      "highlight": [],
      "goal": "Succeed on the final allowed attempt",
      "mentor": [
        "Exercise both a validation denial and a real database error before succeeding on the third generation. The trace records each completed transition and actual dispatch count."
      ],
      "check": "How many model dispatches remain after the third attempt?",
      "links": [],
      "command": "uv run --locked sql-correction chinook.db 'How many registered customers?' --case last_allowed",
      "output": "Verified stdout (timing varies):\n{\n  \"mode\": \"SCRIPTED_FIXTURE\",\n  \"status\": \"ok\",\n  \"reason\": \"executed\",\n  \"attempts\": 3,\n  \"selected_tables\": [\n    \"Customer\"\n  ],\n  \"clarification\": null,\n  \"last_feedback\": null,\n  \"last_safe_sql\": \"SELECT COUNT(DISTINCT \\\"customer\\\".\\\"customerid\\\") AS \\\"alias_1\\\" FROM \\\"customer\\\" LIMIT ?\",\n  \"last_safe_attempt\": 3,\n  \"result\": {\n    \"status\": \"ok\",\n    \"code\": \"OK\",\n    \"message\": \"Query completed.\",\n    \"elapsed_ms\": 1.882,\n    \"columns\": [\n      \"customer_count\"\n    ],\n    \"rows\": [\n      [\n        59\n      ]\n    ],\n    \"row_count\": 1\n  },\n  \"trace\": [\n    {\n      \"node\": \"clarify\",\n      \"outcome\": \"clear\",\n      \"attempts\": 0\n    },\n    {\n      \"node\": \"select\",\n      \"outcome\": \"linked\",\n      \"attempts\": 0\n    },\n    {\n      \"node\": \"generate\",\n      \"outcome\": \"draft\",\n      \"attempts\": 1\n    },\n    {\n      \"node\": \"validate\",\n      \"outcome\": \"COLUMN\",\n      \"attempts\": 1\n    },\n    {\n      \"node\": \"generate\",\n      \"outcome\": \"draft\",\n      \"attempts\": 2\n    },\n    {\n      \"node\": \"validate\",\n      \"outcome\": \"OK\",\n      \"attempts\": 2\n    },\n    {\n      \"node\": \"execute\",\n      \"outcome\": \"DATABASE\",\n      \"attempts\": 2\n    },\n    {\n      \"node\": \"generate\",\n      \"outcome\": \"draft\",\n      \"attempts\": 3\n    },\n    {\n      \"node\": \"validate\",\n      \"outcome\": \"OK\",\n      \"attempts\": 3\n    },\n    {\n      \"node\": \"execute\",\n      \"outcome\": \"OK\",\n      \"attempts\": 3\n    },\n    {\n      \"node\": \"finish\",\n      \"outcome\": \"ok\",\n      \"attempts\": 3\n    }\n  ]\n}\nExit 0.",
      "focus": null,
      "eventId": "step:114"
    },
    {
      "id": 115,
      "title": "Terminate three permanently invalid drafts",
      "phase": "Verify real graph paths",
      "path": "src/sql_correction/cli.py",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\nfrom sql_draft.provider import OllamaClient\nfrom .fixture import SCRIPTS, ScriptedProvider\nfrom .graph import run\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Run bounded guarded SQL self-correction.\")\n    parser.add_argument(\"database\", type=Path)\n    parser.add_argument(\"question\")\n    parser.add_argument(\"--choice\")\n    mode = parser.add_mutually_exclusive_group()\n    mode.add_argument(\"--case\", choices=[*SCRIPTS, \"resolved\"], default=\"clean\")\n    mode.add_argument(\"--live\", action=\"store_true\")\n    parser.add_argument(\"--attempt-limit\", type=int, default=3)\n    parser.add_argument(\"--recursion-limit\", type=int, default=16)\n    parser.add_argument(\"--timeout\", type=float, default=5.0)\n    args = parser.parse_args()\n    provider = OllamaClient() if args.live else ScriptedProvider(args.case)\n    try:\n        report = run(args.database, args.question, provider, choice=args.choice,\n                     attempt_limit=args.attempt_limit, recursion_limit=args.recursion_limit, timeout=args.timeout)\n    except ValueError as exc:\n        parser.error(str(exc))\n    print(json.dumps({\"mode\": provider.mode, **report}, indent=2, allow_nan=False))\n    return {\"ok\": 0, \"clarification\": 2, \"failed\": 1}[report[\"status\"]]\n",
      "highlight": [],
      "goal": "Terminate three permanently invalid drafts",
      "mentor": [
        "Provide three candidates containing an invented column. Each draft is denied by the actual validator; the run terminates without database execution or a displayable rejected query."
      ],
      "check": "What safe SQL preview exists when every draft was denied?",
      "links": [],
      "command": "uv run --locked sql-correction chinook.db 'How many registered customers?' --case exhaust",
      "output": "Verified stdout (timing varies):\n{\n  \"mode\": \"SCRIPTED_FIXTURE\",\n  \"status\": \"failed\",\n  \"reason\": \"attempts_exhausted\",\n  \"attempts\": 3,\n  \"selected_tables\": [\n    \"Customer\"\n  ],\n  \"clarification\": null,\n  \"last_feedback\": \"COLUMN\",\n  \"last_safe_sql\": null,\n  \"last_safe_attempt\": null,\n  \"result\": null,\n  \"trace\": [\n    {\n      \"node\": \"clarify\",\n      \"outcome\": \"clear\",\n      \"attempts\": 0\n    },\n    {\n      \"node\": \"select\",\n      \"outcome\": \"linked\",\n      \"attempts\": 0\n    },\n    {\n      \"node\": \"generate\",\n      \"outcome\": \"draft\",\n      \"attempts\": 1\n    },\n    {\n      \"node\": \"validate\",\n      \"outcome\": \"COLUMN\",\n      \"attempts\": 1\n    },\n    {\n      \"node\": \"generate\",\n      \"outcome\": \"draft\",\n      \"attempts\": 2\n    },\n    {\n      \"node\": \"validate\",\n      \"outcome\": \"COLUMN\",\n      \"attempts\": 2\n    },\n    {\n      \"node\": \"generate\",\n      \"outcome\": \"draft\",\n      \"attempts\": 3\n    },\n    {\n      \"node\": \"validate\",\n      \"outcome\": \"COLUMN\",\n      \"attempts\": 3\n    },\n    {\n      \"node\": \"finish\",\n      \"outcome\": \"failed\",\n      \"attempts\": 3\n    }\n  ]\n}\nExit 1.",
      "focus": null,
      "eventId": "step:115"
    },
    {
      "id": 116,
      "title": "Retain redacted last approved SQL after exhaustion",
      "phase": "Verify real graph paths",
      "path": "src/sql_correction/cli.py",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\nfrom sql_draft.provider import OllamaClient\nfrom .fixture import SCRIPTS, ScriptedProvider\nfrom .graph import run\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Run bounded guarded SQL self-correction.\")\n    parser.add_argument(\"database\", type=Path)\n    parser.add_argument(\"question\")\n    parser.add_argument(\"--choice\")\n    mode = parser.add_mutually_exclusive_group()\n    mode.add_argument(\"--case\", choices=[*SCRIPTS, \"resolved\"], default=\"clean\")\n    mode.add_argument(\"--live\", action=\"store_true\")\n    parser.add_argument(\"--attempt-limit\", type=int, default=3)\n    parser.add_argument(\"--recursion-limit\", type=int, default=16)\n    parser.add_argument(\"--timeout\", type=float, default=5.0)\n    args = parser.parse_args()\n    provider = OllamaClient() if args.live else ScriptedProvider(args.case)\n    try:\n        report = run(args.database, args.question, provider, choice=args.choice,\n                     attempt_limit=args.attempt_limit, recursion_limit=args.recursion_limit, timeout=args.timeout)\n    except ValueError as exc:\n        parser.error(str(exc))\n    print(json.dumps({\"mode\": provider.mode, **report}, indent=2, allow_nan=False))\n    return {\"ok\": 0, \"clarification\": 2, \"failed\": 1}[report[\"status\"]]\n",
      "highlight": [],
      "goal": "Retain redacted last approved SQL after exhaustion",
      "mentor": [
        "Provide three AST approved but invalid nested aggregates and let SQLite reject each. Inspect the final controlled failure and the redacted preview from the last attempted approval."
      ],
      "check": "Why is the final last_safe_sql not the exact executable SQL?",
      "links": [],
      "command": "uv run --locked sql-correction chinook.db 'How many registered customers?' --case database_exhaust",
      "output": "Verified stdout (timing varies):\n{\n  \"mode\": \"SCRIPTED_FIXTURE\",\n  \"status\": \"failed\",\n  \"reason\": \"attempts_exhausted\",\n  \"attempts\": 3,\n  \"selected_tables\": [\n    \"Customer\"\n  ],\n  \"clarification\": null,\n  \"last_feedback\": \"DATABASE\",\n  \"last_safe_sql\": \"SELECT SUM(SUM(\\\"customer\\\".\\\"customerid\\\")) AS \\\"alias_1\\\" FROM \\\"customer\\\" LIMIT ?\",\n  \"last_safe_attempt\": 3,\n  \"result\": null,\n  \"trace\": [\n    {\n      \"node\": \"clarify\",\n      \"outcome\": \"clear\",\n      \"attempts\": 0\n    },\n    {\n      \"node\": \"select\",\n      \"outcome\": \"linked\",\n      \"attempts\": 0\n    },\n    {\n      \"node\": \"generate\",\n      \"outcome\": \"draft\",\n      \"attempts\": 1\n    },\n    {\n      \"node\": \"validate\",\n      \"outcome\": \"OK\",\n      \"attempts\": 1\n    },\n    {\n      \"node\": \"execute\",\n      \"outcome\": \"DATABASE\",\n      \"attempts\": 1\n    },\n    {\n      \"node\": \"generate\",\n      \"outcome\": \"draft\",\n      \"attempts\": 2\n    },\n    {\n      \"node\": \"validate\",\n      \"outcome\": \"OK\",\n      \"attempts\": 2\n    },\n    {\n      \"node\": \"execute\",\n      \"outcome\": \"DATABASE\",\n      \"attempts\": 2\n    },\n    {\n      \"node\": \"generate\",\n      \"outcome\": \"draft\",\n      \"attempts\": 3\n    },\n    {\n      \"node\": \"validate\",\n      \"outcome\": \"OK\",\n      \"attempts\": 3\n    },\n    {\n      \"node\": \"execute\",\n      \"outcome\": \"DATABASE\",\n      \"attempts\": 3\n    },\n    {\n      \"node\": \"finish\",\n      \"outcome\": \"failed\",\n      \"attempts\": 3\n    }\n  ]\n}\nExit 1.",
      "focus": null,
      "eventId": "step:116"
    },
    {
      "id": 117,
      "title": "Stop a known ambiguous question before generation",
      "phase": "Verify real graph paths",
      "path": "src/sql_correction/cli.py",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\nfrom sql_draft.provider import OllamaClient\nfrom .fixture import SCRIPTS, ScriptedProvider\nfrom .graph import run\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Run bounded guarded SQL self-correction.\")\n    parser.add_argument(\"database\", type=Path)\n    parser.add_argument(\"question\")\n    parser.add_argument(\"--choice\")\n    mode = parser.add_mutually_exclusive_group()\n    mode.add_argument(\"--case\", choices=[*SCRIPTS, \"resolved\"], default=\"clean\")\n    mode.add_argument(\"--live\", action=\"store_true\")\n    parser.add_argument(\"--attempt-limit\", type=int, default=3)\n    parser.add_argument(\"--recursion-limit\", type=int, default=16)\n    parser.add_argument(\"--timeout\", type=float, default=5.0)\n    args = parser.parse_args()\n    provider = OllamaClient() if args.live else ScriptedProvider(args.case)\n    try:\n        report = run(args.database, args.question, provider, choice=args.choice,\n                     attempt_limit=args.attempt_limit, recursion_limit=args.recursion_limit, timeout=args.timeout)\n    except ValueError as exc:\n        parser.error(str(exc))\n    print(json.dumps({\"mode\": provider.mode, **report}, indent=2, allow_nan=False))\n    return {\"ok\": 0, \"clarification\": 2, \"failed\": 1}[report[\"status\"]]\n",
      "highlight": [],
      "goal": "Stop a known ambiguous question before generation",
      "mentor": [
        "Ask the known ambiguous best customer question without selecting a metric. The existing clarification rule returns real offered choices; no model call or SQL execution occurs."
      ],
      "check": "What must the caller supply before this question can progress?",
      "links": [],
      "command": "uv run --locked sql-correction chinook.db 'Who are our best customers?' --case resolved",
      "output": "Verified stdout (timing varies):\n{\n  \"mode\": \"SCRIPTED_FIXTURE\",\n  \"status\": \"clarification\",\n  \"reason\": \"choice_required\",\n  \"attempts\": 0,\n  \"selected_tables\": [],\n  \"clarification\": {\n    \"kind\": \"choice\",\n    \"rule_id\": \"best_customers\",\n    \"question\": \"Do you mean highest total line revenue or most invoices?\",\n    \"options\": [\n      {\n        \"id\": \"top_revenue\",\n        \"label\": \"Top five by line revenue (cents); ties by ID\"\n      },\n      {\n        \"id\": \"top_invoices\",\n        \"label\": \"Top five by invoice count; ties by ID\"\n      }\n    ]\n  },\n  \"last_feedback\": null,\n  \"last_safe_sql\": null,\n  \"last_safe_attempt\": null,\n  \"result\": null,\n  \"trace\": [\n    {\n      \"node\": \"clarify\",\n      \"outcome\": \"choice_required\",\n      \"attempts\": 0\n    },\n    {\n      \"node\": \"finish\",\n      \"outcome\": \"clarification\",\n      \"attempts\": 0\n    }\n  ]\n}\nExit 2.",
      "focus": null,
      "eventId": "step:117"
    },
    {
      "id": 118,
      "title": "Execute an explicitly clarified metric",
      "phase": "Verify real graph paths",
      "path": "src/sql_correction/cli.py",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\nfrom sql_draft.provider import OllamaClient\nfrom .fixture import SCRIPTS, ScriptedProvider\nfrom .graph import run\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Run bounded guarded SQL self-correction.\")\n    parser.add_argument(\"database\", type=Path)\n    parser.add_argument(\"question\")\n    parser.add_argument(\"--choice\")\n    mode = parser.add_mutually_exclusive_group()\n    mode.add_argument(\"--case\", choices=[*SCRIPTS, \"resolved\"], default=\"clean\")\n    mode.add_argument(\"--live\", action=\"store_true\")\n    parser.add_argument(\"--attempt-limit\", type=int, default=3)\n    parser.add_argument(\"--recursion-limit\", type=int, default=16)\n    parser.add_argument(\"--timeout\", type=float, default=5.0)\n    args = parser.parse_args()\n    provider = OllamaClient() if args.live else ScriptedProvider(args.case)\n    try:\n        report = run(args.database, args.question, provider, choice=args.choice,\n                     attempt_limit=args.attempt_limit, recursion_limit=args.recursion_limit, timeout=args.timeout)\n    except ValueError as exc:\n        parser.error(str(exc))\n    print(json.dumps({\"mode\": provider.mode, **report}, indent=2, allow_nan=False))\n    return {\"ok\": 0, \"clarification\": 2, \"failed\": 1}[report[\"status\"]]\n",
      "highlight": [],
      "goal": "Execute an explicitly clarified metric",
      "mentor": [
        "Choose the actual earlier invoice ranking option. The graph resolves the question, links only the required table and executes the guarded draft against the official fixture."
      ],
      "check": "Which table is selected for top customers by invoice count?",
      "links": [],
      "command": "uv run --locked sql-correction chinook.db 'Who are our best customers?' --case resolved --choice top_invoices",
      "output": "Verified stdout (timing varies):\n{\n  \"mode\": \"SCRIPTED_FIXTURE\",\n  \"status\": \"ok\",\n  \"reason\": \"executed\",\n  \"attempts\": 1,\n  \"selected_tables\": [\n    \"Invoice\"\n  ],\n  \"clarification\": null,\n  \"last_feedback\": null,\n  \"last_safe_sql\": \"SELECT \\\"invoice\\\".\\\"customerid\\\", COUNT(DISTINCT \\\"invoice\\\".\\\"invoiceid\\\") AS \\\"alias_1\\\" FROM \\\"invoice\\\" GROUP BY \\\"invoice\\\".\\\"customerid\\\" ORDER BY \\\"alias_1\\\" DESC, \\\"invoice\\\".\\\"customerid\\\" LIMIT ?\",\n  \"last_safe_attempt\": 1,\n  \"result\": {\n    \"status\": \"ok\",\n    \"code\": \"OK\",\n    \"message\": \"Query completed.\",\n    \"elapsed_ms\": 2.935,\n    \"columns\": [\n      \"CustomerId\",\n      \"invoice_count\"\n    ],\n    \"rows\": [\n      [\n        1,\n        7\n      ],\n      [\n        2,\n        7\n      ],\n      [\n        3,\n        7\n      ],\n      [\n        4,\n        7\n      ],\n      [\n        5,\n        7\n      ]\n    ],\n    \"row_count\": 5\n  },\n  \"trace\": [\n    {\n      \"node\": \"clarify\",\n      \"outcome\": \"resolved\",\n      \"attempts\": 0\n    },\n    {\n      \"node\": \"select\",\n      \"outcome\": \"linked\",\n      \"attempts\": 0\n    },\n    {\n      \"node\": \"generate\",\n      \"outcome\": \"draft\",\n      \"attempts\": 1\n    },\n    {\n      \"node\": \"validate\",\n      \"outcome\": \"OK\",\n      \"attempts\": 1\n    },\n    {\n      \"node\": \"execute\",\n      \"outcome\": \"OK\",\n      \"attempts\": 1\n    },\n    {\n      \"node\": \"finish\",\n      \"outcome\": \"ok\",\n      \"attempts\": 1\n    }\n  ]\n}\nExit 0.",
      "focus": null,
      "eventId": "step:118"
    },
    {
      "id": 119,
      "title": "Run the actual graph regression suite",
      "phase": "Verify real graph paths",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Run the actual graph regression suite",
      "mentor": [
        "Run the actual LangGraph and SQLite tests, including observed provider dispatches, exact approval checks, real timeout repair, clarification stops, prompt redaction and unchanged fixture bytes."
      ],
      "check": "What are the tests verifying beyond scripted replies?",
      "links": [],
      "command": "uv run --locked pytest -q",
      "output": "Verified: 53 passed, 1 dependency pending-deprecation warning.",
      "focus": null,
      "eventId": "step:119"
    }
  ],
  "result": {
    "id": 120,
    "title": "Your finished bounded SQL correction workflow",
    "description": "Eight actual installed CLI responses: first draft success, invented-column repair, real database error repair, final permitted attempt success, exhaustion without execution, redacted last approved query on database exhaustion, pending clarification and explicit resolution. 53 pytest checks include real timeout repair and prior generation/clarification integration.",
    "examples": [
      {
        "step": 111,
        "title": "Execute a correct first draft",
        "method": "CLI",
        "url": "uv run --locked sql-correction chinook.db 'How many registered customers?' --case clean",
        "status": "Exit 0",
        "type": "stdout · JSON",
        "body": "{\n  \"mode\": \"SCRIPTED_FIXTURE\",\n  \"status\": \"ok\",\n  \"reason\": \"executed\",\n  \"attempts\": 1,\n  \"selected_tables\": [\n    \"Customer\"\n  ],\n  \"clarification\": null,\n  \"last_feedback\": null,\n  \"last_safe_sql\": \"SELECT COUNT(DISTINCT \\\"customer\\\".\\\"customerid\\\") AS \\\"alias_1\\\" FROM \\\"customer\\\" LIMIT ?\",\n  \"last_safe_attempt\": 1,\n  \"result\": {\n    \"status\": \"ok\",\n    \"code\": \"OK\",\n    \"message\": \"Query completed.\",\n    \"elapsed_ms\": 2.31,\n    \"columns\": [\n      \"customer_count\"\n    ],\n    \"rows\": [\n      [\n        59\n      ]\n    ],\n    \"row_count\": 1\n  },\n  \"trace\": [\n    {\n      \"node\": \"clarify\",\n      \"outcome\": \"clear\",\n      \"attempts\": 0\n    },\n    {\n      \"node\": \"select\",\n      \"outcome\": \"linked\",\n      \"attempts\": 0\n    },\n    {\n      \"node\": \"generate\",\n      \"outcome\": \"draft\",\n      \"attempts\": 1\n    },\n    {\n      \"node\": \"validate\",\n      \"outcome\": \"OK\",\n      \"attempts\": 1\n    },\n    {\n      \"node\": \"execute\",\n      \"outcome\": \"OK\",\n      \"attempts\": 1\n    },\n    {\n      \"node\": \"finish\",\n      \"outcome\": \"ok\",\n      \"attempts\": 1\n    }\n  ]\n}"
      },
      {
        "step": 112,
        "title": "Repair an invented column through validation",
        "method": "CLI",
        "url": "uv run --locked sql-correction chinook.db 'How many registered customers?' --case column_repair",
        "status": "Exit 0",
        "type": "stdout · JSON",
        "body": "{\n  \"mode\": \"SCRIPTED_FIXTURE\",\n  \"status\": \"ok\",\n  \"reason\": \"executed\",\n  \"attempts\": 2,\n  \"selected_tables\": [\n    \"Customer\"\n  ],\n  \"clarification\": null,\n  \"last_feedback\": null,\n  \"last_safe_sql\": \"SELECT COUNT(DISTINCT \\\"customer\\\".\\\"customerid\\\") AS \\\"alias_1\\\" FROM \\\"customer\\\" LIMIT ?\",\n  \"last_safe_attempt\": 2,\n  \"result\": {\n    \"status\": \"ok\",\n    \"code\": \"OK\",\n    \"message\": \"Query completed.\",\n    \"elapsed_ms\": 2.866,\n    \"columns\": [\n      \"customer_count\"\n    ],\n    \"rows\": [\n      [\n        59\n      ]\n    ],\n    \"row_count\": 1\n  },\n  \"trace\": [\n    {\n      \"node\": \"clarify\",\n      \"outcome\": \"clear\",\n      \"attempts\": 0\n    },\n    {\n      \"node\": \"select\",\n      \"outcome\": \"linked\",\n      \"attempts\": 0\n    },\n    {\n      \"node\": \"generate\",\n      \"outcome\": \"draft\",\n      \"attempts\": 1\n    },\n    {\n      \"node\": \"validate\",\n      \"outcome\": \"COLUMN\",\n      \"attempts\": 1\n    },\n    {\n      \"node\": \"generate\",\n      \"outcome\": \"draft\",\n      \"attempts\": 2\n    },\n    {\n      \"node\": \"validate\",\n      \"outcome\": \"OK\",\n      \"attempts\": 2\n    },\n    {\n      \"node\": \"execute\",\n      \"outcome\": \"OK\",\n      \"attempts\": 2\n    },\n    {\n      \"node\": \"finish\",\n      \"outcome\": \"ok\",\n      \"attempts\": 2\n    }\n  ]\n}"
      },
      {
        "step": 113,
        "title": "Repair a real SQLite execution error",
        "method": "CLI",
        "url": "uv run --locked sql-correction chinook.db 'How many registered customers?' --case database_repair",
        "status": "Exit 0",
        "type": "stdout · JSON",
        "body": "{\n  \"mode\": \"SCRIPTED_FIXTURE\",\n  \"status\": \"ok\",\n  \"reason\": \"executed\",\n  \"attempts\": 2,\n  \"selected_tables\": [\n    \"Customer\"\n  ],\n  \"clarification\": null,\n  \"last_feedback\": null,\n  \"last_safe_sql\": \"SELECT COUNT(DISTINCT \\\"customer\\\".\\\"customerid\\\") AS \\\"alias_1\\\" FROM \\\"customer\\\" LIMIT ?\",\n  \"last_safe_attempt\": 2,\n  \"result\": {\n    \"status\": \"ok\",\n    \"code\": \"OK\",\n    \"message\": \"Query completed.\",\n    \"elapsed_ms\": 2.005,\n    \"columns\": [\n      \"customer_count\"\n    ],\n    \"rows\": [\n      [\n        59\n      ]\n    ],\n    \"row_count\": 1\n  },\n  \"trace\": [\n    {\n      \"node\": \"clarify\",\n      \"outcome\": \"clear\",\n      \"attempts\": 0\n    },\n    {\n      \"node\": \"select\",\n      \"outcome\": \"linked\",\n      \"attempts\": 0\n    },\n    {\n      \"node\": \"generate\",\n      \"outcome\": \"draft\",\n      \"attempts\": 1\n    },\n    {\n      \"node\": \"validate\",\n      \"outcome\": \"OK\",\n      \"attempts\": 1\n    },\n    {\n      \"node\": \"execute\",\n      \"outcome\": \"DATABASE\",\n      \"attempts\": 1\n    },\n    {\n      \"node\": \"generate\",\n      \"outcome\": \"draft\",\n      \"attempts\": 2\n    },\n    {\n      \"node\": \"validate\",\n      \"outcome\": \"OK\",\n      \"attempts\": 2\n    },\n    {\n      \"node\": \"execute\",\n      \"outcome\": \"OK\",\n      \"attempts\": 2\n    },\n    {\n      \"node\": \"finish\",\n      \"outcome\": \"ok\",\n      \"attempts\": 2\n    }\n  ]\n}"
      },
      {
        "step": 114,
        "title": "Succeed on the final allowed attempt",
        "method": "CLI",
        "url": "uv run --locked sql-correction chinook.db 'How many registered customers?' --case last_allowed",
        "status": "Exit 0",
        "type": "stdout · JSON",
        "body": "{\n  \"mode\": \"SCRIPTED_FIXTURE\",\n  \"status\": \"ok\",\n  \"reason\": \"executed\",\n  \"attempts\": 3,\n  \"selected_tables\": [\n    \"Customer\"\n  ],\n  \"clarification\": null,\n  \"last_feedback\": null,\n  \"last_safe_sql\": \"SELECT COUNT(DISTINCT \\\"customer\\\".\\\"customerid\\\") AS \\\"alias_1\\\" FROM \\\"customer\\\" LIMIT ?\",\n  \"last_safe_attempt\": 3,\n  \"result\": {\n    \"status\": \"ok\",\n    \"code\": \"OK\",\n    \"message\": \"Query completed.\",\n    \"elapsed_ms\": 1.882,\n    \"columns\": [\n      \"customer_count\"\n    ],\n    \"rows\": [\n      [\n        59\n      ]\n    ],\n    \"row_count\": 1\n  },\n  \"trace\": [\n    {\n      \"node\": \"clarify\",\n      \"outcome\": \"clear\",\n      \"attempts\": 0\n    },\n    {\n      \"node\": \"select\",\n      \"outcome\": \"linked\",\n      \"attempts\": 0\n    },\n    {\n      \"node\": \"generate\",\n      \"outcome\": \"draft\",\n      \"attempts\": 1\n    },\n    {\n      \"node\": \"validate\",\n      \"outcome\": \"COLUMN\",\n      \"attempts\": 1\n    },\n    {\n      \"node\": \"generate\",\n      \"outcome\": \"draft\",\n      \"attempts\": 2\n    },\n    {\n      \"node\": \"validate\",\n      \"outcome\": \"OK\",\n      \"attempts\": 2\n    },\n    {\n      \"node\": \"execute\",\n      \"outcome\": \"DATABASE\",\n      \"attempts\": 2\n    },\n    {\n      \"node\": \"generate\",\n      \"outcome\": \"draft\",\n      \"attempts\": 3\n    },\n    {\n      \"node\": \"validate\",\n      \"outcome\": \"OK\",\n      \"attempts\": 3\n    },\n    {\n      \"node\": \"execute\",\n      \"outcome\": \"OK\",\n      \"attempts\": 3\n    },\n    {\n      \"node\": \"finish\",\n      \"outcome\": \"ok\",\n      \"attempts\": 3\n    }\n  ]\n}"
      },
      {
        "step": 115,
        "title": "Terminate three permanently invalid drafts",
        "method": "CLI",
        "url": "uv run --locked sql-correction chinook.db 'How many registered customers?' --case exhaust",
        "status": "Exit 1",
        "type": "stdout · JSON",
        "body": "{\n  \"mode\": \"SCRIPTED_FIXTURE\",\n  \"status\": \"failed\",\n  \"reason\": \"attempts_exhausted\",\n  \"attempts\": 3,\n  \"selected_tables\": [\n    \"Customer\"\n  ],\n  \"clarification\": null,\n  \"last_feedback\": \"COLUMN\",\n  \"last_safe_sql\": null,\n  \"last_safe_attempt\": null,\n  \"result\": null,\n  \"trace\": [\n    {\n      \"node\": \"clarify\",\n      \"outcome\": \"clear\",\n      \"attempts\": 0\n    },\n    {\n      \"node\": \"select\",\n      \"outcome\": \"linked\",\n      \"attempts\": 0\n    },\n    {\n      \"node\": \"generate\",\n      \"outcome\": \"draft\",\n      \"attempts\": 1\n    },\n    {\n      \"node\": \"validate\",\n      \"outcome\": \"COLUMN\",\n      \"attempts\": 1\n    },\n    {\n      \"node\": \"generate\",\n      \"outcome\": \"draft\",\n      \"attempts\": 2\n    },\n    {\n      \"node\": \"validate\",\n      \"outcome\": \"COLUMN\",\n      \"attempts\": 2\n    },\n    {\n      \"node\": \"generate\",\n      \"outcome\": \"draft\",\n      \"attempts\": 3\n    },\n    {\n      \"node\": \"validate\",\n      \"outcome\": \"COLUMN\",\n      \"attempts\": 3\n    },\n    {\n      \"node\": \"finish\",\n      \"outcome\": \"failed\",\n      \"attempts\": 3\n    }\n  ]\n}"
      },
      {
        "step": 116,
        "title": "Retain redacted last approved SQL after exhaustion",
        "method": "CLI",
        "url": "uv run --locked sql-correction chinook.db 'How many registered customers?' --case database_exhaust",
        "status": "Exit 1",
        "type": "stdout · JSON",
        "body": "{\n  \"mode\": \"SCRIPTED_FIXTURE\",\n  \"status\": \"failed\",\n  \"reason\": \"attempts_exhausted\",\n  \"attempts\": 3,\n  \"selected_tables\": [\n    \"Customer\"\n  ],\n  \"clarification\": null,\n  \"last_feedback\": \"DATABASE\",\n  \"last_safe_sql\": \"SELECT SUM(SUM(\\\"customer\\\".\\\"customerid\\\")) AS \\\"alias_1\\\" FROM \\\"customer\\\" LIMIT ?\",\n  \"last_safe_attempt\": 3,\n  \"result\": null,\n  \"trace\": [\n    {\n      \"node\": \"clarify\",\n      \"outcome\": \"clear\",\n      \"attempts\": 0\n    },\n    {\n      \"node\": \"select\",\n      \"outcome\": \"linked\",\n      \"attempts\": 0\n    },\n    {\n      \"node\": \"generate\",\n      \"outcome\": \"draft\",\n      \"attempts\": 1\n    },\n    {\n      \"node\": \"validate\",\n      \"outcome\": \"OK\",\n      \"attempts\": 1\n    },\n    {\n      \"node\": \"execute\",\n      \"outcome\": \"DATABASE\",\n      \"attempts\": 1\n    },\n    {\n      \"node\": \"generate\",\n      \"outcome\": \"draft\",\n      \"attempts\": 2\n    },\n    {\n      \"node\": \"validate\",\n      \"outcome\": \"OK\",\n      \"attempts\": 2\n    },\n    {\n      \"node\": \"execute\",\n      \"outcome\": \"DATABASE\",\n      \"attempts\": 2\n    },\n    {\n      \"node\": \"generate\",\n      \"outcome\": \"draft\",\n      \"attempts\": 3\n    },\n    {\n      \"node\": \"validate\",\n      \"outcome\": \"OK\",\n      \"attempts\": 3\n    },\n    {\n      \"node\": \"execute\",\n      \"outcome\": \"DATABASE\",\n      \"attempts\": 3\n    },\n    {\n      \"node\": \"finish\",\n      \"outcome\": \"failed\",\n      \"attempts\": 3\n    }\n  ]\n}"
      },
      {
        "step": 117,
        "title": "Stop a known ambiguous question before generation",
        "method": "CLI",
        "url": "uv run --locked sql-correction chinook.db 'Who are our best customers?' --case resolved",
        "status": "Exit 2",
        "type": "stdout · JSON",
        "body": "{\n  \"mode\": \"SCRIPTED_FIXTURE\",\n  \"status\": \"clarification\",\n  \"reason\": \"choice_required\",\n  \"attempts\": 0,\n  \"selected_tables\": [],\n  \"clarification\": {\n    \"kind\": \"choice\",\n    \"rule_id\": \"best_customers\",\n    \"question\": \"Do you mean highest total line revenue or most invoices?\",\n    \"options\": [\n      {\n        \"id\": \"top_revenue\",\n        \"label\": \"Top five by line revenue (cents); ties by ID\"\n      },\n      {\n        \"id\": \"top_invoices\",\n        \"label\": \"Top five by invoice count; ties by ID\"\n      }\n    ]\n  },\n  \"last_feedback\": null,\n  \"last_safe_sql\": null,\n  \"last_safe_attempt\": null,\n  \"result\": null,\n  \"trace\": [\n    {\n      \"node\": \"clarify\",\n      \"outcome\": \"choice_required\",\n      \"attempts\": 0\n    },\n    {\n      \"node\": \"finish\",\n      \"outcome\": \"clarification\",\n      \"attempts\": 0\n    }\n  ]\n}"
      },
      {
        "step": 118,
        "title": "Execute an explicitly clarified metric",
        "method": "CLI",
        "url": "uv run --locked sql-correction chinook.db 'Who are our best customers?' --case resolved --choice top_invoices",
        "status": "Exit 0",
        "type": "stdout · JSON",
        "body": "{\n  \"mode\": \"SCRIPTED_FIXTURE\",\n  \"status\": \"ok\",\n  \"reason\": \"executed\",\n  \"attempts\": 1,\n  \"selected_tables\": [\n    \"Invoice\"\n  ],\n  \"clarification\": null,\n  \"last_feedback\": null,\n  \"last_safe_sql\": \"SELECT \\\"invoice\\\".\\\"customerid\\\", COUNT(DISTINCT \\\"invoice\\\".\\\"invoiceid\\\") AS \\\"alias_1\\\" FROM \\\"invoice\\\" GROUP BY \\\"invoice\\\".\\\"customerid\\\" ORDER BY \\\"alias_1\\\" DESC, \\\"invoice\\\".\\\"customerid\\\" LIMIT ?\",\n  \"last_safe_attempt\": 1,\n  \"result\": {\n    \"status\": \"ok\",\n    \"code\": \"OK\",\n    \"message\": \"Query completed.\",\n    \"elapsed_ms\": 2.935,\n    \"columns\": [\n      \"CustomerId\",\n      \"invoice_count\"\n    ],\n    \"rows\": [\n      [\n        1,\n        7\n      ],\n      [\n        2,\n        7\n      ],\n      [\n        3,\n        7\n      ],\n      [\n        4,\n        7\n      ],\n      [\n        5,\n        7\n      ]\n    ],\n    \"row_count\": 5\n  },\n  \"trace\": [\n    {\n      \"node\": \"clarify\",\n      \"outcome\": \"resolved\",\n      \"attempts\": 0\n    },\n    {\n      \"node\": \"select\",\n      \"outcome\": \"linked\",\n      \"attempts\": 0\n    },\n    {\n      \"node\": \"generate\",\n      \"outcome\": \"draft\",\n      \"attempts\": 1\n    },\n    {\n      \"node\": \"validate\",\n      \"outcome\": \"OK\",\n      \"attempts\": 1\n    },\n    {\n      \"node\": \"execute\",\n      \"outcome\": \"OK\",\n      \"attempts\": 1\n    },\n    {\n      \"node\": \"finish\",\n      \"outcome\": \"ok\",\n      \"attempts\": 1\n    }\n  ]\n}"
      }
    ],
    "tests": {
      "command": "uv run --locked pytest -q",
      "total": 53,
      "failures": 0,
      "errors": 0,
      "result": "53 passed",
      "step": 119
    },
    "note": "Scripted providers verify graph mechanics, not live model quality; optional Ollama inference was not executed. The timeout is cooperative and applies per M08 query; generation has a separate attempt cap, not a hard total-run timeout. Last safe SQL is a redacted non-executable preview, null when no approved execution was attempted. No raw rejected draft or raw DB errors in diagnostics. One LangGraph dependency pending-deprecation warning; no checkpoint or external tracing."
  },
  "review": {
    "id": 121,
    "title": "Learning and confidence checklist",
    "description": "Check only skills you can explain and reproduce independently. This is self-assessment, not measured mastery.",
    "items": [
      {
        "id": "deps",
        "label": "I can install the pinned LangGraph runtime and actual earlier SQL packages.",
        "step": 10
      },
      {
        "id": "state",
        "label": "I can distinguish draft, approval and completed execution in graph state.",
        "step": 21
      },
      {
        "id": "trace",
        "label": "I can append observed node outcomes with a trace reducer.",
        "step": 19
      },
      {
        "id": "limit",
        "label": "I can charge dispatch before sending and enforce at most three attempts.",
        "step": 35
      },
      {
        "id": "hint",
        "label": "I can construct fixed sanitized retry guidance without raw rejected SQL.",
        "step": 29
      },
      {
        "id": "preview",
        "label": "I can produce a redacted approved SQL display preview.",
        "step": 32
      },
      {
        "id": "clarify",
        "label": "I can stop pending clarification or resolve an offered user choice.",
        "step": 43
      },
      {
        "id": "select",
        "label": "I can link one trusted schema and hold it fixed across repairs.",
        "step": 46
      },
      {
        "id": "recover",
        "label": "I can route repairable failures to new generation while clearing stale approval.",
        "step": 47
      },
      {
        "id": "validate",
        "label": "I can validate each fresh generation against the trusted selection.",
        "step": 51
      },
      {
        "id": "execute",
        "label": "I can execute only the exact approved SQL through the real earlier executor.",
        "step": 53
      },
      {
        "id": "graph",
        "label": "I can compile actual conditional edges and a terminal node.",
        "step": 60
      },
      {
        "id": "guard",
        "label": "I can apply a separate LangGraph recursion limit.",
        "step": 65
      },
      {
        "id": "test",
        "label": "I can observe exact dispatches and real SQLite outcomes during tests.",
        "step": 83
      },
      {
        "id": "verify",
        "label": "I can verify successful repairs, permanent failures and unchanged database bytes.",
        "step": 119
      }
    ]
  }
};
