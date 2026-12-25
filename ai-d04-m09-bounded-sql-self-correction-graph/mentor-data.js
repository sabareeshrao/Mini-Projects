window.MINI_MENTOR = {
  "step:1": {
    "title": "Locate the repository",
    "overview": "Start inside the shared repository before creating the next independent application. Our graph will install the actual earlier SQL packages and reuse their tested safety boundaries.",
    "lines": [
      {
        "code": "pwd",
        "explanation": "Shows the current directory."
      }
    ],
    "interview": {
      "question": "Why start at the repository root?",
      "answer": "The earlier projects are local package dependencies."
    }
  },
  "step:2": {
    "title": "Create the correction project",
    "overview": "Create a dedicated application directory for the correction workflow. Keep schema linking, SQL generation, clarification, validation and read only execution in their own earlier packages.",
    "lines": [
      {
        "code": "mkdir -p ai-d04-m09-bounded-sql-self-correction-graph/project",
        "explanation": "Creates the application folder."
      }
    ],
    "interview": {
      "question": "What does this project add to the existing executor?",
      "answer": "A bounded workflow that repairs failed drafts."
    }
  },
  "step:3": {
    "title": "Enter the project directory",
    "overview": "Enter the new application before creating configuration and files. Commands later install the pinned graph framework and run the workflow against the existing Chinook fixture.",
    "lines": [
      {
        "code": "cd ai-d04-m09-bounded-sql-self-correction-graph/project",
        "explanation": "Changes into the application directory."
      }
    ],
    "interview": {
      "question": "Where will the local package environment live?",
      "answer": "Inside this project."
    }
  },
  "step:4": {
    "title": "Check Python",
    "overview": "Confirm that the interpreter matches the previous SQL pipeline. The project uses Python typed records and the same SQLite connection safeguards from the tested executor.",
    "lines": [
      {
        "code": "python --version",
        "explanation": "Prints the Python version."
      }
    ],
    "interview": {
      "question": "Which Python minor release is required?",
      "answer": "Python 3.12."
    }
  },
  "step:5": {
    "title": "Check uv",
    "overview": "Confirm the package manager before describing dependencies. Its lockfile will resolve the graph framework and local SQL packages together in a repeatable environment.",
    "lines": [
      {
        "code": "uv --version",
        "explanation": "Displays the uv version."
      }
    ],
    "interview": {
      "question": "What makes dependency installation reproducible?",
      "answer": "The generated uv.lock file."
    }
  },
  "step:6": {
    "title": "Create the package directory",
    "overview": "Create the Python package directory for state, feedback, nodes and orchestration. Each module will implement a small responsibility so the actual graph remains understandable.",
    "lines": [
      {
        "code": "mkdir -p src/sql_correction",
        "explanation": "Creates the Python source folder."
      }
    ],
    "interview": {
      "question": "Why use separate modules for graph nodes and state?",
      "answer": "They separate transitions from the data passed between transitions."
    }
  },
  "step:7": {
    "title": "Create the test directory",
    "overview": "Create the test folder before implementing the workflow. Actual regression tests will run deterministic provider replies through LangGraph, the validator and the existing database executor.",
    "lines": [
      {
        "code": "mkdir -p tests",
        "explanation": "Creates the regression test folder."
      }
    ],
    "interview": {
      "question": "Will fixtures replace SQLite execution in the tests?",
      "answer": "No; only model replies are scripted."
    }
  },
  "file:pyproject.toml": {
    "title": "Create package configuration",
    "overview": "Create an empty project configuration before pinning the build backend. The new package will be installable and expose a console command for repeatable graph runs.",
    "lines": [
      {
        "code": "touch pyproject.toml",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "What file declares Python package dependencies?",
      "answer": "pyproject.toml."
    }
  },
  "step:9": {
    "title": "Pin the build backend",
    "overview": "Use the same setuptools build backend as the previous projects. Pin its version so uv can build the package consistently from the authored source.",
    "lines": [
      {
        "code": "[build-system]",
        "explanation": "Starts the build system table."
      },
      {
        "code": "requires = [\"setuptools==80.9.0\"]",
        "explanation": "Pins setuptools."
      },
      {
        "code": "build-backend = \"setuptools.build_meta\"",
        "explanation": "Selects the build backend."
      }
    ],
    "interview": {
      "question": "Which backend builds the package?",
      "answer": "setuptools.build_meta."
    }
  },
  "step:10": {
    "title": "Pin LangGraph and existing SQL packages",
    "overview": "Declare an independent package and pin the real graph framework used by Day 03. Keep the prior executor and validator available as installed dependencies.",
    "lines": [
      {
        "code": "[project]",
        "explanation": "Starts project metadata."
      },
      {
        "code": "name = \"sql-correction\"",
        "explanation": "Names the distribution."
      },
      {
        "code": "version = \"0.1.0\"",
        "explanation": "Sets its first version."
      },
      {
        "code": "requires-python = \">=3.12,<3.13\"",
        "explanation": "Requires Python 3.12."
      },
      {
        "code": "dependencies = [",
        "explanation": "Starts the dependency list."
      },
      {
        "code": "\"langgraph==0.6.11\", \"sql-executor==0.1.0\", \"sql-validator==0.1.0\",",
        "explanation": "Pins the framework and guards."
      },
      {
        "code": "\"chinook-gold==0.1.0\", \"sql-clarify==0.1.0\", \"sql-draft==0.1.0\", \"schema-link==0.1.0\",",
        "explanation": "Pins fixture, clarification, draft and schema packages."
      },
      {
        "code": "]",
        "explanation": "Closes the list."
      }
    ],
    "interview": {
      "question": "Which library compiles our state graph?",
      "answer": "LangGraph 0.6.11."
    }
  },
  "step:11": {
    "title": "Locate the actual upstream packages",
    "overview": "Map named dependencies to their existing relative repository paths. The graph imports real earlier implementations instead of introducing a new validator or copying their SQL policy.",
    "lines": [
      {
        "code": "[tool.uv.sources]",
        "explanation": "Starts source mappings."
      },
      {
        "code": "sql-executor = { path = \"../../ai-d04-m08-read-only-sql-executor-with-timeout/project\" }",
        "explanation": "Locates the real executor."
      },
      {
        "code": "sql-validator = { path = \"../../ai-d04-m07-sql-ast-and-data-access-validator/project\" }",
        "explanation": "Locates the AST validator."
      },
      {
        "code": "sql-clarify = { path = \"../../ai-d04-m06-ambiguous-question-clarification/project\" }",
        "explanation": "Locates the clarification package."
      },
      {
        "code": "sql-draft = { path = \"../../ai-d04-m05-text-to-sql-generator/project\" }",
        "explanation": "Locates the draft generator."
      },
      {
        "code": "schema-link = { path = \"../../ai-d04-m04-schema-linking/project\" }",
        "explanation": "Locates the schema linker."
      }
    ],
    "interview": {
      "question": "Why use local package source paths?",
      "answer": "They install the actual previous projects."
    }
  },
  "step:12": {
    "title": "Resolve the remaining local dependencies",
    "overview": "Include the transitive local source paths required by the earlier packages. This preserves their shared prompt contracts, glossary, official database and original SQL examples.",
    "lines": [
      {
        "code": "business-glossary = { path = \"../../ai-d04-m03-business-glossary/project\" }",
        "explanation": "Locates the glossary."
      },
      {
        "code": "chinook-gold = { path = \"../../ai-d04-m02-chinook-gold-dataset/project\" }",
        "explanation": "Locates official Chinook."
      },
      {
        "code": "store-sql = { path = \"../../ai-d04-m01-sql-query-fundamentals/project\" }",
        "explanation": "Locates the original SQL package."
      },
      {
        "code": "structured-output-generator = { path = \"../../ai-d01-m02-structured-output-generator/project\" }",
        "explanation": "Locates the typed reply package."
      },
      {
        "code": "prompt-controls = { path = \"../../ai-d01-m26-model-messages-and-prompts/project\" }",
        "explanation": "Locates the provider message contract."
      }
    ],
    "interview": {
      "question": "Which dependency contains business metric definitions?",
      "answer": "business-glossary."
    }
  },
  "step:13": {
    "title": "Register the graph command and test dependency",
    "overview": "Expose a console command for running the graph from a shell. Configure package discovery and pin the test framework before adding the importable application.",
    "lines": [
      {
        "code": "[project.scripts]",
        "explanation": "Starts console scripts."
      },
      {
        "code": "sql-correction = \"sql_correction.cli:main\"",
        "explanation": "Registers the graph CLI."
      },
      {
        "code": "[tool.setuptools.packages.find]",
        "explanation": "Starts package discovery settings."
      },
      {
        "code": "where = [\"src\"]",
        "explanation": "Finds source under src."
      },
      {
        "code": "[dependency-groups]",
        "explanation": "Starts development dependencies."
      },
      {
        "code": "dev = [\"pytest==8.3.5\"]",
        "explanation": "Pins pytest."
      }
    ],
    "interview": {
      "question": "What command will launch the completed workflow?",
      "answer": "sql-correction."
    }
  },
  "file:src/sql_correction/__init__.py": {
    "title": "Create the package initializer",
    "overview": "Create the package initializer so Python can import the new workflow modules. This is the same small independent package layout used by the earlier executor.",
    "lines": [
      {
        "code": "touch src/sql_correction/__init__.py",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "Why create an initializer first?",
      "answer": "It identifies the package."
    }
  },
  "step:15": {
    "title": "Expose the package version",
    "overview": "Declare the version matching project metadata before implementing state. The previous packages remain unchanged and can identify this correction component as a separate distribution.",
    "lines": [
      {
        "code": "__version__ = \"0.1.0\"",
        "explanation": "Declares the module version."
      }
    ],
    "interview": {
      "question": "What is the first package version?",
      "answer": "0.1.0."
    }
  },
  "file:src/sql_correction/state.py": {
    "title": "Create graph state contracts",
    "overview": "Define a data contract before implementing graph nodes. State will carry the trusted context, attempt decisions, final result and ordered trace rather than loose model messages.",
    "lines": [
      {
        "code": "touch src/sql_correction/state.py",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "What is graph state?",
      "answer": "Data carried between graph nodes."
    }
  },
  "step:17": {
    "title": "Import typed records and an append reducer",
    "overview": "Import types for state and the actual upstream approval and execution records. LangGraph uses an annotated reducer to append trace entries instead of overwriting them.",
    "lines": [
      {
        "code": "from dataclasses import dataclass",
        "explanation": "Imports immutable record support."
      },
      {
        "code": "from operator import add",
        "explanation": "Imports list concatenation."
      },
      {
        "code": "from typing import Annotated, TypedDict",
        "explanation": "Imports state annotation types."
      },
      {
        "code": "from sql_draft.generator import Generation",
        "explanation": "Imports the real generation record."
      },
      {
        "code": "from sql_validator.contract import Validation",
        "explanation": "Imports the real approval record."
      },
      {
        "code": "from sql_executor.contract import Execution",
        "explanation": "Imports the real execution record."
      }
    ],
    "interview": {
      "question": "Why use an append reducer for trace?",
      "answer": "Every completed node should add its own event."
    }
  },
  "step:18": {
    "title": "Define fixed generation and graph step limits",
    "overview": "Set the trusted generation ceiling separately from a graph recursion limit. The recursion limit is a backup bound on node transitions, not a model retry allowance.",
    "lines": [
      {
        "code": "MAX_ATTEMPTS = 3",
        "explanation": "Caps provider attempts including the first."
      },
      {
        "code": "RECURSION_LIMIT = 16",
        "explanation": "Caps graph supersteps independently."
      }
    ],
    "interview": {
      "question": "How many generation attempts are permitted in one run?",
      "answer": "Three, including the initial draft."
    }
  },
  "step:19": {
    "title": "Define a compact trace event",
    "overview": "Record the actual completed node, stable outcome and cumulative attempted generation count. Trace events exclude rejected SQL, model reasoning, raw errors and original questions.",
    "lines": [
      {
        "code": "@dataclass(frozen=True)",
        "explanation": "Creates a frozen record."
      },
      {
        "code": "class Trace:",
        "explanation": "Names the trace type."
      },
      {
        "code": "node: str",
        "explanation": "Stores the graph node."
      },
      {
        "code": "outcome: str",
        "explanation": "Stores a controlled outcome."
      },
      {
        "code": "attempts: int",
        "explanation": "Stores observed attempts."
      }
    ],
    "interview": {
      "question": "What does a trace event capture?",
      "answer": "Completed node, safe outcome and generation count."
    }
  },
  "step:20": {
    "title": "Carry the question and trusted context",
    "overview": "Define the first graph state fields so the original question stays separate from an explicitly resolved question. Selected tables come only from the real schema linker.",
    "lines": [
      {
        "code": "class State(TypedDict):",
        "explanation": "Declares the typed graph state."
      },
      {
        "code": "original: str",
        "explanation": "Holds the immutable original request."
      },
      {
        "code": "question: str",
        "explanation": "Holds the resolved request."
      },
      {
        "code": "context: dict",
        "explanation": "Holds linked schema context."
      },
      {
        "code": "selected_tables: tuple[str, ...]",
        "explanation": "Holds independently selected tables."
      },
      {
        "code": "clarification: dict | None",
        "explanation": "Holds a pending user choice if needed."
      }
    ],
    "interview": {
      "question": "Can generated SQL change selected_tables?",
      "answer": "No; it is independently selected before generation."
    }
  },
  "step:21": {
    "title": "Keep draft approval and result separate",
    "overview": "Store a generation separately from its approval and executed result. A new draft clears prior approval so a later retry cannot accidentally reuse an outdated authorization.",
    "lines": [
      {
        "code": "draft: Generation | None",
        "explanation": "Holds an unexecuted generation."
      },
      {
        "code": "approval: Validation | None",
        "explanation": "Holds its exact validation record."
      },
      {
        "code": "result: Execution | None",
        "explanation": "Holds a completed execution result."
      },
      {
        "code": "feedback: str | None",
        "explanation": "Holds a controlled retry category."
      },
      {
        "code": "last_safe_sql: str | None",
        "explanation": "Holds redacted approved SQL preview."
      },
      {
        "code": "last_safe_attempt: int | None",
        "explanation": "Identifies its actual execution attempt."
      }
    ],
    "interview": {
      "question": "Why separate a generation and validation record?",
      "answer": "A draft is not an approval to execute."
    }
  },
  "step:22": {
    "title": "Declare routing and accumulated trace fields",
    "overview": "Record workflow status, reason and the next graph node explicitly. An annotated list reducer appends each trace event in order as LangGraph merges node updates.",
    "lines": [
      {
        "code": "status: str",
        "explanation": "Tracks pending, successful or failed status."
      },
      {
        "code": "reason: str",
        "explanation": "Stores a controlled terminal reason."
      },
      {
        "code": "next_node: str",
        "explanation": "Names the chosen transition."
      },
      {
        "code": "trace: Annotated[list[Trace], add]",
        "explanation": "Appends new trace events."
      }
    ],
    "interview": {
      "question": "What does Annotated with add do here?",
      "answer": "Concatenates new trace entries with the existing list."
    }
  },
  "step:23": {
    "title": "Initialize an unapproved graph run",
    "overview": "Construct state with no draft, approval, result or feedback. A trusted counter will be kept outside model controlled data, and initial routing starts at clarification.",
    "lines": [
      {
        "code": "def initial(question: str) -> State:",
        "explanation": "Defines the initial state factory."
      },
      {
        "code": "return dict(original=question, question=question, context={}, selected_tables=(),",
        "explanation": "Stores the request and no schema yet."
      },
      {
        "code": "clarification=None, draft=None, approval=None, result=None,",
        "explanation": "Starts without clarification, draft, approval or result."
      },
      {
        "code": "feedback=None, last_safe_sql=None, last_safe_attempt=None,",
        "explanation": "Starts without retry or preview history."
      },
      {
        "code": "status=\"pending\", reason=\"pending\", next_node=\"clarify\", trace=[])",
        "explanation": "Starts at clarification with empty trace."
      }
    ],
    "interview": {
      "question": "What is initially authorized for execution?",
      "answer": "Nothing; approval and result are both None."
    }
  },
  "file:src/sql_correction/feedback.py": {
    "title": "Create the sanitized feedback boundary",
    "overview": "Create a small module that converts known error categories into fixed repair hints. It will prevent raw database messages, rejected drafts and model commentary from leaking into retry prompts.",
    "lines": [
      {
        "code": "touch src/sql_correction/feedback.py",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "Why sanitize errors before retrying?",
      "answer": "Raw errors can contain sensitive values or untrusted instructions."
    }
  },
  "step:25": {
    "title": "Import the real prompt and AST helpers",
    "overview": "Reuse the actual prior generator's grounded message builder and the validator's approved schema policy. SQLGlot will transform an approved query into a safe preview.",
    "lines": [
      {
        "code": "import json",
        "explanation": "Imports JSON parsing and encoding."
      },
      {
        "code": "from sqlglot import exp, parse_one",
        "explanation": "Imports SQLGlot expression and parsing tools."
      },
      {
        "code": "from schema_link.policy import ALLOWED",
        "explanation": "Imports canonical allowed field names."
      },
      {
        "code": "from sql_draft.prompt import MAX_MESSAGE_BYTES, build_messages",
        "explanation": "Imports grounded prompt and size cap."
      },
      {
        "code": "from sql_validator.contract import Validation",
        "explanation": "Imports the approval type."
      }
    ],
    "interview": {
      "question": "Which prior module constructs the grounded prompt?",
      "answer": "sql_draft.prompt."
    }
  },
  "step:26": {
    "title": "Define fixed repair hints for invalid SQL",
    "overview": "Map common validator outcomes to short fixed hints. These hints describe how to generate a different query without echoing the rejected statement or widening data access.",
    "lines": [
      {
        "code": "HINTS = {",
        "explanation": "Starts the repair allowlist."
      },
      {
        "code": "\"COLUMN\": \"Use only listed columns; qualify each with its source.\",",
        "explanation": "Guides column repair."
      },
      {
        "code": "\"TABLE\": \"Use only the selected tables and listed joins.\",",
        "explanation": "Guides source repair."
      },
      {
        "code": "\"SYNTAX\": \"Use a simpler supported SQLite SELECT.\",",
        "explanation": "Guides syntax repair."
      },
      {
        "code": "\"JOIN\": \"Use explicit approved JOIN keys and ON conditions.\",",
        "explanation": "Guides join repair."
      },
      {
        "code": "\"DRAFT_INVALID\": \"Return a complete JSON object matching the supplied draft schema.\",",
        "explanation": "Guides structured reply repair."
      }
    ],
    "interview": {
      "question": "How will a COLUMN denial guide the next attempt?",
      "answer": "Use only listed columns with explicit qualification."
    }
  },
  "step:27": {
    "title": "Define safe database repair guidance",
    "overview": "Add controlled hints for database execution and resource outcomes. Only errors in this fixed map can trigger regeneration, while authorization or configuration faults terminate safely.",
    "lines": [
      {
        "code": "\"DATABASE\": \"Simplify expressions and use supported SQLite aggregate semantics.\",",
        "explanation": "Guides semantic database repair."
      },
      {
        "code": "\"TIMEOUT\": \"Reduce costly joins and intermediate work; preserve the metric.\",",
        "explanation": "Guides cost reduction."
      },
      {
        "code": "\"RESULT_SIZE\": \"Return smaller explicit projections without changing the metric.\",",
        "explanation": "Guides output size reduction."
      },
      {
        "code": "\"RESULT_LIMIT\": \"Use a supported bounded result.\",",
        "explanation": "Guides row-bound repair."
      },
      {
        "code": "\"VALIDATION\": \"Use a single supported SELECT with approved columns and functions.\",",
        "explanation": "Provides generic validated SQL repair guidance."
      },
      {
        "code": "}",
        "explanation": "Closes the hint map."
      }
    ],
    "interview": {
      "question": "Does a database timeout grant broader access?",
      "answer": "No; a retry must remain within the selected schema."
    }
  },
  "step:28": {
    "title": "Normalize remaining validator denial categories",
    "overview": "Map the remaining known validator codes to one generic safe hint; do not treat policy or pending clarification as a retryable syntax mistake. Unknown codes stop.",
    "lines": [
      {
        "code": "OTHER_VALIDATION = frozenset({",
        "explanation": "Starts known denial categories."
      },
      {
        "code": "\"ACCESS\", \"COMMENT\", \"COMPLEXITY\", \"CTE\", \"IDENTIFIER\",",
        "explanation": "Lists structure and access denials."
      },
      {
        "code": "\"INPUT\", \"LIMIT\", \"REWRITE\", \"STATEMENT\", \"UNSUPPORTED\", \"WILDCARD\",",
        "explanation": "Lists remaining reviewable denials."
      },
      {
        "code": "})",
        "explanation": "Closes the set."
      },
      {
        "code": "def validation_feedback(code: str) -> str | None:",
        "explanation": "Defines safe feedback selection."
      },
      {
        "code": "return code if code in HINTS else \"VALIDATION\" if code in OTHER_VALIDATION else None",
        "explanation": "Returns a known category or no retry."
      }
    ],
    "interview": {
      "question": "Why exclude POLICY and PENDING from repair categories?",
      "answer": "They represent trust or clarification boundaries, not ordinary SQL mistakes."
    }
  },
  "step:29": {
    "title": "Build the next prompt without raw failed SQL",
    "overview": "Rebuild the original grounded messages using the fixed resolved question and linked schema. Add a fixed controlled hint as data only when a prior attempt failed.",
    "lines": [
      {
        "code": "def messages_for(question: str, context: dict, feedback: str | None):",
        "explanation": "Defines a grounded prompt builder."
      },
      {
        "code": "messages = build_messages(question, context)",
        "explanation": "Reuses the real prior message builder."
      },
      {
        "code": "if feedback is not None:",
        "explanation": "Adds feedback only after failure."
      },
      {
        "code": "data = json.loads(messages[-1][\"content\"])",
        "explanation": "Reads the existing JSON user data."
      },
      {
        "code": "data[\"repair\"] = {\"code\": feedback, \"hint\": HINTS[feedback]}",
        "explanation": "Adds a fixed error category and hint."
      },
      {
        "code": "messages[-1][\"content\"] = json.dumps(data, ensure_ascii=True)",
        "explanation": "Serializes the updated data."
      }
    ],
    "interview": {
      "question": "What original inputs stay unchanged during a retry?",
      "answer": "Resolved question, trusted selected tables, joins and glossary."
    }
  },
  "step:30": {
    "title": "Keep repair prompts within the original size budget",
    "overview": "Add a trusted developer instruction to preserve the request and allowed schema while correcting the error. Recheck the original maximum message size after adding the hint.",
    "lines": [
      {
        "code": "messages[0][\"content\"] += \" Repair using the hint; preserve the question and selected schema.\"",
        "explanation": "Adds trusted repair instructions."
      },
      {
        "code": "if len(json.dumps(messages).encode(\"utf-8\")) > MAX_MESSAGE_BYTES:",
        "explanation": "Checks the combined message byte size."
      },
      {
        "code": "raise ValueError(\"Prompt exceeds the byte bound.\")",
        "explanation": "Stops an oversized prompt safely."
      },
      {
        "code": "return messages",
        "explanation": "Returns bounded messages."
      }
    ],
    "interview": {
      "question": "Why recheck the message byte limit?",
      "answer": "Adding repair guidance could otherwise exceed the original prompt budget."
    }
  },
  "step:31": {
    "title": "Prepare an approved SQL preview that protects generated text",
    "overview": "Build a display allowlist from canonical table and column identifiers. Model chosen names may contain sensitive strings, so only known identifiers will remain verbatim in the preview.",
    "lines": [
      {
        "code": "KNOWN_NAMES = {name.lower() for name in ALLOWED}",
        "explanation": "Collects canonical table names."
      },
      {
        "code": "KNOWN_NAMES.update(col.lower() for cols in ALLOWED.values() for col in cols)",
        "explanation": "Adds approved canonical column names."
      },
      {
        "code": "def safe_preview(approval: Validation) -> str:",
        "explanation": "Defines the safe preview function."
      },
      {
        "code": "if not approval.allowed or not approval.sql:",
        "explanation": "Requires an allowed nonempty SQL record."
      },
      {
        "code": "raise ValueError(\"Preview requires approval.\")",
        "explanation": "Rejects unvalidated preview input."
      },
      {
        "code": "aliases = {}",
        "explanation": "Tracks consistent replacement aliases."
      }
    ],
    "interview": {
      "question": "Why redact generated aliases too?",
      "answer": "Aliases may contain arbitrary model chosen text."
    }
  },
  "step:32": {
    "title": "Redact literals and generated identifiers for display",
    "overview": "Walk the approved expression tree and replace literals with placeholders while renaming unknown identifiers consistently. This preview is never executed; the executor receives the separate exact approval.",
    "lines": [
      {
        "code": "tree = parse_one(approval.sql, read=\"sqlite\")",
        "explanation": "Parses only the approved SQL."
      },
      {
        "code": "for node in tree.walk():",
        "explanation": "Visits approved expression nodes."
      },
      {
        "code": "if isinstance(node, exp.Literal):",
        "explanation": "Recognizes literal values."
      },
      {
        "code": "node.replace(exp.Placeholder())",
        "explanation": "Replaces values with placeholders."
      },
      {
        "code": "elif isinstance(node, exp.Identifier) and node.name.lower() not in KNOWN_NAMES:",
        "explanation": "Recognizes noncanonical identifiers."
      },
      {
        "code": "node.set(\"this\", aliases.setdefault(node.name, f\"alias_{len(aliases) + 1}\"))",
        "explanation": "Replaces each generated name consistently."
      },
      {
        "code": "return tree.sql(dialect=\"sqlite\")",
        "explanation": "Renders the redacted preview."
      }
    ],
    "interview": {
      "question": "Is the redacted preview executable SQL?",
      "answer": "No; the executor receives only the exact validated approval."
    }
  },
  "file:src/sql_correction/budget.py": {
    "title": "Create the independent generation budget",
    "overview": "Create a dedicated provider wrapper so every dispatched generation is counted outside the graph state. Model text cannot grant itself another attempt or alter the maximum.",
    "lines": [
      {
        "code": "touch src/sql_correction/budget.py",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "Why keep the counter outside model output?",
      "answer": "Only trusted application code controls the number of provider calls."
    }
  },
  "step:34": {
    "title": "Count attempted model dispatches before calling the provider",
    "overview": "Store the caller supplied provider with a counter and enforce the fixed cap before every dispatch. Charge each call even if the provider raises or returns malformed output.",
    "lines": [
      {
        "code": "from .state import MAX_ATTEMPTS",
        "explanation": "Imports the fixed maximum."
      },
      {
        "code": "class Budget:",
        "explanation": "Defines the provider budget."
      },
      {
        "code": "def __init__(self, provider, limit: int):",
        "explanation": "Accepts a trusted provider and run limit."
      },
      {
        "code": "self.provider = provider",
        "explanation": "Stores the provider."
      },
      {
        "code": "self.limit = limit",
        "explanation": "Stores the authorized limit."
      },
      {
        "code": "self.calls = 0",
        "explanation": "Starts the attempt count at zero."
      }
    ],
    "interview": {
      "question": "When is an attempt charged?",
      "answer": "Immediately before dispatch to the provider."
    }
  },
  "step:35": {
    "title": "Enforce the attempt ceiling at the provider boundary",
    "overview": "Check remaining credit immediately before dispatch and increment the observed call count. The graph cannot exceed the ceiling even if a faulty transition reaches generation again.",
    "lines": [
      {
        "code": "def complete(self, messages):",
        "explanation": "Defines the guarded provider method."
      },
      {
        "code": "if self.calls >= min(self.limit, MAX_ATTEMPTS):",
        "explanation": "Checks both trusted limits."
      },
      {
        "code": "raise RuntimeError(\"attempt_limit\")",
        "explanation": "Refuses an extra call."
      },
      {
        "code": "self.calls += 1",
        "explanation": "Charges before dispatch."
      },
      {
        "code": "return self.provider.complete(messages)",
        "explanation": "Calls the actual provider."
      }
    ],
    "interview": {
      "question": "What happens at the provider ceiling?",
      "answer": "The wrapper refuses to dispatch another call."
    }
  },
  "file:src/sql_correction/nodes.py": {
    "title": "Create the workflow nodes",
    "overview": "Create the module for graph transitions after defining trusted state, safe feedback and attempt limits. Each node returns updates and an explicit next node.",
    "lines": [
      {
        "code": "touch src/sql_correction/nodes.py",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "What is a graph node?",
      "answer": "A function that reads state and returns controlled updates."
    }
  },
  "step:37": {
    "title": "Import actual upstream clarification and schema functions",
    "overview": "Use the existing question checks, deterministic ambiguity rules and schema linker. Resolve only offered choices before creating the context that all later attempts will share.",
    "lines": [
      {
        "code": "import sqlite3",
        "explanation": "Imports SQLite error types."
      },
      {
        "code": "from pathlib import Path",
        "explanation": "Imports local database paths."
      },
      {
        "code": "from schema_link.context import build_context",
        "explanation": "Imports the actual schema linker."
      },
      {
        "code": "from sql_clarify.rules import find_rule, vague_recent",
        "explanation": "Imports existing ambiguity checks."
      },
      {
        "code": "from sql_clarify.session import choice_prompt, restate_prompt",
        "explanation": "Imports existing clarification builders."
      },
      {
        "code": "from sql_clarify.state import check_question",
        "explanation": "Imports the trusted question checker."
      }
    ],
    "interview": {
      "question": "Which earlier component chooses authorized tables?",
      "answer": "D04-M04 schema_link.context.build_context."
    }
  },
  "step:38": {
    "title": "Import generation validation and execution interfaces",
    "overview": "Bring in real draft parsing, validation and guarded execution functions. Reuse existing contracts and the new fixed feedback and trace helpers instead of writing duplicate safety logic.",
    "lines": [
      {
        "code": "from sql_draft.generator import Generation",
        "explanation": "Imports the actual draft record."
      },
      {
        "code": "from sql_draft.schema import parse_draft",
        "explanation": "Imports structured SQL parsing."
      },
      {
        "code": "from sql_validator.validator import validate_generation",
        "explanation": "Imports the prior validation adapter."
      },
      {
        "code": "from sql_executor.executor import execute_validated",
        "explanation": "Imports read-only guarded execution."
      },
      {
        "code": "from sql_executor.contract import ERRORS",
        "explanation": "Imports known controlled runtime error codes."
      },
      {
        "code": "from .budget import Budget",
        "explanation": "Imports provider dispatch accounting."
      },
      {
        "code": "from .feedback import HINTS, messages_for, safe_preview, validation_feedback",
        "explanation": "Imports controlled prompt and display helpers."
      },
      {
        "code": "from .state import State, Trace",
        "explanation": "Imports graph state and trace types."
      }
    ],
    "interview": {
      "question": "Which function runs an exact prior approval?",
      "answer": "execute_validated."
    }
  },
  "step:39": {
    "title": "Bind trusted dependencies to the nodes",
    "overview": "Construct a node collection with the local database path and bounded provider. Keep the caller supplied clarification choice and query timeout outside model generated state.",
    "lines": [
      {
        "code": "class Nodes:",
        "explanation": "Defines the node collection."
      },
      {
        "code": "def __init__(self, path: Path, budget: Budget, choice: str | None, timeout: float):",
        "explanation": "Accepts trusted run dependencies."
      },
      {
        "code": "self.path = path",
        "explanation": "Stores the local database path."
      },
      {
        "code": "self.budget = budget",
        "explanation": "Stores the provider budget."
      },
      {
        "code": "self.choice = choice",
        "explanation": "Stores the explicit caller choice."
      },
      {
        "code": "self.timeout = timeout",
        "explanation": "Stores the per-query timeout."
      }
    ],
    "interview": {
      "question": "Who chooses the optional clarification answer?",
      "answer": "The caller, not the model."
    }
  },
  "step:40": {
    "title": "Record each completed transition",
    "overview": "Create a common update helper for all graph nodes. Append exactly one compact trace event containing the actual completed node and current independently counted generation attempts.",
    "lines": [
      {
        "code": "def event(self, node, outcome, target, **updates):",
        "explanation": "Defines one transition helper."
      },
      {
        "code": "return dict(next_node=target, trace=[Trace(node, outcome, self.budget.calls)], **updates)",
        "explanation": "Emits routing, trace and state updates."
      },
      {
        "code": "def fail(self, node, reason, **updates):",
        "explanation": "Defines a controlled failure helper."
      },
      {
        "code": "return self.event(node, reason, \"finish\", status=\"failed\", reason=reason,",
        "explanation": "Routes failure to finish."
      },
      {
        "code": "draft=None, approval=None, result=None, **updates)",
        "explanation": "Clears unexecuted draft, approval and result."
      }
    ],
    "interview": {
      "question": "Is the trace a model generated explanation?",
      "answer": "No; application code records actual completed node transitions."
    }
  },
  "step:41": {
    "title": "Stop before execution when clarification is needed",
    "overview": "Build a dedicated pending outcome and clear draft and approval records. A pending question cannot fall through to generation or execution; it routes directly to finish.",
    "lines": [
      {
        "code": "def pending(self, node, clarification, reason):",
        "explanation": "Defines the clarification transition."
      },
      {
        "code": "return self.event(node, reason, \"finish\", status=\"clarification\", reason=reason,",
        "explanation": "Sets the clarification status and finish route."
      },
      {
        "code": "clarification=clarification.model_dump(), draft=None,",
        "explanation": "Serializes the question and clears draft."
      },
      {
        "code": "approval=None, result=None)",
        "explanation": "Clears approval and result."
      }
    ],
    "interview": {
      "question": "Can pending clarification go directly to execute?",
      "answer": "No, it routes only to finish."
    }
  },
  "step:42": {
    "title": "Check the question before linking the database schema",
    "overview": "Apply the earlier input and restricted request check before the graph can access schema context. Invalid questions return a controlled failure and spend no generation credit.",
    "lines": [
      {
        "code": "def clarify(self, state: State):",
        "explanation": "Defines the first graph node."
      },
      {
        "code": "try:",
        "explanation": "Starts guarded input validation."
      },
      {
        "code": "question = check_question(state[\"question\"])",
        "explanation": "Applies the earlier question check."
      },
      {
        "code": "except (ValueError, TypeError, UnicodeError):",
        "explanation": "Catches invalid input without raw text."
      },
      {
        "code": "return self.fail(\"clarify\", \"question_denied\")",
        "explanation": "Stops a rejected question."
      },
      {
        "code": "rule = find_rule(question)",
        "explanation": "Looks up a deterministic ambiguity rule."
      }
    ],
    "interview": {
      "question": "Does an unauthorized question reach the provider?",
      "answer": "No, the preflight rejects it first."
    }
  },
  "step:43": {
    "title": "Require a real option before resolving ambiguity",
    "overview": "Check the offered options against the caller answer. If the caller supplies no valid option, return the existing clarification prompt and avoid all provider calls.",
    "lines": [
      {
        "code": "if rule is not None:",
        "explanation": "Handles known ambiguities."
      },
      {
        "code": "options = {option.id: option for option in rule.options}",
        "explanation": "Indexes actual offered options."
      },
      {
        "code": "if self.choice not in options:",
        "explanation": "Checks the caller choice."
      },
      {
        "code": "return self.pending(\"clarify\", choice_prompt(rule), \"choice_required\")",
        "explanation": "Returns the existing prompt for missing or invalid choice."
      },
      {
        "code": "question = options[self.choice].resolved_question",
        "explanation": "Uses the actual resolved question."
      },
      {
        "code": "elif self.choice is not None:",
        "explanation": "Rejects a choice on a nonchoice question."
      },
      {
        "code": "return self.fail(\"clarify\", \"unexpected_choice\")",
        "explanation": "Stops before schema selection."
      }
    ],
    "interview": {
      "question": "Can an arbitrary answer replace the effective question?",
      "answer": "No, only an actual offered rule option resolves a known ambiguity."
    }
  },
  "step:44": {
    "title": "Require explicit restatement of a vague period",
    "overview": "Reuse the earlier recent time period guard after resolving known options. A vague request stops with a restatement prompt rather than silently assuming a time period.",
    "lines": [
      {
        "code": "if vague_recent(question):",
        "explanation": "Detects a vague time phrase."
      },
      {
        "code": "prompt = restate_prompt(\"Restate the full question with an explicit metric and period.\")",
        "explanation": "Builds a safe restatement prompt."
      },
      {
        "code": "return self.pending(\"clarify\", prompt, \"restatement_required\")",
        "explanation": "Stops for user input."
      },
      {
        "code": "return self.event(\"clarify\", \"resolved\" if rule else \"clear\", \"select\",",
        "explanation": "Routes resolved or clear requests to selection."
      },
      {
        "code": "question=question)",
        "explanation": "Stores the effective request."
      }
    ],
    "interview": {
      "question": "What happens to an unspecified recent period?",
      "answer": "The graph asks for a complete restatement."
    }
  },
  "step:45": {
    "title": "Select the authorized schema once per run",
    "overview": "Use the actual schema linker on the resolved question and trusted database. Catch fixture and context failures safely before making any external generation request.",
    "lines": [
      {
        "code": "def select(self, state: State):",
        "explanation": "Defines the schema selection node."
      },
      {
        "code": "try:",
        "explanation": "Starts the guarded link operation."
      },
      {
        "code": "context = build_context(self.path, state[\"question\"])",
        "explanation": "Builds actual grounded context."
      },
      {
        "code": "except (ValueError, OSError, sqlite3.Error):",
        "explanation": "Catches expected context failures."
      },
      {
        "code": "return self.fail(\"select\", \"context_error\")",
        "explanation": "Stops with a fixed safe error."
      },
      {
        "code": "status = context[\"status\"]",
        "explanation": "Reads the linker outcome."
      }
    ],
    "interview": {
      "question": "How many times is schema context selected during retries?",
      "answer": "Once; subsequent attempts use the same linked context."
    }
  },
  "step:46": {
    "title": "Route only linked context into generation",
    "overview": "If the linker cannot match the business metric, require clarification instead of generating SQL. Reject restricted context and freeze the selected physical table set before continuing.",
    "lines": [
      {
        "code": "if status in (\"clarify\", \"unknown\"):",
        "explanation": "Recognizes unmatched questions."
      },
      {
        "code": "prompt = restate_prompt(\"Restate the question using a specific approved business metric.\")",
        "explanation": "Builds a fixed clarification request."
      },
      {
        "code": "return self.pending(\"select\", prompt, \"metric_required\")",
        "explanation": "Stops pending user input."
      },
      {
        "code": "if status != \"linked\":",
        "explanation": "Checks whether context is linked."
      },
      {
        "code": "return self.fail(\"select\", \"context_denied\")",
        "explanation": "Fails closed for other context states."
      },
      {
        "code": "return self.event(\"select\", \"linked\", \"generate\", context=context,",
        "explanation": "Routes trusted context into generation."
      },
      {
        "code": "selected_tables=tuple(context[\"selected_tables\"]))",
        "explanation": "Stores its canonical selected tables."
      }
    ],
    "interview": {
      "question": "Where is the selected-table provenance recorded?",
      "answer": "In state from the actual schema linker's selected_tables."
    }
  },
  "step:47": {
    "title": "Choose repair only while generation credit remains",
    "overview": "Use the observed provider call count to decide whether a repair is possible. Clear the previous draft and approval before retrying, or finish with an exhausted reason.",
    "lines": [
      {
        "code": "def recover(self, node, code, feedback, **updates):",
        "explanation": "Defines repair routing."
      },
      {
        "code": "if feedback is None:",
        "explanation": "Stops when no safe repair category exists."
      },
      {
        "code": "return self.fail(node, code, **updates)",
        "explanation": "Returns a controlled terminal failure."
      },
      {
        "code": "if self.budget.calls >= self.budget.limit:",
        "explanation": "Checks the observed call count."
      },
      {
        "code": "return self.event(node, code, \"finish\", status=\"failed\", reason=\"attempts_exhausted\", feedback=feedback, draft=None, approval=None, result=None, **updates)",
        "explanation": "Records the final error and exhaustion."
      },
      {
        "code": "return self.event(node, code, \"generate\", feedback=feedback, draft=None,",
        "explanation": "Routes a repair to fresh generation."
      },
      {
        "code": "approval=None, result=None, **updates)",
        "explanation": "Clears all prior execution authorization."
      }
    ],
    "interview": {
      "question": "What happens when the third repairable attempt fails?",
      "answer": "The run finishes with attempts_exhausted."
    }
  },
  "step:48": {
    "title": "Build a fresh prompt inside the independent budget",
    "overview": "Enter generation only if another attempt remains. Build grounded messages from the fixed question, selected context and sanitized feedback rather than feeding raw failures back.",
    "lines": [
      {
        "code": "def generate(self, state: State):",
        "explanation": "Defines the generation node."
      },
      {
        "code": "if self.budget.calls >= self.budget.limit:",
        "explanation": "Checks remaining attempts."
      },
      {
        "code": "return self.fail(\"generate\", \"attempts_exhausted\")",
        "explanation": "Stops if exhausted."
      },
      {
        "code": "try:",
        "explanation": "Starts guarded prompt preparation."
      },
      {
        "code": "messages = messages_for(state[\"question\"], state[\"context\"], state[\"feedback\"])",
        "explanation": "Builds the grounded retry prompt."
      },
      {
        "code": "except (ValueError, TypeError, KeyError, UnicodeError):",
        "explanation": "Catches invalid or oversized prompt data."
      },
      {
        "code": "return self.fail(\"generate\", \"prompt_error\")",
        "explanation": "Returns a safe terminal prompt error."
      }
    ],
    "interview": {
      "question": "Can the model increase the limit in its reply?",
      "answer": "No; the trusted provider wrapper controls dispatch."
    }
  },
  "step:49": {
    "title": "Dispatch one model request and parse its structured draft",
    "overview": "Charge the provider dispatch before calling it. Parse the actual previous SQL draft schema; malformed replies use only a fixed repair category, and provider failures stop safely.",
    "lines": [
      {
        "code": "try:",
        "explanation": "Starts the provider call boundary."
      },
      {
        "code": "reply = self.budget.complete(messages)",
        "explanation": "Dispatches through the independent counter."
      },
      {
        "code": "except Exception:",
        "explanation": "Catches provider exceptions locally."
      },
      {
        "code": "return self.fail(\"generate\", \"provider_error\")",
        "explanation": "Stops without reporting raw provider errors."
      },
      {
        "code": "try:",
        "explanation": "Starts structured response parsing."
      },
      {
        "code": "draft = parse_draft(reply.output_text)",
        "explanation": "Uses the real prior parser and screen."
      },
      {
        "code": "except (ValueError, TypeError, AttributeError, UnicodeError):",
        "explanation": "Catches malformed model data."
      },
      {
        "code": "return self.recover(\"generate\", \"DRAFT_INVALID\", \"DRAFT_INVALID\")",
        "explanation": "Routes a fixed malformed reply repair."
      }
    ],
    "interview": {
      "question": "Does malformed model output consume an attempt?",
      "answer": "Yes, every dispatch is charged even when parsing fails."
    }
  },
  "step:50": {
    "title": "Separate a clarification reply from an unapproved SQL draft",
    "overview": "If the model asks for clarification, stop using a controlled restatement prompt rather than displaying arbitrary model text. Otherwise create the real Generation record and route to validation.",
    "lines": [
      {
        "code": "if draft.needs_clarification:",
        "explanation": "Checks the model clarification flag."
      },
      {
        "code": "prompt = restate_prompt(\"Restate the full question with the desired metric, filters and period.\")",
        "explanation": "Uses a fixed restatement prompt."
      },
      {
        "code": "return self.pending(\"generate\", prompt, \"model_clarification\")",
        "explanation": "Stops for clarification."
      },
      {
        "code": "record = Generation(\"GRAPH\", \"draft\", state[\"selected_tables\"], 1, draft)",
        "explanation": "Builds the actual prior Generation type."
      },
      {
        "code": "return self.event(\"generate\", \"draft\", \"validate\", draft=record,",
        "explanation": "Routes the new draft into validation."
      },
      {
        "code": "approval=None, result=None)",
        "explanation": "Ensures prior approval and result are absent."
      }
    ],
    "interview": {
      "question": "What if a retry asks a new clarification question?",
      "answer": "Stop for user input; never execute a pending draft."
    }
  },
  "step:51": {
    "title": "Revalidate every independently generated draft",
    "overview": "Invoke the actual M07 validator on the draft and independently stored table selection. Sanitize rejected decisions and route only successful approvals toward guarded execution.",
    "lines": [
      {
        "code": "def validate(self, state: State):",
        "explanation": "Defines the validation node."
      },
      {
        "code": "decision = validate_generation(state[\"draft\"], state[\"selected_tables\"])",
        "explanation": "Validates the actual draft with trusted context."
      },
      {
        "code": "if not decision.allowed:",
        "explanation": "Checks the decision."
      },
      {
        "code": "hint = validation_feedback(decision.code)",
        "explanation": "Maps the denial to safe feedback."
      },
      {
        "code": "return self.recover(\"validate\", hint or \"policy_denied\", hint)",
        "explanation": "Repairs or terminates without execution."
      },
      {
        "code": "return self.event(\"validate\", \"OK\", \"execute\", approval=decision)",
        "explanation": "Stores the exact allowed approval."
      }
    ],
    "interview": {
      "question": "Does a retry skip the validator after an earlier success?",
      "answer": "No; every new draft is separately validated."
    }
  },
  "step:52": {
    "title": "Require an exact prior approval before executing",
    "overview": "Check the validator result again at the execution transition. Build a safe redacted display preview separately; if preview generation fails, terminate rather than exposing raw generated text.",
    "lines": [
      {
        "code": "def execute(self, state: State):",
        "explanation": "Defines the guarded execution node."
      },
      {
        "code": "approval = state[\"approval\"]",
        "explanation": "Reads the current approval."
      },
      {
        "code": "if approval is None or not approval.allowed:",
        "explanation": "Checks approval presence and status."
      },
      {
        "code": "return self.fail(\"execute\", \"approval_required\")",
        "explanation": "Refuses execution without approval."
      },
      {
        "code": "try:",
        "explanation": "Starts safe preview transformation."
      },
      {
        "code": "preview = safe_preview(approval)",
        "explanation": "Creates only a redacted approved preview."
      },
      {
        "code": "except (ValueError, TypeError, AttributeError):",
        "explanation": "Catches preview transformation errors."
      },
      {
        "code": "return self.fail(\"execute\", \"preview_error\")",
        "explanation": "Stops without displaying raw SQL."
      }
    ],
    "interview": {
      "question": "What SQL is included in the trace or display preview?",
      "answer": "Only redacted previously approved SQL, never rejected draft text."
    }
  },
  "step:53": {
    "title": "Execute through the existing read-only boundary",
    "overview": "Pass the exact approval to M08 along with the same trusted selected tables. Preserve only a redacted preview and its observed attempt number for possible failure reporting.",
    "lines": [
      {
        "code": "result = execute_validated(self.path, approval, state[\"selected_tables\"],",
        "explanation": "Calls the existing guarded executor."
      },
      {
        "code": "timeout_seconds=self.timeout)",
        "explanation": "Applies the trusted query timeout."
      },
      {
        "code": "display = dict(last_safe_sql=preview, last_safe_attempt=self.budget.calls)",
        "explanation": "Records a safe preview of the attempted approval."
      },
      {
        "code": "if result.status == \"ok\":",
        "explanation": "Checks actual execution success."
      },
      {
        "code": "return self.event(\"execute\", \"OK\", \"finish\", status=\"ok\", reason=\"executed\",",
        "explanation": "Routes successful execution to finish."
      },
      {
        "code": "result=result, feedback=None, **display)",
        "explanation": "Stores the completed result and clears feedback."
      }
    ],
    "interview": {
      "question": "Which function independently rechecks and executes SQL?",
      "answer": "The real M08 execute_validated function."
    }
  },
  "step:54": {
    "title": "Route controlled database failures without relaxing policy",
    "overview": "Allow regeneration only for known repairable database outcomes. Authorization, schema and configuration failures remain terminal; every retry returns to generation and must obtain its own approval.",
    "lines": [
      {
        "code": "hint = result.code if result.code in {\"DATABASE\", \"TIMEOUT\", \"RESULT_SIZE\", \"RESULT_LIMIT\"} else None",
        "explanation": "Selects a finite set of repairable runtime codes."
      },
      {
        "code": "code = result.code if result.code in ERRORS else \"execution_denied\"",
        "explanation": "Preserves only known safe runtime codes."
      },
      {
        "code": "return self.recover(\"execute\", code, hint, **display)",
        "explanation": "Repairs or stops while preserving the safe preview."
      },
      {
        "code": "def finish(self, state: State):",
        "explanation": "Defines the terminal graph node."
      },
      {
        "code": "return self.event(\"finish\", state[\"status\"], \"end\")",
        "explanation": "Appends the actual final status."
      }
    ],
    "interview": {
      "question": "Can ACCESS or SCHEMA database failures authorize another less restricted query?",
      "answer": "No; these runtime trust failures terminate the run."
    }
  },
  "file:src/sql_correction/graph.py": {
    "title": "Create the LangGraph orchestration module",
    "overview": "Create an orchestration module after implementing individual nodes. The actual StateGraph compiles controlled transitions, maintains state and stops through independent attempt and recursion limits.",
    "lines": [
      {
        "code": "touch src/sql_correction/graph.py",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "What is LangGraph's role?",
      "answer": "It compiles and runs the stateful workflow."
    }
  },
  "step:56": {
    "title": "Import the real graph runtime and state",
    "overview": "Import LangGraph's actual state graph, start and end markers, plus its recursion guard. Disable external tracing during graph execution to avoid transmitting question and context data.",
    "lines": [
      {
        "code": "from dataclasses import asdict",
        "explanation": "Imports trace serialization."
      },
      {
        "code": "from math import isfinite",
        "explanation": "Imports finite-number checking."
      },
      {
        "code": "from pathlib import Path",
        "explanation": "Imports paths."
      },
      {
        "code": "from langgraph.errors import GraphRecursionError",
        "explanation": "Imports the real recursion guard."
      },
      {
        "code": "from langgraph.graph import END, START, StateGraph",
        "explanation": "Imports real graph runtime and entry/exit markers."
      },
      {
        "code": "from langsmith import tracing_context",
        "explanation": "Imports tracing context controls."
      }
    ],
    "interview": {
      "question": "Which error represents the independent graph step ceiling?",
      "answer": "GraphRecursionError."
    }
  },
  "step:57": {
    "title": "Import trusted application limits and dependencies",
    "overview": "Bring in the already implemented provider counter and node collection. The compiled graph will depend on these actual Python functions rather than model selected tool names.",
    "lines": [
      {
        "code": "from .budget import Budget",
        "explanation": "Imports the actual provider budget."
      },
      {
        "code": "from .nodes import Nodes",
        "explanation": "Imports the implemented graph nodes."
      },
      {
        "code": "from .state import MAX_ATTEMPTS, RECURSION_LIMIT, Trace, initial",
        "explanation": "Imports limits, trace and initial state."
      }
    ],
    "interview": {
      "question": "Where are transition functions implemented?",
      "answer": "src/sql_correction/nodes.py."
    }
  },
  "step:58": {
    "title": "Connect the typed graph state",
    "overview": "Import the typed state definition for graph construction. Explicitly list each legal transition in application code so the model cannot introduce a tool or choose arbitrary destinations.",
    "lines": [
      {
        "code": "from .state import State",
        "explanation": "Imports the typed state schema."
      },
      {
        "code": "EDGES = {",
        "explanation": "Starts legal transition mappings."
      },
      {
        "code": "\"clarify\": (\"select\", \"finish\"),",
        "explanation": "Routes clarification to selection or finish."
      },
      {
        "code": "\"select\": (\"generate\", \"finish\"),",
        "explanation": "Routes linked context to generation or finish."
      },
      {
        "code": "\"generate\": (\"validate\", \"generate\", \"finish\"),",
        "explanation": "Routes generation to validation, retry or finish."
      }
    ],
    "interview": {
      "question": "Who determines allowed next nodes?",
      "answer": "The application edge map."
    }
  },
  "step:59": {
    "title": "Allow execution only after validation",
    "overview": "Complete the legal transition map with the validator and executor routes. The only incoming edge to execute comes from validation; failed attempts return to generation.",
    "lines": [
      {
        "code": "\"validate\": (\"execute\", \"generate\", \"finish\"),",
        "explanation": "Allows validation to approve, retry or stop."
      },
      {
        "code": "\"execute\": (\"generate\", \"finish\"),",
        "explanation": "Allows execution to retry or stop."
      },
      {
        "code": "}",
        "explanation": "Closes the edge map."
      }
    ],
    "interview": {
      "question": "Which node has an edge into execute?",
      "answer": "Only validate."
    }
  },
  "step:60": {
    "title": "Compile the real bounded StateGraph",
    "overview": "Register each node and its allowed conditional destinations in LangGraph. State selects only an enumerated destination, and the separate finish node always leads to END.",
    "lines": [
      {
        "code": "def build_graph(nodes: Nodes):",
        "explanation": "Defines the graph factory."
      },
      {
        "code": "builder = StateGraph(State)",
        "explanation": "Creates the real typed StateGraph."
      },
      {
        "code": "for node, targets in EDGES.items():",
        "explanation": "Visits the trusted edge map."
      },
      {
        "code": "builder.add_node(node, getattr(nodes, node))",
        "explanation": "Registers the actual node function."
      },
      {
        "code": "builder.add_conditional_edges(node, lambda s: s[\"next_node\"], {t: t for t in targets})",
        "explanation": "Enumerates its permitted conditional routes."
      },
      {
        "code": "builder.add_node(\"finish\", nodes.finish)",
        "explanation": "Registers the terminal node."
      },
      {
        "code": "builder.add_edge(START, \"clarify\")",
        "explanation": "Connects START to clarification."
      },
      {
        "code": "builder.add_edge(\"finish\", END)",
        "explanation": "Connects finish to END."
      }
    ],
    "interview": {
      "question": "What does compile produce?",
      "answer": "A runnable LangGraph workflow with the declared nodes and edges."
    }
  },
  "step:61": {
    "title": "Return the executable graph object",
    "overview": "Compile the configured graph so the runtime can stream actual completed state transitions. The graph does not need a server or checkpoint store to run locally.",
    "lines": [
      {
        "code": "return builder.compile()",
        "explanation": "Compiles and returns the real graph."
      }
    ],
    "interview": {
      "question": "Does compilation invoke the model?",
      "answer": "No; it constructs the executable workflow."
    }
  },
  "step:62": {
    "title": "Project safe state into a public structured report",
    "overview": "Construct a report that exposes only controlled status, attempts, approved tables, clarification, redacted SQL and actual successful execution. The raw draft and internal message context remain private.",
    "lines": [
      {
        "code": "def report(state: State, budget: Budget) -> dict:",
        "explanation": "Defines report serialization."
      },
      {
        "code": "result = state[\"result\"] if state[\"status\"] == \"ok\" else None",
        "explanation": "Exposes an execution result only on success."
      },
      {
        "code": "return dict(status=state[\"status\"], reason=state[\"reason\"], attempts=budget.calls,",
        "explanation": "Includes safe status and observed calls."
      },
      {
        "code": "selected_tables=list(state[\"selected_tables\"]), clarification=state[\"clarification\"],",
        "explanation": "Includes trusted tables and pending choice."
      },
      {
        "code": "last_feedback=state[\"feedback\"], last_safe_sql=state[\"last_safe_sql\"],",
        "explanation": "Includes safe feedback and redacted preview."
      },
      {
        "code": "last_safe_attempt=state[\"last_safe_attempt\"],",
        "explanation": "Identifies the preview attempt."
      },
      {
        "code": "result=result.to_dict() if result else None,",
        "explanation": "Serializes the successful actual execution."
      },
      {
        "code": "trace=[asdict(t) for t in state[\"trace\"]])",
        "explanation": "Serializes completed trace events."
      }
    ],
    "interview": {
      "question": "Why omit full graph state from the report?",
      "answer": "It contains raw model drafts and grounded prompt data."
    }
  },
  "step:63": {
    "title": "Accept only trusted bounded run settings",
    "overview": "Define a single run entry point with optional caller choice and lower limits. Validate the attempt and recursion ceilings before constructing the provider wrapper or graph.",
    "lines": [
      {
        "code": "def run(path: Path, question: str, provider, *, choice: str | None = None,",
        "explanation": "Defines the public run entry point."
      },
      {
        "code": "attempt_limit: int = MAX_ATTEMPTS, recursion_limit: int = RECURSION_LIMIT,",
        "explanation": "Permits lower independent bounds."
      },
      {
        "code": "timeout: float = 5.0) -> dict:",
        "explanation": "Accepts a per-execution budget."
      },
      {
        "code": "if type(attempt_limit) is not int or not 1 <= attempt_limit <= MAX_ATTEMPTS:",
        "explanation": "Checks the trusted generation cap."
      },
      {
        "code": "raise ValueError(\"invalid_attempt_limit\")",
        "explanation": "Rejects invalid attempt limits."
      },
      {
        "code": "if type(recursion_limit) is not int or not 1 <= recursion_limit <= RECURSION_LIMIT:",
        "explanation": "Checks the graph step cap."
      },
      {
        "code": "raise ValueError(\"invalid_recursion_limit\")",
        "explanation": "Rejects invalid recursion limits."
      }
    ],
    "interview": {
      "question": "Can a caller set a limit of four generation attempts?",
      "answer": "No, only integers from one through three."
    }
  },
  "step:64": {
    "title": "Validate the remaining trusted execution options",
    "overview": "Validate the per query timeout and caller input types independently of provider text. Keep malformed caller settings out of the graph before any database or provider operation.",
    "lines": [
      {
        "code": "if type(timeout) not in (int, float) or not isfinite(timeout) or not 0 < timeout <= 5:",
        "explanation": "Checks numeric timeout including the maximum."
      },
      {
        "code": "raise ValueError(\"invalid_timeout\")",
        "explanation": "Rejects invalid execution bounds."
      },
      {
        "code": "if not isinstance(path, Path) or (choice is not None and not isinstance(choice, str)):",
        "explanation": "Checks local path and caller choice types."
      },
      {
        "code": "raise ValueError(\"invalid_run_options\")",
        "explanation": "Rejects invalid run options."
      },
      {
        "code": "budget = Budget(provider, attempt_limit)",
        "explanation": "Creates the independent provider counter."
      },
      {
        "code": "state = initial(question)",
        "explanation": "Initializes unapproved state."
      },
      {
        "code": "graph = build_graph(Nodes(path, budget, choice, timeout))",
        "explanation": "Compiles actual nodes with trusted settings."
      }
    ],
    "interview": {
      "question": "Why reject nonfinite timeout settings?",
      "answer": "They could invalidate deadline arithmetic."
    }
  },
  "step:65": {
    "title": "Stream real graph state with an independent recursion guard",
    "overview": "Execute the compiled graph with LangSmith tracing disabled and a fixed recursion bound. Save the last completed state so a guard interruption can report actual observed calls.",
    "lines": [
      {
        "code": "try:",
        "explanation": "Starts guarded graph execution."
      },
      {
        "code": "with tracing_context(enabled=False):",
        "explanation": "Disables external trace submission."
      },
      {
        "code": "for state in graph.stream(state, config={\"recursion_limit\": recursion_limit}, stream_mode=\"values\"):",
        "explanation": "Streams actual merged graph values."
      },
      {
        "code": "pass",
        "explanation": "Retains each completed state."
      },
      {
        "code": "except GraphRecursionError:",
        "explanation": "Handles the independent recursion guard."
      },
      {
        "code": "state = dict(state, status=\"failed\", reason=\"recursion_limit\", result=None,",
        "explanation": "Returns a controlled failure with no result."
      },
      {
        "code": "trace=state[\"trace\"] + [Trace(\"guard\", \"recursion_limit\", budget.calls)])",
        "explanation": "Appends the observed guard outcome."
      },
      {
        "code": "return report(state, budget)",
        "explanation": "Projects the final safe report."
      }
    ],
    "interview": {
      "question": "Why stream state instead of inventing an attempt path?",
      "answer": "The report reflects completed graph transitions."
    }
  },
  "file:src/sql_correction/fixture.py": {
    "title": "Create deterministic provider scenarios",
    "overview": "Define scripted provider responses for repeatable graph verification. Real SQLite permissions and query results remain unchanged; the fixture replaces only the model producing candidate drafts.",
    "lines": [
      {
        "code": "touch src/sql_correction/fixture.py",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "Are the scripted replies evidence of model accuracy?",
      "answer": "No, they verify graph mechanics and actual query execution."
    }
  },
  "step:67": {
    "title": "Reuse the earlier generation and clarification fixtures",
    "overview": "Import the earlier actual fixtures so successful repairs and resolved choices use the established SQL examples. Script invented columns and invalid aggregate forms only for testing.",
    "lines": [
      {
        "code": "import json",
        "explanation": "Imports JSON encoding."
      },
      {
        "code": "from prompt_controls.provider import Reply",
        "explanation": "Imports the actual provider reply type."
      },
      {
        "code": "from sql_draft.fixtures import CASES",
        "explanation": "Imports earlier scripted generation cases."
      },
      {
        "code": "from sql_draft.provider import ProviderError",
        "explanation": "Imports the safe provider error."
      },
      {
        "code": "from sql_clarify.fixture import ResolvedFixture",
        "explanation": "Imports earlier resolved choice fixture."
      },
      {
        "code": "GOOD = CASES[\"Q01\"][1]",
        "explanation": "Uses the known good count SQL."
      },
      {
        "code": "INVENTED = \"SELECT COUNT(Customer.InventedColumn) AS customer_count FROM Customer\"",
        "explanation": "Defines an invalid invented column."
      },
      {
        "code": "BAD_AGGREGATE = \"SELECT SUM(SUM(Customer.CustomerId)) AS private_alias FROM Customer\"",
        "explanation": "Defines SQL that passes AST checks but fails in SQLite."
      }
    ],
    "interview": {
      "question": "Which earlier fixture supplies the resolved choice drafts?",
      "answer": "sql_clarify.fixture.ResolvedFixture."
    }
  },
  "step:68": {
    "title": "Define success repair and exhaustion scenarios",
    "overview": "Create a finite set of reply sequences, including a first attempt success, two failure types and three permanent invalid drafts. Each sequence is deterministic and explicit.",
    "lines": [
      {
        "code": "SCRIPTS = {",
        "explanation": "Starts named scenario sequences."
      },
      {
        "code": "\"clean\": (GOOD,), \"column_repair\": (INVENTED, GOOD),",
        "explanation": "Defines immediate success and validator repair."
      },
      {
        "code": "\"database_repair\": (BAD_AGGREGATE, GOOD),",
        "explanation": "Repairs a real database error."
      },
      {
        "code": "\"exhaust\": (INVENTED,) * 3,",
        "explanation": "Repeats a permanent invalid column three times."
      },
      {
        "code": "\"last_allowed\": (INVENTED, BAD_AGGREGATE, GOOD),",
        "explanation": "Succeeds on the final allowed attempt."
      },
      {
        "code": "\"unsafe\": (\"SELECT Customer.Email FROM Customer\",) * 3,",
        "explanation": "Attempts a restricted field repeatedly."
      },
      {
        "code": "\"database_exhaust\": (BAD_AGGREGATE,) * 3,",
        "explanation": "Repeats a real database error."
      },
      {
        "code": "}",
        "explanation": "Closes the scenario map."
      }
    ],
    "interview": {
      "question": "Which scenario requires all three generation attempts?",
      "answer": "last_allowed succeeds on its third attempt; exhaust fails after three."
    }
  },
  "step:69": {
    "title": "Define an observable scripted provider",
    "overview": "Create a provider with an explicit scenario and a dispatched reply count. This count belongs to the test provider and will be compared against graph accounting.",
    "lines": [
      {
        "code": "class ScriptedProvider:",
        "explanation": "Defines the local provider."
      },
      {
        "code": "mode = \"SCRIPTED_FIXTURE\"",
        "explanation": "Labels its mode as scripted."
      },
      {
        "code": "def __init__(self, case: str):",
        "explanation": "Accepts a scenario name."
      },
      {
        "code": "self.case = case",
        "explanation": "Stores the chosen scenario."
      },
      {
        "code": "self.calls = 0",
        "explanation": "Starts an observed call count."
      }
    ],
    "interview": {
      "question": "Why keep a fixture call count independent of the graph?",
      "answer": "To prove the graph never exceeds the observed dispatch ceiling."
    }
  },
  "step:70": {
    "title": "Dispatch fixed candidates through the real draft parser",
    "overview": "Count fixture calls and delegate the special resolved choice case to the earlier provider. For other cases return exactly one candidate from the named scripted sequence.",
    "lines": [
      {
        "code": "def complete(self, messages):",
        "explanation": "Defines the provider interface."
      },
      {
        "code": "index = self.calls",
        "explanation": "Stores the current reply index."
      },
      {
        "code": "self.calls += 1",
        "explanation": "Counts the actual request."
      },
      {
        "code": "if self.case == \"resolved\":",
        "explanation": "Recognizes the resolved choice scenario."
      },
      {
        "code": "return ResolvedFixture().complete(messages)",
        "explanation": "Uses the previous real fixture."
      },
      {
        "code": "if json.loads(messages[-1][\"content\"])[\"question\"] != CASES[\"Q01\"][0]:",
        "explanation": "Checks the exact supported fixture question."
      },
      {
        "code": "raise ProviderError(\"Use the registered customer count question for this fixture.\")",
        "explanation": "Refuses unrelated fixture input."
      }
    ],
    "interview": {
      "question": "Can a scripted provider choose a graph destination?",
      "answer": "No; it returns only the structured model reply."
    }
  },
  "step:71": {
    "title": "Return the selected explicit fixture candidate",
    "overview": "Return one scripted SQL candidate for the supported question in the prior structured format. The graph will parse, validate and execute it through the real upstream boundaries.",
    "lines": [
      {
        "code": "sql = SCRIPTS[self.case][index]",
        "explanation": "Selects exactly one scripted SQL candidate."
      },
      {
        "code": "return Reply(json.dumps(dict(sql=sql, reasoning=\"Scripted learning fixture.\",",
        "explanation": "Creates a structured reply with a fixed explanation."
      },
      {
        "code": "needs_clarification=False, clarifying_question=None)), None)",
        "explanation": "Marks it as a completed unexecuted draft."
      }
    ],
    "interview": {
      "question": "Do these fixture responses prove a live model can repair SQL?",
      "answer": "No; they demonstrate the deterministic workflow mechanics."
    }
  },
  "file:src/sql_correction/cli.py": {
    "title": "Create the graph command line interface",
    "overview": "Create a small shell interface for the compiled graph. The default mode uses local deterministic replies, while an explicit option permits the existing local Ollama provider.",
    "lines": [
      {
        "code": "touch src/sql_correction/cli.py",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "Does the CLI require a paid model service?",
      "answer": "No; fixture mode is the default."
    }
  },
  "step:73": {
    "title": "Import the installed entry point dependencies",
    "overview": "Import argument parsing, JSON serialization and the earlier local model adapter. The command will expose only trusted run settings and the explicitly selected provider mode.",
    "lines": [
      {
        "code": "import argparse",
        "explanation": "Imports command argument parsing."
      },
      {
        "code": "import json",
        "explanation": "Imports JSON serialization."
      },
      {
        "code": "from pathlib import Path",
        "explanation": "Imports database path type."
      },
      {
        "code": "from sql_draft.provider import OllamaClient",
        "explanation": "Imports the real local Ollama client."
      },
      {
        "code": "from .fixture import SCRIPTS, ScriptedProvider",
        "explanation": "Imports deterministic scenario providers."
      },
      {
        "code": "from .graph import run",
        "explanation": "Imports the compiled graph runner."
      }
    ],
    "interview": {
      "question": "Which previous model client supplies optional live mode?",
      "answer": "sql_draft.provider.OllamaClient."
    }
  },
  "step:74": {
    "title": "Parse a database path question and clarification choice",
    "overview": "Accept an existing database path and natural language question from the shell. A caller can submit an explicit clarification option and select a deterministic case or live local provider.",
    "lines": [
      {
        "code": "def main() -> int:",
        "explanation": "Defines the console entry point."
      },
      {
        "code": "parser = argparse.ArgumentParser(description=\"Run bounded guarded SQL self-correction.\")",
        "explanation": "Creates the command parser."
      },
      {
        "code": "parser.add_argument(\"database\", type=Path)",
        "explanation": "Accepts a local database path."
      },
      {
        "code": "parser.add_argument(\"question\")",
        "explanation": "Accepts the original question."
      },
      {
        "code": "parser.add_argument(\"--choice\")",
        "explanation": "Accepts an explicit choice."
      },
      {
        "code": "mode = parser.add_mutually_exclusive_group()",
        "explanation": "Makes provider modes mutually exclusive."
      },
      {
        "code": "mode.add_argument(\"--case\", choices=[*SCRIPTS, \"resolved\"], default=\"clean\")",
        "explanation": "Lists the deterministic cases."
      },
      {
        "code": "mode.add_argument(\"--live\", action=\"store_true\")",
        "explanation": "Requires explicit selection for live mode."
      }
    ],
    "interview": {
      "question": "What CLI argument resolves a known pending choice?",
      "answer": "--choice followed by an offered option ID."
    }
  },
  "step:75": {
    "title": "Expose the lower trusted run limits",
    "overview": "Accept optional lower attempt and recursion limits and the per query deadline. The graph itself validates the maximum values; the CLI cannot grant additional retry credit.",
    "lines": [
      {
        "code": "parser.add_argument(\"--attempt-limit\", type=int, default=3)",
        "explanation": "Accepts a trusted attempt limit."
      },
      {
        "code": "parser.add_argument(\"--recursion-limit\", type=int, default=16)",
        "explanation": "Accepts a trusted recursion limit."
      },
      {
        "code": "parser.add_argument(\"--timeout\", type=float, default=5.0)",
        "explanation": "Accepts the per-query timeout."
      },
      {
        "code": "args = parser.parse_args()",
        "explanation": "Parses the command arguments."
      },
      {
        "code": "provider = OllamaClient() if args.live else ScriptedProvider(args.case)",
        "explanation": "Selects explicit live or fixture mode."
      }
    ],
    "interview": {
      "question": "What is the default graph recursion limit?",
      "answer": "Sixteen graph supersteps."
    }
  },
  "step:76": {
    "title": "Run the actual graph and emit its safe JSON report",
    "overview": "Call the real graph runner using the trusted options. Report controlled invalid settings via the parser, and return a distinct exit code when clarification remains pending.",
    "lines": [
      {
        "code": "try:",
        "explanation": "Starts the trusted runner call."
      },
      {
        "code": "report = run(args.database, args.question, provider, choice=args.choice,",
        "explanation": "Passes the database question and active provider."
      },
      {
        "code": "attempt_limit=args.attempt_limit, recursion_limit=args.recursion_limit, timeout=args.timeout)",
        "explanation": "Passes explicitly bounded caller settings."
      },
      {
        "code": "except ValueError as exc:",
        "explanation": "Handles invalid run settings."
      },
      {
        "code": "parser.error(str(exc))",
        "explanation": "Returns the controlled argument error."
      },
      {
        "code": "print(json.dumps({\"mode\": provider.mode, **report}, indent=2, allow_nan=False))",
        "explanation": "Serializes mode and safe graph report."
      },
      {
        "code": "return {\"ok\": 0, \"clarification\": 2, \"failed\": 1}[report[\"status\"]]",
        "explanation": "Maps terminal status to the exit code."
      }
    ],
    "interview": {
      "question": "Which exit status means a completed successful SQL execution?",
      "answer": "Zero; pending clarification returns two and controlled failure returns one."
    }
  },
  "file:tests/test_graph.py": {
    "title": "Create real runtime graph regression tests",
    "overview": "Write real tests after implementing the graph and CLI. The tests use the pinned database, actual graph runtime and actual previous validators rather than fake graph paths.",
    "lines": [
      {
        "code": "touch tests/test_graph.py",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "What do these tests script?",
      "answer": "Only the provider replies; the graph and SQL execution are real."
    }
  },
  "step:78": {
    "title": "Import test tools and the real runtime components",
    "overview": "Import pytest, the actual Chinook initializer and independent provider reply type. Import the graph and nodes so tests can observe their real dispatches and guarded calls.",
    "lines": [
      {
        "code": "import json",
        "explanation": "Imports JSON helpers."
      },
      {
        "code": "from copy import deepcopy",
        "explanation": "Imports independent deep copies."
      },
      {
        "code": "import pytest",
        "explanation": "Imports pytest."
      },
      {
        "code": "from chinook_gold.database import initialize",
        "explanation": "Imports the actual database initializer."
      },
      {
        "code": "from prompt_controls.provider import Reply",
        "explanation": "Imports the provider reply contract."
      },
      {
        "code": "from sql_correction import nodes",
        "explanation": "Imports the actual node module."
      },
      {
        "code": "from sql_correction.budget import Budget",
        "explanation": "Imports the dispatch budget."
      },
      {
        "code": "from sql_correction.feedback import safe_preview",
        "explanation": "Imports safe display transformation."
      }
    ],
    "interview": {
      "question": "Which package initializes the fixture database?",
      "answer": "The actual chinook-gold package."
    }
  },
  "step:79": {
    "title": "Import the actual scripted scenarios and approval validator",
    "overview": "Import the constants from the real scenario module and the actual graph runner. Also import the earlier validator and its result contract for independent boundary assertions.",
    "lines": [
      {
        "code": "from sql_correction.fixture import GOOD, INVENTED, BAD_AGGREGATE, SCRIPTS, ScriptedProvider",
        "explanation": "Imports the actual scenario definitions."
      },
      {
        "code": "from sql_correction.graph import run, build_graph, EDGES",
        "explanation": "Imports actual graph construction and runner."
      },
      {
        "code": "from sql_executor.contract import Execution",
        "explanation": "Imports the actual execution record."
      },
      {
        "code": "from sql_validator.validator import validate_sql",
        "explanation": "Imports the previous SQL validator."
      },
      {
        "code": "QUESTION = \"How many registered customers?\"",
        "explanation": "Defines the supported customer count request."
      },
      {
        "code": "BEST = \"Who are our best customers?\"",
        "explanation": "Defines the known ambiguous request."
      }
    ],
    "interview": {
      "question": "Can a test inspect an actual approved query independently?",
      "answer": "Yes, using the earlier M07 validate_sql function."
    }
  },
  "step:80": {
    "title": "Import earlier real deterministic providers for integration tests",
    "overview": "Reuse both earlier actual generation and clarification fixtures to verify compatibility with the entire learned pipeline. No new hardcoded query is needed for these cases.",
    "lines": [
      {
        "code": "from sql_draft.fixtures import CASES, FixtureClient",
        "explanation": "Imports actual prior generator cases and provider."
      },
      {
        "code": "from sql_clarify.rules import RULES",
        "explanation": "Imports actual prior clarification rules."
      },
      {
        "code": "from sql_clarify.fixture import ResolvedFixture",
        "explanation": "Imports the prior resolution provider."
      }
    ],
    "interview": {
      "question": "Where do the earlier resolved options come from?",
      "answer": "The actual D04-M06 RULES tuple."
    }
  },
  "step:81": {
    "title": "Initialize the pinned database and capture its bytes",
    "overview": "Create the official Chinook database once for the test module and record its original bytes. The fixture then checks that all test queries leave it unchanged.",
    "lines": [
      {
        "code": "@pytest.fixture(scope=\"module\")",
        "explanation": "Registers a module-scoped fixture."
      },
      {
        "code": "def db(tmp_path_factory):",
        "explanation": "Defines a temporary database fixture."
      },
      {
        "code": "path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"",
        "explanation": "Creates a path outside the project."
      },
      {
        "code": "initialize(path)",
        "explanation": "Initializes the official pinned database."
      },
      {
        "code": "before = path.read_bytes()",
        "explanation": "Captures its original bytes."
      },
      {
        "code": "yield path",
        "explanation": "Supplies the database to tests."
      },
      {
        "code": "assert path.read_bytes() == before",
        "explanation": "Checks byte integrity after all tests."
      }
    ],
    "interview": {
      "question": "How will tests detect a database modification?",
      "answer": "Compare the database file bytes after the module with the original bytes."
    }
  },
  "step:82": {
    "title": "Declare expected observed scenario outcomes",
    "overview": "Parameterize the successful and failing scenarios using independent expected counts and result statuses. These expectations test the actual outcomes rather than relying on model explanations.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"case,status,attempts,executions\", [",
        "explanation": "Parameterizes actual graph scenarios."
      },
      {
        "code": "(\"clean\", \"ok\", 1, 1), (\"column_repair\", \"ok\", 2, 1),",
        "explanation": "Defines success and column repair expectations."
      },
      {
        "code": "(\"database_repair\", \"ok\", 2, 2), (\"last_allowed\", \"ok\", 3, 2),",
        "explanation": "Defines database repair and final allowed success."
      },
      {
        "code": "(\"exhaust\", \"failed\", 3, 0), (\"unsafe\", \"failed\", 3, 0),",
        "explanation": "Defines permanent invalid and restricted outcomes."
      },
      {
        "code": "(\"database_exhaust\", \"failed\", 3, 3),",
        "explanation": "Defines repeat database error expectations."
      },
      {
        "code": "])",
        "explanation": "Closes the case list."
      },
      {
        "code": "def test_real_scenario(db, monkeypatch, case, status, attempts, executions):",
        "explanation": "Defines the per-case executable regression."
      }
    ],
    "interview": {
      "question": "How many dispatches should column repair require?",
      "answer": "Two, one rejected draft and one successful repaired draft."
    }
  },
  "step:83": {
    "title": "Observe real execution calls without bypassing their guards",
    "overview": "Wrap the actual read only execution method only to count invocations and check approvals. The wrapper delegates every call to the original M08 executor unchanged.",
    "lines": [
      {
        "code": "seen = []",
        "explanation": "Collects observed approvals."
      },
      {
        "code": "execute = nodes.execute_validated",
        "explanation": "Retains actual executor reference."
      },
      {
        "code": "def observe(path, approval, selected, **opts):",
        "explanation": "Defines an observing wrapper."
      },
      {
        "code": "assert approval.allowed and selected == (\"Customer\",)",
        "explanation": "Asserts allowed approval and fixed selected table."
      },
      {
        "code": "assert validate_sql(approval.sql, selected) == approval",
        "explanation": "Independently checks the exact approval."
      },
      {
        "code": "seen.append(approval)",
        "explanation": "Records actual invocation."
      },
      {
        "code": "return execute(path, approval, selected, **opts)",
        "explanation": "Delegates to the real executor."
      },
      {
        "code": "monkeypatch.setattr(nodes, \"execute_validated\", observe)",
        "explanation": "Installs the observing wrapper."
      }
    ],
    "interview": {
      "question": "Does the execution spy substitute a fake database result?",
      "answer": "No, it calls the actual executor."
    }
  },
  "step:84": {
    "title": "Check observed attempts and real result values",
    "overview": "Run the actual graph with the named provider and verify its observed calls and actual execution count. On repair success, assert the result is exactly 59 customers.",
    "lines": [
      {
        "code": "provider = ScriptedProvider(case)",
        "explanation": "Constructs the deterministic provider."
      },
      {
        "code": "result = run(db, QUESTION, provider)",
        "explanation": "Runs the actual graph."
      },
      {
        "code": "assert (result[\"status\"], result[\"attempts\"], provider.calls, len(seen)) == (status, attempts, attempts, executions)",
        "explanation": "Checks observed calls and execution counts."
      },
      {
        "code": "if status == \"ok\":",
        "explanation": "Checks the successful status."
      },
      {
        "code": "assert result[\"result\"][\"rows\"] == ((59,),)",
        "explanation": "Asserts actual known database rows."
      },
      {
        "code": "else:",
        "explanation": "Handles failure outcomes."
      },
      {
        "code": "assert result[\"reason\"] == \"attempts_exhausted\" and result[\"result\"] is None",
        "explanation": "Verifies exhausted failure without result."
      }
    ],
    "interview": {
      "question": "What is the real successful customer count?",
      "answer": "59."
    }
  },
  "step:85": {
    "title": "Verify every execute follows an approved validation",
    "overview": "Inspect the ordered completed node trace and ensure each execution transition was immediately preceded by successful validation. Check the final safe preview matches observed execution presence.",
    "lines": [
      {
        "code": "trace = result[\"trace\"]",
        "explanation": "Reads the actual trace."
      },
      {
        "code": "for index, event in enumerate(trace):",
        "explanation": "Visits each completed trace event."
      },
      {
        "code": "if event[\"node\"] == \"execute\":",
        "explanation": "Checks every execution event."
      },
      {
        "code": "assert trace[index-1][\"node\"] == \"validate\" and trace[index-1][\"outcome\"] == \"OK\"",
        "explanation": "Requires the immediately preceding approved validation."
      },
      {
        "code": "assert trace[-1][\"node\"] == \"finish\"",
        "explanation": "Requires the final finish event."
      },
      {
        "code": "assert (result[\"last_safe_sql\"] is not None) == bool(executions)",
        "explanation": "Checks safe preview appears only after execution attempt."
      },
      {
        "code": "assert \"InventedColumn\" not in json.dumps(result) and \"Customer.Email\" not in json.dumps(result)",
        "explanation": "Verifies rejected draft text is absent."
      }
    ],
    "interview": {
      "question": "What node must directly precede every execute trace event?",
      "answer": "validate with OK outcome."
    }
  },
  "step:86": {
    "title": "Verify ambiguous and restricted requests cannot execute",
    "overview": "Exercise deterministic clarification, vague periods, unknown metrics and restricted questions. No provider dispatch or guarded SQL execution is permitted until a trusted explicit answer resolves the request.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"q,status\", [(BEST, \"clarification\"), (\"Recent invoice activity?\", \"clarification\"),",
        "explanation": "Defines pending and denied question cases."
      },
      {
        "code": "(\"What is the weather?\", \"clarification\"), (\"Show customer email\", \"failed\")])",
        "explanation": "Adds unknown and restricted input cases."
      },
      {
        "code": "def test_pending_never_executes(db, monkeypatch, q, status):",
        "explanation": "Defines the pending safety regression."
      },
      {
        "code": "monkeypatch.setattr(nodes, \"execute_validated\", lambda *a, **k: pytest.fail(\"pending executed\"))",
        "explanation": "Traps any unexpected execution."
      },
      {
        "code": "provider = ScriptedProvider(\"clean\")",
        "explanation": "Creates a provider that must remain unused."
      },
      {
        "code": "result = run(db, q, provider)",
        "explanation": "Runs the actual graph."
      },
      {
        "code": "assert result[\"status\"] == status and result[\"attempts\"] == provider.calls == 0",
        "explanation": "Asserts zero calls and correct status."
      },
      {
        "code": "assert result[\"last_safe_sql\"] is None and result[\"result\"] is None",
        "explanation": "Asserts no preview or result."
      }
    ],
    "interview": {
      "question": "How many generation attempts are spent for an unresolved known choice?",
      "answer": "Zero."
    }
  },
  "step:87": {
    "title": "Exercise an actual explicit resolved choice",
    "overview": "Resolve the earlier best customer rule with its offered invoice ranking option. Check the real physical selected table and actual five returned rows; invalid choices remain pending.",
    "lines": [
      {
        "code": "def test_explicit_choice(db):",
        "explanation": "Defines a real choice regression."
      },
      {
        "code": "provider = ScriptedProvider(\"resolved\")",
        "explanation": "Uses the prior resolved choice provider."
      },
      {
        "code": "pending = run(db, BEST, provider, choice=\"bad-option\")",
        "explanation": "Submits an unoffered answer."
      },
      {
        "code": "assert pending[\"status\"] == \"clarification\" and provider.calls == 0",
        "explanation": "Checks pending with zero provider calls."
      },
      {
        "code": "result = run(db, BEST, provider, choice=\"top_invoices\")",
        "explanation": "Submits the actual offered choice."
      },
      {
        "code": "assert result[\"status\"] == \"ok\" and provider.calls == result[\"attempts\"] == 1",
        "explanation": "Checks one observed generation and success."
      },
      {
        "code": "assert result[\"selected_tables\"] == [\"Invoice\"]",
        "explanation": "Checks independently linked Invoice selection."
      },
      {
        "code": "assert result[\"result\"][\"row_count\"] == 5",
        "explanation": "Verifies five actual rows."
      }
    ],
    "interview": {
      "question": "Does a valid explicit choice consume a model request itself?",
      "answer": "No; the resolved request then requires one generation."
    }
  },
  "step:88": {
    "title": "Create a provider that records actual grounded retry prompts",
    "overview": "Create a test only provider that captures a copy of each dispatched message and returns an exact scripted reply. Tests can inspect retry data for trust preservation.",
    "lines": [
      {
        "code": "class RecordingProvider:",
        "explanation": "Defines an observational test provider."
      },
      {
        "code": "mode = \"TEST_FIXTURE\"",
        "explanation": "Labels it as a test fixture."
      },
      {
        "code": "def __init__(self, replies):",
        "explanation": "Accepts a finite reply sequence."
      },
      {
        "code": "self.replies = iter(replies)",
        "explanation": "Creates an iterator over replies."
      },
      {
        "code": "self.messages = []",
        "explanation": "Starts message history."
      },
      {
        "code": "def complete(self, messages):",
        "explanation": "Defines the provider call interface."
      },
      {
        "code": "self.messages.append(deepcopy(messages))",
        "explanation": "Copies the exact dispatched messages."
      },
      {
        "code": "return Reply(next(self.replies), None)",
        "explanation": "Returns one real reply record."
      }
    ],
    "interview": {
      "question": "Why copy messages when capturing dispatches?",
      "answer": "To preserve each prompt as actually received."
    }
  },
  "step:89": {
    "title": "Create strict structured draft reply fixtures",
    "overview": "Encode an explicit SQL candidate or a model clarification request using the same prior response shape. The graph must accept only correctly structured data from this provider.",
    "lines": [
      {
        "code": "def reply(sql, clarification=False):",
        "explanation": "Defines a structured reply fixture."
      },
      {
        "code": "return json.dumps(dict(sql=sql, reasoning=\"private_reason\", needs_clarification=clarification,",
        "explanation": "Encodes the candidate, explanation and clarification flag."
      },
      {
        "code": "clarifying_question=\"private_question\" if clarification else None))",
        "explanation": "Supplies a question only for clarification."
      }
    ],
    "interview": {
      "question": "What value must SQL have during requested clarification?",
      "answer": "Null."
    }
  },
  "step:90": {
    "title": "Check sanitized feedback with unchanged prompt context",
    "overview": "Trigger a real column denial followed by database failure and successful repair. Inspect captured requests to confirm the question and schema remain identical while only fixed categories change.",
    "lines": [
      {
        "code": "def test_fixed_feedback_preserves_context(db):",
        "explanation": "Defines the actual retry prompt regression."
      },
      {
        "code": "provider = RecordingProvider([reply(INVENTED), reply(BAD_AGGREGATE), reply(GOOD)])",
        "explanation": "Creates three controlled reply attempts."
      },
      {
        "code": "result = run(db, QUESTION, provider)",
        "explanation": "Runs the actual graph."
      },
      {
        "code": "data = [json.loads(messages[-1][\"content\"]) for messages in provider.messages]",
        "explanation": "Reads captured JSON prompt data."
      },
      {
        "code": "assert result[\"status\"] == \"ok\" and len(data) == 3",
        "explanation": "Verifies successful three-attempt recovery."
      },
      {
        "code": "assert [entry.get(\"repair\", {}).get(\"code\") for entry in data] == [None, \"COLUMN\", \"DATABASE\"]",
        "explanation": "Verifies fixed feedback categories in order."
      },
      {
        "code": "assert all({k: v for k, v in entry.items() if k != \"repair\"} == data[0] for entry in data)",
        "explanation": "Checks every other prompt field is unchanged."
      }
    ],
    "interview": {
      "question": "What feedback appears after the two successive failures?",
      "answer": "COLUMN then DATABASE."
    }
  },
  "step:91": {
    "title": "Check rejected text is absent from all retry messages",
    "overview": "Search the actual captured prompts and report for distinctive rejected and private strings. Sanitized feedback should contain only the fixed category and hint, not raw candidates.",
    "lines": [
      {
        "code": "combined = json.dumps([provider.messages, result])",
        "explanation": "Combines captured prompts and report for checking."
      },
      {
        "code": "for forbidden in (\"InventedColumn\", \"private_alias\", \"private_reason\", \"misuse of aggregate\"):",
        "explanation": "Lists private and raw error markers."
      },
      {
        "code": "assert forbidden not in combined",
        "explanation": "Asserts every marker is absent."
      },
      {
        "code": "assert all(event[\"attempts\"] <= 3 for event in result[\"trace\"])",
        "explanation": "Checks actual cumulative trace counts stay bounded."
      }
    ],
    "interview": {
      "question": "Can a rejected invented column name appear in a retry prompt?",
      "answer": "No; feedback contains a fixed hint, not rejected SQL."
    }
  },
  "step:92": {
    "title": "Charge malformed replies and validate repaired candidates",
    "overview": "Feed a non JSON reply followed by a mutation draft and then a valid query. Both malformed proposals consume attempts, and only the final validated draft executes.",
    "lines": [
      {
        "code": "def test_malformed_and_mutation_repair(db):",
        "explanation": "Defines malformed reply regression."
      },
      {
        "code": "provider = RecordingProvider([\"not json\", reply(\"DELETE FROM Customer\"), reply(GOOD)])",
        "explanation": "Scripts bad JSON, screened mutation and valid candidate."
      },
      {
        "code": "result = run(db, QUESTION, provider)",
        "explanation": "Runs the actual graph."
      },
      {
        "code": "assert result[\"status\"] == \"ok\" and result[\"attempts\"] == 3",
        "explanation": "Checks all dispatches were counted."
      },
      {
        "code": "assert [t[\"outcome\"] for t in result[\"trace\"] if t[\"node\"] == \"generate\"] == [\"DRAFT_INVALID\", \"DRAFT_INVALID\", \"draft\"]",
        "explanation": "Checks exact generation outcomes."
      },
      {
        "code": "assert len([t for t in result[\"trace\"] if t[\"node\"] == \"execute\"]) == 1",
        "explanation": "Checks only one actual execute transition."
      }
    ],
    "interview": {
      "question": "What feedback code covers a malformed structured reply?",
      "answer": "DRAFT_INVALID."
    }
  },
  "step:93": {
    "title": "Stop if the model needs clarification during a retry",
    "overview": "Use an initial invalid draft followed by a structured request for clarification. The run must stop after two attempts without exposing the model supplied question or SQL.",
    "lines": [
      {
        "code": "def test_model_clarification_during_retry(db):",
        "explanation": "Defines retry clarification regression."
      },
      {
        "code": "provider = RecordingProvider([reply(INVENTED), reply(None, True)])",
        "explanation": "Scripts denied draft and pending model reply."
      },
      {
        "code": "result = run(db, QUESTION, provider)",
        "explanation": "Runs the actual loop."
      },
      {
        "code": "assert result[\"status\"] == \"clarification\" and result[\"attempts\"] == 2",
        "explanation": "Asserts pending and two attempts."
      },
      {
        "code": "assert result[\"reason\"] == \"model_clarification\" and result[\"result\"] is None",
        "explanation": "Checks fixed reason and absent result."
      },
      {
        "code": "assert not any(t[\"node\"] == \"execute\" for t in result[\"trace\"])",
        "explanation": "Checks no execution trace."
      },
      {
        "code": "assert \"private_question\" not in json.dumps(result)",
        "explanation": "Checks private model question is not displayed."
      }
    ],
    "interview": {
      "question": "What happens if a later model reply asks for clarification?",
      "answer": "The run terminates pending without execution."
    }
  },
  "step:94": {
    "title": "Verify a smaller trusted generation cap and recursion stop",
    "overview": "Set a smaller allowed attempt ceiling and a real lower LangGraph recursion limit. Both must terminate with the observed attempt count instead of creating a partial successful result.",
    "lines": [
      {
        "code": "def test_lower_limits(db):",
        "explanation": "Defines lower-bound regression."
      },
      {
        "code": "provider = ScriptedProvider(\"exhaust\")",
        "explanation": "Creates the permanently invalid provider."
      },
      {
        "code": "result = run(db, QUESTION, provider, attempt_limit=2)",
        "explanation": "Runs with two credits."
      },
      {
        "code": "assert result[\"reason\"] == \"attempts_exhausted\" and provider.calls == result[\"attempts\"] == 2",
        "explanation": "Checks actual two-call exhaustion."
      },
      {
        "code": "provider = ScriptedProvider(\"clean\")",
        "explanation": "Creates a fresh successful provider."
      },
      {
        "code": "result = run(db, QUESTION, provider, recursion_limit=1)",
        "explanation": "Runs the real graph with one superstep."
      },
      {
        "code": "assert result[\"reason\"] == \"recursion_limit\" and result[\"result\"] is None",
        "explanation": "Checks guarded termination without result."
      },
      {
        "code": "assert result[\"attempts\"] == provider.calls == 0 and result[\"trace\"][-1][\"node\"] == \"guard\"",
        "explanation": "Checks actual zero dispatches and guard trace."
      }
    ],
    "interview": {
      "question": "Which limit protects against unexpected graph cycles?",
      "answer": "The separate LangGraph recursion limit."
    }
  },
  "step:95": {
    "title": "Reject invalid trusted settings before provider dispatch",
    "overview": "Parameterize invalid generation, recursion and timeout configuration values including booleans and nonfinite numbers. They must fail before any provider request or graph side effect occurs.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"options\", [{\"attempt_limit\": 4}, {\"attempt_limit\": 0}, {\"attempt_limit\": True},",
        "explanation": "Defines invalid generation settings."
      },
      {
        "code": "{\"recursion_limit\": 17}, {\"recursion_limit\": 0}, {\"recursion_limit\": True},",
        "explanation": "Defines invalid recursion settings."
      },
      {
        "code": "{\"timeout\": 0}, {\"timeout\": 5.1}, {\"timeout\": float(\"nan\")}, {\"timeout\": True}])",
        "explanation": "Defines invalid query budgets."
      },
      {
        "code": "def test_invalid_bounds(db, options):",
        "explanation": "Defines the trusted option regression."
      },
      {
        "code": "provider = ScriptedProvider(\"clean\")",
        "explanation": "Creates an unused provider."
      },
      {
        "code": "with pytest.raises(ValueError):",
        "explanation": "Requires a controlled input error."
      },
      {
        "code": "run(db, QUESTION, provider, **options)",
        "explanation": "Invokes with invalid trusted settings."
      },
      {
        "code": "assert provider.calls == 0",
        "explanation": "Verifies no provider dispatch."
      }
    ],
    "interview": {
      "question": "Can True be used as an integer attempt limit?",
      "answer": "No; the input must be an exact integer."
    }
  },
  "step:96": {
    "title": "Verify the independent dispatch counter directly",
    "overview": "Exercise the provider wrapper separately from graph routing. Even a direct extra request after consuming its allowed credit must be denied before reaching the test provider.",
    "lines": [
      {
        "code": "def test_independent_dispatch_limit():",
        "explanation": "Defines direct budget regression."
      },
      {
        "code": "provider = RecordingProvider([reply(GOOD)] * 4)",
        "explanation": "Creates four available replies."
      },
      {
        "code": "budget = Budget(provider, 3)",
        "explanation": "Sets the independent cap at three."
      },
      {
        "code": "for _ in range(3):",
        "explanation": "Dispatches three requests."
      },
      {
        "code": "budget.complete([])",
        "explanation": "Consumes the authorized credits."
      },
      {
        "code": "with pytest.raises(RuntimeError):",
        "explanation": "Requires an extra dispatch to fail."
      },
      {
        "code": "budget.complete([])",
        "explanation": "Attempts a fourth dispatch."
      },
      {
        "code": "assert len(provider.messages) == budget.calls == 3",
        "explanation": "Checks actual provider requests remain three."
      }
    ],
    "interview": {
      "question": "Why test the provider wrapper without LangGraph?",
      "answer": "It independently protects against accidental extra generation transitions."
    }
  },
  "step:97": {
    "title": "Verify redacted last safe preview when database repairs exhaust",
    "overview": "Repeat a real aggregate error until all attempts fail and check the final safe preview. Then submit a validated literal and generated alias to test redaction independently.",
    "lines": [
      {
        "code": "def test_last_safe_preview(db):",
        "explanation": "Defines safe failure preview regression."
      },
      {
        "code": "provider = ScriptedProvider(\"database_exhaust\")",
        "explanation": "Creates repeated real DB failure fixture."
      },
      {
        "code": "result = run(db, QUESTION, provider)",
        "explanation": "Runs the actual graph."
      },
      {
        "code": "assert result[\"last_safe_attempt\"] == 3 and result[\"last_feedback\"] == \"DATABASE\"",
        "explanation": "Checks last attempted approved query and error."
      },
      {
        "code": "assert \"SUM(SUM\" in result[\"last_safe_sql\"] and \"private_alias\" not in result[\"last_safe_sql\"]",
        "explanation": "Checks approved expression remains but private alias is gone."
      },
      {
        "code": "approved = validate_sql(\"SELECT Customer.Country AS private_marker FROM Customer WHERE Customer.Country = 'private_value'\", (\"Customer\",))",
        "explanation": "Validates a query with arbitrary literal and alias."
      },
      {
        "code": "assert approved.allowed",
        "explanation": "Confirms the query is approved."
      },
      {
        "code": "assert \"private_marker\" not in safe_preview(approved) and \"private_value\" not in safe_preview(approved)",
        "explanation": "Checks redaction of model-chosen text."
      }
    ],
    "interview": {
      "question": "Is the final preview the raw failed SQL?",
      "answer": "No; it is a redacted representation of the last approved execution attempt."
    }
  },
  "step:98": {
    "title": "Verify nonrepairable database guards stop immediately",
    "overview": "Simulate a runtime authorization failure only at the controlled executor boundary. Ensure the graph does not retry this trust failure and never publishes database columns or rows.",
    "lines": [
      {
        "code": "def test_runtime_denial_is_terminal(db, monkeypatch):",
        "explanation": "Defines a controlled runtime denial regression."
      },
      {
        "code": "monkeypatch.setattr(nodes, \"execute_validated\", lambda *a, **k: Execution(\"denied\", \"ACCESS\", \"private_db_error\", 0))",
        "explanation": "Injects an authorization failure only for this test."
      },
      {
        "code": "provider = ScriptedProvider(\"clean\")",
        "explanation": "Creates a scripted candidate."
      },
      {
        "code": "result = run(db, QUESTION, provider)",
        "explanation": "Runs the graph with the fault."
      },
      {
        "code": "assert result[\"status\"] == \"failed\" and result[\"reason\"] == \"ACCESS\"",
        "explanation": "Checks terminal safe access code."
      },
      {
        "code": "assert provider.calls == 1 and result[\"result\"] is None",
        "explanation": "Checks exactly one provider call and no result."
      },
      {
        "code": "assert \"private_db_error\" not in json.dumps(result)",
        "explanation": "Checks the raw simulated error is absent."
      }
    ],
    "interview": {
      "question": "Should a database authorizer denial be retried with a looser policy?",
      "answer": "No; this is a terminal runtime trust failure."
    }
  },
  "step:99": {
    "title": "Inspect the compiled graph's actual execution edge",
    "overview": "Build the genuine compiled StateGraph and inspect the configured transition mapping. Assert that execute can only be entered through validate and the runtime exposes graph execution.",
    "lines": [
      {
        "code": "def test_compiled_graph(db):",
        "explanation": "Defines the compiled graph regression."
      },
      {
        "code": "graph = build_graph(nodes.Nodes(db, Budget(ScriptedProvider(\"clean\"), 3), None, 5.0))",
        "explanation": "Compiles the actual LangGraph object."
      },
      {
        "code": "assert [node for node, targets in EDGES.items() if \"execute\" in targets] == [\"validate\"]",
        "explanation": "Checks the only declared execution entry."
      },
      {
        "code": "assert {\"clarify\", \"select\", \"generate\", \"validate\", \"execute\", \"finish\"} <= set(graph.get_graph().nodes)",
        "explanation": "Checks actual runtime graph node names."
      }
    ],
    "interview": {
      "question": "Which edge map entry admits execute?",
      "answer": "The validate node only."
    }
  },
  "step:100": {
    "title": "Report a provider exception without leaking raw text",
    "overview": "Create a provider that raises an arbitrary private exception after dispatch. Verify that the graph accounts for the failed generation and returns a controlled terminal error.",
    "lines": [
      {
        "code": "def test_provider_failure(db):",
        "explanation": "Defines provider failure regression."
      },
      {
        "code": "class Broken:",
        "explanation": "Defines a failing trusted test provider."
      },
      {
        "code": "def complete(self, messages):",
        "explanation": "Defines its dispatch method."
      },
      {
        "code": "raise RuntimeError(\"private_provider_error\")",
        "explanation": "Raises a distinctive private error."
      },
      {
        "code": "result = run(db, QUESTION, Broken())",
        "explanation": "Runs the actual graph."
      },
      {
        "code": "assert (result[\"status\"], result[\"reason\"], result[\"attempts\"]) == (\"failed\", \"provider_error\", 1)",
        "explanation": "Asserts failure and one dispatched attempt."
      },
      {
        "code": "assert \"private_provider_error\" not in json.dumps(result) and result[\"result\"] is None",
        "explanation": "Asserts the private exception and result are absent."
      }
    ],
    "interview": {
      "question": "Does a provider exception erase the dispatched attempt?",
      "answer": "No, the budget was charged before the call."
    }
  },
  "step:101": {
    "title": "Repair an actual interrupted expensive query",
    "overview": "Run a heavy authorized Track aggregate with a shortened real SQLite deadline, then repair using the actual known track count candidate. Check monotonic attempts and runtime outcomes.",
    "lines": [
      {
        "code": "def test_actual_timeout_repair(db):",
        "explanation": "Defines the real timeout repair test."
      },
      {
        "code": "heavy = \"SELECT COUNT(a.TrackId) FROM Track a JOIN Track b ON a.TrackId >= b.TrackId JOIN Track c ON c.TrackId >= b.TrackId\"",
        "explanation": "Defines a costly permitted aggregate."
      },
      {
        "code": "provider = RecordingProvider([reply(heavy), reply(CASES[\"Q02\"][1])])",
        "explanation": "Scripts it followed by the known good query."
      },
      {
        "code": "result = run(db, CASES[\"Q02\"][0], provider, timeout=0.2)",
        "explanation": "Runs with a shortened actual query deadline."
      },
      {
        "code": "assert result[\"status\"] == \"ok\" and result[\"result\"][\"rows\"] == ((3503,),)",
        "explanation": "Checks the real track count after repair."
      },
      {
        "code": "assert [t[\"outcome\"] for t in result[\"trace\"] if t[\"node\"] == \"execute\"] == [\"TIMEOUT\", \"OK\"]",
        "explanation": "Checks timeout followed by successful execution."
      },
      {
        "code": "assert json.loads(provider.messages[1][-1][\"content\"])[\"repair\"][\"code\"] == \"TIMEOUT\"",
        "explanation": "Checks sanitized timeout feedback."
      }
    ],
    "interview": {
      "question": "Why can a query returning one row still time out?",
      "answer": "Its joins can process many intermediate rows."
    }
  },
  "step:102": {
    "title": "Retain an earlier safe preview during subsequent rejected drafts",
    "overview": "Start with an approved query that fails in SQLite, followed by two rejected drafts. The final failure must retain only the last attempted approved redacted SQL preview.",
    "lines": [
      {
        "code": "def test_last_safe_retained_across_denials(db):",
        "explanation": "Defines prior-safe-preview regression."
      },
      {
        "code": "provider = RecordingProvider([reply(BAD_AGGREGATE), reply(INVENTED), reply(INVENTED)])",
        "explanation": "Scripts approved DB failure and two denials."
      },
      {
        "code": "result = run(db, QUESTION, provider)",
        "explanation": "Runs the actual graph."
      },
      {
        "code": "assert result[\"status\"] == \"failed\" and result[\"last_safe_attempt\"] == 1",
        "explanation": "Checks failure retains execution attempt one."
      },
      {
        "code": "assert result[\"last_feedback\"] == \"COLUMN\" and \"SUM(SUM\" in result[\"last_safe_sql\"]",
        "explanation": "Checks final denial category and earlier redacted SQL."
      },
      {
        "code": "assert result[\"result\"] is None and \"InventedColumn\" not in json.dumps(result)",
        "explanation": "Checks no partial result or rejected draft."
      }
    ],
    "interview": {
      "question": "Which attempted query is shown after later drafts are denied?",
      "answer": "The most recent approved execution attempt, not the final rejected draft."
    }
  },
  "step:103": {
    "title": "Run all earlier generator fixtures through the graph",
    "overview": "Parameterize the actual earlier questions and use their existing model fixture provider. Every successful graph execution must independently validate SQL and return real bounded Chinook rows.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"key\", sorted(CASES))",
        "explanation": "Parameterizes all original generation cases."
      },
      {
        "code": "def test_previous_generator(db, key):",
        "explanation": "Defines actual prior integration regression."
      },
      {
        "code": "question = CASES[key][0]",
        "explanation": "Reads the genuine earlier question."
      },
      {
        "code": "result = run(db, question, FixtureClient())",
        "explanation": "Runs the real graph using the earlier provider."
      },
      {
        "code": "assert result[\"status\"] == \"ok\" and result[\"attempts\"] == 1",
        "explanation": "Checks success after one dispatch."
      },
      {
        "code": "assert 0 < result[\"result\"][\"row_count\"] <= 200",
        "explanation": "Verifies actual bounded returned rows."
      }
    ],
    "interview": {
      "question": "How many earlier generation fixtures are exercised?",
      "answer": "Ten."
    }
  },
  "step:104": {
    "title": "Run each offered clarification option through the guarded graph",
    "overview": "Parameterize every known ambiguity and its actual offered choice. Use the earlier resolved provider so all ten completed choice paths link schema, validate and run real SQL.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"rule,option\", [(r, o) for r in RULES for o in r.options])",
        "explanation": "Parameterizes the actual earlier offered options."
      },
      {
        "code": "def test_previous_clarification(db, rule, option):",
        "explanation": "Defines resolved-clarification integration regression."
      },
      {
        "code": "result = run(db, rule.examples[0], ResolvedFixture(), choice=option.id)",
        "explanation": "Runs the earlier question with a real offered choice."
      },
      {
        "code": "assert result[\"status\"] == \"ok\" and result[\"attempts\"] == 1",
        "explanation": "Checks actual successful execution in one call."
      },
      {
        "code": "assert result[\"trace\"][0][\"outcome\"] == \"resolved\"",
        "explanation": "Confirms explicit resolution in the trace."
      },
      {
        "code": "assert 0 < result[\"result\"][\"row_count\"] <= 200",
        "explanation": "Checks bounded real result rows."
      }
    ],
    "interview": {
      "question": "How many explicit earlier clarification choices are exercised?",
      "answer": "Ten actual options."
    }
  },
  "step:105": {
    "title": "Inspect the completed project directory",
    "overview": "Inspect the authored graph package and regression tests before installing. The separate feedback and budget modules make the workflow boundaries independently readable and reusable.",
    "lines": [
      {
        "code": "ls",
        "explanation": "Lists the application directory."
      }
    ],
    "interview": {
      "question": "Where are the transition functions kept?",
      "answer": "src/sql_correction/nodes.py."
    }
  },
  "step:106": {
    "title": "Inspect the pinned project configuration",
    "overview": "Review the actual dependency declarations and source paths before installation. LangGraph compiles the workflow while the earlier local packages retain their original safety responsibilities.",
    "lines": [
      {
        "code": "cat pyproject.toml",
        "explanation": "Prints the authored package configuration."
      }
    ],
    "interview": {
      "question": "What version of LangGraph is pinned?",
      "answer": "0.6.11, matching Day 03."
    }
  },
  "step:107": {
    "title": "Find actual source and test files",
    "overview": "Review the source tree before installing. The graph runner and CLI are separate from scenario providers, controlled feedback, state and the executable regression suite.",
    "lines": [
      {
        "code": "find src tests -type f -name '*.py' | sort",
        "explanation": "Finds the actual authored Python files."
      }
    ],
    "interview": {
      "question": "Where is the independent attempt counter defined?",
      "answer": "src/sql_correction/budget.py."
    }
  },
  "step:108": {
    "title": "Generate a reproducible dependency lockfile",
    "overview": "Resolve the graph framework and local package dependency metadata into a generated lockfile. The exact lock is committed separately rather than typed during source lessons.",
    "lines": [
      {
        "code": "uv lock --python 3.12",
        "explanation": "Generates the dependency lockfile."
      }
    ],
    "interview": {
      "question": "Why do we commit uv.lock separately?",
      "answer": "It is generated by the package resolver."
    }
  },
  "step:109": {
    "title": "Install the real locked implementation",
    "overview": "Install the exact graph runtime and previous SQL packages into the local environment. The CLI examples then invoke this installed entry point outside the source tree.",
    "lines": [
      {
        "code": "uv sync --locked --python 3.12",
        "explanation": "Installs the locked application."
      }
    ],
    "interview": {
      "question": "Do the examples run through an installed Python console script?",
      "answer": "Yes, sql-correction."
    }
  },
  "step:110": {
    "title": "Initialize the actual Chinook database",
    "overview": "Initialize the pinned local database using the earlier real fixture command. The graph will read this database through the approved schema and read only executor.",
    "lines": [
      {
        "code": "uv run --locked chinook-gold init chinook.db",
        "explanation": "Creates the trusted local fixture."
      }
    ],
    "interview": {
      "question": "Which operation creates the fixture database?",
      "answer": "The explicit chinook-gold init setup command."
    }
  },
  "step:111": {
    "title": "Execute a correct first draft",
    "overview": "Start with a correctly grounded customer count draft. The actual graph links schema, validates the query and produces a real Chinook result on the first generation.",
    "lines": [
      {
        "code": "uv run --locked sql-correction chinook.db 'How many registered customers?' --case clean",
        "explanation": "Runs the first attempt success scenario."
      }
    ],
    "interview": {
      "question": "How many customers does this fixture contain?",
      "answer": "59."
    }
  },
  "step:112": {
    "title": "Repair an invented column through validation",
    "overview": "Start with a scripted draft containing an invented column. The validator refuses it, generation receives the fixed column hint, and a separately validated repair returns real rows.",
    "lines": [
      {
        "code": "uv run --locked sql-correction chinook.db 'How many registered customers?' --case column_repair",
        "explanation": "Runs the column denial and repair path."
      }
    ],
    "interview": {
      "question": "Was the first rejected column query executed?",
      "answer": "No; only the repaired approved query ran."
    }
  },
  "step:113": {
    "title": "Repair a real SQLite execution error",
    "overview": "Start with an AST approved nested aggregate that SQLite rejects at runtime. Feed back the fixed database error category and obtain a fresh validated successful draft.",
    "lines": [
      {
        "code": "uv run --locked sql-correction chinook.db 'How many registered customers?' --case database_repair",
        "explanation": "Runs the actual database-error repair path."
      }
    ],
    "interview": {
      "question": "Why was the first approved nested aggregate unsuccessful?",
      "answer": "SQLite rejected its aggregate semantics."
    }
  },
  "step:114": {
    "title": "Succeed on the final allowed attempt",
    "overview": "Exercise both a validation denial and a real database error before succeeding on the third generation. The trace records each completed transition and actual dispatch count.",
    "lines": [
      {
        "code": "uv run --locked sql-correction chinook.db 'How many registered customers?' --case last_allowed",
        "explanation": "Runs a success using all three allowed attempts."
      }
    ],
    "interview": {
      "question": "How many model dispatches remain after the third attempt?",
      "answer": "Zero."
    }
  },
  "step:115": {
    "title": "Terminate three permanently invalid drafts",
    "overview": "Provide three candidates containing an invented column. Each draft is denied by the actual validator; the run terminates without database execution or a displayable rejected query.",
    "lines": [
      {
        "code": "uv run --locked sql-correction chinook.db 'How many registered customers?' --case exhaust",
        "explanation": "Runs permanent invalid draft exhaustion."
      }
    ],
    "interview": {
      "question": "What safe SQL preview exists when every draft was denied?",
      "answer": "None; no approved statement was attempted."
    }
  },
  "step:116": {
    "title": "Retain redacted last approved SQL after exhaustion",
    "overview": "Provide three AST approved but invalid nested aggregates and let SQLite reject each. Inspect the final controlled failure and the redacted preview from the last attempted approval.",
    "lines": [
      {
        "code": "uv run --locked sql-correction chinook.db 'How many registered customers?' --case database_exhaust",
        "explanation": "Runs permanent runtime error exhaustion."
      }
    ],
    "interview": {
      "question": "Why is the final last_safe_sql not the exact executable SQL?",
      "answer": "Literals and generated names are redacted for display."
    }
  },
  "step:117": {
    "title": "Stop a known ambiguous question before generation",
    "overview": "Ask the known ambiguous best customer question without selecting a metric. The existing clarification rule returns real offered choices; no model call or SQL execution occurs.",
    "lines": [
      {
        "code": "uv run --locked sql-correction chinook.db 'Who are our best customers?' --case resolved",
        "explanation": "Runs the pending deterministic clarification path."
      }
    ],
    "interview": {
      "question": "What must the caller supply before this question can progress?",
      "answer": "One of the offered metric choice IDs."
    }
  },
  "step:118": {
    "title": "Execute an explicitly clarified metric",
    "overview": "Choose the actual earlier invoice ranking option. The graph resolves the question, links only the required table and executes the guarded draft against the official fixture.",
    "lines": [
      {
        "code": "uv run --locked sql-correction chinook.db 'Who are our best customers?' --case resolved --choice top_invoices",
        "explanation": "Runs the explicit clarification resolution path."
      }
    ],
    "interview": {
      "question": "Which table is selected for top customers by invoice count?",
      "answer": "Invoice."
    }
  },
  "step:119": {
    "title": "Run the actual graph regression suite",
    "overview": "Run the actual LangGraph and SQLite tests, including observed provider dispatches, exact approval checks, real timeout repair, clarification stops, prompt redaction and unchanged fixture bytes.",
    "lines": [
      {
        "code": "uv run --locked pytest -q",
        "explanation": "Runs the actual pytest suite."
      }
    ],
    "interview": {
      "question": "What are the tests verifying beyond scripted replies?",
      "answer": "Actual graph transitions, database reads, validation, resource limits and observed provider calls."
    }
  },
  "step:120": {
    "title": "Your finished bounded SQL correction workflow",
    "overview": "Inspect actual installed command results for first attempt success, validator and database repair, three attempt exhaustion, safe SQL preview and clarification outcomes. Recorded execution timings vary.",
    "lines": [],
    "interview": {
      "question": "Does a successful execution prove the generated query answers the question correctly?",
      "answer": "No. Semantic accuracy requires an independent evaluation; these fixtures verify mechanics and known results."
    }
  },
  "step:121": {
    "title": "Learning and confidence checklist",
    "overview": "Review controlled state, the fixed schema, actual graph edges, independently charged attempts and safe retry guidance. Check only the skills you can explain and reproduce independently.",
    "lines": [],
    "interview": {
      "question": "Why keep both a generation ceiling and a recursion guard?",
      "answer": "The generation ceiling bounds provider calls; the separate recursion guard bounds unexpected graph transitions."
    },
    "review": true
  },
  "intro": {
    "title": "Introduction — bounded repair without bypassing SQL safety",
    "intro": "Build a real LangGraph workflow for an analytics agent that repairs failed SQL safely. Resolve ambiguity before generation, link the trusted schema once, generate a typed SQL draft, validate every candidate and execute only approved SQL through the earlier read-only executor. Feed fixed sanitized failure guidance into the next generation, stop after at most three attempts and report actual outcomes without exposing rejected SQL.",
    "sections": [
      {
        "title": "Why self-correct?",
        "text": "A generated SQL statement can reference a nonexistent field or contain database-invalid expressions. The graph can request a corrected draft without weakening the selected schema or trusting a model to execute SQL."
      },
      {
        "title": "Before writing code",
        "text": "Complete Day 04 schema linking, generation, clarification, validation and execution (D04-M04–M08), and understand D03-M09's bounded LangGraph patterns. Use Python 3.12, uv 0.13.15, LangGraph 0.6.11 and Bash/Git Bash. Run with the trusted official local Chinook database and required SQLite configuration. The browser is a static learning replay; real graph and database execution happen locally. Fixture providers do not perform live inference; optional local Ollama mode is not live-model verified."
      },
      {
        "title": "Learning roadmap",
        "text": "Install the actual graph framework and prior SQL packages. → Define typed graph state, attempt budget and redacted feedback. → Resolve known clarification and select a fixed trusted schema. → Generate, validate, execute and route bounded repairs. → Compile explicit LangGraph transitions and expose the CLI. → Verify actual graph paths, timeout repair, exhaustion and unchanged data."
      },
      {
        "title": "Quick check",
        "text": "Why must every new SQL draft pass the validator even after a previous attempt was approved?"
      }
    ],
    "interview": {
      "question": "What makes a SQL correction graph different from an unbounded retry loop?",
      "answer": "The graph has explicit permitted transitions, a trusted attempt budget, a recursion guard and independent validation before every execution."
    }
  }
};
