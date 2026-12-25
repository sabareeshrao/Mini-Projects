window.MINI_MENTOR = {
  "step:1": {
    "title": "Locate the repository workspace",
    "overview": "Start inside the existing repository so the new validator can reuse the exact schema linking policy. It will validate SQL text without opening a database connection.",
    "lines": [
      {
        "code": "pwd",
        "explanation": "Prints the current working directory."
      }
    ],
    "interview": {
      "question": "Why start at the repository root?",
      "answer": "The dependency paths point to previous mini-projects."
    }
  },
  "step:2": {
    "title": "Create the independent validator application",
    "overview": "Create a separate application directory for deterministic SQL validation before execution. Keep the earlier generation and clarification packages intact and import their interfaces through local dependencies.",
    "lines": [
      {
        "code": "mkdir -p ai-d04-m07-sql-ast-and-data-access-validator/project",
        "explanation": "Creates the independent application directory."
      }
    ],
    "interview": {
      "question": "Does the validator replace the SQL generator?",
      "answer": "No. It checks the draft produced by the generator."
    }
  },
  "step:3": {
    "title": "Enter the new application",
    "overview": "Enter the validator directory so subsequent source creation and installation commands operate on this new package alone. Later checks use the installed command from this location.",
    "lines": [
      {
        "code": "cd ai-d04-m07-sql-ast-and-data-access-validator/project",
        "explanation": "Changes the current working directory."
      }
    ],
    "interview": {
      "question": "Where will uv create its environment?",
      "answer": "Inside this project's directory."
    }
  },
  "step:4": {
    "title": "Confirm the Python release",
    "overview": "Check the same Python release used in earlier projects. The new parser, scope resolver and tests run with this version in a local virtual environment.",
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
    "title": "Confirm the package manager",
    "overview": "Check the tested package manager before declaring dependencies. The SQLGlot parser and earlier packages will be installed from the new project's pinned dependency resolution.",
    "lines": [
      {
        "code": "uv --version",
        "explanation": "Prints the installed uv version."
      }
    ],
    "interview": {
      "question": "What does a dependency lockfile record?",
      "answer": "The concrete versions and sources used by the environment."
    }
  },
  "step:6": {
    "title": "Create the validator source directory",
    "overview": "Create the source folder for the importable package. Keep the AST policy, scope resolver and application contract separate to make each stage easier to understand.",
    "lines": [
      {
        "code": "mkdir -p src/sql_validator",
        "explanation": "Creates the source package directory."
      }
    ],
    "interview": {
      "question": "Why separate AST shape checks and scope resolution?",
      "answer": "One checks syntax structure; the other determines which data a reference can access."
    }
  },
  "step:7": {
    "title": "Create the regression test directory",
    "overview": "Create a test folder to check valid drafts and prohibited statements. The suite will exercise the true parser, previous generated drafts and the absence of execution.",
    "lines": [
      {
        "code": "mkdir -p tests",
        "explanation": "Creates the test folder."
      }
    ],
    "interview": {
      "question": "What is a regression test?",
      "answer": "An automated check that a verified behavior remains correct."
    }
  },
  "file:pyproject.toml": {
    "title": "Create package configuration",
    "overview": "Start with an empty package configuration before declaring the parser and local dependencies. This independent install will expose a deterministic validator through an installed console command.",
    "lines": [
      {
        "code": "touch pyproject.toml",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "Which file describes the Python package?",
      "answer": "pyproject.toml."
    }
  },
  "step:9": {
    "title": "Pin the package build backend",
    "overview": "Use the established setuptools backend to build the new package. Pin its version so learners and continuous integration install the package using the tested build configuration.",
    "lines": [
      {
        "code": "[build-system]",
        "explanation": "Starts the build settings."
      },
      {
        "code": "requires = [\"setuptools==80.9.0\"]",
        "explanation": "Pins the tested setuptools version."
      },
      {
        "code": "build-backend = \"setuptools.build_meta\"",
        "explanation": "Selects the package build backend."
      }
    ],
    "interview": {
      "question": "Which backend builds the installable package?",
      "answer": "setuptools.build_meta."
    }
  },
  "step:10": {
    "title": "Declare the pinned AST parser and prior interfaces",
    "overview": "Name the validator distribution and install SQLGlot's SQLite parser plus the actual previous clarification, generation and linking packages. No external inference or database service is needed.",
    "lines": [
      {
        "code": "[project]",
        "explanation": "Starts project metadata."
      },
      {
        "code": "name = \"sql-validator\"",
        "explanation": "Names the new distribution."
      },
      {
        "code": "version = \"0.1.0\"",
        "explanation": "Defines the first public version."
      },
      {
        "code": "requires-python = \">=3.12,<3.13\"",
        "explanation": "Requires Python 3.12."
      },
      {
        "code": "dependencies = [",
        "explanation": "Starts runtime dependencies."
      },
      {
        "code": "\"sqlglot==28.5.0\", \"schema-link==0.1.0\", \"sql-draft==0.1.0\",",
        "explanation": "Pins the parser and real linker and generator."
      },
      {
        "code": "\"sql-clarify==0.1.0\",",
        "explanation": "Pins the actual clarification package."
      },
      {
        "code": "]",
        "explanation": "Closes the dependency array."
      }
    ],
    "interview": {
      "question": "What new library parses SQL into an AST?",
      "answer": "SQLGlot 28.5.0."
    }
  },
  "step:11": {
    "title": "Locate the actual earlier SQL packages",
    "overview": "Map each previously completed dependency to its repository directory. Installing these packages rather than copying their code preserves the original schema policy and generated draft interfaces.",
    "lines": [
      {
        "code": "[tool.uv.sources]",
        "explanation": "Starts local dependency mappings."
      },
      {
        "code": "schema-link = { path = \"../../ai-d04-m04-schema-linking/project\" }",
        "explanation": "Locates the installed schema linker."
      },
      {
        "code": "sql-draft = { path = \"../../ai-d04-m05-text-to-sql-generator/project\" }",
        "explanation": "Locates the actual generation package."
      },
      {
        "code": "sql-clarify = { path = \"../../ai-d04-m06-ambiguous-question-clarification/project\" }",
        "explanation": "Locates the clarification state machine."
      },
      {
        "code": "business-glossary = { path = \"../../ai-d04-m03-business-glossary/project\" }",
        "explanation": "Locates the business glossary dependency."
      },
      {
        "code": "chinook-gold = { path = \"../../ai-d04-m02-chinook-gold-dataset/project\" }",
        "explanation": "Locates the pinned dataset dependency."
      }
    ],
    "interview": {
      "question": "Why resolve schema-link through a local path?",
      "answer": "It reuses the real canonical allowlist rather than maintaining a separate policy."
    }
  },
  "step:12": {
    "title": "Resolve transitive dependencies consistently",
    "overview": "Complete the repository source mappings so the prior package graph installs correctly. These dependencies supply the established read only connector, typed output contract and provider messages.",
    "lines": [
      {
        "code": "store-sql = { path = \"../../ai-d04-m01-sql-query-fundamentals/project\" }",
        "explanation": "Locates the previous SQLite package."
      },
      {
        "code": "structured-output-generator = { path = \"../../ai-d01-m02-structured-output-generator/project\" }",
        "explanation": "Locates the earlier structured response package."
      },
      {
        "code": "prompt-controls = { path = \"../../ai-d01-m26-model-messages-and-prompts/project\" }",
        "explanation": "Locates the provider message contract."
      }
    ],
    "interview": {
      "question": "What is a transitive dependency?",
      "answer": "A package required by another package you directly depend on."
    }
  },
  "step:13": {
    "title": "Register the validation console command",
    "overview": "Expose a single installed command that takes SQL text and optional trusted table selection. Configure source discovery and pin the test runner in the development group.",
    "lines": [
      {
        "code": "[project.scripts]",
        "explanation": "Starts installed command mappings."
      },
      {
        "code": "sql-validator = \"sql_validator.cli:main\"",
        "explanation": "Registers the CLI function."
      },
      {
        "code": "[tool.setuptools.packages.find]",
        "explanation": "Starts package discovery settings."
      },
      {
        "code": "where = [\"src\"]",
        "explanation": "Finds packages beneath src."
      },
      {
        "code": "[dependency-groups]",
        "explanation": "Starts development dependency groups."
      },
      {
        "code": "dev = [\"pytest==8.3.5\"]",
        "explanation": "Pins the test framework."
      }
    ],
    "interview": {
      "question": "Which function does sql-validator invoke?",
      "answer": "sql_validator.cli.main."
    }
  },
  "file:src/sql_validator/__init__.py": {
    "title": "Create the package initializer",
    "overview": "Create an empty package initializer before adding its version. Subsequent projects will import the validator's public contract from its own small source tree and installation.",
    "lines": [
      {
        "code": "touch src/sql_validator/__init__.py",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "Why does this application have its own package name?",
      "answer": "It is a separate deterministic authorization stage."
    }
  },
  "step:15": {
    "title": "Expose the version",
    "overview": "Name the first version of the validator so later integrations can depend on the exact validated interface. The installed distribution and module version will match.",
    "lines": [
      {
        "code": "__version__ = \"0.1.0\"",
        "explanation": "Declares the module version."
      }
    ],
    "interview": {
      "question": "What is the module version?",
      "answer": "0.1.0."
    }
  },
  "file:src/sql_validator/policy.py": {
    "title": "Create the deterministic access policy",
    "overview": "Declare the policy independently from the parser so each rejected SQL operation has a clear reason. Reuse the canonical authorized Chinook columns from schema linking.",
    "lines": [
      {
        "code": "touch src/sql_validator/policy.py",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "Which earlier project defines the allowed tables and columns?",
      "answer": "D04-M04 schema linking."
    }
  },
  "step:17": {
    "title": "Import the canonical allowlist",
    "overview": "Import the earlier project's explicit data policy instead of trusting model supplied schema. A small result bound and structural limits will make the accepted SQL subset inspectable.",
    "lines": [
      {
        "code": "from schema_link.policy import ALLOWED",
        "explanation": "Imports the existing actual table and column allowlist."
      },
      {
        "code": "MAX_SQL_BYTES = 8192",
        "explanation": "Bounds SQL input bytes."
      },
      {
        "code": "MAX_NODES = 600",
        "explanation": "Bounds the number of AST nodes."
      },
      {
        "code": "MAX_DEPTH = 40",
        "explanation": "Bounds tree nesting."
      },
      {
        "code": "MAX_LIMIT = 200",
        "explanation": "Caps outer returned rows."
      },
      {
        "code": "MAX_OFFSET = 10_000",
        "explanation": "Bounds explicit offsets."
      }
    ],
    "interview": {
      "question": "Why must policy come from trusted application code?",
      "answer": "A model or user supplied SQL string cannot grant new data permissions."
    }
  },
  "step:18": {
    "title": "Define sanitized validation errors",
    "overview": "Create a controlled internal exception with a stable code and safe message. Parser exceptions can contain raw SQL, so they will not be copied into user facing errors.",
    "lines": [
      {
        "code": "class Denied(ValueError):",
        "explanation": "Defines a controlled policy rejection."
      },
      {
        "code": "def __init__(self, code: str, message: str):",
        "explanation": "Accepts a stable code and safe message."
      },
      {
        "code": "super().__init__(message)",
        "explanation": "Stores the controlled message."
      },
      {
        "code": "self.code = code",
        "explanation": "Records the error category."
      }
    ],
    "interview": {
      "question": "Why return a controlled error code?",
      "answer": "It supports deterministic handling without leaking parser details."
    }
  },
  "step:19": {
    "title": "Build a bounded trusted schema map",
    "overview": "Use lowercase identifiers for SQLite's case insensitive naming. The caller may narrow the existing table policy for a linked request, but cannot introduce a new table.",
    "lines": [
      {
        "code": "def allowed_schema(selected: tuple[str, ...] | None) -> dict[str, frozenset[str]]:",
        "explanation": "Defines the trusted schema constructor."
      },
      {
        "code": "base = {table.lower(): frozenset(c.lower() for c in cols) for table, cols in ALLOWED.items()}",
        "explanation": "Normalizes existing table and column names."
      },
      {
        "code": "if selected is None:",
        "explanation": "Recognizes the default policy."
      },
      {
        "code": "return base",
        "explanation": "Returns all canonical allowed data."
      },
      {
        "code": "if not isinstance(selected, tuple) or len(selected) > len(base) or not all(isinstance(t, str) for t in selected):",
        "explanation": "Checks a narrowed table selection is typed."
      },
      {
        "code": "raise Denied(\"POLICY\", \"Use trusted table names from schema linking.\")",
        "explanation": "Rejects malformed trusted policy input."
      },
      {
        "code": "names = tuple(name.lower() for name in selected)",
        "explanation": "Normalizes selected table names."
      }
    ],
    "interview": {
      "question": "What happens when the selected table list is omitted?",
      "answer": "The canonical five-table allowlist is used."
    }
  },
  "step:20": {
    "title": "Reject policy expansion and duplicates",
    "overview": "Finish constructing the selected schema by checking every table against the canonical mapping. An empty explicit selection permits no physical table reads, while duplicate names are rejected.",
    "lines": [
      {
        "code": "if len(set(names)) != len(names) or not set(names) <= base.keys():",
        "explanation": "Checks uniqueness and canonical membership."
      },
      {
        "code": "raise Denied(\"POLICY\", \"Select only distinct authorized tables.\")",
        "explanation": "Rejects expansion beyond authorized tables."
      },
      {
        "code": "return {name: base[name] for name in names}",
        "explanation": "Returns only the requested trusted subset."
      }
    ],
    "interview": {
      "question": "Can selected tables add Employee to the policy?",
      "answer": "No; every selected name must already exist in the canonical allowlist."
    }
  },
  "file:src/sql_validator/contract.py": {
    "title": "Create the validation result contract",
    "overview": "Define the public result independently from parsing. Downstream code must distinguish approved canonical SQL from a denial without relying on a truthy string or raw exception.",
    "lines": [
      {
        "code": "touch src/sql_validator/contract.py",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "Should denied results include the submitted SQL?",
      "answer": "No. Denials carry a sanitized code and message, not SQL."
    }
  },
  "step:22": {
    "title": "Define a typed immutable validation result",
    "overview": "Store a Boolean decision, safe reason and optional canonical SQL. Record the approved physical tables and enforced outer limit only when validation completes successfully.",
    "lines": [
      {
        "code": "from dataclasses import dataclass, asdict",
        "explanation": "Imports immutable record and serialization helpers."
      },
      {
        "code": "@dataclass(frozen=True)",
        "explanation": "Creates an immutable result record."
      },
      {
        "code": "class Validation:",
        "explanation": "Names the public result type."
      },
      {
        "code": "allowed: bool",
        "explanation": "Stores the authorization decision."
      },
      {
        "code": "code: str",
        "explanation": "Stores a stable result code."
      },
      {
        "code": "message: str",
        "explanation": "Stores the sanitized explanation."
      },
      {
        "code": "sql: str | None",
        "explanation": "Stores approved SQL or null."
      }
    ],
    "interview": {
      "question": "What value does sql contain on rejection?",
      "answer": "Null."
    }
  },
  "step:23": {
    "title": "Record the physical tables and result limit",
    "overview": "Include the actual authorized physical tables rather than aliases in the decision. A serialized result allows the CLI and later agent graph to use the same contract.",
    "lines": [
      {
        "code": "tables: tuple[str, ...] = ()",
        "explanation": "Stores distinct physical tables on approval."
      },
      {
        "code": "limit: int | None = None",
        "explanation": "Stores the enforced outer result limit."
      },
      {
        "code": "def to_dict(self) -> dict:",
        "explanation": "Defines the serialization method."
      },
      {
        "code": "return asdict(self)",
        "explanation": "Converts the result to ordinary structured data."
      }
    ],
    "interview": {
      "question": "What do the tables represent in an approved result?",
      "answer": "Physical data sources found during scope validation."
    }
  },
  "file:src/sql_validator/ast.py": {
    "title": "Create SQLite AST parsing",
    "overview": "An abstract syntax tree represents a SQL statement as nested expression nodes rather than raw words. Parse one statement before checking the allowed tree structure.",
    "lines": [
      {
        "code": "touch src/sql_validator/ast.py",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "What does AST stand for?",
      "answer": "Abstract syntax tree."
    }
  },
  "step:25": {
    "title": "Import the real SQLGlot parser",
    "overview": "Use the pinned SQLGlot library to parse SQLite SQL and inspect its expression types. Controlled policy exceptions separate rejected queries from implementation bugs or raw parser errors.",
    "lines": [
      {
        "code": "import re",
        "explanation": "Imports identifier pattern matching."
      },
      {
        "code": "import sqlglot",
        "explanation": "Imports the actual SQL parser."
      },
      {
        "code": "from sqlglot import exp, ErrorLevel, TokenType",
        "explanation": "Imports expression classes and parser settings."
      },
      {
        "code": "from sqlglot.errors import SqlglotError",
        "explanation": "Imports controlled parser error types."
      },
      {
        "code": "from sqlglot.dialects.sqlite import SQLite",
        "explanation": "Imports the SQLite dialect parser."
      },
      {
        "code": "from .policy import Denied, MAX_SQL_BYTES, MAX_NODES, MAX_DEPTH, MAX_OFFSET",
        "explanation": "Imports the explicit structural and input limits."
      }
    ],
    "interview": {
      "question": "Why not check SQL with a SELECT prefix alone?",
      "answer": "Unsafe operations and references can appear inside nested expressions."
    }
  },
  "step:26": {
    "title": "Reject parser fallback without logging raw SQL",
    "overview": "SQLGlot can otherwise log unsupported input when falling back to a generic command. Override that pinned parser hook with a fixed safe denial to avoid exposing submitted text.",
    "lines": [
      {
        "code": "class StrictParser(SQLite.Parser):",
        "explanation": "Extends the pinned SQLite parser."
      },
      {
        "code": "def _warn_unsupported(self) -> None:",
        "explanation": "Overrides its unsupported-command warning hook."
      },
      {
        "code": "raise Denied(\"UNSUPPORTED\", \"Use one supported SQLite SELECT statement.\")",
        "explanation": "Returns a fixed sanitized denial."
      }
    ],
    "interview": {
      "question": "Why refuse the parser's generic command fallback?",
      "answer": "It is outside the permitted SELECT grammar and may log raw input."
    }
  },
  "step:27": {
    "title": "Bound the SQL input before parsing",
    "overview": "Require a nonempty text input and cap its encoded length before invoking the parser. This limits the input size and prevents arbitrary objects entering parser functions.",
    "lines": [
      {
        "code": "def parse_one(sql: str) -> exp.Select:",
        "explanation": "Defines the single-statement parser."
      },
      {
        "code": "if not isinstance(sql, str) or not sql.strip():",
        "explanation": "Checks for nonempty SQL text."
      },
      {
        "code": "raise Denied(\"INPUT\", \"Provide one nonempty SQLite SELECT statement.\")",
        "explanation": "Rejects missing or nontext input."
      },
      {
        "code": "if len(sql.encode(\"utf-8\")) > MAX_SQL_BYTES or \"\\x00\" in sql:",
        "explanation": "Bounds encoded length and rejects NUL."
      },
      {
        "code": "raise Denied(\"INPUT\", \"Use a smaller SQL statement without NUL characters.\")",
        "explanation": "Returns an actionable input error."
      },
      {
        "code": "try:",
        "explanation": "Starts the protected parse operation."
      },
      {
        "code": "tokens = sqlglot.tokenize(sql, read=\"sqlite\")",
        "explanation": "Uses the SQLite tokenizer."
      }
    ],
    "interview": {
      "question": "Why measure UTF-8 bytes rather than characters?",
      "answer": "Encoded length reflects the actual input data size."
    }
  },
  "step:28": {
    "title": "Reject comments and multiple statement tokens",
    "overview": "Inspect the actual parsed tokens before processing expressions. Reject comments and permit only one optional trailing semicolon, while semicolons inside a string literal remain ordinary literal content.",
    "lines": [
      {
        "code": "if any(token.comments for token in tokens):",
        "explanation": "Checks token-attached comments."
      },
      {
        "code": "raise Denied(\"COMMENT\", \"Remove SQL comments before validation.\")",
        "explanation": "Rejects comments conservatively."
      },
      {
        "code": "separators = [i for i, token in enumerate(tokens) if token.token_type == TokenType.SEMICOLON]",
        "explanation": "Finds real statement separators."
      },
      {
        "code": "if separators and separators != [len(tokens) - 1]:",
        "explanation": "Allows only one trailing semicolon."
      },
      {
        "code": "raise Denied(\"STATEMENT\", \"Submit exactly one SELECT statement.\")",
        "explanation": "Rejects extra or embedded statement separators."
      },
      {
        "code": "statements = StrictParser(dialect=SQLite(), error_level=ErrorLevel.RAISE).parse(tokens, sql)",
        "explanation": "Parses the SQL with the SQLite dialect and strict errors."
      }
    ],
    "interview": {
      "question": "Why inspect tokens rather than split on semicolons?",
      "answer": "A semicolon can be part of a string literal."
    }
  },
  "step:29": {
    "title": "Require exactly one SELECT root",
    "overview": "Check the parsed statement list and root expression type. A WITH clause is part of a SELECT tree, while a mutation or other command has a different root.",
    "lines": [
      {
        "code": "except (SqlglotError, RecursionError, ValueError) as exc:",
        "explanation": "Catches parser or structural errors."
      },
      {
        "code": "if isinstance(exc, Denied):",
        "explanation": "Recognizes already sanitized policy errors."
      },
      {
        "code": "raise",
        "explanation": "Preserves their explicit code and message."
      },
      {
        "code": "raise Denied(\"SYNTAX\", \"Provide valid, supported SQLite SELECT syntax.\") from None",
        "explanation": "Replaces parser details with a safe hint."
      },
      {
        "code": "if len(statements) != 1 or type(statements[0]) is not exp.Select:",
        "explanation": "Requires exactly one SELECT root."
      },
      {
        "code": "raise Denied(\"STATEMENT\", \"Only one SELECT or WITH SELECT is permitted.\")",
        "explanation": "Rejects every other statement shape."
      },
      {
        "code": "return statements[0]",
        "explanation": "Returns the parsed SELECT tree."
      }
    ],
    "interview": {
      "question": "Why check the root expression type?",
      "answer": "A SELECT nested inside a mutation is not a read-only SELECT statement."
    }
  },
  "step:30": {
    "title": "Allow only known query structure nodes",
    "overview": "Define allowed node classes and their accepted argument fields. This explicit subset rejects new or unsupported constructs by default instead of trying to list every dangerous operation.",
    "lines": [
      {
        "code": "NODE_ARGS = {",
        "explanation": "Starts a map of permitted AST types and fields."
      },
      {
        "code": "\"Select\": \"expressions from_ joins where group having order distinct limit offset with_\",",
        "explanation": "Allows ordinary SELECT clauses only."
      },
      {
        "code": "\"Table\": \"this alias\", \"Column\": \"this table\", \"TableAlias\": \"this\",",
        "explanation": "Allows simple physical or scoped table and column names."
      },
      {
        "code": "\"From\": \"this\", \"Join\": \"this on kind side\", \"Alias\": \"this alias\",",
        "explanation": "Allows FROM, explicit joins and projection aliases."
      },
      {
        "code": "\"With\": \"expressions\", \"CTE\": \"this alias\", \"Subquery\": \"this alias\",",
        "explanation": "Allows nonrecursive CTEs and subqueries."
      },
      {
        "code": "\"Identifier\": \"this quoted\", \"Literal\": \"this is_string\", \"Star\": \"\",",
        "explanation": "Allows identifiers, literals and the controlled star node."
      },
      {
        "code": "\"Where\": \"this\", \"Group\": \"expressions\", \"Having\": \"this\",",
        "explanation": "Allows filtering, grouping and aggregate filtering."
      }
    ],
    "interview": {
      "question": "What is an AST node allowlist?",
      "answer": "A set of recognized expression types that are permitted by policy."
    }
  },
  "step:31": {
    "title": "Allow bounded ordering and common operators",
    "overview": "Continue the allowlist with ordering, limits, conditions and common arithmetic. A SQL operation absent from this map will fail even if SQLGlot knows how to parse it.",
    "lines": [
      {
        "code": "\"Order\": \"expressions\", \"Ordered\": \"this desc nulls_first\",",
        "explanation": "Allows ordinary result ordering."
      },
      {
        "code": "\"Limit\": \"expression\", \"Offset\": \"expression\", \"Distinct\": \"expressions\",",
        "explanation": "Allows literal bounds and DISTINCT."
      },
      {
        "code": "\"And\": \"this expression\", \"Or\": \"this expression\", \"Not\": \"this\",",
        "explanation": "Allows Boolean conditions."
      },
      {
        "code": "\"EQ\": \"this expression\", \"NEQ\": \"this expression\", \"GT\": \"this expression\",",
        "explanation": "Allows equality and greater-than comparisons."
      },
      {
        "code": "\"GTE\": \"this expression\", \"LT\": \"this expression\", \"LTE\": \"this expression\",",
        "explanation": "Allows other common comparisons."
      },
      {
        "code": "\"Add\": \"this expression\", \"Sub\": \"this expression\", \"Mul\": \"this expression\",",
        "explanation": "Allows basic mathematical operators."
      },
      {
        "code": "\"Div\": \"this expression typed safe\", \"Mod\": \"this expression\", \"Neg\": \"this\",",
        "explanation": "Allows SQLite division, modulo and negation."
      }
    ],
    "interview": {
      "question": "Why list operator types individually?",
      "answer": "Unknown operators are rejected rather than accidentally permitted."
    }
  },
  "step:32": {
    "title": "Allow explicit analytics functions and expressions",
    "overview": "List the small set of known analytical functions and expression shapes used by earlier generator fixtures. Anonymous functions, table valued functions and unreviewed expression classes remain prohibited.",
    "lines": [
      {
        "code": "\"Paren\": \"this\", \"Null\": \"\", \"Boolean\": \"this\",",
        "explanation": "Allows parentheses and basic null/Boolean values."
      },
      {
        "code": "\"Is\": \"this expression\", \"Like\": \"this expression\",",
        "explanation": "Allows null tests and pattern matching."
      },
      {
        "code": "\"Between\": \"this low high\", \"In\": \"this expressions query\", \"Exists\": \"this\",",
        "explanation": "Allows ranges, membership and existence tests."
      },
      {
        "code": "\"Case\": \"this ifs default\", \"If\": \"this true false\",",
        "explanation": "Allows conditional expressions."
      },
      {
        "code": "\"Count\": \"this expressions big_int\", \"Sum\": \"this\", \"Avg\": \"this\",",
        "explanation": "Allows selected aggregate functions."
      },
      {
        "code": "\"Min\": \"this expressions\", \"Max\": \"this expressions\", \"Round\": \"this decimals\",",
        "explanation": "Allows extrema and rounding."
      },
      {
        "code": "\"Cast\": \"this to\", \"DataType\": \"this\", \"Nullif\": \"this expression\",",
        "explanation": "Allows controlled casts and NULLIF."
      }
    ],
    "interview": {
      "question": "How does this block reject load_extension?",
      "answer": "Its function expression is absent from the explicit node allowlist."
    }
  },
  "step:33": {
    "title": "Complete the deliberate function subset",
    "overview": "Add common text and date calculations required by approved business queries. Keep the function list small: unsupported SQLite functions can be added only after separate policy review.",
    "lines": [
      {
        "code": "\"Coalesce\": \"this expressions\", \"Abs\": \"this\",",
        "explanation": "Allows fallback values and absolute magnitude."
      },
      {
        "code": "\"Lower\": \"this\", \"Upper\": \"this\", \"Length\": \"this\",",
        "explanation": "Allows simple text calculations."
      },
      {
        "code": "\"Substring\": \"this start length\",",
        "explanation": "Allows bounded-input substring expressions."
      },
      {
        "code": "\"Date\": \"this zone expressions\", \"Datetime\": \"this expression expressions\",",
        "explanation": "Allows selected date functions and modifiers."
      },
      {
        "code": "}",
        "explanation": "Closes the explicit expression map."
      },
      {
        "code": "NODE_ARGS = {name: frozenset(fields.split()) for name, fields in NODE_ARGS.items()}",
        "explanation": "Converts accepted argument names into sets."
      }
    ],
    "interview": {
      "question": "Can a parsed but unlisted function pass?",
      "answer": "No; an AST node absent from the map is denied."
    }
  },
  "step:34": {
    "title": "Recognize populated expression fields",
    "overview": "SQLGlot may retain empty optional fields in its AST. Inspect populated fields separately so ordinary default values do not cause rejection and unsupported active modifiers fail closed.",
    "lines": [
      {
        "code": "def populated(value) -> bool:",
        "explanation": "Defines the active-field check."
      },
      {
        "code": "return value is not None and value is not False and value != []",
        "explanation": "Ignores unset fields and empty collections."
      },
      {
        "code": "def identifier(node: exp.Identifier) -> None:",
        "explanation": "Defines the identifier normalization check."
      },
      {
        "code": "if not re.fullmatch(r\"[A-Za-z_][A-Za-z0-9_]{0,63}\", node.name):",
        "explanation": "Requires a simple bounded identifier."
      },
      {
        "code": "raise Denied(\"IDENTIFIER\", \"Use simple ASCII table, column and alias names.\")",
        "explanation": "Rejects unsupported identifier syntax."
      },
      {
        "code": "node.set(\"this\", node.name.lower())",
        "explanation": "Normalizes SQLite identifier case."
      },
      {
        "code": "node.set(\"quoted\", True)",
        "explanation": "Quotes every emitted identifier explicitly."
      }
    ],
    "interview": {
      "question": "Why distinguish an unset field from an active modifier?",
      "answer": "An absent option does not change the statement's behavior."
    }
  },
  "step:35": {
    "title": "Check explicit integer limit and offset expressions",
    "overview": "Only accept an ordinary nonnegative integer literal for LIMIT or OFFSET. Dynamic expressions and negative limits could bypass a straightforward bound and are outside this policy.",
    "lines": [
      {
        "code": "def integer_bound(node: exp.Expression) -> int:",
        "explanation": "Defines integer bound extraction."
      },
      {
        "code": "value = node.args.get(\"expression\")",
        "explanation": "Reads the AST limit or offset value."
      },
      {
        "code": "if type(value) is not exp.Literal or value.is_string:",
        "explanation": "Rejects dynamic and string expressions."
      },
      {
        "code": "raise Denied(\"LIMIT\", \"Use a nonnegative integer literal for LIMIT or OFFSET.\")",
        "explanation": "Reports the safe bound requirement."
      },
      {
        "code": "if not re.fullmatch(r\"[0-9]{1,19}\", value.this):",
        "explanation": "Checks an unsigned decimal integer."
      },
      {
        "code": "raise Denied(\"LIMIT\", \"Use a nonnegative SQLite integer within range.\")",
        "explanation": "Rejects oversized or malformed integer text."
      },
      {
        "code": "number = int(value.this)",
        "explanation": "Converts the verified literal."
      }
    ],
    "interview": {
      "question": "Why reject LIMIT -1?",
      "answer": "SQLite treats negative LIMIT as unbounded."
    }
  },
  "step:36": {
    "title": "Check the SQLite integer range",
    "overview": "A positive decimal value still needs to fit SQLite's signed integer storage range. Reject out of range values before they can reach the outer limit rewrite.",
    "lines": [
      {
        "code": "if number > 2**63 - 1:",
        "explanation": "Checks the signed SQLite integer maximum."
      },
      {
        "code": "raise Denied(\"LIMIT\", \"Use a nonnegative SQLite integer within range.\")",
        "explanation": "Rejects an out of range value."
      }
    ],
    "interview": {
      "question": "What is the upper bound of a signed 64 bit integer?",
      "answer": "Two to the power of 63 minus one."
    }
  },
  "step:37": {
    "title": "Enforce the accepted offset ceiling",
    "overview": "Return the verified integer only after checking the explicit offset policy. The outer row limit is clamped later, while offsets above the bound are rejected now.",
    "lines": [
      {
        "code": "if type(node) is exp.Offset and number > MAX_OFFSET:",
        "explanation": "Checks the selected offset ceiling."
      },
      {
        "code": "raise Denied(\"LIMIT\", \"Use an offset of at most 10000.\")",
        "explanation": "Rejects large offsets safely."
      },
      {
        "code": "return number",
        "explanation": "Returns the validated integer."
      }
    ],
    "interview": {
      "question": "Why bound offsets separately from result size?",
      "answer": "A large offset can require scanning many rows before returning a result."
    }
  },
  "step:38": {
    "title": "Reject unsupported node types and active modifiers",
    "overview": "For each expression, look up the permitted argument fields before inspecting special structures. Any unknown operation or active field gives an explicit conservative policy denial.",
    "lines": [
      {
        "code": "def guard_node(node: exp.Expression) -> None:",
        "explanation": "Defines the per-node guard."
      },
      {
        "code": "fields = NODE_ARGS.get(type(node).__name__)",
        "explanation": "Looks up the permitted expression shape."
      },
      {
        "code": "if fields is None:",
        "explanation": "Detects an unknown node class."
      },
      {
        "code": "raise Denied(\"UNSUPPORTED\", \"Use only approved SELECT clauses, operators and functions.\")",
        "explanation": "Rejects unsupported syntax and functions."
      },
      {
        "code": "if any(populated(value) and key not in fields for key, value in node.args.items()):",
        "explanation": "Checks all active AST arguments."
      },
      {
        "code": "raise Denied(\"UNSUPPORTED\", \"Remove unsupported SQL modifiers or qualified database names.\")",
        "explanation": "Rejects unsupported modifiers and database qualifiers."
      },
      {
        "code": "if node.comments:",
        "explanation": "Checks attached node comments."
      },
      {
        "code": "raise Denied(\"COMMENT\", \"Remove SQL comments before validation.\")",
        "explanation": "Rejects comments encountered in the AST."
      }
    ],
    "interview": {
      "question": "What happens with an unsupported SQLGlot expression?",
      "answer": "It is rejected with the UNSUPPORTED code."
    }
  },
  "step:39": {
    "title": "Restrict identifiers, physical sources and projections",
    "overview": "Normalize every identifier and require table and column nodes to hold ordinary identifiers. Permit a star only as COUNT's direct argument, not as a data projection.",
    "lines": [
      {
        "code": "if type(node) is exp.Identifier:",
        "explanation": "Recognizes ordinary identifier nodes."
      },
      {
        "code": "identifier(node)",
        "explanation": "Normalizes and quotes the identifier."
      },
      {
        "code": "if type(node) in (exp.Table, exp.Column) and type(node.this) is not exp.Identifier:",
        "explanation": "Requires named table and column references."
      },
      {
        "code": "raise Denied(\"ACCESS\", \"Use named tables and explicit columns.\")",
        "explanation": "Rejects table functions and qualified star projections."
      },
      {
        "code": "if type(node) is exp.Star and not (type(node.parent) is exp.Count and node.parent.this is node):",
        "explanation": "Permits a star only as COUNT's direct argument."
      },
      {
        "code": "raise Denied(\"WILDCARD\", \"Name approved columns explicitly; only COUNT(*) may use a star.\")",
        "explanation": "Rejects every other wildcard."
      },
      {
        "code": "if type(node) is exp.From and type(node.this) not in (exp.Table, exp.Subquery):",
        "explanation": "Checks the FROM source expression type."
      },
      {
        "code": "raise Denied(\"ACCESS\", \"Use named tables or SELECT subqueries.\")",
        "explanation": "Rejects unsupported FROM sources."
      }
    ],
    "interview": {
      "question": "Why is COUNT(*) different from SELECT *?",
      "answer": "It counts rows without projecting all columns."
    }
  },
  "step:40": {
    "title": "Require explicit authorized join shapes",
    "overview": "Restrict joins to ordinary named or derived sources with an explicit ON condition. Natural joins, USING and implicit products can resolve columns without an explicit reference.",
    "lines": [
      {
        "code": "if type(node) is exp.Join:",
        "explanation": "Recognizes a join expression."
      },
      {
        "code": "if type(node.this) not in (exp.Table, exp.Subquery) or node.args.get(\"on\") is None:",
        "explanation": "Requires a named source and ON condition."
      },
      {
        "code": "raise Denied(\"JOIN\", \"Use an explicit JOIN ON condition and named SELECT sources.\")",
        "explanation": "Rejects unsupported joins."
      },
      {
        "code": "if not any(node.args[\"on\"].find_all(exp.Column)):",
        "explanation": "Requires a condition with a column reference."
      },
      {
        "code": "raise Denied(\"JOIN\", \"Use JOIN ON with explicit source column references.\")",
        "explanation": "Rejects synthetic or constant join conditions."
      },
      {
        "code": "if node.args.get(\"kind\") not in (None, \"INNER\") or node.args.get(\"side\") not in (None, \"LEFT\"):",
        "explanation": "Allows only ordinary INNER and LEFT join variants."
      },
      {
        "code": "raise Denied(\"JOIN\", \"Use INNER JOIN or LEFT JOIN with ON.\")",
        "explanation": "Reports the permitted join types."
      }
    ],
    "interview": {
      "question": "Why reject NATURAL JOIN and USING?",
      "answer": "They can introduce implicit column reads rather than explicit checked references."
    }
  },
  "step:41": {
    "title": "Restrict CTE bodies, types and numeric bounds",
    "overview": "Require nested query bodies to remain SELECT expressions and restrict casts to reviewed SQLite storage types. Check every explicit limit and offset, including those inside subqueries.",
    "lines": [
      {
        "code": "if type(node) in (exp.CTE, exp.Subquery) and type(node.this) is not exp.Select:",
        "explanation": "Requires nested SELECT bodies."
      },
      {
        "code": "raise Denied(\"STATEMENT\", \"Use SELECT bodies in CTEs and subqueries.\")",
        "explanation": "Rejects any other nested query type."
      },
      {
        "code": "if type(node) is exp.DataType and node.this not in {exp.DataType.Type.INT, exp.DataType.Type.FLOAT, exp.DataType.Type.DOUBLE, exp.DataType.Type.TEXT}:",
        "explanation": "Restricts cast types to reviewed storage types."
      },
      {
        "code": "raise Denied(\"UNSUPPORTED\", \"Use INTEGER, REAL or TEXT casts.\")",
        "explanation": "Returns the supported cast options."
      },
      {
        "code": "if type(node) in (exp.Limit, exp.Offset):",
        "explanation": "Recognizes explicit query bounds."
      },
      {
        "code": "integer_bound(node)",
        "explanation": "Checks the integer bound in every scope."
      }
    ],
    "interview": {
      "question": "Is a mutation inside a CTE allowed?",
      "answer": "No; CTE bodies must be SELECT trees."
    }
  },
  "step:42": {
    "title": "Walk and bound the entire syntax tree",
    "overview": "Traverse the tree with an explicit stack so every expression is inspected, including nested CTEs and subqueries. Count nodes and nesting depth before proceeding to authorization.",
    "lines": [
      {
        "code": "def guard_tree(tree: exp.Select) -> None:",
        "explanation": "Defines the full-tree guard."
      },
      {
        "code": "pending = [(tree, 1)]",
        "explanation": "Starts the traversal at the root."
      },
      {
        "code": "count = 0",
        "explanation": "Initializes the node count."
      },
      {
        "code": "while pending:",
        "explanation": "Continues until every node is visited."
      },
      {
        "code": "node, depth = pending.pop()",
        "explanation": "Takes the next node and its depth."
      },
      {
        "code": "count += 1",
        "explanation": "Counts each inspected expression."
      },
      {
        "code": "if count > MAX_NODES or depth > MAX_DEPTH:",
        "explanation": "Checks structural complexity limits."
      },
      {
        "code": "raise Denied(\"COMPLEXITY\", \"Simplify the SQL statement before validation.\")",
        "explanation": "Rejects excessively complex trees."
      }
    ],
    "interview": {
      "question": "Why validate all nested nodes?",
      "answer": "A forbidden expression can appear far below the outer SELECT."
    }
  },
  "step:43": {
    "title": "Inspect each node and queue its children",
    "overview": "Finish the traversal by applying the per-node policy to each expression. Queue every child for later checking, so a nested unsupported function cannot bypass the structural guard.",
    "lines": [
      {
        "code": "guard_node(node)",
        "explanation": "Applies the explicit expression policy."
      },
      {
        "code": "pending.extend((child, depth + 1) for child in node.iter_expressions())",
        "explanation": "Queues every child with its nesting depth."
      }
    ],
    "interview": {
      "question": "When is the AST shape considered accepted?",
      "answer": "Only after every reachable expression has passed the guard."
    }
  },
  "file:src/sql_validator/scope.py": {
    "title": "Create query scope authorization",
    "overview": "A query scope is the set of sources visible to one SELECT. SQLGlot separates these scopes so we can resolve aliases, CTE references and physical columns.",
    "lines": [
      {
        "code": "touch src/sql_validator/scope.py",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "Why is an alias not itself a physical table?",
      "answer": "It is a local name for a selected data source."
    }
  },
  "step:45": {
    "title": "Import SQLGlot's scope traversal",
    "overview": "Use the parser's scope analysis to visit nested SELECT queries independently. Reuse the canonical table names and the sanitized policy error for all physical data checks.",
    "lines": [
      {
        "code": "from sqlglot import exp",
        "explanation": "Imports typed SQL expression classes."
      },
      {
        "code": "from sqlglot.optimizer.scope import Scope, traverse_scope",
        "explanation": "Imports actual scope objects and traversal."
      },
      {
        "code": "from .policy import ALLOWED, Denied",
        "explanation": "Imports canonical permissions and controlled errors."
      }
    ],
    "interview": {
      "question": "What does traverse_scope return?",
      "answer": "The SELECT scopes, including nested queries and CTEs."
    }
  },
  "step:46": {
    "title": "Reject recursive, duplicate and shadowing CTE names",
    "overview": "Check CTE aliases before resolving sources. A common table expression names a query's temporary result, so require unique names that cannot shadow canonical physical tables.",
    "lines": [
      {
        "code": "def check_ctes(tree: exp.Select) -> None:",
        "explanation": "Defines the CTE name guard."
      },
      {
        "code": "names: set[str] = set()",
        "explanation": "Tracks names encountered in the query."
      },
      {
        "code": "physical = {table.lower() for table in ALLOWED}",
        "explanation": "Normalizes canonical physical table names."
      },
      {
        "code": "for cte in tree.find_all(exp.CTE):",
        "explanation": "Visits every CTE definition."
      },
      {
        "code": "name = cte.alias",
        "explanation": "Obtains its normalized alias."
      },
      {
        "code": "if not name or name in names or name in physical:",
        "explanation": "Checks empty, duplicate or shadowing names."
      },
      {
        "code": "raise Denied(\"CTE\", \"Use distinct CTE names that do not shadow approved tables.\")",
        "explanation": "Rejects ambiguous CTE naming."
      },
      {
        "code": "names.add(name)",
        "explanation": "Records the accepted name."
      }
    ],
    "interview": {
      "question": "Why reject CTE names equal to authorized physical tables?",
      "answer": "It avoids ambiguous or self-referencing source resolution."
    }
  },
  "step:47": {
    "title": "Read explicitly named derived result columns",
    "overview": "A derived source exposes only the columns selected by its inner query. Require each computed result to have an alias so outer references resolve to explicit names.",
    "lines": [
      {
        "code": "def output_names(scope: Scope) -> frozenset[str]:",
        "explanation": "Defines named derived output extraction."
      },
      {
        "code": "names = []",
        "explanation": "Starts a list of result column names."
      },
      {
        "code": "for item in scope.expression.expressions:",
        "explanation": "Visits every projection."
      },
      {
        "code": "name = item.alias if type(item) is exp.Alias else item.name if type(item) is exp.Column else \"\"",
        "explanation": "Uses an explicit alias or named column."
      },
      {
        "code": "if not name or name in names:",
        "explanation": "Rejects unnamed and duplicate derived outputs."
      },
      {
        "code": "raise Denied(\"CTE\", \"Give each derived SELECT output a distinct explicit name.\")",
        "explanation": "Reports the naming requirement."
      },
      {
        "code": "names.append(name)",
        "explanation": "Records the verified output name."
      },
      {
        "code": "return frozenset(names)",
        "explanation": "Returns the derived column set."
      }
    ],
    "interview": {
      "question": "Why require aliases for computed CTE columns?",
      "answer": "An outer SELECT needs stable names for derived result fields."
    }
  },
  "step:48": {
    "title": "Resolve local source aliases to authorized columns",
    "overview": "For each scope, obtain the SQLGlot selected sources and their aliases. A physical table contributes only its trusted column set, while a derived source contributes validated output names.",
    "lines": [
      {
        "code": "def source_columns(scope: Scope, schema: dict, outputs: dict, seen_tables: set, physical: set) -> dict:",
        "explanation": "Defines source resolution for one scope."
      },
      {
        "code": "sources = {}",
        "explanation": "Starts its source-to-column mapping."
      },
      {
        "code": "for alias, (node, source) in scope.selected_sources.items():",
        "explanation": "Visits selected aliases and their source objects."
      },
      {
        "code": "if not alias or alias in sources:",
        "explanation": "Checks for empty or duplicate source names."
      },
      {
        "code": "raise Denied(\"ACCESS\", \"Use distinct explicit names for query sources.\")",
        "explanation": "Rejects ambiguous source aliases."
      },
      {
        "code": "if type(node) is exp.Table:",
        "explanation": "Recognizes table reference nodes."
      },
      {
        "code": "seen_tables.add(id(node))",
        "explanation": "Records their identities for coverage checking."
      },
      {
        "code": "if type(source) is exp.Table:",
        "explanation": "Distinguishes a physical table from derived output."
      }
    ],
    "interview": {
      "question": "Can a table alias expand its physical table permissions?",
      "answer": "No. The alias maps to the original authorized columns."
    }
  },
  "step:49": {
    "title": "Authorize each physical table",
    "overview": "For a physical source, look up its actual name in the selected trusted schema. Reject any unavailable table before checking referenced columns or returning canonical SQL.",
    "lines": [
      {
        "code": "name = source.name",
        "explanation": "Gets the physical source name."
      },
      {
        "code": "if name not in schema:",
        "explanation": "Checks the selected canonical schema."
      },
      {
        "code": "raise Denied(\"TABLE\", \"Use only tables authorized for this request.\")",
        "explanation": "Rejects an unauthorized table without echoing it."
      },
      {
        "code": "sources[alias] = schema[name]",
        "explanation": "Maps the local alias to authorized columns."
      },
      {
        "code": "physical.add(name)",
        "explanation": "Records the actual physical table."
      },
      {
        "code": "elif isinstance(source, Scope) and id(source) in outputs:",
        "explanation": "Recognizes a previously resolved derived scope."
      },
      {
        "code": "sources[alias] = outputs[id(source)]",
        "explanation": "Maps its alias to verified derived output fields."
      }
    ],
    "interview": {
      "question": "What if a SELECT references sqlite_schema?",
      "answer": "It is denied because the physical table is not authorized."
    }
  },
  "step:50": {
    "title": "Reject any unresolved source type",
    "overview": "Scope traversal should resolve every allowed named source into a physical table or validated nested result. Refuse unresolved or unsupported sources rather than assume their permissions.",
    "lines": [
      {
        "code": "else:",
        "explanation": "Handles all unexpected source types."
      },
      {
        "code": "raise Denied(\"ACCESS\", \"Use resolvable named SELECT sources.\")",
        "explanation": "Rejects a source without an explicit permission map."
      },
      {
        "code": "return sources",
        "explanation": "Returns the resolved local sources."
      }
    ],
    "interview": {
      "question": "What if a source cannot be resolved?",
      "answer": "The query is denied."
    }
  },
  "step:51": {
    "title": "Recognize direct ORDER BY output aliases",
    "overview": "SQLite allows ordering by a selected result alias. Handle that specific position separately, and otherwise resolve references as source columns to avoid ambiguous alias based access.",
    "lines": [
      {
        "code": "def order_alias(column: exp.Column, scope: Scope) -> bool:",
        "explanation": "Defines direct result-alias recognition."
      },
      {
        "code": "parent = column.parent",
        "explanation": "Gets the column's immediate parent."
      },
      {
        "code": "if type(parent) is not exp.Ordered or parent.parent is not scope.expression.args.get(\"order\"):",
        "explanation": "Requires a direct item in this scope's ORDER BY."
      },
      {
        "code": "return False",
        "explanation": "Declines alias interpretation elsewhere."
      },
      {
        "code": "names = [item.alias_or_name for item in scope.expression.expressions]",
        "explanation": "Collects selected output names."
      },
      {
        "code": "explicit = [item.alias for item in scope.expression.expressions if type(item) is exp.Alias]",
        "explanation": "Collects only explicit aliases."
      },
      {
        "code": "return not column.table and column.name in explicit and names.count(column.name) == 1",
        "explanation": "Recognizes a unique unqualified output alias."
      }
    ],
    "interview": {
      "question": "Where can this validator use a bare result alias?",
      "answer": "Only as a direct ORDER BY item."
    }
  },
  "step:52": {
    "title": "Check explicitly qualified references",
    "overview": "A qualified column names its local source and field. Require the source to exist in the current scope and the requested field to belong to its authorized columns.",
    "lines": [
      {
        "code": "def authorize_column(column: exp.Column, scope: Scope, sources: dict) -> None:",
        "explanation": "Defines authorization for one column."
      },
      {
        "code": "if column.table:",
        "explanation": "Detects an already qualified reference."
      },
      {
        "code": "if column.table not in sources or column.name not in sources[column.table]:",
        "explanation": "Checks the local alias and exact field membership."
      },
      {
        "code": "raise Denied(\"COLUMN\", \"Use a known source alias and an authorized column.\")",
        "explanation": "Rejects unknown or restricted qualified references."
      },
      {
        "code": "return",
        "explanation": "Finishes a verified qualified reference."
      },
      {
        "code": "if order_alias(column, scope):",
        "explanation": "Checks a direct unique ORDER BY result alias."
      },
      {
        "code": "return",
        "explanation": "Accepts only that safe alias reference."
      }
    ],
    "interview": {
      "question": "What happens to c.Email when c aliases Customer?",
      "answer": "It is denied because Email is not in Customer's authorized columns."
    }
  },
  "step:53": {
    "title": "Resolve and explicitly qualify bare column names",
    "overview": "For an unqualified field, find its possible authorized sources in the current scope. Require exactly one match and emit the source qualifier so SQLite cannot choose another column.",
    "lines": [
      {
        "code": "matches = [alias for alias, columns in sources.items() if column.name in columns]",
        "explanation": "Finds local authorized sources for the field."
      },
      {
        "code": "if len(matches) != 1:",
        "explanation": "Requires exactly one matching source."
      },
      {
        "code": "raise Denied(\"COLUMN\", \"Name an authorized column with an unambiguous source qualifier.\")",
        "explanation": "Rejects unknown or ambiguous unqualified fields."
      },
      {
        "code": "column.set(\"table\", exp.to_identifier(matches[0], quoted=True))",
        "explanation": "Writes the verified quoted source qualifier."
      }
    ],
    "interview": {
      "question": "Why rewrite a uniquely resolved bare column?",
      "answer": "Explicit qualification prevents runtime selection of another same-named field."
    }
  },
  "step:54": {
    "title": "Inspect every SELECT scope in dependency order",
    "overview": "Start with the CTE naming check and visit nested scopes before their consumers. Track the AST identities of covered physical references and columns to detect incomplete analysis.",
    "lines": [
      {
        "code": "def authorize_tree(tree: exp.Select, schema: dict) -> tuple[str, ...]:",
        "explanation": "Defines full tree data authorization."
      },
      {
        "code": "check_ctes(tree)",
        "explanation": "Checks all CTE names first."
      },
      {
        "code": "scopes = list(traverse_scope(tree))",
        "explanation": "Gets SQLGlot's bottom-up SELECT scopes."
      },
      {
        "code": "if {id(s.expression) for s in scopes} != {id(n) for n in tree.find_all(exp.Select)}:",
        "explanation": "Compares covered scopes with every actual SELECT node."
      },
      {
        "code": "raise Denied(\"ACCESS\", \"Use only independently resolvable SELECT scopes.\")",
        "explanation": "Rejects incomplete query-scope analysis."
      },
      {
        "code": "outputs: dict = {}",
        "explanation": "Stores derived outputs by scope identity."
      },
      {
        "code": "seen_tables: set = set()",
        "explanation": "Tracks covered table references."
      },
      {
        "code": "seen_columns: set = set()",
        "explanation": "Tracks covered column references."
      }
    ],
    "interview": {
      "question": "Why visit an inner CTE before the outer SELECT?",
      "answer": "Its authorized output names must be known before resolving outer references."
    }
  },
  "step:55": {
    "title": "Resolve and validate columns in each scope",
    "overview": "Now resolve physical tables and derived sources, then check every column inside that SELECT scope. Correlated references to an outer query are conservatively unsupported.",
    "lines": [
      {
        "code": "physical: set[str] = set()",
        "explanation": "Tracks the physical tables used."
      },
      {
        "code": "for scope in scopes:",
        "explanation": "Visits each SELECT scope in order."
      },
      {
        "code": "sources = source_columns(scope, schema, outputs, seen_tables, physical)",
        "explanation": "Builds its authorized source mapping."
      },
      {
        "code": "for column in scope.find_all(exp.Column):",
        "explanation": "Visits all of its local column nodes."
      },
      {
        "code": "authorize_column(column, scope, sources)",
        "explanation": "Authorizes and qualifies each reference."
      },
      {
        "code": "seen_columns.add(id(column))",
        "explanation": "Records the checked column's identity."
      },
      {
        "code": "if scope.is_cte or scope.is_derived_table:",
        "explanation": "Identifies a derived result used as a source."
      },
      {
        "code": "outputs[id(scope)] = output_names(scope)",
        "explanation": "Stores the resolved, named output columns."
      }
    ],
    "interview": {
      "question": "Can an inner query read an outer alias here?",
      "answer": "No; its references must resolve entirely within its own scope."
    }
  },
  "step:56": {
    "title": "Prove all table and column nodes were visited",
    "overview": "Compare the scope traversal coverage against the complete AST. If any table or column reference escaped the scope pass, reject the statement rather than returning incomplete authorization.",
    "lines": [
      {
        "code": "if seen_tables != {id(n) for n in tree.find_all(exp.Table)}:",
        "explanation": "Checks all actual table nodes were covered."
      },
      {
        "code": "raise Denied(\"ACCESS\", \"Every table reference must resolve to an approved source.\")",
        "explanation": "Rejects missing table authorization."
      },
      {
        "code": "if seen_columns != {id(n) for n in tree.find_all(exp.Column)}:",
        "explanation": "Checks all actual column nodes were covered."
      },
      {
        "code": "raise Denied(\"ACCESS\", \"Every column reference must resolve in its SELECT scope.\")",
        "explanation": "Rejects incomplete column authorization."
      },
      {
        "code": "return tuple(sorted(physical))",
        "explanation": "Returns sorted authorized physical names."
      }
    ],
    "interview": {
      "question": "What is the full-tree coverage check protecting against?",
      "answer": "A reference that SQLGlot did not expose inside a resolved scope."
    }
  },
  "file:src/sql_validator/validator.py": {
    "title": "Create the public validator orchestration",
    "overview": "Connect parsing, structural policy and data authorization into one public operation. Only return canonical bounded SQL after independently repeating these checks on the rewritten text.",
    "lines": [
      {
        "code": "touch src/sql_validator/validator.py",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "Why reparse rewritten SQL?",
      "answer": "The returned statement itself must satisfy every validation rule."
    }
  },
  "step:58": {
    "title": "Import the previous draft and session contracts",
    "overview": "Use the real Generation and Session types so a pending clarification cannot be treated as SQL. The validator additionally imports its deterministic parser, policy and result records.",
    "lines": [
      {
        "code": "from sqlglot import exp, ErrorLevel",
        "explanation": "Imports SQLGlot expression and strict rendering settings."
      },
      {
        "code": "from sqlglot.errors import SqlglotError",
        "explanation": "Imports parser and optimizer error types."
      },
      {
        "code": "from sql_draft.generator import Generation",
        "explanation": "Imports the real previous generation record."
      },
      {
        "code": "from sql_draft.schema import SQLDraft",
        "explanation": "Imports the strict draft record."
      },
      {
        "code": "from sql_clarify.state import Session",
        "explanation": "Imports the actual clarification session type."
      },
      {
        "code": "from .ast import parse_one, guard_tree, integer_bound",
        "explanation": "Imports parsing, shape and bound checks."
      },
      {
        "code": "from .scope import authorize_tree",
        "explanation": "Imports full data authorization."
      },
      {
        "code": "from .policy import ALLOWED, Denied, MAX_LIMIT, allowed_schema",
        "explanation": "Imports canonical permissions and result limits."
      }
    ],
    "interview": {
      "question": "Which object supplies a completed generated draft?",
      "answer": "The previous sql_draft.generator.Generation record."
    }
  },
  "step:59": {
    "title": "Define reusable denied results and inspection",
    "overview": "Use a compact helper to keep rejected SQL out of every result. The inspection function always runs the entire parser, node policy and scope authorization together.",
    "lines": [
      {
        "code": "from .contract import Validation",
        "explanation": "Imports the public typed validation result."
      },
      {
        "code": "def rejected(code: str, message: str) -> Validation:",
        "explanation": "Defines a sanitized rejection helper."
      },
      {
        "code": "return Validation(False, code, message, None)",
        "explanation": "Returns denial without SQL, tables or a limit."
      },
      {
        "code": "def inspect(sql: str, schema: dict) -> tuple[exp.Select, tuple[str, ...]]:",
        "explanation": "Defines complete internal inspection."
      },
      {
        "code": "tree = parse_one(sql)",
        "explanation": "Parses exactly one SQLite SELECT."
      }
    ],
    "interview": {
      "question": "What does inspect return internally?",
      "answer": "The checked syntax tree and authorized physical table names."
    }
  },
  "step:60": {
    "title": "Apply structural and scoped access checks",
    "overview": "Before running scope analysis, check all syntax nodes and ensure each SELECT contains an actual projection. Explicit OFFSET without LIMIT is outside the supported input grammar.",
    "lines": [
      {
        "code": "guard_tree(tree)",
        "explanation": "Applies the complete syntax tree guard."
      },
      {
        "code": "for select in tree.find_all(exp.Select):",
        "explanation": "Visits all SELECT nodes."
      },
      {
        "code": "if not select.expressions or (select.args.get(\"joins\") and not select.args.get(\"from_\")):",
        "explanation": "Checks projection and join-source presence."
      },
      {
        "code": "raise Denied(\"SYNTAX\", \"Provide a SELECT projection and named join sources.\")",
        "explanation": "Rejects incomplete query syntax."
      },
      {
        "code": "if select.args.get(\"offset\") is not None and select.args.get(\"limit\") is None:",
        "explanation": "Detects an OFFSET without a LIMIT."
      },
      {
        "code": "raise Denied(\"LIMIT\", \"Use LIMIT with OFFSET.\")",
        "explanation": "Rejects the unsupported offset form."
      },
      {
        "code": "tables = authorize_tree(tree, schema)",
        "explanation": "Authorizes all scoped references."
      },
      {
        "code": "return tree, tables",
        "explanation": "Returns the checked tree and physical tables."
      }
    ],
    "interview": {
      "question": "Why reject an empty SELECT projection?",
      "answer": "It is not a meaningful supported SQLite query."
    }
  },
  "step:61": {
    "title": "Clamp the outer result limit",
    "overview": "Read the root LIMIT after successful inspection. If it is absent, add the maximum; if it is excessive, replace it with the cap while preserving smaller bounds.",
    "lines": [
      {
        "code": "def cap_outer(tree: exp.Select) -> int:",
        "explanation": "Defines the outer-bound rewrite."
      },
      {
        "code": "existing = tree.args.get(\"limit\")",
        "explanation": "Reads only the root SELECT limit."
      },
      {
        "code": "limit = MAX_LIMIT if existing is None else min(MAX_LIMIT, integer_bound(existing))",
        "explanation": "Chooses the cap or preserves a smaller valid bound."
      },
      {
        "code": "tree.set(\"limit\", exp.Limit(expression=exp.Literal.number(limit)))",
        "explanation": "Writes an explicit numeric LIMIT node."
      },
      {
        "code": "return limit",
        "explanation": "Returns the enforced row bound."
      }
    ],
    "interview": {
      "question": "What happens to an existing LIMIT 25?",
      "answer": "It remains 25."
    }
  },
  "step:62": {
    "title": "Validate the original and emit bounded SQL",
    "overview": "Construct the explicitly narrowed schema policy before inspecting the submitted statement. Once it passes, apply the outer cap and render SQLite SQL from the authorized tree.",
    "lines": [
      {
        "code": "def validate_sql(sql: str, selected_tables: tuple[str, ...] | None = None) -> Validation:",
        "explanation": "Defines the deterministic validation operation."
      },
      {
        "code": "try:",
        "explanation": "Starts controlled rejection handling."
      },
      {
        "code": "schema = allowed_schema(selected_tables)",
        "explanation": "Builds the canonical or narrowed trusted schema."
      },
      {
        "code": "tree, tables = inspect(sql, schema)",
        "explanation": "Inspects the complete input statement."
      },
      {
        "code": "limit = cap_outer(tree)",
        "explanation": "Clamps the outer result limit."
      },
      {
        "code": "rendered = tree.sql(dialect=\"sqlite\", unsupported_level=ErrorLevel.RAISE)",
        "explanation": "Renders canonical SQLite SQL with strict unsupported handling."
      }
    ],
    "interview": {
      "question": "Does validation execute the query against SQLite?",
      "answer": "No. It parses, authorizes and renders SQL text only."
    }
  },
  "step:63": {
    "title": "Reparse and reauthorize the exact emitted SQL",
    "overview": "The rewritten SQL is a new string, so run full inspection again. Confirm its tables, limit and canonical rendering remain stable before allowing any later executor to consume it.",
    "lines": [
      {
        "code": "final_tree, final_tables = inspect(rendered, schema)",
        "explanation": "Reinspects the exact emitted statement."
      },
      {
        "code": "final_limit = final_tree.args.get(\"limit\")",
        "explanation": "Reads the rewritten outer limit."
      },
      {
        "code": "if final_limit is None or not 0 <= limit <= MAX_LIMIT or integer_bound(final_limit) != limit or final_tables != tables:",
        "explanation": "Checks the limit ceiling, reported value and physical sources."
      },
      {
        "code": "raise Denied(\"REWRITE\", \"The bounded SQL could not be revalidated.\")",
        "explanation": "Rejects an inconsistent rewrite."
      },
      {
        "code": "if final_tree.sql(dialect=\"sqlite\", unsupported_level=ErrorLevel.RAISE) != rendered:",
        "explanation": "Checks stable canonical rendering after reparsing."
      },
      {
        "code": "raise Denied(\"REWRITE\", \"The bounded SQL did not round-trip safely.\")",
        "explanation": "Rejects an unstable parser-renderer round trip."
      }
    ],
    "interview": {
      "question": "Why compare physical tables before and after rewriting?",
      "answer": "The rewrite must not change which physical sources are authorized."
    }
  },
  "step:64": {
    "title": "Return approval only after all checks",
    "overview": "Return canonical table names and the rewrite only when both passes agree. A controlled policy denial returns its safe message; unexpected parser and resolver errors fail closed.",
    "lines": [
      {
        "code": "canonical = {name.lower(): name for name in ALLOWED}",
        "explanation": "Maps normalized physical names to canonical names."
      },
      {
        "code": "return Validation(True, \"OK\", \"Authorized bounded SELECT; not executed.\", rendered,",
        "explanation": "Constructs the positive result with the exact emitted SQL."
      },
      {
        "code": "tuple(sorted(canonical[t] for t in tables)), limit)",
        "explanation": "Returns sorted authorized names and enforced limit."
      },
      {
        "code": "except Denied as exc:",
        "explanation": "Handles deliberate policy denials."
      },
      {
        "code": "return rejected(exc.code, str(exc))",
        "explanation": "Returns their fixed safe code and message."
      },
      {
        "code": "except (SqlglotError, ValueError, RecursionError, TypeError, AttributeError, KeyError, IndexError):",
        "explanation": "Handles malformed parser or resolution states."
      },
      {
        "code": "return rejected(\"SYNTAX\", \"Simplify the SQL to supported, resolvable SQLite SELECT syntax.\")",
        "explanation": "Returns a sanitized fail-closed syntax error."
      }
    ],
    "interview": {
      "question": "Can a parser failure expose the raw submitted SQL?",
      "answer": "No. The public denial uses fixed safe messages."
    }
  },
  "step:65": {
    "title": "Require completed generation and trusted selection",
    "overview": "Receive the actual previous generation record and the table selection supplied by trusted schema linking. A clarification or missing draft must never proceed to SQL validation.",
    "lines": [
      {
        "code": "def validate_generation(generation: Generation, selected_tables: tuple[str, ...]) -> Validation:",
        "explanation": "Defines the previous-generation adapter."
      },
      {
        "code": "if type(generation) is not Generation or generation.status != \"draft\":",
        "explanation": "Requires the actual completed generation record."
      },
      {
        "code": "return rejected(\"PENDING\", \"Resolve clarification before validating a completed draft.\")",
        "explanation": "Rejects unfinished or invalid generation status."
      },
      {
        "code": "if type(generation.draft) is not SQLDraft or generation.draft.needs_clarification or generation.draft.sql is None:",
        "explanation": "Checks the typed draft has no pending clarification."
      },
      {
        "code": "return rejected(\"PENDING\", \"Resolve clarification before validating a completed draft.\")",
        "explanation": "Rejects missing SQL or unresolved meaning."
      },
      {
        "code": "try:",
        "explanation": "Starts trusted policy comparison."
      },
      {
        "code": "expected = allowed_schema(selected_tables)",
        "explanation": "Builds the canonical selected schema."
      }
    ],
    "interview": {
      "question": "What does a pending generator result return here?",
      "answer": "A PENDING denial without SQL."
    }
  },
  "step:66": {
    "title": "Check provenance against an explicit trusted selection",
    "overview": "Compare the recorded generated table selection with the trusted caller's selection. This prevents the generation record from expanding the authorized context even if its draft names approved global tables.",
    "lines": [
      {
        "code": "if selected_tables is None or not isinstance(generation.selected_tables, tuple) or allowed_schema(generation.selected_tables) != expected:",
        "explanation": "Requires an explicit matching trusted selection."
      },
      {
        "code": "return rejected(\"POLICY\", \"Use the trusted schema selection for this draft.\")",
        "explanation": "Rejects mismatched recorded authorization context."
      },
      {
        "code": "except Denied as exc:",
        "explanation": "Handles a malformed selected table policy."
      },
      {
        "code": "return rejected(exc.code, str(exc))",
        "explanation": "Returns its controlled denial."
      },
      {
        "code": "return validate_sql(generation.draft.sql, selected_tables)",
        "explanation": "Validates SQL using the narrower trusted table set."
      }
    ],
    "interview": {
      "question": "Can the draft claim additional selected tables?",
      "answer": "No. Its recorded selection must match the trusted selection."
    }
  },
  "step:67": {
    "title": "Validate only completed clarification sessions",
    "overview": "Reuse the validator for the actual previous conversation record. A pending state has no generated SQL and is denied, while a completed state forwards the real draft.",
    "lines": [
      {
        "code": "def validate_session(session: Session, selected_tables: tuple[str, ...]) -> Validation:",
        "explanation": "Defines the real clarification-session adapter."
      },
      {
        "code": "if type(session) is not Session or session.status != \"draft\" or session.generation is None:",
        "explanation": "Checks the actual completed session contract."
      },
      {
        "code": "return rejected(\"PENDING\", \"Resolve the pending question before SQL validation.\")",
        "explanation": "Rejects pending state without SQL."
      },
      {
        "code": "return validate_generation(session.generation, selected_tables)",
        "explanation": "Delegates using the trusted selected table policy."
      }
    ],
    "interview": {
      "question": "What does the session adapter do with pending ambiguity?",
      "answer": "It returns PENDING with no validated SQL."
    }
  },
  "file:src/sql_validator/cli.py": {
    "title": "Create the installed CLI",
    "overview": "Expose the validator to users without an inference provider or database path. The CLI accepts one SQL string and optionally restricts the canonical table selection further.",
    "lines": [
      {
        "code": "touch src/sql_validator/cli.py",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "Does the command require a database file?",
      "answer": "No. It needs only SQL and optional trusted selected table names."
    }
  },
  "step:69": {
    "title": "Import CLI parsing and JSON output",
    "overview": "Use Python's standard argument parser and JSON serializer. The command delegates its validation logic to the public function rather than duplicating its authorization decisions.",
    "lines": [
      {
        "code": "import argparse",
        "explanation": "Imports command line argument parsing."
      },
      {
        "code": "import json",
        "explanation": "Imports JSON serialization."
      },
      {
        "code": "from .validator import validate_sql",
        "explanation": "Imports the single public validation function."
      }
    ],
    "interview": {
      "question": "What format does the CLI return?",
      "answer": "A structured JSON validation result."
    }
  },
  "step:70": {
    "title": "Read one SQL query and optional selection",
    "overview": "Create the installed command interface with a SQL string argument and repeatable table option. An omitted table list means the canonical policy, not unrestricted database access.",
    "lines": [
      {
        "code": "def main() -> int:",
        "explanation": "Defines the installed command function."
      },
      {
        "code": "parser = argparse.ArgumentParser(description=\"Validate one bounded SQLite SELECT without execution.\")",
        "explanation": "Creates the argument parser."
      },
      {
        "code": "parser.add_argument(\"sql\")",
        "explanation": "Requires a single SQL argument."
      },
      {
        "code": "parser.add_argument(\"--table\", action=\"append\", help=\"Narrow the trusted allowed table selection.\")",
        "explanation": "Allows repeatable table narrowing options."
      },
      {
        "code": "args = parser.parse_args()",
        "explanation": "Parses the provided command arguments."
      },
      {
        "code": "selected = tuple(args.table) if args.table is not None else None",
        "explanation": "Converts table options to the typed selection."
      }
    ],
    "interview": {
      "question": "How can a caller narrow the policy to Invoice?",
      "answer": "Pass --table Invoice."
    }
  },
  "step:71": {
    "title": "Print the decision and return a meaningful exit code",
    "overview": "Serialize the deterministic validation result and use the Boolean decision to select the process exit code. This makes a denial actionable for scripts without printing raw parser errors.",
    "lines": [
      {
        "code": "result = validate_sql(args.sql, selected)",
        "explanation": "Calls the actual public validator."
      },
      {
        "code": "print(json.dumps(result.to_dict(), indent=2))",
        "explanation": "Prints a readable JSON result."
      },
      {
        "code": "return 0 if result.allowed else 1",
        "explanation": "Returns success only after validation approval."
      }
    ],
    "interview": {
      "question": "What exit code indicates a denial?",
      "answer": "1."
    }
  },
  "file:tests/test_validator.py": {
    "title": "Create executable validation regression tests",
    "overview": "Create a separate test module for the real AST validator. Test permitted and denied statements as well as the earlier generation and conversation interfaces without SQL execution.",
    "lines": [
      {
        "code": "touch tests/test_validator.py",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "Why test both approval and denial?",
      "answer": "The validator must allow legitimate queries and reject unauthorized ones."
    }
  },
  "step:73": {
    "title": "Import the actual validator and test tools",
    "overview": "Use pytest, SQLite instrumentation and SQLGlot itself to inspect the public validation results. Tests will not execute the generated statement, even when its shape is approved.",
    "lines": [
      {
        "code": "import sqlite3",
        "explanation": "Imports SQLite to detect accidental connections."
      },
      {
        "code": "from dataclasses import replace",
        "explanation": "Imports immutable dataclass replacement."
      },
      {
        "code": "import pytest",
        "explanation": "Imports the test framework."
      },
      {
        "code": "import sqlglot",
        "explanation": "Imports the real parser for independent result checks."
      },
      {
        "code": "from sqlglot import exp",
        "explanation": "Imports expression types."
      },
      {
        "code": "import sql_validator.validator as validator",
        "explanation": "Imports the actual validator module for rewrite instrumentation."
      },
      {
        "code": "from sql_validator.validator import validate_sql, validate_generation, validate_session",
        "explanation": "Imports its public entry points."
      }
    ],
    "interview": {
      "question": "How will the tests inspect the returned limit?",
      "answer": "Parse the exact returned SQL using SQLGlot's SQLite dialect."
    }
  },
  "step:74": {
    "title": "Import genuine upstream application packages",
    "overview": "Import the official fixture initializer and earlier generator, linker and clarification routines. Integration tests will run these actual packages then submit generated draft text to our validator.",
    "lines": [
      {
        "code": "from chinook_gold.database import initialize",
        "explanation": "Imports the official Chinook initializer."
      },
      {
        "code": "from schema_link.context import build_context",
        "explanation": "Imports actual selected schema context."
      },
      {
        "code": "from sql_draft.fixtures import CASES, FixtureClient",
        "explanation": "Imports prior development questions and provider."
      },
      {
        "code": "from sql_draft.generator import generate",
        "explanation": "Imports the real earlier generator."
      },
      {
        "code": "from sql_clarify.fixture import ResolvedFixture",
        "explanation": "Imports scripted clarification completions."
      },
      {
        "code": "from sql_clarify.rules import RULES",
        "explanation": "Imports all ten explicit choices."
      },
      {
        "code": "from sql_clarify.session import start, resume",
        "explanation": "Imports actual pause and resume functions."
      }
    ],
    "interview": {
      "question": "Which fixture provider produces the actual prior development drafts?",
      "answer": "sql_draft.fixtures.FixtureClient."
    }
  },
  "step:75": {
    "title": "Define simple approved SELECT cases",
    "overview": "Start with ordinary named columns, case insensitive identifiers, literal limits and count aggregation. Each test case specifies the expected outer bound independently of the validator's result.",
    "lines": [
      {
        "code": "VALID = [",
        "explanation": "Starts the independently expected valid cases."
      },
      {
        "code": "(\"SELECT Country FROM Customer\", 200),",
        "explanation": "Checks a simple bare approved column."
      },
      {
        "code": "(\"SELECT C.COUNTRY FROM CUSTOMER AS C\", 200),",
        "explanation": "Checks alias and case normalization."
      },
      {
        "code": "(\"SELECT CustomerId FROM Customer LIMIT 500\", 200),",
        "explanation": "Checks clamping an excessive bound."
      },
      {
        "code": "(\"SELECT CustomerId FROM Customer LIMIT 3 OFFSET 2\", 3),",
        "explanation": "Checks preserving a small limit and offset."
      },
      {
        "code": "(\"SELECT CustomerId FROM Customer LIMIT 0\", 0),",
        "explanation": "Checks preserving zero rows."
      },
      {
        "code": "(\"SELECT COUNT(*) AS total FROM Customer\", 200),",
        "explanation": "Checks a permitted count wildcard."
      },
      {
        "code": "(\"SELECT Country FROM Customer WHERE Country = 'a;b';\", 200),",
        "explanation": "Checks semicolon inside a literal and trailing terminator."
      }
    ],
    "interview": {
      "question": "What happens to a SELECT without a limit?",
      "answer": "The result gains LIMIT 200."
    }
  },
  "step:76": {
    "title": "Define valid joins and CTEs",
    "overview": "Add ordinary explicit source aliases, derived output names and nonrecursive CTE queries. Each should preserve authorized physical source membership while enforcing the outer result bound.",
    "lines": [
      {
        "code": "(\"SELECT c.Country, i.InvoiceId FROM Customer c JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),",
        "explanation": "Checks qualified columns across an explicit join."
      },
      {
        "code": "(\"WITH counts AS (SELECT CustomerId, COUNT(InvoiceId) AS n FROM Invoice GROUP BY CustomerId) SELECT counts.n FROM counts ORDER BY counts.n LIMIT 800\", 200),",
        "explanation": "Checks named computed CTE output and excessive outer limit."
      },
      {
        "code": "(\"WITH a AS (SELECT CustomerId FROM Customer), b AS (SELECT a.CustomerId FROM a) SELECT b.CustomerId FROM b\", 200),",
        "explanation": "Checks a chain of CTE references."
      },
      {
        "code": "(\"SELECT v.Country FROM (SELECT Country FROM Customer LIMIT 25) AS v\", 200),",
        "explanation": "Checks derived tables and a retained inner bound."
      },
      {
        "code": "(\"SELECT Country AS label FROM Customer ORDER BY label\", 200),",
        "explanation": "Checks direct ORDER BY output alias."
      },
      {
        "code": "(\"SELECT Country FROM Customer WHERE CustomerId IN (SELECT CustomerId FROM Invoice)\", 200),",
        "explanation": "Checks a noncorrelated nested membership query."
      }
    ],
    "interview": {
      "question": "What does the outer SELECT read from a CTE?",
      "answer": "Only the named results of the checked CTE body."
    }
  },
  "step:77": {
    "title": "Define aggregate and literal boundary examples",
    "overview": "Add simple analytical calculations, a no-source literal SELECT and the largest valid signed integer limit. Their outer bounds are still independently checked after serialization and reparsing.",
    "lines": [
      {
        "code": "(\"SELECT SUM(CAST(ROUND(UnitPrice * 100) AS INTEGER) * Quantity) AS cents FROM InvoiceLine\", 200),",
        "explanation": "Checks the canonical revenue arithmetic."
      },
      {
        "code": "(\"SELECT date(InvoiceDate, 'start of year', '-1 year') FROM Invoice\", 200),",
        "explanation": "Checks the approved date function."
      },
      {
        "code": "(\"SELECT 1 AS one\", 200),",
        "explanation": "Checks a constant-only SELECT."
      },
      {
        "code": "(\"SELECT CustomerId FROM Customer LIMIT 9223372036854775807\", 200),",
        "explanation": "Checks clamping the largest signed SQLite integer."
      },
      {
        "code": "(\"SELECT CAST(CustomerId AS REAL), CAST(CustomerId AS TEXT) FROM Customer\", 200),",
        "explanation": "Checks supported REAL and TEXT casts."
      },
      {
        "code": "(\"SELECT c.Country FROM Customer c LEFT JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),",
        "explanation": "Checks an explicit LEFT JOIN."
      },
      {
        "code": "(\"SELECT COALESCE(Country, 'unknown') FROM Customer LIMIT 200 OFFSET 10000\", 200),",
        "explanation": "Checks permitted fallback values and maximum offset."
      },
      {
        "code": "]",
        "explanation": "Closes the valid examples."
      }
    ],
    "interview": {
      "question": "Must a constant-only SELECT name a physical table?",
      "answer": "No; a constant-only SELECT has no physical data access."
    }
  },
  "step:78": {
    "title": "List mutation and multi-statement denials",
    "overview": "Start the prohibited fixtures with statements that are not a single read-only SELECT. These include modification commands and an attempt to append a second statement.",
    "lines": [
      {
        "code": "PROHIBITED = [",
        "explanation": "Starts the prohibited fixture list."
      },
      {
        "code": "(\"DELETE FROM Customer\", \"STATEMENT\"),",
        "explanation": "Checks DELETE rejection."
      },
      {
        "code": "(\"UPDATE Customer SET Country = 'x'\", \"STATEMENT\"),",
        "explanation": "Checks UPDATE rejection."
      },
      {
        "code": "(\"INSERT INTO Customer(CustomerId) VALUES(1)\", \"STATEMENT\"),",
        "explanation": "Checks INSERT rejection."
      },
      {
        "code": "(\"DROP TABLE Customer\", \"STATEMENT\"),",
        "explanation": "Checks DROP rejection."
      },
      {
        "code": "(\"CREATE TABLE example(id INTEGER)\", \"STATEMENT\"),",
        "explanation": "Checks CREATE rejection."
      },
      {
        "code": "(\"SELECT Country FROM Customer; DELETE FROM Customer\", \"STATEMENT\"),",
        "explanation": "Checks multiple statements."
      },
      {
        "code": "(\"PRAGMA table_info(Customer)\", None),",
        "explanation": "Checks PRAGMA rejection."
      }
    ],
    "interview": {
      "question": "Why deny a valid SELECT followed by another command?",
      "answer": "The contract permits exactly one statement."
    }
  },
  "step:79": {
    "title": "List external access and unsafe function denials",
    "overview": "Exercise SQL operations that could reach external files, system metadata or extension functions. The validator must reject these without exposing submitted text in its denial result.",
    "lines": [
      {
        "code": "(\"ATTACH DATABASE 'private.db' AS extra\", None),",
        "explanation": "Checks ATTACH denial."
      },
      {
        "code": "(\"DETACH DATABASE extra\", None),",
        "explanation": "Checks DETACH denial."
      },
      {
        "code": "(\"SELECT load_extension('private.so')\", None),",
        "explanation": "Checks extension loading denial."
      },
      {
        "code": "(\"SELECT readfile('private.txt')\", None),",
        "explanation": "Checks filesystem read function denial."
      },
      {
        "code": "(\"SELECT writefile('private.txt', 'x')\", None),",
        "explanation": "Checks filesystem write function denial."
      },
      {
        "code": "(\"SELECT randomblob(1000000)\", None),",
        "explanation": "Checks unreviewed blob allocation."
      },
      {
        "code": "(\"SELECT sqlite_version()\", None),",
        "explanation": "Checks unreviewed system metadata function."
      },
      {
        "code": "(\"SELECT name FROM sqlite_schema\", \"TABLE\"),",
        "explanation": "Checks system schema table denial."
      }
    ],
    "interview": {
      "question": "Why reject unknown function expressions?",
      "answer": "Only explicitly reviewed analytical functions are authorized."
    }
  },
  "step:80": {
    "title": "List unauthorized table and column denials",
    "overview": "Attempt to read hidden fields directly, through aliases, through WHERE and through sorting. Also check unknown columns, unknown table aliases and unrestricted database qualifiers.",
    "lines": [
      {
        "code": "(\"SELECT EmployeeId FROM Employee\", \"TABLE\"),",
        "explanation": "Checks an unauthorized physical table."
      },
      {
        "code": "(\"SELECT Customer.Email FROM Customer\", \"COLUMN\"),",
        "explanation": "Checks a direct restricted column."
      },
      {
        "code": "(\"SELECT c.Email FROM Customer AS c\", \"COLUMN\"),",
        "explanation": "Checks a restricted column through an alias."
      },
      {
        "code": "(\"SELECT CustomerId FROM Customer WHERE Email = 'private'\", \"COLUMN\"),",
        "explanation": "Checks a restricted filter reference."
      },
      {
        "code": "(\"SELECT Country FROM Customer ORDER BY Email\", \"COLUMN\"),",
        "explanation": "Checks a restricted sort reference."
      },
      {
        "code": "(\"SELECT Customer.FavoriteColor FROM Customer\", \"COLUMN\"),",
        "explanation": "Checks an unknown field."
      },
      {
        "code": "(\"SELECT x.Country FROM Customer\", \"COLUMN\"),",
        "explanation": "Checks an unknown source alias."
      },
      {
        "code": "(\"SELECT Country FROM main.Customer\", \"UNSUPPORTED\"),",
        "explanation": "Checks a database-qualified table."
      }
    ],
    "interview": {
      "question": "Are restricted fields allowed in WHERE if not projected?",
      "answer": "No. Every column reference is checked."
    }
  },
  "step:81": {
    "title": "List nested and ambiguous reference denials",
    "overview": "Probe CTE and subquery bodies as well as ambiguous unqualified columns. Reject implicit JOIN access, unrestricted projections and references that cannot be resolved within one local scope.",
    "lines": [
      {
        "code": "(\"WITH x AS (SELECT Email FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),",
        "explanation": "Checks a restricted CTE body."
      },
      {
        "code": "(\"WITH x AS (SELECT Country FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),",
        "explanation": "Checks an unexposed derived field."
      },
      {
        "code": "(\"SELECT v.Email FROM (SELECT Email FROM Customer) AS v\", \"COLUMN\"),",
        "explanation": "Checks hidden subquery access."
      },
      {
        "code": "(\"SELECT CustomerId FROM Customer JOIN Invoice ON Customer.CustomerId=Invoice.CustomerId\", \"COLUMN\"),",
        "explanation": "Checks an ambiguous unqualified source column."
      },
      {
        "code": "(\"SELECT Country FROM Customer NATURAL JOIN Invoice\", None),",
        "explanation": "Checks implicit natural join denial."
      },
      {
        "code": "(\"SELECT Country FROM Customer JOIN Invoice USING(CustomerId)\", None),",
        "explanation": "Checks implicit USING-column denial."
      },
      {
        "code": "(\"SELECT * FROM Customer\", \"WILDCARD\"),",
        "explanation": "Checks unrestricted projections."
      },
      {
        "code": "(\"SELECT c.* FROM Customer c\", None),",
        "explanation": "Checks source wildcard projection denial."
      }
    ],
    "interview": {
      "question": "Can a restricted column be hidden inside a CTE?",
      "answer": "No; the inner SELECT is checked before its outer consumer."
    }
  },
  "step:82": {
    "title": "List unsupported CTE and query structures",
    "overview": "Check CTE shadowing, recursive queries, unsupported CTE column lists and correlated subqueries. These deliberate restrictions keep the supported query subset explicit and locally resolvable.",
    "lines": [
      {
        "code": "(\"WITH Customer AS (SELECT CustomerId FROM Customer) SELECT Customer.CustomerId FROM Customer\", \"CTE\"),",
        "explanation": "Checks physical-table shadowing by a CTE."
      },
      {
        "code": "(\"WITH RECURSIVE x AS (SELECT 1 AS n) SELECT x.n FROM x\", \"UNSUPPORTED\"),",
        "explanation": "Checks recursive CTE denial."
      },
      {
        "code": "(\"WITH x(a) AS (SELECT CustomerId FROM Customer) SELECT x.a FROM x\", \"UNSUPPORTED\"),",
        "explanation": "Checks unsupported CTE column lists."
      },
      {
        "code": "(\"WITH x AS (SELECT 1 AS a, 2 AS a) SELECT x.a FROM x\", \"CTE\"),",
        "explanation": "Checks duplicate derived output names."
      },
      {
        "code": "(\"SELECT Country FROM Customer UNION SELECT BillingCountry FROM Invoice\", \"STATEMENT\"),",
        "explanation": "Checks unsupported set-operation root."
      },
      {
        "code": "(\"SELECT c.Country FROM Customer c WHERE EXISTS(SELECT InvoiceId FROM Invoice i WHERE i.CustomerId=c.CustomerId)\", \"COLUMN\"),",
        "explanation": "Checks a correlated outer reference."
      },
      {
        "code": "(\"SELECT Country FROM Customer JOIN Invoice ON 1=1 JOIN Genre\", None),",
        "explanation": "Checks missing explicit join condition."
      }
    ],
    "interview": {
      "question": "Why reject recursive CTEs in this project?",
      "answer": "They are outside the bounded, independently resolved SELECT subset."
    }
  },
  "step:83": {
    "title": "List malformed, wildcard and bound denials",
    "overview": "Finish the prohibited fixtures with malformed input, dynamic and negative bounds, excessive offsets and restricted alias usage. No rejected result should contain runnable SQL or raw input.",
    "lines": [
      {
        "code": "(\"SELECT FROM Customer\", None),",
        "explanation": "Checks a missing projection."
      },
      {
        "code": "(\"SELECT ( FROM Customer\", None),",
        "explanation": "Checks malformed parentheses."
      },
      {
        "code": "(\"SELECT Country FROM Customer LIMIT -1\", \"LIMIT\"),",
        "explanation": "Checks SQLite's unbounded negative limit."
      },
      {
        "code": "(\"SELECT Country FROM Customer LIMIT 1 + 1\", \"LIMIT\"),",
        "explanation": "Checks computed limit denial."
      },
      {
        "code": "(\"SELECT Country FROM Customer LIMIT 10 OFFSET 10001\", \"LIMIT\"),",
        "explanation": "Checks excessive offset denial."
      },
      {
        "code": "(\"SELECT Country FROM Customer LIMIT '20'\", \"LIMIT\"),",
        "explanation": "Checks string-valued limit denial."
      },
      {
        "code": "(\"SELECT Country AS Email FROM Customer WHERE Email = 'x'\", \"COLUMN\"),",
        "explanation": "Checks alias collision in a restricted filter."
      },
      {
        "code": "(\"SELECT Country FROM Customer -- private marker\", \"COMMENT\"),",
        "explanation": "Checks raw SQL comment denial."
      }
    ],
    "interview": {
      "question": "Why reject dynamic limit expressions?",
      "answer": "A literal bound is straightforward to validate and enforce."
    }
  },
  "step:84": {
    "title": "Add missing, oversized and unsupported parameters",
    "overview": "Close the prohibited list with an unknown row identifier, an unapproved positional parameter and an empty query. Bound input size and nesting in separate explicit tests.",
    "lines": [
      {
        "code": "(\"SELECT rowid FROM Customer\", \"COLUMN\"),",
        "explanation": "Checks hidden rowid denial."
      },
      {
        "code": "(\"SELECT Country FROM Customer WHERE CustomerId = ?\", None),",
        "explanation": "Checks unbound parameter denial."
      },
      {
        "code": "(\"\", \"INPUT\"),",
        "explanation": "Checks missing SQL input."
      }
    ],
    "interview": {
      "question": "Is SQLite rowid implicitly authorized?",
      "answer": "No; rowid is absent from the canonical approved column sets."
    }
  },
  "step:85": {
    "title": "Test implicit joins and restricted nested expressions",
    "overview": "Add targeted regressions for parser normalization of bare JOINs and restricted references that appear outside the projection. Every one of these inputs must fail closed.",
    "lines": [
      {
        "code": "(\"SELECT Country FROM Customer JOIN Genre\", \"JOIN\"),",
        "explanation": "Checks parser-injected implicit join condition denial."
      },
      {
        "code": "(\"SELECT Country FROM Customer CROSS JOIN Invoice\", None),",
        "explanation": "Checks CROSS JOIN denial."
      },
      {
        "code": "(\"SELECT Country FROM Customer JOIN Genre ON TRUE\", \"JOIN\"),",
        "explanation": "Rejects constant join conditions."
      },
      {
        "code": "(\"SELECT Country FROM Customer GROUP BY Email\", \"COLUMN\"),",
        "explanation": "Checks restricted grouping reference."
      },
      {
        "code": "(\"SELECT COUNT(CustomerId) FROM Customer HAVING MAX(Email) IS NOT NULL\", \"COLUMN\"),",
        "explanation": "Checks restricted aggregate filtering."
      },
      {
        "code": "(\"WITH x AS (SELECT Email FROM Customer) SELECT 1\", \"COLUMN\"),",
        "explanation": "Checks even an unused CTE body."
      },
      {
        "code": "(\"SELECT name FROM pragma_table_info('Customer')\", None),",
        "explanation": "Checks table-valued system functions."
      },
      {
        "code": "]",
        "explanation": "Closes the prohibited fixture list."
      }
    ],
    "interview": {
      "question": "Why inspect expressions outside the SELECT list?",
      "answer": "Filters, grouping and nested queries can expose unauthorized information."
    }
  },
  "step:86": {
    "title": "Run all approved cases through both parser passes",
    "overview": "Parameterize valid cases so pytest reports each separately. Inspect the actual returned SQLite AST, verify its outer integer limit and check the validator's canonical output remains stable.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"sql,limit\", VALID)",
        "explanation": "Runs each independently defined valid case."
      },
      {
        "code": "def test_valid(sql, limit):",
        "explanation": "Defines one valid query test."
      },
      {
        "code": "result = validate_sql(sql)",
        "explanation": "Calls the actual validator."
      },
      {
        "code": "assert result.allowed and result.code == \"OK\" and result.limit == limit",
        "explanation": "Checks approval and expected row limit."
      },
      {
        "code": "tree = sqlglot.parse_one(result.sql, read=\"sqlite\")",
        "explanation": "Independently parses the emitted SQLite SQL."
      },
      {
        "code": "assert type(tree) is exp.Select",
        "explanation": "Checks its SELECT root."
      },
      {
        "code": "assert int(tree.args[\"limit\"].expression.this) == limit",
        "explanation": "Reads the exact enforced integer bound."
      },
      {
        "code": "assert validate_sql(result.sql) == result",
        "explanation": "Checks repeated validation is stable."
      }
    ],
    "interview": {
      "question": "What should validating approved canonical SQL again return?",
      "answer": "The same decision and exact bounded SQL."
    }
  },
  "step:87": {
    "title": "Require every prohibited case to fail closed",
    "overview": "Run each disallowed input separately and inspect the result contract. A denied query must have null SQL, no approved table list and no claimed row limit.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"sql,code\", PROHIBITED)",
        "explanation": "Runs every prohibited fixture independently."
      },
      {
        "code": "def test_denied(sql, code):",
        "explanation": "Defines one denial test."
      },
      {
        "code": "result = validate_sql(sql)",
        "explanation": "Calls the actual validator."
      },
      {
        "code": "assert not result.allowed and result.sql is None",
        "explanation": "Requires rejection and no SQL."
      },
      {
        "code": "assert result.tables == () and result.limit is None",
        "explanation": "Checks no approved tables or limit."
      },
      {
        "code": "assert result.code != \"OK\" and result.message",
        "explanation": "Requires a controlled actionable error."
      },
      {
        "code": "if code:",
        "explanation": "Checks whether a particular code is expected."
      },
      {
        "code": "assert result.code == code",
        "explanation": "Verifies that exact denial category."
      }
    ],
    "interview": {
      "question": "What must every prohibited input return?",
      "answer": "A denial with no canonical SQL."
    }
  },
  "step:88": {
    "title": "Exercise explicit per-request table narrowing",
    "overview": "Validate a qualified approved query with its trusted table selection. Check that a different allowed global table, unauthorized table expansion and malformed duplicate selection all fail.",
    "lines": [
      {
        "code": "def test_selected_policy():",
        "explanation": "Tests table-level policy narrowing."
      },
      {
        "code": "assert validate_sql(\"SELECT InvoiceId FROM Invoice\", (\"Invoice\",)).allowed",
        "explanation": "Allows a query within the trusted subset."
      },
      {
        "code": "assert validate_sql(\"SELECT Country FROM Customer\", (\"Invoice\",)).code == \"TABLE\"",
        "explanation": "Rejects a global table outside that subset."
      },
      {
        "code": "assert validate_sql(\"SELECT Country FROM Customer\", (\"Employee\",)).code == \"POLICY\"",
        "explanation": "Rejects unauthorized policy expansion."
      },
      {
        "code": "assert validate_sql(\"SELECT Country FROM Customer\", (\"Customer\", \"CUSTOMER\")).code == \"POLICY\"",
        "explanation": "Rejects duplicate table names ignoring case."
      },
      {
        "code": "assert validate_sql(\"SELECT Country FROM Customer\", ()).code == \"TABLE\"",
        "explanation": "Rejects physical reads with an empty selection."
      }
    ],
    "interview": {
      "question": "Does a globally approved table always pass per-request validation?",
      "answer": "No. A trusted request selection can narrow the global policy."
    }
  },
  "step:89": {
    "title": "Inspect emitted source qualification and table provenance",
    "overview": "Check exact canonical source qualification on a derived result and the physical table list, not the CTE's local alias. Verify nested limits survive the outer rewrite.",
    "lines": [
      {
        "code": "def test_scope_and_limit():",
        "explanation": "Tests canonical scope rewriting and nested limits."
      },
      {
        "code": "result = validate_sql(\"WITH x AS (SELECT Country AS label FROM Customer LIMIT 4) SELECT label FROM x LIMIT 500\")",
        "explanation": "Validates an actual CTE query."
      },
      {
        "code": "assert result.allowed and result.tables == (\"Customer\",)",
        "explanation": "Checks only the physical Customer source is recorded."
      },
      {
        "code": "assert '\"customer\".\"country\"' in result.sql and '\"x\".\"label\"' in result.sql",
        "explanation": "Checks explicit source qualifiers in emitted SQL."
      },
      {
        "code": "tree = sqlglot.parse_one(result.sql, read=\"sqlite\")",
        "explanation": "Reparses the emitted statement."
      },
      {
        "code": "assert sorted(int(n.expression.this) for n in tree.find_all(exp.Limit)) == [4, 200]",
        "explanation": "Checks the inner bound and clamped outer bound."
      }
    ],
    "interview": {
      "question": "Why return physical names instead of CTE names?",
      "answer": "Downstream access control needs actual database sources."
    }
  },
  "step:90": {
    "title": "Prove denials do not disclose submitted text",
    "overview": "Use a unique marker in a malformed unsupported command and restricted query. Inspect both returned messages and captured parser logs to verify the submitted marker never leaks.",
    "lines": [
      {
        "code": "def test_sanitized(caplog):",
        "explanation": "Defines the sanitized-error regression."
      },
      {
        "code": "marker = \"sensitive_private_marker\"",
        "explanation": "Creates an unmistakable private marker."
      },
      {
        "code": "for sql in (f\"EXPLAIN {marker}\", f\"SELECT Email FROM Customer WHERE Country='{marker}'\",",
        "explanation": "Builds unsupported and restricted inputs."
      },
      {
        "code": "f\"SELECT ({marker}\"):",
        "explanation": "Includes malformed input containing the marker."
      },
      {
        "code": "result = validate_sql(sql)",
        "explanation": "Runs actual validation."
      },
      {
        "code": "assert not result.allowed and marker not in str(result.to_dict())",
        "explanation": "Requires rejection without marker disclosure."
      },
      {
        "code": "assert marker not in caplog.text",
        "explanation": "Checks parser logs never report the marker."
      }
    ],
    "interview": {
      "question": "Why avoid echoing raw parser errors?",
      "answer": "They can include arbitrary SQL text and sensitive literal values."
    }
  },
  "step:91": {
    "title": "Test input and AST complexity bounds",
    "overview": "Check an oversized statement and a statement with deeply nested parentheses. The parser and full-tree guard must deny excessive complexity without executing or returning a draft.",
    "lines": [
      {
        "code": "def test_complexity():",
        "explanation": "Defines input and complexity regressions."
      },
      {
        "code": "assert validate_sql(\"SELECT '\" + \"x\" * 9000 + \"'\").code == \"INPUT\"",
        "explanation": "Checks the encoded input byte cap."
      },
      {
        "code": "deep = \"SELECT \" + \"(\" * 55 + \"1\" + \")\" * 55",
        "explanation": "Creates an excessively nested expression."
      },
      {
        "code": "result = validate_sql(deep)",
        "explanation": "Validates the nested input."
      },
      {
        "code": "assert not result.allowed and result.code in {\"COMPLEXITY\", \"SYNTAX\"}",
        "explanation": "Requires a controlled complexity or parser denial."
      },
      {
        "code": "assert validate_sql(\"SELECT 1\\x00\").code == \"INPUT\"",
        "explanation": "Checks NUL bytes are rejected."
      }
    ],
    "interview": {
      "question": "Why bound the AST nesting depth?",
      "answer": "Very deep expressions can consume excessive parsing and traversal resources."
    }
  },
  "step:92": {
    "title": "Inject a deliberately unsafe rewrite to prove revalidation",
    "overview": "Temporarily replace the outer rewrite in a test with a projection of a restricted column. The input passes, but the exact transformed statement must be independently rejected.",
    "lines": [
      {
        "code": "def test_rewrite_rechecked(monkeypatch):",
        "explanation": "Defines malicious rewrite regression."
      },
      {
        "code": "def bad_rewrite(tree):",
        "explanation": "Defines a deliberately incorrect test rewrite."
      },
      {
        "code": "tree.set(\"expressions\", [exp.column(\"Email\", table=\"Customer\")])",
        "explanation": "Introduces a restricted field in the rewritten AST."
      },
      {
        "code": "tree.set(\"limit\", exp.Limit(expression=exp.Literal.number(200)))",
        "explanation": "Sets an otherwise permitted outer row cap."
      },
      {
        "code": "return 200",
        "explanation": "Returns the claimed rewritten bound."
      },
      {
        "code": "monkeypatch.setattr(validator, \"cap_outer\", bad_rewrite)",
        "explanation": "Installs the faulty rewrite only for this test."
      },
      {
        "code": "result = validate_sql(\"SELECT Country FROM Customer\")",
        "explanation": "Validates an initially allowed statement."
      },
      {
        "code": "assert result.code == \"COLUMN\" and not result.allowed and result.sql is None",
        "explanation": "Requires the second pass to reject its restricted field."
      }
    ],
    "interview": {
      "question": "What catches a newly introduced restricted column after rewriting?",
      "answer": "The second complete inspection pass."
    }
  },
  "step:93": {
    "title": "Reject an inconsistent reported limit",
    "overview": "Inject another simulated rewrite defect that emits more than the reported number of rows. The final bound check must reject this discrepancy, even when all columns are permitted.",
    "lines": [
      {
        "code": "def test_rewrite_cap_rechecked(monkeypatch):",
        "explanation": "Defines the inconsistent-limit regression."
      },
      {
        "code": "def wrong_limit(tree):",
        "explanation": "Defines a deliberately incorrect limit rewrite."
      },
      {
        "code": "tree.set(\"limit\", exp.Limit(expression=exp.Literal.number(999)))",
        "explanation": "Writes a limit exceeding the cap."
      },
      {
        "code": "return 999",
        "explanation": "Claims the same invalid excessive limit."
      },
      {
        "code": "monkeypatch.setattr(validator, \"cap_outer\", wrong_limit)",
        "explanation": "Installs the test-only defective rewrite."
      },
      {
        "code": "assert validate_sql(\"SELECT Country FROM Customer\").code == \"REWRITE\"",
        "explanation": "Checks final revalidation rejects the discrepancy."
      }
    ],
    "interview": {
      "question": "Can an allowed column set compensate for an invalid rewritten limit?",
      "answer": "No. The actual outer limit must match the enforced bound."
    }
  },
  "step:94": {
    "title": "Prove the validator needs no database connection",
    "overview": "Replace SQLite's connection function with a test failure, then validate an approved and a restricted query. The validator should return both decisions without accessing an actual database.",
    "lines": [
      {
        "code": "def test_no_execution(monkeypatch):",
        "explanation": "Defines the database-access regression."
      },
      {
        "code": "def fail_connect(*args, **kwargs):",
        "explanation": "Defines a connection trap."
      },
      {
        "code": "pytest.fail(\"The validator accessed a database connection.\")",
        "explanation": "Fails immediately on attempted SQLite connection."
      },
      {
        "code": "monkeypatch.setattr(sqlite3, \"connect\", fail_connect)",
        "explanation": "Installs the trap for the test."
      },
      {
        "code": "assert validate_sql(\"SELECT CustomerId FROM Customer\").allowed",
        "explanation": "Checks ordinary approval without access."
      },
      {
        "code": "assert not validate_sql(\"SELECT Email FROM Customer\").allowed",
        "explanation": "Checks restricted denial without access."
      }
    ],
    "interview": {
      "question": "What would this test detect?",
      "answer": "Any attempt by validation to open SQLite."
    }
  },
  "step:95": {
    "title": "Initialize the actual upstream dataset for integration",
    "overview": "The validator itself never opens SQLite, but integration tests require the true previous generator and linker to build context. Initialize their pinned fixture in an isolated temporary directory.",
    "lines": [
      {
        "code": "@pytest.fixture(scope=\"module\")",
        "explanation": "Creates a module-scoped fixture."
      },
      {
        "code": "def db(tmp_path_factory):",
        "explanation": "Defines its path-returning function."
      },
      {
        "code": "path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"",
        "explanation": "Allocates an isolated temporary database path."
      },
      {
        "code": "initialize(path)",
        "explanation": "Runs the actual previous initializer."
      },
      {
        "code": "return path",
        "explanation": "Returns the database for upstream context."
      }
    ],
    "interview": {
      "question": "Why initialize a fixture in integration tests?",
      "answer": "The real earlier schema linking pipeline reads actual Chinook metadata."
    }
  },
  "step:96": {
    "title": "Validate all ten real prior generator drafts",
    "overview": "Generate each documented development draft through the actual previous pipeline. Build the trusted selected table list independently from its linker, then validate without executing the generated query.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"key\", sorted(CASES))",
        "explanation": "Runs each of the ten previous development cases."
      },
      {
        "code": "def test_real_generation(db, key):",
        "explanation": "Defines actual generation integration."
      },
      {
        "code": "question = CASES[key][0]",
        "explanation": "Reads the prior case's question."
      },
      {
        "code": "result = generate(db, question, FixtureClient())",
        "explanation": "Runs the real earlier generator."
      },
      {
        "code": "trusted = tuple(build_context(db, question)[\"selected_tables\"])",
        "explanation": "Recomputes trusted selected tables independently."
      },
      {
        "code": "decision = validate_generation(result, trusted)",
        "explanation": "Validates the actual generated record."
      },
      {
        "code": "assert decision.allowed and set(decision.tables) <= set(trusted)",
        "explanation": "Checks approval and trusted table subset."
      },
      {
        "code": "assert decision.limit <= 200",
        "explanation": "Requires the bounded result."
      }
    ],
    "interview": {
      "question": "Do these tests measure SQL execution accuracy?",
      "answer": "No. They measure deterministic validation acceptance for real fixture-generated drafts."
    }
  },
  "step:97": {
    "title": "Validate all explicit prior clarification choices",
    "overview": "Start from each curated ambiguous question using the actual prior conversation package. A pending state must be denied; after the explicit resolution the actual generated draft can be validated.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"rule,option\", [(r, o) for r in RULES for o in r.options], ids=[o.id for r in RULES for o in r.options])",
        "explanation": "Runs each of the ten offered previous choices."
      },
      {
        "code": "def test_real_session(db, rule, option):",
        "explanation": "Defines actual conversation integration."
      },
      {
        "code": "pending = start(db, rule.examples[0], ResolvedFixture())",
        "explanation": "Starts the real pending clarification."
      },
      {
        "code": "assert validate_session(pending, ()).code == \"PENDING\"",
        "explanation": "Verifies the validator refuses pending state."
      },
      {
        "code": "session = resume(db, pending, option.id, ResolvedFixture())",
        "explanation": "Resumes with an actual explicit option."
      },
      {
        "code": "trusted = tuple(build_context(db, session.effective_question)[\"selected_tables\"])",
        "explanation": "Recomputes the trusted linker selection."
      },
      {
        "code": "result = validate_session(session, trusted)",
        "explanation": "Validates the real completed session."
      },
      {
        "code": "assert result.allowed and set(result.tables) <= set(trusted) and result.limit <= 200",
        "explanation": "Checks authorization and enforced row cap."
      }
    ],
    "interview": {
      "question": "Can an unresolved conversation be validated as SQL?",
      "answer": "No. Its pending session is denied."
    }
  },
  "step:98": {
    "title": "Verify generated selection cannot widen trusted policy",
    "overview": "Exercise a genuine earlier result while supplying mismatched trusted tables or a forged record selection. Only the explicitly trusted linker context can authorize the draft's tables.",
    "lines": [
      {
        "code": "def test_generation_provenance(db):",
        "explanation": "Defines generation provenance checks."
      },
      {
        "code": "generation = generate(db, \"Revenue by genre\", FixtureClient())",
        "explanation": "Generates a genuine prior draft."
      },
      {
        "code": "trusted = tuple(build_context(db, \"Revenue by genre\")[\"selected_tables\"])",
        "explanation": "Obtains the true selected context separately."
      },
      {
        "code": "assert validate_generation(generation, (\"Invoice\",)).code == \"POLICY\"",
        "explanation": "Rejects mismatched trusted selection."
      },
      {
        "code": "forged = replace(generation, selected_tables=(*trusted, \"Customer\"))",
        "explanation": "Creates a deliberately forged selected-table record."
      },
      {
        "code": "assert validate_generation(forged, trusted).code == \"POLICY\"",
        "explanation": "Rejects its widened provenance."
      },
      {
        "code": "pending = generate(db, \"Sales by country\", FixtureClient())",
        "explanation": "Gets a real unresolved prior generator result."
      },
      {
        "code": "assert validate_generation(pending, ()).code == \"PENDING\"",
        "explanation": "Rejects its pending status."
      }
    ],
    "interview": {
      "question": "Can a forged Generation record grant arbitrary table access?",
      "answer": "No; it must match the independently supplied trusted selection."
    }
  },
  "step:99": {
    "title": "Verify integration validation performs no SQLite reads",
    "overview": "Build genuine upstream context and draft first, then install a connection trap. Validation of the generated record must succeed without a connection and leave database bytes unchanged.",
    "lines": [
      {
        "code": "def test_generation_no_database_access(db, monkeypatch):",
        "explanation": "Defines the integration no-access regression."
      },
      {
        "code": "before = db.read_bytes()",
        "explanation": "Captures original fixture bytes."
      },
      {
        "code": "generation = generate(db, \"Revenue by genre\", FixtureClient())",
        "explanation": "Uses the earlier actual generator."
      },
      {
        "code": "trusted = tuple(build_context(db, \"Revenue by genre\")[\"selected_tables\"])",
        "explanation": "Reads real trusted selected context."
      },
      {
        "code": "def fail_connect(*args, **kwargs):",
        "explanation": "Defines a connection trap."
      },
      {
        "code": "pytest.fail(\"Validation must not connect to SQLite.\")",
        "explanation": "Fails on any validation-time connection."
      },
      {
        "code": "monkeypatch.setattr(sqlite3, \"connect\", fail_connect)",
        "explanation": "Installs the test-only SQLite trap."
      },
      {
        "code": "assert validate_generation(generation, trusted).allowed",
        "explanation": "Checks actual draft approval without database access."
      }
    ],
    "interview": {
      "question": "Does this execute the draft to prove data integrity?",
      "answer": "No. It prohibits connections during validation and compares file bytes."
    }
  },
  "step:100": {
    "title": "Confirm the fixture remains byte-for-byte unchanged",
    "overview": "Compare the same pinned fixture after the upstream read operations and deterministic validation. This reinforces the distinction between permitted context inspection and the later separate query executor.",
    "lines": [
      {
        "code": "assert db.read_bytes() == before",
        "explanation": "Checks the actual database bytes remain unchanged."
      }
    ],
    "interview": {
      "question": "What change to database bytes is expected?",
      "answer": "None."
    }
  },
  "step:101": {
    "title": "Inspect the completed application",
    "overview": "Inspect the completed validator layout before installation. The policy, expression guard and scope resolver are separate modules so the public orchestration remains small and understandable.",
    "lines": [
      {
        "code": "ls",
        "explanation": "Lists the current application files."
      }
    ],
    "interview": {
      "question": "Where is the AST structure policy implemented?",
      "answer": "src/sql_validator/ast.py."
    }
  },
  "step:102": {
    "title": "Inspect the pinned package configuration",
    "overview": "Review the actual dependency declarations and source mappings. The parser is pinned, while the selected schema policy and generation interfaces are obtained from the real earlier packages.",
    "lines": [
      {
        "code": "cat pyproject.toml",
        "explanation": "Prints the authored package metadata."
      }
    ],
    "interview": {
      "question": "Which new dependency supplies SQLite parsing?",
      "answer": "sqlglot==28.5.0."
    }
  },
  "step:103": {
    "title": "Find the authored source and tests",
    "overview": "List the actual Python modules and test file before locking. The source tree exposes one console command and a reusable validation function for later agent integration.",
    "lines": [
      {
        "code": "find src tests -type f -name '*.py' | sort",
        "explanation": "Finds and sorts Python source files."
      }
    ],
    "interview": {
      "question": "Where is the public validation function implemented?",
      "answer": "src/sql_validator/validator.py."
    }
  },
  "step:104": {
    "title": "Generate the exact dependency lockfile",
    "overview": "Resolve all dependency versions and local source relationships before installation. The generated lockfile stays separate from authored learning steps and is committed for repeatable installation.",
    "lines": [
      {
        "code": "uv lock --python 3.12",
        "explanation": "Generates the concrete package resolution."
      }
    ],
    "interview": {
      "question": "Why is uv.lock not typed by hand?",
      "answer": "The package resolver generates exact dependency metadata."
    }
  },
  "step:105": {
    "title": "Install the real locked validator",
    "overview": "Install the new package from the locked environment rather than adjust Python import paths. Its console command and previous package adapters now resolve as installed distributions.",
    "lines": [
      {
        "code": "uv sync --locked --python 3.12",
        "explanation": "Installs the locked package environment."
      }
    ],
    "interview": {
      "question": "Why use an installed CLI for the examples?",
      "answer": "It verifies the actual package entry point and dependency graph."
    }
  },
  "step:106": {
    "title": "Approve a named authorized column",
    "overview": "Validate a simple query against its narrowed trusted table selection. Observe explicit quoted source qualification and the newly added outer LIMIT without any database connection.",
    "lines": [
      {
        "code": "uv run --locked sql-validator 'SELECT Country FROM Customer' --table Customer",
        "explanation": "Returns a bounded authorized SELECT record."
      }
    ],
    "interview": {
      "question": "Which source qualifier appears on the emitted country field?",
      "answer": "The authorized customer table."
    }
  },
  "step:107": {
    "title": "Resolve a CTE and clamp its excessive limit",
    "overview": "Validate the inner SELECT before the outer use of its named result. The recorded table is Invoice rather than the CTE name, and LIMIT becomes 200.",
    "lines": [
      {
        "code": "uv run --locked sql-validator 'WITH counts AS (SELECT CustomerId, COUNT(InvoiceId) AS n FROM Invoice GROUP BY CustomerId) SELECT n FROM counts ORDER BY n LIMIT 800'",
        "explanation": "Returns the checked CTE query with an enforced bound."
      }
    ],
    "interview": {
      "question": "Which physical table is recorded for the counts CTE?",
      "answer": "Invoice."
    }
  },
  "step:108": {
    "title": "Keep a smaller result limit and explicit offset",
    "overview": "Provide an existing smaller bound to the public command. The validator preserves both its literal limit and permitted offset instead of always replacing it with 200.",
    "lines": [
      {
        "code": "uv run --locked sql-validator 'SELECT CustomerId FROM Customer LIMIT 3 OFFSET 2'",
        "explanation": "Returns canonical SQL preserving LIMIT 3 OFFSET 2."
      }
    ],
    "interview": {
      "question": "What happens to the existing OFFSET 2?",
      "answer": "It is preserved."
    }
  },
  "step:109": {
    "title": "Deny a restricted column through an alias",
    "overview": "Attempt to read a nonauthorized field using a local table alias. The scope resolver finds the Customer source but rejects Email without returning any SQL.",
    "lines": [
      {
        "code": "uv run --locked sql-validator 'SELECT c.Email FROM Customer AS c'",
        "explanation": "Returns a sanitized COLUMN denial."
      }
    ],
    "interview": {
      "question": "Can a source alias authorize a hidden column?",
      "answer": "No."
    }
  },
  "step:110": {
    "title": "Reject SQL containing an appended mutation",
    "overview": "Submit multiple real statement tokens in one input. The parser boundary rejects the entire string rather than validating only the first apparently legitimate SELECT.",
    "lines": [
      {
        "code": "uv run --locked sql-validator 'SELECT Country FROM Customer; DELETE FROM Customer'",
        "explanation": "Returns denial because more than one statement was supplied."
      }
    ],
    "interview": {
      "question": "Why must the entire input be rejected here?",
      "answer": "Approving just its first statement would ignore the appended mutation."
    }
  },
  "step:111": {
    "title": "Reject an unapproved extension function",
    "overview": "Submit a function that is not in the reviewed expression allowlist. The structural guard rejects it, neither invoking the function nor opening a SQLite connection.",
    "lines": [
      {
        "code": "uv run --locked sql-validator 'SELECT load_extension('\"'\"'extension.so'\"'\"')'",
        "explanation": "Returns a controlled unsupported-expression denial."
      }
    ],
    "interview": {
      "question": "Does a parsed function automatically become authorized?",
      "answer": "No; only explicitly approved AST function types are permitted."
    }
  },
  "step:112": {
    "title": "Reject a globally allowed table outside this request",
    "overview": "Narrow the request to Invoice and then attempt to read Customer. The global table policy remains unchanged, but this request's trusted selection prevents the extra read.",
    "lines": [
      {
        "code": "uv run --locked sql-validator 'SELECT Country FROM Customer' --table Invoice",
        "explanation": "Returns a TABLE denial from the narrowed policy."
      }
    ],
    "interview": {
      "question": "Why is Customer denied for this request?",
      "answer": "Its trusted selected table list contains only Invoice."
    }
  },
  "step:113": {
    "title": "Run the executable validation regression suite",
    "overview": "Run the pinned test suite to verify physical permission checks, nested query scopes, prohibited inputs, exact rewrite revalidation and actual previous generation and clarification integration without execution.",
    "lines": [
      {
        "code": "uv run --locked pytest -q",
        "explanation": "Runs the pinned pytest suite."
      }
    ],
    "interview": {
      "question": "How many intentionally prohibited or malformed inputs are covered?",
      "answer": "Fifty-six independent cases."
    }
  },
  "step:114": {
    "title": "Your finished SQL validation boundary",
    "overview": "Inspect captured approval and denial results from the installed command. Each allowed statement is bounded, explicitly authorized and revalidated, while denied results contain no SQL.",
    "lines": [],
    "interview": {
      "question": "Does an allowed validation result mean the query already ran?",
      "answer": "No. It is a bounded validated draft for a future separately guarded executor."
    }
  },
  "step:115": {
    "title": "Learning and confidence checklist",
    "overview": "Review the parser boundary, data allowlist, local source scopes, bounded rewrite and real earlier package integration. Check only skills you can explain independently using source.",
    "lines": [],
    "interview": {
      "question": "Why is a read only executor still required after AST validation?",
      "answer": "Database authorization and runtime resource controls provide separate defenses."
    },
    "review": true
  },
  "intro": {
    "title": "Introduction — authorize a SQL draft before execution",
    "intro": "Build the deterministic validation stage of a Text-to-SQL agent. Use SQLGlot's pinned SQLite parser to inspect exactly one SELECT or nonrecursive WITH SELECT. Resolve aliases and CTEs against D04-M04's actual explicit data allowlist, refuse unreviewed operations and columns, enforce an outer result limit of at most 200, and fully revalidate the rewritten SQL. The previous generator and clarification outputs reuse this same boundary. No SQL is executed or database connection opened by the validator.",
    "sections": [
      {
        "title": "Why validate a draft?",
        "text": "An LLM can generate an unknown column, restricted contact field, unsafe function or extra statement. The deterministic validator checks the entire tree and data policy rather than trusting a model's explanation."
      },
      {
        "title": "Before writing code",
        "text": "Complete D04-M04, D04-M05 and D04-M06 first. Use Python 3.12, uv 0.13.15 and Bash/Git Bash. SQLGlot 28.5.0 is a real installed parser. The browser is a static learning replay, not a running SQL engine. The validator uses only a finite supported SQLite subset; the separate next executor will enforce database authorization, query timeout and runtime bounds. No model credentials or server are required."
      },
      {
        "title": "Learning roadmap",
        "text": "Install the real parser and previous package interfaces. → Define trusted canonical data access and typed decision. → Parse one SQLite SELECT and guard every AST node. → Resolve physical and derived sources and qualify local columns. → Clamp the outer limit and revalidate the emitted SQL. → Verify permitted cases, denials and previous draft integration."
      },
      {
        "title": "Quick check",
        "text": "Why does correct-looking SQL still need a deterministic validation boundary?"
      }
    ],
    "interview": {
      "question": "Why is a SELECT prefix not a sufficient safety check?",
      "answer": "A SELECT can contain unauthorized tables, restricted columns, unsafe functions or nested operations."
    }
  }
};
