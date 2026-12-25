globalThis.MINI_PROJECT={
  "title": "HTTP and JSON API Client Fundamentals",
  "projectId": "ai-d01-m23-http-json-api-client",
  "stack": [
    "Python 3.12",
    "uv",
    "HTTPX 0.28.1",
    "pytest",
    "Local HTTP fixture"
  ],
  "files": [
    "pyproject.toml",
    "src/http_json_client/__init__.py",
    "src/http_json_client/client.py",
    "src/http_json_client/fixture.py",
    "src/http_json_client/cli.py",
    "tests/test_http_client.py"
  ],
  "steps": [
    {
      "id": 1,
      "title": "Locate the repository",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Locate the repository",
      "mentor": [
        "Start in the cloned Mini Projects repository because the HTTP lesson installs the earlier typed records package through a relative source path in the same checkout."
      ],
      "check": "What does pwd show?",
      "links": [],
      "command": "pwd",
      "output": "Expected: path ending in Mini-Projects.",
      "focus": null,
      "eventId": "step:1"
    },
    {
      "id": 2,
      "title": "Create the new source directory",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the new source directory",
      "mentor": [
        "With the repository root located, create the project directory separately from previous lessons. Its files and tests will belong only to the HTTP client mini-project."
      ],
      "check": "Why use mkdir -p?",
      "links": [],
      "command": "mkdir -p ai-d01-m23-http-json-api-client/project",
      "output": "Expected: directory created.",
      "focus": null,
      "eventId": "step:2"
    },
    {
      "id": 3,
      "title": "Enter the project directory",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Enter the project directory",
      "mentor": [
        "The new directory now exists. Enter its source folder before editing code so the package commands and relative paths operate on the correct project."
      ],
      "check": "What does cd change?",
      "links": [],
      "command": "cd ai-d01-m23-http-json-api-client/project",
      "output": "Expected: project directory selected.",
      "focus": null,
      "eventId": "step:3"
    },
    {
      "id": 4,
      "title": "Check the interpreter",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Check the interpreter",
      "mentor": [
        "Before writing code, confirm that the interpreter matches the Python 3.12 series from the packaging foundation. This makes the locked installation and tests reproducible."
      ],
      "check": "Which Python version series is required?",
      "links": [],
      "command": "python --version",
      "output": "Verified: Python 3.12.16",
      "focus": null,
      "eventId": "step:4"
    },
    {
      "id": 5,
      "title": "Check package tooling",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Check package tooling",
      "mentor": [
        "The interpreter is ready. Check uv because it installs HTTPX and the earlier source catalog into an isolated environment while maintaining a resolved dependency lock."
      ],
      "check": "What does uv provide?",
      "links": [],
      "command": "uv --version",
      "output": "Verified: uv 0.13.15",
      "focus": null,
      "eventId": "step:5"
    },
    {
      "id": 6,
      "title": "Prepare the package folder",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Prepare the package folder",
      "mentor": [
        "Reuse the src layout from the modular Python project. Create the folder where the HTTP adapter, fixture transport and command interface will be authored."
      ],
      "check": "What lives inside src/http_json_client?",
      "links": [],
      "command": "mkdir -p src/http_json_client",
      "output": "Expected: directory created.",
      "focus": null,
      "eventId": "step:6"
    },
    {
      "id": 7,
      "title": "Prepare the tests folder",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Prepare the tests folder",
      "mentor": [
        "Set aside a separate directory for automated behavior tests. These will check the same adapter against local request fixtures and a real loopback HTTP server."
      ],
      "check": "Why separate tests from application modules?",
      "links": [],
      "command": "mkdir -p tests",
      "output": "Expected: directory created.",
      "focus": null,
      "eventId": "step:7"
    },
    {
      "id": 8,
      "title": "Inspect the new directory",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the new directory",
      "mentor": [
        "The two folders are ready. List the directory contents before creating package metadata so you can confirm that commands are working in the correct location."
      ],
      "check": "What does ls display?",
      "links": [],
      "command": "ls",
      "output": "Expected: src  tests",
      "focus": null,
      "eventId": "step:8"
    },
    {
      "id": 9,
      "title": "Create pyproject.toml",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "",
      "highlight": [],
      "goal": "Create pyproject.toml",
      "mentor": [
        "The source folders are ready. Create the package metadata file before writing the dependency pins, command entry point and local reference to the earlier package."
      ],
      "check": "Why create pyproject.toml before editing?",
      "links": [],
      "command": "touch pyproject.toml",
      "output": "Expected: empty pyproject.toml created.",
      "focus": null,
      "eventId": "file:pyproject.toml"
    },
    {
      "id": 10,
      "title": "Pin the package backend",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n",
      "highlight": [
        [
          1,
          3
        ]
      ],
      "goal": "Pin the package backend",
      "mentor": [
        "Use the same setuptools build backend as the earlier Python lessons. Pin its exact version so package construction stays consistent across supported development environments."
      ],
      "check": "What is a build backend?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:10"
    },
    {
      "id": 11,
      "title": "Declare HTTPX and typed-record reuse",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"http-json-client\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"httpx==0.28.1\", \"source-catalog==0.1.0\"]\n",
      "highlight": [
        [
          5,
          9
        ]
      ],
      "goal": "Declare HTTPX and typed-record reuse",
      "mentor": [
        "The build backend is configured. Declare the new package, supported Python series and its dependencies: HTTPX for protocol messages and the previous source catalog for record validation."
      ],
      "check": "Why depend on source-catalog?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:11"
    },
    {
      "id": 12,
      "title": "Expose the command and package location",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"http-json-client\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"httpx==0.28.1\", \"source-catalog==0.1.0\"]\n\n[project.scripts]\nhttp-json = \"http_json_client.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n",
      "highlight": [
        [
          11,
          15
        ]
      ],
      "goal": "Expose the command and package location",
      "mentor": [
        "The new package needs an entry point learners can actually run. Declare the console command and configure setuptools to discover the importable package under src."
      ],
      "check": "How does a console script work?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:12"
    },
    {
      "id": 13,
      "title": "Install the previous source directly",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"http-json-client\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"httpx==0.28.1\", \"source-catalog==0.1.0\"]\n\n[project.scripts]\nhttp-json = \"http_json_client.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.uv.sources]\nsource-catalog = { path = \"../../ai-d01-m22-python-typed-records/project\" }\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]\n",
      "highlight": [
        [
          17,
          21
        ]
      ],
      "goal": "Install the previous source directly",
      "mentor": [
        "Rather than duplicating the typed-record project, declare its relative path as a uv source. Add the same pinned pytest dependency used by the earlier lessons."
      ],
      "check": "Why use an explicit local source path?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:13"
    },
    {
      "id": 14,
      "title": "Read back package settings",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Read back package settings",
      "mentor": [
        "The package declaration is complete. Read it back to verify the pinned HTTP dependency, reusable source location and console script before building the application modules."
      ],
      "check": "What does cat print?",
      "links": [],
      "command": "cat pyproject.toml",
      "output": "Expected:\n[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"http-json-client\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"httpx==0.28.1\", \"source-catalog==0.1.0\"]\n\n[project.scripts]\nhttp-json = \"http_json_client.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.uv.sources]\nsource-catalog = { path = \"../../ai-d01-m22-python-typed-records/project\" }\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]",
      "focus": null,
      "eventId": "step:14"
    },
    {
      "id": 15,
      "title": "Create src/http_json_client/__init__.py",
      "phase": "Package foundations",
      "path": "src/http_json_client/__init__.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create src/http_json_client/__init__.py",
      "mentor": [
        "Create a package initializer after declaring the metadata. The initializer will expose the version and make the new modules available through the ordinary Python package import."
      ],
      "check": "Why create __init__.py before editing?",
      "links": [],
      "command": "touch src/http_json_client/__init__.py",
      "output": "Expected: empty src/http_json_client/__init__.py created.",
      "focus": null,
      "eventId": "file:src/http_json_client/__init__.py"
    },
    {
      "id": 16,
      "title": "Expose package version",
      "phase": "Package foundations",
      "path": "src/http_json_client/__init__.py",
      "snapshot": "__version__ = \"0.1.0\"\n",
      "highlight": [
        [
          1,
          1
        ]
      ],
      "goal": "Expose package version",
      "mentor": [
        "The initializer is empty now. Add the version string that matches the metadata so downstream code can inspect the installed interface release without sending a request."
      ],
      "check": "Why expose a version string?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:16"
    },
    {
      "id": 17,
      "title": "Create src/http_json_client/client.py",
      "phase": "HTTP trace contract",
      "path": "src/http_json_client/client.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create src/http_json_client/client.py",
      "mentor": [
        "The installable package is defined. Create the shared client adapter module where typed traces, request execution, status classification and typed response validation will be implemented."
      ],
      "check": "Why create client.py before editing?",
      "links": [],
      "command": "touch src/http_json_client/client.py",
      "output": "Expected: empty src/http_json_client/client.py created.",
      "focus": null,
      "eventId": "file:src/http_json_client/client.py"
    },
    {
      "id": 18,
      "title": "Import timing and HTTP tools",
      "phase": "HTTP trace contract",
      "path": "src/http_json_client/client.py",
      "snapshot": "from dataclasses import dataclass\nfrom time import perf_counter\n\nimport httpx\nfrom source_catalog.catalog import parse_catalog\nfrom source_catalog.records import SourceRecord, to_json\n",
      "highlight": [
        [
          1,
          6
        ]
      ],
      "goal": "Import timing and HTTP tools",
      "mentor": [
        "Import a monotonic timer for measured durations and the HTTPX client library. Reuse the actual source catalog parsing and serialization APIs instead of rebuilding record validation."
      ],
      "check": "Why reuse parse_catalog?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:18"
    },
    {
      "id": 19,
      "title": "Define an immutable attempt trace",
      "phase": "HTTP trace contract",
      "path": "src/http_json_client/client.py",
      "snapshot": "from dataclasses import dataclass\nfrom time import perf_counter\n\nimport httpx\nfrom source_catalog.catalog import parse_catalog\nfrom source_catalog.records import SourceRecord, to_json\n\n\n@dataclass(frozen=True)\nclass Attempt:\n    method: str\n    status: int | None\n    elapsed_ms: float\n    outcome: str\n",
      "highlight": [
        [
          9,
          14
        ]
      ],
      "goal": "Define an immutable attempt trace",
      "mentor": [
        "Before sending a request, define what each attempt records. Method, status, measured elapsed milliseconds and outcome are sufficient for diagnosis without logging headers, query values or bodies."
      ],
      "check": "Why can status be None?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:19"
    },
    {
      "id": 20,
      "title": "Define a classified client error",
      "phase": "HTTP trace contract",
      "path": "src/http_json_client/client.py",
      "snapshot": "from dataclasses import dataclass\nfrom time import perf_counter\n\nimport httpx\nfrom source_catalog.catalog import parse_catalog\nfrom source_catalog.records import SourceRecord, to_json\n\n\n@dataclass(frozen=True)\nclass Attempt:\n    method: str\n    status: int | None\n    elapsed_ms: float\n    outcome: str\n\n\nclass ClientError(Exception):\n    def __init__(self, category: str, trace: list[Attempt]):\n        super().__init__(category)\n        self.category = category\n        self.trace = tuple(trace)\n",
      "highlight": [
        [
          17,
          21
        ]
      ],
      "goal": "Define a classified client error",
      "mentor": [
        "Now define the error contract used by callers. Preserve the category and immutable attempt trace but avoid including raw transport exception text or secret-bearing request data."
      ],
      "check": "Why return a stable error category?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:20"
    },
    {
      "id": 21,
      "title": "Measure elapsed time with a monotonic clock",
      "phase": "HTTP trace contract",
      "path": "src/http_json_client/client.py",
      "snapshot": "from dataclasses import dataclass\nfrom time import perf_counter\n\nimport httpx\nfrom source_catalog.catalog import parse_catalog\nfrom source_catalog.records import SourceRecord, to_json\n\n\n@dataclass(frozen=True)\nclass Attempt:\n    method: str\n    status: int | None\n    elapsed_ms: float\n    outcome: str\n\n\nclass ClientError(Exception):\n    def __init__(self, category: str, trace: list[Attempt]):\n        super().__init__(category)\n        self.category = category\n        self.trace = tuple(trace)\n\n\ndef elapsed_ms(start: float) -> float:\n    return round((perf_counter() - start) * 1000, 3)\n",
      "highlight": [
        [
          24,
          25
        ]
      ],
      "goal": "Measure elapsed time with a monotonic clock",
      "mentor": [
        "The attempt record needs a duration. Use the difference between two performance-counter readings, convert seconds to milliseconds and round for readable output without promising constant timing."
      ],
      "check": "Why use perf_counter rather than wall-clock time?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:21"
    },
    {
      "id": 22,
      "title": "Declare the request execution interface",
      "phase": "Request and error handling",
      "path": "src/http_json_client/client.py",
      "snapshot": "from dataclasses import dataclass\nfrom time import perf_counter\n\nimport httpx\nfrom source_catalog.catalog import parse_catalog\nfrom source_catalog.records import SourceRecord, to_json\n\n\n@dataclass(frozen=True)\nclass Attempt:\n    method: str\n    status: int | None\n    elapsed_ms: float\n    outcome: str\n\n\nclass ClientError(Exception):\n    def __init__(self, category: str, trace: list[Attempt]):\n        super().__init__(category)\n        self.category = category\n        self.trace = tuple(trace)\n\n\ndef elapsed_ms(start: float) -> float:\n    return round((perf_counter() - start) * 1000, 3)\n\n\ndef request_json(client: httpx.Client, method: str, path: str, *,\n                 params: dict | None = None, body: dict | None = None,\n                 max_attempts: int = 1) -> tuple[object, tuple[Attempt, ...]]:\n",
      "highlight": [
        [
          28,
          30
        ]
      ],
      "goal": "Declare the request execution interface",
      "mentor": [
        "With the trace contract in place, define a reusable request function that accepts an injected HTTPX client, method, relative path, optional query, body and attempt budget."
      ],
      "check": "What is a relative URL path?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:22"
    },
    {
      "id": 23,
      "title": "Validate the method path and retry policy",
      "phase": "Request and error handling",
      "path": "src/http_json_client/client.py",
      "snapshot": "from dataclasses import dataclass\nfrom time import perf_counter\n\nimport httpx\nfrom source_catalog.catalog import parse_catalog\nfrom source_catalog.records import SourceRecord, to_json\n\n\n@dataclass(frozen=True)\nclass Attempt:\n    method: str\n    status: int | None\n    elapsed_ms: float\n    outcome: str\n\n\nclass ClientError(Exception):\n    def __init__(self, category: str, trace: list[Attempt]):\n        super().__init__(category)\n        self.category = category\n        self.trace = tuple(trace)\n\n\ndef elapsed_ms(start: float) -> float:\n    return round((perf_counter() - start) * 1000, 3)\n\n\ndef request_json(client: httpx.Client, method: str, path: str, *,\n                 params: dict | None = None, body: dict | None = None,\n                 max_attempts: int = 1) -> tuple[object, tuple[Attempt, ...]]:\n    if method not in (\"GET\", \"POST\") or not path.startswith(\"/\") or path.startswith(\"//\"):\n        raise ClientError(\"invalid_request\", [])\n    if type(max_attempts) is not int or max_attempts not in (1, 2) or (method == \"POST\" and max_attempts != 1):\n        raise ClientError(\"invalid_retry_policy\", [])\n    trace: list[Attempt] = []\n",
      "highlight": [
        [
          31,
          35
        ]
      ],
      "goal": "Validate the method path and retry policy",
      "mentor": [
        "Before any request is sent, restrict the route form and supported methods. Allow only one or two attempts and prohibit retrying POST operations automatically in this lesson."
      ],
      "check": "Why not automatically retry POST?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:23"
    },
    {
      "id": 24,
      "title": "Construct and send the HTTP request",
      "phase": "Request and error handling",
      "path": "src/http_json_client/client.py",
      "snapshot": "from dataclasses import dataclass\nfrom time import perf_counter\n\nimport httpx\nfrom source_catalog.catalog import parse_catalog\nfrom source_catalog.records import SourceRecord, to_json\n\n\n@dataclass(frozen=True)\nclass Attempt:\n    method: str\n    status: int | None\n    elapsed_ms: float\n    outcome: str\n\n\nclass ClientError(Exception):\n    def __init__(self, category: str, trace: list[Attempt]):\n        super().__init__(category)\n        self.category = category\n        self.trace = tuple(trace)\n\n\ndef elapsed_ms(start: float) -> float:\n    return round((perf_counter() - start) * 1000, 3)\n\n\ndef request_json(client: httpx.Client, method: str, path: str, *,\n                 params: dict | None = None, body: dict | None = None,\n                 max_attempts: int = 1) -> tuple[object, tuple[Attempt, ...]]:\n    if method not in (\"GET\", \"POST\") or not path.startswith(\"/\") or path.startswith(\"//\"):\n        raise ClientError(\"invalid_request\", [])\n    if type(max_attempts) is not int or max_attempts not in (1, 2) or (method == \"POST\" and max_attempts != 1):\n        raise ClientError(\"invalid_retry_policy\", [])\n    trace: list[Attempt] = []\n    for number in range(1, max_attempts + 1):\n        start = perf_counter()\n        try:\n            response = client.request(method, path, params=params, json=body,\n                                      headers={\"Accept\": \"application/json\"}, follow_redirects=False)\n",
      "highlight": [
        [
          36,
          40
        ]
      ],
      "goal": "Construct and send the HTTP request",
      "mentor": [
        "After validating the policy, begin each attempt and record a start time. Let HTTPX encode query parameters and JSON while adding an Accept header and disabling redirects."
      ],
      "check": "What is the difference between params and json?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:24"
    },
    {
      "id": 25,
      "title": "Classify timeout and bound safe-read retry",
      "phase": "Request and error handling",
      "path": "src/http_json_client/client.py",
      "snapshot": "from dataclasses import dataclass\nfrom time import perf_counter\n\nimport httpx\nfrom source_catalog.catalog import parse_catalog\nfrom source_catalog.records import SourceRecord, to_json\n\n\n@dataclass(frozen=True)\nclass Attempt:\n    method: str\n    status: int | None\n    elapsed_ms: float\n    outcome: str\n\n\nclass ClientError(Exception):\n    def __init__(self, category: str, trace: list[Attempt]):\n        super().__init__(category)\n        self.category = category\n        self.trace = tuple(trace)\n\n\ndef elapsed_ms(start: float) -> float:\n    return round((perf_counter() - start) * 1000, 3)\n\n\ndef request_json(client: httpx.Client, method: str, path: str, *,\n                 params: dict | None = None, body: dict | None = None,\n                 max_attempts: int = 1) -> tuple[object, tuple[Attempt, ...]]:\n    if method not in (\"GET\", \"POST\") or not path.startswith(\"/\") or path.startswith(\"//\"):\n        raise ClientError(\"invalid_request\", [])\n    if type(max_attempts) is not int or max_attempts not in (1, 2) or (method == \"POST\" and max_attempts != 1):\n        raise ClientError(\"invalid_retry_policy\", [])\n    trace: list[Attempt] = []\n    for number in range(1, max_attempts + 1):\n        start = perf_counter()\n        try:\n            response = client.request(method, path, params=params, json=body,\n                                      headers={\"Accept\": \"application/json\"}, follow_redirects=False)\n        except httpx.TimeoutException:\n            trace.append(Attempt(method, None, elapsed_ms(start), \"timeout\"))\n            if method == \"GET\" and number < max_attempts:\n                continue\n            raise ClientError(\"timeout\", trace) from None\n",
      "highlight": [
        [
          41,
          45
        ]
      ],
      "goal": "Classify timeout and bound safe-read retry",
      "mentor": [
        "A transport may time out before any response exists. Record the elapsed duration with a missing status; allow another GET attempt only if the budget remains."
      ],
      "check": "What is an HTTP timeout?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:25"
    },
    {
      "id": 26,
      "title": "Handle other transport failures separately",
      "phase": "Request and error handling",
      "path": "src/http_json_client/client.py",
      "snapshot": "from dataclasses import dataclass\nfrom time import perf_counter\n\nimport httpx\nfrom source_catalog.catalog import parse_catalog\nfrom source_catalog.records import SourceRecord, to_json\n\n\n@dataclass(frozen=True)\nclass Attempt:\n    method: str\n    status: int | None\n    elapsed_ms: float\n    outcome: str\n\n\nclass ClientError(Exception):\n    def __init__(self, category: str, trace: list[Attempt]):\n        super().__init__(category)\n        self.category = category\n        self.trace = tuple(trace)\n\n\ndef elapsed_ms(start: float) -> float:\n    return round((perf_counter() - start) * 1000, 3)\n\n\ndef request_json(client: httpx.Client, method: str, path: str, *,\n                 params: dict | None = None, body: dict | None = None,\n                 max_attempts: int = 1) -> tuple[object, tuple[Attempt, ...]]:\n    if method not in (\"GET\", \"POST\") or not path.startswith(\"/\") or path.startswith(\"//\"):\n        raise ClientError(\"invalid_request\", [])\n    if type(max_attempts) is not int or max_attempts not in (1, 2) or (method == \"POST\" and max_attempts != 1):\n        raise ClientError(\"invalid_retry_policy\", [])\n    trace: list[Attempt] = []\n    for number in range(1, max_attempts + 1):\n        start = perf_counter()\n        try:\n            response = client.request(method, path, params=params, json=body,\n                                      headers={\"Accept\": \"application/json\"}, follow_redirects=False)\n        except httpx.TimeoutException:\n            trace.append(Attempt(method, None, elapsed_ms(start), \"timeout\"))\n            if method == \"GET\" and number < max_attempts:\n                continue\n            raise ClientError(\"timeout\", trace) from None\n        except httpx.RequestError:\n            trace.append(Attempt(method, None, elapsed_ms(start), \"transport_error\"))\n            raise ClientError(\"transport_error\", trace) from None\n",
      "highlight": [
        [
          46,
          48
        ]
      ],
      "goal": "Handle other transport failures separately",
      "mentor": [
        "Not every transport failure is a timeout or retryable response. Record a separate connection or request error and stop, without reporting an HTTP status that never arrived."
      ],
      "check": "Why not give a connection error status 500?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:26"
    },
    {
      "id": 27,
      "title": "Retry only selected transient responses",
      "phase": "Request and error handling",
      "path": "src/http_json_client/client.py",
      "snapshot": "from dataclasses import dataclass\nfrom time import perf_counter\n\nimport httpx\nfrom source_catalog.catalog import parse_catalog\nfrom source_catalog.records import SourceRecord, to_json\n\n\n@dataclass(frozen=True)\nclass Attempt:\n    method: str\n    status: int | None\n    elapsed_ms: float\n    outcome: str\n\n\nclass ClientError(Exception):\n    def __init__(self, category: str, trace: list[Attempt]):\n        super().__init__(category)\n        self.category = category\n        self.trace = tuple(trace)\n\n\ndef elapsed_ms(start: float) -> float:\n    return round((perf_counter() - start) * 1000, 3)\n\n\ndef request_json(client: httpx.Client, method: str, path: str, *,\n                 params: dict | None = None, body: dict | None = None,\n                 max_attempts: int = 1) -> tuple[object, tuple[Attempt, ...]]:\n    if method not in (\"GET\", \"POST\") or not path.startswith(\"/\") or path.startswith(\"//\"):\n        raise ClientError(\"invalid_request\", [])\n    if type(max_attempts) is not int or max_attempts not in (1, 2) or (method == \"POST\" and max_attempts != 1):\n        raise ClientError(\"invalid_retry_policy\", [])\n    trace: list[Attempt] = []\n    for number in range(1, max_attempts + 1):\n        start = perf_counter()\n        try:\n            response = client.request(method, path, params=params, json=body,\n                                      headers={\"Accept\": \"application/json\"}, follow_redirects=False)\n        except httpx.TimeoutException:\n            trace.append(Attempt(method, None, elapsed_ms(start), \"timeout\"))\n            if method == \"GET\" and number < max_attempts:\n                continue\n            raise ClientError(\"timeout\", trace) from None\n        except httpx.RequestError:\n            trace.append(Attempt(method, None, elapsed_ms(start), \"transport_error\"))\n            raise ClientError(\"transport_error\", trace) from None\n        duration = elapsed_ms(start)\n        status = response.status_code\n        if status in (429, 503):\n            trace.append(Attempt(method, status, duration, \"transient_http\"))\n            if method == \"GET\" and number < max_attempts:\n                continue\n            raise ClientError(\"transient_http\", trace)\n",
      "highlight": [
        [
          49,
          55
        ]
      ],
      "goal": "Retry only selected transient responses",
      "mentor": [
        "When a response arrives, read its actual status. Treat fixture rate limiting and service unavailability as eligible for one more GET attempt, but never for POST."
      ],
      "check": "Which HTTP statuses are retryable in this lesson?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:27"
    },
    {
      "id": 28,
      "title": "Reject other non-success statuses",
      "phase": "Request and error handling",
      "path": "src/http_json_client/client.py",
      "snapshot": "from dataclasses import dataclass\nfrom time import perf_counter\n\nimport httpx\nfrom source_catalog.catalog import parse_catalog\nfrom source_catalog.records import SourceRecord, to_json\n\n\n@dataclass(frozen=True)\nclass Attempt:\n    method: str\n    status: int | None\n    elapsed_ms: float\n    outcome: str\n\n\nclass ClientError(Exception):\n    def __init__(self, category: str, trace: list[Attempt]):\n        super().__init__(category)\n        self.category = category\n        self.trace = tuple(trace)\n\n\ndef elapsed_ms(start: float) -> float:\n    return round((perf_counter() - start) * 1000, 3)\n\n\ndef request_json(client: httpx.Client, method: str, path: str, *,\n                 params: dict | None = None, body: dict | None = None,\n                 max_attempts: int = 1) -> tuple[object, tuple[Attempt, ...]]:\n    if method not in (\"GET\", \"POST\") or not path.startswith(\"/\") or path.startswith(\"//\"):\n        raise ClientError(\"invalid_request\", [])\n    if type(max_attempts) is not int or max_attempts not in (1, 2) or (method == \"POST\" and max_attempts != 1):\n        raise ClientError(\"invalid_retry_policy\", [])\n    trace: list[Attempt] = []\n    for number in range(1, max_attempts + 1):\n        start = perf_counter()\n        try:\n            response = client.request(method, path, params=params, json=body,\n                                      headers={\"Accept\": \"application/json\"}, follow_redirects=False)\n        except httpx.TimeoutException:\n            trace.append(Attempt(method, None, elapsed_ms(start), \"timeout\"))\n            if method == \"GET\" and number < max_attempts:\n                continue\n            raise ClientError(\"timeout\", trace) from None\n        except httpx.RequestError:\n            trace.append(Attempt(method, None, elapsed_ms(start), \"transport_error\"))\n            raise ClientError(\"transport_error\", trace) from None\n        duration = elapsed_ms(start)\n        status = response.status_code\n        if status in (429, 503):\n            trace.append(Attempt(method, status, duration, \"transient_http\"))\n            if method == \"GET\" and number < max_attempts:\n                continue\n            raise ClientError(\"transient_http\", trace)\n        if not 200 <= status < 300:\n            category = \"client_http\" if 400 <= status < 500 else \"unexpected_http\"\n            trace.append(Attempt(method, status, duration, category))\n            raise ClientError(category, trace)\n",
      "highlight": [
        [
          56,
          59
        ]
      ],
      "goal": "Reject other non-success statuses",
      "mentor": [
        "A response that is neither transient nor successful must not become application data. Classify ordinary client errors separately and stop for unexpected statuses including redirects."
      ],
      "check": "What does HTTP 404 indicate?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:28"
    },
    {
      "id": 29,
      "title": "Verify the response content type",
      "phase": "Request and error handling",
      "path": "src/http_json_client/client.py",
      "snapshot": "from dataclasses import dataclass\nfrom time import perf_counter\n\nimport httpx\nfrom source_catalog.catalog import parse_catalog\nfrom source_catalog.records import SourceRecord, to_json\n\n\n@dataclass(frozen=True)\nclass Attempt:\n    method: str\n    status: int | None\n    elapsed_ms: float\n    outcome: str\n\n\nclass ClientError(Exception):\n    def __init__(self, category: str, trace: list[Attempt]):\n        super().__init__(category)\n        self.category = category\n        self.trace = tuple(trace)\n\n\ndef elapsed_ms(start: float) -> float:\n    return round((perf_counter() - start) * 1000, 3)\n\n\ndef request_json(client: httpx.Client, method: str, path: str, *,\n                 params: dict | None = None, body: dict | None = None,\n                 max_attempts: int = 1) -> tuple[object, tuple[Attempt, ...]]:\n    if method not in (\"GET\", \"POST\") or not path.startswith(\"/\") or path.startswith(\"//\"):\n        raise ClientError(\"invalid_request\", [])\n    if type(max_attempts) is not int or max_attempts not in (1, 2) or (method == \"POST\" and max_attempts != 1):\n        raise ClientError(\"invalid_retry_policy\", [])\n    trace: list[Attempt] = []\n    for number in range(1, max_attempts + 1):\n        start = perf_counter()\n        try:\n            response = client.request(method, path, params=params, json=body,\n                                      headers={\"Accept\": \"application/json\"}, follow_redirects=False)\n        except httpx.TimeoutException:\n            trace.append(Attempt(method, None, elapsed_ms(start), \"timeout\"))\n            if method == \"GET\" and number < max_attempts:\n                continue\n            raise ClientError(\"timeout\", trace) from None\n        except httpx.RequestError:\n            trace.append(Attempt(method, None, elapsed_ms(start), \"transport_error\"))\n            raise ClientError(\"transport_error\", trace) from None\n        duration = elapsed_ms(start)\n        status = response.status_code\n        if status in (429, 503):\n            trace.append(Attempt(method, status, duration, \"transient_http\"))\n            if method == \"GET\" and number < max_attempts:\n                continue\n            raise ClientError(\"transient_http\", trace)\n        if not 200 <= status < 300:\n            category = \"client_http\" if 400 <= status < 500 else \"unexpected_http\"\n            trace.append(Attempt(method, status, duration, category))\n            raise ClientError(category, trace)\n        if response.headers.get(\"content-type\", \"\").split(\";\")[0].strip().lower() != \"application/json\":\n            trace.append(Attempt(method, status, duration, \"invalid_content_type\"))\n            raise ClientError(\"invalid_content_type\", trace)\n",
      "highlight": [
        [
          60,
          62
        ]
      ],
      "goal": "Verify the response content type",
      "mentor": [
        "Even a successful HTTP status does not guarantee JSON. Inspect the response Content-Type, ignoring parameters like charset, and reject other media types before decoding content."
      ],
      "check": "Why check Content-Type?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:29"
    },
    {
      "id": 30,
      "title": "Decode JSON and finish the trace",
      "phase": "Request and error handling",
      "path": "src/http_json_client/client.py",
      "snapshot": "from dataclasses import dataclass\nfrom time import perf_counter\n\nimport httpx\nfrom source_catalog.catalog import parse_catalog\nfrom source_catalog.records import SourceRecord, to_json\n\n\n@dataclass(frozen=True)\nclass Attempt:\n    method: str\n    status: int | None\n    elapsed_ms: float\n    outcome: str\n\n\nclass ClientError(Exception):\n    def __init__(self, category: str, trace: list[Attempt]):\n        super().__init__(category)\n        self.category = category\n        self.trace = tuple(trace)\n\n\ndef elapsed_ms(start: float) -> float:\n    return round((perf_counter() - start) * 1000, 3)\n\n\ndef request_json(client: httpx.Client, method: str, path: str, *,\n                 params: dict | None = None, body: dict | None = None,\n                 max_attempts: int = 1) -> tuple[object, tuple[Attempt, ...]]:\n    if method not in (\"GET\", \"POST\") or not path.startswith(\"/\") or path.startswith(\"//\"):\n        raise ClientError(\"invalid_request\", [])\n    if type(max_attempts) is not int or max_attempts not in (1, 2) or (method == \"POST\" and max_attempts != 1):\n        raise ClientError(\"invalid_retry_policy\", [])\n    trace: list[Attempt] = []\n    for number in range(1, max_attempts + 1):\n        start = perf_counter()\n        try:\n            response = client.request(method, path, params=params, json=body,\n                                      headers={\"Accept\": \"application/json\"}, follow_redirects=False)\n        except httpx.TimeoutException:\n            trace.append(Attempt(method, None, elapsed_ms(start), \"timeout\"))\n            if method == \"GET\" and number < max_attempts:\n                continue\n            raise ClientError(\"timeout\", trace) from None\n        except httpx.RequestError:\n            trace.append(Attempt(method, None, elapsed_ms(start), \"transport_error\"))\n            raise ClientError(\"transport_error\", trace) from None\n        duration = elapsed_ms(start)\n        status = response.status_code\n        if status in (429, 503):\n            trace.append(Attempt(method, status, duration, \"transient_http\"))\n            if method == \"GET\" and number < max_attempts:\n                continue\n            raise ClientError(\"transient_http\", trace)\n        if not 200 <= status < 300:\n            category = \"client_http\" if 400 <= status < 500 else \"unexpected_http\"\n            trace.append(Attempt(method, status, duration, category))\n            raise ClientError(category, trace)\n        if response.headers.get(\"content-type\", \"\").split(\";\")[0].strip().lower() != \"application/json\":\n            trace.append(Attempt(method, status, duration, \"invalid_content_type\"))\n            raise ClientError(\"invalid_content_type\", trace)\n        try:\n            raw = response.json()\n        except ValueError:\n            trace.append(Attempt(method, status, duration, \"malformed_json\"))\n            raise ClientError(\"malformed_json\", trace) from None\n        trace.append(Attempt(method, status, duration, \"success\"))\n        return raw, tuple(trace)\n    raise AssertionError(\"Unreachable retry loop.\")\n",
      "highlight": [
        [
          63,
          70
        ]
      ],
      "goal": "Decode JSON and finish the trace",
      "mentor": [
        "The media type is now acceptable. Attempt JSON decoding, classify malformed syntax without returning partial data, then record transport success and return the raw decoded object."
      ],
      "check": "Does status 200 prove the response JSON is valid?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:30"
    },
    {
      "id": 31,
      "title": "Validate decoded typed records",
      "phase": "Request and error handling",
      "path": "src/http_json_client/client.py",
      "snapshot": "from dataclasses import dataclass\nfrom time import perf_counter\n\nimport httpx\nfrom source_catalog.catalog import parse_catalog\nfrom source_catalog.records import SourceRecord, to_json\n\n\n@dataclass(frozen=True)\nclass Attempt:\n    method: str\n    status: int | None\n    elapsed_ms: float\n    outcome: str\n\n\nclass ClientError(Exception):\n    def __init__(self, category: str, trace: list[Attempt]):\n        super().__init__(category)\n        self.category = category\n        self.trace = tuple(trace)\n\n\ndef elapsed_ms(start: float) -> float:\n    return round((perf_counter() - start) * 1000, 3)\n\n\ndef request_json(client: httpx.Client, method: str, path: str, *,\n                 params: dict | None = None, body: dict | None = None,\n                 max_attempts: int = 1) -> tuple[object, tuple[Attempt, ...]]:\n    if method not in (\"GET\", \"POST\") or not path.startswith(\"/\") or path.startswith(\"//\"):\n        raise ClientError(\"invalid_request\", [])\n    if type(max_attempts) is not int or max_attempts not in (1, 2) or (method == \"POST\" and max_attempts != 1):\n        raise ClientError(\"invalid_retry_policy\", [])\n    trace: list[Attempt] = []\n    for number in range(1, max_attempts + 1):\n        start = perf_counter()\n        try:\n            response = client.request(method, path, params=params, json=body,\n                                      headers={\"Accept\": \"application/json\"}, follow_redirects=False)\n        except httpx.TimeoutException:\n            trace.append(Attempt(method, None, elapsed_ms(start), \"timeout\"))\n            if method == \"GET\" and number < max_attempts:\n                continue\n            raise ClientError(\"timeout\", trace) from None\n        except httpx.RequestError:\n            trace.append(Attempt(method, None, elapsed_ms(start), \"transport_error\"))\n            raise ClientError(\"transport_error\", trace) from None\n        duration = elapsed_ms(start)\n        status = response.status_code\n        if status in (429, 503):\n            trace.append(Attempt(method, status, duration, \"transient_http\"))\n            if method == \"GET\" and number < max_attempts:\n                continue\n            raise ClientError(\"transient_http\", trace)\n        if not 200 <= status < 300:\n            category = \"client_http\" if 400 <= status < 500 else \"unexpected_http\"\n            trace.append(Attempt(method, status, duration, category))\n            raise ClientError(category, trace)\n        if response.headers.get(\"content-type\", \"\").split(\";\")[0].strip().lower() != \"application/json\":\n            trace.append(Attempt(method, status, duration, \"invalid_content_type\"))\n            raise ClientError(\"invalid_content_type\", trace)\n        try:\n            raw = response.json()\n        except ValueError:\n            trace.append(Attempt(method, status, duration, \"malformed_json\"))\n            raise ClientError(\"malformed_json\", trace) from None\n        trace.append(Attempt(method, status, duration, \"success\"))\n        return raw, tuple(trace)\n    raise AssertionError(\"Unreachable retry loop.\")\n\n\ndef parse_items(raw: object, trace: tuple[Attempt, ...]) -> list[SourceRecord]:\n    try:\n        return parse_catalog(raw)\n    except ValueError:\n        raise ClientError(\"invalid_records\", list(trace)) from None\n",
      "highlight": [
        [
          73,
          77
        ]
      ],
      "goal": "Validate decoded typed records",
      "mentor": [
        "JSON decoding proves only syntax. Reuse the prior catalog validator to validate the actual record structure and keep the HTTP trace if data violates the contract."
      ],
      "check": "Why validate records after decoding JSON?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:31"
    },
    {
      "id": 32,
      "title": "Implement the safe GET items interface",
      "phase": "Request and error handling",
      "path": "src/http_json_client/client.py",
      "snapshot": "from dataclasses import dataclass\nfrom time import perf_counter\n\nimport httpx\nfrom source_catalog.catalog import parse_catalog\nfrom source_catalog.records import SourceRecord, to_json\n\n\n@dataclass(frozen=True)\nclass Attempt:\n    method: str\n    status: int | None\n    elapsed_ms: float\n    outcome: str\n\n\nclass ClientError(Exception):\n    def __init__(self, category: str, trace: list[Attempt]):\n        super().__init__(category)\n        self.category = category\n        self.trace = tuple(trace)\n\n\ndef elapsed_ms(start: float) -> float:\n    return round((perf_counter() - start) * 1000, 3)\n\n\ndef request_json(client: httpx.Client, method: str, path: str, *,\n                 params: dict | None = None, body: dict | None = None,\n                 max_attempts: int = 1) -> tuple[object, tuple[Attempt, ...]]:\n    if method not in (\"GET\", \"POST\") or not path.startswith(\"/\") or path.startswith(\"//\"):\n        raise ClientError(\"invalid_request\", [])\n    if type(max_attempts) is not int or max_attempts not in (1, 2) or (method == \"POST\" and max_attempts != 1):\n        raise ClientError(\"invalid_retry_policy\", [])\n    trace: list[Attempt] = []\n    for number in range(1, max_attempts + 1):\n        start = perf_counter()\n        try:\n            response = client.request(method, path, params=params, json=body,\n                                      headers={\"Accept\": \"application/json\"}, follow_redirects=False)\n        except httpx.TimeoutException:\n            trace.append(Attempt(method, None, elapsed_ms(start), \"timeout\"))\n            if method == \"GET\" and number < max_attempts:\n                continue\n            raise ClientError(\"timeout\", trace) from None\n        except httpx.RequestError:\n            trace.append(Attempt(method, None, elapsed_ms(start), \"transport_error\"))\n            raise ClientError(\"transport_error\", trace) from None\n        duration = elapsed_ms(start)\n        status = response.status_code\n        if status in (429, 503):\n            trace.append(Attempt(method, status, duration, \"transient_http\"))\n            if method == \"GET\" and number < max_attempts:\n                continue\n            raise ClientError(\"transient_http\", trace)\n        if not 200 <= status < 300:\n            category = \"client_http\" if 400 <= status < 500 else \"unexpected_http\"\n            trace.append(Attempt(method, status, duration, category))\n            raise ClientError(category, trace)\n        if response.headers.get(\"content-type\", \"\").split(\";\")[0].strip().lower() != \"application/json\":\n            trace.append(Attempt(method, status, duration, \"invalid_content_type\"))\n            raise ClientError(\"invalid_content_type\", trace)\n        try:\n            raw = response.json()\n        except ValueError:\n            trace.append(Attempt(method, status, duration, \"malformed_json\"))\n            raise ClientError(\"malformed_json\", trace) from None\n        trace.append(Attempt(method, status, duration, \"success\"))\n        return raw, tuple(trace)\n    raise AssertionError(\"Unreachable retry loop.\")\n\n\ndef parse_items(raw: object, trace: tuple[Attempt, ...]) -> list[SourceRecord]:\n    try:\n        return parse_catalog(raw)\n    except ValueError:\n        raise ClientError(\"invalid_records\", list(trace)) from None\n\n\ndef get_items(client: httpx.Client, query: str, max_attempts: int = 2):\n    if not isinstance(query, str) or not query.strip():\n        raise ClientError(\"invalid_query\", [])\n    raw, trace = request_json(client, \"GET\", \"/items\", params={\"q\": query}, max_attempts=max_attempts)\n    return parse_items(raw, trace), trace\n",
      "highlight": [
        [
          80,
          84
        ]
      ],
      "goal": "Implement the safe GET items interface",
      "mentor": [
        "The reusable request function and typed validation are ready. Expose a read-only items call that validates a search query, encodes it as q and returns records."
      ],
      "check": "How is a GET query value transmitted?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:32"
    },
    {
      "id": 33,
      "title": "Implement the single-attempt POST echo",
      "phase": "Request and error handling",
      "path": "src/http_json_client/client.py",
      "snapshot": "from dataclasses import dataclass\nfrom time import perf_counter\n\nimport httpx\nfrom source_catalog.catalog import parse_catalog\nfrom source_catalog.records import SourceRecord, to_json\n\n\n@dataclass(frozen=True)\nclass Attempt:\n    method: str\n    status: int | None\n    elapsed_ms: float\n    outcome: str\n\n\nclass ClientError(Exception):\n    def __init__(self, category: str, trace: list[Attempt]):\n        super().__init__(category)\n        self.category = category\n        self.trace = tuple(trace)\n\n\ndef elapsed_ms(start: float) -> float:\n    return round((perf_counter() - start) * 1000, 3)\n\n\ndef request_json(client: httpx.Client, method: str, path: str, *,\n                 params: dict | None = None, body: dict | None = None,\n                 max_attempts: int = 1) -> tuple[object, tuple[Attempt, ...]]:\n    if method not in (\"GET\", \"POST\") or not path.startswith(\"/\") or path.startswith(\"//\"):\n        raise ClientError(\"invalid_request\", [])\n    if type(max_attempts) is not int or max_attempts not in (1, 2) or (method == \"POST\" and max_attempts != 1):\n        raise ClientError(\"invalid_retry_policy\", [])\n    trace: list[Attempt] = []\n    for number in range(1, max_attempts + 1):\n        start = perf_counter()\n        try:\n            response = client.request(method, path, params=params, json=body,\n                                      headers={\"Accept\": \"application/json\"}, follow_redirects=False)\n        except httpx.TimeoutException:\n            trace.append(Attempt(method, None, elapsed_ms(start), \"timeout\"))\n            if method == \"GET\" and number < max_attempts:\n                continue\n            raise ClientError(\"timeout\", trace) from None\n        except httpx.RequestError:\n            trace.append(Attempt(method, None, elapsed_ms(start), \"transport_error\"))\n            raise ClientError(\"transport_error\", trace) from None\n        duration = elapsed_ms(start)\n        status = response.status_code\n        if status in (429, 503):\n            trace.append(Attempt(method, status, duration, \"transient_http\"))\n            if method == \"GET\" and number < max_attempts:\n                continue\n            raise ClientError(\"transient_http\", trace)\n        if not 200 <= status < 300:\n            category = \"client_http\" if 400 <= status < 500 else \"unexpected_http\"\n            trace.append(Attempt(method, status, duration, category))\n            raise ClientError(category, trace)\n        if response.headers.get(\"content-type\", \"\").split(\";\")[0].strip().lower() != \"application/json\":\n            trace.append(Attempt(method, status, duration, \"invalid_content_type\"))\n            raise ClientError(\"invalid_content_type\", trace)\n        try:\n            raw = response.json()\n        except ValueError:\n            trace.append(Attempt(method, status, duration, \"malformed_json\"))\n            raise ClientError(\"malformed_json\", trace) from None\n        trace.append(Attempt(method, status, duration, \"success\"))\n        return raw, tuple(trace)\n    raise AssertionError(\"Unreachable retry loop.\")\n\n\ndef parse_items(raw: object, trace: tuple[Attempt, ...]) -> list[SourceRecord]:\n    try:\n        return parse_catalog(raw)\n    except ValueError:\n        raise ClientError(\"invalid_records\", list(trace)) from None\n\n\ndef get_items(client: httpx.Client, query: str, max_attempts: int = 2):\n    if not isinstance(query, str) or not query.strip():\n        raise ClientError(\"invalid_query\", [])\n    raw, trace = request_json(client, \"GET\", \"/items\", params={\"q\": query}, max_attempts=max_attempts)\n    return parse_items(raw, trace), trace\n\n\ndef echo_item(client: httpx.Client, item: SourceRecord):\n    raw, trace = request_json(client, \"POST\", \"/echo\", body=to_json(item))\n    return parse_items([raw], trace)[0], trace\n",
      "highlight": [
        [
          87,
          89
        ]
      ],
      "goal": "Implement the single-attempt POST echo",
      "mentor": [
        "To contrast a read with a write-shaped request, add an echo helper. Serialize a typed record into a JSON body and validate the returned echo instance."
      ],
      "check": "Why distinguish a POST JSON body from query parameters?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:33"
    },
    {
      "id": 34,
      "title": "Create src/http_json_client/fixture.py",
      "phase": "Local fixture routes",
      "path": "src/http_json_client/fixture.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create src/http_json_client/fixture.py",
      "mentor": [
        "The adapter is ready to accept a client. Create a deterministic fixture transport that observes real HTTPX request objects without contacting an external website or provider."
      ],
      "check": "Why create fixture.py before editing?",
      "links": [],
      "command": "touch src/http_json_client/fixture.py",
      "output": "Expected: empty src/http_json_client/fixture.py created.",
      "focus": null,
      "eventId": "file:src/http_json_client/fixture.py"
    },
    {
      "id": 35,
      "title": "Import mock transport and shared record validation",
      "phase": "Local fixture routes",
      "path": "src/http_json_client/fixture.py",
      "snapshot": "import json\n\nimport httpx\nfrom source_catalog.records import parse_record\n",
      "highlight": [
        [
          1,
          4
        ]
      ],
      "goal": "Import mock transport and shared record validation",
      "mentor": [
        "Use HTTPX request and response types in a local transport. Bring in JSON decoding and the previous typed record checker for validating the POST echo payload."
      ],
      "check": "What is a mock transport?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:35"
    },
    {
      "id": 36,
      "title": "Define local records and failure cases",
      "phase": "Local fixture routes",
      "path": "src/http_json_client/fixture.py",
      "snapshot": "import json\n\nimport httpx\nfrom source_catalog.records import parse_record\n\n\nITEMS = [\n    {\"id\": \"E1\", \"title\": \"Retrieval basics\", \"tags\": [\"rag\"], \"url\": None},\n    {\"id\": \"E2\", \"title\": \"Grounded answers\", \"tags\": [\"rag\"], \"url\": None},\n]\nCASES = {\"ok\", \"rate\", \"transient\", \"exhausted\", \"not-found\", \"timeout\",\n         \"malformed\", \"invalid-records\", \"wrong-content\", \"transport\"}\n",
      "highlight": [
        [
          7,
          12
        ]
      ],
      "goal": "Define local records and failure cases",
      "mentor": [
        "A fixture must provide predictable examples. Declare two known records for the rag query and name each success or failure mode the learner can select."
      ],
      "check": "Why make fixture data deterministic?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:36"
    },
    {
      "id": 37,
      "title": "Create a case-scoped transport factory",
      "phase": "Local fixture routes",
      "path": "src/http_json_client/fixture.py",
      "snapshot": "import json\n\nimport httpx\nfrom source_catalog.records import parse_record\n\n\nITEMS = [\n    {\"id\": \"E1\", \"title\": \"Retrieval basics\", \"tags\": [\"rag\"], \"url\": None},\n    {\"id\": \"E2\", \"title\": \"Grounded answers\", \"tags\": [\"rag\"], \"url\": None},\n]\nCASES = {\"ok\", \"rate\", \"transient\", \"exhausted\", \"not-found\", \"timeout\",\n         \"malformed\", \"invalid-records\", \"wrong-content\", \"transport\"}\n\n\ndef make_transport(case: str = \"ok\") -> httpx.MockTransport:\n    if case not in CASES:\n        raise ValueError(\"Unknown fixture case.\")\n    calls = 0\n",
      "highlight": [
        [
          15,
          18
        ]
      ],
      "goal": "Create a case-scoped transport factory",
      "mentor": [
        "Select a known case before constructing a handler. An attempt counter belongs to this transport instance so its scripted first failure cannot affect another independent client."
      ],
      "check": "Why keep the call count inside the factory?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:37"
    },
    {
      "id": 38,
      "title": "Inspect the actual request header",
      "phase": "Local fixture routes",
      "path": "src/http_json_client/fixture.py",
      "snapshot": "import json\n\nimport httpx\nfrom source_catalog.records import parse_record\n\n\nITEMS = [\n    {\"id\": \"E1\", \"title\": \"Retrieval basics\", \"tags\": [\"rag\"], \"url\": None},\n    {\"id\": \"E2\", \"title\": \"Grounded answers\", \"tags\": [\"rag\"], \"url\": None},\n]\nCASES = {\"ok\", \"rate\", \"transient\", \"exhausted\", \"not-found\", \"timeout\",\n         \"malformed\", \"invalid-records\", \"wrong-content\", \"transport\"}\n\n\ndef make_transport(case: str = \"ok\") -> httpx.MockTransport:\n    if case not in CASES:\n        raise ValueError(\"Unknown fixture case.\")\n    calls = 0\n\n    def handle(request: httpx.Request) -> httpx.Response:\n        nonlocal calls\n        calls += 1\n        if request.headers.get(\"accept\") != \"application/json\":\n            return httpx.Response(406, json={\"error\": \"Accept JSON\"})\n",
      "highlight": [
        [
          20,
          24
        ]
      ],
      "goal": "Inspect the actual request header",
      "mentor": [
        "Define the request handler and increment the counter on each invocation. Require the client to ask for JSON before any scripted response is returned to it."
      ],
      "check": "What does the Accept header request?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:38"
    },
    {
      "id": 39,
      "title": "Inject timeout and connection errors",
      "phase": "Local fixture routes",
      "path": "src/http_json_client/fixture.py",
      "snapshot": "import json\n\nimport httpx\nfrom source_catalog.records import parse_record\n\n\nITEMS = [\n    {\"id\": \"E1\", \"title\": \"Retrieval basics\", \"tags\": [\"rag\"], \"url\": None},\n    {\"id\": \"E2\", \"title\": \"Grounded answers\", \"tags\": [\"rag\"], \"url\": None},\n]\nCASES = {\"ok\", \"rate\", \"transient\", \"exhausted\", \"not-found\", \"timeout\",\n         \"malformed\", \"invalid-records\", \"wrong-content\", \"transport\"}\n\n\ndef make_transport(case: str = \"ok\") -> httpx.MockTransport:\n    if case not in CASES:\n        raise ValueError(\"Unknown fixture case.\")\n    calls = 0\n\n    def handle(request: httpx.Request) -> httpx.Response:\n        nonlocal calls\n        calls += 1\n        if request.headers.get(\"accept\") != \"application/json\":\n            return httpx.Response(406, json={\"error\": \"Accept JSON\"})\n        if case == \"timeout\":\n            raise httpx.ReadTimeout(\"Synthetic timeout\", request=request)\n        if case == \"transport\":\n            raise httpx.ConnectError(\"Synthetic connection failure\", request=request)\n",
      "highlight": [
        [
          25,
          28
        ]
      ],
      "goal": "Inject timeout and connection errors",
      "mentor": [
        "Demonstrate failures that do not produce response statuses by raising specific HTTPX exceptions. These are synthetic transport events, while a later loopback test verifies a real timeout."
      ],
      "check": "Why do synthetic timeout events not prove real network timing?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:39"
    },
    {
      "id": 40,
      "title": "Script rate limit unavailable and not-found replies",
      "phase": "Local fixture routes",
      "path": "src/http_json_client/fixture.py",
      "snapshot": "import json\n\nimport httpx\nfrom source_catalog.records import parse_record\n\n\nITEMS = [\n    {\"id\": \"E1\", \"title\": \"Retrieval basics\", \"tags\": [\"rag\"], \"url\": None},\n    {\"id\": \"E2\", \"title\": \"Grounded answers\", \"tags\": [\"rag\"], \"url\": None},\n]\nCASES = {\"ok\", \"rate\", \"transient\", \"exhausted\", \"not-found\", \"timeout\",\n         \"malformed\", \"invalid-records\", \"wrong-content\", \"transport\"}\n\n\ndef make_transport(case: str = \"ok\") -> httpx.MockTransport:\n    if case not in CASES:\n        raise ValueError(\"Unknown fixture case.\")\n    calls = 0\n\n    def handle(request: httpx.Request) -> httpx.Response:\n        nonlocal calls\n        calls += 1\n        if request.headers.get(\"accept\") != \"application/json\":\n            return httpx.Response(406, json={\"error\": \"Accept JSON\"})\n        if case == \"timeout\":\n            raise httpx.ReadTimeout(\"Synthetic timeout\", request=request)\n        if case == \"transport\":\n            raise httpx.ConnectError(\"Synthetic connection failure\", request=request)\n        if case == \"exhausted\" or (case == \"transient\" and calls == 1):\n            return httpx.Response(503, json={\"error\": \"Unavailable\"})\n        if case == \"rate\" and calls == 1:\n            return httpx.Response(429, json={\"error\": \"Rate limited\"})\n        if case == \"not-found\":\n            return httpx.Response(404, json={\"error\": \"Not found\"})\n",
      "highlight": [
        [
          29,
          34
        ]
      ],
      "goal": "Script rate limit unavailable and not-found replies",
      "mentor": [
        "Add realistic status classes to the fixture, including a transient first response, permanently exhausted responses and ordinary not-found. Each response has the HTTPX status and JSON body."
      ],
      "check": "What is HTTP 429?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:40"
    },
    {
      "id": 41,
      "title": "Script malformed and wrong-shaped response data",
      "phase": "Local fixture routes",
      "path": "src/http_json_client/fixture.py",
      "snapshot": "import json\n\nimport httpx\nfrom source_catalog.records import parse_record\n\n\nITEMS = [\n    {\"id\": \"E1\", \"title\": \"Retrieval basics\", \"tags\": [\"rag\"], \"url\": None},\n    {\"id\": \"E2\", \"title\": \"Grounded answers\", \"tags\": [\"rag\"], \"url\": None},\n]\nCASES = {\"ok\", \"rate\", \"transient\", \"exhausted\", \"not-found\", \"timeout\",\n         \"malformed\", \"invalid-records\", \"wrong-content\", \"transport\"}\n\n\ndef make_transport(case: str = \"ok\") -> httpx.MockTransport:\n    if case not in CASES:\n        raise ValueError(\"Unknown fixture case.\")\n    calls = 0\n\n    def handle(request: httpx.Request) -> httpx.Response:\n        nonlocal calls\n        calls += 1\n        if request.headers.get(\"accept\") != \"application/json\":\n            return httpx.Response(406, json={\"error\": \"Accept JSON\"})\n        if case == \"timeout\":\n            raise httpx.ReadTimeout(\"Synthetic timeout\", request=request)\n        if case == \"transport\":\n            raise httpx.ConnectError(\"Synthetic connection failure\", request=request)\n        if case == \"exhausted\" or (case == \"transient\" and calls == 1):\n            return httpx.Response(503, json={\"error\": \"Unavailable\"})\n        if case == \"rate\" and calls == 1:\n            return httpx.Response(429, json={\"error\": \"Rate limited\"})\n        if case == \"not-found\":\n            return httpx.Response(404, json={\"error\": \"Not found\"})\n        if case == \"malformed\":\n            return httpx.Response(200, text=\"{\", headers={\"content-type\": \"application/json\"})\n        if case == \"wrong-content\":\n            return httpx.Response(200, text=\"not JSON\")\n        if case == \"invalid-records\":\n            return httpx.Response(200, json=[{\"id\": \"E1\"}])\n",
      "highlight": [
        [
          35,
          40
        ]
      ],
      "goal": "Script malformed and wrong-shaped response data",
      "mentor": [
        "Status success can still carry incorrect content. Add three fixtures that respectively contain malformed JSON, a wrong media type and valid JSON missing required record fields."
      ],
      "check": "How do malformed and invalid records differ?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:41"
    },
    {
      "id": 42,
      "title": "Dispatch GET or POST routes",
      "phase": "Local fixture routes",
      "path": "src/http_json_client/fixture.py",
      "snapshot": "import json\n\nimport httpx\nfrom source_catalog.records import parse_record\n\n\nITEMS = [\n    {\"id\": \"E1\", \"title\": \"Retrieval basics\", \"tags\": [\"rag\"], \"url\": None},\n    {\"id\": \"E2\", \"title\": \"Grounded answers\", \"tags\": [\"rag\"], \"url\": None},\n]\nCASES = {\"ok\", \"rate\", \"transient\", \"exhausted\", \"not-found\", \"timeout\",\n         \"malformed\", \"invalid-records\", \"wrong-content\", \"transport\"}\n\n\ndef make_transport(case: str = \"ok\") -> httpx.MockTransport:\n    if case not in CASES:\n        raise ValueError(\"Unknown fixture case.\")\n    calls = 0\n\n    def handle(request: httpx.Request) -> httpx.Response:\n        nonlocal calls\n        calls += 1\n        if request.headers.get(\"accept\") != \"application/json\":\n            return httpx.Response(406, json={\"error\": \"Accept JSON\"})\n        if case == \"timeout\":\n            raise httpx.ReadTimeout(\"Synthetic timeout\", request=request)\n        if case == \"transport\":\n            raise httpx.ConnectError(\"Synthetic connection failure\", request=request)\n        if case == \"exhausted\" or (case == \"transient\" and calls == 1):\n            return httpx.Response(503, json={\"error\": \"Unavailable\"})\n        if case == \"rate\" and calls == 1:\n            return httpx.Response(429, json={\"error\": \"Rate limited\"})\n        if case == \"not-found\":\n            return httpx.Response(404, json={\"error\": \"Not found\"})\n        if case == \"malformed\":\n            return httpx.Response(200, text=\"{\", headers={\"content-type\": \"application/json\"})\n        if case == \"wrong-content\":\n            return httpx.Response(200, text=\"not JSON\")\n        if case == \"invalid-records\":\n            return httpx.Response(200, json=[{\"id\": \"E1\"}])\n        if request.method == \"GET\" and request.url.path == \"/items\":\n            return httpx.Response(200, json=ITEMS if request.url.params.get(\"q\") == \"rag\" else [])\n        if request.method == \"POST\" and request.url.path == \"/echo\":\n            if request.headers.get(\"content-type\") != \"application/json\":\n                return httpx.Response(415, json={\"error\": \"Expected JSON\"})\n",
      "highlight": [
        [
          41,
          45
        ]
      ],
      "goal": "Dispatch GET or POST routes",
      "mentor": [
        "After handling failure scenarios, route normal requests by both method and URL path. Inspect the query parameter for GET and require JSON Content-Type for the POST body."
      ],
      "check": "What does Content-Type describe for a POST?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:42"
    },
    {
      "id": 43,
      "title": "Validate echo body and return the transport",
      "phase": "Local fixture routes",
      "path": "src/http_json_client/fixture.py",
      "snapshot": "import json\n\nimport httpx\nfrom source_catalog.records import parse_record\n\n\nITEMS = [\n    {\"id\": \"E1\", \"title\": \"Retrieval basics\", \"tags\": [\"rag\"], \"url\": None},\n    {\"id\": \"E2\", \"title\": \"Grounded answers\", \"tags\": [\"rag\"], \"url\": None},\n]\nCASES = {\"ok\", \"rate\", \"transient\", \"exhausted\", \"not-found\", \"timeout\",\n         \"malformed\", \"invalid-records\", \"wrong-content\", \"transport\"}\n\n\ndef make_transport(case: str = \"ok\") -> httpx.MockTransport:\n    if case not in CASES:\n        raise ValueError(\"Unknown fixture case.\")\n    calls = 0\n\n    def handle(request: httpx.Request) -> httpx.Response:\n        nonlocal calls\n        calls += 1\n        if request.headers.get(\"accept\") != \"application/json\":\n            return httpx.Response(406, json={\"error\": \"Accept JSON\"})\n        if case == \"timeout\":\n            raise httpx.ReadTimeout(\"Synthetic timeout\", request=request)\n        if case == \"transport\":\n            raise httpx.ConnectError(\"Synthetic connection failure\", request=request)\n        if case == \"exhausted\" or (case == \"transient\" and calls == 1):\n            return httpx.Response(503, json={\"error\": \"Unavailable\"})\n        if case == \"rate\" and calls == 1:\n            return httpx.Response(429, json={\"error\": \"Rate limited\"})\n        if case == \"not-found\":\n            return httpx.Response(404, json={\"error\": \"Not found\"})\n        if case == \"malformed\":\n            return httpx.Response(200, text=\"{\", headers={\"content-type\": \"application/json\"})\n        if case == \"wrong-content\":\n            return httpx.Response(200, text=\"not JSON\")\n        if case == \"invalid-records\":\n            return httpx.Response(200, json=[{\"id\": \"E1\"}])\n        if request.method == \"GET\" and request.url.path == \"/items\":\n            return httpx.Response(200, json=ITEMS if request.url.params.get(\"q\") == \"rag\" else [])\n        if request.method == \"POST\" and request.url.path == \"/echo\":\n            if request.headers.get(\"content-type\") != \"application/json\":\n                return httpx.Response(415, json={\"error\": \"Expected JSON\"})\n            try:\n                parse_record(json.loads(request.content))\n            except ValueError:\n                return httpx.Response(400, json={\"error\": \"Invalid record\"})\n            return httpx.Response(201, json=json.loads(request.content))\n        return httpx.Response(405, json={\"error\": \"Unsupported method/path\"})\n\n    return httpx.MockTransport(handle)\n",
      "highlight": [
        [
          46,
          53
        ]
      ],
      "goal": "Validate echo body and return the transport",
      "mentor": [
        "Decode the submitted POST body and validate it with the prior record checker. Return a created-style echo for valid input or a controlled response for invalid routes."
      ],
      "check": "What does HTTP 201 represent in this fixture?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:43"
    },
    {
      "id": 44,
      "title": "Create src/http_json_client/cli.py",
      "phase": "Build the CLI",
      "path": "src/http_json_client/cli.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create src/http_json_client/cli.py",
      "mentor": [
        "The fixture and request helper are implemented. Create a command line interface that lets learners choose behavior, inspect the trace and distinguish data from error reports."
      ],
      "check": "Why create cli.py before editing?",
      "links": [],
      "command": "touch src/http_json_client/cli.py",
      "output": "Expected: empty src/http_json_client/cli.py created.",
      "focus": null,
      "eventId": "file:src/http_json_client/cli.py"
    },
    {
      "id": 45,
      "title": "Import the CLI dependencies",
      "phase": "Build the CLI",
      "path": "src/http_json_client/cli.py",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\n\nimport httpx\nfrom source_catalog.records import parse_record, to_json\n\nfrom .client import ClientError, echo_item, get_items\nfrom .fixture import CASES, ITEMS, make_transport\n",
      "highlight": [
        [
          1,
          10
        ]
      ],
      "goal": "Import the CLI dependencies",
      "mentor": [
        "Bring in argument parsing, JSON printing and conversion of dataclass trace records. Import the prior record serializer plus our HTTP adapter and fixture transport for composition."
      ],
      "check": "What does asdict do?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:45"
    },
    {
      "id": 46,
      "title": "Expose the case query and method controls",
      "phase": "Build the CLI",
      "path": "src/http_json_client/cli.py",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\n\nimport httpx\nfrom source_catalog.records import parse_record, to_json\n\nfrom .client import ClientError, echo_item, get_items\nfrom .fixture import CASES, ITEMS, make_transport\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Exercise a local HTTP transport fixture.\")\n    parser.add_argument(\"--case\", choices=sorted(CASES), default=\"ok\")\n    parser.add_argument(\"--query\", default=\"rag\")\n    parser.add_argument(\"--post\", action=\"store_true\")\n    args = parser.parse_args()\n",
      "highlight": [
        [
          13,
          18
        ]
      ],
      "goal": "Expose the case query and method controls",
      "mentor": [
        "Define the command interface so a learner can select a known fixture, supply a query or switch from GET to POST with an explicit command flag."
      ],
      "check": "What does the --post flag toggle?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:46"
    },
    {
      "id": 47,
      "title": "Configure an isolated HTTPX fixture client",
      "phase": "Build the CLI",
      "path": "src/http_json_client/cli.py",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\n\nimport httpx\nfrom source_catalog.records import parse_record, to_json\n\nfrom .client import ClientError, echo_item, get_items\nfrom .fixture import CASES, ITEMS, make_transport\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Exercise a local HTTP transport fixture.\")\n    parser.add_argument(\"--case\", choices=sorted(CASES), default=\"ok\")\n    parser.add_argument(\"--query\", default=\"rag\")\n    parser.add_argument(\"--post\", action=\"store_true\")\n    args = parser.parse_args()\n    try:\n        with httpx.Client(base_url=\"https://fixture.invalid\", transport=make_transport(args.case),\n                          timeout=0.25, trust_env=False) as client:\n",
      "highlight": [
        [
          19,
          21
        ]
      ],
      "goal": "Configure an isolated HTTPX fixture client",
      "mentor": [
        "Construct the actual HTTPX client with a reserved invalid domain, injected local transport and explicit timeout. Disable environment proxy configuration for predictable isolated fixture execution."
      ],
      "check": "Why use MockTransport with fixture.invalid?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:47"
    },
    {
      "id": 48,
      "title": "Run the chosen GET or POST request",
      "phase": "Build the CLI",
      "path": "src/http_json_client/cli.py",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\n\nimport httpx\nfrom source_catalog.records import parse_record, to_json\n\nfrom .client import ClientError, echo_item, get_items\nfrom .fixture import CASES, ITEMS, make_transport\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Exercise a local HTTP transport fixture.\")\n    parser.add_argument(\"--case\", choices=sorted(CASES), default=\"ok\")\n    parser.add_argument(\"--query\", default=\"rag\")\n    parser.add_argument(\"--post\", action=\"store_true\")\n    args = parser.parse_args()\n    try:\n        with httpx.Client(base_url=\"https://fixture.invalid\", transport=make_transport(args.case),\n                          timeout=0.25, trust_env=False) as client:\n            if args.post:\n                item, trace = echo_item(client, parse_record(ITEMS[0]))\n                data = to_json(item)\n            else:\n                records, trace = get_items(client, args.query)\n                data = [to_json(item) for item in records]\n",
      "highlight": [
        [
          22,
          27
        ]
      ],
      "goal": "Run the chosen GET or POST request",
      "mentor": [
        "The client is configured. Route the learner’s chosen mode through the appropriate public helper, converting validated typed records back into JSON-compatible data for display."
      ],
      "check": "Why serialize validated records before printing?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:48"
    },
    {
      "id": 49,
      "title": "Print classified trace and exit status",
      "phase": "Build the CLI",
      "path": "src/http_json_client/cli.py",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\n\nimport httpx\nfrom source_catalog.records import parse_record, to_json\n\nfrom .client import ClientError, echo_item, get_items\nfrom .fixture import CASES, ITEMS, make_transport\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Exercise a local HTTP transport fixture.\")\n    parser.add_argument(\"--case\", choices=sorted(CASES), default=\"ok\")\n    parser.add_argument(\"--query\", default=\"rag\")\n    parser.add_argument(\"--post\", action=\"store_true\")\n    args = parser.parse_args()\n    try:\n        with httpx.Client(base_url=\"https://fixture.invalid\", transport=make_transport(args.case),\n                          timeout=0.25, trust_env=False) as client:\n            if args.post:\n                item, trace = echo_item(client, parse_record(ITEMS[0]))\n                data = to_json(item)\n            else:\n                records, trace = get_items(client, args.query)\n                data = [to_json(item) for item in records]\n    except ClientError as error:\n        print(json.dumps({\"mode\": \"LOCAL HTTP FIXTURE\", \"error\": error.category,\n                          \"trace\": [asdict(entry) for entry in error.trace]}, indent=2), file=sys.stderr)\n        return 1\n    print(json.dumps({\"mode\": \"LOCAL HTTP FIXTURE\", \"data\": data,\n                      \"trace\": [asdict(entry) for entry in trace]}, indent=2))\n    return 0\n",
      "highlight": [
        [
          28,
          34
        ]
      ],
      "goal": "Print classified trace and exit status",
      "mentor": [
        "Successful requests should provide data and actual measured traces. For failures, write only a sanitized category and trace to standard error and exit with a nonzero status."
      ],
      "check": "Why separate stdout and stderr?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:49"
    },
    {
      "id": 50,
      "title": "Create tests/test_http_client.py",
      "phase": "Test and verify",
      "path": "tests/test_http_client.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create tests/test_http_client.py",
      "mentor": [
        "The CLI now exposes all fixture behaviors. Create the verification module to check real HTTPX messages, retry policy, sanitized failures, typed data and localhost network behavior."
      ],
      "check": "Why create test_http_client.py before editing?",
      "links": [],
      "command": "touch tests/test_http_client.py",
      "output": "Expected: empty tests/test_http_client.py created.",
      "focus": null,
      "eventId": "file:tests/test_http_client.py"
    },
    {
      "id": 51,
      "title": "Import testing and network fixture helpers",
      "phase": "Test and verify",
      "path": "tests/test_http_client.py",
      "snapshot": "import json\nfrom dataclasses import asdict\nfrom http.server import BaseHTTPRequestHandler, ThreadingHTTPServer\nfrom threading import Event, Thread\n\nimport httpx\nimport pytest\nfrom source_catalog.records import parse_record, to_json\n",
      "highlight": [
        [
          1,
          8
        ]
      ],
      "goal": "Import testing and network fixture helpers",
      "mentor": [
        "Start with JSON and the testing framework, plus standard-library server and thread tools for local HTTP checks. Import the prior typed record conversion helpers too."
      ],
      "check": "Why use a loopback server in addition to a mock?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:51"
    },
    {
      "id": 52,
      "title": "Import application helpers and configure fixture clients",
      "phase": "Test and verify",
      "path": "tests/test_http_client.py",
      "snapshot": "import json\nfrom dataclasses import asdict\nfrom http.server import BaseHTTPRequestHandler, ThreadingHTTPServer\nfrom threading import Event, Thread\n\nimport httpx\nimport pytest\nfrom source_catalog.records import parse_record, to_json\n\nfrom http_json_client.client import ClientError, echo_item, get_items, request_json\nfrom http_json_client.fixture import ITEMS, make_transport\n\n\ndef fixture_client(case=\"ok\", **kwargs):\n    return httpx.Client(base_url=\"https://fixture.invalid\", transport=make_transport(case),\n                        timeout=0.25, trust_env=False, **kwargs)\n",
      "highlight": [
        [
          10,
          16
        ]
      ],
      "goal": "Import application helpers and configure fixture clients",
      "mentor": [
        "The testing tools are ready. Import the actual application interfaces and establish a helper for creating isolated HTTPX clients with predictable default settings and selected fixtures."
      ],
      "check": "Why create a testing client helper?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:52"
    },
    {
      "id": 53,
      "title": "Verify successful GET records and trace",
      "phase": "Test and verify",
      "path": "tests/test_http_client.py",
      "snapshot": "import json\nfrom dataclasses import asdict\nfrom http.server import BaseHTTPRequestHandler, ThreadingHTTPServer\nfrom threading import Event, Thread\n\nimport httpx\nimport pytest\nfrom source_catalog.records import parse_record, to_json\n\nfrom http_json_client.client import ClientError, echo_item, get_items, request_json\nfrom http_json_client.fixture import ITEMS, make_transport\n\n\ndef fixture_client(case=\"ok\", **kwargs):\n    return httpx.Client(base_url=\"https://fixture.invalid\", transport=make_transport(case),\n                        timeout=0.25, trust_env=False, **kwargs)\n\n\ndef test_get_records():\n    with fixture_client() as client:\n        records, trace = get_items(client, \"rag\")\n    assert [to_json(item) for item in records] == ITEMS\n    assert trace[0].method == \"GET\" and trace[0].status == 200\n    assert trace[0].elapsed_ms >= 0\n",
      "highlight": [
        [
          19,
          24
        ]
      ],
      "goal": "Verify successful GET records and trace",
      "mentor": [
        "Start with the documented rag query and assert the actual typed records serialize to the expected fixture values. Inspect the HTTP method, status and measured elapsed duration."
      ],
      "check": "Why assert elapsed time is nonnegative rather than exact?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:53"
    },
    {
      "id": 54,
      "title": "Inspect the method query header and empty body",
      "phase": "Test and verify",
      "path": "tests/test_http_client.py",
      "snapshot": "import json\nfrom dataclasses import asdict\nfrom http.server import BaseHTTPRequestHandler, ThreadingHTTPServer\nfrom threading import Event, Thread\n\nimport httpx\nimport pytest\nfrom source_catalog.records import parse_record, to_json\n\nfrom http_json_client.client import ClientError, echo_item, get_items, request_json\nfrom http_json_client.fixture import ITEMS, make_transport\n\n\ndef fixture_client(case=\"ok\", **kwargs):\n    return httpx.Client(base_url=\"https://fixture.invalid\", transport=make_transport(case),\n                        timeout=0.25, trust_env=False, **kwargs)\n\n\ndef test_get_records():\n    with fixture_client() as client:\n        records, trace = get_items(client, \"rag\")\n    assert [to_json(item) for item in records] == ITEMS\n    assert trace[0].method == \"GET\" and trace[0].status == 200\n    assert trace[0].elapsed_ms >= 0\n\n\ndef test_method_query_and_header():\n    def handle(request):\n        assert request.method == \"GET\"\n        assert request.url.path == \"/items\"\n        assert request.url.params[\"q\"] == \"rag & tools\"\n        assert request.headers[\"accept\"] == \"application/json\"\n        assert request.content == b\"\"\n        return httpx.Response(200, json=[])\n",
      "highlight": [
        [
          27,
          34
        ]
      ],
      "goal": "Inspect the method query header and empty body",
      "mentor": [
        "Next intercept the constructed HTTPX request. Verify the method and path, encoded query round trip, JSON Accept header and the absence of a body for GET."
      ],
      "check": "Why use a query containing an ampersand and spaces?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:54"
    },
    {
      "id": 55,
      "title": "Exercise query encoding through the real client",
      "phase": "Test and verify",
      "path": "tests/test_http_client.py",
      "snapshot": "import json\nfrom dataclasses import asdict\nfrom http.server import BaseHTTPRequestHandler, ThreadingHTTPServer\nfrom threading import Event, Thread\n\nimport httpx\nimport pytest\nfrom source_catalog.records import parse_record, to_json\n\nfrom http_json_client.client import ClientError, echo_item, get_items, request_json\nfrom http_json_client.fixture import ITEMS, make_transport\n\n\ndef fixture_client(case=\"ok\", **kwargs):\n    return httpx.Client(base_url=\"https://fixture.invalid\", transport=make_transport(case),\n                        timeout=0.25, trust_env=False, **kwargs)\n\n\ndef test_get_records():\n    with fixture_client() as client:\n        records, trace = get_items(client, \"rag\")\n    assert [to_json(item) for item in records] == ITEMS\n    assert trace[0].method == \"GET\" and trace[0].status == 200\n    assert trace[0].elapsed_ms >= 0\n\n\ndef test_method_query_and_header():\n    def handle(request):\n        assert request.method == \"GET\"\n        assert request.url.path == \"/items\"\n        assert request.url.params[\"q\"] == \"rag & tools\"\n        assert request.headers[\"accept\"] == \"application/json\"\n        assert request.content == b\"\"\n        return httpx.Response(200, json=[])\n    with httpx.Client(base_url=\"https://fixture.invalid\", transport=httpx.MockTransport(handle)) as client:\n        assert get_items(client, \"rag & tools\")[0] == []\n",
      "highlight": [
        [
          35,
          36
        ]
      ],
      "goal": "Exercise query encoding through the real client",
      "mentor": [
        "The handler now asserts the request fields. Construct an HTTPX client that uses it and invoke the production helper to verify the complete request and decoded result."
      ],
      "check": "What does this test prove beyond a dictionary construction?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:55"
    },
    {
      "id": 56,
      "title": "Verify POST request and response contract",
      "phase": "Test and verify",
      "path": "tests/test_http_client.py",
      "snapshot": "import json\nfrom dataclasses import asdict\nfrom http.server import BaseHTTPRequestHandler, ThreadingHTTPServer\nfrom threading import Event, Thread\n\nimport httpx\nimport pytest\nfrom source_catalog.records import parse_record, to_json\n\nfrom http_json_client.client import ClientError, echo_item, get_items, request_json\nfrom http_json_client.fixture import ITEMS, make_transport\n\n\ndef fixture_client(case=\"ok\", **kwargs):\n    return httpx.Client(base_url=\"https://fixture.invalid\", transport=make_transport(case),\n                        timeout=0.25, trust_env=False, **kwargs)\n\n\ndef test_get_records():\n    with fixture_client() as client:\n        records, trace = get_items(client, \"rag\")\n    assert [to_json(item) for item in records] == ITEMS\n    assert trace[0].method == \"GET\" and trace[0].status == 200\n    assert trace[0].elapsed_ms >= 0\n\n\ndef test_method_query_and_header():\n    def handle(request):\n        assert request.method == \"GET\"\n        assert request.url.path == \"/items\"\n        assert request.url.params[\"q\"] == \"rag & tools\"\n        assert request.headers[\"accept\"] == \"application/json\"\n        assert request.content == b\"\"\n        return httpx.Response(200, json=[])\n    with httpx.Client(base_url=\"https://fixture.invalid\", transport=httpx.MockTransport(handle)) as client:\n        assert get_items(client, \"rag & tools\")[0] == []\n\n\ndef test_post_body_and_status():\n    def handle(request):\n        assert request.method == \"POST\" and request.url.path == \"/echo\"\n        assert request.headers[\"content-type\"] == \"application/json\"\n        assert json.loads(request.content) == ITEMS[0]\n        return httpx.Response(201, json=ITEMS[0])\n    with httpx.Client(base_url=\"https://fixture.invalid\", transport=httpx.MockTransport(handle)) as client:\n        item, trace = echo_item(client, parse_record(ITEMS[0]))\n",
      "highlight": [
        [
          39,
          46
        ]
      ],
      "goal": "Verify POST request and response contract",
      "mentor": [
        "Now assert the write-shaped echo contract: POST method and path, application/json Content-Type and the serialized record body. Check that the adapter returns a typed echo and 201."
      ],
      "check": "Which response code does the echo fixture use?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:56"
    },
    {
      "id": 57,
      "title": "Confirm typed POST result",
      "phase": "Test and verify",
      "path": "tests/test_http_client.py",
      "snapshot": "import json\nfrom dataclasses import asdict\nfrom http.server import BaseHTTPRequestHandler, ThreadingHTTPServer\nfrom threading import Event, Thread\n\nimport httpx\nimport pytest\nfrom source_catalog.records import parse_record, to_json\n\nfrom http_json_client.client import ClientError, echo_item, get_items, request_json\nfrom http_json_client.fixture import ITEMS, make_transport\n\n\ndef fixture_client(case=\"ok\", **kwargs):\n    return httpx.Client(base_url=\"https://fixture.invalid\", transport=make_transport(case),\n                        timeout=0.25, trust_env=False, **kwargs)\n\n\ndef test_get_records():\n    with fixture_client() as client:\n        records, trace = get_items(client, \"rag\")\n    assert [to_json(item) for item in records] == ITEMS\n    assert trace[0].method == \"GET\" and trace[0].status == 200\n    assert trace[0].elapsed_ms >= 0\n\n\ndef test_method_query_and_header():\n    def handle(request):\n        assert request.method == \"GET\"\n        assert request.url.path == \"/items\"\n        assert request.url.params[\"q\"] == \"rag & tools\"\n        assert request.headers[\"accept\"] == \"application/json\"\n        assert request.content == b\"\"\n        return httpx.Response(200, json=[])\n    with httpx.Client(base_url=\"https://fixture.invalid\", transport=httpx.MockTransport(handle)) as client:\n        assert get_items(client, \"rag & tools\")[0] == []\n\n\ndef test_post_body_and_status():\n    def handle(request):\n        assert request.method == \"POST\" and request.url.path == \"/echo\"\n        assert request.headers[\"content-type\"] == \"application/json\"\n        assert json.loads(request.content) == ITEMS[0]\n        return httpx.Response(201, json=ITEMS[0])\n    with httpx.Client(base_url=\"https://fixture.invalid\", transport=httpx.MockTransport(handle)) as client:\n        item, trace = echo_item(client, parse_record(ITEMS[0]))\n    assert to_json(item) == ITEMS[0] and trace[0].status == 201\n",
      "highlight": [
        [
          47,
          47
        ]
      ],
      "goal": "Confirm typed POST result",
      "mentor": [
        "The custom handler has verified the outgoing method, route, header and body. Assert the returned object serializes back to the original record and retains the 201 status."
      ],
      "check": "Why compare the returned typed record with the sent item?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:57"
    },
    {
      "id": 58,
      "title": "Verify safe retries for 429 and 503",
      "phase": "Test and verify",
      "path": "tests/test_http_client.py",
      "snapshot": "import json\nfrom dataclasses import asdict\nfrom http.server import BaseHTTPRequestHandler, ThreadingHTTPServer\nfrom threading import Event, Thread\n\nimport httpx\nimport pytest\nfrom source_catalog.records import parse_record, to_json\n\nfrom http_json_client.client import ClientError, echo_item, get_items, request_json\nfrom http_json_client.fixture import ITEMS, make_transport\n\n\ndef fixture_client(case=\"ok\", **kwargs):\n    return httpx.Client(base_url=\"https://fixture.invalid\", transport=make_transport(case),\n                        timeout=0.25, trust_env=False, **kwargs)\n\n\ndef test_get_records():\n    with fixture_client() as client:\n        records, trace = get_items(client, \"rag\")\n    assert [to_json(item) for item in records] == ITEMS\n    assert trace[0].method == \"GET\" and trace[0].status == 200\n    assert trace[0].elapsed_ms >= 0\n\n\ndef test_method_query_and_header():\n    def handle(request):\n        assert request.method == \"GET\"\n        assert request.url.path == \"/items\"\n        assert request.url.params[\"q\"] == \"rag & tools\"\n        assert request.headers[\"accept\"] == \"application/json\"\n        assert request.content == b\"\"\n        return httpx.Response(200, json=[])\n    with httpx.Client(base_url=\"https://fixture.invalid\", transport=httpx.MockTransport(handle)) as client:\n        assert get_items(client, \"rag & tools\")[0] == []\n\n\ndef test_post_body_and_status():\n    def handle(request):\n        assert request.method == \"POST\" and request.url.path == \"/echo\"\n        assert request.headers[\"content-type\"] == \"application/json\"\n        assert json.loads(request.content) == ITEMS[0]\n        return httpx.Response(201, json=ITEMS[0])\n    with httpx.Client(base_url=\"https://fixture.invalid\", transport=httpx.MockTransport(handle)) as client:\n        item, trace = echo_item(client, parse_record(ITEMS[0]))\n    assert to_json(item) == ITEMS[0] and trace[0].status == 201\n\n\n@pytest.mark.parametrize(\"case,status\", [(\"rate\", 429), (\"transient\", 503)])\ndef test_safe_read_retry(case, status):\n    with fixture_client(case) as client:\n        records, trace = get_items(client, \"rag\")\n    assert len(records) == 2 and [entry.status for entry in trace] == [status, 200]\n",
      "highlight": [
        [
          50,
          54
        ]
      ],
      "goal": "Verify safe retries for 429 and 503",
      "mentor": [
        "With both successful methods tested, parameterize the transient failures. Ensure the production GET helper returns data after one retry and records both actual HTTP statuses."
      ],
      "check": "What trace should a recovered 503 case contain?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:58"
    },
    {
      "id": 59,
      "title": "Enumerate failure classification cases",
      "phase": "Test and verify",
      "path": "tests/test_http_client.py",
      "snapshot": "import json\nfrom dataclasses import asdict\nfrom http.server import BaseHTTPRequestHandler, ThreadingHTTPServer\nfrom threading import Event, Thread\n\nimport httpx\nimport pytest\nfrom source_catalog.records import parse_record, to_json\n\nfrom http_json_client.client import ClientError, echo_item, get_items, request_json\nfrom http_json_client.fixture import ITEMS, make_transport\n\n\ndef fixture_client(case=\"ok\", **kwargs):\n    return httpx.Client(base_url=\"https://fixture.invalid\", transport=make_transport(case),\n                        timeout=0.25, trust_env=False, **kwargs)\n\n\ndef test_get_records():\n    with fixture_client() as client:\n        records, trace = get_items(client, \"rag\")\n    assert [to_json(item) for item in records] == ITEMS\n    assert trace[0].method == \"GET\" and trace[0].status == 200\n    assert trace[0].elapsed_ms >= 0\n\n\ndef test_method_query_and_header():\n    def handle(request):\n        assert request.method == \"GET\"\n        assert request.url.path == \"/items\"\n        assert request.url.params[\"q\"] == \"rag & tools\"\n        assert request.headers[\"accept\"] == \"application/json\"\n        assert request.content == b\"\"\n        return httpx.Response(200, json=[])\n    with httpx.Client(base_url=\"https://fixture.invalid\", transport=httpx.MockTransport(handle)) as client:\n        assert get_items(client, \"rag & tools\")[0] == []\n\n\ndef test_post_body_and_status():\n    def handle(request):\n        assert request.method == \"POST\" and request.url.path == \"/echo\"\n        assert request.headers[\"content-type\"] == \"application/json\"\n        assert json.loads(request.content) == ITEMS[0]\n        return httpx.Response(201, json=ITEMS[0])\n    with httpx.Client(base_url=\"https://fixture.invalid\", transport=httpx.MockTransport(handle)) as client:\n        item, trace = echo_item(client, parse_record(ITEMS[0]))\n    assert to_json(item) == ITEMS[0] and trace[0].status == 201\n\n\n@pytest.mark.parametrize(\"case,status\", [(\"rate\", 429), (\"transient\", 503)])\ndef test_safe_read_retry(case, status):\n    with fixture_client(case) as client:\n        records, trace = get_items(client, \"rag\")\n    assert len(records) == 2 and [entry.status for entry in trace] == [status, 200]\n\n\n@pytest.mark.parametrize(\"case,category,statuses\", [\n    (\"not-found\", \"client_http\", [404]),\n    (\"exhausted\", \"transient_http\", [503, 503]),\n    (\"timeout\", \"timeout\", [None, None]),\n    (\"transport\", \"transport_error\", [None]),\n    (\"malformed\", \"malformed_json\", [200]),\n    (\"invalid-records\", \"invalid_records\", [200]),\n    (\"wrong-content\", \"invalid_content_type\", [200]),\n",
      "highlight": [
        [
          57,
          64
        ]
      ],
      "goal": "Enumerate failure classification cases",
      "mentor": [
        "Define the negative matrix before the test implementation. Include not-found, exhausted transient failures, timeouts, connection errors and three distinct representations that fail decoding or record validation."
      ],
      "check": "Why include invalid records separately from malformed JSON?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:59"
    },
    {
      "id": 60,
      "title": "Assert failed calls preserve their trace",
      "phase": "Test and verify",
      "path": "tests/test_http_client.py",
      "snapshot": "import json\nfrom dataclasses import asdict\nfrom http.server import BaseHTTPRequestHandler, ThreadingHTTPServer\nfrom threading import Event, Thread\n\nimport httpx\nimport pytest\nfrom source_catalog.records import parse_record, to_json\n\nfrom http_json_client.client import ClientError, echo_item, get_items, request_json\nfrom http_json_client.fixture import ITEMS, make_transport\n\n\ndef fixture_client(case=\"ok\", **kwargs):\n    return httpx.Client(base_url=\"https://fixture.invalid\", transport=make_transport(case),\n                        timeout=0.25, trust_env=False, **kwargs)\n\n\ndef test_get_records():\n    with fixture_client() as client:\n        records, trace = get_items(client, \"rag\")\n    assert [to_json(item) for item in records] == ITEMS\n    assert trace[0].method == \"GET\" and trace[0].status == 200\n    assert trace[0].elapsed_ms >= 0\n\n\ndef test_method_query_and_header():\n    def handle(request):\n        assert request.method == \"GET\"\n        assert request.url.path == \"/items\"\n        assert request.url.params[\"q\"] == \"rag & tools\"\n        assert request.headers[\"accept\"] == \"application/json\"\n        assert request.content == b\"\"\n        return httpx.Response(200, json=[])\n    with httpx.Client(base_url=\"https://fixture.invalid\", transport=httpx.MockTransport(handle)) as client:\n        assert get_items(client, \"rag & tools\")[0] == []\n\n\ndef test_post_body_and_status():\n    def handle(request):\n        assert request.method == \"POST\" and request.url.path == \"/echo\"\n        assert request.headers[\"content-type\"] == \"application/json\"\n        assert json.loads(request.content) == ITEMS[0]\n        return httpx.Response(201, json=ITEMS[0])\n    with httpx.Client(base_url=\"https://fixture.invalid\", transport=httpx.MockTransport(handle)) as client:\n        item, trace = echo_item(client, parse_record(ITEMS[0]))\n    assert to_json(item) == ITEMS[0] and trace[0].status == 201\n\n\n@pytest.mark.parametrize(\"case,status\", [(\"rate\", 429), (\"transient\", 503)])\ndef test_safe_read_retry(case, status):\n    with fixture_client(case) as client:\n        records, trace = get_items(client, \"rag\")\n    assert len(records) == 2 and [entry.status for entry in trace] == [status, 200]\n\n\n@pytest.mark.parametrize(\"case,category,statuses\", [\n    (\"not-found\", \"client_http\", [404]),\n    (\"exhausted\", \"transient_http\", [503, 503]),\n    (\"timeout\", \"timeout\", [None, None]),\n    (\"transport\", \"transport_error\", [None]),\n    (\"malformed\", \"malformed_json\", [200]),\n    (\"invalid-records\", \"invalid_records\", [200]),\n    (\"wrong-content\", \"invalid_content_type\", [200]),\n])\ndef test_classified_failures(case, category, statuses):\n    with fixture_client(case) as client, pytest.raises(ClientError) as captured:\n        get_items(client, \"rag\")\n    assert captured.value.category == category\n    assert [entry.status for entry in captured.value.trace] == statuses\n",
      "highlight": [
        [
          65,
          70
        ]
      ],
      "goal": "Assert failed calls preserve their trace",
      "mentor": [
        "Use the parameterized cases to ensure each failure maps to the expected stable category, preserves actual attempt statuses and never silently returns counterfeit application records."
      ],
      "check": "How do we verify a failed request was not retried blindly?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:60"
    },
    {
      "id": 61,
      "title": "Verify POST is never retried",
      "phase": "Test and verify",
      "path": "tests/test_http_client.py",
      "snapshot": "import json\nfrom dataclasses import asdict\nfrom http.server import BaseHTTPRequestHandler, ThreadingHTTPServer\nfrom threading import Event, Thread\n\nimport httpx\nimport pytest\nfrom source_catalog.records import parse_record, to_json\n\nfrom http_json_client.client import ClientError, echo_item, get_items, request_json\nfrom http_json_client.fixture import ITEMS, make_transport\n\n\ndef fixture_client(case=\"ok\", **kwargs):\n    return httpx.Client(base_url=\"https://fixture.invalid\", transport=make_transport(case),\n                        timeout=0.25, trust_env=False, **kwargs)\n\n\ndef test_get_records():\n    with fixture_client() as client:\n        records, trace = get_items(client, \"rag\")\n    assert [to_json(item) for item in records] == ITEMS\n    assert trace[0].method == \"GET\" and trace[0].status == 200\n    assert trace[0].elapsed_ms >= 0\n\n\ndef test_method_query_and_header():\n    def handle(request):\n        assert request.method == \"GET\"\n        assert request.url.path == \"/items\"\n        assert request.url.params[\"q\"] == \"rag & tools\"\n        assert request.headers[\"accept\"] == \"application/json\"\n        assert request.content == b\"\"\n        return httpx.Response(200, json=[])\n    with httpx.Client(base_url=\"https://fixture.invalid\", transport=httpx.MockTransport(handle)) as client:\n        assert get_items(client, \"rag & tools\")[0] == []\n\n\ndef test_post_body_and_status():\n    def handle(request):\n        assert request.method == \"POST\" and request.url.path == \"/echo\"\n        assert request.headers[\"content-type\"] == \"application/json\"\n        assert json.loads(request.content) == ITEMS[0]\n        return httpx.Response(201, json=ITEMS[0])\n    with httpx.Client(base_url=\"https://fixture.invalid\", transport=httpx.MockTransport(handle)) as client:\n        item, trace = echo_item(client, parse_record(ITEMS[0]))\n    assert to_json(item) == ITEMS[0] and trace[0].status == 201\n\n\n@pytest.mark.parametrize(\"case,status\", [(\"rate\", 429), (\"transient\", 503)])\ndef test_safe_read_retry(case, status):\n    with fixture_client(case) as client:\n        records, trace = get_items(client, \"rag\")\n    assert len(records) == 2 and [entry.status for entry in trace] == [status, 200]\n\n\n@pytest.mark.parametrize(\"case,category,statuses\", [\n    (\"not-found\", \"client_http\", [404]),\n    (\"exhausted\", \"transient_http\", [503, 503]),\n    (\"timeout\", \"timeout\", [None, None]),\n    (\"transport\", \"transport_error\", [None]),\n    (\"malformed\", \"malformed_json\", [200]),\n    (\"invalid-records\", \"invalid_records\", [200]),\n    (\"wrong-content\", \"invalid_content_type\", [200]),\n])\ndef test_classified_failures(case, category, statuses):\n    with fixture_client(case) as client, pytest.raises(ClientError) as captured:\n        get_items(client, \"rag\")\n    assert captured.value.category == category\n    assert [entry.status for entry in captured.value.trace] == statuses\n\n\ndef test_post_never_retries():\n    with fixture_client(\"transient\") as client, pytest.raises(ClientError) as captured:\n        echo_item(client, parse_record(ITEMS[0]))\n    assert len(captured.value.trace) == 1\n    assert captured.value.trace[0].method == \"POST\"\n",
      "highlight": [
        [
          73,
          77
        ]
      ],
      "goal": "Verify POST is never retried",
      "mentor": [
        "The GET retry cases behave as designed. Trigger a transient response on POST and assert that the adapter reports exactly one attempt even though it is a retryable GET status."
      ],
      "check": "What must happen when POST receives 503?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:61"
    },
    {
      "id": 62,
      "title": "Reject out-of-range attempt configuration",
      "phase": "Test and verify",
      "path": "tests/test_http_client.py",
      "snapshot": "import json\nfrom dataclasses import asdict\nfrom http.server import BaseHTTPRequestHandler, ThreadingHTTPServer\nfrom threading import Event, Thread\n\nimport httpx\nimport pytest\nfrom source_catalog.records import parse_record, to_json\n\nfrom http_json_client.client import ClientError, echo_item, get_items, request_json\nfrom http_json_client.fixture import ITEMS, make_transport\n\n\ndef fixture_client(case=\"ok\", **kwargs):\n    return httpx.Client(base_url=\"https://fixture.invalid\", transport=make_transport(case),\n                        timeout=0.25, trust_env=False, **kwargs)\n\n\ndef test_get_records():\n    with fixture_client() as client:\n        records, trace = get_items(client, \"rag\")\n    assert [to_json(item) for item in records] == ITEMS\n    assert trace[0].method == \"GET\" and trace[0].status == 200\n    assert trace[0].elapsed_ms >= 0\n\n\ndef test_method_query_and_header():\n    def handle(request):\n        assert request.method == \"GET\"\n        assert request.url.path == \"/items\"\n        assert request.url.params[\"q\"] == \"rag & tools\"\n        assert request.headers[\"accept\"] == \"application/json\"\n        assert request.content == b\"\"\n        return httpx.Response(200, json=[])\n    with httpx.Client(base_url=\"https://fixture.invalid\", transport=httpx.MockTransport(handle)) as client:\n        assert get_items(client, \"rag & tools\")[0] == []\n\n\ndef test_post_body_and_status():\n    def handle(request):\n        assert request.method == \"POST\" and request.url.path == \"/echo\"\n        assert request.headers[\"content-type\"] == \"application/json\"\n        assert json.loads(request.content) == ITEMS[0]\n        return httpx.Response(201, json=ITEMS[0])\n    with httpx.Client(base_url=\"https://fixture.invalid\", transport=httpx.MockTransport(handle)) as client:\n        item, trace = echo_item(client, parse_record(ITEMS[0]))\n    assert to_json(item) == ITEMS[0] and trace[0].status == 201\n\n\n@pytest.mark.parametrize(\"case,status\", [(\"rate\", 429), (\"transient\", 503)])\ndef test_safe_read_retry(case, status):\n    with fixture_client(case) as client:\n        records, trace = get_items(client, \"rag\")\n    assert len(records) == 2 and [entry.status for entry in trace] == [status, 200]\n\n\n@pytest.mark.parametrize(\"case,category,statuses\", [\n    (\"not-found\", \"client_http\", [404]),\n    (\"exhausted\", \"transient_http\", [503, 503]),\n    (\"timeout\", \"timeout\", [None, None]),\n    (\"transport\", \"transport_error\", [None]),\n    (\"malformed\", \"malformed_json\", [200]),\n    (\"invalid-records\", \"invalid_records\", [200]),\n    (\"wrong-content\", \"invalid_content_type\", [200]),\n])\ndef test_classified_failures(case, category, statuses):\n    with fixture_client(case) as client, pytest.raises(ClientError) as captured:\n        get_items(client, \"rag\")\n    assert captured.value.category == category\n    assert [entry.status for entry in captured.value.trace] == statuses\n\n\ndef test_post_never_retries():\n    with fixture_client(\"transient\") as client, pytest.raises(ClientError) as captured:\n        echo_item(client, parse_record(ITEMS[0]))\n    assert len(captured.value.trace) == 1\n    assert captured.value.trace[0].method == \"POST\"\n\n\n@pytest.mark.parametrize(\"attempts\", [0, 3, True])\ndef test_bad_attempt_count(attempts):\n    with fixture_client() as client, pytest.raises(ClientError) as captured:\n        get_items(client, \"rag\", attempts)\n    assert captured.value.category == \"invalid_retry_policy\" and not captured.value.trace\n",
      "highlight": [
        [
          80,
          84
        ]
      ],
      "goal": "Reject out-of-range attempt configuration",
      "mentor": [
        "A bounded policy must also reject invalid configuration. Parameterize zero, three and Boolean values so invalid attempt counts fail before the first request is ever sent."
      ],
      "check": "Why reject a Boolean attempt count?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:62"
    },
    {
      "id": 63,
      "title": "Reject explicit POST retry policy",
      "phase": "Test and verify",
      "path": "tests/test_http_client.py",
      "snapshot": "import json\nfrom dataclasses import asdict\nfrom http.server import BaseHTTPRequestHandler, ThreadingHTTPServer\nfrom threading import Event, Thread\n\nimport httpx\nimport pytest\nfrom source_catalog.records import parse_record, to_json\n\nfrom http_json_client.client import ClientError, echo_item, get_items, request_json\nfrom http_json_client.fixture import ITEMS, make_transport\n\n\ndef fixture_client(case=\"ok\", **kwargs):\n    return httpx.Client(base_url=\"https://fixture.invalid\", transport=make_transport(case),\n                        timeout=0.25, trust_env=False, **kwargs)\n\n\ndef test_get_records():\n    with fixture_client() as client:\n        records, trace = get_items(client, \"rag\")\n    assert [to_json(item) for item in records] == ITEMS\n    assert trace[0].method == \"GET\" and trace[0].status == 200\n    assert trace[0].elapsed_ms >= 0\n\n\ndef test_method_query_and_header():\n    def handle(request):\n        assert request.method == \"GET\"\n        assert request.url.path == \"/items\"\n        assert request.url.params[\"q\"] == \"rag & tools\"\n        assert request.headers[\"accept\"] == \"application/json\"\n        assert request.content == b\"\"\n        return httpx.Response(200, json=[])\n    with httpx.Client(base_url=\"https://fixture.invalid\", transport=httpx.MockTransport(handle)) as client:\n        assert get_items(client, \"rag & tools\")[0] == []\n\n\ndef test_post_body_and_status():\n    def handle(request):\n        assert request.method == \"POST\" and request.url.path == \"/echo\"\n        assert request.headers[\"content-type\"] == \"application/json\"\n        assert json.loads(request.content) == ITEMS[0]\n        return httpx.Response(201, json=ITEMS[0])\n    with httpx.Client(base_url=\"https://fixture.invalid\", transport=httpx.MockTransport(handle)) as client:\n        item, trace = echo_item(client, parse_record(ITEMS[0]))\n    assert to_json(item) == ITEMS[0] and trace[0].status == 201\n\n\n@pytest.mark.parametrize(\"case,status\", [(\"rate\", 429), (\"transient\", 503)])\ndef test_safe_read_retry(case, status):\n    with fixture_client(case) as client:\n        records, trace = get_items(client, \"rag\")\n    assert len(records) == 2 and [entry.status for entry in trace] == [status, 200]\n\n\n@pytest.mark.parametrize(\"case,category,statuses\", [\n    (\"not-found\", \"client_http\", [404]),\n    (\"exhausted\", \"transient_http\", [503, 503]),\n    (\"timeout\", \"timeout\", [None, None]),\n    (\"transport\", \"transport_error\", [None]),\n    (\"malformed\", \"malformed_json\", [200]),\n    (\"invalid-records\", \"invalid_records\", [200]),\n    (\"wrong-content\", \"invalid_content_type\", [200]),\n])\ndef test_classified_failures(case, category, statuses):\n    with fixture_client(case) as client, pytest.raises(ClientError) as captured:\n        get_items(client, \"rag\")\n    assert captured.value.category == category\n    assert [entry.status for entry in captured.value.trace] == statuses\n\n\ndef test_post_never_retries():\n    with fixture_client(\"transient\") as client, pytest.raises(ClientError) as captured:\n        echo_item(client, parse_record(ITEMS[0]))\n    assert len(captured.value.trace) == 1\n    assert captured.value.trace[0].method == \"POST\"\n\n\n@pytest.mark.parametrize(\"attempts\", [0, 3, True])\ndef test_bad_attempt_count(attempts):\n    with fixture_client() as client, pytest.raises(ClientError) as captured:\n        get_items(client, \"rag\", attempts)\n    assert captured.value.category == \"invalid_retry_policy\" and not captured.value.trace\n\n\ndef test_post_retry_rejected_before_request():\n    with fixture_client() as client, pytest.raises(ClientError) as captured:\n        request_json(client, \"POST\", \"/echo\", max_attempts=2)\n    assert not captured.value.trace\n",
      "highlight": [
        [
          87,
          90
        ]
      ],
      "goal": "Reject explicit POST retry policy",
      "mentor": [
        "The generic request adapter is public, so callers could attempt to bypass the echo helper. Verify direct POST with two attempts is rejected before contacting even a fixture."
      ],
      "check": "Why test the generic helper too?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:63"
    },
    {
      "id": 64,
      "title": "Reject blank query before HTTP",
      "phase": "Test and verify",
      "path": "tests/test_http_client.py",
      "snapshot": "import json\nfrom dataclasses import asdict\nfrom http.server import BaseHTTPRequestHandler, ThreadingHTTPServer\nfrom threading import Event, Thread\n\nimport httpx\nimport pytest\nfrom source_catalog.records import parse_record, to_json\n\nfrom http_json_client.client import ClientError, echo_item, get_items, request_json\nfrom http_json_client.fixture import ITEMS, make_transport\n\n\ndef fixture_client(case=\"ok\", **kwargs):\n    return httpx.Client(base_url=\"https://fixture.invalid\", transport=make_transport(case),\n                        timeout=0.25, trust_env=False, **kwargs)\n\n\ndef test_get_records():\n    with fixture_client() as client:\n        records, trace = get_items(client, \"rag\")\n    assert [to_json(item) for item in records] == ITEMS\n    assert trace[0].method == \"GET\" and trace[0].status == 200\n    assert trace[0].elapsed_ms >= 0\n\n\ndef test_method_query_and_header():\n    def handle(request):\n        assert request.method == \"GET\"\n        assert request.url.path == \"/items\"\n        assert request.url.params[\"q\"] == \"rag & tools\"\n        assert request.headers[\"accept\"] == \"application/json\"\n        assert request.content == b\"\"\n        return httpx.Response(200, json=[])\n    with httpx.Client(base_url=\"https://fixture.invalid\", transport=httpx.MockTransport(handle)) as client:\n        assert get_items(client, \"rag & tools\")[0] == []\n\n\ndef test_post_body_and_status():\n    def handle(request):\n        assert request.method == \"POST\" and request.url.path == \"/echo\"\n        assert request.headers[\"content-type\"] == \"application/json\"\n        assert json.loads(request.content) == ITEMS[0]\n        return httpx.Response(201, json=ITEMS[0])\n    with httpx.Client(base_url=\"https://fixture.invalid\", transport=httpx.MockTransport(handle)) as client:\n        item, trace = echo_item(client, parse_record(ITEMS[0]))\n    assert to_json(item) == ITEMS[0] and trace[0].status == 201\n\n\n@pytest.mark.parametrize(\"case,status\", [(\"rate\", 429), (\"transient\", 503)])\ndef test_safe_read_retry(case, status):\n    with fixture_client(case) as client:\n        records, trace = get_items(client, \"rag\")\n    assert len(records) == 2 and [entry.status for entry in trace] == [status, 200]\n\n\n@pytest.mark.parametrize(\"case,category,statuses\", [\n    (\"not-found\", \"client_http\", [404]),\n    (\"exhausted\", \"transient_http\", [503, 503]),\n    (\"timeout\", \"timeout\", [None, None]),\n    (\"transport\", \"transport_error\", [None]),\n    (\"malformed\", \"malformed_json\", [200]),\n    (\"invalid-records\", \"invalid_records\", [200]),\n    (\"wrong-content\", \"invalid_content_type\", [200]),\n])\ndef test_classified_failures(case, category, statuses):\n    with fixture_client(case) as client, pytest.raises(ClientError) as captured:\n        get_items(client, \"rag\")\n    assert captured.value.category == category\n    assert [entry.status for entry in captured.value.trace] == statuses\n\n\ndef test_post_never_retries():\n    with fixture_client(\"transient\") as client, pytest.raises(ClientError) as captured:\n        echo_item(client, parse_record(ITEMS[0]))\n    assert len(captured.value.trace) == 1\n    assert captured.value.trace[0].method == \"POST\"\n\n\n@pytest.mark.parametrize(\"attempts\", [0, 3, True])\ndef test_bad_attempt_count(attempts):\n    with fixture_client() as client, pytest.raises(ClientError) as captured:\n        get_items(client, \"rag\", attempts)\n    assert captured.value.category == \"invalid_retry_policy\" and not captured.value.trace\n\n\ndef test_post_retry_rejected_before_request():\n    with fixture_client() as client, pytest.raises(ClientError) as captured:\n        request_json(client, \"POST\", \"/echo\", max_attempts=2)\n    assert not captured.value.trace\n\n\ndef test_blank_query():\n    with fixture_client() as client, pytest.raises(ClientError, match=\"invalid_query\"):\n        get_items(client, \" \")\n",
      "highlight": [
        [
          93,
          95
        ]
      ],
      "goal": "Reject blank query before HTTP",
      "mentor": [
        "The read helper needs usable query input. Verify a whitespace-only query raises the explicit input classification, ensuring the transport is not asked to search invalid input."
      ],
      "check": "What should a blank query trigger?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:64"
    },
    {
      "id": 65,
      "title": "Inject a fake secret into a failing request",
      "phase": "Test and verify",
      "path": "tests/test_http_client.py",
      "snapshot": "import json\nfrom dataclasses import asdict\nfrom http.server import BaseHTTPRequestHandler, ThreadingHTTPServer\nfrom threading import Event, Thread\n\nimport httpx\nimport pytest\nfrom source_catalog.records import parse_record, to_json\n\nfrom http_json_client.client import ClientError, echo_item, get_items, request_json\nfrom http_json_client.fixture import ITEMS, make_transport\n\n\ndef fixture_client(case=\"ok\", **kwargs):\n    return httpx.Client(base_url=\"https://fixture.invalid\", transport=make_transport(case),\n                        timeout=0.25, trust_env=False, **kwargs)\n\n\ndef test_get_records():\n    with fixture_client() as client:\n        records, trace = get_items(client, \"rag\")\n    assert [to_json(item) for item in records] == ITEMS\n    assert trace[0].method == \"GET\" and trace[0].status == 200\n    assert trace[0].elapsed_ms >= 0\n\n\ndef test_method_query_and_header():\n    def handle(request):\n        assert request.method == \"GET\"\n        assert request.url.path == \"/items\"\n        assert request.url.params[\"q\"] == \"rag & tools\"\n        assert request.headers[\"accept\"] == \"application/json\"\n        assert request.content == b\"\"\n        return httpx.Response(200, json=[])\n    with httpx.Client(base_url=\"https://fixture.invalid\", transport=httpx.MockTransport(handle)) as client:\n        assert get_items(client, \"rag & tools\")[0] == []\n\n\ndef test_post_body_and_status():\n    def handle(request):\n        assert request.method == \"POST\" and request.url.path == \"/echo\"\n        assert request.headers[\"content-type\"] == \"application/json\"\n        assert json.loads(request.content) == ITEMS[0]\n        return httpx.Response(201, json=ITEMS[0])\n    with httpx.Client(base_url=\"https://fixture.invalid\", transport=httpx.MockTransport(handle)) as client:\n        item, trace = echo_item(client, parse_record(ITEMS[0]))\n    assert to_json(item) == ITEMS[0] and trace[0].status == 201\n\n\n@pytest.mark.parametrize(\"case,status\", [(\"rate\", 429), (\"transient\", 503)])\ndef test_safe_read_retry(case, status):\n    with fixture_client(case) as client:\n        records, trace = get_items(client, \"rag\")\n    assert len(records) == 2 and [entry.status for entry in trace] == [status, 200]\n\n\n@pytest.mark.parametrize(\"case,category,statuses\", [\n    (\"not-found\", \"client_http\", [404]),\n    (\"exhausted\", \"transient_http\", [503, 503]),\n    (\"timeout\", \"timeout\", [None, None]),\n    (\"transport\", \"transport_error\", [None]),\n    (\"malformed\", \"malformed_json\", [200]),\n    (\"invalid-records\", \"invalid_records\", [200]),\n    (\"wrong-content\", \"invalid_content_type\", [200]),\n])\ndef test_classified_failures(case, category, statuses):\n    with fixture_client(case) as client, pytest.raises(ClientError) as captured:\n        get_items(client, \"rag\")\n    assert captured.value.category == category\n    assert [entry.status for entry in captured.value.trace] == statuses\n\n\ndef test_post_never_retries():\n    with fixture_client(\"transient\") as client, pytest.raises(ClientError) as captured:\n        echo_item(client, parse_record(ITEMS[0]))\n    assert len(captured.value.trace) == 1\n    assert captured.value.trace[0].method == \"POST\"\n\n\n@pytest.mark.parametrize(\"attempts\", [0, 3, True])\ndef test_bad_attempt_count(attempts):\n    with fixture_client() as client, pytest.raises(ClientError) as captured:\n        get_items(client, \"rag\", attempts)\n    assert captured.value.category == \"invalid_retry_policy\" and not captured.value.trace\n\n\ndef test_post_retry_rejected_before_request():\n    with fixture_client() as client, pytest.raises(ClientError) as captured:\n        request_json(client, \"POST\", \"/echo\", max_attempts=2)\n    assert not captured.value.trace\n\n\ndef test_blank_query():\n    with fixture_client() as client, pytest.raises(ClientError, match=\"invalid_query\"):\n        get_items(client, \" \")\n\n\ndef test_no_secret_logging():\n    secret = \"DEMO-SECRET\"\n    def handle(request):\n        raise httpx.ConnectError(\"Do not expose \" + secret, request=request)\n    with httpx.Client(base_url=\"https://fixture.invalid\", transport=httpx.MockTransport(handle),\n                      headers={\"Authorization\": \"Bearer \" + secret}) as client:\n",
      "highlight": [
        [
          98,
          103
        ]
      ],
      "goal": "Inject a fake secret into a failing request",
      "mentor": [
        "Test redaction deliberately with a fake secret in an Authorization header and the raw transport error. Ensure the adapter cannot accidentally expose either through its diagnostic contract."
      ],
      "check": "Why use a fake credential for a redaction test?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:65"
    },
    {
      "id": 66,
      "title": "Assert the diagnostic report excludes secrets",
      "phase": "Test and verify",
      "path": "tests/test_http_client.py",
      "snapshot": "import json\nfrom dataclasses import asdict\nfrom http.server import BaseHTTPRequestHandler, ThreadingHTTPServer\nfrom threading import Event, Thread\n\nimport httpx\nimport pytest\nfrom source_catalog.records import parse_record, to_json\n\nfrom http_json_client.client import ClientError, echo_item, get_items, request_json\nfrom http_json_client.fixture import ITEMS, make_transport\n\n\ndef fixture_client(case=\"ok\", **kwargs):\n    return httpx.Client(base_url=\"https://fixture.invalid\", transport=make_transport(case),\n                        timeout=0.25, trust_env=False, **kwargs)\n\n\ndef test_get_records():\n    with fixture_client() as client:\n        records, trace = get_items(client, \"rag\")\n    assert [to_json(item) for item in records] == ITEMS\n    assert trace[0].method == \"GET\" and trace[0].status == 200\n    assert trace[0].elapsed_ms >= 0\n\n\ndef test_method_query_and_header():\n    def handle(request):\n        assert request.method == \"GET\"\n        assert request.url.path == \"/items\"\n        assert request.url.params[\"q\"] == \"rag & tools\"\n        assert request.headers[\"accept\"] == \"application/json\"\n        assert request.content == b\"\"\n        return httpx.Response(200, json=[])\n    with httpx.Client(base_url=\"https://fixture.invalid\", transport=httpx.MockTransport(handle)) as client:\n        assert get_items(client, \"rag & tools\")[0] == []\n\n\ndef test_post_body_and_status():\n    def handle(request):\n        assert request.method == \"POST\" and request.url.path == \"/echo\"\n        assert request.headers[\"content-type\"] == \"application/json\"\n        assert json.loads(request.content) == ITEMS[0]\n        return httpx.Response(201, json=ITEMS[0])\n    with httpx.Client(base_url=\"https://fixture.invalid\", transport=httpx.MockTransport(handle)) as client:\n        item, trace = echo_item(client, parse_record(ITEMS[0]))\n    assert to_json(item) == ITEMS[0] and trace[0].status == 201\n\n\n@pytest.mark.parametrize(\"case,status\", [(\"rate\", 429), (\"transient\", 503)])\ndef test_safe_read_retry(case, status):\n    with fixture_client(case) as client:\n        records, trace = get_items(client, \"rag\")\n    assert len(records) == 2 and [entry.status for entry in trace] == [status, 200]\n\n\n@pytest.mark.parametrize(\"case,category,statuses\", [\n    (\"not-found\", \"client_http\", [404]),\n    (\"exhausted\", \"transient_http\", [503, 503]),\n    (\"timeout\", \"timeout\", [None, None]),\n    (\"transport\", \"transport_error\", [None]),\n    (\"malformed\", \"malformed_json\", [200]),\n    (\"invalid-records\", \"invalid_records\", [200]),\n    (\"wrong-content\", \"invalid_content_type\", [200]),\n])\ndef test_classified_failures(case, category, statuses):\n    with fixture_client(case) as client, pytest.raises(ClientError) as captured:\n        get_items(client, \"rag\")\n    assert captured.value.category == category\n    assert [entry.status for entry in captured.value.trace] == statuses\n\n\ndef test_post_never_retries():\n    with fixture_client(\"transient\") as client, pytest.raises(ClientError) as captured:\n        echo_item(client, parse_record(ITEMS[0]))\n    assert len(captured.value.trace) == 1\n    assert captured.value.trace[0].method == \"POST\"\n\n\n@pytest.mark.parametrize(\"attempts\", [0, 3, True])\ndef test_bad_attempt_count(attempts):\n    with fixture_client() as client, pytest.raises(ClientError) as captured:\n        get_items(client, \"rag\", attempts)\n    assert captured.value.category == \"invalid_retry_policy\" and not captured.value.trace\n\n\ndef test_post_retry_rejected_before_request():\n    with fixture_client() as client, pytest.raises(ClientError) as captured:\n        request_json(client, \"POST\", \"/echo\", max_attempts=2)\n    assert not captured.value.trace\n\n\ndef test_blank_query():\n    with fixture_client() as client, pytest.raises(ClientError, match=\"invalid_query\"):\n        get_items(client, \" \")\n\n\ndef test_no_secret_logging():\n    secret = \"DEMO-SECRET\"\n    def handle(request):\n        raise httpx.ConnectError(\"Do not expose \" + secret, request=request)\n    with httpx.Client(base_url=\"https://fixture.invalid\", transport=httpx.MockTransport(handle),\n                      headers={\"Authorization\": \"Bearer \" + secret}) as client:\n        with pytest.raises(ClientError) as captured:\n            get_items(client, \"rag\")\n    report = json.dumps([asdict(item) for item in captured.value.trace])\n    assert secret not in report and secret not in str(captured.value)\n",
      "highlight": [
        [
          104,
          107
        ]
      ],
      "goal": "Assert the diagnostic report excludes secrets",
      "mentor": [
        "The custom mock now contains a secret-bearing request and exception. Exercise the production adapter and assert the serialized trace and public error message do not contain that value."
      ],
      "check": "What fields are safe to retain in this trace?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:66"
    },
    {
      "id": 67,
      "title": "Verify redirects are not followed",
      "phase": "Test and verify",
      "path": "tests/test_http_client.py",
      "snapshot": "import json\nfrom dataclasses import asdict\nfrom http.server import BaseHTTPRequestHandler, ThreadingHTTPServer\nfrom threading import Event, Thread\n\nimport httpx\nimport pytest\nfrom source_catalog.records import parse_record, to_json\n\nfrom http_json_client.client import ClientError, echo_item, get_items, request_json\nfrom http_json_client.fixture import ITEMS, make_transport\n\n\ndef fixture_client(case=\"ok\", **kwargs):\n    return httpx.Client(base_url=\"https://fixture.invalid\", transport=make_transport(case),\n                        timeout=0.25, trust_env=False, **kwargs)\n\n\ndef test_get_records():\n    with fixture_client() as client:\n        records, trace = get_items(client, \"rag\")\n    assert [to_json(item) for item in records] == ITEMS\n    assert trace[0].method == \"GET\" and trace[0].status == 200\n    assert trace[0].elapsed_ms >= 0\n\n\ndef test_method_query_and_header():\n    def handle(request):\n        assert request.method == \"GET\"\n        assert request.url.path == \"/items\"\n        assert request.url.params[\"q\"] == \"rag & tools\"\n        assert request.headers[\"accept\"] == \"application/json\"\n        assert request.content == b\"\"\n        return httpx.Response(200, json=[])\n    with httpx.Client(base_url=\"https://fixture.invalid\", transport=httpx.MockTransport(handle)) as client:\n        assert get_items(client, \"rag & tools\")[0] == []\n\n\ndef test_post_body_and_status():\n    def handle(request):\n        assert request.method == \"POST\" and request.url.path == \"/echo\"\n        assert request.headers[\"content-type\"] == \"application/json\"\n        assert json.loads(request.content) == ITEMS[0]\n        return httpx.Response(201, json=ITEMS[0])\n    with httpx.Client(base_url=\"https://fixture.invalid\", transport=httpx.MockTransport(handle)) as client:\n        item, trace = echo_item(client, parse_record(ITEMS[0]))\n    assert to_json(item) == ITEMS[0] and trace[0].status == 201\n\n\n@pytest.mark.parametrize(\"case,status\", [(\"rate\", 429), (\"transient\", 503)])\ndef test_safe_read_retry(case, status):\n    with fixture_client(case) as client:\n        records, trace = get_items(client, \"rag\")\n    assert len(records) == 2 and [entry.status for entry in trace] == [status, 200]\n\n\n@pytest.mark.parametrize(\"case,category,statuses\", [\n    (\"not-found\", \"client_http\", [404]),\n    (\"exhausted\", \"transient_http\", [503, 503]),\n    (\"timeout\", \"timeout\", [None, None]),\n    (\"transport\", \"transport_error\", [None]),\n    (\"malformed\", \"malformed_json\", [200]),\n    (\"invalid-records\", \"invalid_records\", [200]),\n    (\"wrong-content\", \"invalid_content_type\", [200]),\n])\ndef test_classified_failures(case, category, statuses):\n    with fixture_client(case) as client, pytest.raises(ClientError) as captured:\n        get_items(client, \"rag\")\n    assert captured.value.category == category\n    assert [entry.status for entry in captured.value.trace] == statuses\n\n\ndef test_post_never_retries():\n    with fixture_client(\"transient\") as client, pytest.raises(ClientError) as captured:\n        echo_item(client, parse_record(ITEMS[0]))\n    assert len(captured.value.trace) == 1\n    assert captured.value.trace[0].method == \"POST\"\n\n\n@pytest.mark.parametrize(\"attempts\", [0, 3, True])\ndef test_bad_attempt_count(attempts):\n    with fixture_client() as client, pytest.raises(ClientError) as captured:\n        get_items(client, \"rag\", attempts)\n    assert captured.value.category == \"invalid_retry_policy\" and not captured.value.trace\n\n\ndef test_post_retry_rejected_before_request():\n    with fixture_client() as client, pytest.raises(ClientError) as captured:\n        request_json(client, \"POST\", \"/echo\", max_attempts=2)\n    assert not captured.value.trace\n\n\ndef test_blank_query():\n    with fixture_client() as client, pytest.raises(ClientError, match=\"invalid_query\"):\n        get_items(client, \" \")\n\n\ndef test_no_secret_logging():\n    secret = \"DEMO-SECRET\"\n    def handle(request):\n        raise httpx.ConnectError(\"Do not expose \" + secret, request=request)\n    with httpx.Client(base_url=\"https://fixture.invalid\", transport=httpx.MockTransport(handle),\n                      headers={\"Authorization\": \"Bearer \" + secret}) as client:\n        with pytest.raises(ClientError) as captured:\n            get_items(client, \"rag\")\n    report = json.dumps([asdict(item) for item in captured.value.trace])\n    assert secret not in report and secret not in str(captured.value)\n\n\ndef test_redirect_not_followed():\n    def handle(request):\n        return httpx.Response(302, headers={\"Location\": \"https://other.invalid\"})\n    with httpx.Client(base_url=\"https://fixture.invalid\", transport=httpx.MockTransport(handle)) as client:\n        with pytest.raises(ClientError) as error:\n            get_items(client, \"rag\")\n    assert error.value.category == \"unexpected_http\" and len(error.value.trace) == 1\n",
      "highlight": [
        [
          110,
          116
        ]
      ],
      "goal": "Verify redirects are not followed",
      "mentor": [
        "A redirect may point at another hostname. Use a fixture redirect response and prove the client only records that response, without automatically issuing a second request."
      ],
      "check": "Why disable automatic redirects here?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:67"
    },
    {
      "id": 68,
      "title": "Prepare a real loopback HTTP handler",
      "phase": "Test and verify",
      "path": "tests/test_http_client.py",
      "snapshot": "import json\nfrom dataclasses import asdict\nfrom http.server import BaseHTTPRequestHandler, ThreadingHTTPServer\nfrom threading import Event, Thread\n\nimport httpx\nimport pytest\nfrom source_catalog.records import parse_record, to_json\n\nfrom http_json_client.client import ClientError, echo_item, get_items, request_json\nfrom http_json_client.fixture import ITEMS, make_transport\n\n\ndef fixture_client(case=\"ok\", **kwargs):\n    return httpx.Client(base_url=\"https://fixture.invalid\", transport=make_transport(case),\n                        timeout=0.25, trust_env=False, **kwargs)\n\n\ndef test_get_records():\n    with fixture_client() as client:\n        records, trace = get_items(client, \"rag\")\n    assert [to_json(item) for item in records] == ITEMS\n    assert trace[0].method == \"GET\" and trace[0].status == 200\n    assert trace[0].elapsed_ms >= 0\n\n\ndef test_method_query_and_header():\n    def handle(request):\n        assert request.method == \"GET\"\n        assert request.url.path == \"/items\"\n        assert request.url.params[\"q\"] == \"rag & tools\"\n        assert request.headers[\"accept\"] == \"application/json\"\n        assert request.content == b\"\"\n        return httpx.Response(200, json=[])\n    with httpx.Client(base_url=\"https://fixture.invalid\", transport=httpx.MockTransport(handle)) as client:\n        assert get_items(client, \"rag & tools\")[0] == []\n\n\ndef test_post_body_and_status():\n    def handle(request):\n        assert request.method == \"POST\" and request.url.path == \"/echo\"\n        assert request.headers[\"content-type\"] == \"application/json\"\n        assert json.loads(request.content) == ITEMS[0]\n        return httpx.Response(201, json=ITEMS[0])\n    with httpx.Client(base_url=\"https://fixture.invalid\", transport=httpx.MockTransport(handle)) as client:\n        item, trace = echo_item(client, parse_record(ITEMS[0]))\n    assert to_json(item) == ITEMS[0] and trace[0].status == 201\n\n\n@pytest.mark.parametrize(\"case,status\", [(\"rate\", 429), (\"transient\", 503)])\ndef test_safe_read_retry(case, status):\n    with fixture_client(case) as client:\n        records, trace = get_items(client, \"rag\")\n    assert len(records) == 2 and [entry.status for entry in trace] == [status, 200]\n\n\n@pytest.mark.parametrize(\"case,category,statuses\", [\n    (\"not-found\", \"client_http\", [404]),\n    (\"exhausted\", \"transient_http\", [503, 503]),\n    (\"timeout\", \"timeout\", [None, None]),\n    (\"transport\", \"transport_error\", [None]),\n    (\"malformed\", \"malformed_json\", [200]),\n    (\"invalid-records\", \"invalid_records\", [200]),\n    (\"wrong-content\", \"invalid_content_type\", [200]),\n])\ndef test_classified_failures(case, category, statuses):\n    with fixture_client(case) as client, pytest.raises(ClientError) as captured:\n        get_items(client, \"rag\")\n    assert captured.value.category == category\n    assert [entry.status for entry in captured.value.trace] == statuses\n\n\ndef test_post_never_retries():\n    with fixture_client(\"transient\") as client, pytest.raises(ClientError) as captured:\n        echo_item(client, parse_record(ITEMS[0]))\n    assert len(captured.value.trace) == 1\n    assert captured.value.trace[0].method == \"POST\"\n\n\n@pytest.mark.parametrize(\"attempts\", [0, 3, True])\ndef test_bad_attempt_count(attempts):\n    with fixture_client() as client, pytest.raises(ClientError) as captured:\n        get_items(client, \"rag\", attempts)\n    assert captured.value.category == \"invalid_retry_policy\" and not captured.value.trace\n\n\ndef test_post_retry_rejected_before_request():\n    with fixture_client() as client, pytest.raises(ClientError) as captured:\n        request_json(client, \"POST\", \"/echo\", max_attempts=2)\n    assert not captured.value.trace\n\n\ndef test_blank_query():\n    with fixture_client() as client, pytest.raises(ClientError, match=\"invalid_query\"):\n        get_items(client, \" \")\n\n\ndef test_no_secret_logging():\n    secret = \"DEMO-SECRET\"\n    def handle(request):\n        raise httpx.ConnectError(\"Do not expose \" + secret, request=request)\n    with httpx.Client(base_url=\"https://fixture.invalid\", transport=httpx.MockTransport(handle),\n                      headers={\"Authorization\": \"Bearer \" + secret}) as client:\n        with pytest.raises(ClientError) as captured:\n            get_items(client, \"rag\")\n    report = json.dumps([asdict(item) for item in captured.value.trace])\n    assert secret not in report and secret not in str(captured.value)\n\n\ndef test_redirect_not_followed():\n    def handle(request):\n        return httpx.Response(302, headers={\"Location\": \"https://other.invalid\"})\n    with httpx.Client(base_url=\"https://fixture.invalid\", transport=httpx.MockTransport(handle)) as client:\n        with pytest.raises(ClientError) as error:\n            get_items(client, \"rag\")\n    assert error.value.category == \"unexpected_http\" and len(error.value.trace) == 1\n\n\ndef test_real_loopback_http():\n    class Handler(BaseHTTPRequestHandler):\n        def do_GET(self):\n            assert self.path == \"/items?q=rag\"\n            assert self.headers[\"Accept\"] == \"application/json\"\n            body = json.dumps(ITEMS).encode()\n            self.send_response(200)\n",
      "highlight": [
        [
          119,
          125
        ]
      ],
      "goal": "Prepare a real loopback HTTP handler",
      "mentor": [
        "The mock tests verify request objects without sockets. Define a standard-library HTTP handler on loopback that checks the actual path and Accept header before returning JSON bytes."
      ],
      "check": "What is loopback networking?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:68"
    },
    {
      "id": 69,
      "title": "Send real HTTP headers and body",
      "phase": "Test and verify",
      "path": "tests/test_http_client.py",
      "snapshot": "import json\nfrom dataclasses import asdict\nfrom http.server import BaseHTTPRequestHandler, ThreadingHTTPServer\nfrom threading import Event, Thread\n\nimport httpx\nimport pytest\nfrom source_catalog.records import parse_record, to_json\n\nfrom http_json_client.client import ClientError, echo_item, get_items, request_json\nfrom http_json_client.fixture import ITEMS, make_transport\n\n\ndef fixture_client(case=\"ok\", **kwargs):\n    return httpx.Client(base_url=\"https://fixture.invalid\", transport=make_transport(case),\n                        timeout=0.25, trust_env=False, **kwargs)\n\n\ndef test_get_records():\n    with fixture_client() as client:\n        records, trace = get_items(client, \"rag\")\n    assert [to_json(item) for item in records] == ITEMS\n    assert trace[0].method == \"GET\" and trace[0].status == 200\n    assert trace[0].elapsed_ms >= 0\n\n\ndef test_method_query_and_header():\n    def handle(request):\n        assert request.method == \"GET\"\n        assert request.url.path == \"/items\"\n        assert request.url.params[\"q\"] == \"rag & tools\"\n        assert request.headers[\"accept\"] == \"application/json\"\n        assert request.content == b\"\"\n        return httpx.Response(200, json=[])\n    with httpx.Client(base_url=\"https://fixture.invalid\", transport=httpx.MockTransport(handle)) as client:\n        assert get_items(client, \"rag & tools\")[0] == []\n\n\ndef test_post_body_and_status():\n    def handle(request):\n        assert request.method == \"POST\" and request.url.path == \"/echo\"\n        assert request.headers[\"content-type\"] == \"application/json\"\n        assert json.loads(request.content) == ITEMS[0]\n        return httpx.Response(201, json=ITEMS[0])\n    with httpx.Client(base_url=\"https://fixture.invalid\", transport=httpx.MockTransport(handle)) as client:\n        item, trace = echo_item(client, parse_record(ITEMS[0]))\n    assert to_json(item) == ITEMS[0] and trace[0].status == 201\n\n\n@pytest.mark.parametrize(\"case,status\", [(\"rate\", 429), (\"transient\", 503)])\ndef test_safe_read_retry(case, status):\n    with fixture_client(case) as client:\n        records, trace = get_items(client, \"rag\")\n    assert len(records) == 2 and [entry.status for entry in trace] == [status, 200]\n\n\n@pytest.mark.parametrize(\"case,category,statuses\", [\n    (\"not-found\", \"client_http\", [404]),\n    (\"exhausted\", \"transient_http\", [503, 503]),\n    (\"timeout\", \"timeout\", [None, None]),\n    (\"transport\", \"transport_error\", [None]),\n    (\"malformed\", \"malformed_json\", [200]),\n    (\"invalid-records\", \"invalid_records\", [200]),\n    (\"wrong-content\", \"invalid_content_type\", [200]),\n])\ndef test_classified_failures(case, category, statuses):\n    with fixture_client(case) as client, pytest.raises(ClientError) as captured:\n        get_items(client, \"rag\")\n    assert captured.value.category == category\n    assert [entry.status for entry in captured.value.trace] == statuses\n\n\ndef test_post_never_retries():\n    with fixture_client(\"transient\") as client, pytest.raises(ClientError) as captured:\n        echo_item(client, parse_record(ITEMS[0]))\n    assert len(captured.value.trace) == 1\n    assert captured.value.trace[0].method == \"POST\"\n\n\n@pytest.mark.parametrize(\"attempts\", [0, 3, True])\ndef test_bad_attempt_count(attempts):\n    with fixture_client() as client, pytest.raises(ClientError) as captured:\n        get_items(client, \"rag\", attempts)\n    assert captured.value.category == \"invalid_retry_policy\" and not captured.value.trace\n\n\ndef test_post_retry_rejected_before_request():\n    with fixture_client() as client, pytest.raises(ClientError) as captured:\n        request_json(client, \"POST\", \"/echo\", max_attempts=2)\n    assert not captured.value.trace\n\n\ndef test_blank_query():\n    with fixture_client() as client, pytest.raises(ClientError, match=\"invalid_query\"):\n        get_items(client, \" \")\n\n\ndef test_no_secret_logging():\n    secret = \"DEMO-SECRET\"\n    def handle(request):\n        raise httpx.ConnectError(\"Do not expose \" + secret, request=request)\n    with httpx.Client(base_url=\"https://fixture.invalid\", transport=httpx.MockTransport(handle),\n                      headers={\"Authorization\": \"Bearer \" + secret}) as client:\n        with pytest.raises(ClientError) as captured:\n            get_items(client, \"rag\")\n    report = json.dumps([asdict(item) for item in captured.value.trace])\n    assert secret not in report and secret not in str(captured.value)\n\n\ndef test_redirect_not_followed():\n    def handle(request):\n        return httpx.Response(302, headers={\"Location\": \"https://other.invalid\"})\n    with httpx.Client(base_url=\"https://fixture.invalid\", transport=httpx.MockTransport(handle)) as client:\n        with pytest.raises(ClientError) as error:\n            get_items(client, \"rag\")\n    assert error.value.category == \"unexpected_http\" and len(error.value.trace) == 1\n\n\ndef test_real_loopback_http():\n    class Handler(BaseHTTPRequestHandler):\n        def do_GET(self):\n            assert self.path == \"/items?q=rag\"\n            assert self.headers[\"Accept\"] == \"application/json\"\n            body = json.dumps(ITEMS).encode()\n            self.send_response(200)\n            self.send_header(\"Content-Type\", \"application/json\")\n            self.send_header(\"Content-Length\", str(len(body)))\n            self.end_headers()\n            self.wfile.write(body)\n\n        def log_message(self, *_args):\n            pass\n",
      "highlight": [
        [
          126,
          132
        ]
      ],
      "goal": "Send real HTTP headers and body",
      "mentor": [
        "Finish the local handler by declaring JSON content and byte length, ending headers and sending the body. Suppress fixture request logs to avoid incidental output."
      ],
      "check": "Why include Content-Length?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:69"
    },
    {
      "id": 70,
      "title": "Start the local server on a free port",
      "phase": "Test and verify",
      "path": "tests/test_http_client.py",
      "snapshot": "import json\nfrom dataclasses import asdict\nfrom http.server import BaseHTTPRequestHandler, ThreadingHTTPServer\nfrom threading import Event, Thread\n\nimport httpx\nimport pytest\nfrom source_catalog.records import parse_record, to_json\n\nfrom http_json_client.client import ClientError, echo_item, get_items, request_json\nfrom http_json_client.fixture import ITEMS, make_transport\n\n\ndef fixture_client(case=\"ok\", **kwargs):\n    return httpx.Client(base_url=\"https://fixture.invalid\", transport=make_transport(case),\n                        timeout=0.25, trust_env=False, **kwargs)\n\n\ndef test_get_records():\n    with fixture_client() as client:\n        records, trace = get_items(client, \"rag\")\n    assert [to_json(item) for item in records] == ITEMS\n    assert trace[0].method == \"GET\" and trace[0].status == 200\n    assert trace[0].elapsed_ms >= 0\n\n\ndef test_method_query_and_header():\n    def handle(request):\n        assert request.method == \"GET\"\n        assert request.url.path == \"/items\"\n        assert request.url.params[\"q\"] == \"rag & tools\"\n        assert request.headers[\"accept\"] == \"application/json\"\n        assert request.content == b\"\"\n        return httpx.Response(200, json=[])\n    with httpx.Client(base_url=\"https://fixture.invalid\", transport=httpx.MockTransport(handle)) as client:\n        assert get_items(client, \"rag & tools\")[0] == []\n\n\ndef test_post_body_and_status():\n    def handle(request):\n        assert request.method == \"POST\" and request.url.path == \"/echo\"\n        assert request.headers[\"content-type\"] == \"application/json\"\n        assert json.loads(request.content) == ITEMS[0]\n        return httpx.Response(201, json=ITEMS[0])\n    with httpx.Client(base_url=\"https://fixture.invalid\", transport=httpx.MockTransport(handle)) as client:\n        item, trace = echo_item(client, parse_record(ITEMS[0]))\n    assert to_json(item) == ITEMS[0] and trace[0].status == 201\n\n\n@pytest.mark.parametrize(\"case,status\", [(\"rate\", 429), (\"transient\", 503)])\ndef test_safe_read_retry(case, status):\n    with fixture_client(case) as client:\n        records, trace = get_items(client, \"rag\")\n    assert len(records) == 2 and [entry.status for entry in trace] == [status, 200]\n\n\n@pytest.mark.parametrize(\"case,category,statuses\", [\n    (\"not-found\", \"client_http\", [404]),\n    (\"exhausted\", \"transient_http\", [503, 503]),\n    (\"timeout\", \"timeout\", [None, None]),\n    (\"transport\", \"transport_error\", [None]),\n    (\"malformed\", \"malformed_json\", [200]),\n    (\"invalid-records\", \"invalid_records\", [200]),\n    (\"wrong-content\", \"invalid_content_type\", [200]),\n])\ndef test_classified_failures(case, category, statuses):\n    with fixture_client(case) as client, pytest.raises(ClientError) as captured:\n        get_items(client, \"rag\")\n    assert captured.value.category == category\n    assert [entry.status for entry in captured.value.trace] == statuses\n\n\ndef test_post_never_retries():\n    with fixture_client(\"transient\") as client, pytest.raises(ClientError) as captured:\n        echo_item(client, parse_record(ITEMS[0]))\n    assert len(captured.value.trace) == 1\n    assert captured.value.trace[0].method == \"POST\"\n\n\n@pytest.mark.parametrize(\"attempts\", [0, 3, True])\ndef test_bad_attempt_count(attempts):\n    with fixture_client() as client, pytest.raises(ClientError) as captured:\n        get_items(client, \"rag\", attempts)\n    assert captured.value.category == \"invalid_retry_policy\" and not captured.value.trace\n\n\ndef test_post_retry_rejected_before_request():\n    with fixture_client() as client, pytest.raises(ClientError) as captured:\n        request_json(client, \"POST\", \"/echo\", max_attempts=2)\n    assert not captured.value.trace\n\n\ndef test_blank_query():\n    with fixture_client() as client, pytest.raises(ClientError, match=\"invalid_query\"):\n        get_items(client, \" \")\n\n\ndef test_no_secret_logging():\n    secret = \"DEMO-SECRET\"\n    def handle(request):\n        raise httpx.ConnectError(\"Do not expose \" + secret, request=request)\n    with httpx.Client(base_url=\"https://fixture.invalid\", transport=httpx.MockTransport(handle),\n                      headers={\"Authorization\": \"Bearer \" + secret}) as client:\n        with pytest.raises(ClientError) as captured:\n            get_items(client, \"rag\")\n    report = json.dumps([asdict(item) for item in captured.value.trace])\n    assert secret not in report and secret not in str(captured.value)\n\n\ndef test_redirect_not_followed():\n    def handle(request):\n        return httpx.Response(302, headers={\"Location\": \"https://other.invalid\"})\n    with httpx.Client(base_url=\"https://fixture.invalid\", transport=httpx.MockTransport(handle)) as client:\n        with pytest.raises(ClientError) as error:\n            get_items(client, \"rag\")\n    assert error.value.category == \"unexpected_http\" and len(error.value.trace) == 1\n\n\ndef test_real_loopback_http():\n    class Handler(BaseHTTPRequestHandler):\n        def do_GET(self):\n            assert self.path == \"/items?q=rag\"\n            assert self.headers[\"Accept\"] == \"application/json\"\n            body = json.dumps(ITEMS).encode()\n            self.send_response(200)\n            self.send_header(\"Content-Type\", \"application/json\")\n            self.send_header(\"Content-Length\", str(len(body)))\n            self.end_headers()\n            self.wfile.write(body)\n\n        def log_message(self, *_args):\n            pass\n\n    with ThreadingHTTPServer((\"127.0.0.1\", 0), Handler) as server:\n        thread = Thread(target=server.serve_forever, daemon=True)\n        thread.start()\n        try:\n            with httpx.Client(base_url=f\"http://127.0.0.1:{server.server_port}\", timeout=2, trust_env=False) as client:\n                records, trace = get_items(client, \"rag\")\n            assert [to_json(item) for item in records] == ITEMS and trace[0].status == 200\n",
      "highlight": [
        [
          134,
          140
        ]
      ],
      "goal": "Start the local server on a free port",
      "mentor": [
        "The handler can now serve an actual request. Bind only to loopback using port zero, start a background server thread and call it through HTTPX’s real transport."
      ],
      "check": "Why request port zero?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:70"
    },
    {
      "id": 71,
      "title": "Shut down the real test server",
      "phase": "Test and verify",
      "path": "tests/test_http_client.py",
      "snapshot": "import json\nfrom dataclasses import asdict\nfrom http.server import BaseHTTPRequestHandler, ThreadingHTTPServer\nfrom threading import Event, Thread\n\nimport httpx\nimport pytest\nfrom source_catalog.records import parse_record, to_json\n\nfrom http_json_client.client import ClientError, echo_item, get_items, request_json\nfrom http_json_client.fixture import ITEMS, make_transport\n\n\ndef fixture_client(case=\"ok\", **kwargs):\n    return httpx.Client(base_url=\"https://fixture.invalid\", transport=make_transport(case),\n                        timeout=0.25, trust_env=False, **kwargs)\n\n\ndef test_get_records():\n    with fixture_client() as client:\n        records, trace = get_items(client, \"rag\")\n    assert [to_json(item) for item in records] == ITEMS\n    assert trace[0].method == \"GET\" and trace[0].status == 200\n    assert trace[0].elapsed_ms >= 0\n\n\ndef test_method_query_and_header():\n    def handle(request):\n        assert request.method == \"GET\"\n        assert request.url.path == \"/items\"\n        assert request.url.params[\"q\"] == \"rag & tools\"\n        assert request.headers[\"accept\"] == \"application/json\"\n        assert request.content == b\"\"\n        return httpx.Response(200, json=[])\n    with httpx.Client(base_url=\"https://fixture.invalid\", transport=httpx.MockTransport(handle)) as client:\n        assert get_items(client, \"rag & tools\")[0] == []\n\n\ndef test_post_body_and_status():\n    def handle(request):\n        assert request.method == \"POST\" and request.url.path == \"/echo\"\n        assert request.headers[\"content-type\"] == \"application/json\"\n        assert json.loads(request.content) == ITEMS[0]\n        return httpx.Response(201, json=ITEMS[0])\n    with httpx.Client(base_url=\"https://fixture.invalid\", transport=httpx.MockTransport(handle)) as client:\n        item, trace = echo_item(client, parse_record(ITEMS[0]))\n    assert to_json(item) == ITEMS[0] and trace[0].status == 201\n\n\n@pytest.mark.parametrize(\"case,status\", [(\"rate\", 429), (\"transient\", 503)])\ndef test_safe_read_retry(case, status):\n    with fixture_client(case) as client:\n        records, trace = get_items(client, \"rag\")\n    assert len(records) == 2 and [entry.status for entry in trace] == [status, 200]\n\n\n@pytest.mark.parametrize(\"case,category,statuses\", [\n    (\"not-found\", \"client_http\", [404]),\n    (\"exhausted\", \"transient_http\", [503, 503]),\n    (\"timeout\", \"timeout\", [None, None]),\n    (\"transport\", \"transport_error\", [None]),\n    (\"malformed\", \"malformed_json\", [200]),\n    (\"invalid-records\", \"invalid_records\", [200]),\n    (\"wrong-content\", \"invalid_content_type\", [200]),\n])\ndef test_classified_failures(case, category, statuses):\n    with fixture_client(case) as client, pytest.raises(ClientError) as captured:\n        get_items(client, \"rag\")\n    assert captured.value.category == category\n    assert [entry.status for entry in captured.value.trace] == statuses\n\n\ndef test_post_never_retries():\n    with fixture_client(\"transient\") as client, pytest.raises(ClientError) as captured:\n        echo_item(client, parse_record(ITEMS[0]))\n    assert len(captured.value.trace) == 1\n    assert captured.value.trace[0].method == \"POST\"\n\n\n@pytest.mark.parametrize(\"attempts\", [0, 3, True])\ndef test_bad_attempt_count(attempts):\n    with fixture_client() as client, pytest.raises(ClientError) as captured:\n        get_items(client, \"rag\", attempts)\n    assert captured.value.category == \"invalid_retry_policy\" and not captured.value.trace\n\n\ndef test_post_retry_rejected_before_request():\n    with fixture_client() as client, pytest.raises(ClientError) as captured:\n        request_json(client, \"POST\", \"/echo\", max_attempts=2)\n    assert not captured.value.trace\n\n\ndef test_blank_query():\n    with fixture_client() as client, pytest.raises(ClientError, match=\"invalid_query\"):\n        get_items(client, \" \")\n\n\ndef test_no_secret_logging():\n    secret = \"DEMO-SECRET\"\n    def handle(request):\n        raise httpx.ConnectError(\"Do not expose \" + secret, request=request)\n    with httpx.Client(base_url=\"https://fixture.invalid\", transport=httpx.MockTransport(handle),\n                      headers={\"Authorization\": \"Bearer \" + secret}) as client:\n        with pytest.raises(ClientError) as captured:\n            get_items(client, \"rag\")\n    report = json.dumps([asdict(item) for item in captured.value.trace])\n    assert secret not in report and secret not in str(captured.value)\n\n\ndef test_redirect_not_followed():\n    def handle(request):\n        return httpx.Response(302, headers={\"Location\": \"https://other.invalid\"})\n    with httpx.Client(base_url=\"https://fixture.invalid\", transport=httpx.MockTransport(handle)) as client:\n        with pytest.raises(ClientError) as error:\n            get_items(client, \"rag\")\n    assert error.value.category == \"unexpected_http\" and len(error.value.trace) == 1\n\n\ndef test_real_loopback_http():\n    class Handler(BaseHTTPRequestHandler):\n        def do_GET(self):\n            assert self.path == \"/items?q=rag\"\n            assert self.headers[\"Accept\"] == \"application/json\"\n            body = json.dumps(ITEMS).encode()\n            self.send_response(200)\n            self.send_header(\"Content-Type\", \"application/json\")\n            self.send_header(\"Content-Length\", str(len(body)))\n            self.end_headers()\n            self.wfile.write(body)\n\n        def log_message(self, *_args):\n            pass\n\n    with ThreadingHTTPServer((\"127.0.0.1\", 0), Handler) as server:\n        thread = Thread(target=server.serve_forever, daemon=True)\n        thread.start()\n        try:\n            with httpx.Client(base_url=f\"http://127.0.0.1:{server.server_port}\", timeout=2, trust_env=False) as client:\n                records, trace = get_items(client, \"rag\")\n            assert [to_json(item) for item in records] == ITEMS and trace[0].status == 200\n        finally:\n            server.shutdown()\n            thread.join()\n",
      "highlight": [
        [
          141,
          143
        ]
      ],
      "goal": "Shut down the real test server",
      "mentor": [
        "The real socket response has been received and validated. Stop the server in a finally block and join its background thread so tests leave no running server."
      ],
      "check": "Why use finally for cleanup?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:71"
    },
    {
      "id": 72,
      "title": "Create a delayed localhost response",
      "phase": "Test and verify",
      "path": "tests/test_http_client.py",
      "snapshot": "import json\nfrom dataclasses import asdict\nfrom http.server import BaseHTTPRequestHandler, ThreadingHTTPServer\nfrom threading import Event, Thread\n\nimport httpx\nimport pytest\nfrom source_catalog.records import parse_record, to_json\n\nfrom http_json_client.client import ClientError, echo_item, get_items, request_json\nfrom http_json_client.fixture import ITEMS, make_transport\n\n\ndef fixture_client(case=\"ok\", **kwargs):\n    return httpx.Client(base_url=\"https://fixture.invalid\", transport=make_transport(case),\n                        timeout=0.25, trust_env=False, **kwargs)\n\n\ndef test_get_records():\n    with fixture_client() as client:\n        records, trace = get_items(client, \"rag\")\n    assert [to_json(item) for item in records] == ITEMS\n    assert trace[0].method == \"GET\" and trace[0].status == 200\n    assert trace[0].elapsed_ms >= 0\n\n\ndef test_method_query_and_header():\n    def handle(request):\n        assert request.method == \"GET\"\n        assert request.url.path == \"/items\"\n        assert request.url.params[\"q\"] == \"rag & tools\"\n        assert request.headers[\"accept\"] == \"application/json\"\n        assert request.content == b\"\"\n        return httpx.Response(200, json=[])\n    with httpx.Client(base_url=\"https://fixture.invalid\", transport=httpx.MockTransport(handle)) as client:\n        assert get_items(client, \"rag & tools\")[0] == []\n\n\ndef test_post_body_and_status():\n    def handle(request):\n        assert request.method == \"POST\" and request.url.path == \"/echo\"\n        assert request.headers[\"content-type\"] == \"application/json\"\n        assert json.loads(request.content) == ITEMS[0]\n        return httpx.Response(201, json=ITEMS[0])\n    with httpx.Client(base_url=\"https://fixture.invalid\", transport=httpx.MockTransport(handle)) as client:\n        item, trace = echo_item(client, parse_record(ITEMS[0]))\n    assert to_json(item) == ITEMS[0] and trace[0].status == 201\n\n\n@pytest.mark.parametrize(\"case,status\", [(\"rate\", 429), (\"transient\", 503)])\ndef test_safe_read_retry(case, status):\n    with fixture_client(case) as client:\n        records, trace = get_items(client, \"rag\")\n    assert len(records) == 2 and [entry.status for entry in trace] == [status, 200]\n\n\n@pytest.mark.parametrize(\"case,category,statuses\", [\n    (\"not-found\", \"client_http\", [404]),\n    (\"exhausted\", \"transient_http\", [503, 503]),\n    (\"timeout\", \"timeout\", [None, None]),\n    (\"transport\", \"transport_error\", [None]),\n    (\"malformed\", \"malformed_json\", [200]),\n    (\"invalid-records\", \"invalid_records\", [200]),\n    (\"wrong-content\", \"invalid_content_type\", [200]),\n])\ndef test_classified_failures(case, category, statuses):\n    with fixture_client(case) as client, pytest.raises(ClientError) as captured:\n        get_items(client, \"rag\")\n    assert captured.value.category == category\n    assert [entry.status for entry in captured.value.trace] == statuses\n\n\ndef test_post_never_retries():\n    with fixture_client(\"transient\") as client, pytest.raises(ClientError) as captured:\n        echo_item(client, parse_record(ITEMS[0]))\n    assert len(captured.value.trace) == 1\n    assert captured.value.trace[0].method == \"POST\"\n\n\n@pytest.mark.parametrize(\"attempts\", [0, 3, True])\ndef test_bad_attempt_count(attempts):\n    with fixture_client() as client, pytest.raises(ClientError) as captured:\n        get_items(client, \"rag\", attempts)\n    assert captured.value.category == \"invalid_retry_policy\" and not captured.value.trace\n\n\ndef test_post_retry_rejected_before_request():\n    with fixture_client() as client, pytest.raises(ClientError) as captured:\n        request_json(client, \"POST\", \"/echo\", max_attempts=2)\n    assert not captured.value.trace\n\n\ndef test_blank_query():\n    with fixture_client() as client, pytest.raises(ClientError, match=\"invalid_query\"):\n        get_items(client, \" \")\n\n\ndef test_no_secret_logging():\n    secret = \"DEMO-SECRET\"\n    def handle(request):\n        raise httpx.ConnectError(\"Do not expose \" + secret, request=request)\n    with httpx.Client(base_url=\"https://fixture.invalid\", transport=httpx.MockTransport(handle),\n                      headers={\"Authorization\": \"Bearer \" + secret}) as client:\n        with pytest.raises(ClientError) as captured:\n            get_items(client, \"rag\")\n    report = json.dumps([asdict(item) for item in captured.value.trace])\n    assert secret not in report and secret not in str(captured.value)\n\n\ndef test_redirect_not_followed():\n    def handle(request):\n        return httpx.Response(302, headers={\"Location\": \"https://other.invalid\"})\n    with httpx.Client(base_url=\"https://fixture.invalid\", transport=httpx.MockTransport(handle)) as client:\n        with pytest.raises(ClientError) as error:\n            get_items(client, \"rag\")\n    assert error.value.category == \"unexpected_http\" and len(error.value.trace) == 1\n\n\ndef test_real_loopback_http():\n    class Handler(BaseHTTPRequestHandler):\n        def do_GET(self):\n            assert self.path == \"/items?q=rag\"\n            assert self.headers[\"Accept\"] == \"application/json\"\n            body = json.dumps(ITEMS).encode()\n            self.send_response(200)\n            self.send_header(\"Content-Type\", \"application/json\")\n            self.send_header(\"Content-Length\", str(len(body)))\n            self.end_headers()\n            self.wfile.write(body)\n\n        def log_message(self, *_args):\n            pass\n\n    with ThreadingHTTPServer((\"127.0.0.1\", 0), Handler) as server:\n        thread = Thread(target=server.serve_forever, daemon=True)\n        thread.start()\n        try:\n            with httpx.Client(base_url=f\"http://127.0.0.1:{server.server_port}\", timeout=2, trust_env=False) as client:\n                records, trace = get_items(client, \"rag\")\n            assert [to_json(item) for item in records] == ITEMS and trace[0].status == 200\n        finally:\n            server.shutdown()\n            thread.join()\n\ndef test_real_loopback_timeout():\n    release = Event()\n\n    class SlowHandler(BaseHTTPRequestHandler):\n        def do_GET(self):\n            release.wait(timeout=2)\n",
      "highlight": [
        [
          145,
          150
        ]
      ],
      "goal": "Create a delayed localhost response",
      "mentor": [
        "To verify a real timeout rather than only a synthetic exception, define a loopback handler that waits for a release signal instead of returning response data immediately."
      ],
      "check": "What does a threading Event do?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:72"
    },
    {
      "id": 73,
      "title": "Trigger a real HTTPX read timeout",
      "phase": "Test and verify",
      "path": "tests/test_http_client.py",
      "snapshot": "import json\nfrom dataclasses import asdict\nfrom http.server import BaseHTTPRequestHandler, ThreadingHTTPServer\nfrom threading import Event, Thread\n\nimport httpx\nimport pytest\nfrom source_catalog.records import parse_record, to_json\n\nfrom http_json_client.client import ClientError, echo_item, get_items, request_json\nfrom http_json_client.fixture import ITEMS, make_transport\n\n\ndef fixture_client(case=\"ok\", **kwargs):\n    return httpx.Client(base_url=\"https://fixture.invalid\", transport=make_transport(case),\n                        timeout=0.25, trust_env=False, **kwargs)\n\n\ndef test_get_records():\n    with fixture_client() as client:\n        records, trace = get_items(client, \"rag\")\n    assert [to_json(item) for item in records] == ITEMS\n    assert trace[0].method == \"GET\" and trace[0].status == 200\n    assert trace[0].elapsed_ms >= 0\n\n\ndef test_method_query_and_header():\n    def handle(request):\n        assert request.method == \"GET\"\n        assert request.url.path == \"/items\"\n        assert request.url.params[\"q\"] == \"rag & tools\"\n        assert request.headers[\"accept\"] == \"application/json\"\n        assert request.content == b\"\"\n        return httpx.Response(200, json=[])\n    with httpx.Client(base_url=\"https://fixture.invalid\", transport=httpx.MockTransport(handle)) as client:\n        assert get_items(client, \"rag & tools\")[0] == []\n\n\ndef test_post_body_and_status():\n    def handle(request):\n        assert request.method == \"POST\" and request.url.path == \"/echo\"\n        assert request.headers[\"content-type\"] == \"application/json\"\n        assert json.loads(request.content) == ITEMS[0]\n        return httpx.Response(201, json=ITEMS[0])\n    with httpx.Client(base_url=\"https://fixture.invalid\", transport=httpx.MockTransport(handle)) as client:\n        item, trace = echo_item(client, parse_record(ITEMS[0]))\n    assert to_json(item) == ITEMS[0] and trace[0].status == 201\n\n\n@pytest.mark.parametrize(\"case,status\", [(\"rate\", 429), (\"transient\", 503)])\ndef test_safe_read_retry(case, status):\n    with fixture_client(case) as client:\n        records, trace = get_items(client, \"rag\")\n    assert len(records) == 2 and [entry.status for entry in trace] == [status, 200]\n\n\n@pytest.mark.parametrize(\"case,category,statuses\", [\n    (\"not-found\", \"client_http\", [404]),\n    (\"exhausted\", \"transient_http\", [503, 503]),\n    (\"timeout\", \"timeout\", [None, None]),\n    (\"transport\", \"transport_error\", [None]),\n    (\"malformed\", \"malformed_json\", [200]),\n    (\"invalid-records\", \"invalid_records\", [200]),\n    (\"wrong-content\", \"invalid_content_type\", [200]),\n])\ndef test_classified_failures(case, category, statuses):\n    with fixture_client(case) as client, pytest.raises(ClientError) as captured:\n        get_items(client, \"rag\")\n    assert captured.value.category == category\n    assert [entry.status for entry in captured.value.trace] == statuses\n\n\ndef test_post_never_retries():\n    with fixture_client(\"transient\") as client, pytest.raises(ClientError) as captured:\n        echo_item(client, parse_record(ITEMS[0]))\n    assert len(captured.value.trace) == 1\n    assert captured.value.trace[0].method == \"POST\"\n\n\n@pytest.mark.parametrize(\"attempts\", [0, 3, True])\ndef test_bad_attempt_count(attempts):\n    with fixture_client() as client, pytest.raises(ClientError) as captured:\n        get_items(client, \"rag\", attempts)\n    assert captured.value.category == \"invalid_retry_policy\" and not captured.value.trace\n\n\ndef test_post_retry_rejected_before_request():\n    with fixture_client() as client, pytest.raises(ClientError) as captured:\n        request_json(client, \"POST\", \"/echo\", max_attempts=2)\n    assert not captured.value.trace\n\n\ndef test_blank_query():\n    with fixture_client() as client, pytest.raises(ClientError, match=\"invalid_query\"):\n        get_items(client, \" \")\n\n\ndef test_no_secret_logging():\n    secret = \"DEMO-SECRET\"\n    def handle(request):\n        raise httpx.ConnectError(\"Do not expose \" + secret, request=request)\n    with httpx.Client(base_url=\"https://fixture.invalid\", transport=httpx.MockTransport(handle),\n                      headers={\"Authorization\": \"Bearer \" + secret}) as client:\n        with pytest.raises(ClientError) as captured:\n            get_items(client, \"rag\")\n    report = json.dumps([asdict(item) for item in captured.value.trace])\n    assert secret not in report and secret not in str(captured.value)\n\n\ndef test_redirect_not_followed():\n    def handle(request):\n        return httpx.Response(302, headers={\"Location\": \"https://other.invalid\"})\n    with httpx.Client(base_url=\"https://fixture.invalid\", transport=httpx.MockTransport(handle)) as client:\n        with pytest.raises(ClientError) as error:\n            get_items(client, \"rag\")\n    assert error.value.category == \"unexpected_http\" and len(error.value.trace) == 1\n\n\ndef test_real_loopback_http():\n    class Handler(BaseHTTPRequestHandler):\n        def do_GET(self):\n            assert self.path == \"/items?q=rag\"\n            assert self.headers[\"Accept\"] == \"application/json\"\n            body = json.dumps(ITEMS).encode()\n            self.send_response(200)\n            self.send_header(\"Content-Type\", \"application/json\")\n            self.send_header(\"Content-Length\", str(len(body)))\n            self.end_headers()\n            self.wfile.write(body)\n\n        def log_message(self, *_args):\n            pass\n\n    with ThreadingHTTPServer((\"127.0.0.1\", 0), Handler) as server:\n        thread = Thread(target=server.serve_forever, daemon=True)\n        thread.start()\n        try:\n            with httpx.Client(base_url=f\"http://127.0.0.1:{server.server_port}\", timeout=2, trust_env=False) as client:\n                records, trace = get_items(client, \"rag\")\n            assert [to_json(item) for item in records] == ITEMS and trace[0].status == 200\n        finally:\n            server.shutdown()\n            thread.join()\n\ndef test_real_loopback_timeout():\n    release = Event()\n\n    class SlowHandler(BaseHTTPRequestHandler):\n        def do_GET(self):\n            release.wait(timeout=2)\n\n    with ThreadingHTTPServer((\"127.0.0.1\", 0), SlowHandler) as server:\n        thread = Thread(target=server.serve_forever, daemon=True)\n        thread.start()\n        try:\n            with httpx.Client(base_url=f\"http://127.0.0.1:{server.server_port}\", timeout=0.05, trust_env=False) as client:\n                with pytest.raises(ClientError) as error:\n                    get_items(client, \"rag\", max_attempts=1)\n",
      "highlight": [
        [
          152,
          158
        ]
      ],
      "goal": "Trigger a real HTTPX read timeout",
      "mentor": [
        "Run that delayed handler on an ephemeral loopback port. Set a short actual network timeout and call the production adapter with exactly one permitted GET attempt."
      ],
      "check": "How is this different from the mock timeout test?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:73"
    },
    {
      "id": 74,
      "title": "Verify the real timeout and release resources",
      "phase": "Test and verify",
      "path": "tests/test_http_client.py",
      "snapshot": "import json\nfrom dataclasses import asdict\nfrom http.server import BaseHTTPRequestHandler, ThreadingHTTPServer\nfrom threading import Event, Thread\n\nimport httpx\nimport pytest\nfrom source_catalog.records import parse_record, to_json\n\nfrom http_json_client.client import ClientError, echo_item, get_items, request_json\nfrom http_json_client.fixture import ITEMS, make_transport\n\n\ndef fixture_client(case=\"ok\", **kwargs):\n    return httpx.Client(base_url=\"https://fixture.invalid\", transport=make_transport(case),\n                        timeout=0.25, trust_env=False, **kwargs)\n\n\ndef test_get_records():\n    with fixture_client() as client:\n        records, trace = get_items(client, \"rag\")\n    assert [to_json(item) for item in records] == ITEMS\n    assert trace[0].method == \"GET\" and trace[0].status == 200\n    assert trace[0].elapsed_ms >= 0\n\n\ndef test_method_query_and_header():\n    def handle(request):\n        assert request.method == \"GET\"\n        assert request.url.path == \"/items\"\n        assert request.url.params[\"q\"] == \"rag & tools\"\n        assert request.headers[\"accept\"] == \"application/json\"\n        assert request.content == b\"\"\n        return httpx.Response(200, json=[])\n    with httpx.Client(base_url=\"https://fixture.invalid\", transport=httpx.MockTransport(handle)) as client:\n        assert get_items(client, \"rag & tools\")[0] == []\n\n\ndef test_post_body_and_status():\n    def handle(request):\n        assert request.method == \"POST\" and request.url.path == \"/echo\"\n        assert request.headers[\"content-type\"] == \"application/json\"\n        assert json.loads(request.content) == ITEMS[0]\n        return httpx.Response(201, json=ITEMS[0])\n    with httpx.Client(base_url=\"https://fixture.invalid\", transport=httpx.MockTransport(handle)) as client:\n        item, trace = echo_item(client, parse_record(ITEMS[0]))\n    assert to_json(item) == ITEMS[0] and trace[0].status == 201\n\n\n@pytest.mark.parametrize(\"case,status\", [(\"rate\", 429), (\"transient\", 503)])\ndef test_safe_read_retry(case, status):\n    with fixture_client(case) as client:\n        records, trace = get_items(client, \"rag\")\n    assert len(records) == 2 and [entry.status for entry in trace] == [status, 200]\n\n\n@pytest.mark.parametrize(\"case,category,statuses\", [\n    (\"not-found\", \"client_http\", [404]),\n    (\"exhausted\", \"transient_http\", [503, 503]),\n    (\"timeout\", \"timeout\", [None, None]),\n    (\"transport\", \"transport_error\", [None]),\n    (\"malformed\", \"malformed_json\", [200]),\n    (\"invalid-records\", \"invalid_records\", [200]),\n    (\"wrong-content\", \"invalid_content_type\", [200]),\n])\ndef test_classified_failures(case, category, statuses):\n    with fixture_client(case) as client, pytest.raises(ClientError) as captured:\n        get_items(client, \"rag\")\n    assert captured.value.category == category\n    assert [entry.status for entry in captured.value.trace] == statuses\n\n\ndef test_post_never_retries():\n    with fixture_client(\"transient\") as client, pytest.raises(ClientError) as captured:\n        echo_item(client, parse_record(ITEMS[0]))\n    assert len(captured.value.trace) == 1\n    assert captured.value.trace[0].method == \"POST\"\n\n\n@pytest.mark.parametrize(\"attempts\", [0, 3, True])\ndef test_bad_attempt_count(attempts):\n    with fixture_client() as client, pytest.raises(ClientError) as captured:\n        get_items(client, \"rag\", attempts)\n    assert captured.value.category == \"invalid_retry_policy\" and not captured.value.trace\n\n\ndef test_post_retry_rejected_before_request():\n    with fixture_client() as client, pytest.raises(ClientError) as captured:\n        request_json(client, \"POST\", \"/echo\", max_attempts=2)\n    assert not captured.value.trace\n\n\ndef test_blank_query():\n    with fixture_client() as client, pytest.raises(ClientError, match=\"invalid_query\"):\n        get_items(client, \" \")\n\n\ndef test_no_secret_logging():\n    secret = \"DEMO-SECRET\"\n    def handle(request):\n        raise httpx.ConnectError(\"Do not expose \" + secret, request=request)\n    with httpx.Client(base_url=\"https://fixture.invalid\", transport=httpx.MockTransport(handle),\n                      headers={\"Authorization\": \"Bearer \" + secret}) as client:\n        with pytest.raises(ClientError) as captured:\n            get_items(client, \"rag\")\n    report = json.dumps([asdict(item) for item in captured.value.trace])\n    assert secret not in report and secret not in str(captured.value)\n\n\ndef test_redirect_not_followed():\n    def handle(request):\n        return httpx.Response(302, headers={\"Location\": \"https://other.invalid\"})\n    with httpx.Client(base_url=\"https://fixture.invalid\", transport=httpx.MockTransport(handle)) as client:\n        with pytest.raises(ClientError) as error:\n            get_items(client, \"rag\")\n    assert error.value.category == \"unexpected_http\" and len(error.value.trace) == 1\n\n\ndef test_real_loopback_http():\n    class Handler(BaseHTTPRequestHandler):\n        def do_GET(self):\n            assert self.path == \"/items?q=rag\"\n            assert self.headers[\"Accept\"] == \"application/json\"\n            body = json.dumps(ITEMS).encode()\n            self.send_response(200)\n            self.send_header(\"Content-Type\", \"application/json\")\n            self.send_header(\"Content-Length\", str(len(body)))\n            self.end_headers()\n            self.wfile.write(body)\n\n        def log_message(self, *_args):\n            pass\n\n    with ThreadingHTTPServer((\"127.0.0.1\", 0), Handler) as server:\n        thread = Thread(target=server.serve_forever, daemon=True)\n        thread.start()\n        try:\n            with httpx.Client(base_url=f\"http://127.0.0.1:{server.server_port}\", timeout=2, trust_env=False) as client:\n                records, trace = get_items(client, \"rag\")\n            assert [to_json(item) for item in records] == ITEMS and trace[0].status == 200\n        finally:\n            server.shutdown()\n            thread.join()\n\ndef test_real_loopback_timeout():\n    release = Event()\n\n    class SlowHandler(BaseHTTPRequestHandler):\n        def do_GET(self):\n            release.wait(timeout=2)\n\n    with ThreadingHTTPServer((\"127.0.0.1\", 0), SlowHandler) as server:\n        thread = Thread(target=server.serve_forever, daemon=True)\n        thread.start()\n        try:\n            with httpx.Client(base_url=f\"http://127.0.0.1:{server.server_port}\", timeout=0.05, trust_env=False) as client:\n                with pytest.raises(ClientError) as error:\n                    get_items(client, \"rag\", max_attempts=1)\n            assert error.value.category == \"timeout\"\n            assert len(error.value.trace) == 1 and error.value.trace[0].status is None\n        finally:\n            release.set()\n            server.shutdown()\n            thread.join()\n",
      "highlight": [
        [
          159,
          164
        ]
      ],
      "goal": "Verify the real timeout and release resources",
      "mentor": [
        "Confirm that the actual connection timeout has a missing status and exactly one attempt. Release the delayed handler and shut down the server regardless of test outcome."
      ],
      "check": "Why is the timeout status None rather than 408?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:74"
    },
    {
      "id": 75,
      "title": "Resolve the dependency lock",
      "phase": "Test and verify",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Resolve the dependency lock",
      "mentor": [
        "All source and tests are authored. Resolve the pinned HTTPX package, previous local source and pytest dependency graph in the generated lockfile for reproducible installations."
      ],
      "check": "What does uv.lock preserve?",
      "links": [],
      "command": "uv lock --python 3.12",
      "output": "Verified: resolved 14 packages.",
      "focus": null,
      "eventId": "step:75"
    },
    {
      "id": 76,
      "title": "Install the locked environment",
      "phase": "Test and verify",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Install the locked environment",
      "mentor": [
        "The lockfile records the tested dependency graph. Install exactly that resolved environment so the CLI uses the real prior source catalog and the pinned HTTPX library."
      ],
      "check": "What does --locked require?",
      "links": [],
      "command": "uv sync --locked --python 3.12",
      "output": "Verified: installed http-json-client, source-catalog, HTTPX and pytest.",
      "focus": null,
      "eventId": "step:76"
    },
    {
      "id": 77,
      "title": "Read two typed records",
      "phase": "Test and verify",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Read two typed records",
      "mentor": [
        "Start by running GET with the documented rag query. Observe two validated records, the actual status and measured attempt trace, with no external service contact."
      ],
      "check": "What response status represents this successful GET?",
      "links": [],
      "command": "uv run --locked http-json --query rag",
      "output": "{\n  \"mode\": \"LOCAL HTTP FIXTURE\",\n  \"data\": [\n    {\n      \"id\": \"E1\",\n      \"title\": \"Retrieval basics\",\n      \"tags\": [\n        \"rag\"\n      ],\n      \"url\": null\n    },\n    {\n      \"id\": \"E2\",\n      \"title\": \"Grounded answers\",\n      \"tags\": [\n        \"rag\"\n      ],\n      \"url\": null\n    }\n  ],\n  \"trace\": [\n    {\n      \"method\": \"GET\",\n      \"status\": 200,\n      \"elapsed_ms\": 0.82,\n      \"outcome\": \"success\"\n    }\n  ]\n}\nExit 0\nElapsed milliseconds are measured sample values; timings vary.",
      "focus": null,
      "eventId": "step:77"
    },
    {
      "id": 78,
      "title": "Send a POST JSON body",
      "phase": "Test and verify",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Send a POST JSON body",
      "mentor": [
        "Next choose the POST echo path. The fixture receives an actual JSON request body and returns a created-style status with a validated representation of the item."
      ],
      "check": "Which method sends the echo body?",
      "links": [],
      "command": "uv run --locked http-json --post",
      "output": "{\n  \"mode\": \"LOCAL HTTP FIXTURE\",\n  \"data\": {\n    \"id\": \"E1\",\n    \"title\": \"Retrieval basics\",\n    \"tags\": [\n      \"rag\"\n    ],\n    \"url\": null\n  },\n  \"trace\": [\n    {\n      \"method\": \"POST\",\n      \"status\": 201,\n      \"elapsed_ms\": 0.782,\n      \"outcome\": \"success\"\n    }\n  ]\n}\nExit 0\nElapsed milliseconds are measured sample values; timings vary.",
      "focus": null,
      "eventId": "step:78"
    },
    {
      "id": 79,
      "title": "Recover from rate limiting",
      "phase": "Test and verify",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Recover from rate limiting",
      "mentor": [
        "Now select the rate-limit fixture. The first request returns 429, and the bounded safe-read policy tries once again before displaying the successfully validated result."
      ],
      "check": "What is the actual status sequence?",
      "links": [],
      "command": "uv run --locked http-json --case rate",
      "output": "{\n  \"mode\": \"LOCAL HTTP FIXTURE\",\n  \"data\": [\n    {\n      \"id\": \"E1\",\n      \"title\": \"Retrieval basics\",\n      \"tags\": [\n        \"rag\"\n      ],\n      \"url\": null\n    },\n    {\n      \"id\": \"E2\",\n      \"title\": \"Grounded answers\",\n      \"tags\": [\n        \"rag\"\n      ],\n      \"url\": null\n    }\n  ],\n  \"trace\": [\n    {\n      \"method\": \"GET\",\n      \"status\": 429,\n      \"elapsed_ms\": 0.54,\n      \"outcome\": \"transient_http\"\n    },\n    {\n      \"method\": \"GET\",\n      \"status\": 200,\n      \"elapsed_ms\": 0.217,\n      \"outcome\": \"success\"\n    }\n  ]\n}\nExit 0\nElapsed milliseconds are measured sample values; timings vary.",
      "focus": null,
      "eventId": "step:79"
    },
    {
      "id": 80,
      "title": "Recover from unavailability",
      "phase": "Test and verify",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Recover from unavailability",
      "mentor": [
        "Compare a temporary service-unavailable response with the rate-limit case. The first attempt returns 503 and the second succeeds, preserving both measured attempts in the report."
      ],
      "check": "How many attempts are allowed for the default GET?",
      "links": [],
      "command": "uv run --locked http-json --case transient",
      "output": "{\n  \"mode\": \"LOCAL HTTP FIXTURE\",\n  \"data\": [\n    {\n      \"id\": \"E1\",\n      \"title\": \"Retrieval basics\",\n      \"tags\": [\n        \"rag\"\n      ],\n      \"url\": null\n    },\n    {\n      \"id\": \"E2\",\n      \"title\": \"Grounded answers\",\n      \"tags\": [\n        \"rag\"\n      ],\n      \"url\": null\n    }\n  ],\n  \"trace\": [\n    {\n      \"method\": \"GET\",\n      \"status\": 503,\n      \"elapsed_ms\": 0.717,\n      \"outcome\": \"transient_http\"\n    },\n    {\n      \"method\": \"GET\",\n      \"status\": 200,\n      \"elapsed_ms\": 0.351,\n      \"outcome\": \"success\"\n    }\n  ]\n}\nExit 0\nElapsed milliseconds are measured sample values; timings vary.",
      "focus": null,
      "eventId": "step:80"
    },
    {
      "id": 81,
      "title": "Stop on ordinary client failure",
      "phase": "Test and verify",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Stop on ordinary client failure",
      "mentor": [
        "An ordinary 404 should be classified without automatic retry. Run the not-found fixture and inspect the single status and sanitized error category instead of application data."
      ],
      "check": "Why avoid automatic retry on 404?",
      "links": [],
      "command": "uv run --locked http-json --case not-found",
      "output": "{\n  \"mode\": \"LOCAL HTTP FIXTURE\",\n  \"error\": \"client_http\",\n  \"trace\": [\n    {\n      \"method\": \"GET\",\n      \"status\": 404,\n      \"elapsed_ms\": 0.481,\n      \"outcome\": \"client_http\"\n    }\n  ]\n}\nExit 1\nElapsed milliseconds are measured sample values; timings vary.",
      "focus": null,
      "eventId": "step:81"
    },
    {
      "id": 82,
      "title": "Stop after retry exhaustion",
      "phase": "Test and verify",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Stop after retry exhaustion",
      "mentor": [
        "A retry cannot guarantee success. Run a fixture that remains unavailable for both attempts and observe the controlled error with two statuses rather than an endless loop."
      ],
      "check": "When does retry exhaustion occur?",
      "links": [],
      "command": "uv run --locked http-json --case exhausted",
      "output": "{\n  \"mode\": \"LOCAL HTTP FIXTURE\",\n  \"error\": \"transient_http\",\n  \"trace\": [\n    {\n      \"method\": \"GET\",\n      \"status\": 503,\n      \"elapsed_ms\": 0.621,\n      \"outcome\": \"transient_http\"\n    },\n    {\n      \"method\": \"GET\",\n      \"status\": 503,\n      \"elapsed_ms\": 0.233,\n      \"outcome\": \"transient_http\"\n    }\n  ]\n}\nExit 1\nElapsed milliseconds are measured sample values; timings vary.",
      "focus": null,
      "eventId": "step:82"
    },
    {
      "id": 83,
      "title": "Classify a timeout",
      "phase": "Test and verify",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Classify a timeout",
      "mentor": [
        "Choose the synthetic timeout fixture to inspect the exception-handling path. Unlike HTTP error statuses, each attempt lacks a status because no response was made available."
      ],
      "check": "Why does the trace show null status?",
      "links": [],
      "command": "uv run --locked http-json --case timeout",
      "output": "{\n  \"mode\": \"LOCAL HTTP FIXTURE\",\n  \"error\": \"timeout\",\n  \"trace\": [\n    {\n      \"method\": \"GET\",\n      \"status\": null,\n      \"elapsed_ms\": 0.215,\n      \"outcome\": \"timeout\"\n    },\n    {\n      \"method\": \"GET\",\n      \"status\": null,\n      \"elapsed_ms\": 0.115,\n      \"outcome\": \"timeout\"\n    }\n  ]\n}\nExit 1\nElapsed milliseconds are measured sample values; timings vary.",
      "focus": null,
      "eventId": "step:83"
    },
    {
      "id": 84,
      "title": "Reject malformed JSON",
      "phase": "Test and verify",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Reject malformed JSON",
      "mentor": [
        "A server can return success with broken content. Run the malformed fixture, observe the actual status 200, and confirm the JSON parser classifies the content failure."
      ],
      "check": "Why is the attempt not retried on malformed JSON?",
      "links": [],
      "command": "uv run --locked http-json --case malformed",
      "output": "{\n  \"mode\": \"LOCAL HTTP FIXTURE\",\n  \"error\": \"malformed_json\",\n  \"trace\": [\n    {\n      \"method\": \"GET\",\n      \"status\": 200,\n      \"elapsed_ms\": 0.529,\n      \"outcome\": \"malformed_json\"\n    }\n  ]\n}\nExit 1\nElapsed milliseconds are measured sample values; timings vary.",
      "focus": null,
      "eventId": "step:84"
    },
    {
      "id": 85,
      "title": "Reject invalid typed data",
      "phase": "Test and verify",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Reject invalid typed data",
      "mentor": [
        "Finally select valid JSON with missing record fields. The HTTP and JSON stages may succeed, but the previous typed-record validator rejects the actual data contract."
      ],
      "check": "What does invalid_records mean?",
      "links": [],
      "command": "uv run --locked http-json --case invalid-records",
      "output": "{\n  \"mode\": \"LOCAL HTTP FIXTURE\",\n  \"error\": \"invalid_records\",\n  \"trace\": [\n    {\n      \"method\": \"GET\",\n      \"status\": 200,\n      \"elapsed_ms\": 0.734,\n      \"outcome\": \"success\"\n    }\n  ]\n}\nExit 1\nElapsed milliseconds are measured sample values; timings vary.",
      "focus": null,
      "eventId": "step:85"
    },
    {
      "id": 86,
      "title": "Run the actual automated tests",
      "phase": "Test and verify",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Run the actual automated tests",
      "mentor": [
        "The example outputs cover selected scenarios. Run the full suite to exercise actual request headers and bodies, retry policy, secret redaction, typed records and real local sockets."
      ],
      "check": "Which tests exercise actual network behavior?",
      "links": [],
      "command": "uv run --locked pytest -q",
      "output": "...................... [100%]\n22 passed (duration varies)",
      "focus": null,
      "eventId": "step:86"
    },
    {
      "id": 87,
      "title": "Inspect the final package files",
      "phase": "Test and verify",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the final package files",
      "mentor": [
        "The tests passed. Inspect the authored package files to confirm the HTTP adapter, local transport, command interface and initializer match the file tree used in replay."
      ],
      "check": "What does -type f select?",
      "links": [],
      "command": "find src/http_json_client -maxdepth 1 -type f",
      "output": "Expected (order may vary):\nsrc/http_json_client/__init__.py\nsrc/http_json_client/client.py\nsrc/http_json_client/fixture.py\nsrc/http_json_client/cli.py",
      "focus": null,
      "eventId": "step:87"
    }
  ],
  "intro": {
    "id": 0,
    "title": "Introduction — build an HTTP and JSON API client",
    "phase": "Before you write code",
    "path": null,
    "snapshot": null,
    "highlight": [],
    "goal": "Send local GET and POST requests and return typed data or a classified failure with measured attempt trace.",
    "mentor": [
      "Build a tiny HTTPX client that sends GET /items?q=rag and POST /echo, validates JSON through the earlier typed-record package, and reports measured request traces. The local transport reproduces transient HTTP errors, timeouts and invalid bodies; real loopback tests exercise network success and timeout. No external service or credentials are used.",
      "Complete D01-M21 and D01-M22. Use Python 3.12, uv and Bash/Git Bash from the repository checkout. Reuse actual source-catalog 0.1.0 from the adjacent typed records project. HTTPX is a client library; HTTP is a protocol for exchanging requests and responses. MockTransport receives genuine HTTPX Request objects but returns local scripted Response objects without a network connection. Separate tests bind an actual server only on 127.0.0.1. Timeouts in the mock are synthetic; measured elapsed values vary. Browser playback is not a live Python terminal."
    ],
    "check": "Why check both the HTTP status and decoded data?",
    "links": [],
    "command": null,
    "output": null,
    "overview": {
      "headline": "HTTP and JSON API Client Fundamentals",
      "description": "Build a tiny HTTPX client that sends GET /items?q=rag and POST /echo, validates JSON through the earlier typed-record package, and reports measured request traces. The local transport reproduces transient HTTP errors, timeouts and invalid bodies; real loopback tests exercise network success and timeout. No external service or credentials are used.",
      "flow": [
        {
          "label": "User query or item",
          "detail": "GET query parameter or POST JSON body"
        },
        {
          "label": "HTTPX client",
          "detail": "Method, URL, Accept, timeout"
        },
        {
          "label": "Local transport or loopback",
          "detail": "Actual HTTPX status / response or exception"
        },
        {
          "label": "Validation and trace",
          "detail": "Typed data or classified error; bounded GET retry"
        }
      ],
      "examples": [
        {
          "request": "GET /items?q=rag",
          "status": "200",
          "body": "Two validated source records."
        },
        {
          "request": "POST /echo",
          "status": "201",
          "body": "Validated echoed JSON record."
        },
        {
          "request": "GET with first 503",
          "status": "503 → 200",
          "body": "One safe retry; two measured attempts."
        }
      ],
      "prerequisites": "Complete D01-M21 and D01-M22. Use Python 3.12, uv and Bash/Git Bash from the repository checkout. Reuse actual source-catalog 0.1.0 from the adjacent typed records project. HTTPX is a client library; HTTP is a protocol for exchanging requests and responses. MockTransport receives genuine HTTPX Request objects but returns local scripted Response objects without a network connection. Separate tests bind an actual server only on 127.0.0.1. Timeouts in the mock are synthetic; measured elapsed values vary. Browser playback is not a live Python terminal.",
      "roadmap": [
        "Reuse package tooling and the typed source catalog.",
        "Define a safe typed attempt trace and error contract.",
        "Construct requests, classify responses and bound safe GET retries.",
        "Inject deterministic HTTP fixtures and build a CLI.",
        "Test actual request objects, record validation and loopback HTTP/timeout."
      ],
      "concepts": [
        {
          "name": "URL",
          "description": "Address of an HTTP resource, including scheme, host, path and optional query."
        },
        {
          "name": "GET and POST",
          "description": "GET reads resources; POST submits data and can cause side effects."
        },
        {
          "name": "Headers and JSON",
          "description": "Headers specify representations; JSON encodes structured data."
        },
        {
          "name": "Status codes",
          "description": "2xx success, 4xx client errors and 5xx server errors."
        },
        {
          "name": "Timeout and bounded retry",
          "description": "Stop waiting after a configured network limit; retry only selected safe reads within a fixed cap."
        }
      ],
      "metadata": [
        [
          "Difficulty",
          "Beginner · AI 01 · D01-M23",
          "Learning-order position 6."
        ],
        [
          "Programming language",
          "Python 3.12",
          "Build the typed client adapter and CLI."
        ],
        [
          "HTTP client",
          "HTTPX 0.28.1",
          "Construct HTTP requests and read responses."
        ],
        [
          "Build tool",
          "uv 0.13.15 + setuptools 80.9.0",
          "Install locked packages and real earlier source."
        ],
        [
          "Protocol",
          "HTTP / JSON",
          "Teach methods, URLs, headers, status and data."
        ],
        [
          "Testing",
          "pytest 8.3.5",
          "Mock transport and real loopback server."
        ],
        [
          "Tools",
          "Bash / Git Bash",
          "Run and test the actual code."
        ],
        [
          "Infrastructure",
          "In-process fixture + loopback only",
          "No external API or credentials."
        ]
      ]
    }
  },
  "result": {
    "id": 88,
    "title": "Your finished HTTP and JSON client",
    "description": "Actual CLI fixture results. Measured elapsed milliseconds are sample values and vary; synthetic timeout responses test classification. The pytest suite separately uses real loopback networking.",
    "examples": [
      {
        "title": "Read two typed records",
        "url": "uv run --locked http-json --query rag",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\n  \"mode\": \"LOCAL HTTP FIXTURE\",\n  \"data\": [\n    {\n      \"id\": \"E1\",\n      \"title\": \"Retrieval basics\",\n      \"tags\": [\n        \"rag\"\n      ],\n      \"url\": null\n    },\n    {\n      \"id\": \"E2\",\n      \"title\": \"Grounded answers\",\n      \"tags\": [\n        \"rag\"\n      ],\n      \"url\": null\n    }\n  ],\n  \"trace\": [\n    {\n      \"method\": \"GET\",\n      \"status\": 200,\n      \"elapsed_ms\": 0.82,\n      \"outcome\": \"success\"\n    }\n  ]\n}",
        "bodyLabel": "stdout · local HTTP trace",
        "step": 77
      },
      {
        "title": "Send a POST JSON body",
        "url": "uv run --locked http-json --post",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\n  \"mode\": \"LOCAL HTTP FIXTURE\",\n  \"data\": {\n    \"id\": \"E1\",\n    \"title\": \"Retrieval basics\",\n    \"tags\": [\n      \"rag\"\n    ],\n    \"url\": null\n  },\n  \"trace\": [\n    {\n      \"method\": \"POST\",\n      \"status\": 201,\n      \"elapsed_ms\": 0.782,\n      \"outcome\": \"success\"\n    }\n  ]\n}",
        "bodyLabel": "stdout · local HTTP trace",
        "step": 78
      },
      {
        "title": "Recover from rate limiting",
        "url": "uv run --locked http-json --case rate",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\n  \"mode\": \"LOCAL HTTP FIXTURE\",\n  \"data\": [\n    {\n      \"id\": \"E1\",\n      \"title\": \"Retrieval basics\",\n      \"tags\": [\n        \"rag\"\n      ],\n      \"url\": null\n    },\n    {\n      \"id\": \"E2\",\n      \"title\": \"Grounded answers\",\n      \"tags\": [\n        \"rag\"\n      ],\n      \"url\": null\n    }\n  ],\n  \"trace\": [\n    {\n      \"method\": \"GET\",\n      \"status\": 429,\n      \"elapsed_ms\": 0.54,\n      \"outcome\": \"transient_http\"\n    },\n    {\n      \"method\": \"GET\",\n      \"status\": 200,\n      \"elapsed_ms\": 0.217,\n      \"outcome\": \"success\"\n    }\n  ]\n}",
        "bodyLabel": "stdout · local HTTP trace",
        "step": 79
      },
      {
        "title": "Recover from unavailability",
        "url": "uv run --locked http-json --case transient",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\n  \"mode\": \"LOCAL HTTP FIXTURE\",\n  \"data\": [\n    {\n      \"id\": \"E1\",\n      \"title\": \"Retrieval basics\",\n      \"tags\": [\n        \"rag\"\n      ],\n      \"url\": null\n    },\n    {\n      \"id\": \"E2\",\n      \"title\": \"Grounded answers\",\n      \"tags\": [\n        \"rag\"\n      ],\n      \"url\": null\n    }\n  ],\n  \"trace\": [\n    {\n      \"method\": \"GET\",\n      \"status\": 503,\n      \"elapsed_ms\": 0.717,\n      \"outcome\": \"transient_http\"\n    },\n    {\n      \"method\": \"GET\",\n      \"status\": 200,\n      \"elapsed_ms\": 0.351,\n      \"outcome\": \"success\"\n    }\n  ]\n}",
        "bodyLabel": "stdout · local HTTP trace",
        "step": 80
      },
      {
        "title": "Stop on ordinary client failure",
        "url": "uv run --locked http-json --case not-found",
        "method": "CLI",
        "status": "Exit 1",
        "body": "{\n  \"mode\": \"LOCAL HTTP FIXTURE\",\n  \"error\": \"client_http\",\n  \"trace\": [\n    {\n      \"method\": \"GET\",\n      \"status\": 404,\n      \"elapsed_ms\": 0.481,\n      \"outcome\": \"client_http\"\n    }\n  ]\n}",
        "bodyLabel": "stderr · classified error trace",
        "step": 81
      },
      {
        "title": "Stop after retry exhaustion",
        "url": "uv run --locked http-json --case exhausted",
        "method": "CLI",
        "status": "Exit 1",
        "body": "{\n  \"mode\": \"LOCAL HTTP FIXTURE\",\n  \"error\": \"transient_http\",\n  \"trace\": [\n    {\n      \"method\": \"GET\",\n      \"status\": 503,\n      \"elapsed_ms\": 0.621,\n      \"outcome\": \"transient_http\"\n    },\n    {\n      \"method\": \"GET\",\n      \"status\": 503,\n      \"elapsed_ms\": 0.233,\n      \"outcome\": \"transient_http\"\n    }\n  ]\n}",
        "bodyLabel": "stderr · classified error trace",
        "step": 82
      },
      {
        "title": "Classify a timeout",
        "url": "uv run --locked http-json --case timeout",
        "method": "CLI",
        "status": "Exit 1",
        "body": "{\n  \"mode\": \"LOCAL HTTP FIXTURE\",\n  \"error\": \"timeout\",\n  \"trace\": [\n    {\n      \"method\": \"GET\",\n      \"status\": null,\n      \"elapsed_ms\": 0.215,\n      \"outcome\": \"timeout\"\n    },\n    {\n      \"method\": \"GET\",\n      \"status\": null,\n      \"elapsed_ms\": 0.115,\n      \"outcome\": \"timeout\"\n    }\n  ]\n}",
        "bodyLabel": "stderr · classified error trace",
        "step": 83
      },
      {
        "title": "Reject malformed JSON",
        "url": "uv run --locked http-json --case malformed",
        "method": "CLI",
        "status": "Exit 1",
        "body": "{\n  \"mode\": \"LOCAL HTTP FIXTURE\",\n  \"error\": \"malformed_json\",\n  \"trace\": [\n    {\n      \"method\": \"GET\",\n      \"status\": 200,\n      \"elapsed_ms\": 0.529,\n      \"outcome\": \"malformed_json\"\n    }\n  ]\n}",
        "bodyLabel": "stderr · classified error trace",
        "step": 84
      },
      {
        "title": "Reject invalid typed data",
        "url": "uv run --locked http-json --case invalid-records",
        "method": "CLI",
        "status": "Exit 1",
        "body": "{\n  \"mode\": \"LOCAL HTTP FIXTURE\",\n  \"error\": \"invalid_records\",\n  \"trace\": [\n    {\n      \"method\": \"GET\",\n      \"status\": 200,\n      \"elapsed_ms\": 0.734,\n      \"outcome\": \"success\"\n    }\n  ]\n}",
        "bodyLabel": "stderr · classified error trace",
        "step": 85
      }
    ],
    "tests": {
      "command": "uv run --locked pytest -q",
      "total": 22,
      "failures": 0,
      "errors": 0,
      "result": "22 passed",
      "step": 86
    },
    "note": "HTTP status and JSON parsing may succeed even when typed records fail. The trace records transport/JSON outcomes, and invalid_records is the final application error. All 22 pytest cases passed, including real loopback GET and timeout. No external service call."
  },
  "review": {
    "id": 89,
    "title": "Learning and confidence checklist",
    "description": "Check only abilities you can explain or reproduce. This is a self-assessment, not measured mastery.",
    "items": [
      {
        "id": "query",
        "label": "I can distinguish a URL query from a JSON request body.",
        "step": 24
      },
      {
        "id": "trace",
        "label": "I can record method, status, elapsed time and outcome without sensitive details.",
        "step": 19
      },
      {
        "id": "policy",
        "label": "I can prevent POST retries and cap GET attempts.",
        "step": 23
      },
      {
        "id": "timeout",
        "label": "I can distinguish a timeout from an HTTP status code.",
        "step": 25
      },
      {
        "id": "transient",
        "label": "I can retry selected 429 or 503 GET failures only once.",
        "step": 27
      },
      {
        "id": "status",
        "label": "I can classify ordinary HTTP errors without retrying blindly.",
        "step": 28
      },
      {
        "id": "content",
        "label": "I can validate response Content-Type and JSON syntax.",
        "step": 30
      },
      {
        "id": "records",
        "label": "I can reuse an existing typed record validator.",
        "step": 31
      },
      {
        "id": "fixture",
        "label": "I can use a deterministic HTTPX transport fixture.",
        "step": 43
      },
      {
        "id": "headers",
        "label": "I can inspect actual HTTPX request headers and encoded query.",
        "step": 54
      },
      {
        "id": "secret",
        "label": "I can avoid exposing credentials in error reports.",
        "step": 66
      },
      {
        "id": "real",
        "label": "I can explain the difference between mock and real loopback HTTP.",
        "step": 70
      },
      {
        "id": "real-timeout",
        "label": "I can test an actual socket timeout without an external API.",
        "step": 73
      },
      {
        "id": "tests",
        "label": "I can run the automated tests.",
        "step": 86
      }
    ]
  }
};
