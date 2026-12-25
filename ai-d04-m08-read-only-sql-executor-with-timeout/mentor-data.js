window.MINI_MENTOR = {
  "step:1": {
    "title": "Locate the repository workspace",
    "overview": "Start inside the existing repository so the new executor can install the real prior SQL validator. This project will add database execution behind its deterministic boundary.",
    "lines": [
      {
        "code": "pwd",
        "explanation": "Displays the current working directory."
      }
    ],
    "interview": {
      "question": "Why start from the repository checkout?",
      "answer": "The earlier validator is a local repository dependency."
    }
  },
  "step:2": {
    "title": "Create the independent executor application",
    "overview": "Create a separate application for bounded read only execution rather than modifying generation or validation. Keep the previous mini projects available as independent learning examples.",
    "lines": [
      {
        "code": "mkdir -p ai-d04-m08-read-only-sql-executor-with-timeout/project",
        "explanation": "Creates the new application directory."
      }
    ],
    "interview": {
      "question": "What new responsibility belongs to this project?",
      "answer": "Executing approved SQL safely and returning bounded structured results."
    }
  },
  "step:3": {
    "title": "Enter the executor project",
    "overview": "Enter the new directory before writing package configuration and source. Subsequent commands install the executor and run its own local tests from this application directory.",
    "lines": [
      {
        "code": "cd ai-d04-m08-read-only-sql-executor-with-timeout/project",
        "explanation": "Changes the working directory."
      }
    ],
    "interview": {
      "question": "Where will the virtual environment be created?",
      "answer": "Inside this project's directory."
    }
  },
  "step:4": {
    "title": "Confirm Python 3.12",
    "overview": "Check Python's version before using its SQLite database configuration API. The executor reuses the same interpreter release as earlier projects and needs no external database server.",
    "lines": [
      {
        "code": "python --version",
        "explanation": "Displays the Python release."
      }
    ],
    "interview": {
      "question": "Which Python release provides the tested SQLite configuration interface?",
      "answer": "Python 3.12."
    }
  },
  "step:5": {
    "title": "Confirm the tested package manager",
    "overview": "Check the package manager used by the previous validator before creating dependency metadata. A generated lockfile will reproduce the installed packages for local and automated checks.",
    "lines": [
      {
        "code": "uv --version",
        "explanation": "Prints the installed uv version."
      }
    ],
    "interview": {
      "question": "What does uv sync install?",
      "answer": "The package and its resolved dependencies."
    }
  },
  "step:6": {
    "title": "Create the executor source directory",
    "overview": "Create the importable source directory before implementing the executor. Separate runtime deadlines, connection guards, row collection and public orchestration so each stage has one responsibility.",
    "lines": [
      {
        "code": "mkdir -p src/sql_executor",
        "explanation": "Creates the executor package folder."
      }
    ],
    "interview": {
      "question": "Why separate connection guards from result handling?",
      "answer": "They enforce different boundaries and can be tested independently."
    }
  },
  "step:7": {
    "title": "Create the regression test directory",
    "overview": "Create a test folder before implementing the application. The regression suite will run actual SQLite queries against the pinned Chinook fixture and check independent database protections.",
    "lines": [
      {
        "code": "mkdir -p tests",
        "explanation": "Creates the regression test folder."
      }
    ],
    "interview": {
      "question": "Which dataset will supply the real execution examples?",
      "answer": "The existing official pinned Chinook fixture."
    }
  },
  "file:pyproject.toml": {
    "title": "Create the package configuration",
    "overview": "Create an empty package configuration before declaring its backend and dependencies. The executor will reuse the real validated draft contract instead of rebuilding an alternative parser.",
    "lines": [
      {
        "code": "touch pyproject.toml",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "What does pyproject.toml describe?",
      "answer": "Package metadata, dependencies and installed commands."
    }
  },
  "step:9": {
    "title": "Pin the existing build backend",
    "overview": "Use the same setuptools build backend as earlier Python mini projects. Pin the version so the small executor package installs consistently in the tested local environment.",
    "lines": [
      {
        "code": "[build-system]",
        "explanation": "Starts the build system settings."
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
      "question": "Which build backend do we use?",
      "answer": "setuptools.build_meta."
    }
  },
  "step:10": {
    "title": "Declare actual prior application dependencies",
    "overview": "Name the new distribution and depend on the actual prior validator and Chinook package. Generation and clarification interfaces are installed transitively for genuine integration tests.",
    "lines": [
      {
        "code": "[project]",
        "explanation": "Starts project metadata."
      },
      {
        "code": "name = \"sql-executor\"",
        "explanation": "Names the executor distribution."
      },
      {
        "code": "version = \"0.1.0\"",
        "explanation": "Declares its first version."
      },
      {
        "code": "requires-python = \">=3.12,<3.13\"",
        "explanation": "Requires the tested Python minor release."
      },
      {
        "code": "dependencies = [\"sql-validator==0.1.0\", \"chinook-gold==0.1.0\"]",
        "explanation": "Pins real validator and Chinook dependencies."
      }
    ],
    "interview": {
      "question": "Which package supplies the already validated SQL contract?",
      "answer": "sql-validator 0.1.0."
    }
  },
  "step:11": {
    "title": "Locate the real validator and SQL pipeline",
    "overview": "Specify the local repository paths used by the validator and its upstream packages. This preserves their existing implementations and makes the previous generation contract directly reusable.",
    "lines": [
      {
        "code": "[tool.uv.sources]",
        "explanation": "Starts local package source mappings."
      },
      {
        "code": "sql-validator = { path = \"../../ai-d04-m07-sql-ast-and-data-access-validator/project\" }",
        "explanation": "Locates the actual AST validator."
      },
      {
        "code": "sql-clarify = { path = \"../../ai-d04-m06-ambiguous-question-clarification/project\" }",
        "explanation": "Locates its clarification dependency."
      },
      {
        "code": "sql-draft = { path = \"../../ai-d04-m05-text-to-sql-generator/project\" }",
        "explanation": "Locates its generation dependency."
      },
      {
        "code": "schema-link = { path = \"../../ai-d04-m04-schema-linking/project\" }",
        "explanation": "Locates the canonical data policy."
      },
      {
        "code": "business-glossary = { path = \"../../ai-d04-m03-business-glossary/project\" }",
        "explanation": "Locates the existing business glossary."
      }
    ],
    "interview": {
      "question": "Why point uv at earlier project directories?",
      "answer": "To install the exact existing source rather than duplicating its logic."
    }
  },
  "step:12": {
    "title": "Resolve the remaining pinned local packages",
    "overview": "Complete the local source mappings so the actual SQL pipeline and official fixture install together. The executor uses the standard sqlite3 module rather than another database client.",
    "lines": [
      {
        "code": "chinook-gold = { path = \"../../ai-d04-m02-chinook-gold-dataset/project\" }",
        "explanation": "Locates the official dataset initializer."
      },
      {
        "code": "store-sql = { path = \"../../ai-d04-m01-sql-query-fundamentals/project\" }",
        "explanation": "Locates the original SQL package."
      },
      {
        "code": "structured-output-generator = { path = \"../../ai-d01-m02-structured-output-generator/project\" }",
        "explanation": "Locates the previous typed output package."
      },
      {
        "code": "prompt-controls = { path = \"../../ai-d01-m26-model-messages-and-prompts/project\" }",
        "explanation": "Locates the model message contract."
      }
    ],
    "interview": {
      "question": "Does SQLite execution require a paid service?",
      "answer": "No. It uses the Python standard library and a local database file."
    }
  },
  "step:13": {
    "title": "Register the installed executor command",
    "overview": "Expose a local console command for validating and executing SQL against a supplied database path. Configure source discovery and pin pytest for the actual runtime tests.",
    "lines": [
      {
        "code": "[project.scripts]",
        "explanation": "Starts console script mappings."
      },
      {
        "code": "sql-executor = \"sql_executor.cli:main\"",
        "explanation": "Registers the executor CLI."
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
        "explanation": "Pins the verified pytest version."
      }
    ],
    "interview": {
      "question": "Which function is called by sql-executor?",
      "answer": "sql_executor.cli.main."
    }
  },
  "file:src/sql_executor/__init__.py": {
    "title": "Create the executor package initializer",
    "overview": "Create the empty initializer before assigning the public module version. A separate package allows later agent graphs to import this bounded execution boundary without changing earlier projects.",
    "lines": [
      {
        "code": "touch src/sql_executor/__init__.py",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "Why give the executor a separate package?",
      "answer": "Execution is independent of draft generation and validation."
    }
  },
  "step:15": {
    "title": "Expose the executor version",
    "overview": "Declare the initial module version matching the installed distribution. Subsequent projects can rely on this public contract while the prior SQL AST validator remains unchanged.",
    "lines": [
      {
        "code": "__version__ = \"0.1.0\"",
        "explanation": "Declares the module version."
      }
    ],
    "interview": {
      "question": "What is the version of sql_executor?",
      "answer": "0.1.0."
    }
  },
  "file:src/sql_executor/contract.py": {
    "title": "Create the structured execution result",
    "overview": "Define the result contract before connecting to SQLite. A caller needs to distinguish successful rows, validation denial, database error, cancellation and timeout without reading raw exceptions.",
    "lines": [
      {
        "code": "touch src/sql_executor/contract.py",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "Why use a structured result?",
      "answer": "The later agent can route based on the status and stable code."
    }
  },
  "step:17": {
    "title": "Define supported SQLite return values",
    "overview": "Import the immutable record and monotonic clock utilities. SQLite results can contain nulls, integers, floating point values and strings; the public contract will reject unsupported binary values.",
    "lines": [
      {
        "code": "from dataclasses import asdict, dataclass",
        "explanation": "Imports typed record and serialization tools."
      },
      {
        "code": "from time import monotonic",
        "explanation": "Imports a clock that cannot move backwards."
      },
      {
        "code": "SqlValue = int | float | str | None",
        "explanation": "Defines the supported JSON-compatible SQLite values."
      }
    ],
    "interview": {
      "question": "Which four value types are supported?",
      "answer": "Integer, float, string and null."
    }
  },
  "step:18": {
    "title": "Define immutable outcome and latency fields",
    "overview": "Create a frozen result record with an explicit execution status and stable code. Measured elapsed milliseconds are included for successful queries and for controlled failed outcomes.",
    "lines": [
      {
        "code": "@dataclass(frozen=True)",
        "explanation": "Creates an immutable outcome record."
      },
      {
        "code": "class Execution:",
        "explanation": "Defines the public execution type."
      },
      {
        "code": "status: str",
        "explanation": "Stores the execution status."
      },
      {
        "code": "code: str",
        "explanation": "Stores the stable outcome code."
      },
      {
        "code": "message: str",
        "explanation": "Stores the safe message."
      },
      {
        "code": "elapsed_ms: float",
        "explanation": "Stores measured elapsed milliseconds."
      },
      {
        "code": "columns: tuple[str, ...] = ()",
        "explanation": "Stores ordered column labels."
      },
      {
        "code": "rows: tuple[tuple[SqlValue, ...], ...] = ()",
        "explanation": "Stores completed rows as tuples."
      }
    ],
    "interview": {
      "question": "What distinguishes an approved validator result from an execution result?",
      "answer": "Execution includes elapsed time and returned rows or a controlled failure."
    }
  },
  "step:19": {
    "title": "Serialize rows and derive the row count",
    "overview": "Derive row count from the actual completed rows instead of accepting an independent count that could disagree. Convert the immutable record into a JSON friendly dictionary.",
    "lines": [
      {
        "code": "@property",
        "explanation": "Declares a computed property."
      },
      {
        "code": "def row_count(self) -> int:",
        "explanation": "Defines the row count getter."
      },
      {
        "code": "return len(self.rows)",
        "explanation": "Counts actual returned rows."
      },
      {
        "code": "def to_dict(self) -> dict:",
        "explanation": "Defines the serialization method."
      },
      {
        "code": "return {**asdict(self), \"row_count\": self.row_count}",
        "explanation": "Adds the derived count to the result."
      }
    ],
    "interview": {
      "question": "How is row_count computed?",
      "answer": "It is the length of the result's rows."
    }
  },
  "step:20": {
    "title": "Define fixed messages for rejected execution",
    "overview": "Create controlled outcomes for invalid arguments, missing or altered approval, forbidden database access and schema mismatch. Never copy potentially sensitive SQLite error text to the result.",
    "lines": [
      {
        "code": "ERRORS = {",
        "explanation": "Starts the fixed outcome map."
      },
      {
        "code": "\"ARGUMENT\": (\"denied\", \"Use a local database Path, a timeout above zero and at most five seconds, and an optional Event.\"),",
        "explanation": "Defines an invalid option denial."
      },
      {
        "code": "\"VALIDATION_REQUIRED\": (\"denied\", \"Submit a successfully validated SQL draft.\"),",
        "explanation": "Defines the missing approval denial."
      },
      {
        "code": "\"VALIDATION_CHANGED\": (\"denied\", \"Revalidate the exact SQL under the trusted table selection.\"),",
        "explanation": "Defines the inconsistent approval denial."
      },
      {
        "code": "\"ACCESS\": (\"denied\", \"The database denied an unapproved operation or data reference.\"),",
        "explanation": "Defines database authorization denial."
      },
      {
        "code": "\"SCHEMA\": (\"denied\", \"Use the expected ordinary tables and approved columns of the trusted fixture.\"),",
        "explanation": "Defines the schema mismatch denial."
      }
    ],
    "interview": {
      "question": "Why not return the raw database exception?",
      "answer": "It can disclose path names, schema details or submitted SQL."
    }
  },
  "step:21": {
    "title": "Define timeout and resource-limit outcomes",
    "overview": "Add explicit result size, runtime configuration, busy database and interruption outcomes. A stopped query never reports the partially collected rows as a successful execution result.",
    "lines": [
      {
        "code": "\"RESULT_LIMIT\": (\"error\", \"The result exceeded its permitted row bound.\"),",
        "explanation": "Defines excessive row count failure."
      },
      {
        "code": "\"RESULT_SIZE\": (\"error\", \"The result exceeded its supported size or value types.\"),",
        "explanation": "Defines unsupported result-size failure."
      },
      {
        "code": "\"CONFIG\": (\"error\", \"Use a SQLite build supporting the required read-only connection guards.\"),",
        "explanation": "Defines missing safety configuration failure."
      },
      {
        "code": "\"DATABASE\": (\"error\", \"SQLite could not complete the authorized query; check the fixture and SQL.\"),",
        "explanation": "Defines the sanitized runtime database error."
      },
      {
        "code": "\"DATABASE_BUSY\": (\"error\", \"The database is busy; try again after the other operation finishes.\"),",
        "explanation": "Defines the lock or busy failure."
      },
      {
        "code": "\"TIMEOUT\": (\"timeout\", \"The query exceeded its execution time budget.\"),",
        "explanation": "Defines the expired time budget outcome."
      },
      {
        "code": "\"CANCELLED\": (\"cancelled\", \"The query was cancelled.\"),",
        "explanation": "Defines the caller cancellation outcome."
      },
      {
        "code": "}",
        "explanation": "Closes the fixed message map."
      }
    ],
    "interview": {
      "question": "What status identifies an expired query budget?",
      "answer": "timeout."
    }
  },
  "step:22": {
    "title": "Create a controlled internal failure signal",
    "overview": "Raise a small internal exception carrying just a known stable error code. The public executor will turn this signal into the corresponding sanitized structured failure result.",
    "lines": [
      {
        "code": "class Failure(Exception):",
        "explanation": "Defines the internal controlled exception."
      },
      {
        "code": "def __init__(self, code: str):",
        "explanation": "Accepts a fixed outcome code."
      },
      {
        "code": "super().__init__(code)",
        "explanation": "Stores that code in the exception."
      },
      {
        "code": "self.code = code",
        "explanation": "Exposes the stable code."
      }
    ],
    "interview": {
      "question": "What does a controlled Failure carry?",
      "answer": "A fixed outcome code instead of raw SQL or raw exception text."
    }
  },
  "step:23": {
    "title": "Measure elapsed time and produce empty failure results",
    "overview": "Use the monotonic clock to measure time from the start of an attempt. Every controlled failure constructs a result without returning any columns or partial rows.",
    "lines": [
      {
        "code": "def elapsed(started: float) -> float:",
        "explanation": "Defines elapsed time calculation."
      },
      {
        "code": "return round(max(0.0, monotonic() - started) * 1000, 3)",
        "explanation": "Converts monotonic seconds into milliseconds."
      },
      {
        "code": "def failure(code: str, started: float) -> Execution:",
        "explanation": "Defines the structured failure factory."
      },
      {
        "code": "status, message = ERRORS[code]",
        "explanation": "Looks up the fixed status and message."
      },
      {
        "code": "return Execution(status, code, message, elapsed(started))",
        "explanation": "Returns failure with default empty results."
      }
    ],
    "interview": {
      "question": "What is returned in rows when a query times out?",
      "answer": "An empty tuple; partial results are discarded."
    }
  },
  "file:src/sql_executor/budget.py": {
    "title": "Create the query deadline and cancellation state",
    "overview": "Define one shared runtime budget for the entire approved execution attempt. SQLite will call its progress function repeatedly during costly queries to detect timeout or cancellation.",
    "lines": [
      {
        "code": "touch src/sql_executor/budget.py",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "Why use a monotonic clock for deadlines?",
      "answer": "System clock changes cannot extend or shorten a monotonic elapsed interval."
    }
  },
  "step:25": {
    "title": "Define the default five second query budget",
    "overview": "Import the cancellation event and monotonic clock used by the runtime controller. The SQLite progress callback will run every thousand virtual machine instructions during execution.",
    "lines": [
      {
        "code": "from threading import Event",
        "explanation": "Imports the thread-safe cancellation event."
      },
      {
        "code": "from time import monotonic",
        "explanation": "Imports the deadline clock."
      },
      {
        "code": "from .contract import Failure",
        "explanation": "Imports controlled runtime failures."
      },
      {
        "code": "MAX_SECONDS = 5.0",
        "explanation": "Defines the maximum five-second budget."
      },
      {
        "code": "PROGRESS_STEPS = 1000",
        "explanation": "Defines the SQLite progress callback interval."
      }
    ],
    "interview": {
      "question": "How often does SQLite request a deadline check?",
      "answer": "Every 1000 virtual machine instructions."
    }
  },
  "step:26": {
    "title": "Validate the time budget and cancellation argument",
    "overview": "Require a positive numeric timeout no greater than five seconds. Reject Boolean values, nonfinite numbers and invalid cancellation objects before any database connection is opened.",
    "lines": [
      {
        "code": "class Budget:",
        "explanation": "Defines the shared execution budget."
      },
      {
        "code": "def __init__(self, started: float, seconds: float, cancel: Event | None):",
        "explanation": "Accepts start time, duration and optional cancellation."
      },
      {
        "code": "if type(seconds) not in (int, float) or not 0 < seconds <= MAX_SECONDS:",
        "explanation": "Checks the numeric duration and maximum."
      },
      {
        "code": "raise Failure(\"ARGUMENT\")",
        "explanation": "Rejects invalid timeout values."
      },
      {
        "code": "if cancel is not None and not isinstance(cancel, Event):",
        "explanation": "Checks cancellation is a thread-safe Event."
      },
      {
        "code": "raise Failure(\"ARGUMENT\")",
        "explanation": "Rejects invalid cancellation objects."
      }
    ],
    "interview": {
      "question": "Can a caller increase the query budget to ten seconds?",
      "answer": "No; only shorter positive budgets are allowed."
    }
  },
  "step:27": {
    "title": "Store a single absolute deadline",
    "overview": "Calculate one absolute monotonic deadline instead of restarting the timeout for each query step. Keep a latched stop reason and count progress callbacks for runtime verification.",
    "lines": [
      {
        "code": "self.deadline = started + seconds",
        "explanation": "Calculates the absolute execution deadline."
      },
      {
        "code": "self.cancel = cancel",
        "explanation": "Stores the optional cancellation event."
      },
      {
        "code": "self.reason: str | None = None",
        "explanation": "Initializes the latched stop reason."
      },
      {
        "code": "self.progress_calls = 0",
        "explanation": "Counts actual progress callbacks."
      }
    ],
    "interview": {
      "question": "Why use one deadline across preparation and fetching?",
      "answer": "Restarting a timeout per fetch could exceed the total budget."
    }
  },
  "step:28": {
    "title": "Detect and latch cancellation or expiry",
    "overview": "Check whether the caller has set its cancellation event, then compare the current monotonic time to the deadline. Preserve the first observed reason for interruption classification.",
    "lines": [
      {
        "code": "def poll(self) -> str | None:",
        "explanation": "Defines the cooperative budget poll."
      },
      {
        "code": "if self.reason is None:",
        "explanation": "Only checks for a new reason when not already stopped."
      },
      {
        "code": "if self.cancel is not None and self.cancel.is_set():",
        "explanation": "Detects a caller cancellation signal."
      },
      {
        "code": "self.reason = \"CANCELLED\"",
        "explanation": "Latches cancellation."
      },
      {
        "code": "elif monotonic() >= self.deadline:",
        "explanation": "Checks expiry against the deadline."
      },
      {
        "code": "self.reason = \"TIMEOUT\"",
        "explanation": "Latches timeout."
      },
      {
        "code": "return self.reason",
        "explanation": "Returns the current stop reason."
      }
    ],
    "interview": {
      "question": "Why preserve the first observed interruption reason?",
      "answer": "A later timeout should not overwrite an already detected cancellation."
    }
  },
  "step:29": {
    "title": "Return a stop signal to the SQLite virtual machine",
    "overview": "SQLite calls the progress handler during statement processing. Returning a nonzero integer requests an interruption; the executor later classifies that interruption using the latched reason.",
    "lines": [
      {
        "code": "def progress(self) -> int:",
        "explanation": "Defines SQLite's progress handler."
      },
      {
        "code": "self.progress_calls += 1",
        "explanation": "Counts the actual callback invocation."
      },
      {
        "code": "return int(self.poll() is not None)",
        "explanation": "Returns one to stop or zero to continue."
      }
    ],
    "interview": {
      "question": "What value interrupts an ongoing SQLite query?",
      "answer": "A nonzero progress callback result."
    }
  },
  "step:30": {
    "title": "Check the deadline between database operations",
    "overview": "Add an explicit check outside the SQLite callback so connection setup and row collection also respect the same shared deadline. A stopped attempt raises a controlled failure.",
    "lines": [
      {
        "code": "def ensure(self) -> None:",
        "explanation": "Defines the explicit cooperative check."
      },
      {
        "code": "reason = self.poll()",
        "explanation": "Reads the current stop reason."
      },
      {
        "code": "if reason is not None:",
        "explanation": "Detects cancellation or timeout."
      },
      {
        "code": "raise Failure(reason)",
        "explanation": "Stops with the controlled reason."
      }
    ],
    "interview": {
      "question": "Why check the budget outside the progress callback too?",
      "answer": "Small operations may finish before SQLite reaches the callback interval."
    }
  },
  "file:src/sql_executor/guard.py": {
    "title": "Create a guarded read-only SQLite connection",
    "overview": "Use a fresh connection for each approved attempt and configure its safety policies before accepting any generated query. The database authorizer will independently check real SQLite operations.",
    "lines": [
      {
        "code": "touch src/sql_executor/guard.py",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "Why use a fresh connection per execution?",
      "answer": "It avoids inherited state, attached databases and previously customized functions."
    }
  },
  "step:32": {
    "title": "Import standard SQLite and the execution policy",
    "overview": "Import SQLite's database configuration interface and the shared deadline. Reuse the prior validator's SQL byte cap, while defining independent maximum result size and column count.",
    "lines": [
      {
        "code": "import sqlite3",
        "explanation": "Imports the real SQLite driver."
      },
      {
        "code": "from pathlib import Path",
        "explanation": "Imports local database path handling."
      },
      {
        "code": "from sql_validator.policy import MAX_SQL_BYTES",
        "explanation": "Reuses the prior validator's SQL length limit."
      },
      {
        "code": "from .budget import Budget, PROGRESS_STEPS",
        "explanation": "Imports the execution deadline and callback interval."
      },
      {
        "code": "from .contract import Failure",
        "explanation": "Imports controlled runtime failures."
      },
      {
        "code": "MAX_COLUMNS = 64",
        "explanation": "Bounds returned column count."
      },
      {
        "code": "MAX_VALUE_BYTES = 256_000",
        "explanation": "Bounds SQLite string, binary and row size."
      }
    ],
    "interview": {
      "question": "Which library opens and guards the database?",
      "answer": "Python's standard sqlite3 module."
    }
  },
  "step:33": {
    "title": "Open an existing database with read-only URI mode",
    "overview": "Resolve a trusted local path and use a file URI whose mode explicitly prohibits writes. Disable connection lock waiting and statement caching for this short single attempt.",
    "lines": [
      {
        "code": "def open_readonly(path: Path) -> sqlite3.Connection:",
        "explanation": "Defines the fresh read-only connection function."
      },
      {
        "code": "if not isinstance(path, Path):",
        "explanation": "Checks the trusted path type."
      },
      {
        "code": "raise Failure(\"ARGUMENT\")",
        "explanation": "Rejects invalid connection arguments."
      },
      {
        "code": "target = path.resolve(strict=True)",
        "explanation": "Resolves an existing filesystem path."
      },
      {
        "code": "if not target.is_file():",
        "explanation": "Requires an ordinary file destination."
      },
      {
        "code": "raise Failure(\"DATABASE\")",
        "explanation": "Rejects a non-file path."
      },
      {
        "code": "return sqlite3.connect(target.as_uri() + \"?mode=ro\", uri=True, timeout=0, cached_statements=0)",
        "explanation": "Opens read-only with no lock wait or statement cache."
      }
    ],
    "interview": {
      "question": "Why use mode=ro instead of a normal SQLite path?",
      "answer": "It prohibits database writes and does not create a missing database."
    }
  },
  "step:34": {
    "title": "Define required SQLite connection configuration",
    "overview": "List the connection settings used to reduce database level attack surface. Disable extension loading, views, triggers, trusted schema and double quoted string fallback; enable defensive mode.",
    "lines": [
      {
        "code": "FLAGS = {",
        "explanation": "Starts the required connection settings."
      },
      {
        "code": "\"SQLITE_DBCONFIG_ENABLE_LOAD_EXTENSION\": False,",
        "explanation": "Disables loadable extensions."
      },
      {
        "code": "\"SQLITE_DBCONFIG_TRUSTED_SCHEMA\": False,",
        "explanation": "Disables trust in schema expressions."
      },
      {
        "code": "\"SQLITE_DBCONFIG_DEFENSIVE\": True,",
        "explanation": "Enables SQLite defensive mode."
      },
      {
        "code": "\"SQLITE_DBCONFIG_DQS_DML\": False,",
        "explanation": "Disables double-quoted string fallback in queries."
      },
      {
        "code": "\"SQLITE_DBCONFIG_ENABLE_VIEW\": False,",
        "explanation": "Disables schema views."
      },
      {
        "code": "\"SQLITE_DBCONFIG_ENABLE_TRIGGER\": False,",
        "explanation": "Disables trigger execution."
      },
      {
        "code": "}",
        "explanation": "Closes the configuration map."
      }
    ],
    "interview": {
      "question": "Why disable double quoted string fallback?",
      "answer": "An unresolved quoted identifier must not silently become a string literal."
    }
  },
  "step:35": {
    "title": "Set and verify every required connection flag",
    "overview": "Apply each reviewed SQLite configuration flag and read its value back. If the Python SQLite build lacks a required setting, stop safely rather than silently reduce protection.",
    "lines": [
      {
        "code": "def configure(conn: sqlite3.Connection) -> None:",
        "explanation": "Defines connection hardening."
      },
      {
        "code": "try:",
        "explanation": "Starts controlled configuration handling."
      },
      {
        "code": "for name, enabled in FLAGS.items():",
        "explanation": "Iterates the required safety flags."
      },
      {
        "code": "flag = getattr(sqlite3, name)",
        "explanation": "Resolves the linked SQLite constant."
      },
      {
        "code": "conn.setconfig(flag, enabled)",
        "explanation": "Applies the desired setting."
      },
      {
        "code": "if conn.getconfig(flag) != enabled:",
        "explanation": "Verifies the actual resulting value."
      },
      {
        "code": "raise Failure(\"CONFIG\")",
        "explanation": "Rejects an ineffective required setting."
      }
    ],
    "interview": {
      "question": "What happens if a required connection flag cannot be set?",
      "answer": "The execution attempt fails with CONFIG."
    }
  },
  "step:36": {
    "title": "Disable extension loading and apply SQLite runtime limits",
    "overview": "Explicitly disable extension loading through the driver when that interface exists. Also lower SQLite runtime limits for attachment count, SQL text, column count and value sizes.",
    "lines": [
      {
        "code": "if hasattr(conn, \"enable_load_extension\"):",
        "explanation": "Checks whether the explicit extension interface is present."
      },
      {
        "code": "conn.enable_load_extension(False)",
        "explanation": "Disables loading native extensions."
      },
      {
        "code": "conn.setlimit(sqlite3.SQLITE_LIMIT_ATTACHED, 0)",
        "explanation": "Prohibits attached databases."
      },
      {
        "code": "conn.setlimit(sqlite3.SQLITE_LIMIT_SQL_LENGTH, MAX_SQL_BYTES)",
        "explanation": "Caps engine SQL text length."
      },
      {
        "code": "conn.setlimit(sqlite3.SQLITE_LIMIT_COLUMN, MAX_COLUMNS)",
        "explanation": "Caps SQLite column count."
      },
      {
        "code": "conn.setlimit(sqlite3.SQLITE_LIMIT_LENGTH, MAX_VALUE_BYTES)",
        "explanation": "Caps individual values and serialized database rows."
      }
    ],
    "interview": {
      "question": "Why enforce SQLite limits in addition to AST validation?",
      "answer": "They independently bound resources in the actual database engine."
    }
  },
  "step:37": {
    "title": "Enable independent read-only query mode",
    "overview": "Enable SQLite query only mode in addition to the read-only file URI. Store temporary structures in memory and confirm query only mode was actually enabled before proceeding.",
    "lines": [
      {
        "code": "conn.execute(\"PRAGMA query_only=ON\")",
        "explanation": "Enables connection-level query-only mode."
      },
      {
        "code": "conn.execute(\"PRAGMA temp_store=MEMORY\")",
        "explanation": "Uses in-memory temporary work."
      },
      {
        "code": "if conn.execute(\"PRAGMA query_only\").fetchone() != (1,):",
        "explanation": "Checks query-only status."
      },
      {
        "code": "raise Failure(\"CONFIG\")",
        "explanation": "Rejects ineffective query-only configuration."
      },
      {
        "code": "except (AttributeError, sqlite3.Error):",
        "explanation": "Catches unsupported or failed driver configuration."
      },
      {
        "code": "raise Failure(\"CONFIG\") from None",
        "explanation": "Returns a fixed safe configuration failure."
      }
    ],
    "interview": {
      "question": "Does query_only replace the read-only file mode?",
      "answer": "No; it provides a second independent connection-level write restriction."
    }
  },
  "step:38": {
    "title": "Verify physical tables before user SQL preparation",
    "overview": "Inspect only the database's metadata using fixed internal statements. Require every table referenced by the approved query to be an ordinary main table, not a view.",
    "lines": [
      {
        "code": "def verify_schema(conn: sqlite3.Connection, schema: dict, budget: Budget) -> None:",
        "explanation": "Defines runtime schema verification."
      },
      {
        "code": "if not schema:",
        "explanation": "Skips metadata work when there are no physical sources."
      },
      {
        "code": "return",
        "explanation": "Returns for constant-only queries."
      },
      {
        "code": "ordinary = set()",
        "explanation": "Tracks ordinary physical table names."
      },
      {
        "code": "for row in conn.execute(\"PRAGMA main.table_list\"):",
        "explanation": "Reads fixed main-schema table metadata."
      },
      {
        "code": "budget.ensure()",
        "explanation": "Checks the same runtime budget."
      },
      {
        "code": "if row[0] == \"main\" and row[2] == \"table\":",
        "explanation": "Recognizes ordinary main tables."
      },
      {
        "code": "ordinary.add(row[1].lower())",
        "explanation": "Records their normalized names."
      }
    ],
    "interview": {
      "question": "Why check the runtime table type?",
      "answer": "The expected physical table name must not refer to a view or virtual table."
    }
  },
  "step:39": {
    "title": "Reject missing tables and generated approved fields",
    "overview": "Check all approved columns on the referenced ordinary tables before enabling user query preparation. A generated or hidden column is not accepted as a normal trusted field.",
    "lines": [
      {
        "code": "if not schema.keys() <= ordinary:",
        "explanation": "Checks that every requested table is ordinary."
      },
      {
        "code": "raise Failure(\"SCHEMA\")",
        "explanation": "Rejects missing or nonordinary tables."
      },
      {
        "code": "for table, allowed in schema.items():",
        "explanation": "Visits the actual selected policy tables."
      },
      {
        "code": "budget.ensure()",
        "explanation": "Checks the shared budget before each metadata read."
      },
      {
        "code": "rows = conn.execute(\"SELECT name, hidden FROM pragma_table_xinfo(?, 'main')\", (table,))",
        "explanation": "Uses a fixed parameterized column metadata query."
      },
      {
        "code": "normal = {name.lower() for name, hidden in rows if hidden == 0}",
        "explanation": "Collects ordinary visible column names."
      },
      {
        "code": "if not allowed <= normal:",
        "explanation": "Checks the canonical approved columns exist normally."
      },
      {
        "code": "raise Failure(\"SCHEMA\")",
        "explanation": "Rejects altered or missing approved columns."
      }
    ],
    "interview": {
      "question": "Why reject a generated column substituted for an approved name?",
      "answer": "Its expression could read a different underlying field."
    }
  },
  "step:40": {
    "title": "Declare the reviewed runtime function allowlist",
    "overview": "List actual SQLite function names accepted by the preceding validator's supported expression policy. Database function calls not listed here are denied even if a draft somehow passed validation.",
    "lines": [
      {
        "code": "FUNCTIONS = frozenset({",
        "explanation": "Starts the reviewed runtime function allowlist."
      },
      {
        "code": "\"count\", \"sum\", \"avg\", \"min\", \"max\", \"round\", \"nullif\", \"coalesce\",",
        "explanation": "Allows common aggregate and fallback functions."
      },
      {
        "code": "\"abs\", \"lower\", \"upper\", \"length\", \"substr\", \"substring\",",
        "explanation": "Allows reviewed text and numerical functions."
      },
      {
        "code": "\"date\", \"datetime\", \"like\", \"iif\",",
        "explanation": "Allows reviewed date, pattern and conditional functions."
      },
      {
        "code": "})",
        "explanation": "Finishes the immutable allowlist."
      }
    ],
    "interview": {
      "question": "Can arbitrary named SQL functions be executed?",
      "answer": "No. Only reviewed SQLite built-ins are allowed by the authorizer."
    }
  },
  "step:41": {
    "title": "Create a deny-by-default SQLite authorizer",
    "overview": "An authorizer is a callback invoked while SQLite prepares statements. Store the approved tables and columns, and track whether a real database operation was explicitly denied.",
    "lines": [
      {
        "code": "class AccessPolicy:",
        "explanation": "Defines the runtime authorizer object."
      },
      {
        "code": "def __init__(self, schema: dict[str, frozenset[str]]):",
        "explanation": "Accepts the trusted physical schema mapping."
      },
      {
        "code": "self.schema = schema",
        "explanation": "Stores the approved names."
      },
      {
        "code": "self.denied = False",
        "explanation": "Initializes the denial indicator."
      },
      {
        "code": "def deny(self) -> int:",
        "explanation": "Defines explicit operation denial."
      },
      {
        "code": "self.denied = True",
        "explanation": "Records that a database access was rejected."
      },
      {
        "code": "return sqlite3.SQLITE_DENY",
        "explanation": "Returns SQLite's statement denial code."
      }
    ],
    "interview": {
      "question": "Which SQLite return code refuses a whole statement?",
      "answer": "sqlite3.SQLITE_DENY."
    }
  },
  "step:42": {
    "title": "Authorize actual physical table and column reads",
    "overview": "Check that the table is part of the approved physical selection. SQLite uses an empty column name when it reads only row presence for counts or constants.",
    "lines": [
      {
        "code": "def read_allowed(self, table: str | None, column: str | None, database: str | None) -> bool:",
        "explanation": "Defines authorization for a SQLite READ action."
      },
      {
        "code": "name = (table or \"\").lower()",
        "explanation": "Normalizes the physical table name."
      },
      {
        "code": "if name not in self.schema:",
        "explanation": "Checks that the table is approved."
      },
      {
        "code": "return False",
        "explanation": "Denies unknown physical sources."
      },
      {
        "code": "if column == \"\":",
        "explanation": "Recognizes a row-presence-only read."
      },
      {
        "code": "return database in (None, \"main\")",
        "explanation": "Allows that read only in the fresh main connection."
      },
      {
        "code": "return database == \"main\" and column is not None and column.lower() in self.schema[name]",
        "explanation": "Requires an approved actual main table column."
      }
    ],
    "interview": {
      "question": "How does SQLite report a row-only read such as COUNT(*)?",
      "answer": "It reports the table with an empty column name."
    }
  },
  "step:43": {
    "title": "Allow only SELECT, reviewed reads and reviewed functions",
    "overview": "Dispatch real SQLite action codes rather than inspecting SQL text again. All other operations, including writes, pragmas, attaching databases and unapproved functions fall through to denial.",
    "lines": [
      {
        "code": "def __call__(self, action, first, second, database, source) -> int:",
        "explanation": "Defines the actual SQLite authorizer callback."
      },
      {
        "code": "if action == sqlite3.SQLITE_SELECT:",
        "explanation": "Recognizes a SELECT preparation action."
      },
      {
        "code": "return sqlite3.SQLITE_OK",
        "explanation": "Allows query selection."
      },
      {
        "code": "if action == sqlite3.SQLITE_READ and self.read_allowed(first, second, database):",
        "explanation": "Checks the real physical table and column read."
      },
      {
        "code": "return sqlite3.SQLITE_OK",
        "explanation": "Allows an approved read."
      },
      {
        "code": "if action == sqlite3.SQLITE_FUNCTION and (second or \"\").lower() in FUNCTIONS:",
        "explanation": "Checks the requested actual function name."
      },
      {
        "code": "return sqlite3.SQLITE_OK",
        "explanation": "Allows a reviewed function."
      },
      {
        "code": "return self.deny()",
        "explanation": "Denies every other SQLite action."
      }
    ],
    "interview": {
      "question": "Are SQLite write or PRAGMA actions ever permitted here?",
      "answer": "No. Any action outside the three reviewed categories is denied."
    }
  },
  "step:44": {
    "title": "Install guards before preparing approved SQL",
    "overview": "Configure the connection, start the progress handler and open a read transaction. Check physical schema on that snapshot, then install the database authorizer before user SQL preparation.",
    "lines": [
      {
        "code": "def install_guards(conn: sqlite3.Connection, access: AccessPolicy, budget: Budget) -> None:",
        "explanation": "Defines the guarded connection installation."
      },
      {
        "code": "configure(conn)",
        "explanation": "Applies required connection restrictions."
      },
      {
        "code": "conn.set_progress_handler(budget.progress, PROGRESS_STEPS)",
        "explanation": "Installs the real SQLite progress callback."
      },
      {
        "code": "budget.ensure()",
        "explanation": "Checks the runtime budget."
      },
      {
        "code": "conn.execute(\"BEGIN\")",
        "explanation": "Starts a read transaction for a consistent snapshot."
      },
      {
        "code": "verify_schema(conn, access.schema, budget)",
        "explanation": "Verifies the referenced physical schema."
      },
      {
        "code": "budget.ensure()",
        "explanation": "Checks cancellation or expiry again."
      },
      {
        "code": "conn.set_authorizer(access)",
        "explanation": "Installs the database authorizer."
      }
    ],
    "interview": {
      "question": "Why install the authorizer after fixed setup statements?",
      "answer": "Trusted setup needs internal PRAGMAs and metadata access; user SQL must not have those permissions."
    }
  },
  "file:src/sql_executor/rows.py": {
    "title": "Create bounded row collection",
    "overview": "Collect only completed structured results from the guarded cursor. Apply an independent row and byte bound while fetching and preserve column metadata even for empty successful results.",
    "lines": [
      {
        "code": "touch src/sql_executor/rows.py",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "Why independently cap fetching after SQL LIMIT validation?",
      "answer": "It provides a second result boundary if an unexpected cursor produces extra rows."
    }
  },
  "step:46": {
    "title": "Import the safe result and resource bounds",
    "overview": "Use JSON encoding to measure the actual representable result data size. The row collector shares the existing query deadline and independent SQLite column count bound.",
    "lines": [
      {
        "code": "import json",
        "explanation": "Imports JSON data encoding."
      },
      {
        "code": "import sqlite3",
        "explanation": "Imports typed cursor metadata."
      },
      {
        "code": "from sql_validator.policy import MAX_LIMIT",
        "explanation": "Reuses the validator's maximum row cap."
      },
      {
        "code": "from .budget import Budget",
        "explanation": "Imports the shared runtime budget."
      },
      {
        "code": "from .contract import Failure, SqlValue",
        "explanation": "Imports controlled failures and supported value types."
      },
      {
        "code": "from .guard import MAX_COLUMNS",
        "explanation": "Uses the independent engine column limit."
      },
      {
        "code": "MAX_RESULT_BYTES = 512_000",
        "explanation": "Defines the result-data byte cap."
      }
    ],
    "interview": {
      "question": "What is the maximum supported result-data byte budget?",
      "answer": "512000 encoded bytes for columns and rows."
    }
  },
  "step:47": {
    "title": "Measure only JSON-compatible result data",
    "overview": "Check that result values are supported primitive types and measure their JSON encoded length. Nonfinite floats and binary values are rejected rather than returned as invalid JSON.",
    "lines": [
      {
        "code": "def encoded_size(values: tuple[SqlValue, ...]) -> int:",
        "explanation": "Defines JSON-compatible data-size measurement."
      },
      {
        "code": "if any(type(value) not in (str, int, float, type(None)) for value in values):",
        "explanation": "Checks that every item is a supported primitive."
      },
      {
        "code": "raise Failure(\"RESULT_SIZE\")",
        "explanation": "Rejects unsupported result value types."
      },
      {
        "code": "try:",
        "explanation": "Starts controlled serialization."
      },
      {
        "code": "return len(json.dumps(values, ensure_ascii=True, allow_nan=False, separators=(\",\", \":\")))",
        "explanation": "Measures ASCII JSON encoding without nonfinite numbers."
      },
      {
        "code": "except (TypeError, ValueError):",
        "explanation": "Catches unrepresentable values."
      },
      {
        "code": "raise Failure(\"RESULT_SIZE\") from None",
        "explanation": "Returns a sanitized result-size failure."
      }
    ],
    "interview": {
      "question": "Why reject nonfinite floating point results?",
      "answer": "They do not have a portable standard JSON number representation."
    }
  },
  "step:48": {
    "title": "Read column metadata and initialize bounded collection",
    "overview": "Even an empty successful SELECT has column labels. Capture those labels from the actual cursor and reject missing or excessive column metadata before collecting row values.",
    "lines": [
      {
        "code": "def collect(cursor: sqlite3.Cursor, limit: int, budget: Budget) -> tuple[tuple[str, ...], tuple]:",
        "explanation": "Defines bounded cursor collection."
      },
      {
        "code": "if cursor.description is None:",
        "explanation": "Checks that a SELECT result has metadata."
      },
      {
        "code": "raise Failure(\"DATABASE\")",
        "explanation": "Rejects a missing result description."
      },
      {
        "code": "columns = tuple(item[0] for item in cursor.description)",
        "explanation": "Reads the ordered actual column labels."
      },
      {
        "code": "if not 0 < len(columns) <= MAX_COLUMNS:",
        "explanation": "Checks the independent column limit."
      },
      {
        "code": "raise Failure(\"RESULT_SIZE\")",
        "explanation": "Rejects excessive or missing labels."
      },
      {
        "code": "size = encoded_size(columns) + 2",
        "explanation": "Accounts for the labels and row-array overhead."
      },
      {
        "code": "rows: list[tuple[SqlValue, ...]] = []",
        "explanation": "Initializes private result storage."
      }
    ],
    "interview": {
      "question": "Where do the output column labels come from?",
      "answer": "The actual cursor.description metadata."
    }
  },
  "step:49": {
    "title": "Fetch one row at a time under the same deadline",
    "overview": "Before and after each fetch, check the shared monotonic budget. When there is no next row, finish without inventing data; even zero rows retain columns.",
    "lines": [
      {
        "code": "while True:",
        "explanation": "Begins the guarded fetch loop."
      },
      {
        "code": "budget.ensure()",
        "explanation": "Checks timeout and cancellation before fetching."
      },
      {
        "code": "row = cursor.fetchone()",
        "explanation": "Fetches one actual SQLite result row."
      },
      {
        "code": "budget.ensure()",
        "explanation": "Checks the shared budget after fetching."
      },
      {
        "code": "if row is None:",
        "explanation": "Detects exhaustion of the cursor."
      },
      {
        "code": "return columns, tuple(rows)",
        "explanation": "Returns the complete result only when exhausted."
      },
      {
        "code": "if len(rows) >= min(limit, MAX_LIMIT):",
        "explanation": "Checks both approved limit and independent row cap."
      },
      {
        "code": "raise Failure(\"RESULT_LIMIT\")",
        "explanation": "Rejects a cursor that exceeds its bound."
      }
    ],
    "interview": {
      "question": "Why check again after fetching a row?",
      "answer": "The fetch itself may use the remaining time budget."
    }
  },
  "step:50": {
    "title": "Apply the result-data byte limit before storing rows",
    "overview": "Measure the actual newly fetched values before adding them to private row storage. Reject excessive output as a controlled failure rather than returning a truncated partial result.",
    "lines": [
      {
        "code": "size += encoded_size(row) + (1 if rows else 0)",
        "explanation": "Adds the encoded row and separator size."
      },
      {
        "code": "if size > MAX_RESULT_BYTES:",
        "explanation": "Checks the independent result-data byte budget."
      },
      {
        "code": "raise Failure(\"RESULT_SIZE\")",
        "explanation": "Rejects excessive output."
      },
      {
        "code": "rows.append(row)",
        "explanation": "Stores the bounded row privately."
      }
    ],
    "interview": {
      "question": "Does a result-size failure return the previously collected rows?",
      "answer": "No; only complete successful results are returned."
    }
  },
  "file:src/sql_executor/executor.py": {
    "title": "Connect validation to guarded execution",
    "overview": "Integrate the existing deterministic validator with the new runtime guards. Only exact successfully approved SQL may be prepared, and every approval record is independently revalidated first.",
    "lines": [
      {
        "code": "touch src/sql_executor/executor.py",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "Is a frozen Validation record a permission token by itself?",
      "answer": "No. Its exact SQL and policy must be revalidated."
    }
  },
  "step:52": {
    "title": "Import the previous approval record and validator",
    "overview": "Use the real typed validation contract and function from D04-M07. The executor will compare the original approval with a newly checked decision using trusted selected tables.",
    "lines": [
      {
        "code": "import sqlite3",
        "explanation": "Imports actual SQLite errors and execution."
      },
      {
        "code": "from contextlib import closing",
        "explanation": "Imports guaranteed connection closure."
      },
      {
        "code": "from pathlib import Path",
        "explanation": "Imports trusted database paths."
      },
      {
        "code": "from threading import Event",
        "explanation": "Imports cancellation event typing."
      },
      {
        "code": "from time import monotonic",
        "explanation": "Imports measured query start time."
      },
      {
        "code": "from sql_validator.contract import Validation",
        "explanation": "Imports the actual prior approval record."
      },
      {
        "code": "from sql_validator.validator import validate_sql",
        "explanation": "Imports the real preceding validator."
      }
    ],
    "interview": {
      "question": "Which prior function rechecks the canonical SQL?",
      "answer": "sql_validator.validator.validate_sql."
    }
  },
  "step:53": {
    "title": "Import the shared execution boundaries",
    "overview": "Compose the execution contract, deadline controller, guarded connection and row collector. Reuse the validator's authorized schema policy to limit runtime permissions to actual physical sources.",
    "lines": [
      {
        "code": "from sql_validator.policy import MAX_LIMIT, allowed_schema",
        "explanation": "Imports the actual canonical policy and row cap."
      },
      {
        "code": "from .budget import Budget, MAX_SECONDS",
        "explanation": "Imports the shared deadline and maximum duration."
      },
      {
        "code": "from .contract import Execution, Failure, elapsed, failure",
        "explanation": "Imports structured outcomes and safe failure handling."
      },
      {
        "code": "from .guard import AccessPolicy, open_readonly, install_guards",
        "explanation": "Imports the guarded database connection and authorizer."
      },
      {
        "code": "from .rows import collect",
        "explanation": "Imports bounded result collection."
      }
    ],
    "interview": {
      "question": "Do all globally approved tables become readable for this execution?",
      "answer": "No. Runtime access is limited to physical tables identified by the fresh validation."
    }
  },
  "step:54": {
    "title": "Require a genuine successful validation record",
    "overview": "Before SQLite is opened, reject missing, denied or malformed approvals. Check the result type, exact successful status and valid literal bound rather than trusting a Boolean alone.",
    "lines": [
      {
        "code": "def recheck(decision: Validation, selected_tables: tuple[str, ...] | None) -> Validation:",
        "explanation": "Defines the approval revalidation boundary."
      },
      {
        "code": "if type(decision) is not Validation or decision.allowed is not True or decision.code != \"OK\":",
        "explanation": "Requires the real successful record type and status."
      },
      {
        "code": "raise Failure(\"VALIDATION_REQUIRED\")",
        "explanation": "Rejects missing or denied approval."
      },
      {
        "code": "if type(decision.sql) is not str or type(decision.limit) is not int or not 0 <= decision.limit <= MAX_LIMIT:",
        "explanation": "Checks exact SQL text and literal row bound types."
      },
      {
        "code": "raise Failure(\"VALIDATION_REQUIRED\")",
        "explanation": "Rejects invalid or excessive approval fields."
      },
      {
        "code": "fresh = validate_sql(decision.sql, selected_tables)",
        "explanation": "Calls the real AST validator under the trusted selection."
      }
    ],
    "interview": {
      "question": "What if a rejected Validation record is supplied?",
      "answer": "It returns VALIDATION_REQUIRED without opening the database."
    }
  },
  "step:55": {
    "title": "Compare the exact fresh approval before execution",
    "overview": "Compare the entire newly validated record to the submitted approval. Any changed statement, physical table list or row bound is rejected, including an approval valid under another policy.",
    "lines": [
      {
        "code": "if not fresh.allowed or fresh != decision:",
        "explanation": "Checks that fresh authorization succeeds and matches."
      },
      {
        "code": "raise Failure(\"VALIDATION_CHANGED\")",
        "explanation": "Rejects inconsistent or stale approval records."
      },
      {
        "code": "return fresh",
        "explanation": "Returns the independently checked decision."
      }
    ],
    "interview": {
      "question": "Why require the fresh record to equal the approval?",
      "answer": "It proves the exact bounded SQL and declared provenance still match the trusted policy."
    }
  },
  "step:56": {
    "title": "Classify SQLite failures without echoing raw errors",
    "overview": "Use the authorizer denial marker and the shared latched stop reason first. SQLite error codes also identify lock conflicts and oversized values without exposing raw exception text.",
    "lines": [
      {
        "code": "def classify(exc: sqlite3.Error, access: AccessPolicy | None, budget: Budget | None) -> str:",
        "explanation": "Defines sanitized database failure classification."
      },
      {
        "code": "if access is not None and access.denied:",
        "explanation": "Checks actual database authorizer denial."
      },
      {
        "code": "return \"ACCESS\"",
        "explanation": "Returns the stable access denial code."
      },
      {
        "code": "reason = budget.poll() if budget is not None else None",
        "explanation": "Reads the shared interruption reason."
      },
      {
        "code": "if reason is not None:",
        "explanation": "Checks for cancellation or timeout."
      },
      {
        "code": "return reason",
        "explanation": "Returns the latched stop code."
      },
      {
        "code": "code = (getattr(exc, \"sqlite_errorcode\", 0) or 0) & 255",
        "explanation": "Extracts SQLite's primary numeric error code."
      }
    ],
    "interview": {
      "question": "How does the executor identify a database authorizer denial?",
      "answer": "It checks the authorizer's recorded denied flag."
    }
  },
  "step:57": {
    "title": "Map busy and oversized database results",
    "overview": "Recognize database locks separately because the connection does not wait for other operations. Oversized values are mapped to a resource failure, while all other errors stay generic.",
    "lines": [
      {
        "code": "if code in (sqlite3.SQLITE_BUSY, sqlite3.SQLITE_LOCKED):",
        "explanation": "Recognizes SQLite busy or locked errors."
      },
      {
        "code": "return \"DATABASE_BUSY\"",
        "explanation": "Returns the controlled busy code."
      },
      {
        "code": "if code == sqlite3.SQLITE_TOOBIG:",
        "explanation": "Recognizes SQLite value-size errors."
      },
      {
        "code": "return \"RESULT_SIZE\"",
        "explanation": "Returns the controlled size failure."
      },
      {
        "code": "return \"DATABASE\"",
        "explanation": "Uses a generic sanitized database code otherwise."
      }
    ],
    "interview": {
      "question": "What is returned for a locked database?",
      "answer": "A sanitized DATABASE_BUSY result."
    }
  },
  "step:58": {
    "title": "Start a single bounded validated execution attempt",
    "overview": "Create the public entry point for an approved SQL record and trusted selection. Start a monotonic timer and initialize references needed to classify failures even during setup.",
    "lines": [
      {
        "code": "def execute_validated(path: Path, decision: Validation, selected_tables: tuple[str, ...] | None = None,",
        "explanation": "Defines the public validated execution interface."
      },
      {
        "code": "*, timeout_seconds: float = MAX_SECONDS, cancel: Event | None = None) -> Execution:",
        "explanation": "Accepts a shorter deadline and optional cancellation event."
      },
      {
        "code": "started = monotonic()",
        "explanation": "Starts the measured attempt."
      },
      {
        "code": "access = None",
        "explanation": "Initializes the runtime authorizer reference."
      },
      {
        "code": "budget = None",
        "explanation": "Initializes the shared budget reference."
      },
      {
        "code": "try:",
        "explanation": "Starts controlled execution handling."
      }
    ],
    "interview": {
      "question": "What is the maximum default query duration?",
      "answer": "Five seconds."
    }
  },
  "step:59": {
    "title": "Check the budget and revalidate before connecting",
    "overview": "Create the single absolute query budget and check it immediately. Revalidate the exact canonical approval using the trusted selection, then narrow the database authorizer's permissions.",
    "lines": [
      {
        "code": "budget = Budget(started, timeout_seconds, cancel)",
        "explanation": "Creates the bounded execution budget."
      },
      {
        "code": "budget.ensure()",
        "explanation": "Checks preexisting cancellation or timeout."
      },
      {
        "code": "fresh = recheck(decision, selected_tables)",
        "explanation": "Revalidates the actual approval record."
      },
      {
        "code": "budget.ensure()",
        "explanation": "Checks the same budget again."
      },
      {
        "code": "access = AccessPolicy(allowed_schema(fresh.tables))",
        "explanation": "Builds the runtime allowlist from approved physical tables."
      }
    ],
    "interview": {
      "question": "Can a cancelled attempt open the database before checking its event?",
      "answer": "No. The initial budget check happens before opening a connection."
    }
  },
  "step:60": {
    "title": "Prepare and execute only exact revalidated SQL",
    "overview": "Open a fresh read-only connection and install the reviewed guards before preparing SQL. The actual cursor executes precisely the canonical string returned by fresh validation.",
    "lines": [
      {
        "code": "with closing(open_readonly(path)) as conn:",
        "explanation": "Opens and guarantees closure of a fresh database connection."
      },
      {
        "code": "install_guards(conn, access, budget)",
        "explanation": "Installs the runtime guards before query preparation."
      },
      {
        "code": "budget.ensure()",
        "explanation": "Checks the shared deadline once more."
      },
      {
        "code": "cursor = conn.execute(fresh.sql)",
        "explanation": "Executes only exact freshly approved SQL."
      },
      {
        "code": "columns, rows = collect(cursor, fresh.limit, budget)",
        "explanation": "Fetches bounded complete columns and rows."
      },
      {
        "code": "budget.ensure()",
        "explanation": "Checks expiry or cancellation again after closure."
      }
    ],
    "interview": {
      "question": "Which SQL string is submitted to SQLite?",
      "answer": "The exact string from the newly validated matching record."
    }
  },
  "step:61": {
    "title": "Return completed results or sanitized failure",
    "overview": "Only construct a successful result after the guarded cursor has finished and the connection is closed. Classify controlled interruption and database exceptions without publishing partial rows.",
    "lines": [
      {
        "code": "return Execution(\"ok\", \"OK\", \"Query completed.\", elapsed(started), columns, rows)",
        "explanation": "Creates the successful structured result."
      },
      {
        "code": "except Failure as exc:",
        "explanation": "Handles a known controlled boundary failure."
      },
      {
        "code": "return failure(exc.code, started)",
        "explanation": "Returns the fixed failure result."
      },
      {
        "code": "except sqlite3.Error as exc:",
        "explanation": "Handles actual SQLite exceptions."
      },
      {
        "code": "return failure(classify(exc, access, budget), started)",
        "explanation": "Classifies and sanitizes the database failure."
      },
      {
        "code": "except KeyboardInterrupt:",
        "explanation": "Handles an explicit keyboard interruption."
      },
      {
        "code": "return failure(\"CANCELLED\", started)",
        "explanation": "Returns a controlled cancellation outcome."
      }
    ],
    "interview": {
      "question": "Can a timeout return partial data as success?",
      "answer": "No. Failure results have empty columns and rows."
    }
  },
  "step:62": {
    "title": "Sanitize filesystem and argument failures",
    "overview": "Handle missing, unreadable or invalid local file paths with the same structured database error. No raw path or SQLite exception is exposed in the returned result.",
    "lines": [
      {
        "code": "except (OSError, ValueError):",
        "explanation": "Handles local path and value errors."
      },
      {
        "code": "return failure(\"DATABASE\", started)",
        "explanation": "Returns a fixed sanitized database failure."
      }
    ],
    "interview": {
      "question": "Will a missing database path be included in the error text?",
      "answer": "No. The result uses a fixed database error message."
    }
  },
  "step:63": {
    "title": "Provide a convenient raw-SQL entry that cannot bypass validation",
    "overview": "Allow the installed CLI to accept an ordinary SQL string while preserving the same validated execution boundary. Initial validation denials return trusted sanitized validator codes directly.",
    "lines": [
      {
        "code": "def execute_sql(path: Path, sql: str, selected_tables: tuple[str, ...] | None = None,",
        "explanation": "Defines the convenient raw SQL entry point."
      },
      {
        "code": "*, timeout_seconds: float = MAX_SECONDS, cancel: Event | None = None) -> Execution:",
        "explanation": "Accepts the same runtime options."
      },
      {
        "code": "started = monotonic()",
        "explanation": "Measures initial validation latency for denial."
      },
      {
        "code": "decision = validate_sql(sql, selected_tables)",
        "explanation": "Runs actual prior deterministic validation."
      },
      {
        "code": "if not decision.allowed:",
        "explanation": "Checks the trusted validation result."
      },
      {
        "code": "return Execution(\"denied\", decision.code, decision.message, elapsed(started))",
        "explanation": "Returns a sanitized validation denial with no rows."
      },
      {
        "code": "return execute_validated(path, decision, selected_tables, timeout_seconds=timeout_seconds, cancel=cancel)",
        "explanation": "Delegates approval to the full revalidation and execution boundary."
      }
    ],
    "interview": {
      "question": "Can execute_sql send unvalidated text directly to SQLite?",
      "answer": "No; it first calls the real previous validator."
    }
  },
  "file:src/sql_executor/cli.py": {
    "title": "Create the installed JSON command",
    "overview": "Expose the guarded executor with a database path, a SQL argument and optional table selection. Default to the five second budget and allow only shorter overrides.",
    "lines": [
      {
        "code": "touch src/sql_executor/cli.py",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "What does the command print to stdout?",
      "answer": "A structured JSON execution outcome."
    }
  },
  "step:65": {
    "title": "Import command parsing and the guarded entry point",
    "overview": "Use standard command line argument parsing, typed database paths and JSON encoding. Keep application logic inside the already implemented execution boundary instead of duplicating validation.",
    "lines": [
      {
        "code": "import argparse",
        "explanation": "Imports command line argument parsing."
      },
      {
        "code": "import json",
        "explanation": "Imports result serialization."
      },
      {
        "code": "from pathlib import Path",
        "explanation": "Imports local file path handling."
      },
      {
        "code": "from .budget import MAX_SECONDS",
        "explanation": "Imports the maximum query duration."
      },
      {
        "code": "from .executor import execute_sql",
        "explanation": "Imports the guarded raw SQL entry point."
      }
    ],
    "interview": {
      "question": "Which executor function does the CLI call?",
      "answer": "execute_sql."
    }
  },
  "step:66": {
    "title": "Read database, SQL and trusted narrowing options",
    "overview": "Define the installed command's arguments explicitly. A repeatable table option narrows trusted schema selection, while the timeout option may choose a shorter positive query duration.",
    "lines": [
      {
        "code": "def main() -> int:",
        "explanation": "Defines the installed command."
      },
      {
        "code": "parser = argparse.ArgumentParser(description=\"Validate and execute a bounded read-only SQLite SELECT.\")",
        "explanation": "Creates the command line parser."
      },
      {
        "code": "parser.add_argument(\"database\", type=Path)",
        "explanation": "Requires an existing local database path."
      },
      {
        "code": "parser.add_argument(\"sql\")",
        "explanation": "Requires one SQL string."
      },
      {
        "code": "parser.add_argument(\"--table\", action=\"append\")",
        "explanation": "Accepts repeatable table narrowing options."
      },
      {
        "code": "parser.add_argument(\"--timeout-seconds\", type=float, default=MAX_SECONDS)",
        "explanation": "Accepts a timeout with a five-second default."
      },
      {
        "code": "args = parser.parse_args()",
        "explanation": "Parses the command line."
      }
    ],
    "interview": {
      "question": "How can a learner select only Customer as the allowed table?",
      "answer": "Pass --table Customer."
    }
  },
  "step:67": {
    "title": "Serialize the real execution result and status code",
    "overview": "Call the guarded executor with the parsed inputs and print the actual structured outcome. Use a nonzero exit status for every denial, timeout or database error.",
    "lines": [
      {
        "code": "selected = tuple(args.table) if args.table is not None else None",
        "explanation": "Converts selected tables into a trusted policy tuple."
      },
      {
        "code": "result = execute_sql(args.database, args.sql, selected, timeout_seconds=args.timeout_seconds)",
        "explanation": "Calls the real validator and guarded executor."
      },
      {
        "code": "print(json.dumps(result.to_dict(), indent=2, allow_nan=False))",
        "explanation": "Prints standard JSON without nonfinite numbers."
      },
      {
        "code": "return 0 if result.status == \"ok\" else 1",
        "explanation": "Returns success only for a completed query."
      }
    ],
    "interview": {
      "question": "Which exit code means a completed query?",
      "answer": "Zero."
    }
  },
  "file:tests/test_executor.py": {
    "title": "Create actual SQLite execution regressions",
    "overview": "Create tests for the full validated execution boundary, its physical read-only controls and actual query interruption. Use the official fixture rather than a simulated database cursor.",
    "lines": [
      {
        "code": "touch tests/test_executor.py",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "What distinguishes these tests from the previous validator tests?",
      "answer": "They prepare and execute approved statements against real SQLite."
    }
  },
  "step:69": {
    "title": "Import actual runtime controls and pytest",
    "overview": "Use Python's SQLite driver, a real thread-safe event and the monotonic clock to exercise runtime behavior. The tests can inspect guard configuration independently from the public executor.",
    "lines": [
      {
        "code": "import sqlite3",
        "explanation": "Imports the actual SQLite driver."
      },
      {
        "code": "from contextlib import closing",
        "explanation": "Imports guaranteed connection cleanup."
      },
      {
        "code": "from dataclasses import replace",
        "explanation": "Imports immutable approval record replacement."
      },
      {
        "code": "from threading import Event, Thread",
        "explanation": "Imports real cancellation events and threads."
      },
      {
        "code": "from time import monotonic",
        "explanation": "Imports the monotonic clock."
      },
      {
        "code": "import pytest",
        "explanation": "Imports the test framework."
      },
      {
        "code": "import sql_executor.executor as runtime",
        "explanation": "Imports the actual public runtime module."
      }
    ],
    "interview": {
      "question": "Which standard library object supplies cooperative cancellation?",
      "answer": "threading.Event."
    }
  },
  "step:70": {
    "title": "Import the actual guard and validator interfaces",
    "overview": "Import the real budget, result collector and connection guard functions so independent runtime protections can be tested directly. The actual previous validator provides every ordinary approval.",
    "lines": [
      {
        "code": "from sql_executor.budget import Budget, MAX_SECONDS",
        "explanation": "Imports the actual runtime deadline."
      },
      {
        "code": "from sql_executor.contract import Failure",
        "explanation": "Imports the controlled failure type."
      },
      {
        "code": "from sql_executor.executor import execute_sql, execute_validated",
        "explanation": "Imports both public executor interfaces."
      },
      {
        "code": "from sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly",
        "explanation": "Imports real connection and authorization helpers."
      },
      {
        "code": "from sql_executor.rows import collect",
        "explanation": "Imports independent bounded row collection."
      },
      {
        "code": "from sql_validator.contract import Validation",
        "explanation": "Imports the previous validation record."
      },
      {
        "code": "from sql_validator.policy import allowed_schema",
        "explanation": "Imports the real canonical access map."
      },
      {
        "code": "from sql_validator.validator import validate_sql, validate_generation, validate_session",
        "explanation": "Imports actual previous validation adapters."
      }
    ],
    "interview": {
      "question": "Why test the authorizer independently of validation?",
      "answer": "It must still deny forbidden operations if an earlier check is defective."
    }
  },
  "step:71": {
    "title": "Import upstream generation and clarification fixtures",
    "overview": "Use the exact earlier packages to create drafts and obtain independent trusted selections from the actual schema linker. These are real integration tests, not fabricated approval records.",
    "lines": [
      {
        "code": "from chinook_gold.database import initialize",
        "explanation": "Imports the official dataset initializer."
      },
      {
        "code": "from schema_link.context import build_context",
        "explanation": "Imports actual trusted schema linking."
      },
      {
        "code": "from sql_draft.fixtures import CASES, FixtureClient",
        "explanation": "Imports the ten previous fixture questions and provider."
      },
      {
        "code": "from sql_draft.generator import generate",
        "explanation": "Imports the real generation function."
      },
      {
        "code": "from sql_clarify.fixture import ResolvedFixture",
        "explanation": "Imports the prior resolution fixture provider."
      },
      {
        "code": "from sql_clarify.rules import RULES",
        "explanation": "Imports every supported clarification rule."
      },
      {
        "code": "from sql_clarify.session import start, resume",
        "explanation": "Imports actual pause and resume operations."
      }
    ],
    "interview": {
      "question": "Which package initializes the official pinned dataset?",
      "answer": "chinook-gold."
    }
  },
  "step:72": {
    "title": "Initialize the real dataset and verify final byte integrity",
    "overview": "Create the pinned official Chinook database once for the test module. Save its original bytes and compare them after all fixture tests to detect any write.",
    "lines": [
      {
        "code": "@pytest.fixture(scope=\"module\")",
        "explanation": "Defines a module-scoped real database fixture."
      },
      {
        "code": "def db(tmp_path_factory):",
        "explanation": "Defines its setup and cleanup generator."
      },
      {
        "code": "path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"",
        "explanation": "Allocates a temporary database file path."
      },
      {
        "code": "initialize(path)",
        "explanation": "Runs the actual prior initializer."
      },
      {
        "code": "before = path.read_bytes()",
        "explanation": "Captures the initial fixture bytes."
      },
      {
        "code": "yield path",
        "explanation": "Provides the database to runtime tests."
      },
      {
        "code": "assert path.read_bytes() == before",
        "explanation": "Checks final byte-for-byte equality."
      }
    ],
    "interview": {
      "question": "What must happen to the original fixture bytes?",
      "answer": "They must remain byte-for-byte unchanged."
    }
  },
  "step:73": {
    "title": "Define an approved but expensive timeout fixture",
    "overview": "Use a genuine bounded SELECT with several explicit Track joins. Its aggregate requires substantial work even though it returns one row, demonstrating why output limits alone are insufficient.",
    "lines": [
      {
        "code": "HEAVY = (",
        "explanation": "Starts a fixed expensive SELECT fixture."
      },
      {
        "code": "\"SELECT COUNT(a.TrackId) AS total FROM Track a \"",
        "explanation": "Selects one count from the first Track source."
      },
      {
        "code": "\"JOIN Track b ON a.TrackId >= b.TrackId \"",
        "explanation": "Adds an explicit join with approved columns."
      },
      {
        "code": "\"JOIN Track c ON c.TrackId >= b.TrackId\"",
        "explanation": "Adds another explicit join for substantial work."
      },
      {
        "code": ")",
        "explanation": "Finishes the test-only SQL string."
      }
    ],
    "interview": {
      "question": "Why can an aggregate with LIMIT 200 still time out?",
      "answer": "SQLite may process many input rows to compute even one aggregate result."
    }
  },
  "step:74": {
    "title": "Execute a real count and ordered rows",
    "overview": "Validate actual approved SQL and execute it against the official fixture. Check the known customer count and confirm measured latency and actual ordered row values.",
    "lines": [
      {
        "code": "def test_actual_results(db):",
        "explanation": "Defines real count and ordered row regressions."
      },
      {
        "code": "approved = validate_sql(\"SELECT COUNT(*) AS customers FROM Customer\", (\"Customer\",))",
        "explanation": "Uses actual previous validation under trusted selection."
      },
      {
        "code": "result = execute_validated(db, approved, (\"Customer\",))",
        "explanation": "Executes the exact approved query."
      },
      {
        "code": "assert result.status == \"ok\" and result.columns == (\"customers\",)",
        "explanation": "Checks completed status and actual output label."
      },
      {
        "code": "assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0",
        "explanation": "Checks known count, row count and measured latency."
      },
      {
        "code": "ordered = execute_sql(db, \"SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3\")",
        "explanation": "Runs a second real ordered approved query."
      },
      {
        "code": "assert ordered.columns == (\"CustomerId\", \"Country\")",
        "explanation": "Checks actual canonical output columns."
      },
      {
        "code": "assert ordered.rows == ((1, \"Brazil\"), (2, \"Germany\"), (3, \"Canada\"))",
        "explanation": "Checks known fixture rows in order."
      }
    ],
    "interview": {
      "question": "How many registered customers are in this pinned Chinook fixture?",
      "answer": "59."
    }
  },
  "step:75": {
    "title": "Verify excess and smaller SQL limits on actual rows",
    "overview": "Execute a query whose requested limit exceeds the allowed maximum, then inspect the real number of returned rows. A smaller existing limit and zero are preserved.",
    "lines": [
      {
        "code": "def test_actual_row_bounds(db):",
        "explanation": "Defines the actual result-bound regression."
      },
      {
        "code": "large = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 900\")",
        "explanation": "Runs a query requesting 900 ordered rows."
      },
      {
        "code": "assert large.status == \"ok\" and large.row_count == 200",
        "explanation": "Checks exactly the capped 200 returned rows."
      },
      {
        "code": "assert large.rows[0] == (1,) and large.rows[-1] == (200,)",
        "explanation": "Checks the ordered boundary values."
      },
      {
        "code": "small = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 3 OFFSET 2\")",
        "explanation": "Runs a smaller limit with offset."
      },
      {
        "code": "assert small.status == \"ok\" and small.rows == ((3,), (4,), (5,))",
        "explanation": "Checks exactly the three expected values."
      },
      {
        "code": "zero = execute_sql(db, \"SELECT TrackId FROM Track LIMIT 0\")",
        "explanation": "Runs an explicit zero-row limit."
      },
      {
        "code": "assert zero.status == \"ok\" and zero.row_count == 0 and zero.columns == (\"TrackId\",)",
        "explanation": "Checks successful empty rows with actual column metadata."
      }
    ],
    "interview": {
      "question": "What happens to a requested limit of 900?",
      "answer": "Actual returned rows are bounded at 200."
    }
  },
  "step:76": {
    "title": "Distinguish empty successful results from denial",
    "overview": "Run a valid filter that matches no rows and check the returned columns still exist. Also execute a nonrecursive CTE and count its authorized derived rows.",
    "lines": [
      {
        "code": "def test_empty_and_cte(db):",
        "explanation": "Defines empty result and CTE checks."
      },
      {
        "code": "empty = execute_sql(db, \"SELECT CustomerId FROM Customer WHERE CustomerId=-1\")",
        "explanation": "Executes an approved filter with no matches."
      },
      {
        "code": "assert empty.status == \"ok\" and empty.rows == () and empty.columns == (\"CustomerId\",)",
        "explanation": "Checks empty successful result and column metadata."
      },
      {
        "code": "cte = execute_sql(db, \"WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x\")",
        "explanation": "Executes an actual named CTE aggregate."
      },
      {
        "code": "assert cte.status == \"ok\" and cte.rows == ((59,),)",
        "explanation": "Checks the expected real count."
      }
    ],
    "interview": {
      "question": "Does an empty SELECT result indicate an error?",
      "answer": "No. It has ok status, column metadata and zero rows."
    }
  },
  "step:77": {
    "title": "Verify denied and malformed inputs never open a connection",
    "overview": "Parameterize unsafe or unknown raw SQL including a restricted field, mutation and multi statement. Replace the connection helper with a failure trap during these validation tests.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"sql,code\", [",
        "explanation": "Defines independently tested raw denials."
      },
      {
        "code": "(\"SELECT Email FROM Customer\", \"COLUMN\"), (\"DELETE FROM Customer\", \"STATEMENT\"),",
        "explanation": "Checks a restricted field and a mutation."
      },
      {
        "code": "(\"SELECT CustomerId FROM Customer; SELECT 1\", \"STATEMENT\"),",
        "explanation": "Checks multiple SQL statements."
      },
      {
        "code": "(\"SELECT CustomerId FROM Employee\", \"TABLE\"), (\"SELECT load_extension('x')\", \"UNSUPPORTED\"),",
        "explanation": "Checks a forbidden table and function."
      },
      {
        "code": "])",
        "explanation": "Finishes the parameter list."
      },
      {
        "code": "def test_raw_denied_without_connection(monkeypatch, db, sql, code):",
        "explanation": "Defines the no-connection regression."
      },
      {
        "code": "monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))",
        "explanation": "Installs a connection trap."
      },
      {
        "code": "result = execute_sql(db, sql)",
        "explanation": "Calls the actual raw execution wrapper."
      }
    ],
    "interview": {
      "question": "Why should a denied raw query never reach SQLite?",
      "answer": "Only a successfully validated exact statement is eligible for execution."
    }
  },
  "step:78": {
    "title": "Require empty sanitized denial results",
    "overview": "Check each denied wrapper result after the connection trap. Its status and code must match the preceding validator, and no columns or rows should be returned.",
    "lines": [
      {
        "code": "assert result.status == \"denied\" and result.code == code",
        "explanation": "Checks the actual validator denial status and code."
      },
      {
        "code": "assert result.row_count == 0 and result.columns == () and result.rows == ()",
        "explanation": "Requires no output data on denial."
      }
    ],
    "interview": {
      "question": "What row count does a denied statement return?",
      "answer": "Zero."
    }
  },
  "step:79": {
    "title": "Reject manipulated and stale approval records",
    "overview": "Create a real approved record, then alter its SQL, declared tables or row bound for separate tests. Such records must fail the revalidation boundary before connecting.",
    "lines": [
      {
        "code": "def test_forged_approvals(monkeypatch, db):",
        "explanation": "Defines manipulated approval tests."
      },
      {
        "code": "good = validate_sql(\"SELECT CustomerId FROM Customer\")",
        "explanation": "Obtains a genuine previous approval."
      },
      {
        "code": "monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))",
        "explanation": "Installs a connection trap."
      },
      {
        "code": "altered = [replace(good, sql=\"DELETE FROM Customer\"),",
        "explanation": "Creates an altered mutation record."
      },
      {
        "code": "replace(good, sql=\"SELECT CustomerId FROM Customer\"),",
        "explanation": "Creates a noncanonical unbounded replacement."
      },
      {
        "code": "replace(good, tables=(\"Invoice\",)), replace(good, limit=3)]",
        "explanation": "Changes physical provenance and row limit independently."
      },
      {
        "code": "for record in altered:",
        "explanation": "Visits each altered record."
      },
      {
        "code": "assert execute_validated(db, record).code == \"VALIDATION_CHANGED\"",
        "explanation": "Requires rejection before any database connection."
      }
    ],
    "interview": {
      "question": "Can a caller change SQL after validation and still execute it?",
      "answer": "No. The submitted approval must exactly match fresh validation."
    }
  },
  "step:80": {
    "title": "Reject denied records and mismatched trusted policy",
    "overview": "Also test an earlier denied approval, a missing record and a valid draft under an incompatible trusted table policy. Each returns a controlled preexecution error.",
    "lines": [
      {
        "code": "assert execute_validated(db, validate_sql(\"SELECT Email FROM Customer\")).code == \"VALIDATION_REQUIRED\"",
        "explanation": "Checks a denied previous validation record."
      },
      {
        "code": "assert execute_validated(db, None).code == \"VALIDATION_REQUIRED\"",
        "explanation": "Checks missing approval."
      },
      {
        "code": "assert execute_validated(db, good, (\"Invoice\",)).code == \"VALIDATION_CHANGED\"",
        "explanation": "Checks a mismatched trusted table selection."
      }
    ],
    "interview": {
      "question": "What happens to an approved Customer query under Invoice-only policy?",
      "answer": "Fresh revalidation denies the changed trusted selection."
    }
  },
  "step:81": {
    "title": "Verify actual read-only and configuration settings",
    "overview": "Open a real file URI using the connection helper and apply required settings. Read back the configuration flags and confirm the connection permits no attached databases.",
    "lines": [
      {
        "code": "def test_connection_configuration(db):",
        "explanation": "Defines actual configuration verification."
      },
      {
        "code": "with closing(open_readonly(db)) as conn:",
        "explanation": "Opens and closes a read-only connection."
      },
      {
        "code": "configure(conn)",
        "explanation": "Applies the reviewed configuration."
      },
      {
        "code": "assert conn.execute(\"PRAGMA query_only\").fetchone() == (1,)",
        "explanation": "Checks actual query-only mode."
      },
      {
        "code": "assert all(conn.getconfig(getattr(sqlite3, flag)) == wanted for flag, wanted in FLAGS.items())",
        "explanation": "Checks every actual required SQLite flag."
      },
      {
        "code": "assert conn.getlimit(sqlite3.SQLITE_LIMIT_ATTACHED) == 0",
        "explanation": "Checks attachment limit is zero."
      }
    ],
    "interview": {
      "question": "How can tests verify extension loading is disabled?",
      "answer": "Read back the actual SQLite enable-load-extension flag."
    }
  },
  "step:82": {
    "title": "Prove file URI mode independently prohibits writes",
    "overview": "In this trusted test only, disable the extra query only setting to isolate the underlying read-only file mode. A no-match mutation must still fail without altering data.",
    "lines": [
      {
        "code": "conn.execute(\"PRAGMA query_only=OFF\")",
        "explanation": "Disables query-only in this isolated test connection."
      },
      {
        "code": "with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):",
        "explanation": "Requires a real SQLite read-only error."
      },
      {
        "code": "conn.execute(\"UPDATE Customer SET Country=Country WHERE CustomerId=-1\")",
        "explanation": "Attempts a harmless no-match update that must be refused."
      }
    ],
    "interview": {
      "question": "What independent protection remains if query_only is disabled?",
      "answer": "The SQLite file connection was opened with mode=ro."
    }
  },
  "step:83": {
    "title": "Define independent SQLite authorizer rejection cases",
    "overview": "Exercise the real authorizer directly on a guarded test connection, independently of the parser. These deliberately unapproved operations must be refused by the actual database engine.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"sql\", [",
        "explanation": "Defines database-level prohibited test statements."
      },
      {
        "code": "\"SELECT Email FROM Customer\", \"SELECT Country FROM Customer WHERE Email='private'\",",
        "explanation": "Checks restricted projection and filter reads."
      },
      {
        "code": "\"SELECT EmployeeId FROM Employee\", \"SELECT COUNT(*) FROM Invoice\",",
        "explanation": "Checks unauthorized table and row-only access."
      },
      {
        "code": "\"SELECT sqlite_version()\", \"SELECT load_extension('not-loaded.so')\",",
        "explanation": "Checks unreviewed and extension function calls."
      },
      {
        "code": "\"PRAGMA query_only=OFF\", \"ATTACH DATABASE ':memory:' AS extra\",",
        "explanation": "Checks forbidden PRAGMA and attach operations."
      },
      {
        "code": "\"UPDATE Customer SET Country=Country WHERE CustomerId=-1\",",
        "explanation": "Checks a harmless no-match write attempt."
      },
      {
        "code": "])",
        "explanation": "Closes the parameter list."
      },
      {
        "code": "def test_real_authorizer_denies(db, sql):",
        "explanation": "Defines the independent authorizer test."
      }
    ],
    "interview": {
      "question": "Why include COUNT(*) FROM an unapproved table?",
      "answer": "Row-only access must still respect physical table authorization."
    }
  },
  "step:84": {
    "title": "Prepare each prohibited statement under the actual authorizer",
    "overview": "Install the runtime guard using a trusted Customer-only schema and a real budget. Check SQLite refuses the operation and records a database authorization denial.",
    "lines": [
      {
        "code": "access = AccessPolicy(allowed_schema((\"Customer\",)))",
        "explanation": "Creates the independently narrowed runtime policy."
      },
      {
        "code": "budget = Budget(monotonic(), MAX_SECONDS, None)",
        "explanation": "Creates a real query budget."
      },
      {
        "code": "with closing(open_readonly(db)) as conn:",
        "explanation": "Opens the actual read-only fixture."
      },
      {
        "code": "install_guards(conn, access, budget)",
        "explanation": "Installs all database guards."
      },
      {
        "code": "with pytest.raises(sqlite3.DatabaseError):",
        "explanation": "Requires SQLite to refuse the prepared operation."
      },
      {
        "code": "conn.execute(sql)",
        "explanation": "Submits the test-only prohibited SQL to the guard."
      },
      {
        "code": "assert access.denied",
        "explanation": "Verifies the real authorizer denied it."
      }
    ],
    "interview": {
      "question": "Does this test depend on the AST validator rejecting the statement?",
      "answer": "No. It exercises SQLite's actual authorizer directly."
    }
  },
  "step:85": {
    "title": "Permit authorized actual reads and reviewed functions",
    "overview": "Confirm the same guarded connection can still run approved column reads, row counts and supported functions. The authorizer must not simply deny every database operation.",
    "lines": [
      {
        "code": "def test_real_authorizer_allows(db):",
        "explanation": "Defines the independent positive authorizer check."
      },
      {
        "code": "access = AccessPolicy(allowed_schema((\"Customer\",)))",
        "explanation": "Creates a trusted Customer-only policy."
      },
      {
        "code": "budget = Budget(monotonic(), MAX_SECONDS, None)",
        "explanation": "Creates the actual query budget."
      },
      {
        "code": "with closing(open_readonly(db)) as conn:",
        "explanation": "Opens the guarded fixture read-only."
      },
      {
        "code": "install_guards(conn, access, budget)",
        "explanation": "Installs the real database guards."
      },
      {
        "code": "assert conn.execute(\"SELECT COUNT(*) FROM Customer\").fetchone() == (59,)",
        "explanation": "Checks an approved actual row count."
      },
      {
        "code": "assert conn.execute(\"SELECT LENGTH(Country) FROM Customer WHERE CustomerId=1\").fetchone() == (6,)",
        "explanation": "Checks an approved function and physical columns."
      },
      {
        "code": "assert not access.denied",
        "explanation": "Confirms no authorization was denied."
      }
    ],
    "interview": {
      "question": "Can the authorizer allow COUNT(*) on an approved table?",
      "answer": "Yes. SQLite reports an approved row-only read."
    }
  },
  "step:86": {
    "title": "Simulate an upstream validator defect in a controlled test",
    "overview": "Inject a test-only faulty validator that approves a restricted projection. The independent runtime authorizer must refuse this prepared statement, with no private data in the result.",
    "lines": [
      {
        "code": "def test_runtime_access_denial_mapping(monkeypatch, db):",
        "explanation": "Defines a controlled defense-in-depth regression."
      },
      {
        "code": "broken = Validation(True, \"OK\", \"test-only\", \"SELECT Email FROM Customer LIMIT 200\", (\"Customer\",), 200)",
        "explanation": "Creates a deliberately faulty approval in test code."
      },
      {
        "code": "monkeypatch.setattr(runtime, \"validate_sql\", lambda *a: broken)",
        "explanation": "Injects a faulty prior validator only for this test."
      },
      {
        "code": "result = execute_validated(db, broken)",
        "explanation": "Calls the actual public guarded executor."
      },
      {
        "code": "assert result.status == \"denied\" and result.code == \"ACCESS\"",
        "explanation": "Requires the real database layer to deny access."
      },
      {
        "code": "assert result.rows == () and \"Email\" not in result.message",
        "explanation": "Checks no rows or raw restricted identifier leaks."
      }
    ],
    "interview": {
      "question": "What protects the database if validation is defective?",
      "answer": "The independent SQLite authorizer checks actual table and column reads."
    }
  },
  "step:87": {
    "title": "Test the independent fetch cap with a real cursor",
    "overview": "Create a guarded approved Track connection and deliberately omit the SQL limit in a test-only query. The collector must reject the first extra row rather than return partial data.",
    "lines": [
      {
        "code": "def test_independent_fetch_cap(db):",
        "explanation": "Defines the independent fetch-limit regression."
      },
      {
        "code": "access = AccessPolicy(allowed_schema((\"Track\",)))",
        "explanation": "Creates the trusted Track-only runtime policy."
      },
      {
        "code": "budget = Budget(monotonic(), MAX_SECONDS, None)",
        "explanation": "Creates a real query budget."
      },
      {
        "code": "with closing(open_readonly(db)) as conn:",
        "explanation": "Opens the read-only fixture."
      },
      {
        "code": "install_guards(conn, access, budget)",
        "explanation": "Installs the actual database guards."
      },
      {
        "code": "cursor = conn.execute(\"SELECT TrackId FROM Track ORDER BY TrackId\")",
        "explanation": "Runs a test-only cursor without a SQL limit."
      },
      {
        "code": "with pytest.raises(Failure, match=\"RESULT_LIMIT\"):",
        "explanation": "Requires the fetch collector's controlled bound failure."
      },
      {
        "code": "collect(cursor, 200, budget)",
        "explanation": "Invokes the actual independent cap."
      }
    ],
    "interview": {
      "question": "How does the independent fetch bound handle a 201st row?",
      "answer": "It raises RESULT_LIMIT instead of publishing a partial result."
    }
  },
  "step:88": {
    "title": "Build a benign fixture with oversized aggregate result data",
    "overview": "Create a separate synthetic ordinary Customer table containing large but valid text values. This test fixture isolates the total JSON result cap from column-level authorization.",
    "lines": [
      {
        "code": "def test_result_byte_bound(tmp_path):",
        "explanation": "Defines an oversized result regression."
      },
      {
        "code": "path = tmp_path / \"large.db\"",
        "explanation": "Allocates a separate local fixture file."
      },
      {
        "code": "with closing(sqlite3.connect(path)) as writer:",
        "explanation": "Opens a test-only writable setup connection."
      },
      {
        "code": "writer.execute(\"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Country TEXT)\")",
        "explanation": "Creates the required ordinary approved columns."
      },
      {
        "code": "writer.executemany(\"INSERT INTO Customer VALUES (?, ?)\", [(i, \"x\" * 10000) for i in range(200)])",
        "explanation": "Inserts benign large synthetic values."
      },
      {
        "code": "writer.commit()",
        "explanation": "Commits the fixture setup only."
      },
      {
        "code": "before = path.read_bytes()",
        "explanation": "Captures its original bytes before execution."
      }
    ],
    "interview": {
      "question": "Why use a separate synthetic fixture for large values?",
      "answer": "It exercises resource bounds without changing the official Chinook database."
    }
  },
  "step:89": {
    "title": "Reject oversized and nonfinite results without partial rows",
    "overview": "Execute the approved bounded query against that synthetic fixture, then verify its aggregate returned data exceeds the byte policy. A nonfinite numeric result must also fail standard JSON output.",
    "lines": [
      {
        "code": "result = execute_sql(path, \"SELECT Country FROM Customer ORDER BY CustomerId\")",
        "explanation": "Executes the actual bounded approved projection."
      },
      {
        "code": "assert result.status == \"error\" and result.code == \"RESULT_SIZE\" and result.rows == ()",
        "explanation": "Checks oversized result denial and no partial rows."
      },
      {
        "code": "assert path.read_bytes() == before",
        "explanation": "Checks the synthetic fixture remains unchanged."
      },
      {
        "code": "nonfinite = execute_sql(path, \"SELECT 1e999 AS n\")",
        "explanation": "Executes a nonfinite numeric expression."
      },
      {
        "code": "assert nonfinite.code == \"RESULT_SIZE\" and nonfinite.rows == ()",
        "explanation": "Requires a controlled JSON-compatible result failure."
      }
    ],
    "interview": {
      "question": "What happens when data exceeds the result byte cap?",
      "answer": "The complete result is discarded with RESULT_SIZE."
    }
  },
  "step:90": {
    "title": "Reject substituted views and generated approved columns",
    "overview": "Create two benign test databases whose authorized table name or approved column does not represent ordinary stored data. Runtime schema verification must reject both altered structures.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"ddl\", [",
        "explanation": "Defines two altered-schema cases."
      },
      {
        "code": "\"CREATE TABLE base(CustomerId INTEGER, Country TEXT); CREATE VIEW Customer AS SELECT * FROM base;\",",
        "explanation": "Creates an ordinary base and substituted view."
      },
      {
        "code": "\"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Secret TEXT, Country TEXT GENERATED ALWAYS AS (Secret) STORED);\",",
        "explanation": "Creates a generated field under an approved column name."
      },
      {
        "code": "])",
        "explanation": "Closes the case list."
      },
      {
        "code": "def test_nonordinary_schema(tmp_path, ddl):",
        "explanation": "Defines the runtime schema regression."
      },
      {
        "code": "path = tmp_path / \"changed.db\"",
        "explanation": "Creates an isolated synthetic database path."
      },
      {
        "code": "with closing(sqlite3.connect(path)) as writer:",
        "explanation": "Opens a test-only setup connection."
      },
      {
        "code": "writer.executescript(ddl)",
        "explanation": "Creates the synthetic schema."
      }
    ],
    "interview": {
      "question": "Why check physical schema rather than trust a matching name?",
      "answer": "An expected table or column name could refer to a different kind of object."
    }
  },
  "step:91": {
    "title": "Confirm altered storage objects fail safely",
    "overview": "Submit ordinary approved SQL against each altered schema fixture and require a controlled schema denial. Compare file bytes so the rejected runtime attempts cannot change either fixture.",
    "lines": [
      {
        "code": "before = path.read_bytes()",
        "explanation": "Captures the synthetic fixture bytes."
      },
      {
        "code": "result = execute_sql(path, \"SELECT Country FROM Customer\")",
        "explanation": "Invokes the real guarded executor."
      },
      {
        "code": "assert result.status == \"denied\" and result.code == \"SCHEMA\" and result.rows == ()",
        "explanation": "Requires controlled schema denial without rows."
      },
      {
        "code": "assert path.read_bytes() == before",
        "explanation": "Verifies the file was unchanged."
      }
    ],
    "interview": {
      "question": "What status is returned for an approved name implemented as a view?",
      "answer": "A denied result with code SCHEMA."
    }
  },
  "step:92": {
    "title": "Reject invalid runtime timeout values",
    "overview": "Parametrize invalid deadline values, including zero, negative, excessive, Boolean and nonfinite numbers. Each must fail before opening SQLite, rather than silently accepting an unlimited budget.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"seconds\", [0, -1, 5.01, True, float(\"nan\"), float(\"inf\"), \"5\"])",
        "explanation": "Defines independent invalid duration cases."
      },
      {
        "code": "def test_invalid_timeout(monkeypatch, db, seconds):",
        "explanation": "Defines the deadline argument regression."
      },
      {
        "code": "decision = validate_sql(\"SELECT CustomerId FROM Customer\")",
        "explanation": "Creates a genuine approved statement."
      },
      {
        "code": "monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))",
        "explanation": "Installs a connection failure trap."
      },
      {
        "code": "result = execute_validated(db, decision, timeout_seconds=seconds)",
        "explanation": "Calls the bounded public executor."
      },
      {
        "code": "assert result.code == \"ARGUMENT\" and result.rows == ()",
        "explanation": "Requires safe argument denial without rows."
      }
    ],
    "interview": {
      "question": "Can a caller pass infinity as its timeout?",
      "answer": "No. The permitted duration must be a positive value at most five seconds."
    }
  },
  "step:93": {
    "title": "Cancel before connection creation",
    "overview": "Set a genuine thread-safe Event before invoking an approved execution attempt. Check cancellation wins before SQLite is opened, and reject invalid cancellation objects separately.",
    "lines": [
      {
        "code": "def test_precancel(monkeypatch, db):",
        "explanation": "Defines the immediate cancellation regression."
      },
      {
        "code": "cancel = Event()",
        "explanation": "Creates an actual thread-safe Event."
      },
      {
        "code": "cancel.set()",
        "explanation": "Sets the event before the attempt."
      },
      {
        "code": "decision = validate_sql(\"SELECT CustomerId FROM Customer\")",
        "explanation": "Creates a genuine approved statement."
      },
      {
        "code": "monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))",
        "explanation": "Installs a connection failure trap."
      },
      {
        "code": "assert execute_validated(db, decision, cancel=cancel).status == \"cancelled\"",
        "explanation": "Requires immediate cancellation with no connection."
      },
      {
        "code": "assert execute_validated(db, decision, cancel=object()).code == \"ARGUMENT\"",
        "explanation": "Rejects an invalid cancellation argument."
      }
    ],
    "interview": {
      "question": "What happens when the cancellation event is already set?",
      "answer": "The executor returns CANCELLED without opening SQLite."
    }
  },
  "step:94": {
    "title": "Observe a real SQLite progress callback during timeout",
    "overview": "Wrap the actual budget callback only to observe its nonzero return. Run an expensive approved query using the default duration and capture evidence of SQLite interruption.",
    "lines": [
      {
        "code": "def test_default_timeout_real(db, monkeypatch):",
        "explanation": "Defines the real default-timeout regression."
      },
      {
        "code": "stops = []",
        "explanation": "Creates storage for actual callback stop observations."
      },
      {
        "code": "original = Budget.progress",
        "explanation": "Keeps the real original progress method."
      },
      {
        "code": "def observe(self):",
        "explanation": "Defines a test observation wrapper."
      },
      {
        "code": "stop = original(self)",
        "explanation": "Runs the actual budget callback."
      },
      {
        "code": "if stop:",
        "explanation": "Checks its returned interruption signal."
      },
      {
        "code": "stops.append(self.progress_calls)",
        "explanation": "Records the actual callback count at interruption."
      },
      {
        "code": "return stop",
        "explanation": "Returns the original stop value unchanged."
      }
    ],
    "interview": {
      "question": "How can a test distinguish real SQLite interruption from a fake timeout result?",
      "answer": "Observe the nonzero return from the actual installed progress callback."
    }
  },
  "step:95": {
    "title": "Verify the real default deadline near five seconds",
    "overview": "Run the approved expensive aggregate on actual SQLite with no deadline override. Require an observed progress interruption near the five second default and no returned data.",
    "lines": [
      {
        "code": "monkeypatch.setattr(Budget, \"progress\", observe)",
        "explanation": "Installs the observation wrapper for this test only."
      },
      {
        "code": "decision = validate_sql(HEAVY, (\"Track\",))",
        "explanation": "Validates the actual expensive fixture."
      },
      {
        "code": "assert decision.allowed",
        "explanation": "Confirms the fixture is approved."
      },
      {
        "code": "result = execute_validated(db, decision, (\"Track\",))",
        "explanation": "Runs it with the genuine default time budget."
      },
      {
        "code": "assert result.status == \"timeout\" and result.code == \"TIMEOUT\"",
        "explanation": "Checks the structured timeout outcome."
      },
      {
        "code": "assert stops and 4500 <= result.elapsed_ms < 15000",
        "explanation": "Checks callback interruption and broad real elapsed timing."
      },
      {
        "code": "assert result.rows == () and result.columns == ()",
        "explanation": "Requires all partial data to be discarded."
      }
    ],
    "interview": {
      "question": "What evidence verifies the default deadline?",
      "answer": "A real progress interruption around five seconds with a timeout result."
    }
  },
  "step:96": {
    "title": "Coordinate a real in-flight cancellation event",
    "overview": "Observe the real progress callback as an expensive query begins processing instructions. Signal an independent helper thread so it can request cancellation while SQLite is executing.",
    "lines": [
      {
        "code": "def test_cancel_inflight(db, monkeypatch):",
        "explanation": "Defines the real in-flight cancellation test."
      },
      {
        "code": "entered, cancel = Event(), Event()",
        "explanation": "Creates separate query-start and cancellation events."
      },
      {
        "code": "stops = []",
        "explanation": "Records actual stopping callbacks."
      },
      {
        "code": "original = Budget.progress",
        "explanation": "Keeps the original runtime callback."
      },
      {
        "code": "def observe(self):",
        "explanation": "Defines a test observation wrapper."
      },
      {
        "code": "if self.progress_calls >= 10:",
        "explanation": "Waits for actual repeated SQLite progress."
      },
      {
        "code": "entered.set()",
        "explanation": "Signals that query work is underway."
      },
      {
        "code": "stop = original(self)",
        "explanation": "Calls the genuine progress budget check."
      }
    ],
    "interview": {
      "question": "Why signal after several progress callbacks?",
      "answer": "It distinguishes in-flight cancellation from cancelling before database work starts."
    }
  },
  "step:97": {
    "title": "Request cancellation from another thread",
    "overview": "Start a helper thread waiting for actual query progress, then set the cancellation event. It does not use the SQLite connection itself; communication occurs only through events.",
    "lines": [
      {
        "code": "if stop:",
        "explanation": "Checks the actual callback stop signal."
      },
      {
        "code": "stops.append(stop)",
        "explanation": "Records the observed interruption."
      },
      {
        "code": "return stop",
        "explanation": "Returns the original stop value."
      },
      {
        "code": "def request_cancel():",
        "explanation": "Defines the independent cancellation action."
      },
      {
        "code": "if entered.wait(4):",
        "explanation": "Waits for real query processing to begin."
      },
      {
        "code": "cancel.set()",
        "explanation": "Signals the thread-safe cancellation event."
      },
      {
        "code": "monkeypatch.setattr(Budget, \"progress\", observe)",
        "explanation": "Installs the observation wrapper for the test."
      },
      {
        "code": "worker = Thread(target=request_cancel)",
        "explanation": "Creates the independent helper thread."
      }
    ],
    "interview": {
      "question": "Why should the cancellation thread avoid using the connection?",
      "answer": "The executor's connection belongs to the query thread."
    }
  },
  "step:98": {
    "title": "Verify actual in-flight cancellation and cleanup",
    "overview": "Execute the approved costly query while the helper thread waits for real progress. Join the helper afterward and require a distinct cancelled outcome without returning partial data.",
    "lines": [
      {
        "code": "worker.start()",
        "explanation": "Starts the cancellation helper thread."
      },
      {
        "code": "try:",
        "explanation": "Begins guaranteed helper cleanup."
      },
      {
        "code": "result = execute_sql(db, HEAVY, (\"Track\",), cancel=cancel)",
        "explanation": "Runs the approved expensive query with cancellation."
      },
      {
        "code": "finally:",
        "explanation": "Ensures cleanup even on unexpected errors."
      },
      {
        "code": "worker.join(5)",
        "explanation": "Joins the helper thread within a bound."
      },
      {
        "code": "assert entered.is_set() and stops and not worker.is_alive()",
        "explanation": "Requires actual SQLite progress and observed interruption."
      },
      {
        "code": "assert result.status == \"cancelled\" and result.code == \"CANCELLED\"",
        "explanation": "Checks the distinct cancellation status and code."
      },
      {
        "code": "assert result.rows == () and result.columns == ()",
        "explanation": "Requires no partial rows or columns."
      }
    ],
    "interview": {
      "question": "How does cancellation differ from timeout in the result?",
      "answer": "It returns the cancelled status and CANCELLED code."
    }
  },
  "step:99": {
    "title": "Verify sanitized path and semantic database errors",
    "overview": "Use a missing private path and an approved statement with invalid aggregate semantics to exercise database errors. Neither result may disclose raw submitted SQL or filesystem details.",
    "lines": [
      {
        "code": "def test_sanitized_database_errors(db, tmp_path):",
        "explanation": "Defines actual sanitized database failures."
      },
      {
        "code": "missing = tmp_path / \"private-marker.db\"",
        "explanation": "Creates a nonexistent path with a private marker."
      },
      {
        "code": "result = execute_sql(missing, \"SELECT CustomerId FROM Customer\")",
        "explanation": "Attempts a validated read of that missing path."
      },
      {
        "code": "assert result.code == \"DATABASE\" and \"private-marker\" not in result.message",
        "explanation": "Checks generic error without leaking the path."
      },
      {
        "code": "assert not missing.exists() and result.rows == ()",
        "explanation": "Verifies no database was created and no rows returned."
      },
      {
        "code": "invalid = \"SELECT SUM(SUM(CustomerId)) FROM Customer\"",
        "explanation": "Defines invalid aggregate semantics."
      },
      {
        "code": "assert validate_sql(invalid).allowed",
        "explanation": "Confirms the prior AST policy approves its shape."
      },
      {
        "code": "assert execute_sql(db, invalid).code == \"DATABASE\"",
        "explanation": "Checks actual SQLite returns a sanitized error."
      }
    ],
    "interview": {
      "question": "Does AST approval guarantee every SQL expression is semantically executable?",
      "answer": "No. SQLite may still reject invalid runtime semantics."
    }
  },
  "step:100": {
    "title": "Fail promptly on an exclusive database lock",
    "overview": "Acquire an exclusive lock in a controlled test connection without writing data. A simultaneous executor call must return a sanitized busy error instead of waiting indefinitely.",
    "lines": [
      {
        "code": "def test_busy_database(db):",
        "explanation": "Defines the real locked database regression."
      },
      {
        "code": "with closing(sqlite3.connect(db, timeout=0)) as locker:",
        "explanation": "Opens a test-only lock connection."
      },
      {
        "code": "locker.execute(\"BEGIN EXCLUSIVE\")",
        "explanation": "Acquires an exclusive transaction without writes."
      },
      {
        "code": "try:",
        "explanation": "Starts guaranteed lock cleanup."
      },
      {
        "code": "result = execute_sql(db, \"SELECT CustomerId FROM Customer\")",
        "explanation": "Runs the guarded executor against the locked fixture."
      },
      {
        "code": "assert result.code == \"DATABASE_BUSY\" and result.elapsed_ms < 5000",
        "explanation": "Checks the structured prompt busy denial."
      },
      {
        "code": "finally:",
        "explanation": "Ensures cleanup regardless of assertions."
      },
      {
        "code": "locker.rollback()",
        "explanation": "Releases the lock without changing data."
      }
    ],
    "interview": {
      "question": "Why use zero SQLite connection lock timeout?",
      "answer": "A busy database should fail promptly rather than overrun the query budget."
    }
  },
  "step:101": {
    "title": "Verify file URI path encoding with a real fixture",
    "overview": "Initialize a separate fixture whose filename contains a URI fragment character. The executor must open the intended existing local file without interpreting its name as URI options.",
    "lines": [
      {
        "code": "def test_uri_path(tmp_path):",
        "explanation": "Defines a filename encoding regression."
      },
      {
        "code": "path = tmp_path / \"fixture #data.db\"",
        "explanation": "Creates an isolated path with special characters."
      },
      {
        "code": "initialize(path)",
        "explanation": "Initializes the actual official fixture."
      },
      {
        "code": "before = path.read_bytes()",
        "explanation": "Captures its bytes."
      },
      {
        "code": "assert execute_sql(path, \"SELECT COUNT(*) AS n FROM Customer\").rows == ((59,),)",
        "explanation": "Executes a real approved count on that file."
      },
      {
        "code": "assert path.read_bytes() == before",
        "explanation": "Checks the file remains unchanged."
      }
    ],
    "interview": {
      "question": "Why use Path.as_uri for database file paths?",
      "answer": "It encodes special path characters before adding the read-only mode parameter."
    }
  },
  "step:102": {
    "title": "Execute all ten actual prior generated fixtures",
    "overview": "Generate each real previous development draft using the actual earlier provider fixture. Recompute the trusted selected table list with schema linking before validation and guarded execution.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"key\", sorted(CASES))",
        "explanation": "Runs each of the ten actual previous development questions."
      },
      {
        "code": "def test_real_generation(db, key):",
        "explanation": "Defines the real generation integration test."
      },
      {
        "code": "question = CASES[key][0]",
        "explanation": "Reads the existing case question."
      },
      {
        "code": "generated = generate(db, question, FixtureClient())",
        "explanation": "Calls the real previous generator."
      },
      {
        "code": "trusted = tuple(build_context(db, question)[\"selected_tables\"])",
        "explanation": "Recomputes trusted selected tables independently."
      },
      {
        "code": "decision = validate_generation(generated, trusted)",
        "explanation": "Uses the actual previous validation adapter."
      },
      {
        "code": "result = execute_validated(db, decision, trusted)",
        "explanation": "Executes the approved draft under trusted policy."
      },
      {
        "code": "assert result.status == \"ok\" and 0 < result.row_count <= 200",
        "explanation": "Checks a complete bounded real result."
      }
    ],
    "interview": {
      "question": "Are the earlier scripted SQL strings being copied into the executor?",
      "answer": "No. The integration invokes the actual previous generator."
    }
  },
  "step:103": {
    "title": "Check selected known scalar results independently",
    "overview": "Check known pinned fixture scalar counts and canonical revenue values for the matching prior development questions. The remaining cases are verified for successful bounded execution, not benchmark scoring.",
    "lines": [
      {
        "code": "expected = {\"Q01\": 59, \"Q02\": 3503, \"Q03\": 412, \"Q04\": 2240, \"Q05\": 59, \"Q06\": 232860, \"Q09\": 80}",
        "explanation": "Defines known scalar answers for the pinned fixture."
      },
      {
        "code": "if key in expected:",
        "explanation": "Selects cases with independent expected values."
      },
      {
        "code": "assert result.rows == ((expected[key],),)",
        "explanation": "Checks their exact actual returned values."
      }
    ],
    "interview": {
      "question": "Does successful execution alone prove semantic correctness?",
      "answer": "No. These checks verify selected known answers; full benchmark accuracy is later."
    }
  },
  "step:104": {
    "title": "Execute all ten actual resolved clarification drafts",
    "overview": "Start each earlier ambiguous request and reject its pending validation before execution. Resume with an explicit offered choice, then authorize and run its actual resolved SQL draft.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"rule,option\", [(r, o) for r in RULES for o in r.options], ids=[o.id for r in RULES for o in r.options])",
        "explanation": "Runs every actual prior offered clarification choice."
      },
      {
        "code": "def test_real_session(db, rule, option):",
        "explanation": "Defines the real conversation integration test."
      },
      {
        "code": "pending = start(db, rule.examples[0], ResolvedFixture())",
        "explanation": "Starts an actual pending clarification."
      },
      {
        "code": "denied = validate_session(pending, ())",
        "explanation": "Obtains its genuine denied validation."
      },
      {
        "code": "assert execute_validated(db, denied, ()).code == \"VALIDATION_REQUIRED\"",
        "explanation": "Confirms pending SQL cannot execute."
      },
      {
        "code": "session = resume(db, pending, option.id, ResolvedFixture())",
        "explanation": "Resumes the actual prior conversation."
      },
      {
        "code": "trusted = tuple(build_context(db, session.effective_question)[\"selected_tables\"])",
        "explanation": "Recomputes trusted schema context independently."
      },
      {
        "code": "result = execute_validated(db, validate_session(session, trusted), trusted)",
        "explanation": "Validates and executes the genuine resolved draft."
      }
    ],
    "interview": {
      "question": "Can a pending conversation reach the query executor as approved SQL?",
      "answer": "No. Its prior validation is denied."
    }
  },
  "step:105": {
    "title": "Check actual bounded completed results for every resolution",
    "overview": "Require each explicitly resolved conversation to produce a successful bounded execution result. The fixture teardown verifies database bytes remain intact across all previous pipeline integration tests.",
    "lines": [
      {
        "code": "assert result.status == \"ok\" and 0 < result.row_count <= 200",
        "explanation": "Checks the actual completed result and independent row bound."
      }
    ],
    "interview": {
      "question": "How many prior clarification resolutions reach successful real execution?",
      "answer": "All ten explicit resolutions."
    }
  },
  "step:106": {
    "title": "Inspect the executor application",
    "overview": "Inspect the completed application directory before installation. Source modules separate database guards, execution budget and structured results so each safety decision has a clear implementation.",
    "lines": [
      {
        "code": "ls",
        "explanation": "Lists the application files."
      }
    ],
    "interview": {
      "question": "Where are the database guards implemented?",
      "answer": "src/sql_executor/guard.py."
    }
  },
  "step:107": {
    "title": "Inspect the pinned package configuration",
    "overview": "Review the declared local dependencies and the entry point. The new application directly installs the earlier SQL validator and official Chinook fixture instead of duplicating either implementation.",
    "lines": [
      {
        "code": "cat pyproject.toml",
        "explanation": "Prints the authored package configuration."
      }
    ],
    "interview": {
      "question": "Which project provides the pinned Chinook initializer?",
      "answer": "D04-M02, chinook-gold."
    }
  },
  "step:108": {
    "title": "Find the source and regression tests",
    "overview": "List the Python modules and regression tests before locking dependencies. The public CLI is a small wrapper around the same executor that later graphs can import.",
    "lines": [
      {
        "code": "find src tests -type f -name '*.py' | sort",
        "explanation": "Lists the actual Python files."
      }
    ],
    "interview": {
      "question": "Where is the public execution function defined?",
      "answer": "src/sql_executor/executor.py."
    }
  },
  "step:109": {
    "title": "Resolve the dependency lockfile",
    "overview": "Resolve pinned dependencies and local source paths before installation. The generated lockfile is committed separately from the hand authored files to make the runtime reproducible.",
    "lines": [
      {
        "code": "uv lock --python 3.12",
        "explanation": "Generates the dependency lockfile."
      }
    ],
    "interview": {
      "question": "Why retain the generated lockfile in Git?",
      "answer": "To reproduce the resolved package versions."
    }
  },
  "step:110": {
    "title": "Install the locked executor",
    "overview": "Install the actual executor and previous packages from their locked source paths. This verifies the console entry point and allows running the application outside its source tree.",
    "lines": [
      {
        "code": "uv sync --locked --python 3.12",
        "explanation": "Installs the locked Python environment."
      }
    ],
    "interview": {
      "question": "Which package command will run the executor?",
      "answer": "sql-executor."
    }
  },
  "step:111": {
    "title": "Initialize the verified Chinook fixture",
    "overview": "Create a verified local Chinook database using the earlier dataset initializer. This is the deliberate setup operation; every subsequent SQL executor connection opens the existing file read only.",
    "lines": [
      {
        "code": "uv run --locked chinook-gold init chinook.db",
        "explanation": "Initializes the pinned local database fixture."
      }
    ],
    "interview": {
      "question": "Does the executor itself create a missing database?",
      "answer": "No; it requires an existing local file."
    }
  },
  "step:112": {
    "title": "Execute an approved total customer count",
    "overview": "Count customers through the public validation and execution pipeline against the official database. The result contains actual SQLite data, an ordered column label and measured elapsed milliseconds.",
    "lines": [
      {
        "code": "uv run --locked sql-executor chinook.db 'SELECT COUNT(*) AS customers FROM Customer' --table Customer",
        "explanation": "Executes a bounded authorized count."
      }
    ],
    "interview": {
      "question": "What actual count is returned for customers?",
      "answer": "59."
    }
  },
  "step:113": {
    "title": "Read three ordered customer records",
    "overview": "Run a small approved query with an explicit ordering and limit. The returned rows are actual values from the official fixture, not a scripted mock result.",
    "lines": [
      {
        "code": "uv run --locked sql-executor chinook.db 'SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3'",
        "explanation": "Executes a three row read-only query."
      }
    ],
    "interview": {
      "question": "Which countries appear in the first three ordered records?",
      "answer": "Brazil, Germany and Canada."
    }
  },
  "step:114": {
    "title": "Return a successful empty result",
    "overview": "Execute an approved filter that matches no customers. Column labels remain available even when the result has no rows, so callers distinguish an empty answer from failure.",
    "lines": [
      {
        "code": "uv run --locked sql-executor chinook.db 'SELECT CustomerId FROM Customer WHERE CustomerId=-1'",
        "explanation": "Returns successful column metadata with zero rows."
      }
    ],
    "interview": {
      "question": "Is an empty result still a successful execution?",
      "answer": "Yes, with ok status and zero rows."
    }
  },
  "step:115": {
    "title": "Execute an approved common table expression",
    "overview": "Use a validated nonrecursive common table expression and count its actual rows. The authorizer still guards the physical main table reads performed during the derived query.",
    "lines": [
      {
        "code": "uv run --locked sql-executor chinook.db 'WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x'",
        "explanation": "Runs a validated CTE against real SQLite."
      }
    ],
    "interview": {
      "question": "Does the CTE bypass actual table read authorization?",
      "answer": "No, SQLite authorizes its underlying physical references."
    }
  },
  "step:116": {
    "title": "Reject a restricted column at validation",
    "overview": "Submit a draft requesting a restricted contact field through an alias. The existing validator rejects the SQL before opening SQLite, and the executor returns the sanitized denial.",
    "lines": [
      {
        "code": "uv run --locked sql-executor chinook.db 'SELECT c.Email FROM Customer AS c'",
        "explanation": "Returns a safe validation denial."
      }
    ],
    "interview": {
      "question": "Are any email values returned by this attempt?",
      "answer": "No."
    }
  },
  "step:117": {
    "title": "Return a sanitized missing database error",
    "overview": "Submit an otherwise approved query against a missing local path. The read only connection helper refuses creation and returns a fixed database error without exposing raw paths.",
    "lines": [
      {
        "code": "uv run --locked sql-executor missing.db 'SELECT COUNT(*) AS customers FROM Customer'",
        "explanation": "Returns a controlled missing database error."
      }
    ],
    "interview": {
      "question": "Is the missing path created as an empty database?",
      "answer": "No."
    }
  },
  "step:118": {
    "title": "Interrupt an actual expensive SQL query",
    "overview": "Run an expensive authorized aggregate with a deliberately shortened budget for demonstration. SQLite work is cooperatively interrupted, and the result contains no incomplete rows or raw exception.",
    "lines": [
      {
        "code": "uv run --locked sql-executor chinook.db 'SELECT COUNT(a.TrackId) AS total FROM Track a JOIN Track b ON a.TrackId >= b.TrackId JOIN Track c ON c.TrackId >= b.TrackId' --table Track --timeout-seconds 0.1",
        "explanation": "Runs a real costly query with a shorter timeout."
      }
    ],
    "interview": {
      "question": "What is the default query budget used in normal calls?",
      "answer": "Five seconds; this example shortens it to 0.1 seconds."
    }
  },
  "step:119": {
    "title": "Run the executable safety regression suite",
    "overview": "Run the actual test suite to verify known Chinook answers, independent SQLite permissions, unchanged bytes, result caps, real default timeout and actual in flight cancellation.",
    "lines": [
      {
        "code": "uv run --locked pytest -q",
        "explanation": "Runs the pinned pytest suite."
      }
    ],
    "interview": {
      "question": "How do the timeout and cancellation tests verify genuine interruption?",
      "answer": "They observe nonzero returns from the installed SQLite progress callback."
    }
  },
  "step:120": {
    "title": "Your finished read-only SQL executor",
    "overview": "Inspect the actual installed command responses for successful reads, empty results, validation denial, missing database error and an interrupted expensive query. Elapsed timings vary across runs.",
    "lines": [],
    "interview": {
      "question": "What separates a timeout from an empty successful result?",
      "answer": "The timeout has timeout status and no columns or rows; an empty successful result retains column labels."
    }
  },
  "step:121": {
    "title": "Learning and confidence checklist",
    "overview": "Review the real validator integration, read only connection, independent authorizer, time budget and bounded result collection. Check only skills you can reproduce and explain independently.",
    "lines": [],
    "interview": {
      "question": "Is this a general sandbox for any adversarial database file?",
      "answer": "No. It is designed for the trusted local fixture and reviewed SQL subset."
    },
    "review": true
  },
  "intro": {
    "title": "Introduction — execute approved SQL with independent guards",
    "intro": "Execute SQL only after deterministic validation and exact approval rechecking. Open the official local Chinook database read only, independently authorize physical table and column reads with SQLite, disable extension loading, apply a cooperative five-second query budget, collect at most 200 rows and return typed JSON with actual data or a sanitized failure.",
    "sections": [
      {
        "title": "Why independently guard execution?",
        "text": "The AST boundary approves a draft but does not enforce actual database permissions or cost. SQLite authorization and a progress budget apply when the query runs."
      },
      {
        "title": "Before writing code",
        "text": "Complete D04-M02, D04-M04 and D04-M07 first. Use Python 3.12, uv 0.13.15 and Bash/Git Bash with a SQLite build supporting required connection flags. The browser is a static learning replay; actual SQLite execution is in the installed Python application. Use only the trusted local fixture. The progress handler provides cooperative interruption, not a hard OS-level wall-clock guarantee."
      },
      {
        "title": "Learning roadmap",
        "text": "Install the actual earlier validator and Chinook packages. → Define structured outcomes and one monotonic query budget. → Open a read-only connection and enforce independent data permissions. → Collect results with row and byte limits. → Recheck upstream approval and expose an installed CLI. → Verify real reads, denials, cancellation, timeout and unchanged bytes."
      },
      {
        "title": "Quick check",
        "text": "Why is a successful AST validation insufficient by itself?"
      }
    ],
    "interview": {
      "question": "Can a limited SELECT still do expensive database work?",
      "answer": "Yes. Joins, filters and aggregation may process many rows before producing even one output row."
    }
  }
};
