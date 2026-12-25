window.MINI_MENTOR = {
  "step:1": {
    "title": "Locate the repository",
    "overview": "Start in the cloned Mini Projects repository because the HTTP lesson installs the earlier typed records package through a relative source path in the same checkout.",
    "lines": [
      {
        "code": "pwd",
        "explanation": "Prints the current working directory."
      }
    ],
    "interview": {
      "question": "What does pwd show?",
      "answer": "It prints the current working directory."
    }
  },
  "step:2": {
    "title": "Create the new source directory",
    "overview": "With the repository root located, create the project directory separately from previous lessons. Its files and tests will belong only to the HTTP client mini-project.",
    "lines": [
      {
        "code": "mkdir -p ai-d01-m23-http-json-api-client/project",
        "explanation": "Creates the new directory and its missing parents."
      }
    ],
    "interview": {
      "question": "Why use mkdir -p?",
      "answer": "It creates the target directory and any missing parents."
    }
  },
  "step:3": {
    "title": "Enter the project directory",
    "overview": "The new directory now exists. Enter its source folder before editing code so the package commands and relative paths operate on the correct project.",
    "lines": [
      {
        "code": "cd ai-d01-m23-http-json-api-client/project",
        "explanation": "Changes the working directory."
      }
    ],
    "interview": {
      "question": "What does cd change?",
      "answer": "The current directory for subsequent commands."
    }
  },
  "step:4": {
    "title": "Check the interpreter",
    "overview": "Before writing code, confirm that the interpreter matches the Python 3.12 series from the packaging foundation. This makes the locked installation and tests reproducible.",
    "lines": [
      {
        "code": "python --version",
        "explanation": "Prints the active Python version."
      }
    ],
    "interview": {
      "question": "Which Python version series is required?",
      "answer": "Python 3.12."
    }
  },
  "step:5": {
    "title": "Check package tooling",
    "overview": "The interpreter is ready. Check uv because it installs HTTPX and the earlier source catalog into an isolated environment while maintaining a resolved dependency lock.",
    "lines": [
      {
        "code": "uv --version",
        "explanation": "Prints the uv version."
      }
    ],
    "interview": {
      "question": "What does uv provide?",
      "answer": "Dependency resolution, environment installation and command execution."
    }
  },
  "step:6": {
    "title": "Prepare the package folder",
    "overview": "Reuse the src layout from the modular Python project. Create the folder where the HTTP adapter, fixture transport and command interface will be authored.",
    "lines": [
      {
        "code": "mkdir -p src/http_json_client",
        "explanation": "Creates the nested package directory."
      }
    ],
    "interview": {
      "question": "What lives inside src/http_json_client?",
      "answer": "The importable application package."
    }
  },
  "step:7": {
    "title": "Prepare the tests folder",
    "overview": "Set aside a separate directory for automated behavior tests. These will check the same adapter against local request fixtures and a real loopback HTTP server.",
    "lines": [
      {
        "code": "mkdir -p tests",
        "explanation": "Creates the automated test directory."
      }
    ],
    "interview": {
      "question": "Why separate tests from application modules?",
      "answer": "It keeps verification code distinct and easy to discover."
    }
  },
  "step:8": {
    "title": "Inspect the new directory",
    "overview": "The two folders are ready. List the directory contents before creating package metadata so you can confirm that commands are working in the correct location.",
    "lines": [
      {
        "code": "ls",
        "explanation": "Lists the source and test directories."
      }
    ],
    "interview": {
      "question": "What does ls display?",
      "answer": "Directory entries in the selected working directory."
    }
  },
  "file:pyproject.toml": {
    "title": "Create pyproject.toml",
    "overview": "The source folders are ready. Create the package metadata file before writing the dependency pins, command entry point and local reference to the earlier package.",
    "lines": [
      {
        "code": "touch pyproject.toml",
        "explanation": "Creates an empty file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create pyproject.toml before editing?",
      "answer": "The empty file makes its creation and later source changes separate, visible actions."
    }
  },
  "step:10": {
    "title": "Pin the package backend",
    "overview": "Use the same setuptools build backend as the earlier Python lessons. Pin its exact version so package construction stays consistent across supported development environments.",
    "lines": [
      {
        "code": "[build-system]",
        "explanation": "Begins build configuration."
      },
      {
        "code": "requires = [\"setuptools==80.9.0\"]",
        "explanation": "Pins setuptools for reproducible builds."
      },
      {
        "code": "build-backend = \"setuptools.build_meta\"",
        "explanation": "Selects the setuptools backend."
      }
    ],
    "interview": {
      "question": "What is a build backend?",
      "answer": "It builds an installable package from source and metadata."
    }
  },
  "step:11": {
    "title": "Declare HTTPX and typed-record reuse",
    "overview": "The build backend is configured. Declare the new package, supported Python series and its dependencies: HTTPX for protocol messages and the previous source catalog for record validation.",
    "lines": [
      {
        "code": "[project]",
        "explanation": "Begins project metadata."
      },
      {
        "code": "name = \"http-json-client\"",
        "explanation": "Names the new package."
      },
      {
        "code": "version = \"0.1.0\"",
        "explanation": "Defines its public version."
      },
      {
        "code": "requires-python = \">=3.12,<3.13\"",
        "explanation": "Constrains the Python interpreter version."
      },
      {
        "code": "dependencies = [\"httpx==0.28.1\", \"source-catalog==0.1.0\"]",
        "explanation": "Pins the HTTP client and existing source catalog."
      }
    ],
    "interview": {
      "question": "Why depend on source-catalog?",
      "answer": "It reuses the tested typed-record conversion and validation instead of writing them again."
    }
  },
  "step:12": {
    "title": "Expose the command and package location",
    "overview": "The new package needs an entry point learners can actually run. Declare the console command and configure setuptools to discover the importable package under src.",
    "lines": [
      {
        "code": "[project.scripts]",
        "explanation": "Starts the console script table."
      },
      {
        "code": "http-json = \"http_json_client.cli:main\"",
        "explanation": "Maps http-json to the main function."
      },
      {
        "code": "[tool.setuptools.packages.find]",
        "explanation": "Sets up package discovery."
      },
      {
        "code": "where = [\"src\"]",
        "explanation": "Searches the src folder."
      }
    ],
    "interview": {
      "question": "How does a console script work?",
      "answer": "Installation creates a command linked to the designated Python function."
    }
  },
  "step:13": {
    "title": "Install the previous source directly",
    "overview": "Rather than duplicating the typed-record project, declare its relative path as a uv source. Add the same pinned pytest dependency used by the earlier lessons.",
    "lines": [
      {
        "code": "[tool.uv.sources]",
        "explanation": "Starts the uv sources configuration."
      },
      {
        "code": "source-catalog = { path = \"../../ai-d01-m22-python-typed-records/project\" }",
        "explanation": "Points to the real D01-M22 package directory."
      },
      {
        "code": "[dependency-groups]",
        "explanation": "Starts the development dependency group."
      },
      {
        "code": "dev = [\"pytest==8.3.5\"]",
        "explanation": "Pins pytest for behavior tests."
      }
    ],
    "interview": {
      "question": "Why use an explicit local source path?",
      "answer": "It identifies which existing package implementation uv installs."
    }
  },
  "step:14": {
    "title": "Read back package settings",
    "overview": "The package declaration is complete. Read it back to verify the pinned HTTP dependency, reusable source location and console script before building the application modules.",
    "lines": [
      {
        "code": "cat pyproject.toml",
        "explanation": "Displays the saved package metadata."
      }
    ],
    "interview": {
      "question": "What does cat print?",
      "answer": "The contents of the specified text file."
    }
  },
  "file:src/http_json_client/__init__.py": {
    "title": "Create src/http_json_client/__init__.py",
    "overview": "Create a package initializer after declaring the metadata. The initializer will expose the version and make the new modules available through the ordinary Python package import.",
    "lines": [
      {
        "code": "touch src/http_json_client/__init__.py",
        "explanation": "Creates an empty file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create __init__.py before editing?",
      "answer": "The empty file makes its creation and later source changes separate, visible actions."
    }
  },
  "step:16": {
    "title": "Expose package version",
    "overview": "The initializer is empty now. Add the version string that matches the metadata so downstream code can inspect the installed interface release without sending a request.",
    "lines": [
      {
        "code": "__version__ = \"0.1.0\"",
        "explanation": "Sets the package version."
      }
    ],
    "interview": {
      "question": "Why expose a version string?",
      "answer": "It helps downstream code identify the package release being used."
    }
  },
  "file:src/http_json_client/client.py": {
    "title": "Create src/http_json_client/client.py",
    "overview": "The installable package is defined. Create the shared client adapter module where typed traces, request execution, status classification and typed response validation will be implemented.",
    "lines": [
      {
        "code": "touch src/http_json_client/client.py",
        "explanation": "Creates an empty file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create client.py before editing?",
      "answer": "The empty file makes its creation and later source changes separate, visible actions."
    }
  },
  "step:18": {
    "title": "Import timing and HTTP tools",
    "overview": "Import a monotonic timer for measured durations and the HTTPX client library. Reuse the actual source catalog parsing and serialization APIs instead of rebuilding record validation.",
    "lines": [
      {
        "code": "from dataclasses import dataclass",
        "explanation": "Imports the record decorator."
      },
      {
        "code": "from time import perf_counter",
        "explanation": "Imports a monotonic performance counter."
      },
      {
        "code": "import httpx",
        "explanation": "Imports the HTTPX request and response client."
      },
      {
        "code": "from source_catalog.catalog import parse_catalog",
        "explanation": "Imports the existing catalog validator."
      },
      {
        "code": "from source_catalog.records import SourceRecord, to_json",
        "explanation": "Imports the existing record type and JSON serializer."
      }
    ],
    "interview": {
      "question": "Why reuse parse_catalog?",
      "answer": "It already validates and normalizes lists of source records."
    }
  },
  "step:19": {
    "title": "Define an immutable attempt trace",
    "overview": "Before sending a request, define what each attempt records. Method, status, measured elapsed milliseconds and outcome are sufficient for diagnosis without logging headers, query values or bodies.",
    "lines": [
      {
        "code": "@dataclass(frozen=True)",
        "explanation": "Makes the attempt record immutable."
      },
      {
        "code": "class Attempt:",
        "explanation": "Declares the attempt record."
      },
      {
        "code": "method: str",
        "explanation": "Stores the HTTP request method."
      },
      {
        "code": "status: int | None",
        "explanation": "Stores a status code or None if unavailable."
      },
      {
        "code": "elapsed_ms: float",
        "explanation": "Stores elapsed milliseconds as a number."
      },
      {
        "code": "outcome: str",
        "explanation": "Stores a classified outcome."
      }
    ],
    "interview": {
      "question": "Why can status be None?",
      "answer": "A timeout or connection failure may occur before any HTTP response arrives."
    }
  },
  "step:20": {
    "title": "Define a classified client error",
    "overview": "Now define the error contract used by callers. Preserve the category and immutable attempt trace but avoid including raw transport exception text or secret-bearing request data.",
    "lines": [
      {
        "code": "class ClientError(Exception):",
        "explanation": "Defines a custom exception type."
      },
      {
        "code": "def __init__(self, category: str, trace: list[Attempt]):",
        "explanation": "Accepts a category and completed attempt list."
      },
      {
        "code": "super().__init__(category)",
        "explanation": "Initializes the exception with only the category."
      },
      {
        "code": "self.category = category",
        "explanation": "Stores the category for callers."
      },
      {
        "code": "self.trace = tuple(trace)",
        "explanation": "Copies attempts into an immutable tuple."
      }
    ],
    "interview": {
      "question": "Why return a stable error category?",
      "answer": "Callers can handle failures without parsing sensitive or unstable exception messages."
    }
  },
  "step:21": {
    "title": "Measure elapsed time with a monotonic clock",
    "overview": "The attempt record needs a duration. Use the difference between two performance-counter readings, convert seconds to milliseconds and round for readable output without promising constant timing.",
    "lines": [
      {
        "code": "def elapsed_ms(start: float) -> float:",
        "explanation": "Defines a helper accepting the recorded start time."
      },
      {
        "code": "return round((perf_counter() - start) * 1000, 3)",
        "explanation": "Converts elapsed seconds to rounded milliseconds."
      }
    ],
    "interview": {
      "question": "Why use perf_counter rather than wall-clock time?",
      "answer": "It is monotonic and designed for measuring elapsed durations."
    }
  },
  "step:22": {
    "title": "Declare the request execution interface",
    "overview": "With the trace contract in place, define a reusable request function that accepts an injected HTTPX client, method, relative path, optional query, body and attempt budget.",
    "lines": [
      {
        "code": "def request_json(client: httpx.Client, method: str, path: str, *,",
        "explanation": "Declares the client method and relative route."
      },
      {
        "code": "params: dict | None = None, body: dict | None = None,",
        "explanation": "Accepts optional query parameters and JSON body."
      },
      {
        "code": "max_attempts: int = 1) -> tuple[object, tuple[Attempt, ...]]:",
        "explanation": "Sets the default one-attempt policy and return type."
      }
    ],
    "interview": {
      "question": "What is a relative URL path?",
      "answer": "A path such as /items resolved against the caller’s configured base URL."
    }
  },
  "step:23": {
    "title": "Validate the method path and retry policy",
    "overview": "Before any request is sent, restrict the route form and supported methods. Allow only one or two attempts and prohibit retrying POST operations automatically in this lesson.",
    "lines": [
      {
        "code": "if method not in (\"GET\", \"POST\") or not path.startswith(\"/\") or path.startswith(\"//\"):",
        "explanation": "Rejects unsupported methods or non-relative paths."
      },
      {
        "code": "raise ClientError(\"invalid_request\", [])",
        "explanation": "Raises a classified error before sending."
      },
      {
        "code": "if type(max_attempts) is not int or max_attempts not in (1, 2) or (method == \"POST\" and max_attempts != 1):",
        "explanation": "Enforces one or two attempts and a single POST attempt."
      },
      {
        "code": "raise ClientError(\"invalid_retry_policy\", [])",
        "explanation": "Rejects unsupported retry policies."
      },
      {
        "code": "trace: list[Attempt] = []",
        "explanation": "Creates an empty attempt trace."
      }
    ],
    "interview": {
      "question": "Why not automatically retry POST?",
      "answer": "POST can cause side effects; repeating it can duplicate an operation."
    }
  },
  "step:24": {
    "title": "Construct and send the HTTP request",
    "overview": "After validating the policy, begin each attempt and record a start time. Let HTTPX encode query parameters and JSON while adding an Accept header and disabling redirects.",
    "lines": [
      {
        "code": "for number in range(1, max_attempts + 1):",
        "explanation": "Loops over the permitted attempt numbers."
      },
      {
        "code": "start = perf_counter()",
        "explanation": "Records the start of this attempt."
      },
      {
        "code": "try:",
        "explanation": "Begins controlled transport error handling."
      },
      {
        "code": "response = client.request(method, path, params=params, json=body,",
        "explanation": "Sends the HTTP request using the supplied method and path."
      },
      {
        "code": "headers={\"Accept\": \"application/json\"}, follow_redirects=False)",
        "explanation": "Requests JSON and refuses automatic redirects."
      }
    ],
    "interview": {
      "question": "What is the difference between params and json?",
      "answer": "params encodes URL query values; json serializes a request body."
    }
  },
  "step:25": {
    "title": "Classify timeout and bound safe-read retry",
    "overview": "A transport may time out before any response exists. Record the elapsed duration with a missing status; allow another GET attempt only if the budget remains.",
    "lines": [
      {
        "code": "except httpx.TimeoutException:",
        "explanation": "Catches HTTPX timeout exceptions."
      },
      {
        "code": "trace.append(Attempt(method, None, elapsed_ms(start), \"timeout\"))",
        "explanation": "Records a timeout without inventing an HTTP status."
      },
      {
        "code": "if method == \"GET\" and number < max_attempts:",
        "explanation": "Checks whether a safe-read retry remains."
      },
      {
        "code": "continue",
        "explanation": "Starts the next permitted attempt."
      },
      {
        "code": "raise ClientError(\"timeout\", trace) from None",
        "explanation": "Raises a clean final timeout error without exposing raw details."
      }
    ],
    "interview": {
      "question": "What is an HTTP timeout?",
      "answer": "The client stops waiting when its configured network-operation limit is exceeded."
    }
  },
  "step:26": {
    "title": "Handle other transport failures separately",
    "overview": "Not every transport failure is a timeout or retryable response. Record a separate connection or request error and stop, without reporting an HTTP status that never arrived.",
    "lines": [
      {
        "code": "except httpx.RequestError:",
        "explanation": "Catches other HTTPX request exceptions."
      },
      {
        "code": "trace.append(Attempt(method, None, elapsed_ms(start), \"transport_error\"))",
        "explanation": "Records the transport error with measured time and no status."
      },
      {
        "code": "raise ClientError(\"transport_error\", trace) from None",
        "explanation": "Raises a sanitized classified failure."
      }
    ],
    "interview": {
      "question": "Why not give a connection error status 500?",
      "answer": "A transport error is not an HTTP response from the server."
    }
  },
  "step:27": {
    "title": "Retry only selected transient responses",
    "overview": "When a response arrives, read its actual status. Treat fixture rate limiting and service unavailability as eligible for one more GET attempt, but never for POST.",
    "lines": [
      {
        "code": "duration = elapsed_ms(start)",
        "explanation": "Measures this completed attempt’s duration."
      },
      {
        "code": "status = response.status_code",
        "explanation": "Reads the response status code."
      },
      {
        "code": "if status in (429, 503):",
        "explanation": "Identifies the two transient HTTP statuses."
      },
      {
        "code": "trace.append(Attempt(method, status, duration, \"transient_http\"))",
        "explanation": "Records the transient response in the trace."
      },
      {
        "code": "if method == \"GET\" and number < max_attempts:",
        "explanation": "Checks method and remaining attempts."
      },
      {
        "code": "continue",
        "explanation": "Continues only for an eligible GET."
      },
      {
        "code": "raise ClientError(\"transient_http\", trace)",
        "explanation": "Raises the final transient error when no retry remains."
      }
    ],
    "interview": {
      "question": "Which HTTP statuses are retryable in this lesson?",
      "answer": "429 and 503 are the selected transient responses for bounded GET retries."
    }
  },
  "step:28": {
    "title": "Reject other non-success statuses",
    "overview": "A response that is neither transient nor successful must not become application data. Classify ordinary client errors separately and stop for unexpected statuses including redirects.",
    "lines": [
      {
        "code": "if not 200 <= status < 300:",
        "explanation": "Checks if the status falls outside 2xx."
      },
      {
        "code": "category = \"client_http\" if 400 <= status < 500 else \"unexpected_http\"",
        "explanation": "Distinguishes other 4xx from other unexpected statuses."
      },
      {
        "code": "trace.append(Attempt(method, status, duration, category))",
        "explanation": "Records the status and classification."
      },
      {
        "code": "raise ClientError(category, trace)",
        "explanation": "Raises a classified HTTP error."
      }
    ],
    "interview": {
      "question": "What does HTTP 404 indicate?",
      "answer": "The requested resource was not found. It is not automatically retryable here."
    }
  },
  "step:29": {
    "title": "Verify the response content type",
    "overview": "Even a successful HTTP status does not guarantee JSON. Inspect the response Content-Type, ignoring parameters like charset, and reject other media types before decoding content.",
    "lines": [
      {
        "code": "if response.headers.get(\"content-type\", \"\").split(\";\")[0].strip().lower() != \"application/json\":",
        "explanation": "Checks the normalized response media type."
      },
      {
        "code": "trace.append(Attempt(method, status, duration, \"invalid_content_type\"))",
        "explanation": "Records invalid response content type."
      },
      {
        "code": "raise ClientError(\"invalid_content_type\", trace)",
        "explanation": "Raises a classified content-type error."
      }
    ],
    "interview": {
      "question": "Why check Content-Type?",
      "answer": "It describes the representation returned by the server and prevents treating unrelated content as JSON."
    }
  },
  "step:30": {
    "title": "Decode JSON and finish the trace",
    "overview": "The media type is now acceptable. Attempt JSON decoding, classify malformed syntax without returning partial data, then record transport success and return the raw decoded object.",
    "lines": [
      {
        "code": "try:",
        "explanation": "Starts JSON decoding with failure handling."
      },
      {
        "code": "raw = response.json()",
        "explanation": "Decodes the response body into Python data."
      },
      {
        "code": "except ValueError:",
        "explanation": "Catches invalid JSON syntax."
      },
      {
        "code": "trace.append(Attempt(method, status, duration, \"malformed_json\"))",
        "explanation": "Records malformed JSON in the trace."
      },
      {
        "code": "raise ClientError(\"malformed_json\", trace) from None",
        "explanation": "Raises the sanitized decoder classification."
      },
      {
        "code": "trace.append(Attempt(method, status, duration, \"success\"))",
        "explanation": "Records successful HTTP and JSON decoding."
      },
      {
        "code": "return raw, tuple(trace)",
        "explanation": "Returns the raw object and immutable trace."
      },
      {
        "code": "raise AssertionError(\"Unreachable retry loop.\")",
        "explanation": "Guards against unexpected exhaustion of the loop."
      }
    ],
    "interview": {
      "question": "Does status 200 prove the response JSON is valid?",
      "answer": "No. JSON decoding and application record validation are separate checks."
    }
  },
  "step:31": {
    "title": "Validate decoded typed records",
    "overview": "JSON decoding proves only syntax. Reuse the prior catalog validator to validate the actual record structure and keep the HTTP trace if data violates the contract.",
    "lines": [
      {
        "code": "def parse_items(raw: object, trace: tuple[Attempt, ...]) -> list[SourceRecord]:",
        "explanation": "Defines a typed record conversion helper."
      },
      {
        "code": "try:",
        "explanation": "Starts application data validation."
      },
      {
        "code": "return parse_catalog(raw)",
        "explanation": "Uses the prior package’s actual catalog validator."
      },
      {
        "code": "except ValueError:",
        "explanation": "Catches record validation failures."
      },
      {
        "code": "raise ClientError(\"invalid_records\", list(trace)) from None",
        "explanation": "Raises a sanitized error retaining prior HTTP attempts."
      }
    ],
    "interview": {
      "question": "Why validate records after decoding JSON?",
      "answer": "Correct syntax does not guarantee required field names, field types or unique identifiers."
    }
  },
  "step:32": {
    "title": "Implement the safe GET items interface",
    "overview": "The reusable request function and typed validation are ready. Expose a read-only items call that validates a search query, encodes it as q and returns records.",
    "lines": [
      {
        "code": "def get_items(client: httpx.Client, query: str, max_attempts: int = 2):",
        "explanation": "Defines the public GET helper with a two-attempt default."
      },
      {
        "code": "if not isinstance(query, str) or not query.strip():",
        "explanation": "Rejects empty or non-string queries."
      },
      {
        "code": "raise ClientError(\"invalid_query\", [])",
        "explanation": "Reports invalid input before any request."
      },
      {
        "code": "raw, trace = request_json(client, \"GET\", \"/items\", params={\"q\": query}, max_attempts=max_attempts)",
        "explanation": "Sends GET with q and the explicit attempt policy."
      },
      {
        "code": "return parse_items(raw, trace), trace",
        "explanation": "Converts the returned array to typed records and returns its trace."
      }
    ],
    "interview": {
      "question": "How is a GET query value transmitted?",
      "answer": "It is URL-encoded as a query parameter, not placed in the request body."
    }
  },
  "step:33": {
    "title": "Implement the single-attempt POST echo",
    "overview": "To contrast a read with a write-shaped request, add an echo helper. Serialize a typed record into a JSON body and validate the returned echo instance.",
    "lines": [
      {
        "code": "def echo_item(client: httpx.Client, item: SourceRecord):",
        "explanation": "Defines the POST echo helper."
      },
      {
        "code": "raw, trace = request_json(client, \"POST\", \"/echo\", body=to_json(item))",
        "explanation": "Serializes the typed record into a JSON body and sends one POST."
      },
      {
        "code": "return parse_items([raw], trace)[0], trace",
        "explanation": "Validates the echoed object and returns the trace."
      }
    ],
    "interview": {
      "question": "Why distinguish a POST JSON body from query parameters?",
      "answer": "A body carries the submitted representation; query parameters are part of the URL."
    }
  },
  "file:src/http_json_client/fixture.py": {
    "title": "Create src/http_json_client/fixture.py",
    "overview": "The adapter is ready to accept a client. Create a deterministic fixture transport that observes real HTTPX request objects without contacting an external website or provider.",
    "lines": [
      {
        "code": "touch src/http_json_client/fixture.py",
        "explanation": "Creates an empty file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create fixture.py before editing?",
      "answer": "The empty file makes its creation and later source changes separate, visible actions."
    }
  },
  "step:35": {
    "title": "Import mock transport and shared record validation",
    "overview": "Use HTTPX request and response types in a local transport. Bring in JSON decoding and the previous typed record checker for validating the POST echo payload.",
    "lines": [
      {
        "code": "import json",
        "explanation": "Imports JSON parsing for the echo body."
      },
      {
        "code": "import httpx",
        "explanation": "Imports HTTPX transport and response types."
      },
      {
        "code": "from source_catalog.records import parse_record",
        "explanation": "Imports the prior record validator."
      }
    ],
    "interview": {
      "question": "What is a mock transport?",
      "answer": "It substitutes a controlled response handler for the client’s normal network transport."
    }
  },
  "step:36": {
    "title": "Define local records and failure cases",
    "overview": "A fixture must provide predictable examples. Declare two known records for the rag query and name each success or failure mode the learner can select.",
    "lines": [
      {
        "code": "ITEMS = [",
        "explanation": "Starts a local record array."
      },
      {
        "code": "{\"id\": \"E1\", \"title\": \"Retrieval basics\", \"tags\": [\"rag\"], \"url\": None},",
        "explanation": "Defines the first source record."
      },
      {
        "code": "{\"id\": \"E2\", \"title\": \"Grounded answers\", \"tags\": [\"rag\"], \"url\": None},",
        "explanation": "Defines the second source record."
      },
      {
        "code": "]",
        "explanation": "Closes the record array."
      },
      {
        "code": "CASES = {\"ok\", \"rate\", \"transient\", \"exhausted\", \"not-found\", \"timeout\",",
        "explanation": "Lists common successful and transient failure cases."
      },
      {
        "code": "\"malformed\", \"invalid-records\", \"wrong-content\", \"transport\"}",
        "explanation": "Lists malformed, invalid-data and transport failures."
      }
    ],
    "interview": {
      "question": "Why make fixture data deterministic?",
      "answer": "The same scenario can be repeated without external data or model variability."
    }
  },
  "step:37": {
    "title": "Create a case-scoped transport factory",
    "overview": "Select a known case before constructing a handler. An attempt counter belongs to this transport instance so its scripted first failure cannot affect another independent client.",
    "lines": [
      {
        "code": "def make_transport(case: str = \"ok\") -> httpx.MockTransport:",
        "explanation": "Declares a function returning an HTTPX MockTransport."
      },
      {
        "code": "if case not in CASES:",
        "explanation": "Checks the selected case is supported."
      },
      {
        "code": "raise ValueError(\"Unknown fixture case.\")",
        "explanation": "Rejects an unknown case."
      },
      {
        "code": "calls = 0",
        "explanation": "Starts the independent call counter."
      }
    ],
    "interview": {
      "question": "Why keep the call count inside the factory?",
      "answer": "Each fixture instance gets its own independent sequence state."
    }
  },
  "step:38": {
    "title": "Inspect the actual request header",
    "overview": "Define the request handler and increment the counter on each invocation. Require the client to ask for JSON before any scripted response is returned to it.",
    "lines": [
      {
        "code": "def handle(request: httpx.Request) -> httpx.Response:",
        "explanation": "Defines a handler for an actual HTTPX Request."
      },
      {
        "code": "nonlocal calls",
        "explanation": "References the enclosing counter."
      },
      {
        "code": "calls += 1",
        "explanation": "Counts the request."
      },
      {
        "code": "if request.headers.get(\"accept\") != \"application/json\":",
        "explanation": "Checks the requested media type."
      },
      {
        "code": "return httpx.Response(406, json={\"error\": \"Accept JSON\"})",
        "explanation": "Returns HTTP 406 if JSON was not requested."
      }
    ],
    "interview": {
      "question": "What does the Accept header request?",
      "answer": "It informs the server that the client expects a particular media type."
    }
  },
  "step:39": {
    "title": "Inject timeout and connection errors",
    "overview": "Demonstrate failures that do not produce response statuses by raising specific HTTPX exceptions. These are synthetic transport events, while a later loopback test verifies a real timeout.",
    "lines": [
      {
        "code": "if case == \"timeout\":",
        "explanation": "Chooses the timeout scenario."
      },
      {
        "code": "raise httpx.ReadTimeout(\"Synthetic timeout\", request=request)",
        "explanation": "Raises a scripted HTTPX read timeout."
      },
      {
        "code": "if case == \"transport\":",
        "explanation": "Chooses the connection failure scenario."
      },
      {
        "code": "raise httpx.ConnectError(\"Synthetic connection failure\", request=request)",
        "explanation": "Raises a scripted HTTPX connection error."
      }
    ],
    "interview": {
      "question": "Why do synthetic timeout events not prove real network timing?",
      "answer": "They test exception handling, not how long a socket actually waited."
    }
  },
  "step:40": {
    "title": "Script rate limit unavailable and not-found replies",
    "overview": "Add realistic status classes to the fixture, including a transient first response, permanently exhausted responses and ordinary not-found. Each response has the HTTPX status and JSON body.",
    "lines": [
      {
        "code": "if case == \"exhausted\" or (case == \"transient\" and calls == 1):",
        "explanation": "Chooses permanent unavailability or the first transient attempt."
      },
      {
        "code": "return httpx.Response(503, json={\"error\": \"Unavailable\"})",
        "explanation": "Returns a 503 response."
      },
      {
        "code": "if case == \"rate\" and calls == 1:",
        "explanation": "Chooses the first rate-limit attempt."
      },
      {
        "code": "return httpx.Response(429, json={\"error\": \"Rate limited\"})",
        "explanation": "Returns a 429 response."
      },
      {
        "code": "if case == \"not-found\":",
        "explanation": "Chooses the not-found scenario."
      },
      {
        "code": "return httpx.Response(404, json={\"error\": \"Not found\"})",
        "explanation": "Returns a non-retryable 404 response."
      }
    ],
    "interview": {
      "question": "What is HTTP 429?",
      "answer": "It signals that a requester has been rate limited."
    }
  },
  "step:41": {
    "title": "Script malformed and wrong-shaped response data",
    "overview": "Status success can still carry incorrect content. Add three fixtures that respectively contain malformed JSON, a wrong media type and valid JSON missing required record fields.",
    "lines": [
      {
        "code": "if case == \"malformed\":",
        "explanation": "Chooses malformed JSON."
      },
      {
        "code": "return httpx.Response(200, text=\"{\", headers={\"content-type\": \"application/json\"})",
        "explanation": "Returns 200 with incomplete JSON text."
      },
      {
        "code": "if case == \"wrong-content\":",
        "explanation": "Chooses a wrong content type."
      },
      {
        "code": "return httpx.Response(200, text=\"not JSON\")",
        "explanation": "Returns 200 with plain text."
      },
      {
        "code": "if case == \"invalid-records\":",
        "explanation": "Chooses invalid record structure."
      },
      {
        "code": "return httpx.Response(200, json=[{\"id\": \"E1\"}])",
        "explanation": "Returns JSON missing required fields."
      }
    ],
    "interview": {
      "question": "How do malformed and invalid records differ?",
      "answer": "Malformed JSON cannot decode; invalid records decode but violate the data contract."
    }
  },
  "step:42": {
    "title": "Dispatch GET or POST routes",
    "overview": "After handling failure scenarios, route normal requests by both method and URL path. Inspect the query parameter for GET and require JSON Content-Type for the POST body.",
    "lines": [
      {
        "code": "if request.method == \"GET\" and request.url.path == \"/items\":",
        "explanation": "Matches GET requests on /items."
      },
      {
        "code": "return httpx.Response(200, json=ITEMS if request.url.params.get(\"q\") == \"rag\" else [])",
        "explanation": "Returns matching records or an empty list using the actual query."
      },
      {
        "code": "if request.method == \"POST\" and request.url.path == \"/echo\":",
        "explanation": "Matches POST requests on /echo."
      },
      {
        "code": "if request.headers.get(\"content-type\") != \"application/json\":",
        "explanation": "Checks the submitted content type."
      },
      {
        "code": "return httpx.Response(415, json={\"error\": \"Expected JSON\"})",
        "explanation": "Rejects unsupported request content type."
      }
    ],
    "interview": {
      "question": "What does Content-Type describe for a POST?",
      "answer": "It identifies the representation sent in the request body."
    }
  },
  "step:43": {
    "title": "Validate echo body and return the transport",
    "overview": "Decode the submitted POST body and validate it with the prior record checker. Return a created-style echo for valid input or a controlled response for invalid routes.",
    "lines": [
      {
        "code": "try:",
        "explanation": "Starts validation of the request body."
      },
      {
        "code": "parse_record(json.loads(request.content))",
        "explanation": "Decodes and validates the posted JSON."
      },
      {
        "code": "except ValueError:",
        "explanation": "Catches malformed or invalid records."
      },
      {
        "code": "return httpx.Response(400, json={\"error\": \"Invalid record\"})",
        "explanation": "Returns 400 for an invalid body."
      },
      {
        "code": "return httpx.Response(201, json=json.loads(request.content))",
        "explanation": "Returns a 201 echo for valid JSON."
      },
      {
        "code": "return httpx.Response(405, json={\"error\": \"Unsupported method/path\"})",
        "explanation": "Rejects unsupported routes or methods."
      },
      {
        "code": "return httpx.MockTransport(handle)",
        "explanation": "Wraps the handler in HTTPX MockTransport."
      }
    ],
    "interview": {
      "question": "What does HTTP 201 represent in this fixture?",
      "answer": "A successful creation-style response, here echoing the validated body without persistent storage."
    }
  },
  "file:src/http_json_client/cli.py": {
    "title": "Create src/http_json_client/cli.py",
    "overview": "The fixture and request helper are implemented. Create a command line interface that lets learners choose behavior, inspect the trace and distinguish data from error reports.",
    "lines": [
      {
        "code": "touch src/http_json_client/cli.py",
        "explanation": "Creates an empty file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create cli.py before editing?",
      "answer": "The empty file makes its creation and later source changes separate, visible actions."
    }
  },
  "step:45": {
    "title": "Import the CLI dependencies",
    "overview": "Bring in argument parsing, JSON printing and conversion of dataclass trace records. Import the prior record serializer plus our HTTP adapter and fixture transport for composition.",
    "lines": [
      {
        "code": "import argparse",
        "explanation": "Imports command argument handling."
      },
      {
        "code": "import json",
        "explanation": "Imports JSON serialization."
      },
      {
        "code": "import sys",
        "explanation": "Imports access to stderr."
      },
      {
        "code": "from dataclasses import asdict",
        "explanation": "Imports dataclass-to-dictionary conversion."
      },
      {
        "code": "import httpx",
        "explanation": "Imports HTTPX."
      },
      {
        "code": "from source_catalog.records import parse_record, to_json",
        "explanation": "Imports typed record parsing and serialization."
      },
      {
        "code": "from .client import ClientError, echo_item, get_items",
        "explanation": "Imports the adapter and classified error."
      },
      {
        "code": "from .fixture import CASES, ITEMS, make_transport",
        "explanation": "Imports the fixture cases, records and factory."
      }
    ],
    "interview": {
      "question": "What does asdict do?",
      "answer": "It converts a dataclass instance and its fields into a dictionary."
    }
  },
  "step:46": {
    "title": "Expose the case query and method controls",
    "overview": "Define the command interface so a learner can select a known fixture, supply a query or switch from GET to POST with an explicit command flag.",
    "lines": [
      {
        "code": "def main() -> int:",
        "explanation": "Declares the console entry function."
      },
      {
        "code": "parser = argparse.ArgumentParser(description=\"Exercise a local HTTP transport fixture.\")",
        "explanation": "Creates the argument parser."
      },
      {
        "code": "parser.add_argument(\"--case\", choices=sorted(CASES), default=\"ok\")",
        "explanation": "Adds a choice restricted to fixture cases."
      },
      {
        "code": "parser.add_argument(\"--query\", default=\"rag\")",
        "explanation": "Adds a query option defaulting to rag."
      },
      {
        "code": "parser.add_argument(\"--post\", action=\"store_true\")",
        "explanation": "Adds a Boolean POST flag."
      },
      {
        "code": "args = parser.parse_args()",
        "explanation": "Parses the supplied arguments."
      }
    ],
    "interview": {
      "question": "What does the --post flag toggle?",
      "answer": "It selects the single-attempt POST echo path instead of the default GET."
    }
  },
  "step:47": {
    "title": "Configure an isolated HTTPX fixture client",
    "overview": "Construct the actual HTTPX client with a reserved invalid domain, injected local transport and explicit timeout. Disable environment proxy configuration for predictable isolated fixture execution.",
    "lines": [
      {
        "code": "try:",
        "explanation": "Starts controlled CLI error handling."
      },
      {
        "code": "with httpx.Client(base_url=\"https://fixture.invalid\", transport=make_transport(args.case),",
        "explanation": "Creates a client with the fixture base URL and transport."
      },
      {
        "code": "timeout=0.25, trust_env=False) as client:",
        "explanation": "Sets a timeout, disables environment configuration and closes after use."
      }
    ],
    "interview": {
      "question": "Why use MockTransport with fixture.invalid?",
      "answer": "The transport intercepts requests in process and never resolves or connects to that hostname."
    }
  },
  "step:48": {
    "title": "Run the chosen GET or POST request",
    "overview": "The client is configured. Route the learner’s chosen mode through the appropriate public helper, converting validated typed records back into JSON-compatible data for display.",
    "lines": [
      {
        "code": "if args.post:",
        "explanation": "Checks the POST option."
      },
      {
        "code": "item, trace = echo_item(client, parse_record(ITEMS[0]))",
        "explanation": "Parses a fixture record and calls the echo helper."
      },
      {
        "code": "data = to_json(item)",
        "explanation": "Serializes the returned typed record."
      },
      {
        "code": "else:",
        "explanation": "Chooses the default GET mode."
      },
      {
        "code": "records, trace = get_items(client, args.query)",
        "explanation": "Calls the search helper with the supplied query."
      },
      {
        "code": "data = [to_json(item) for item in records]",
        "explanation": "Serializes every validated returned record."
      }
    ],
    "interview": {
      "question": "Why serialize validated records before printing?",
      "answer": "Dataclasses are Python objects; JSON output needs ordinary JSON-compatible values."
    }
  },
  "step:49": {
    "title": "Print classified trace and exit status",
    "overview": "Successful requests should provide data and actual measured traces. For failures, write only a sanitized category and trace to standard error and exit with a nonzero status.",
    "lines": [
      {
        "code": "except ClientError as error:",
        "explanation": "Catches the classified client exception."
      },
      {
        "code": "print(json.dumps({\"mode\": \"LOCAL HTTP FIXTURE\", \"error\": error.category,",
        "explanation": "Starts the labeled error JSON report."
      },
      {
        "code": "\"trace\": [asdict(entry) for entry in error.trace]}, indent=2), file=sys.stderr)",
        "explanation": "Serializes only recorded attempt fields and prints to stderr."
      },
      {
        "code": "return 1",
        "explanation": "Returns the failure exit status."
      },
      {
        "code": "print(json.dumps({\"mode\": \"LOCAL HTTP FIXTURE\", \"data\": data,",
        "explanation": "Starts the labeled success report."
      },
      {
        "code": "\"trace\": [asdict(entry) for entry in trace]}, indent=2))",
        "explanation": "Serializes the attempt trace to stdout."
      },
      {
        "code": "return 0",
        "explanation": "Returns the success exit status."
      }
    ],
    "interview": {
      "question": "Why separate stdout and stderr?",
      "answer": "Automated callers can consume successful JSON without mixing it with failure diagnostics."
    }
  },
  "file:tests/test_http_client.py": {
    "title": "Create tests/test_http_client.py",
    "overview": "The CLI now exposes all fixture behaviors. Create the verification module to check real HTTPX messages, retry policy, sanitized failures, typed data and localhost network behavior.",
    "lines": [
      {
        "code": "touch tests/test_http_client.py",
        "explanation": "Creates an empty file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create test_http_client.py before editing?",
      "answer": "The empty file makes its creation and later source changes separate, visible actions."
    }
  },
  "step:51": {
    "title": "Import testing and network fixture helpers",
    "overview": "Start with JSON and the testing framework, plus standard-library server and thread tools for local HTTP checks. Import the prior typed record conversion helpers too.",
    "lines": [
      {
        "code": "import json",
        "explanation": "Imports JSON parsing and serialization."
      },
      {
        "code": "from dataclasses import asdict",
        "explanation": "Imports dataclass conversion for trace tests."
      },
      {
        "code": "from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer",
        "explanation": "Imports a local HTTP server and handler."
      },
      {
        "code": "from threading import Event, Thread",
        "explanation": "Imports thread and event primitives."
      },
      {
        "code": "import httpx",
        "explanation": "Imports HTTPX."
      },
      {
        "code": "import pytest",
        "explanation": "Imports pytest."
      },
      {
        "code": "from source_catalog.records import parse_record, to_json",
        "explanation": "Imports existing record conversion."
      }
    ],
    "interview": {
      "question": "Why use a loopback server in addition to a mock?",
      "answer": "It verifies the adapter against an actual socket and HTTP response."
    }
  },
  "step:52": {
    "title": "Import application helpers and configure fixture clients",
    "overview": "The testing tools are ready. Import the actual application interfaces and establish a helper for creating isolated HTTPX clients with predictable default settings and selected fixtures.",
    "lines": [
      {
        "code": "from http_json_client.client import ClientError, echo_item, get_items, request_json",
        "explanation": "Imports the client API under test."
      },
      {
        "code": "from http_json_client.fixture import ITEMS, make_transport",
        "explanation": "Imports deterministic data and transport factory."
      },
      {
        "code": "def fixture_client(case=\"ok\", **kwargs):",
        "explanation": "Defines a reusable test-client factory."
      },
      {
        "code": "return httpx.Client(base_url=\"https://fixture.invalid\", transport=make_transport(case),",
        "explanation": "Constructs a client with the chosen transport."
      },
      {
        "code": "timeout=0.25, trust_env=False, **kwargs)",
        "explanation": "Sets explicit timeout and environment options."
      }
    ],
    "interview": {
      "question": "Why create a testing client helper?",
      "answer": "It avoids repeating the same isolated client configuration in every test."
    }
  },
  "step:53": {
    "title": "Verify successful GET records and trace",
    "overview": "Start with the documented rag query and assert the actual typed records serialize to the expected fixture values. Inspect the HTTP method, status and measured elapsed duration.",
    "lines": [
      {
        "code": "def test_get_records():",
        "explanation": "Defines the GET success test."
      },
      {
        "code": "with fixture_client() as client:",
        "explanation": "Opens a fixture client."
      },
      {
        "code": "records, trace = get_items(client, \"rag\")",
        "explanation": "Gets records and the attempt trace."
      },
      {
        "code": "assert [to_json(item) for item in records] == ITEMS",
        "explanation": "Compares the serialized records with fixture data."
      },
      {
        "code": "assert trace[0].method == \"GET\" and trace[0].status == 200",
        "explanation": "Checks real request method and returned status."
      },
      {
        "code": "assert trace[0].elapsed_ms >= 0",
        "explanation": "Checks a nonnegative measured duration."
      }
    ],
    "interview": {
      "question": "Why assert elapsed time is nonnegative rather than exact?",
      "answer": "Durations are measured and naturally vary between test runs."
    }
  },
  "step:54": {
    "title": "Inspect the method query header and empty body",
    "overview": "Next intercept the constructed HTTPX request. Verify the method and path, encoded query round trip, JSON Accept header and the absence of a body for GET.",
    "lines": [
      {
        "code": "def test_method_query_and_header():",
        "explanation": "Defines the GET contract test."
      },
      {
        "code": "def handle(request):",
        "explanation": "Defines a custom request handler."
      },
      {
        "code": "assert request.method == \"GET\"",
        "explanation": "Checks the GET method."
      },
      {
        "code": "assert request.url.path == \"/items\"",
        "explanation": "Checks the /items path."
      },
      {
        "code": "assert request.url.params[\"q\"] == \"rag & tools\"",
        "explanation": "Checks the decoded query string."
      },
      {
        "code": "assert request.headers[\"accept\"] == \"application/json\"",
        "explanation": "Checks the Accept header."
      },
      {
        "code": "assert request.content == b\"\"",
        "explanation": "Checks the request body is empty."
      },
      {
        "code": "return httpx.Response(200, json=[])",
        "explanation": "Returns a valid empty array."
      }
    ],
    "interview": {
      "question": "Why use a query containing an ampersand and spaces?",
      "answer": "It confirms HTTPX encodes special characters and preserves their original value."
    }
  },
  "step:55": {
    "title": "Exercise query encoding through the real client",
    "overview": "The handler now asserts the request fields. Construct an HTTPX client that uses it and invoke the production helper to verify the complete request and decoded result.",
    "lines": [
      {
        "code": "with httpx.Client(base_url=\"https://fixture.invalid\", transport=httpx.MockTransport(handle)) as client:",
        "explanation": "Installs the custom transport into an actual client."
      },
      {
        "code": "assert get_items(client, \"rag & tools\")[0] == []",
        "explanation": "Calls the production GET helper and checks the empty data result."
      }
    ],
    "interview": {
      "question": "What does this test prove beyond a dictionary construction?",
      "answer": "HTTPX builds the request with the right method, URL query and header."
    }
  },
  "step:56": {
    "title": "Verify POST request and response contract",
    "overview": "Now assert the write-shaped echo contract: POST method and path, application/json Content-Type and the serialized record body. Check that the adapter returns a typed echo and 201.",
    "lines": [
      {
        "code": "def test_post_body_and_status():",
        "explanation": "Defines the POST contract test."
      },
      {
        "code": "def handle(request):",
        "explanation": "Defines a custom handler."
      },
      {
        "code": "assert request.method == \"POST\" and request.url.path == \"/echo\"",
        "explanation": "Checks POST and the /echo route."
      },
      {
        "code": "assert request.headers[\"content-type\"] == \"application/json\"",
        "explanation": "Checks the content type."
      },
      {
        "code": "assert json.loads(request.content) == ITEMS[0]",
        "explanation": "Checks the decoded actual request body."
      },
      {
        "code": "return httpx.Response(201, json=ITEMS[0])",
        "explanation": "Returns the expected 201 response."
      },
      {
        "code": "with httpx.Client(base_url=\"https://fixture.invalid\", transport=httpx.MockTransport(handle)) as client:",
        "explanation": "Creates a client using the handler."
      },
      {
        "code": "item, trace = echo_item(client, parse_record(ITEMS[0]))",
        "explanation": "Calls the typed echo helper."
      }
    ],
    "interview": {
      "question": "Which response code does the echo fixture use?",
      "answer": "HTTP 201, with a JSON representation of the submitted record."
    }
  },
  "step:57": {
    "title": "Confirm typed POST result",
    "overview": "The custom handler has verified the outgoing method, route, header and body. Assert the returned object serializes back to the original record and retains the 201 status.",
    "lines": [
      {
        "code": "assert to_json(item) == ITEMS[0] and trace[0].status == 201",
        "explanation": "Checks the serialized echo and actual HTTP status."
      }
    ],
    "interview": {
      "question": "Why compare the returned typed record with the sent item?",
      "answer": "It verifies the echo preserves the expected representation."
    }
  },
  "step:58": {
    "title": "Verify safe retries for 429 and 503",
    "overview": "With both successful methods tested, parameterize the transient failures. Ensure the production GET helper returns data after one retry and records both actual HTTP statuses.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"case,status\", [(\"rate\", 429), (\"transient\", 503)])",
        "explanation": "Parameterizes rate-limited and unavailable cases."
      },
      {
        "code": "def test_safe_read_retry(case, status):",
        "explanation": "Defines a safe-read retry test."
      },
      {
        "code": "with fixture_client(case) as client:",
        "explanation": "Creates a fixture client for the selected case."
      },
      {
        "code": "records, trace = get_items(client, \"rag\")",
        "explanation": "Calls the production read helper."
      },
      {
        "code": "assert len(records) == 2 and [entry.status for entry in trace] == [status, 200]",
        "explanation": "Checks data count and ordered response statuses."
      }
    ],
    "interview": {
      "question": "What trace should a recovered 503 case contain?",
      "answer": "503 followed by 200, with exactly two attempts."
    }
  },
  "step:59": {
    "title": "Enumerate failure classification cases",
    "overview": "Define the negative matrix before the test implementation. Include not-found, exhausted transient failures, timeouts, connection errors and three distinct representations that fail decoding or record validation.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"case,category,statuses\", [",
        "explanation": "Begins the failure parameter table."
      },
      {
        "code": "(\"not-found\", \"client_http\", [404]),",
        "explanation": "Defines expected 404 classification and one status."
      },
      {
        "code": "(\"exhausted\", \"transient_http\", [503, 503]),",
        "explanation": "Defines exhaustion with two 503 statuses."
      },
      {
        "code": "(\"timeout\", \"timeout\", [None, None]),",
        "explanation": "Defines timeout with no HTTP response status."
      },
      {
        "code": "(\"transport\", \"transport_error\", [None]),",
        "explanation": "Defines connection error with no status."
      },
      {
        "code": "(\"malformed\", \"malformed_json\", [200]),",
        "explanation": "Defines malformed JSON despite status 200."
      },
      {
        "code": "(\"invalid-records\", \"invalid_records\", [200]),",
        "explanation": "Defines invalid records despite status 200."
      },
      {
        "code": "(\"wrong-content\", \"invalid_content_type\", [200]),",
        "explanation": "Defines wrong media type despite status 200."
      }
    ],
    "interview": {
      "question": "Why include invalid records separately from malformed JSON?",
      "answer": "Record validation can fail after successful JSON decoding."
    }
  },
  "step:60": {
    "title": "Assert failed calls preserve their trace",
    "overview": "Use the parameterized cases to ensure each failure maps to the expected stable category, preserves actual attempt statuses and never silently returns counterfeit application records.",
    "lines": [
      {
        "code": "])",
        "explanation": "Closes the parameterized case list."
      },
      {
        "code": "def test_classified_failures(case, category, statuses):",
        "explanation": "Declares the classified failure test."
      },
      {
        "code": "with fixture_client(case) as client, pytest.raises(ClientError) as captured:",
        "explanation": "Opens a fixture and expects ClientError."
      },
      {
        "code": "get_items(client, \"rag\")",
        "explanation": "Runs the read operation."
      },
      {
        "code": "assert captured.value.category == category",
        "explanation": "Checks the stable error category."
      },
      {
        "code": "assert [entry.status for entry in captured.value.trace] == statuses",
        "explanation": "Checks all recorded statuses in order."
      }
    ],
    "interview": {
      "question": "How do we verify a failed request was not retried blindly?",
      "answer": "Check the exact number and order of statuses in the failure trace."
    }
  },
  "step:61": {
    "title": "Verify POST is never retried",
    "overview": "The GET retry cases behave as designed. Trigger a transient response on POST and assert that the adapter reports exactly one attempt even though it is a retryable GET status.",
    "lines": [
      {
        "code": "def test_post_never_retries():",
        "explanation": "Defines the POST retry test."
      },
      {
        "code": "with fixture_client(\"transient\") as client, pytest.raises(ClientError) as captured:",
        "explanation": "Opens a transient fixture and expects failure."
      },
      {
        "code": "echo_item(client, parse_record(ITEMS[0]))",
        "explanation": "Calls the echo helper."
      },
      {
        "code": "assert len(captured.value.trace) == 1",
        "explanation": "Checks exactly one attempt occurred."
      },
      {
        "code": "assert captured.value.trace[0].method == \"POST\"",
        "explanation": "Checks that attempt used POST."
      }
    ],
    "interview": {
      "question": "What must happen when POST receives 503?",
      "answer": "It returns a classified failure after one attempt in this lesson."
    }
  },
  "step:62": {
    "title": "Reject out-of-range attempt configuration",
    "overview": "A bounded policy must also reject invalid configuration. Parameterize zero, three and Boolean values so invalid attempt counts fail before the first request is ever sent.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"attempts\", [0, 3, True])",
        "explanation": "Parameterizes invalid attempt values."
      },
      {
        "code": "def test_bad_attempt_count(attempts):",
        "explanation": "Defines the invalid budget test."
      },
      {
        "code": "with fixture_client() as client, pytest.raises(ClientError) as captured:",
        "explanation": "Opens a client and expects a client error."
      },
      {
        "code": "get_items(client, \"rag\", attempts)",
        "explanation": "Attempts the read with invalid configuration."
      },
      {
        "code": "assert captured.value.category == \"invalid_retry_policy\" and not captured.value.trace",
        "explanation": "Checks invalid policy and an empty trace."
      }
    ],
    "interview": {
      "question": "Why reject a Boolean attempt count?",
      "answer": "Python bool is int-like, but the policy requires an actual explicit integer."
    }
  },
  "step:63": {
    "title": "Reject explicit POST retry policy",
    "overview": "The generic request adapter is public, so callers could attempt to bypass the echo helper. Verify direct POST with two attempts is rejected before contacting even a fixture.",
    "lines": [
      {
        "code": "def test_post_retry_rejected_before_request():",
        "explanation": "Defines a direct POST policy test."
      },
      {
        "code": "with fixture_client() as client, pytest.raises(ClientError) as captured:",
        "explanation": "Expects a classified error."
      },
      {
        "code": "request_json(client, \"POST\", \"/echo\", max_attempts=2)",
        "explanation": "Calls the generic request with two POST attempts."
      },
      {
        "code": "assert not captured.value.trace",
        "explanation": "Checks that no request was attempted."
      }
    ],
    "interview": {
      "question": "Why test the generic helper too?",
      "answer": "A downstream caller may use it directly rather than the convenience wrapper."
    }
  },
  "step:64": {
    "title": "Reject blank query before HTTP",
    "overview": "The read helper needs usable query input. Verify a whitespace-only query raises the explicit input classification, ensuring the transport is not asked to search invalid input.",
    "lines": [
      {
        "code": "def test_blank_query():",
        "explanation": "Defines a blank-query test."
      },
      {
        "code": "with fixture_client() as client, pytest.raises(ClientError, match=\"invalid_query\"):",
        "explanation": "Expects the invalid query category."
      },
      {
        "code": "get_items(client, \" \")",
        "explanation": "Passes whitespace-only input."
      }
    ],
    "interview": {
      "question": "What should a blank query trigger?",
      "answer": "An invalid_query error before sending a request."
    }
  },
  "step:65": {
    "title": "Inject a fake secret into a failing request",
    "overview": "Test redaction deliberately with a fake secret in an Authorization header and the raw transport error. Ensure the adapter cannot accidentally expose either through its diagnostic contract.",
    "lines": [
      {
        "code": "def test_no_secret_logging():",
        "explanation": "Defines the redaction test."
      },
      {
        "code": "secret = \"DEMO-SECRET\"",
        "explanation": "Declares a synthetic secret string."
      },
      {
        "code": "def handle(request):",
        "explanation": "Defines a failing custom handler."
      },
      {
        "code": "raise httpx.ConnectError(\"Do not expose \" + secret, request=request)",
        "explanation": "Raises a raw error containing that synthetic secret."
      },
      {
        "code": "with httpx.Client(base_url=\"https://fixture.invalid\", transport=httpx.MockTransport(handle),",
        "explanation": "Creates the fixture client with custom transport."
      },
      {
        "code": "headers={\"Authorization\": \"Bearer \" + secret}) as client:",
        "explanation": "Places the fake secret in the authorization header."
      }
    ],
    "interview": {
      "question": "Why use a fake credential for a redaction test?",
      "answer": "It exercises secret-handling behavior without exposing a real credential."
    }
  },
  "step:66": {
    "title": "Assert the diagnostic report excludes secrets",
    "overview": "The custom mock now contains a secret-bearing request and exception. Exercise the production adapter and assert the serialized trace and public error message do not contain that value.",
    "lines": [
      {
        "code": "with pytest.raises(ClientError) as captured:",
        "explanation": "Expects the classified error."
      },
      {
        "code": "get_items(client, \"rag\")",
        "explanation": "Invokes the GET helper."
      },
      {
        "code": "report = json.dumps([asdict(item) for item in captured.value.trace])",
        "explanation": "Serializes only attempt record fields."
      },
      {
        "code": "assert secret not in report and secret not in str(captured.value)",
        "explanation": "Checks neither trace nor public exception exposes the secret."
      }
    ],
    "interview": {
      "question": "What fields are safe to retain in this trace?",
      "answer": "Method, response status, elapsed milliseconds and a controlled outcome category."
    }
  },
  "step:67": {
    "title": "Verify redirects are not followed",
    "overview": "A redirect may point at another hostname. Use a fixture redirect response and prove the client only records that response, without automatically issuing a second request.",
    "lines": [
      {
        "code": "def test_redirect_not_followed():",
        "explanation": "Defines the redirect test."
      },
      {
        "code": "def handle(request):",
        "explanation": "Defines the local response handler."
      },
      {
        "code": "return httpx.Response(302, headers={\"Location\": \"https://other.invalid\"})",
        "explanation": "Returns a 302 with an external-looking location."
      },
      {
        "code": "with httpx.Client(base_url=\"https://fixture.invalid\", transport=httpx.MockTransport(handle)) as client:",
        "explanation": "Creates an intercepted client."
      },
      {
        "code": "with pytest.raises(ClientError) as error:",
        "explanation": "Expects the controlled error."
      },
      {
        "code": "get_items(client, \"rag\")",
        "explanation": "Calls the production GET helper."
      },
      {
        "code": "assert error.value.category == \"unexpected_http\" and len(error.value.trace) == 1",
        "explanation": "Checks the status classification and single attempt."
      }
    ],
    "interview": {
      "question": "Why disable automatic redirects here?",
      "answer": "It avoids hidden requests to a different route or host and makes behavior visible."
    }
  },
  "step:68": {
    "title": "Prepare a real loopback HTTP handler",
    "overview": "The mock tests verify request objects without sockets. Define a standard-library HTTP handler on loopback that checks the actual path and Accept header before returning JSON bytes.",
    "lines": [
      {
        "code": "def test_real_loopback_http():",
        "explanation": "Defines the real HTTP test."
      },
      {
        "code": "class Handler(BaseHTTPRequestHandler):",
        "explanation": "Defines a small real HTTP handler."
      },
      {
        "code": "def do_GET(self):",
        "explanation": "Implements a GET handler."
      },
      {
        "code": "assert self.path == \"/items?q=rag\"",
        "explanation": "Checks the received path and query."
      },
      {
        "code": "assert self.headers[\"Accept\"] == \"application/json\"",
        "explanation": "Checks the actual HTTP Accept header."
      },
      {
        "code": "body = json.dumps(ITEMS).encode()",
        "explanation": "Encodes JSON data into response bytes."
      },
      {
        "code": "self.send_response(200)",
        "explanation": "Begins a successful 200 response."
      }
    ],
    "interview": {
      "question": "What is loopback networking?",
      "answer": "It connects to a service on the same machine rather than the public internet."
    }
  },
  "step:69": {
    "title": "Send real HTTP headers and body",
    "overview": "Finish the local handler by declaring JSON content and byte length, ending headers and sending the body. Suppress fixture request logs to avoid incidental output.",
    "lines": [
      {
        "code": "self.send_header(\"Content-Type\", \"application/json\")",
        "explanation": "Sets the JSON response content type."
      },
      {
        "code": "self.send_header(\"Content-Length\", str(len(body)))",
        "explanation": "Sets the exact body length."
      },
      {
        "code": "self.end_headers()",
        "explanation": "Ends response headers."
      },
      {
        "code": "self.wfile.write(body)",
        "explanation": "Writes the response bytes to the connection."
      },
      {
        "code": "def log_message(self, *_args):",
        "explanation": "Overrides the standard logging hook."
      },
      {
        "code": "pass",
        "explanation": "Suppresses request log output."
      }
    ],
    "interview": {
      "question": "Why include Content-Length?",
      "answer": "It tells the HTTP client how many response-body bytes to read."
    }
  },
  "step:70": {
    "title": "Start the local server on a free port",
    "overview": "The handler can now serve an actual request. Bind only to loopback using port zero, start a background server thread and call it through HTTPX’s real transport.",
    "lines": [
      {
        "code": "with ThreadingHTTPServer((\"127.0.0.1\", 0), Handler) as server:",
        "explanation": "Binds a real server to loopback and an available port."
      },
      {
        "code": "thread = Thread(target=server.serve_forever, daemon=True)",
        "explanation": "Prepares a background server thread."
      },
      {
        "code": "thread.start()",
        "explanation": "Starts serving HTTP requests."
      },
      {
        "code": "try:",
        "explanation": "Starts cleanup-protected execution."
      },
      {
        "code": "with httpx.Client(base_url=f\"http://127.0.0.1:{server.server_port}\", timeout=2, trust_env=False) as client:",
        "explanation": "Creates a real HTTPX client pointing to the assigned port."
      },
      {
        "code": "records, trace = get_items(client, \"rag\")",
        "explanation": "Calls the production GET adapter."
      },
      {
        "code": "assert [to_json(item) for item in records] == ITEMS and trace[0].status == 200",
        "explanation": "Checks typed data and actual HTTP status."
      }
    ],
    "interview": {
      "question": "Why request port zero?",
      "answer": "The operating system selects an available ephemeral port, reducing collisions."
    }
  },
  "step:71": {
    "title": "Shut down the real test server",
    "overview": "The real socket response has been received and validated. Stop the server in a finally block and join its background thread so tests leave no running server.",
    "lines": [
      {
        "code": "finally:",
        "explanation": "Begins guaranteed cleanup."
      },
      {
        "code": "server.shutdown()",
        "explanation": "Stops the server loop."
      },
      {
        "code": "thread.join()",
        "explanation": "Waits for the server thread to terminate."
      }
    ],
    "interview": {
      "question": "Why use finally for cleanup?",
      "answer": "Cleanup runs even when a request or assertion fails."
    }
  },
  "step:72": {
    "title": "Create a delayed localhost response",
    "overview": "To verify a real timeout rather than only a synthetic exception, define a loopback handler that waits for a release signal instead of returning response data immediately.",
    "lines": [
      {
        "code": "def test_real_loopback_timeout():",
        "explanation": "Defines a real network timeout test."
      },
      {
        "code": "release = Event()",
        "explanation": "Creates a thread synchronization event."
      },
      {
        "code": "class SlowHandler(BaseHTTPRequestHandler):",
        "explanation": "Defines the intentionally slow HTTP handler."
      },
      {
        "code": "def do_GET(self):",
        "explanation": "Implements its GET handler."
      },
      {
        "code": "release.wait(timeout=2)",
        "explanation": "Waits for release or a finite timeout."
      }
    ],
    "interview": {
      "question": "What does a threading Event do?",
      "answer": "It lets one thread wait until another thread signals it."
    }
  },
  "step:73": {
    "title": "Trigger a real HTTPX read timeout",
    "overview": "Run that delayed handler on an ephemeral loopback port. Set a short actual network timeout and call the production adapter with exactly one permitted GET attempt.",
    "lines": [
      {
        "code": "with ThreadingHTTPServer((\"127.0.0.1\", 0), SlowHandler) as server:",
        "explanation": "Starts a loopback server with the delayed handler."
      },
      {
        "code": "thread = Thread(target=server.serve_forever, daemon=True)",
        "explanation": "Creates a background server thread."
      },
      {
        "code": "thread.start()",
        "explanation": "Starts the thread."
      },
      {
        "code": "try:",
        "explanation": "Begins cleanup-protected execution."
      },
      {
        "code": "with httpx.Client(base_url=f\"http://127.0.0.1:{server.server_port}\", timeout=0.05, trust_env=False) as client:",
        "explanation": "Creates a real client with a short timeout."
      },
      {
        "code": "with pytest.raises(ClientError) as error:",
        "explanation": "Expects the adapter’s classified error."
      },
      {
        "code": "get_items(client, \"rag\", max_attempts=1)",
        "explanation": "Calls GET with one allowed attempt."
      }
    ],
    "interview": {
      "question": "How is this different from the mock timeout test?",
      "answer": "HTTPX waits on a real local socket and raises its timeout instead of receiving a scripted exception."
    }
  },
  "step:74": {
    "title": "Verify the real timeout and release resources",
    "overview": "Confirm that the actual connection timeout has a missing status and exactly one attempt. Release the delayed handler and shut down the server regardless of test outcome.",
    "lines": [
      {
        "code": "assert error.value.category == \"timeout\"",
        "explanation": "Checks the timeout category."
      },
      {
        "code": "assert len(error.value.trace) == 1 and error.value.trace[0].status is None",
        "explanation": "Checks one attempt and no response status."
      },
      {
        "code": "finally:",
        "explanation": "Begins guaranteed cleanup."
      },
      {
        "code": "release.set()",
        "explanation": "Releases the delayed handler."
      },
      {
        "code": "server.shutdown()",
        "explanation": "Stops the server."
      },
      {
        "code": "thread.join()",
        "explanation": "Waits for the server thread."
      }
    ],
    "interview": {
      "question": "Why is the timeout status None rather than 408?",
      "answer": "No HTTP response arrived; the timeout was raised by the client."
    }
  },
  "step:75": {
    "title": "Resolve the dependency lock",
    "overview": "All source and tests are authored. Resolve the pinned HTTPX package, previous local source and pytest dependency graph in the generated lockfile for reproducible installations.",
    "lines": [
      {
        "code": "uv lock --python 3.12",
        "explanation": "Generates the dependency lockfile."
      }
    ],
    "interview": {
      "question": "What does uv.lock preserve?",
      "answer": "The resolved dependency versions and package sources."
    }
  },
  "step:76": {
    "title": "Install the locked environment",
    "overview": "The lockfile records the tested dependency graph. Install exactly that resolved environment so the CLI uses the real prior source catalog and the pinned HTTPX library.",
    "lines": [
      {
        "code": "uv sync --locked --python 3.12",
        "explanation": "Installs the locked application and dependencies."
      }
    ],
    "interview": {
      "question": "What does --locked require?",
      "answer": "The lockfile must match the project configuration without changing it."
    }
  },
  "step:77": {
    "title": "Read two typed records",
    "overview": "Start by running GET with the documented rag query. Observe two validated records, the actual status and measured attempt trace, with no external service contact.",
    "lines": [
      {
        "code": "uv run --locked http-json --query rag",
        "explanation": "Executes the selected local HTTP scenario."
      }
    ],
    "interview": {
      "question": "What response status represents this successful GET?",
      "answer": "HTTP 200."
    }
  },
  "step:78": {
    "title": "Send a POST JSON body",
    "overview": "Next choose the POST echo path. The fixture receives an actual JSON request body and returns a created-style status with a validated representation of the item.",
    "lines": [
      {
        "code": "uv run --locked http-json --post",
        "explanation": "Executes the selected local HTTP scenario."
      }
    ],
    "interview": {
      "question": "Which method sends the echo body?",
      "answer": "POST."
    }
  },
  "step:79": {
    "title": "Recover from rate limiting",
    "overview": "Now select the rate-limit fixture. The first request returns 429, and the bounded safe-read policy tries once again before displaying the successfully validated result.",
    "lines": [
      {
        "code": "uv run --locked http-json --case rate",
        "explanation": "Executes the selected local HTTP scenario."
      }
    ],
    "interview": {
      "question": "What is the actual status sequence?",
      "answer": "429 then 200."
    }
  },
  "step:80": {
    "title": "Recover from unavailability",
    "overview": "Compare a temporary service-unavailable response with the rate-limit case. The first attempt returns 503 and the second succeeds, preserving both measured attempts in the report.",
    "lines": [
      {
        "code": "uv run --locked http-json --case transient",
        "explanation": "Executes the selected local HTTP scenario."
      }
    ],
    "interview": {
      "question": "How many attempts are allowed for the default GET?",
      "answer": "At most two."
    }
  },
  "step:81": {
    "title": "Stop on ordinary client failure",
    "overview": "An ordinary 404 should be classified without automatic retry. Run the not-found fixture and inspect the single status and sanitized error category instead of application data.",
    "lines": [
      {
        "code": "uv run --locked http-json --case not-found",
        "explanation": "Executes the selected local HTTP scenario."
      }
    ],
    "interview": {
      "question": "Why avoid automatic retry on 404?",
      "answer": "The requested resource is missing, so retrying the same request is not assumed helpful."
    }
  },
  "step:82": {
    "title": "Stop after retry exhaustion",
    "overview": "A retry cannot guarantee success. Run a fixture that remains unavailable for both attempts and observe the controlled error with two statuses rather than an endless loop.",
    "lines": [
      {
        "code": "uv run --locked http-json --case exhausted",
        "explanation": "Executes the selected local HTTP scenario."
      }
    ],
    "interview": {
      "question": "When does retry exhaustion occur?",
      "answer": "The last permitted attempt also fails with a retryable condition."
    }
  },
  "step:83": {
    "title": "Classify a timeout",
    "overview": "Choose the synthetic timeout fixture to inspect the exception-handling path. Unlike HTTP error statuses, each attempt lacks a status because no response was made available.",
    "lines": [
      {
        "code": "uv run --locked http-json --case timeout",
        "explanation": "Executes the selected local HTTP scenario."
      }
    ],
    "interview": {
      "question": "Why does the trace show null status?",
      "answer": "The client received no HTTP response before the timeout event."
    }
  },
  "step:84": {
    "title": "Reject malformed JSON",
    "overview": "A server can return success with broken content. Run the malformed fixture, observe the actual status 200, and confirm the JSON parser classifies the content failure.",
    "lines": [
      {
        "code": "uv run --locked http-json --case malformed",
        "explanation": "Executes the selected local HTTP scenario."
      }
    ],
    "interview": {
      "question": "Why is the attempt not retried on malformed JSON?",
      "answer": "The request completed, but the content violates the expected representation."
    }
  },
  "step:85": {
    "title": "Reject invalid typed data",
    "overview": "Finally select valid JSON with missing record fields. The HTTP and JSON stages may succeed, but the previous typed-record validator rejects the actual data contract.",
    "lines": [
      {
        "code": "uv run --locked http-json --case invalid-records",
        "explanation": "Executes the selected local HTTP scenario."
      }
    ],
    "interview": {
      "question": "What does invalid_records mean?",
      "answer": "Decoded JSON does not satisfy the required typed source catalog structure."
    }
  },
  "step:86": {
    "title": "Run the actual automated tests",
    "overview": "The example outputs cover selected scenarios. Run the full suite to exercise actual request headers and bodies, retry policy, secret redaction, typed records and real local sockets.",
    "lines": [
      {
        "code": "uv run --locked pytest -q",
        "explanation": "Executes all automated tests in the locked environment."
      }
    ],
    "interview": {
      "question": "Which tests exercise actual network behavior?",
      "answer": "The loopback success and timeout tests use real HTTPX socket transport against a local server."
    }
  },
  "step:87": {
    "title": "Inspect the final package files",
    "overview": "The tests passed. Inspect the authored package files to confirm the HTTP adapter, local transport, command interface and initializer match the file tree used in replay.",
    "lines": [
      {
        "code": "find src/http_json_client -maxdepth 1 -type f",
        "explanation": "Lists the authored package files."
      }
    ],
    "interview": {
      "question": "What does -type f select?",
      "answer": "Regular files rather than directories."
    }
  },
  "step:88": {
    "title": "Your finished HTTP and JSON client",
    "overview": "The finished client returns typed records or classified errors with real request methods, statuses and measured durations. Compare the captured local fixture results and bounded retry traces.",
    "lines": [],
    "interview": {
      "question": "What does a successful HTTP status establish by itself?",
      "answer": "Only that the HTTP response indicates success, not that JSON or its records are valid."
    }
  },
  "step:89": {
    "title": "Learning and confidence checklist",
    "overview": "Review method semantics, request composition, error classification and actual network behavior independently. Use the links to revisit the specific steps before building the web search tool.",
    "lines": [],
    "interview": {
      "question": "What should a production API client add?",
      "answer": "Authorized endpoint controls, appropriate retry delays and rate-limit handling, real service tests, and safe operational telemetry."
    },
    "review": true
  },
  "intro": {
    "title": "Introduction — build an HTTP and JSON API client",
    "intro": "Build a tiny HTTPX client that sends GET /items?q=rag and POST /echo, validates JSON through the earlier typed-record package, and reports measured request traces. The local transport reproduces transient HTTP errors, timeouts and invalid bodies; real loopback tests exercise network success and timeout. No external service or credentials are used.",
    "sections": [
      {
        "title": "HTTP basics",
        "text": "A client sends a request with a method, URL and headers, possibly a body. A server responds with a status, headers and body. A connection can fail before a response exists. Use status, content type and runtime validation together."
      },
      {
        "title": "Before writing code",
        "text": "Complete D01-M21 and D01-M22. Use Python 3.12, uv and Bash/Git Bash from the repository checkout. Reuse actual source-catalog 0.1.0 from the adjacent typed records project. HTTPX is a client library; HTTP is a protocol for exchanging requests and responses. MockTransport receives genuine HTTPX Request objects but returns local scripted Response objects without a network connection. Separate tests bind an actual server only on 127.0.0.1. Timeouts in the mock are synthetic; measured elapsed values vary. Browser playback is not a live Python terminal."
      },
      {
        "title": "Learning roadmap",
        "text": "Reuse package tooling and the typed source catalog. → Define a safe typed attempt trace and error contract. → Construct requests, classify responses and bound safe GET retries. → Inject deterministic HTTP fixtures and build a CLI. → Test actual request objects, record validation and loopback HTTP/timeout."
      }
    ],
    "interview": {
      "question": "Why check both the HTTP status and decoded data?",
      "answer": "A successful HTTP response can contain malformed JSON or data that does not match the application contract."
    }
  }
};
