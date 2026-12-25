globalThis.MINI_PROJECT={
  "title": "Asynchronous I/O and Bounded Task Concurrency",
  "projectId": "ai-d01-m24-bounded-async-concurrency",
  "stack": [
    "Python 3.12",
    "asyncio",
    "uv",
    "pytest",
    "Local simulated I/O"
  ],
  "files": [
    "pyproject.toml",
    "src/async_lookup/__init__.py",
    "src/async_lookup/batch.py",
    "src/async_lookup/fixture.py",
    "src/async_lookup/cli.py",
    "tests/test_batch.py"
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
        "Start in the root of your cloned Mini Projects repository. Keeping the same directory structure lets uv locate the already implemented HTTP client and typed source packages."
      ],
      "check": "What does pwd report?",
      "links": [],
      "command": "pwd",
      "output": "Expected: path ending in Mini-Projects.",
      "focus": null,
      "eventId": "step:1"
    },
    {
      "id": 2,
      "title": "Create a separate project",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create a separate project",
      "mentor": [
        "With the repository root located, make a directory for the new lesson. Keep its source separate so the earlier projects remain intact and independently usable."
      ],
      "check": "Why use a separate project directory?",
      "links": [],
      "command": "mkdir -p ai-d01-m24-bounded-async-concurrency/project",
      "output": "Expected: directory created; no output on success.",
      "focus": null,
      "eventId": "step:2"
    },
    {
      "id": 3,
      "title": "Enter the source directory",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Enter the source directory",
      "mentor": [
        "The new directory now exists. Move into its project subdirectory so all subsequent relative paths, package commands and source edits affect only this mini-project."
      ],
      "check": "What does cd change?",
      "links": [],
      "command": "cd ai-d01-m24-bounded-async-concurrency/project",
      "output": "Expected: current directory is ai-d01-m24-bounded-async-concurrency/project.",
      "focus": null,
      "eventId": "step:3"
    },
    {
      "id": 4,
      "title": "Check Python",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Check Python",
      "mentor": [
        "Before authoring any code, confirm that the Python interpreter matches the earlier modular Python lesson. The package declares Python 3.12 so the environment is reproducible."
      ],
      "check": "Which Python series is required here?",
      "links": [],
      "command": "python --version",
      "output": "Verified environment: Python 3.12.16",
      "focus": null,
      "eventId": "step:4"
    },
    {
      "id": 5,
      "title": "Check uv",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Check uv",
      "mentor": [
        "The interpreter is ready. Next confirm uv is present because it resolves the dependency graph, creates an isolated environment and installs our previously verified local package."
      ],
      "check": "What does uv manage?",
      "links": [],
      "command": "uv --version",
      "output": "Verified environment: uv 0.13.15",
      "focus": null,
      "eventId": "step:5"
    },
    {
      "id": 6,
      "title": "Create the package folder",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the package folder",
      "mentor": [
        "Reuse the src layout from D01-M21 instead of writing another packaging tutorial. This directory will hold the new typed batch runner, asynchronous fixture and command entry point."
      ],
      "check": "What belongs in the src directory?",
      "links": [],
      "command": "mkdir -p src/async_lookup",
      "output": "Expected: directory created.",
      "focus": null,
      "eventId": "step:6"
    },
    {
      "id": 7,
      "title": "Create the test folder",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the test folder",
      "mentor": [
        "Keep tests separate from application code, as in the earlier Python projects. These files will verify both concurrency limits, cancellation and isolated failure cases."
      ],
      "check": "Why keep test files separate?",
      "links": [],
      "command": "mkdir -p tests",
      "output": "Expected: directory created.",
      "focus": null,
      "eventId": "step:7"
    },
    {
      "id": 8,
      "title": "Inspect the starting folders",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the starting folders",
      "mentor": [
        "The package and test directories are ready. List their names to confirm you are at the source root before adding the package metadata and source files."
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
        "Create the package metadata in the separate project directory. Reuse the earlier locked Python setup and actual HTTP and source record packages without changing them."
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
      "title": "Pin the package build backend",
      "phase": "Package foundations",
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
        "Reuse the earlier setuptools backend and explicitly pin its version. This makes the source installable through uv without introducing an unrelated asynchronous framework or service."
      ],
      "check": "Why pin the build backend?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:10"
    },
    {
      "id": 11,
      "title": "Declare the package and prior contracts",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"bounded-async-lookup\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"http-json-client==0.1.0\", \"source-catalog==0.1.0\"]\n",
      "highlight": [
        [
          5,
          9
        ]
      ],
      "goal": "Declare the package and prior contracts",
      "mentor": [
        "Give the project its own package identity and Python version range. Depend on the existing HTTP error and typed source record contracts rather than duplicating them."
      ],
      "check": "Which earlier contracts are reused?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:11"
    },
    {
      "id": 12,
      "title": "Register the command and source layout",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"bounded-async-lookup\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"http-json-client==0.1.0\", \"source-catalog==0.1.0\"]\n\n[project.scripts]\nasync-lookup = \"async_lookup.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n",
      "highlight": [
        [
          11,
          15
        ]
      ],
      "goal": "Register the command and source layout",
      "mentor": [
        "Register an installed command to launch the eventual asynchronous fixture. As in the modular Python project, package discovery starts under src instead of the repository root."
      ],
      "check": "What function is called by async-lookup?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:12"
    },
    {
      "id": 13,
      "title": "Resolve local packages and pin pytest",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"bounded-async-lookup\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"http-json-client==0.1.0\", \"source-catalog==0.1.0\"]\n\n[project.scripts]\nasync-lookup = \"async_lookup.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.uv.sources]\nhttp-json-client = { path = \"../../ai-d01-m23-http-json-api-client/project\" }\nsource-catalog = { path = \"../../ai-d01-m22-python-typed-records/project\" }\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]\n",
      "highlight": [
        [
          17,
          22
        ]
      ],
      "goal": "Resolve local packages and pin pytest",
      "mentor": [
        "Map both previous dependencies to their real adjacent source directories and pin pytest. No extra concurrency dependency is needed because asyncio is included in Python."
      ],
      "check": "Why is asyncio not listed as a dependency?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:13"
    },
    {
      "id": 14,
      "title": "Inspect package metadata",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect package metadata",
      "mentor": [
        "Read the saved configuration before implementation. Check the installed entry point, Python version, source package paths and test tool so subsequent commands target the right project."
      ],
      "check": "What does cat show here?",
      "links": [],
      "command": "cat pyproject.toml",
      "output": "Expected:\n[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"bounded-async-lookup\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"http-json-client==0.1.0\", \"source-catalog==0.1.0\"]\n\n[project.scripts]\nasync-lookup = \"async_lookup.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.uv.sources]\nhttp-json-client = { path = \"../../ai-d01-m23-http-json-api-client/project\" }\nsource-catalog = { path = \"../../ai-d01-m22-python-typed-records/project\" }\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]",
      "focus": null,
      "eventId": "step:14"
    },
    {
      "id": 15,
      "title": "Create src/async_lookup/__init__.py",
      "phase": "Package foundations",
      "path": "src/async_lookup/__init__.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create src/async_lookup/__init__.py",
      "mentor": [
        "Create the package initializer to identify the importable Python package. This file will expose its version without creating an event loop or scheduling any asynchronous work."
      ],
      "check": "Why create __init__.py before editing?",
      "links": [],
      "command": "touch src/async_lookup/__init__.py",
      "output": "Expected: empty src/async_lookup/__init__.py created.",
      "focus": null,
      "eventId": "file:src/async_lookup/__init__.py"
    },
    {
      "id": 16,
      "title": "Expose the package version",
      "phase": "Package foundations",
      "path": "src/async_lookup/__init__.py",
      "snapshot": "__version__ = \"0.1.0\"\n",
      "highlight": [
        [
          1,
          1
        ]
      ],
      "goal": "Expose the package version",
      "mentor": [
        "Set the release version to match the package metadata. Importing only the initializer has no side effects, so consumers may identify the interface without running anything."
      ],
      "check": "Does importing this initializer start a lookup?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:16"
    },
    {
      "id": 17,
      "title": "Create src/async_lookup/batch.py",
      "phase": "Typed lookups and bounds",
      "path": "src/async_lookup/batch.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create src/async_lookup/batch.py",
      "mentor": [
        "Create a module for validated requests, results and the batch runner. It will coordinate cooperative asynchronous I/O while every lookup retains its own stable input ID."
      ],
      "check": "Why create batch.py before editing?",
      "links": [],
      "command": "touch src/async_lookup/batch.py",
      "output": "Expected: empty src/async_lookup/batch.py created.",
      "focus": null,
      "eventId": "file:src/async_lookup/batch.py"
    },
    {
      "id": 18,
      "title": "Import concurrency and previous typed contracts",
      "phase": "Typed lookups and bounds",
      "path": "src/async_lookup/batch.py",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable, Sequence\nfrom dataclasses import dataclass\nfrom math import isfinite\nfrom typing import Literal\n\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n",
      "highlight": [
        [
          1,
          8
        ]
      ],
      "goal": "Import concurrency and previous typed contracts",
      "mentor": [
        "Import Python asyncio for cooperative waiting and scheduling, type annotations for the injected operation, and the actual previous source record and HTTP client error contracts."
      ],
      "check": "What is cooperative asynchronous I/O?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:18"
    },
    {
      "id": 19,
      "title": "Define one typed lookup request",
      "phase": "Typed lookups and bounds",
      "path": "src/async_lookup/batch.py",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable, Sequence\nfrom dataclasses import dataclass\nfrom math import isfinite\nfrom typing import Literal\n\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\n\n@dataclass(frozen=True)\nclass Lookup:\n    id: str\n    delay: float\n    timeout: float\n    scenario: Literal[\"ok\", \"fail\", \"retry\", \"always_retry\"] = \"ok\"\n",
      "highlight": [
        [
          11,
          16
        ]
      ],
      "goal": "Define one typed lookup request",
      "mentor": [
        "Define a frozen dataclass with a stable input ID, simulated delay, timeout and fixture scenario. Frozen records prevent accidental changes to identity while tasks are waiting."
      ],
      "check": "Why identify each lookup with an ID?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:19"
    },
    {
      "id": 20,
      "title": "Define one typed outcome",
      "phase": "Typed lookups and bounds",
      "path": "src/async_lookup/batch.py",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable, Sequence\nfrom dataclasses import dataclass\nfrom math import isfinite\nfrom typing import Literal\n\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\n\n@dataclass(frozen=True)\nclass Lookup:\n    id: str\n    delay: float\n    timeout: float\n    scenario: Literal[\"ok\", \"fail\", \"retry\", \"always_retry\"] = \"ok\"\n\n\n@dataclass(frozen=True)\nclass Result:\n    id: str\n    status: Literal[\"success\", \"error\", \"timeout\"]\n    attempts: int\n    value: SourceRecord | None = None\n    error: str | None = None\n",
      "highlight": [
        [
          19,
          25
        ]
      ],
      "goal": "Define one typed outcome",
      "mentor": [
        "Represent each finished lookup as a result, whether successful, failed or timed out. Retain the original ID, measured attempt count and either a record or error."
      ],
      "check": "Can a failed lookup still produce an outcome?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:20"
    },
    {
      "id": 21,
      "title": "Define the batch report and injected operation",
      "phase": "Typed lookups and bounds",
      "path": "src/async_lookup/batch.py",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable, Sequence\nfrom dataclasses import dataclass\nfrom math import isfinite\nfrom typing import Literal\n\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\n\n@dataclass(frozen=True)\nclass Lookup:\n    id: str\n    delay: float\n    timeout: float\n    scenario: Literal[\"ok\", \"fail\", \"retry\", \"always_retry\"] = \"ok\"\n\n\n@dataclass(frozen=True)\nclass Result:\n    id: str\n    status: Literal[\"success\", \"error\", \"timeout\"]\n    attempts: int\n    value: SourceRecord | None = None\n    error: str | None = None\n\n\n@dataclass(frozen=True)\nclass BatchReport:\n    results: dict[str, Result]\n    completion_order: tuple[str, ...]\n    peak_active: int\n\n\nLookupIO = Callable[[Lookup, int], Awaitable[SourceRecord]]\n",
      "highlight": [
        [
          28,
          35
        ]
      ],
      "goal": "Define the batch report and injected operation",
      "mentor": [
        "Group ID-keyed results, completion order and peak active worker count into one report. An injected awaitable callable separates scheduling from the particular simulated I/O implementation."
      ],
      "check": "What does Awaitable mean here?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:21"
    },
    {
      "id": 22,
      "title": "Validate concurrency and retry bounds",
      "phase": "Typed lookups and bounds",
      "path": "src/async_lookup/batch.py",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable, Sequence\nfrom dataclasses import dataclass\nfrom math import isfinite\nfrom typing import Literal\n\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\n\n@dataclass(frozen=True)\nclass Lookup:\n    id: str\n    delay: float\n    timeout: float\n    scenario: Literal[\"ok\", \"fail\", \"retry\", \"always_retry\"] = \"ok\"\n\n\n@dataclass(frozen=True)\nclass Result:\n    id: str\n    status: Literal[\"success\", \"error\", \"timeout\"]\n    attempts: int\n    value: SourceRecord | None = None\n    error: str | None = None\n\n\n@dataclass(frozen=True)\nclass BatchReport:\n    results: dict[str, Result]\n    completion_order: tuple[str, ...]\n    peak_active: int\n\n\nLookupIO = Callable[[Lookup, int], Awaitable[SourceRecord]]\n\n\ndef validate(jobs: Sequence[Lookup], limit: int, max_attempts: int,\n             backoff: float) -> None:\n    if type(limit) is not int or not 1 <= limit <= 32:\n        raise ValueError(\"limit must be an integer from 1 to 32\")\n    if type(max_attempts) is not int or not 1 <= max_attempts <= 2:\n        raise ValueError(\"max_attempts must be 1 or 2\")\n    if not isfinite(backoff) or not 0 <= backoff <= 1:\n        raise ValueError(\"backoff must be between 0 and 1 seconds\")\n",
      "highlight": [
        [
          38,
          45
        ]
      ],
      "goal": "Validate concurrency and retry bounds",
      "mentor": [
        "Check scheduling options before scheduling any task. Reject booleans and out-of-range integer limits, restrict total attempts to two, and keep the fixed retry delay finite and bounded."
      ],
      "check": "How many attempts can one lookup make?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:22"
    },
    {
      "id": 23,
      "title": "Reject ambiguous and duplicate identities",
      "phase": "Typed lookups and bounds",
      "path": "src/async_lookup/batch.py",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable, Sequence\nfrom dataclasses import dataclass\nfrom math import isfinite\nfrom typing import Literal\n\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\n\n@dataclass(frozen=True)\nclass Lookup:\n    id: str\n    delay: float\n    timeout: float\n    scenario: Literal[\"ok\", \"fail\", \"retry\", \"always_retry\"] = \"ok\"\n\n\n@dataclass(frozen=True)\nclass Result:\n    id: str\n    status: Literal[\"success\", \"error\", \"timeout\"]\n    attempts: int\n    value: SourceRecord | None = None\n    error: str | None = None\n\n\n@dataclass(frozen=True)\nclass BatchReport:\n    results: dict[str, Result]\n    completion_order: tuple[str, ...]\n    peak_active: int\n\n\nLookupIO = Callable[[Lookup, int], Awaitable[SourceRecord]]\n\n\ndef validate(jobs: Sequence[Lookup], limit: int, max_attempts: int,\n             backoff: float) -> None:\n    if type(limit) is not int or not 1 <= limit <= 32:\n        raise ValueError(\"limit must be an integer from 1 to 32\")\n    if type(max_attempts) is not int or not 1 <= max_attempts <= 2:\n        raise ValueError(\"max_attempts must be 1 or 2\")\n    if not isfinite(backoff) or not 0 <= backoff <= 1:\n        raise ValueError(\"backoff must be between 0 and 1 seconds\")\n    seen: set[str] = set()\n    for job in jobs:\n        if not isinstance(job.id, str) or not job.id.strip() or job.id != job.id.strip():\n            raise ValueError(\"IDs must be nonempty canonical strings\")\n        if job.id in seen:\n            raise ValueError(\"duplicate lookup ID\")\n        seen.add(job.id)\n",
      "highlight": [
        [
          46,
          52
        ]
      ],
      "goal": "Reject ambiguous and duplicate identities",
      "mentor": [
        "With execution settings checked, validate every input ID. A nonempty string without surrounding whitespace is required, and a set tracks IDs that must not appear twice."
      ],
      "check": "Why reject duplicate IDs before I/O?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:23"
    },
    {
      "id": 24,
      "title": "Require finite delay and positive timeout",
      "phase": "Typed lookups and bounds",
      "path": "src/async_lookup/batch.py",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable, Sequence\nfrom dataclasses import dataclass\nfrom math import isfinite\nfrom typing import Literal\n\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\n\n@dataclass(frozen=True)\nclass Lookup:\n    id: str\n    delay: float\n    timeout: float\n    scenario: Literal[\"ok\", \"fail\", \"retry\", \"always_retry\"] = \"ok\"\n\n\n@dataclass(frozen=True)\nclass Result:\n    id: str\n    status: Literal[\"success\", \"error\", \"timeout\"]\n    attempts: int\n    value: SourceRecord | None = None\n    error: str | None = None\n\n\n@dataclass(frozen=True)\nclass BatchReport:\n    results: dict[str, Result]\n    completion_order: tuple[str, ...]\n    peak_active: int\n\n\nLookupIO = Callable[[Lookup, int], Awaitable[SourceRecord]]\n\n\ndef validate(jobs: Sequence[Lookup], limit: int, max_attempts: int,\n             backoff: float) -> None:\n    if type(limit) is not int or not 1 <= limit <= 32:\n        raise ValueError(\"limit must be an integer from 1 to 32\")\n    if type(max_attempts) is not int or not 1 <= max_attempts <= 2:\n        raise ValueError(\"max_attempts must be 1 or 2\")\n    if not isfinite(backoff) or not 0 <= backoff <= 1:\n        raise ValueError(\"backoff must be between 0 and 1 seconds\")\n    seen: set[str] = set()\n    for job in jobs:\n        if not isinstance(job.id, str) or not job.id.strip() or job.id != job.id.strip():\n            raise ValueError(\"IDs must be nonempty canonical strings\")\n        if job.id in seen:\n            raise ValueError(\"duplicate lookup ID\")\n        seen.add(job.id)\n        if not isfinite(job.delay) or job.delay < 0:\n            raise ValueError(\"delay must be finite and nonnegative\")\n        if not isfinite(job.timeout) or job.timeout <= 0:\n            raise ValueError(\"timeout must be finite and positive\")\n",
      "highlight": [
        [
          53,
          56
        ]
      ],
      "goal": "Require finite delay and positive timeout",
      "mentor": [
        "Finish input validation by ensuring simulated delays are nonnegative and timeout values are positive. Finite values prevent invalid or endlessly delayed timers in the fixture operation."
      ],
      "check": "Why reject an infinite timeout?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:24"
    },
    {
      "id": 25,
      "title": "Start the asynchronous batch and semaphore",
      "phase": "Bound asynchronous workers",
      "path": "src/async_lookup/batch.py",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable, Sequence\nfrom dataclasses import dataclass\nfrom math import isfinite\nfrom typing import Literal\n\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\n\n@dataclass(frozen=True)\nclass Lookup:\n    id: str\n    delay: float\n    timeout: float\n    scenario: Literal[\"ok\", \"fail\", \"retry\", \"always_retry\"] = \"ok\"\n\n\n@dataclass(frozen=True)\nclass Result:\n    id: str\n    status: Literal[\"success\", \"error\", \"timeout\"]\n    attempts: int\n    value: SourceRecord | None = None\n    error: str | None = None\n\n\n@dataclass(frozen=True)\nclass BatchReport:\n    results: dict[str, Result]\n    completion_order: tuple[str, ...]\n    peak_active: int\n\n\nLookupIO = Callable[[Lookup, int], Awaitable[SourceRecord]]\n\n\ndef validate(jobs: Sequence[Lookup], limit: int, max_attempts: int,\n             backoff: float) -> None:\n    if type(limit) is not int or not 1 <= limit <= 32:\n        raise ValueError(\"limit must be an integer from 1 to 32\")\n    if type(max_attempts) is not int or not 1 <= max_attempts <= 2:\n        raise ValueError(\"max_attempts must be 1 or 2\")\n    if not isfinite(backoff) or not 0 <= backoff <= 1:\n        raise ValueError(\"backoff must be between 0 and 1 seconds\")\n    seen: set[str] = set()\n    for job in jobs:\n        if not isinstance(job.id, str) or not job.id.strip() or job.id != job.id.strip():\n            raise ValueError(\"IDs must be nonempty canonical strings\")\n        if job.id in seen:\n            raise ValueError(\"duplicate lookup ID\")\n        seen.add(job.id)\n        if not isfinite(job.delay) or job.delay < 0:\n            raise ValueError(\"delay must be finite and nonnegative\")\n        if not isfinite(job.timeout) or job.timeout <= 0:\n            raise ValueError(\"timeout must be finite and positive\")\n\n\nasync def run_batch(jobs: Sequence[Lookup], lookup: LookupIO, *,\n                    limit: int = 2, max_attempts: int = 2,\n                    backoff: float = 0.01) -> BatchReport:\n    jobs = tuple(jobs)\n    validate(jobs, limit, max_attempts, backoff)\n    slots = asyncio.Semaphore(limit)\n    active = peak = 0\n    completed: list[str] = []\n",
      "highlight": [
        [
          59,
          66
        ]
      ],
      "goal": "Start the asynchronous batch and semaphore",
      "mentor": [
        "Define the async batch entry point, snapshot the inputs, validate them, and create a semaphore. Its permits limit how many workers may enter the active section together."
      ],
      "check": "What is a semaphore?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:25"
    },
    {
      "id": 26,
      "title": "Admit a worker and start its deadline",
      "phase": "Bound asynchronous workers",
      "path": "src/async_lookup/batch.py",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable, Sequence\nfrom dataclasses import dataclass\nfrom math import isfinite\nfrom typing import Literal\n\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\n\n@dataclass(frozen=True)\nclass Lookup:\n    id: str\n    delay: float\n    timeout: float\n    scenario: Literal[\"ok\", \"fail\", \"retry\", \"always_retry\"] = \"ok\"\n\n\n@dataclass(frozen=True)\nclass Result:\n    id: str\n    status: Literal[\"success\", \"error\", \"timeout\"]\n    attempts: int\n    value: SourceRecord | None = None\n    error: str | None = None\n\n\n@dataclass(frozen=True)\nclass BatchReport:\n    results: dict[str, Result]\n    completion_order: tuple[str, ...]\n    peak_active: int\n\n\nLookupIO = Callable[[Lookup, int], Awaitable[SourceRecord]]\n\n\ndef validate(jobs: Sequence[Lookup], limit: int, max_attempts: int,\n             backoff: float) -> None:\n    if type(limit) is not int or not 1 <= limit <= 32:\n        raise ValueError(\"limit must be an integer from 1 to 32\")\n    if type(max_attempts) is not int or not 1 <= max_attempts <= 2:\n        raise ValueError(\"max_attempts must be 1 or 2\")\n    if not isfinite(backoff) or not 0 <= backoff <= 1:\n        raise ValueError(\"backoff must be between 0 and 1 seconds\")\n    seen: set[str] = set()\n    for job in jobs:\n        if not isinstance(job.id, str) or not job.id.strip() or job.id != job.id.strip():\n            raise ValueError(\"IDs must be nonempty canonical strings\")\n        if job.id in seen:\n            raise ValueError(\"duplicate lookup ID\")\n        seen.add(job.id)\n        if not isfinite(job.delay) or job.delay < 0:\n            raise ValueError(\"delay must be finite and nonnegative\")\n        if not isfinite(job.timeout) or job.timeout <= 0:\n            raise ValueError(\"timeout must be finite and positive\")\n\n\nasync def run_batch(jobs: Sequence[Lookup], lookup: LookupIO, *,\n                    limit: int = 2, max_attempts: int = 2,\n                    backoff: float = 0.01) -> BatchReport:\n    jobs = tuple(jobs)\n    validate(jobs, limit, max_attempts, backoff)\n    slots = asyncio.Semaphore(limit)\n    active = peak = 0\n    completed: list[str] = []\n\n    async def worker(job: Lookup) -> Result:\n        nonlocal active, peak\n        async with slots:\n            active += 1\n            peak = max(peak, active)\n            attempts = 0\n            try:\n                async with asyncio.timeout(job.timeout):\n",
      "highlight": [
        [
          68,
          75
        ]
      ],
      "goal": "Admit a worker and start its deadline",
      "mentor": [
        "Create an asynchronous worker that waits for a semaphore permit before measuring active work. Start its per-task timeout only after admission so queue wait does not consume it."
      ],
      "check": "When does the individual timeout begin?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:26"
    },
    {
      "id": 27,
      "title": "Await an attempt and preserve the correct identity",
      "phase": "Bound asynchronous workers",
      "path": "src/async_lookup/batch.py",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable, Sequence\nfrom dataclasses import dataclass\nfrom math import isfinite\nfrom typing import Literal\n\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\n\n@dataclass(frozen=True)\nclass Lookup:\n    id: str\n    delay: float\n    timeout: float\n    scenario: Literal[\"ok\", \"fail\", \"retry\", \"always_retry\"] = \"ok\"\n\n\n@dataclass(frozen=True)\nclass Result:\n    id: str\n    status: Literal[\"success\", \"error\", \"timeout\"]\n    attempts: int\n    value: SourceRecord | None = None\n    error: str | None = None\n\n\n@dataclass(frozen=True)\nclass BatchReport:\n    results: dict[str, Result]\n    completion_order: tuple[str, ...]\n    peak_active: int\n\n\nLookupIO = Callable[[Lookup, int], Awaitable[SourceRecord]]\n\n\ndef validate(jobs: Sequence[Lookup], limit: int, max_attempts: int,\n             backoff: float) -> None:\n    if type(limit) is not int or not 1 <= limit <= 32:\n        raise ValueError(\"limit must be an integer from 1 to 32\")\n    if type(max_attempts) is not int or not 1 <= max_attempts <= 2:\n        raise ValueError(\"max_attempts must be 1 or 2\")\n    if not isfinite(backoff) or not 0 <= backoff <= 1:\n        raise ValueError(\"backoff must be between 0 and 1 seconds\")\n    seen: set[str] = set()\n    for job in jobs:\n        if not isinstance(job.id, str) or not job.id.strip() or job.id != job.id.strip():\n            raise ValueError(\"IDs must be nonempty canonical strings\")\n        if job.id in seen:\n            raise ValueError(\"duplicate lookup ID\")\n        seen.add(job.id)\n        if not isfinite(job.delay) or job.delay < 0:\n            raise ValueError(\"delay must be finite and nonnegative\")\n        if not isfinite(job.timeout) or job.timeout <= 0:\n            raise ValueError(\"timeout must be finite and positive\")\n\n\nasync def run_batch(jobs: Sequence[Lookup], lookup: LookupIO, *,\n                    limit: int = 2, max_attempts: int = 2,\n                    backoff: float = 0.01) -> BatchReport:\n    jobs = tuple(jobs)\n    validate(jobs, limit, max_attempts, backoff)\n    slots = asyncio.Semaphore(limit)\n    active = peak = 0\n    completed: list[str] = []\n\n    async def worker(job: Lookup) -> Result:\n        nonlocal active, peak\n        async with slots:\n            active += 1\n            peak = max(peak, active)\n            attempts = 0\n            try:\n                async with asyncio.timeout(job.timeout):\n                    for attempts in range(1, max_attempts + 1):\n                        try:\n                            value = await lookup(job, attempts)\n                            if not isinstance(value, SourceRecord) or value.id != job.id:\n                                return Result(job.id, \"error\", attempts, error=\"invalid_record\")\n                            return Result(job.id, \"success\", attempts, value)\n",
      "highlight": [
        [
          76,
          81
        ]
      ],
      "goal": "Await an attempt and preserve the correct identity",
      "mentor": [
        "Inside the deadline, run at most the configured attempts and await the operation rather than blocking the event loop. Validate the actual returned source record identity before accepting it."
      ],
      "check": "Why await the lookup instead of calling time.sleep?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:27"
    },
    {
      "id": 28,
      "title": "Retry only a transient error",
      "phase": "Bound asynchronous workers",
      "path": "src/async_lookup/batch.py",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable, Sequence\nfrom dataclasses import dataclass\nfrom math import isfinite\nfrom typing import Literal\n\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\n\n@dataclass(frozen=True)\nclass Lookup:\n    id: str\n    delay: float\n    timeout: float\n    scenario: Literal[\"ok\", \"fail\", \"retry\", \"always_retry\"] = \"ok\"\n\n\n@dataclass(frozen=True)\nclass Result:\n    id: str\n    status: Literal[\"success\", \"error\", \"timeout\"]\n    attempts: int\n    value: SourceRecord | None = None\n    error: str | None = None\n\n\n@dataclass(frozen=True)\nclass BatchReport:\n    results: dict[str, Result]\n    completion_order: tuple[str, ...]\n    peak_active: int\n\n\nLookupIO = Callable[[Lookup, int], Awaitable[SourceRecord]]\n\n\ndef validate(jobs: Sequence[Lookup], limit: int, max_attempts: int,\n             backoff: float) -> None:\n    if type(limit) is not int or not 1 <= limit <= 32:\n        raise ValueError(\"limit must be an integer from 1 to 32\")\n    if type(max_attempts) is not int or not 1 <= max_attempts <= 2:\n        raise ValueError(\"max_attempts must be 1 or 2\")\n    if not isfinite(backoff) or not 0 <= backoff <= 1:\n        raise ValueError(\"backoff must be between 0 and 1 seconds\")\n    seen: set[str] = set()\n    for job in jobs:\n        if not isinstance(job.id, str) or not job.id.strip() or job.id != job.id.strip():\n            raise ValueError(\"IDs must be nonempty canonical strings\")\n        if job.id in seen:\n            raise ValueError(\"duplicate lookup ID\")\n        seen.add(job.id)\n        if not isfinite(job.delay) or job.delay < 0:\n            raise ValueError(\"delay must be finite and nonnegative\")\n        if not isfinite(job.timeout) or job.timeout <= 0:\n            raise ValueError(\"timeout must be finite and positive\")\n\n\nasync def run_batch(jobs: Sequence[Lookup], lookup: LookupIO, *,\n                    limit: int = 2, max_attempts: int = 2,\n                    backoff: float = 0.01) -> BatchReport:\n    jobs = tuple(jobs)\n    validate(jobs, limit, max_attempts, backoff)\n    slots = asyncio.Semaphore(limit)\n    active = peak = 0\n    completed: list[str] = []\n\n    async def worker(job: Lookup) -> Result:\n        nonlocal active, peak\n        async with slots:\n            active += 1\n            peak = max(peak, active)\n            attempts = 0\n            try:\n                async with asyncio.timeout(job.timeout):\n                    for attempts in range(1, max_attempts + 1):\n                        try:\n                            value = await lookup(job, attempts)\n                            if not isinstance(value, SourceRecord) or value.id != job.id:\n                                return Result(job.id, \"error\", attempts, error=\"invalid_record\")\n                            return Result(job.id, \"success\", attempts, value)\n                        except ClientError as exc:\n                            if exc.category != \"transient_http\" or attempts == max_attempts:\n                                return Result(job.id, \"error\", attempts, error=exc.category)\n                            await asyncio.sleep(backoff)\n",
      "highlight": [
        [
          82,
          85
        ]
      ],
      "goal": "Retry only a transient error",
      "mentor": [
        "Reuse the earlier HTTP error category to distinguish a retryable temporary failure from a permanent failure. A short asynchronous pause separates attempts without blocking other admitted work."
      ],
      "check": "When is a retry allowed?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:28"
    },
    {
      "id": 29,
      "title": "Isolate failure and release capacity",
      "phase": "Bound asynchronous workers",
      "path": "src/async_lookup/batch.py",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable, Sequence\nfrom dataclasses import dataclass\nfrom math import isfinite\nfrom typing import Literal\n\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\n\n@dataclass(frozen=True)\nclass Lookup:\n    id: str\n    delay: float\n    timeout: float\n    scenario: Literal[\"ok\", \"fail\", \"retry\", \"always_retry\"] = \"ok\"\n\n\n@dataclass(frozen=True)\nclass Result:\n    id: str\n    status: Literal[\"success\", \"error\", \"timeout\"]\n    attempts: int\n    value: SourceRecord | None = None\n    error: str | None = None\n\n\n@dataclass(frozen=True)\nclass BatchReport:\n    results: dict[str, Result]\n    completion_order: tuple[str, ...]\n    peak_active: int\n\n\nLookupIO = Callable[[Lookup, int], Awaitable[SourceRecord]]\n\n\ndef validate(jobs: Sequence[Lookup], limit: int, max_attempts: int,\n             backoff: float) -> None:\n    if type(limit) is not int or not 1 <= limit <= 32:\n        raise ValueError(\"limit must be an integer from 1 to 32\")\n    if type(max_attempts) is not int or not 1 <= max_attempts <= 2:\n        raise ValueError(\"max_attempts must be 1 or 2\")\n    if not isfinite(backoff) or not 0 <= backoff <= 1:\n        raise ValueError(\"backoff must be between 0 and 1 seconds\")\n    seen: set[str] = set()\n    for job in jobs:\n        if not isinstance(job.id, str) or not job.id.strip() or job.id != job.id.strip():\n            raise ValueError(\"IDs must be nonempty canonical strings\")\n        if job.id in seen:\n            raise ValueError(\"duplicate lookup ID\")\n        seen.add(job.id)\n        if not isfinite(job.delay) or job.delay < 0:\n            raise ValueError(\"delay must be finite and nonnegative\")\n        if not isfinite(job.timeout) or job.timeout <= 0:\n            raise ValueError(\"timeout must be finite and positive\")\n\n\nasync def run_batch(jobs: Sequence[Lookup], lookup: LookupIO, *,\n                    limit: int = 2, max_attempts: int = 2,\n                    backoff: float = 0.01) -> BatchReport:\n    jobs = tuple(jobs)\n    validate(jobs, limit, max_attempts, backoff)\n    slots = asyncio.Semaphore(limit)\n    active = peak = 0\n    completed: list[str] = []\n\n    async def worker(job: Lookup) -> Result:\n        nonlocal active, peak\n        async with slots:\n            active += 1\n            peak = max(peak, active)\n            attempts = 0\n            try:\n                async with asyncio.timeout(job.timeout):\n                    for attempts in range(1, max_attempts + 1):\n                        try:\n                            value = await lookup(job, attempts)\n                            if not isinstance(value, SourceRecord) or value.id != job.id:\n                                return Result(job.id, \"error\", attempts, error=\"invalid_record\")\n                            return Result(job.id, \"success\", attempts, value)\n                        except ClientError as exc:\n                            if exc.category != \"transient_http\" or attempts == max_attempts:\n                                return Result(job.id, \"error\", attempts, error=exc.category)\n                            await asyncio.sleep(backoff)\n            except TimeoutError:\n                return Result(job.id, \"timeout\", attempts, error=\"timeout\")\n            except Exception:\n                return Result(job.id, \"error\", attempts, error=\"lookup_failed\")\n            finally:\n                active -= 1\n        raise AssertionError(\"bounded attempt loop unexpectedly ended\")\n",
      "highlight": [
        [
          86,
          92
        ]
      ],
      "goal": "Isolate failure and release capacity",
      "mentor": [
        "Translate a cooperative timeout or unexpected ordinary exception into its own controlled result. The finally block decreases the active counter even during cancellation and the context releases the permit."
      ],
      "check": "Why put the active decrement in finally?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:29"
    },
    {
      "id": 30,
      "title": "Record actual completion order",
      "phase": "Bound asynchronous workers",
      "path": "src/async_lookup/batch.py",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable, Sequence\nfrom dataclasses import dataclass\nfrom math import isfinite\nfrom typing import Literal\n\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\n\n@dataclass(frozen=True)\nclass Lookup:\n    id: str\n    delay: float\n    timeout: float\n    scenario: Literal[\"ok\", \"fail\", \"retry\", \"always_retry\"] = \"ok\"\n\n\n@dataclass(frozen=True)\nclass Result:\n    id: str\n    status: Literal[\"success\", \"error\", \"timeout\"]\n    attempts: int\n    value: SourceRecord | None = None\n    error: str | None = None\n\n\n@dataclass(frozen=True)\nclass BatchReport:\n    results: dict[str, Result]\n    completion_order: tuple[str, ...]\n    peak_active: int\n\n\nLookupIO = Callable[[Lookup, int], Awaitable[SourceRecord]]\n\n\ndef validate(jobs: Sequence[Lookup], limit: int, max_attempts: int,\n             backoff: float) -> None:\n    if type(limit) is not int or not 1 <= limit <= 32:\n        raise ValueError(\"limit must be an integer from 1 to 32\")\n    if type(max_attempts) is not int or not 1 <= max_attempts <= 2:\n        raise ValueError(\"max_attempts must be 1 or 2\")\n    if not isfinite(backoff) or not 0 <= backoff <= 1:\n        raise ValueError(\"backoff must be between 0 and 1 seconds\")\n    seen: set[str] = set()\n    for job in jobs:\n        if not isinstance(job.id, str) or not job.id.strip() or job.id != job.id.strip():\n            raise ValueError(\"IDs must be nonempty canonical strings\")\n        if job.id in seen:\n            raise ValueError(\"duplicate lookup ID\")\n        seen.add(job.id)\n        if not isfinite(job.delay) or job.delay < 0:\n            raise ValueError(\"delay must be finite and nonnegative\")\n        if not isfinite(job.timeout) or job.timeout <= 0:\n            raise ValueError(\"timeout must be finite and positive\")\n\n\nasync def run_batch(jobs: Sequence[Lookup], lookup: LookupIO, *,\n                    limit: int = 2, max_attempts: int = 2,\n                    backoff: float = 0.01) -> BatchReport:\n    jobs = tuple(jobs)\n    validate(jobs, limit, max_attempts, backoff)\n    slots = asyncio.Semaphore(limit)\n    active = peak = 0\n    completed: list[str] = []\n\n    async def worker(job: Lookup) -> Result:\n        nonlocal active, peak\n        async with slots:\n            active += 1\n            peak = max(peak, active)\n            attempts = 0\n            try:\n                async with asyncio.timeout(job.timeout):\n                    for attempts in range(1, max_attempts + 1):\n                        try:\n                            value = await lookup(job, attempts)\n                            if not isinstance(value, SourceRecord) or value.id != job.id:\n                                return Result(job.id, \"error\", attempts, error=\"invalid_record\")\n                            return Result(job.id, \"success\", attempts, value)\n                        except ClientError as exc:\n                            if exc.category != \"transient_http\" or attempts == max_attempts:\n                                return Result(job.id, \"error\", attempts, error=exc.category)\n                            await asyncio.sleep(backoff)\n            except TimeoutError:\n                return Result(job.id, \"timeout\", attempts, error=\"timeout\")\n            except Exception:\n                return Result(job.id, \"error\", attempts, error=\"lookup_failed\")\n            finally:\n                active -= 1\n        raise AssertionError(\"bounded attempt loop unexpectedly ended\")\n\n    async def tracked(job: Lookup) -> Result:\n        result = await worker(job)\n        completed.append(job.id)\n        return result\n",
      "highlight": [
        [
          94,
          97
        ]
      ],
      "goal": "Record actual completion order",
      "mentor": [
        "Wrap each worker to append its ID after it settles normally. Keeping this list separate from the result map makes arrival order visible without misattributing outcomes."
      ],
      "check": "Does the completion list preserve input order?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:30"
    },
    {
      "id": 31,
      "title": "Schedule independent coroutines and gather outcomes",
      "phase": "Bound asynchronous workers",
      "path": "src/async_lookup/batch.py",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable, Sequence\nfrom dataclasses import dataclass\nfrom math import isfinite\nfrom typing import Literal\n\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\n\n@dataclass(frozen=True)\nclass Lookup:\n    id: str\n    delay: float\n    timeout: float\n    scenario: Literal[\"ok\", \"fail\", \"retry\", \"always_retry\"] = \"ok\"\n\n\n@dataclass(frozen=True)\nclass Result:\n    id: str\n    status: Literal[\"success\", \"error\", \"timeout\"]\n    attempts: int\n    value: SourceRecord | None = None\n    error: str | None = None\n\n\n@dataclass(frozen=True)\nclass BatchReport:\n    results: dict[str, Result]\n    completion_order: tuple[str, ...]\n    peak_active: int\n\n\nLookupIO = Callable[[Lookup, int], Awaitable[SourceRecord]]\n\n\ndef validate(jobs: Sequence[Lookup], limit: int, max_attempts: int,\n             backoff: float) -> None:\n    if type(limit) is not int or not 1 <= limit <= 32:\n        raise ValueError(\"limit must be an integer from 1 to 32\")\n    if type(max_attempts) is not int or not 1 <= max_attempts <= 2:\n        raise ValueError(\"max_attempts must be 1 or 2\")\n    if not isfinite(backoff) or not 0 <= backoff <= 1:\n        raise ValueError(\"backoff must be between 0 and 1 seconds\")\n    seen: set[str] = set()\n    for job in jobs:\n        if not isinstance(job.id, str) or not job.id.strip() or job.id != job.id.strip():\n            raise ValueError(\"IDs must be nonempty canonical strings\")\n        if job.id in seen:\n            raise ValueError(\"duplicate lookup ID\")\n        seen.add(job.id)\n        if not isfinite(job.delay) or job.delay < 0:\n            raise ValueError(\"delay must be finite and nonnegative\")\n        if not isfinite(job.timeout) or job.timeout <= 0:\n            raise ValueError(\"timeout must be finite and positive\")\n\n\nasync def run_batch(jobs: Sequence[Lookup], lookup: LookupIO, *,\n                    limit: int = 2, max_attempts: int = 2,\n                    backoff: float = 0.01) -> BatchReport:\n    jobs = tuple(jobs)\n    validate(jobs, limit, max_attempts, backoff)\n    slots = asyncio.Semaphore(limit)\n    active = peak = 0\n    completed: list[str] = []\n\n    async def worker(job: Lookup) -> Result:\n        nonlocal active, peak\n        async with slots:\n            active += 1\n            peak = max(peak, active)\n            attempts = 0\n            try:\n                async with asyncio.timeout(job.timeout):\n                    for attempts in range(1, max_attempts + 1):\n                        try:\n                            value = await lookup(job, attempts)\n                            if not isinstance(value, SourceRecord) or value.id != job.id:\n                                return Result(job.id, \"error\", attempts, error=\"invalid_record\")\n                            return Result(job.id, \"success\", attempts, value)\n                        except ClientError as exc:\n                            if exc.category != \"transient_http\" or attempts == max_attempts:\n                                return Result(job.id, \"error\", attempts, error=exc.category)\n                            await asyncio.sleep(backoff)\n            except TimeoutError:\n                return Result(job.id, \"timeout\", attempts, error=\"timeout\")\n            except Exception:\n                return Result(job.id, \"error\", attempts, error=\"lookup_failed\")\n            finally:\n                active -= 1\n        raise AssertionError(\"bounded attempt loop unexpectedly ended\")\n\n    async def tracked(job: Lookup) -> Result:\n        result = await worker(job)\n        completed.append(job.id)\n        return result\n\n    tasks = [asyncio.create_task(tracked(job)) for job in jobs]\n    try:\n        ordered = await asyncio.gather(*tasks)\n",
      "highlight": [
        [
          99,
          101
        ]
      ],
      "goal": "Schedule independent coroutines and gather outcomes",
      "mentor": [
        "Create one asyncio task for each input and let the event loop switch among ready coroutines. Gather awaits all results in the original task list order."
      ],
      "check": "How does gather order its successful return values?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:31"
    },
    {
      "id": 32,
      "title": "Cancel unfinished tasks and build the report",
      "phase": "Bound asynchronous workers",
      "path": "src/async_lookup/batch.py",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable, Sequence\nfrom dataclasses import dataclass\nfrom math import isfinite\nfrom typing import Literal\n\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\n\n@dataclass(frozen=True)\nclass Lookup:\n    id: str\n    delay: float\n    timeout: float\n    scenario: Literal[\"ok\", \"fail\", \"retry\", \"always_retry\"] = \"ok\"\n\n\n@dataclass(frozen=True)\nclass Result:\n    id: str\n    status: Literal[\"success\", \"error\", \"timeout\"]\n    attempts: int\n    value: SourceRecord | None = None\n    error: str | None = None\n\n\n@dataclass(frozen=True)\nclass BatchReport:\n    results: dict[str, Result]\n    completion_order: tuple[str, ...]\n    peak_active: int\n\n\nLookupIO = Callable[[Lookup, int], Awaitable[SourceRecord]]\n\n\ndef validate(jobs: Sequence[Lookup], limit: int, max_attempts: int,\n             backoff: float) -> None:\n    if type(limit) is not int or not 1 <= limit <= 32:\n        raise ValueError(\"limit must be an integer from 1 to 32\")\n    if type(max_attempts) is not int or not 1 <= max_attempts <= 2:\n        raise ValueError(\"max_attempts must be 1 or 2\")\n    if not isfinite(backoff) or not 0 <= backoff <= 1:\n        raise ValueError(\"backoff must be between 0 and 1 seconds\")\n    seen: set[str] = set()\n    for job in jobs:\n        if not isinstance(job.id, str) or not job.id.strip() or job.id != job.id.strip():\n            raise ValueError(\"IDs must be nonempty canonical strings\")\n        if job.id in seen:\n            raise ValueError(\"duplicate lookup ID\")\n        seen.add(job.id)\n        if not isfinite(job.delay) or job.delay < 0:\n            raise ValueError(\"delay must be finite and nonnegative\")\n        if not isfinite(job.timeout) or job.timeout <= 0:\n            raise ValueError(\"timeout must be finite and positive\")\n\n\nasync def run_batch(jobs: Sequence[Lookup], lookup: LookupIO, *,\n                    limit: int = 2, max_attempts: int = 2,\n                    backoff: float = 0.01) -> BatchReport:\n    jobs = tuple(jobs)\n    validate(jobs, limit, max_attempts, backoff)\n    slots = asyncio.Semaphore(limit)\n    active = peak = 0\n    completed: list[str] = []\n\n    async def worker(job: Lookup) -> Result:\n        nonlocal active, peak\n        async with slots:\n            active += 1\n            peak = max(peak, active)\n            attempts = 0\n            try:\n                async with asyncio.timeout(job.timeout):\n                    for attempts in range(1, max_attempts + 1):\n                        try:\n                            value = await lookup(job, attempts)\n                            if not isinstance(value, SourceRecord) or value.id != job.id:\n                                return Result(job.id, \"error\", attempts, error=\"invalid_record\")\n                            return Result(job.id, \"success\", attempts, value)\n                        except ClientError as exc:\n                            if exc.category != \"transient_http\" or attempts == max_attempts:\n                                return Result(job.id, \"error\", attempts, error=exc.category)\n                            await asyncio.sleep(backoff)\n            except TimeoutError:\n                return Result(job.id, \"timeout\", attempts, error=\"timeout\")\n            except Exception:\n                return Result(job.id, \"error\", attempts, error=\"lookup_failed\")\n            finally:\n                active -= 1\n        raise AssertionError(\"bounded attempt loop unexpectedly ended\")\n\n    async def tracked(job: Lookup) -> Result:\n        result = await worker(job)\n        completed.append(job.id)\n        return result\n\n    tasks = [asyncio.create_task(tracked(job)) for job in jobs]\n    try:\n        ordered = await asyncio.gather(*tasks)\n    finally:\n        for task in tasks:\n            if not task.done():\n                task.cancel()\n        await asyncio.gather(*tasks, return_exceptions=True)\n    return BatchReport({result.id: result for result in ordered},\n                       tuple(completed), peak)\n",
      "highlight": [
        [
          102,
          108
        ]
      ],
      "goal": "Cancel unfinished tasks and build the report",
      "mentor": [
        "If waiting ends, inspect all tasks and cancel anything unfinished. Await their cleanup, then construct the input-ordered result dictionary together with observed completion order and peak capacity."
      ],
      "check": "Why await tasks again after cancelling them?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:32"
    },
    {
      "id": 33,
      "title": "Create src/async_lookup/fixture.py",
      "phase": "Create simulated I/O",
      "path": "src/async_lookup/fixture.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create src/async_lookup/fixture.py",
      "mentor": [
        "Create an asynchronous simulated I/O adapter to exercise different delays, failure categories and retry paths. It will call no actual HTTP endpoint or external service."
      ],
      "check": "Why create fixture.py before editing?",
      "links": [],
      "command": "touch src/async_lookup/fixture.py",
      "output": "Expected: empty src/async_lookup/fixture.py created.",
      "focus": null,
      "eventId": "file:src/async_lookup/fixture.py"
    },
    {
      "id": 34,
      "title": "Reuse the actual record and error types",
      "phase": "Create simulated I/O",
      "path": "src/async_lookup/fixture.py",
      "snapshot": "import asyncio\n\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\nfrom .batch import Lookup\n",
      "highlight": [
        [
          1,
          6
        ]
      ],
      "goal": "Reuse the actual record and error types",
      "mentor": [
        "Import asyncio for cooperative sleeping, the earlier client errors, and the typed source record. The fixture implements the same typed operation boundary as the asynchronous runner."
      ],
      "check": "Does this fixture need an HTTP connection?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:34"
    },
    {
      "id": 35,
      "title": "Simulate asynchronous lookups and errors",
      "phase": "Create simulated I/O",
      "path": "src/async_lookup/fixture.py",
      "snapshot": "import asyncio\n\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\nfrom .batch import Lookup\n\n\nasync def fixture_lookup(job: Lookup, attempt: int) -> SourceRecord:\n    await asyncio.sleep(job.delay)\n    if job.scenario == \"fail\":\n        raise ClientError(\"client_http\", [])\n    if job.scenario == \"always_retry\" or (job.scenario == \"retry\" and attempt == 1):\n        raise ClientError(\"transient_http\", [])\n    return SourceRecord(job.id, f\"Local source {job.id}\", (\"fixture\",))\n",
      "highlight": [
        [
          9,
          15
        ]
      ],
      "goal": "Simulate asynchronous lookups and errors",
      "mentor": [
        "Use asyncio sleep to represent waiting on external I/O, then return a record or raise a scripted error. The retry scenario fails only on its first attempt."
      ],
      "check": "Why does the first retry scenario eventually succeed?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:35"
    },
    {
      "id": 36,
      "title": "Create five different fixture jobs",
      "phase": "Create simulated I/O",
      "path": "src/async_lookup/fixture.py",
      "snapshot": "import asyncio\n\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\nfrom .batch import Lookup\n\n\nasync def fixture_lookup(job: Lookup, attempt: int) -> SourceRecord:\n    await asyncio.sleep(job.delay)\n    if job.scenario == \"fail\":\n        raise ClientError(\"client_http\", [])\n    if job.scenario == \"always_retry\" or (job.scenario == \"retry\" and attempt == 1):\n        raise ClientError(\"transient_http\", [])\n    return SourceRecord(job.id, f\"Local source {job.id}\", (\"fixture\",))\n\n\ndef example_jobs() -> list[Lookup]:\n    return [\n        Lookup(\"a\", 0.08, 0.5),\n        Lookup(\"b\", 0.01, 0.5),\n        Lookup(\"c\", 0.01, 0.5, \"fail\"),\n        Lookup(\"d\", 0.5, 0.04),\n        Lookup(\"e\", 0.01, 0.5, \"retry\"),\n    ]\n",
      "highlight": [
        [
          18,
          25
        ]
      ],
      "goal": "Create five different fixture jobs",
      "mentor": [
        "Define a representative batch with two ordinary successes, one permanent failure, one delay exceeding its deadline, and one recovery after a transient error. All have unique IDs."
      ],
      "check": "Which fixture must time out?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:36"
    },
    {
      "id": 37,
      "title": "Create src/async_lookup/cli.py",
      "phase": "Build the CLI",
      "path": "src/async_lookup/cli.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create src/async_lookup/cli.py",
      "mentor": [
        "Create a command-line adapter that runs the five local jobs and displays their typed outcomes as JSON. It will let learners compare capacity settings without editing code."
      ],
      "check": "Why create cli.py before editing?",
      "links": [],
      "command": "touch src/async_lookup/cli.py",
      "output": "Expected: empty src/async_lookup/cli.py created.",
      "focus": null,
      "eventId": "file:src/async_lookup/cli.py"
    },
    {
      "id": 38,
      "title": "Import command, event loop and serializer",
      "phase": "Build the CLI",
      "path": "src/async_lookup/cli.py",
      "snapshot": "import argparse\nimport asyncio\nimport json\n\nfrom source_catalog.records import to_json\n\nfrom .batch import BatchReport, run_batch\nfrom .fixture import example_jobs, fixture_lookup\n",
      "highlight": [
        [
          1,
          8
        ]
      ],
      "goal": "Import command, event loop and serializer",
      "mentor": [
        "Import argument parsing, asyncio, JSON and the actual earlier source-record serializer. Connect the command to the newly built batch runner and five simulated I/O jobs."
      ],
      "check": "Which function serializes an earlier source record?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:38"
    },
    {
      "id": 39,
      "title": "Serialize each outcome by input ID",
      "phase": "Build the CLI",
      "path": "src/async_lookup/cli.py",
      "snapshot": "import argparse\nimport asyncio\nimport json\n\nfrom source_catalog.records import to_json\n\nfrom .batch import BatchReport, run_batch\nfrom .fixture import example_jobs, fixture_lookup\n\n\ndef as_json(report: BatchReport) -> dict:\n    return {\n        \"mode\": \"LOCAL SIMULATED I/O\",\n        \"results\": {\n            key: {\"id\": result.id, \"status\": result.status,\n                  \"attempts\": result.attempts,\n                  \"value\": to_json(result.value) if result.value else None,\n",
      "highlight": [
        [
          11,
          17
        ]
      ],
      "goal": "Serialize each outcome by input ID",
      "mentor": [
        "Build a plain JSON-compatible mapping from the typed report, visibly labeling simulated I/O. Each input key retains its status, number of attempts, optional record and error."
      ],
      "check": "Why label this output simulated I/O?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:39"
    },
    {
      "id": 40,
      "title": "Expose error, completion order and peak",
      "phase": "Build the CLI",
      "path": "src/async_lookup/cli.py",
      "snapshot": "import argparse\nimport asyncio\nimport json\n\nfrom source_catalog.records import to_json\n\nfrom .batch import BatchReport, run_batch\nfrom .fixture import example_jobs, fixture_lookup\n\n\ndef as_json(report: BatchReport) -> dict:\n    return {\n        \"mode\": \"LOCAL SIMULATED I/O\",\n        \"results\": {\n            key: {\"id\": result.id, \"status\": result.status,\n                  \"attempts\": result.attempts,\n                  \"value\": to_json(result.value) if result.value else None,\n                  \"error\": result.error}\n            for key, result in report.results.items()\n        },\n        \"completion_order\": list(report.completion_order),\n        \"peak_active\": report.peak_active,\n    }\n",
      "highlight": [
        [
          18,
          23
        ]
      ],
      "goal": "Expose error, completion order and peak",
      "mentor": [
        "Finish the JSON result mapping with error codes and include the actual recorded completion order and peak active workers. These fields let the learner inspect the capacity guarantee."
      ],
      "check": "Which report field shows observed scheduling order?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:40"
    },
    {
      "id": 41,
      "title": "Parse the concurrency setting",
      "phase": "Build the CLI",
      "path": "src/async_lookup/cli.py",
      "snapshot": "import argparse\nimport asyncio\nimport json\n\nfrom source_catalog.records import to_json\n\nfrom .batch import BatchReport, run_batch\nfrom .fixture import example_jobs, fixture_lookup\n\n\ndef as_json(report: BatchReport) -> dict:\n    return {\n        \"mode\": \"LOCAL SIMULATED I/O\",\n        \"results\": {\n            key: {\"id\": result.id, \"status\": result.status,\n                  \"attempts\": result.attempts,\n                  \"value\": to_json(result.value) if result.value else None,\n                  \"error\": result.error}\n            for key, result in report.results.items()\n        },\n        \"completion_order\": list(report.completion_order),\n        \"peak_active\": report.peak_active,\n    }\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Run five local asynchronous lookups.\")\n    parser.add_argument(\"--limit\", type=int, default=2)\n    args = parser.parse_args()\n",
      "highlight": [
        [
          26,
          29
        ]
      ],
      "goal": "Parse the concurrency setting",
      "mentor": [
        "Create the command entry point and argument parser with a default capacity of two. Read an optional integer limit before running any asynchronous fixture lookup."
      ],
      "check": "What is the default concurrency limit?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:41"
    },
    {
      "id": 42,
      "title": "Run the event loop and print the report",
      "phase": "Build the CLI",
      "path": "src/async_lookup/cli.py",
      "snapshot": "import argparse\nimport asyncio\nimport json\n\nfrom source_catalog.records import to_json\n\nfrom .batch import BatchReport, run_batch\nfrom .fixture import example_jobs, fixture_lookup\n\n\ndef as_json(report: BatchReport) -> dict:\n    return {\n        \"mode\": \"LOCAL SIMULATED I/O\",\n        \"results\": {\n            key: {\"id\": result.id, \"status\": result.status,\n                  \"attempts\": result.attempts,\n                  \"value\": to_json(result.value) if result.value else None,\n                  \"error\": result.error}\n            for key, result in report.results.items()\n        },\n        \"completion_order\": list(report.completion_order),\n        \"peak_active\": report.peak_active,\n    }\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Run five local asynchronous lookups.\")\n    parser.add_argument(\"--limit\", type=int, default=2)\n    args = parser.parse_args()\n    try:\n        report = asyncio.run(run_batch(example_jobs(), fixture_lookup, limit=args.limit))\n    except ValueError as exc:\n        parser.error(str(exc))\n    print(json.dumps(as_json(report)))\n    return 0\n\n\nif __name__ == \"__main__\":\n    raise SystemExit(main())\n",
      "highlight": [
        [
          30,
          39
        ]
      ],
      "goal": "Run the event loop and print the report",
      "mentor": [
        "Start an event loop with asyncio.run to execute the complete batch, reporting invalid settings through the argument parser. Print the actual JSON report after all work settles."
      ],
      "check": "What is asyncio.run responsible for?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:42"
    },
    {
      "id": 43,
      "title": "Create tests/test_batch.py",
      "phase": "Test and verify",
      "path": "tests/test_batch.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create tests/test_batch.py",
      "mentor": [
        "Create executable pytest cases that exercise actual coroutine execution, not just static expected JSON. Tests will verify identity, bounds, retries, timeout, cancellation, and validation behavior."
      ],
      "check": "Why create test_batch.py before editing?",
      "links": [],
      "command": "touch tests/test_batch.py",
      "output": "Expected: empty tests/test_batch.py created.",
      "focus": null,
      "eventId": "file:tests/test_batch.py"
    },
    {
      "id": 44,
      "title": "Import the runnable test dependencies",
      "phase": "Test and verify",
      "path": "tests/test_batch.py",
      "snapshot": "import asyncio\n\nimport pytest\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\nfrom async_lookup.batch import Lookup, run_batch\nfrom async_lookup.cli import as_json\nfrom async_lookup.fixture import example_jobs, fixture_lookup\n",
      "highlight": [
        [
          1,
          9
        ]
      ],
      "goal": "Import the runnable test dependencies",
      "mentor": [
        "Import asyncio and pytest, the earlier record and error contracts, and the new runner, fixture and serializer. Tests will exercise the real installed source rather than duplicate it."
      ],
      "check": "Why import run_batch in the tests?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:44"
    },
    {
      "id": 45,
      "title": "Check the five distinct outcomes",
      "phase": "Test and verify",
      "path": "tests/test_batch.py",
      "snapshot": "import asyncio\n\nimport pytest\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\nfrom async_lookup.batch import Lookup, run_batch\nfrom async_lookup.cli import as_json\nfrom async_lookup.fixture import example_jobs, fixture_lookup\n\n\ndef test_five_results():\n    report = asyncio.run(run_batch(example_jobs(), fixture_lookup))\n    assert list(report.results) == list(\"abcde\")\n    assert {k: v.status for k, v in report.results.items()} == {\n        \"a\": \"success\", \"b\": \"success\", \"c\": \"error\", \"d\": \"timeout\", \"e\": \"success\"}\n    assert report.results[\"e\"].attempts == 2\n    assert report.results[\"c\"].attempts == report.results[\"d\"].attempts == 1\n",
      "highlight": [
        [
          12,
          18
        ]
      ],
      "goal": "Check the five distinct outcomes",
      "mentor": [
        "Run the five lookup fixture with default concurrency, then verify that every ID remains in input order and that success, permanent failure, timeout and retry classifications are correct."
      ],
      "check": "How many fixture results must survive?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:45"
    },
    {
      "id": 46,
      "title": "Check peak, completion IDs and serialization",
      "phase": "Test and verify",
      "path": "tests/test_batch.py",
      "snapshot": "import asyncio\n\nimport pytest\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\nfrom async_lookup.batch import Lookup, run_batch\nfrom async_lookup.cli import as_json\nfrom async_lookup.fixture import example_jobs, fixture_lookup\n\n\ndef test_five_results():\n    report = asyncio.run(run_batch(example_jobs(), fixture_lookup))\n    assert list(report.results) == list(\"abcde\")\n    assert {k: v.status for k, v in report.results.items()} == {\n        \"a\": \"success\", \"b\": \"success\", \"c\": \"error\", \"d\": \"timeout\", \"e\": \"success\"}\n    assert report.results[\"e\"].attempts == 2\n    assert report.results[\"c\"].attempts == report.results[\"d\"].attempts == 1\n    assert report.peak_active == 2\n    assert set(report.completion_order) == set(\"abcde\")\n    assert as_json(report)[\"results\"][\"e\"][\"value\"][\"id\"] == \"e\"\n",
      "highlight": [
        [
          19,
          21
        ]
      ],
      "goal": "Check peak, completion IDs and serialization",
      "mentor": [
        "Complete the fixture test by checking the maximum active count, that each original ID appears in the completion history, and that serialized identity remains attached to the result."
      ],
      "check": "How does the test distinguish IDs from completion order?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:46"
    },
    {
      "id": 47,
      "title": "Prepare event-controlled ordering test",
      "phase": "Test and verify",
      "path": "tests/test_batch.py",
      "snapshot": "import asyncio\n\nimport pytest\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\nfrom async_lookup.batch import Lookup, run_batch\nfrom async_lookup.cli import as_json\nfrom async_lookup.fixture import example_jobs, fixture_lookup\n\n\ndef test_five_results():\n    report = asyncio.run(run_batch(example_jobs(), fixture_lookup))\n    assert list(report.results) == list(\"abcde\")\n    assert {k: v.status for k, v in report.results.items()} == {\n        \"a\": \"success\", \"b\": \"success\", \"c\": \"error\", \"d\": \"timeout\", \"e\": \"success\"}\n    assert report.results[\"e\"].attempts == 2\n    assert report.results[\"c\"].attempts == report.results[\"d\"].attempts == 1\n    assert report.peak_active == 2\n    assert set(report.completion_order) == set(\"abcde\")\n    assert as_json(report)[\"results\"][\"e\"][\"value\"][\"id\"] == \"e\"\n\n\ndef test_completion_order_is_not_input_order():\n    async def demo():\n        first_started = asyncio.Event()\n        release_first = asyncio.Event()\n\n        async def controlled(job, attempt):\n",
      "highlight": [
        [
          24,
          29
        ]
      ],
      "goal": "Prepare event-controlled ordering test",
      "mentor": [
        "Start a separate test using two asyncio Events as signals. The test can force one job to wait for another without relying on approximate real-time delay ordering."
      ],
      "check": "What is an asyncio Event?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:47"
    },
    {
      "id": 48,
      "title": "Force the second job to finish first",
      "phase": "Test and verify",
      "path": "tests/test_batch.py",
      "snapshot": "import asyncio\n\nimport pytest\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\nfrom async_lookup.batch import Lookup, run_batch\nfrom async_lookup.cli import as_json\nfrom async_lookup.fixture import example_jobs, fixture_lookup\n\n\ndef test_five_results():\n    report = asyncio.run(run_batch(example_jobs(), fixture_lookup))\n    assert list(report.results) == list(\"abcde\")\n    assert {k: v.status for k, v in report.results.items()} == {\n        \"a\": \"success\", \"b\": \"success\", \"c\": \"error\", \"d\": \"timeout\", \"e\": \"success\"}\n    assert report.results[\"e\"].attempts == 2\n    assert report.results[\"c\"].attempts == report.results[\"d\"].attempts == 1\n    assert report.peak_active == 2\n    assert set(report.completion_order) == set(\"abcde\")\n    assert as_json(report)[\"results\"][\"e\"][\"value\"][\"id\"] == \"e\"\n\n\ndef test_completion_order_is_not_input_order():\n    async def demo():\n        first_started = asyncio.Event()\n        release_first = asyncio.Event()\n\n        async def controlled(job, attempt):\n            if job.id == \"a\":\n                first_started.set()\n                await release_first.wait()\n            else:\n                await first_started.wait()\n                release_first.set()\n            return SourceRecord(job.id, job.id, ())\n",
      "highlight": [
        [
          30,
          36
        ]
      ],
      "goal": "Force the second job to finish first",
      "mentor": [
        "When the first job starts, signal that it is ready and wait for release. The second job waits for that signal, then releases the first and returns immediately."
      ],
      "check": "Why use signals instead of a race between sleeps?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:48"
    },
    {
      "id": 49,
      "title": "Prove gather order differs from completion order",
      "phase": "Test and verify",
      "path": "tests/test_batch.py",
      "snapshot": "import asyncio\n\nimport pytest\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\nfrom async_lookup.batch import Lookup, run_batch\nfrom async_lookup.cli import as_json\nfrom async_lookup.fixture import example_jobs, fixture_lookup\n\n\ndef test_five_results():\n    report = asyncio.run(run_batch(example_jobs(), fixture_lookup))\n    assert list(report.results) == list(\"abcde\")\n    assert {k: v.status for k, v in report.results.items()} == {\n        \"a\": \"success\", \"b\": \"success\", \"c\": \"error\", \"d\": \"timeout\", \"e\": \"success\"}\n    assert report.results[\"e\"].attempts == 2\n    assert report.results[\"c\"].attempts == report.results[\"d\"].attempts == 1\n    assert report.peak_active == 2\n    assert set(report.completion_order) == set(\"abcde\")\n    assert as_json(report)[\"results\"][\"e\"][\"value\"][\"id\"] == \"e\"\n\n\ndef test_completion_order_is_not_input_order():\n    async def demo():\n        first_started = asyncio.Event()\n        release_first = asyncio.Event()\n\n        async def controlled(job, attempt):\n            if job.id == \"a\":\n                first_started.set()\n                await release_first.wait()\n            else:\n                await first_started.wait()\n                release_first.set()\n            return SourceRecord(job.id, job.id, ())\n\n        jobs = [Lookup(\"a\", 0, 1), Lookup(\"b\", 0, 1)]\n        return await run_batch(jobs, controlled)\n\n    report = asyncio.run(demo())\n    assert list(report.results) == [\"a\", \"b\"]\n    assert report.completion_order == (\"b\", \"a\")\n",
      "highlight": [
        [
          38,
          43
        ]
      ],
      "goal": "Prove gather order differs from completion order",
      "mentor": [
        "Run the controlled jobs and assert their returned mapping follows the submitted order while the separately recorded finishing order follows the signaling arrangement. Both IDs remain present."
      ],
      "check": "Which order does the controlled test prove?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:49"
    },
    {
      "id": 50,
      "title": "Measure concurrency independently for three limits",
      "phase": "Test and verify",
      "path": "tests/test_batch.py",
      "snapshot": "import asyncio\n\nimport pytest\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\nfrom async_lookup.batch import Lookup, run_batch\nfrom async_lookup.cli import as_json\nfrom async_lookup.fixture import example_jobs, fixture_lookup\n\n\ndef test_five_results():\n    report = asyncio.run(run_batch(example_jobs(), fixture_lookup))\n    assert list(report.results) == list(\"abcde\")\n    assert {k: v.status for k, v in report.results.items()} == {\n        \"a\": \"success\", \"b\": \"success\", \"c\": \"error\", \"d\": \"timeout\", \"e\": \"success\"}\n    assert report.results[\"e\"].attempts == 2\n    assert report.results[\"c\"].attempts == report.results[\"d\"].attempts == 1\n    assert report.peak_active == 2\n    assert set(report.completion_order) == set(\"abcde\")\n    assert as_json(report)[\"results\"][\"e\"][\"value\"][\"id\"] == \"e\"\n\n\ndef test_completion_order_is_not_input_order():\n    async def demo():\n        first_started = asyncio.Event()\n        release_first = asyncio.Event()\n\n        async def controlled(job, attempt):\n            if job.id == \"a\":\n                first_started.set()\n                await release_first.wait()\n            else:\n                await first_started.wait()\n                release_first.set()\n            return SourceRecord(job.id, job.id, ())\n\n        jobs = [Lookup(\"a\", 0, 1), Lookup(\"b\", 0, 1)]\n        return await run_batch(jobs, controlled)\n\n    report = asyncio.run(demo())\n    assert list(report.results) == [\"a\", \"b\"]\n    assert report.completion_order == (\"b\", \"a\")\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_measured_limit(limit):\n    async def demo():\n        active = peak = 0\n\n        async def measured(job, attempt):\n            nonlocal active, peak\n            active += 1\n            peak = max(peak, active)\n",
      "highlight": [
        [
          46,
          54
        ]
      ],
      "goal": "Measure concurrency independently for three limits",
      "mentor": [
        "Parameterize capacity values one, two and three. Use a separate injected lookup counter to independently measure how many operations are active, rather than trusting only the runner counter."
      ],
      "check": "What does parametrization do?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:50"
    },
    {
      "id": 51,
      "title": "Inspect measured concurrency and all results",
      "phase": "Test and verify",
      "path": "tests/test_batch.py",
      "snapshot": "import asyncio\n\nimport pytest\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\nfrom async_lookup.batch import Lookup, run_batch\nfrom async_lookup.cli import as_json\nfrom async_lookup.fixture import example_jobs, fixture_lookup\n\n\ndef test_five_results():\n    report = asyncio.run(run_batch(example_jobs(), fixture_lookup))\n    assert list(report.results) == list(\"abcde\")\n    assert {k: v.status for k, v in report.results.items()} == {\n        \"a\": \"success\", \"b\": \"success\", \"c\": \"error\", \"d\": \"timeout\", \"e\": \"success\"}\n    assert report.results[\"e\"].attempts == 2\n    assert report.results[\"c\"].attempts == report.results[\"d\"].attempts == 1\n    assert report.peak_active == 2\n    assert set(report.completion_order) == set(\"abcde\")\n    assert as_json(report)[\"results\"][\"e\"][\"value\"][\"id\"] == \"e\"\n\n\ndef test_completion_order_is_not_input_order():\n    async def demo():\n        first_started = asyncio.Event()\n        release_first = asyncio.Event()\n\n        async def controlled(job, attempt):\n            if job.id == \"a\":\n                first_started.set()\n                await release_first.wait()\n            else:\n                await first_started.wait()\n                release_first.set()\n            return SourceRecord(job.id, job.id, ())\n\n        jobs = [Lookup(\"a\", 0, 1), Lookup(\"b\", 0, 1)]\n        return await run_batch(jobs, controlled)\n\n    report = asyncio.run(demo())\n    assert list(report.results) == [\"a\", \"b\"]\n    assert report.completion_order == (\"b\", \"a\")\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_measured_limit(limit):\n    async def demo():\n        active = peak = 0\n\n        async def measured(job, attempt):\n            nonlocal active, peak\n            active += 1\n            peak = max(peak, active)\n            try:\n                await asyncio.sleep(0.01)\n                return SourceRecord(job.id, job.id, ())\n            finally:\n                active -= 1\n",
      "highlight": [
        [
          55,
          59
        ]
      ],
      "goal": "Inspect measured concurrency and all results",
      "mentor": [
        "Suspend each measured operation briefly and always decrement its independent counter in cleanup. Schedule nine jobs and compare the independently observed peak with the batch report and configured limit."
      ],
      "check": "Why check an independent active counter?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:51"
    },
    {
      "id": 52,
      "title": "Compare independent peak against configured limits",
      "phase": "Test and verify",
      "path": "tests/test_batch.py",
      "snapshot": "import asyncio\n\nimport pytest\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\nfrom async_lookup.batch import Lookup, run_batch\nfrom async_lookup.cli import as_json\nfrom async_lookup.fixture import example_jobs, fixture_lookup\n\n\ndef test_five_results():\n    report = asyncio.run(run_batch(example_jobs(), fixture_lookup))\n    assert list(report.results) == list(\"abcde\")\n    assert {k: v.status for k, v in report.results.items()} == {\n        \"a\": \"success\", \"b\": \"success\", \"c\": \"error\", \"d\": \"timeout\", \"e\": \"success\"}\n    assert report.results[\"e\"].attempts == 2\n    assert report.results[\"c\"].attempts == report.results[\"d\"].attempts == 1\n    assert report.peak_active == 2\n    assert set(report.completion_order) == set(\"abcde\")\n    assert as_json(report)[\"results\"][\"e\"][\"value\"][\"id\"] == \"e\"\n\n\ndef test_completion_order_is_not_input_order():\n    async def demo():\n        first_started = asyncio.Event()\n        release_first = asyncio.Event()\n\n        async def controlled(job, attempt):\n            if job.id == \"a\":\n                first_started.set()\n                await release_first.wait()\n            else:\n                await first_started.wait()\n                release_first.set()\n            return SourceRecord(job.id, job.id, ())\n\n        jobs = [Lookup(\"a\", 0, 1), Lookup(\"b\", 0, 1)]\n        return await run_batch(jobs, controlled)\n\n    report = asyncio.run(demo())\n    assert list(report.results) == [\"a\", \"b\"]\n    assert report.completion_order == (\"b\", \"a\")\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_measured_limit(limit):\n    async def demo():\n        active = peak = 0\n\n        async def measured(job, attempt):\n            nonlocal active, peak\n            active += 1\n            peak = max(peak, active)\n            try:\n                await asyncio.sleep(0.01)\n                return SourceRecord(job.id, job.id, ())\n            finally:\n                active -= 1\n\n        jobs = [Lookup(str(i), 0, 1) for i in range(9)]\n        report = await run_batch(jobs, measured, limit=limit)\n        assert active == 0 and peak == report.peak_active == limit\n        assert len(report.results) == 9\n\n    asyncio.run(demo())\n",
      "highlight": [
        [
          61,
          66
        ]
      ],
      "goal": "Compare independent peak against configured limits",
      "mentor": [
        "Run nine tasks for each capacity case and check that all work has settled. The measured maximum must match the configured gate, and every job returns."
      ],
      "check": "How many independent capacity settings are checked?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:52"
    },
    {
      "id": 53,
      "title": "Test exhausted retries",
      "phase": "Test and verify",
      "path": "tests/test_batch.py",
      "snapshot": "import asyncio\n\nimport pytest\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\nfrom async_lookup.batch import Lookup, run_batch\nfrom async_lookup.cli import as_json\nfrom async_lookup.fixture import example_jobs, fixture_lookup\n\n\ndef test_five_results():\n    report = asyncio.run(run_batch(example_jobs(), fixture_lookup))\n    assert list(report.results) == list(\"abcde\")\n    assert {k: v.status for k, v in report.results.items()} == {\n        \"a\": \"success\", \"b\": \"success\", \"c\": \"error\", \"d\": \"timeout\", \"e\": \"success\"}\n    assert report.results[\"e\"].attempts == 2\n    assert report.results[\"c\"].attempts == report.results[\"d\"].attempts == 1\n    assert report.peak_active == 2\n    assert set(report.completion_order) == set(\"abcde\")\n    assert as_json(report)[\"results\"][\"e\"][\"value\"][\"id\"] == \"e\"\n\n\ndef test_completion_order_is_not_input_order():\n    async def demo():\n        first_started = asyncio.Event()\n        release_first = asyncio.Event()\n\n        async def controlled(job, attempt):\n            if job.id == \"a\":\n                first_started.set()\n                await release_first.wait()\n            else:\n                await first_started.wait()\n                release_first.set()\n            return SourceRecord(job.id, job.id, ())\n\n        jobs = [Lookup(\"a\", 0, 1), Lookup(\"b\", 0, 1)]\n        return await run_batch(jobs, controlled)\n\n    report = asyncio.run(demo())\n    assert list(report.results) == [\"a\", \"b\"]\n    assert report.completion_order == (\"b\", \"a\")\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_measured_limit(limit):\n    async def demo():\n        active = peak = 0\n\n        async def measured(job, attempt):\n            nonlocal active, peak\n            active += 1\n            peak = max(peak, active)\n            try:\n                await asyncio.sleep(0.01)\n                return SourceRecord(job.id, job.id, ())\n            finally:\n                active -= 1\n\n        jobs = [Lookup(str(i), 0, 1) for i in range(9)]\n        report = await run_batch(jobs, measured, limit=limit)\n        assert active == 0 and peak == report.peak_active == limit\n        assert len(report.results) == 9\n\n    asyncio.run(demo())\n\n\ndef test_exhausted_retry():\n    job = Lookup(\"x\", 0, 1, \"always_retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup)).results[\"x\"]\n    assert (result.status, result.attempts, result.error) == (\"error\", 2, \"transient_http\")\n",
      "highlight": [
        [
          69,
          72
        ]
      ],
      "goal": "Test exhausted retries",
      "mentor": [
        "Provide a job that always raises the earlier transient error. The batch must stop at two attempts and return that controlled error instead of retrying indefinitely."
      ],
      "check": "What happens after the last temporary failure?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:53"
    },
    {
      "id": 54,
      "title": "Test disabled retry",
      "phase": "Test and verify",
      "path": "tests/test_batch.py",
      "snapshot": "import asyncio\n\nimport pytest\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\nfrom async_lookup.batch import Lookup, run_batch\nfrom async_lookup.cli import as_json\nfrom async_lookup.fixture import example_jobs, fixture_lookup\n\n\ndef test_five_results():\n    report = asyncio.run(run_batch(example_jobs(), fixture_lookup))\n    assert list(report.results) == list(\"abcde\")\n    assert {k: v.status for k, v in report.results.items()} == {\n        \"a\": \"success\", \"b\": \"success\", \"c\": \"error\", \"d\": \"timeout\", \"e\": \"success\"}\n    assert report.results[\"e\"].attempts == 2\n    assert report.results[\"c\"].attempts == report.results[\"d\"].attempts == 1\n    assert report.peak_active == 2\n    assert set(report.completion_order) == set(\"abcde\")\n    assert as_json(report)[\"results\"][\"e\"][\"value\"][\"id\"] == \"e\"\n\n\ndef test_completion_order_is_not_input_order():\n    async def demo():\n        first_started = asyncio.Event()\n        release_first = asyncio.Event()\n\n        async def controlled(job, attempt):\n            if job.id == \"a\":\n                first_started.set()\n                await release_first.wait()\n            else:\n                await first_started.wait()\n                release_first.set()\n            return SourceRecord(job.id, job.id, ())\n\n        jobs = [Lookup(\"a\", 0, 1), Lookup(\"b\", 0, 1)]\n        return await run_batch(jobs, controlled)\n\n    report = asyncio.run(demo())\n    assert list(report.results) == [\"a\", \"b\"]\n    assert report.completion_order == (\"b\", \"a\")\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_measured_limit(limit):\n    async def demo():\n        active = peak = 0\n\n        async def measured(job, attempt):\n            nonlocal active, peak\n            active += 1\n            peak = max(peak, active)\n            try:\n                await asyncio.sleep(0.01)\n                return SourceRecord(job.id, job.id, ())\n            finally:\n                active -= 1\n\n        jobs = [Lookup(str(i), 0, 1) for i in range(9)]\n        report = await run_batch(jobs, measured, limit=limit)\n        assert active == 0 and peak == report.peak_active == limit\n        assert len(report.results) == 9\n\n    asyncio.run(demo())\n\n\ndef test_exhausted_retry():\n    job = Lookup(\"x\", 0, 1, \"always_retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup)).results[\"x\"]\n    assert (result.status, result.attempts, result.error) == (\"error\", 2, \"transient_http\")\n\n\ndef test_no_retry_policy():\n    job = Lookup(\"x\", 0, 1, \"retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup, max_attempts=1)).results[\"x\"]\n    assert (result.status, result.attempts) == (\"error\", 1)\n",
      "highlight": [
        [
          75,
          78
        ]
      ],
      "goal": "Test disabled retry",
      "mentor": [
        "Set the maximum attempts to one for a job that otherwise would recover on its second attempt. The test verifies the configuration truly disables additional calls."
      ],
      "check": "Does max_attempts equal the retry count?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:54"
    },
    {
      "id": 55,
      "title": "Verify the deadline includes backoff",
      "phase": "Test and verify",
      "path": "tests/test_batch.py",
      "snapshot": "import asyncio\n\nimport pytest\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\nfrom async_lookup.batch import Lookup, run_batch\nfrom async_lookup.cli import as_json\nfrom async_lookup.fixture import example_jobs, fixture_lookup\n\n\ndef test_five_results():\n    report = asyncio.run(run_batch(example_jobs(), fixture_lookup))\n    assert list(report.results) == list(\"abcde\")\n    assert {k: v.status for k, v in report.results.items()} == {\n        \"a\": \"success\", \"b\": \"success\", \"c\": \"error\", \"d\": \"timeout\", \"e\": \"success\"}\n    assert report.results[\"e\"].attempts == 2\n    assert report.results[\"c\"].attempts == report.results[\"d\"].attempts == 1\n    assert report.peak_active == 2\n    assert set(report.completion_order) == set(\"abcde\")\n    assert as_json(report)[\"results\"][\"e\"][\"value\"][\"id\"] == \"e\"\n\n\ndef test_completion_order_is_not_input_order():\n    async def demo():\n        first_started = asyncio.Event()\n        release_first = asyncio.Event()\n\n        async def controlled(job, attempt):\n            if job.id == \"a\":\n                first_started.set()\n                await release_first.wait()\n            else:\n                await first_started.wait()\n                release_first.set()\n            return SourceRecord(job.id, job.id, ())\n\n        jobs = [Lookup(\"a\", 0, 1), Lookup(\"b\", 0, 1)]\n        return await run_batch(jobs, controlled)\n\n    report = asyncio.run(demo())\n    assert list(report.results) == [\"a\", \"b\"]\n    assert report.completion_order == (\"b\", \"a\")\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_measured_limit(limit):\n    async def demo():\n        active = peak = 0\n\n        async def measured(job, attempt):\n            nonlocal active, peak\n            active += 1\n            peak = max(peak, active)\n            try:\n                await asyncio.sleep(0.01)\n                return SourceRecord(job.id, job.id, ())\n            finally:\n                active -= 1\n\n        jobs = [Lookup(str(i), 0, 1) for i in range(9)]\n        report = await run_batch(jobs, measured, limit=limit)\n        assert active == 0 and peak == report.peak_active == limit\n        assert len(report.results) == 9\n\n    asyncio.run(demo())\n\n\ndef test_exhausted_retry():\n    job = Lookup(\"x\", 0, 1, \"always_retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup)).results[\"x\"]\n    assert (result.status, result.attempts, result.error) == (\"error\", 2, \"transient_http\")\n\n\ndef test_no_retry_policy():\n    job = Lookup(\"x\", 0, 1, \"retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup, max_attempts=1)).results[\"x\"]\n    assert (result.status, result.attempts) == (\"error\", 1)\n\n\ndef test_timeout_includes_backoff():\n    job = Lookup(\"x\", 0, 0.02, \"always_retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup, backoff=0.2)).results[\"x\"]\n    assert (result.status, result.attempts) == (\"timeout\", 1)\n",
      "highlight": [
        [
          81,
          84
        ]
      ],
      "goal": "Verify the deadline includes backoff",
      "mentor": [
        "Use a permanently transient job with a retry delay longer than its admitted deadline. The worker should time out during the backoff without reaching attempt two."
      ],
      "check": "Does retry backoff consume the task deadline?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:55"
    },
    {
      "id": 56,
      "title": "Verify queue time is excluded",
      "phase": "Test and verify",
      "path": "tests/test_batch.py",
      "snapshot": "import asyncio\n\nimport pytest\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\nfrom async_lookup.batch import Lookup, run_batch\nfrom async_lookup.cli import as_json\nfrom async_lookup.fixture import example_jobs, fixture_lookup\n\n\ndef test_five_results():\n    report = asyncio.run(run_batch(example_jobs(), fixture_lookup))\n    assert list(report.results) == list(\"abcde\")\n    assert {k: v.status for k, v in report.results.items()} == {\n        \"a\": \"success\", \"b\": \"success\", \"c\": \"error\", \"d\": \"timeout\", \"e\": \"success\"}\n    assert report.results[\"e\"].attempts == 2\n    assert report.results[\"c\"].attempts == report.results[\"d\"].attempts == 1\n    assert report.peak_active == 2\n    assert set(report.completion_order) == set(\"abcde\")\n    assert as_json(report)[\"results\"][\"e\"][\"value\"][\"id\"] == \"e\"\n\n\ndef test_completion_order_is_not_input_order():\n    async def demo():\n        first_started = asyncio.Event()\n        release_first = asyncio.Event()\n\n        async def controlled(job, attempt):\n            if job.id == \"a\":\n                first_started.set()\n                await release_first.wait()\n            else:\n                await first_started.wait()\n                release_first.set()\n            return SourceRecord(job.id, job.id, ())\n\n        jobs = [Lookup(\"a\", 0, 1), Lookup(\"b\", 0, 1)]\n        return await run_batch(jobs, controlled)\n\n    report = asyncio.run(demo())\n    assert list(report.results) == [\"a\", \"b\"]\n    assert report.completion_order == (\"b\", \"a\")\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_measured_limit(limit):\n    async def demo():\n        active = peak = 0\n\n        async def measured(job, attempt):\n            nonlocal active, peak\n            active += 1\n            peak = max(peak, active)\n            try:\n                await asyncio.sleep(0.01)\n                return SourceRecord(job.id, job.id, ())\n            finally:\n                active -= 1\n\n        jobs = [Lookup(str(i), 0, 1) for i in range(9)]\n        report = await run_batch(jobs, measured, limit=limit)\n        assert active == 0 and peak == report.peak_active == limit\n        assert len(report.results) == 9\n\n    asyncio.run(demo())\n\n\ndef test_exhausted_retry():\n    job = Lookup(\"x\", 0, 1, \"always_retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup)).results[\"x\"]\n    assert (result.status, result.attempts, result.error) == (\"error\", 2, \"transient_http\")\n\n\ndef test_no_retry_policy():\n    job = Lookup(\"x\", 0, 1, \"retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup, max_attempts=1)).results[\"x\"]\n    assert (result.status, result.attempts) == (\"error\", 1)\n\n\ndef test_timeout_includes_backoff():\n    job = Lookup(\"x\", 0, 0.02, \"always_retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup, backoff=0.2)).results[\"x\"]\n    assert (result.status, result.attempts) == (\"timeout\", 1)\n\n\ndef test_queue_wait_does_not_spend_budget():\n    jobs = [Lookup(\"a\", 0.05, 1), Lookup(\"b\", 0, 0.02)]\n    report = asyncio.run(run_batch(jobs, fixture_lookup, limit=1))\n    assert all(result.status == \"success\" for result in report.results.values())\n",
      "highlight": [
        [
          87,
          90
        ]
      ],
      "goal": "Verify queue time is excluded",
      "mentor": [
        "Run two successful jobs with one concurrency permit. The first holds the permit longer than the second job’s timeout, yet the second succeeds because its budget begins upon admission."
      ],
      "check": "Is queue wait included in this timeout policy?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:56"
    },
    {
      "id": 57,
      "title": "Create a blocked lookup with cleanup",
      "phase": "Test and verify",
      "path": "tests/test_batch.py",
      "snapshot": "import asyncio\n\nimport pytest\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\nfrom async_lookup.batch import Lookup, run_batch\nfrom async_lookup.cli import as_json\nfrom async_lookup.fixture import example_jobs, fixture_lookup\n\n\ndef test_five_results():\n    report = asyncio.run(run_batch(example_jobs(), fixture_lookup))\n    assert list(report.results) == list(\"abcde\")\n    assert {k: v.status for k, v in report.results.items()} == {\n        \"a\": \"success\", \"b\": \"success\", \"c\": \"error\", \"d\": \"timeout\", \"e\": \"success\"}\n    assert report.results[\"e\"].attempts == 2\n    assert report.results[\"c\"].attempts == report.results[\"d\"].attempts == 1\n    assert report.peak_active == 2\n    assert set(report.completion_order) == set(\"abcde\")\n    assert as_json(report)[\"results\"][\"e\"][\"value\"][\"id\"] == \"e\"\n\n\ndef test_completion_order_is_not_input_order():\n    async def demo():\n        first_started = asyncio.Event()\n        release_first = asyncio.Event()\n\n        async def controlled(job, attempt):\n            if job.id == \"a\":\n                first_started.set()\n                await release_first.wait()\n            else:\n                await first_started.wait()\n                release_first.set()\n            return SourceRecord(job.id, job.id, ())\n\n        jobs = [Lookup(\"a\", 0, 1), Lookup(\"b\", 0, 1)]\n        return await run_batch(jobs, controlled)\n\n    report = asyncio.run(demo())\n    assert list(report.results) == [\"a\", \"b\"]\n    assert report.completion_order == (\"b\", \"a\")\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_measured_limit(limit):\n    async def demo():\n        active = peak = 0\n\n        async def measured(job, attempt):\n            nonlocal active, peak\n            active += 1\n            peak = max(peak, active)\n            try:\n                await asyncio.sleep(0.01)\n                return SourceRecord(job.id, job.id, ())\n            finally:\n                active -= 1\n\n        jobs = [Lookup(str(i), 0, 1) for i in range(9)]\n        report = await run_batch(jobs, measured, limit=limit)\n        assert active == 0 and peak == report.peak_active == limit\n        assert len(report.results) == 9\n\n    asyncio.run(demo())\n\n\ndef test_exhausted_retry():\n    job = Lookup(\"x\", 0, 1, \"always_retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup)).results[\"x\"]\n    assert (result.status, result.attempts, result.error) == (\"error\", 2, \"transient_http\")\n\n\ndef test_no_retry_policy():\n    job = Lookup(\"x\", 0, 1, \"retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup, max_attempts=1)).results[\"x\"]\n    assert (result.status, result.attempts) == (\"error\", 1)\n\n\ndef test_timeout_includes_backoff():\n    job = Lookup(\"x\", 0, 0.02, \"always_retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup, backoff=0.2)).results[\"x\"]\n    assert (result.status, result.attempts) == (\"timeout\", 1)\n\n\ndef test_queue_wait_does_not_spend_budget():\n    jobs = [Lookup(\"a\", 0.05, 1), Lookup(\"b\", 0, 0.02)]\n    report = asyncio.run(run_batch(jobs, fixture_lookup, limit=1))\n    assert all(result.status == \"success\" for result in report.results.values())\n\n\ndef test_timeout_cleans_up_io():\n    async def demo():\n        cleaned = asyncio.Event()\n\n        async def blocked(job, attempt):\n            try:\n                await asyncio.Event().wait()\n            finally:\n                cleaned.set()\n",
      "highlight": [
        [
          93,
          101
        ]
      ],
      "goal": "Create a blocked lookup with cleanup",
      "mentor": [
        "Create a coroutine that waits on an unset event until cancellation arrives. Its finally block sets a cleanup signal so the test can verify that the underlying wait finished."
      ],
      "check": "Why wait on an event that is never set?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:57"
    },
    {
      "id": 58,
      "title": "Assert timeouts leave no pending tasks",
      "phase": "Test and verify",
      "path": "tests/test_batch.py",
      "snapshot": "import asyncio\n\nimport pytest\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\nfrom async_lookup.batch import Lookup, run_batch\nfrom async_lookup.cli import as_json\nfrom async_lookup.fixture import example_jobs, fixture_lookup\n\n\ndef test_five_results():\n    report = asyncio.run(run_batch(example_jobs(), fixture_lookup))\n    assert list(report.results) == list(\"abcde\")\n    assert {k: v.status for k, v in report.results.items()} == {\n        \"a\": \"success\", \"b\": \"success\", \"c\": \"error\", \"d\": \"timeout\", \"e\": \"success\"}\n    assert report.results[\"e\"].attempts == 2\n    assert report.results[\"c\"].attempts == report.results[\"d\"].attempts == 1\n    assert report.peak_active == 2\n    assert set(report.completion_order) == set(\"abcde\")\n    assert as_json(report)[\"results\"][\"e\"][\"value\"][\"id\"] == \"e\"\n\n\ndef test_completion_order_is_not_input_order():\n    async def demo():\n        first_started = asyncio.Event()\n        release_first = asyncio.Event()\n\n        async def controlled(job, attempt):\n            if job.id == \"a\":\n                first_started.set()\n                await release_first.wait()\n            else:\n                await first_started.wait()\n                release_first.set()\n            return SourceRecord(job.id, job.id, ())\n\n        jobs = [Lookup(\"a\", 0, 1), Lookup(\"b\", 0, 1)]\n        return await run_batch(jobs, controlled)\n\n    report = asyncio.run(demo())\n    assert list(report.results) == [\"a\", \"b\"]\n    assert report.completion_order == (\"b\", \"a\")\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_measured_limit(limit):\n    async def demo():\n        active = peak = 0\n\n        async def measured(job, attempt):\n            nonlocal active, peak\n            active += 1\n            peak = max(peak, active)\n            try:\n                await asyncio.sleep(0.01)\n                return SourceRecord(job.id, job.id, ())\n            finally:\n                active -= 1\n\n        jobs = [Lookup(str(i), 0, 1) for i in range(9)]\n        report = await run_batch(jobs, measured, limit=limit)\n        assert active == 0 and peak == report.peak_active == limit\n        assert len(report.results) == 9\n\n    asyncio.run(demo())\n\n\ndef test_exhausted_retry():\n    job = Lookup(\"x\", 0, 1, \"always_retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup)).results[\"x\"]\n    assert (result.status, result.attempts, result.error) == (\"error\", 2, \"transient_http\")\n\n\ndef test_no_retry_policy():\n    job = Lookup(\"x\", 0, 1, \"retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup, max_attempts=1)).results[\"x\"]\n    assert (result.status, result.attempts) == (\"error\", 1)\n\n\ndef test_timeout_includes_backoff():\n    job = Lookup(\"x\", 0, 0.02, \"always_retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup, backoff=0.2)).results[\"x\"]\n    assert (result.status, result.attempts) == (\"timeout\", 1)\n\n\ndef test_queue_wait_does_not_spend_budget():\n    jobs = [Lookup(\"a\", 0.05, 1), Lookup(\"b\", 0, 0.02)]\n    report = asyncio.run(run_batch(jobs, fixture_lookup, limit=1))\n    assert all(result.status == \"success\" for result in report.results.values())\n\n\ndef test_timeout_cleans_up_io():\n    async def demo():\n        cleaned = asyncio.Event()\n\n        async def blocked(job, attempt):\n            try:\n                await asyncio.Event().wait()\n            finally:\n                cleaned.set()\n\n        report = await run_batch([Lookup(\"x\", 0, 0.02)], blocked)\n        assert report.results[\"x\"].status == \"timeout\"\n        assert cleaned.is_set()\n        assert asyncio.all_tasks() == {asyncio.current_task()}\n\n    asyncio.run(demo())\n",
      "highlight": [
        [
          103,
          108
        ]
      ],
      "goal": "Assert timeouts leave no pending tasks",
      "mentor": [
        "Run the blocked lookup with a short deadline, assert the timeout result and cleanup signal, and inspect the event loop for leftover tasks. Only this test task should remain."
      ],
      "check": "What is expected after timeout cleanup?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:58"
    },
    {
      "id": 59,
      "title": "Track cancellation of running workers",
      "phase": "Test and verify",
      "path": "tests/test_batch.py",
      "snapshot": "import asyncio\n\nimport pytest\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\nfrom async_lookup.batch import Lookup, run_batch\nfrom async_lookup.cli import as_json\nfrom async_lookup.fixture import example_jobs, fixture_lookup\n\n\ndef test_five_results():\n    report = asyncio.run(run_batch(example_jobs(), fixture_lookup))\n    assert list(report.results) == list(\"abcde\")\n    assert {k: v.status for k, v in report.results.items()} == {\n        \"a\": \"success\", \"b\": \"success\", \"c\": \"error\", \"d\": \"timeout\", \"e\": \"success\"}\n    assert report.results[\"e\"].attempts == 2\n    assert report.results[\"c\"].attempts == report.results[\"d\"].attempts == 1\n    assert report.peak_active == 2\n    assert set(report.completion_order) == set(\"abcde\")\n    assert as_json(report)[\"results\"][\"e\"][\"value\"][\"id\"] == \"e\"\n\n\ndef test_completion_order_is_not_input_order():\n    async def demo():\n        first_started = asyncio.Event()\n        release_first = asyncio.Event()\n\n        async def controlled(job, attempt):\n            if job.id == \"a\":\n                first_started.set()\n                await release_first.wait()\n            else:\n                await first_started.wait()\n                release_first.set()\n            return SourceRecord(job.id, job.id, ())\n\n        jobs = [Lookup(\"a\", 0, 1), Lookup(\"b\", 0, 1)]\n        return await run_batch(jobs, controlled)\n\n    report = asyncio.run(demo())\n    assert list(report.results) == [\"a\", \"b\"]\n    assert report.completion_order == (\"b\", \"a\")\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_measured_limit(limit):\n    async def demo():\n        active = peak = 0\n\n        async def measured(job, attempt):\n            nonlocal active, peak\n            active += 1\n            peak = max(peak, active)\n            try:\n                await asyncio.sleep(0.01)\n                return SourceRecord(job.id, job.id, ())\n            finally:\n                active -= 1\n\n        jobs = [Lookup(str(i), 0, 1) for i in range(9)]\n        report = await run_batch(jobs, measured, limit=limit)\n        assert active == 0 and peak == report.peak_active == limit\n        assert len(report.results) == 9\n\n    asyncio.run(demo())\n\n\ndef test_exhausted_retry():\n    job = Lookup(\"x\", 0, 1, \"always_retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup)).results[\"x\"]\n    assert (result.status, result.attempts, result.error) == (\"error\", 2, \"transient_http\")\n\n\ndef test_no_retry_policy():\n    job = Lookup(\"x\", 0, 1, \"retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup, max_attempts=1)).results[\"x\"]\n    assert (result.status, result.attempts) == (\"error\", 1)\n\n\ndef test_timeout_includes_backoff():\n    job = Lookup(\"x\", 0, 0.02, \"always_retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup, backoff=0.2)).results[\"x\"]\n    assert (result.status, result.attempts) == (\"timeout\", 1)\n\n\ndef test_queue_wait_does_not_spend_budget():\n    jobs = [Lookup(\"a\", 0.05, 1), Lookup(\"b\", 0, 0.02)]\n    report = asyncio.run(run_batch(jobs, fixture_lookup, limit=1))\n    assert all(result.status == \"success\" for result in report.results.values())\n\n\ndef test_timeout_cleans_up_io():\n    async def demo():\n        cleaned = asyncio.Event()\n\n        async def blocked(job, attempt):\n            try:\n                await asyncio.Event().wait()\n            finally:\n                cleaned.set()\n\n        report = await run_batch([Lookup(\"x\", 0, 0.02)], blocked)\n        assert report.results[\"x\"].status == \"timeout\"\n        assert cleaned.is_set()\n        assert asyncio.all_tasks() == {asyncio.current_task()}\n\n    asyncio.run(demo())\n\n\ndef test_parent_cancellation_cleans_running_and_queued():\n    async def demo():\n        started = set()\n        cleaned = set()\n        two_started = asyncio.Event()\n\n        async def blocked(job, attempt):\n            started.add(job.id)\n            if len(started) == 2:\n",
      "highlight": [
        [
          111,
          119
        ]
      ],
      "goal": "Track cancellation of running workers",
      "mentor": [
        "Prepare started and cleaned ID sets and a signal that two concurrent jobs have been admitted. Each blocked lookup records its start before attempting its cooperative wait."
      ],
      "check": "Why wait for two starts before cancelling?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:59"
    },
    {
      "id": 60,
      "title": "Guarantee cancellation cleanup is observable",
      "phase": "Test and verify",
      "path": "tests/test_batch.py",
      "snapshot": "import asyncio\n\nimport pytest\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\nfrom async_lookup.batch import Lookup, run_batch\nfrom async_lookup.cli import as_json\nfrom async_lookup.fixture import example_jobs, fixture_lookup\n\n\ndef test_five_results():\n    report = asyncio.run(run_batch(example_jobs(), fixture_lookup))\n    assert list(report.results) == list(\"abcde\")\n    assert {k: v.status for k, v in report.results.items()} == {\n        \"a\": \"success\", \"b\": \"success\", \"c\": \"error\", \"d\": \"timeout\", \"e\": \"success\"}\n    assert report.results[\"e\"].attempts == 2\n    assert report.results[\"c\"].attempts == report.results[\"d\"].attempts == 1\n    assert report.peak_active == 2\n    assert set(report.completion_order) == set(\"abcde\")\n    assert as_json(report)[\"results\"][\"e\"][\"value\"][\"id\"] == \"e\"\n\n\ndef test_completion_order_is_not_input_order():\n    async def demo():\n        first_started = asyncio.Event()\n        release_first = asyncio.Event()\n\n        async def controlled(job, attempt):\n            if job.id == \"a\":\n                first_started.set()\n                await release_first.wait()\n            else:\n                await first_started.wait()\n                release_first.set()\n            return SourceRecord(job.id, job.id, ())\n\n        jobs = [Lookup(\"a\", 0, 1), Lookup(\"b\", 0, 1)]\n        return await run_batch(jobs, controlled)\n\n    report = asyncio.run(demo())\n    assert list(report.results) == [\"a\", \"b\"]\n    assert report.completion_order == (\"b\", \"a\")\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_measured_limit(limit):\n    async def demo():\n        active = peak = 0\n\n        async def measured(job, attempt):\n            nonlocal active, peak\n            active += 1\n            peak = max(peak, active)\n            try:\n                await asyncio.sleep(0.01)\n                return SourceRecord(job.id, job.id, ())\n            finally:\n                active -= 1\n\n        jobs = [Lookup(str(i), 0, 1) for i in range(9)]\n        report = await run_batch(jobs, measured, limit=limit)\n        assert active == 0 and peak == report.peak_active == limit\n        assert len(report.results) == 9\n\n    asyncio.run(demo())\n\n\ndef test_exhausted_retry():\n    job = Lookup(\"x\", 0, 1, \"always_retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup)).results[\"x\"]\n    assert (result.status, result.attempts, result.error) == (\"error\", 2, \"transient_http\")\n\n\ndef test_no_retry_policy():\n    job = Lookup(\"x\", 0, 1, \"retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup, max_attempts=1)).results[\"x\"]\n    assert (result.status, result.attempts) == (\"error\", 1)\n\n\ndef test_timeout_includes_backoff():\n    job = Lookup(\"x\", 0, 0.02, \"always_retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup, backoff=0.2)).results[\"x\"]\n    assert (result.status, result.attempts) == (\"timeout\", 1)\n\n\ndef test_queue_wait_does_not_spend_budget():\n    jobs = [Lookup(\"a\", 0.05, 1), Lookup(\"b\", 0, 0.02)]\n    report = asyncio.run(run_batch(jobs, fixture_lookup, limit=1))\n    assert all(result.status == \"success\" for result in report.results.values())\n\n\ndef test_timeout_cleans_up_io():\n    async def demo():\n        cleaned = asyncio.Event()\n\n        async def blocked(job, attempt):\n            try:\n                await asyncio.Event().wait()\n            finally:\n                cleaned.set()\n\n        report = await run_batch([Lookup(\"x\", 0, 0.02)], blocked)\n        assert report.results[\"x\"].status == \"timeout\"\n        assert cleaned.is_set()\n        assert asyncio.all_tasks() == {asyncio.current_task()}\n\n    asyncio.run(demo())\n\n\ndef test_parent_cancellation_cleans_running_and_queued():\n    async def demo():\n        started = set()\n        cleaned = set()\n        two_started = asyncio.Event()\n\n        async def blocked(job, attempt):\n            started.add(job.id)\n            if len(started) == 2:\n                two_started.set()\n            try:\n                await asyncio.Event().wait()\n            finally:\n                cleaned.add(job.id)\n",
      "highlight": [
        [
          120,
          124
        ]
      ],
      "goal": "Guarantee cancellation cleanup is observable",
      "mentor": [
        "Set the signal when both slots are occupied, then block the active tasks until cancellation. Each finally block records its ID so cleanup can be compared with starts."
      ],
      "check": "How is worker cleanup observed?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:60"
    },
    {
      "id": 61,
      "title": "Cancel the parent with queued jobs",
      "phase": "Test and verify",
      "path": "tests/test_batch.py",
      "snapshot": "import asyncio\n\nimport pytest\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\nfrom async_lookup.batch import Lookup, run_batch\nfrom async_lookup.cli import as_json\nfrom async_lookup.fixture import example_jobs, fixture_lookup\n\n\ndef test_five_results():\n    report = asyncio.run(run_batch(example_jobs(), fixture_lookup))\n    assert list(report.results) == list(\"abcde\")\n    assert {k: v.status for k, v in report.results.items()} == {\n        \"a\": \"success\", \"b\": \"success\", \"c\": \"error\", \"d\": \"timeout\", \"e\": \"success\"}\n    assert report.results[\"e\"].attempts == 2\n    assert report.results[\"c\"].attempts == report.results[\"d\"].attempts == 1\n    assert report.peak_active == 2\n    assert set(report.completion_order) == set(\"abcde\")\n    assert as_json(report)[\"results\"][\"e\"][\"value\"][\"id\"] == \"e\"\n\n\ndef test_completion_order_is_not_input_order():\n    async def demo():\n        first_started = asyncio.Event()\n        release_first = asyncio.Event()\n\n        async def controlled(job, attempt):\n            if job.id == \"a\":\n                first_started.set()\n                await release_first.wait()\n            else:\n                await first_started.wait()\n                release_first.set()\n            return SourceRecord(job.id, job.id, ())\n\n        jobs = [Lookup(\"a\", 0, 1), Lookup(\"b\", 0, 1)]\n        return await run_batch(jobs, controlled)\n\n    report = asyncio.run(demo())\n    assert list(report.results) == [\"a\", \"b\"]\n    assert report.completion_order == (\"b\", \"a\")\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_measured_limit(limit):\n    async def demo():\n        active = peak = 0\n\n        async def measured(job, attempt):\n            nonlocal active, peak\n            active += 1\n            peak = max(peak, active)\n            try:\n                await asyncio.sleep(0.01)\n                return SourceRecord(job.id, job.id, ())\n            finally:\n                active -= 1\n\n        jobs = [Lookup(str(i), 0, 1) for i in range(9)]\n        report = await run_batch(jobs, measured, limit=limit)\n        assert active == 0 and peak == report.peak_active == limit\n        assert len(report.results) == 9\n\n    asyncio.run(demo())\n\n\ndef test_exhausted_retry():\n    job = Lookup(\"x\", 0, 1, \"always_retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup)).results[\"x\"]\n    assert (result.status, result.attempts, result.error) == (\"error\", 2, \"transient_http\")\n\n\ndef test_no_retry_policy():\n    job = Lookup(\"x\", 0, 1, \"retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup, max_attempts=1)).results[\"x\"]\n    assert (result.status, result.attempts) == (\"error\", 1)\n\n\ndef test_timeout_includes_backoff():\n    job = Lookup(\"x\", 0, 0.02, \"always_retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup, backoff=0.2)).results[\"x\"]\n    assert (result.status, result.attempts) == (\"timeout\", 1)\n\n\ndef test_queue_wait_does_not_spend_budget():\n    jobs = [Lookup(\"a\", 0.05, 1), Lookup(\"b\", 0, 0.02)]\n    report = asyncio.run(run_batch(jobs, fixture_lookup, limit=1))\n    assert all(result.status == \"success\" for result in report.results.values())\n\n\ndef test_timeout_cleans_up_io():\n    async def demo():\n        cleaned = asyncio.Event()\n\n        async def blocked(job, attempt):\n            try:\n                await asyncio.Event().wait()\n            finally:\n                cleaned.set()\n\n        report = await run_batch([Lookup(\"x\", 0, 0.02)], blocked)\n        assert report.results[\"x\"].status == \"timeout\"\n        assert cleaned.is_set()\n        assert asyncio.all_tasks() == {asyncio.current_task()}\n\n    asyncio.run(demo())\n\n\ndef test_parent_cancellation_cleans_running_and_queued():\n    async def demo():\n        started = set()\n        cleaned = set()\n        two_started = asyncio.Event()\n\n        async def blocked(job, attempt):\n            started.add(job.id)\n            if len(started) == 2:\n                two_started.set()\n            try:\n                await asyncio.Event().wait()\n            finally:\n                cleaned.add(job.id)\n\n        jobs = [Lookup(str(i), 0, 10) for i in range(5)]\n        batch = asyncio.create_task(run_batch(jobs, blocked))\n        await asyncio.wait_for(two_started.wait(), 1)\n        batch.cancel()\n        with pytest.raises(asyncio.CancelledError):\n            await asyncio.wait_for(batch, 1)\n",
      "highlight": [
        [
          126,
          131
        ]
      ],
      "goal": "Cancel the parent with queued jobs",
      "mentor": [
        "Schedule five jobs at the default capacity of two, wait for the admission signal, and cancel the parent. The test requires CancelledError to propagate rather than report success."
      ],
      "check": "Should parent cancellation become a normal successful report?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:61"
    },
    {
      "id": 62,
      "title": "Prove running and queued tasks are gone",
      "phase": "Test and verify",
      "path": "tests/test_batch.py",
      "snapshot": "import asyncio\n\nimport pytest\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\nfrom async_lookup.batch import Lookup, run_batch\nfrom async_lookup.cli import as_json\nfrom async_lookup.fixture import example_jobs, fixture_lookup\n\n\ndef test_five_results():\n    report = asyncio.run(run_batch(example_jobs(), fixture_lookup))\n    assert list(report.results) == list(\"abcde\")\n    assert {k: v.status for k, v in report.results.items()} == {\n        \"a\": \"success\", \"b\": \"success\", \"c\": \"error\", \"d\": \"timeout\", \"e\": \"success\"}\n    assert report.results[\"e\"].attempts == 2\n    assert report.results[\"c\"].attempts == report.results[\"d\"].attempts == 1\n    assert report.peak_active == 2\n    assert set(report.completion_order) == set(\"abcde\")\n    assert as_json(report)[\"results\"][\"e\"][\"value\"][\"id\"] == \"e\"\n\n\ndef test_completion_order_is_not_input_order():\n    async def demo():\n        first_started = asyncio.Event()\n        release_first = asyncio.Event()\n\n        async def controlled(job, attempt):\n            if job.id == \"a\":\n                first_started.set()\n                await release_first.wait()\n            else:\n                await first_started.wait()\n                release_first.set()\n            return SourceRecord(job.id, job.id, ())\n\n        jobs = [Lookup(\"a\", 0, 1), Lookup(\"b\", 0, 1)]\n        return await run_batch(jobs, controlled)\n\n    report = asyncio.run(demo())\n    assert list(report.results) == [\"a\", \"b\"]\n    assert report.completion_order == (\"b\", \"a\")\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_measured_limit(limit):\n    async def demo():\n        active = peak = 0\n\n        async def measured(job, attempt):\n            nonlocal active, peak\n            active += 1\n            peak = max(peak, active)\n            try:\n                await asyncio.sleep(0.01)\n                return SourceRecord(job.id, job.id, ())\n            finally:\n                active -= 1\n\n        jobs = [Lookup(str(i), 0, 1) for i in range(9)]\n        report = await run_batch(jobs, measured, limit=limit)\n        assert active == 0 and peak == report.peak_active == limit\n        assert len(report.results) == 9\n\n    asyncio.run(demo())\n\n\ndef test_exhausted_retry():\n    job = Lookup(\"x\", 0, 1, \"always_retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup)).results[\"x\"]\n    assert (result.status, result.attempts, result.error) == (\"error\", 2, \"transient_http\")\n\n\ndef test_no_retry_policy():\n    job = Lookup(\"x\", 0, 1, \"retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup, max_attempts=1)).results[\"x\"]\n    assert (result.status, result.attempts) == (\"error\", 1)\n\n\ndef test_timeout_includes_backoff():\n    job = Lookup(\"x\", 0, 0.02, \"always_retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup, backoff=0.2)).results[\"x\"]\n    assert (result.status, result.attempts) == (\"timeout\", 1)\n\n\ndef test_queue_wait_does_not_spend_budget():\n    jobs = [Lookup(\"a\", 0.05, 1), Lookup(\"b\", 0, 0.02)]\n    report = asyncio.run(run_batch(jobs, fixture_lookup, limit=1))\n    assert all(result.status == \"success\" for result in report.results.values())\n\n\ndef test_timeout_cleans_up_io():\n    async def demo():\n        cleaned = asyncio.Event()\n\n        async def blocked(job, attempt):\n            try:\n                await asyncio.Event().wait()\n            finally:\n                cleaned.set()\n\n        report = await run_batch([Lookup(\"x\", 0, 0.02)], blocked)\n        assert report.results[\"x\"].status == \"timeout\"\n        assert cleaned.is_set()\n        assert asyncio.all_tasks() == {asyncio.current_task()}\n\n    asyncio.run(demo())\n\n\ndef test_parent_cancellation_cleans_running_and_queued():\n    async def demo():\n        started = set()\n        cleaned = set()\n        two_started = asyncio.Event()\n\n        async def blocked(job, attempt):\n            started.add(job.id)\n            if len(started) == 2:\n                two_started.set()\n            try:\n                await asyncio.Event().wait()\n            finally:\n                cleaned.add(job.id)\n\n        jobs = [Lookup(str(i), 0, 10) for i in range(5)]\n        batch = asyncio.create_task(run_batch(jobs, blocked))\n        await asyncio.wait_for(two_started.wait(), 1)\n        batch.cancel()\n        with pytest.raises(asyncio.CancelledError):\n            await asyncio.wait_for(batch, 1)\n        assert len(started) == 2 and cleaned == started\n        assert asyncio.all_tasks() == {asyncio.current_task()}\n\n    asyncio.run(demo())\n",
      "highlight": [
        [
          132,
          135
        ]
      ],
      "goal": "Prove running and queued tasks are gone",
      "mentor": [
        "After parent cancellation, verify only two jobs actually entered the operation and both cleaned up. Check the loop has no remaining runner tasks, including those previously queued."
      ],
      "check": "What happens to the three queued workers?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:62"
    },
    {
      "id": 63,
      "title": "Verify an ordinary unexpected failure stays isolated",
      "phase": "Test and verify",
      "path": "tests/test_batch.py",
      "snapshot": "import asyncio\n\nimport pytest\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\nfrom async_lookup.batch import Lookup, run_batch\nfrom async_lookup.cli import as_json\nfrom async_lookup.fixture import example_jobs, fixture_lookup\n\n\ndef test_five_results():\n    report = asyncio.run(run_batch(example_jobs(), fixture_lookup))\n    assert list(report.results) == list(\"abcde\")\n    assert {k: v.status for k, v in report.results.items()} == {\n        \"a\": \"success\", \"b\": \"success\", \"c\": \"error\", \"d\": \"timeout\", \"e\": \"success\"}\n    assert report.results[\"e\"].attempts == 2\n    assert report.results[\"c\"].attempts == report.results[\"d\"].attempts == 1\n    assert report.peak_active == 2\n    assert set(report.completion_order) == set(\"abcde\")\n    assert as_json(report)[\"results\"][\"e\"][\"value\"][\"id\"] == \"e\"\n\n\ndef test_completion_order_is_not_input_order():\n    async def demo():\n        first_started = asyncio.Event()\n        release_first = asyncio.Event()\n\n        async def controlled(job, attempt):\n            if job.id == \"a\":\n                first_started.set()\n                await release_first.wait()\n            else:\n                await first_started.wait()\n                release_first.set()\n            return SourceRecord(job.id, job.id, ())\n\n        jobs = [Lookup(\"a\", 0, 1), Lookup(\"b\", 0, 1)]\n        return await run_batch(jobs, controlled)\n\n    report = asyncio.run(demo())\n    assert list(report.results) == [\"a\", \"b\"]\n    assert report.completion_order == (\"b\", \"a\")\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_measured_limit(limit):\n    async def demo():\n        active = peak = 0\n\n        async def measured(job, attempt):\n            nonlocal active, peak\n            active += 1\n            peak = max(peak, active)\n            try:\n                await asyncio.sleep(0.01)\n                return SourceRecord(job.id, job.id, ())\n            finally:\n                active -= 1\n\n        jobs = [Lookup(str(i), 0, 1) for i in range(9)]\n        report = await run_batch(jobs, measured, limit=limit)\n        assert active == 0 and peak == report.peak_active == limit\n        assert len(report.results) == 9\n\n    asyncio.run(demo())\n\n\ndef test_exhausted_retry():\n    job = Lookup(\"x\", 0, 1, \"always_retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup)).results[\"x\"]\n    assert (result.status, result.attempts, result.error) == (\"error\", 2, \"transient_http\")\n\n\ndef test_no_retry_policy():\n    job = Lookup(\"x\", 0, 1, \"retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup, max_attempts=1)).results[\"x\"]\n    assert (result.status, result.attempts) == (\"error\", 1)\n\n\ndef test_timeout_includes_backoff():\n    job = Lookup(\"x\", 0, 0.02, \"always_retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup, backoff=0.2)).results[\"x\"]\n    assert (result.status, result.attempts) == (\"timeout\", 1)\n\n\ndef test_queue_wait_does_not_spend_budget():\n    jobs = [Lookup(\"a\", 0.05, 1), Lookup(\"b\", 0, 0.02)]\n    report = asyncio.run(run_batch(jobs, fixture_lookup, limit=1))\n    assert all(result.status == \"success\" for result in report.results.values())\n\n\ndef test_timeout_cleans_up_io():\n    async def demo():\n        cleaned = asyncio.Event()\n\n        async def blocked(job, attempt):\n            try:\n                await asyncio.Event().wait()\n            finally:\n                cleaned.set()\n\n        report = await run_batch([Lookup(\"x\", 0, 0.02)], blocked)\n        assert report.results[\"x\"].status == \"timeout\"\n        assert cleaned.is_set()\n        assert asyncio.all_tasks() == {asyncio.current_task()}\n\n    asyncio.run(demo())\n\n\ndef test_parent_cancellation_cleans_running_and_queued():\n    async def demo():\n        started = set()\n        cleaned = set()\n        two_started = asyncio.Event()\n\n        async def blocked(job, attempt):\n            started.add(job.id)\n            if len(started) == 2:\n                two_started.set()\n            try:\n                await asyncio.Event().wait()\n            finally:\n                cleaned.add(job.id)\n\n        jobs = [Lookup(str(i), 0, 10) for i in range(5)]\n        batch = asyncio.create_task(run_batch(jobs, blocked))\n        await asyncio.wait_for(two_started.wait(), 1)\n        batch.cancel()\n        with pytest.raises(asyncio.CancelledError):\n            await asyncio.wait_for(batch, 1)\n        assert len(started) == 2 and cleaned == started\n        assert asyncio.all_tasks() == {asyncio.current_task()}\n\n    asyncio.run(demo())\n\n\ndef test_unexpected_failure_isolated():\n    async def lookup(job, attempt):\n        if job.id == \"bad\":\n            raise RuntimeError(\"private detail\")\n        return SourceRecord(job.id, job.id, ())\n\n    report = asyncio.run(run_batch([Lookup(\"bad\", 0, 1), Lookup(\"good\", 0, 1)], lookup))\n    assert report.results[\"bad\"].error == \"lookup_failed\"\n    assert report.results[\"good\"].status == \"success\"\n",
      "highlight": [
        [
          138,
          146
        ]
      ],
      "goal": "Verify an ordinary unexpected failure stays isolated",
      "mentor": [
        "Inject a lookup that raises an unexpected exception for one ID and returns a typed record for another. Verify the failing job cannot remove the successful sibling result."
      ],
      "check": "Why not expose exception details in the error record?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:63"
    },
    {
      "id": 64,
      "title": "Test rejection of a mismatched record ID",
      "phase": "Test and verify",
      "path": "tests/test_batch.py",
      "snapshot": "import asyncio\n\nimport pytest\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\nfrom async_lookup.batch import Lookup, run_batch\nfrom async_lookup.cli import as_json\nfrom async_lookup.fixture import example_jobs, fixture_lookup\n\n\ndef test_five_results():\n    report = asyncio.run(run_batch(example_jobs(), fixture_lookup))\n    assert list(report.results) == list(\"abcde\")\n    assert {k: v.status for k, v in report.results.items()} == {\n        \"a\": \"success\", \"b\": \"success\", \"c\": \"error\", \"d\": \"timeout\", \"e\": \"success\"}\n    assert report.results[\"e\"].attempts == 2\n    assert report.results[\"c\"].attempts == report.results[\"d\"].attempts == 1\n    assert report.peak_active == 2\n    assert set(report.completion_order) == set(\"abcde\")\n    assert as_json(report)[\"results\"][\"e\"][\"value\"][\"id\"] == \"e\"\n\n\ndef test_completion_order_is_not_input_order():\n    async def demo():\n        first_started = asyncio.Event()\n        release_first = asyncio.Event()\n\n        async def controlled(job, attempt):\n            if job.id == \"a\":\n                first_started.set()\n                await release_first.wait()\n            else:\n                await first_started.wait()\n                release_first.set()\n            return SourceRecord(job.id, job.id, ())\n\n        jobs = [Lookup(\"a\", 0, 1), Lookup(\"b\", 0, 1)]\n        return await run_batch(jobs, controlled)\n\n    report = asyncio.run(demo())\n    assert list(report.results) == [\"a\", \"b\"]\n    assert report.completion_order == (\"b\", \"a\")\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_measured_limit(limit):\n    async def demo():\n        active = peak = 0\n\n        async def measured(job, attempt):\n            nonlocal active, peak\n            active += 1\n            peak = max(peak, active)\n            try:\n                await asyncio.sleep(0.01)\n                return SourceRecord(job.id, job.id, ())\n            finally:\n                active -= 1\n\n        jobs = [Lookup(str(i), 0, 1) for i in range(9)]\n        report = await run_batch(jobs, measured, limit=limit)\n        assert active == 0 and peak == report.peak_active == limit\n        assert len(report.results) == 9\n\n    asyncio.run(demo())\n\n\ndef test_exhausted_retry():\n    job = Lookup(\"x\", 0, 1, \"always_retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup)).results[\"x\"]\n    assert (result.status, result.attempts, result.error) == (\"error\", 2, \"transient_http\")\n\n\ndef test_no_retry_policy():\n    job = Lookup(\"x\", 0, 1, \"retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup, max_attempts=1)).results[\"x\"]\n    assert (result.status, result.attempts) == (\"error\", 1)\n\n\ndef test_timeout_includes_backoff():\n    job = Lookup(\"x\", 0, 0.02, \"always_retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup, backoff=0.2)).results[\"x\"]\n    assert (result.status, result.attempts) == (\"timeout\", 1)\n\n\ndef test_queue_wait_does_not_spend_budget():\n    jobs = [Lookup(\"a\", 0.05, 1), Lookup(\"b\", 0, 0.02)]\n    report = asyncio.run(run_batch(jobs, fixture_lookup, limit=1))\n    assert all(result.status == \"success\" for result in report.results.values())\n\n\ndef test_timeout_cleans_up_io():\n    async def demo():\n        cleaned = asyncio.Event()\n\n        async def blocked(job, attempt):\n            try:\n                await asyncio.Event().wait()\n            finally:\n                cleaned.set()\n\n        report = await run_batch([Lookup(\"x\", 0, 0.02)], blocked)\n        assert report.results[\"x\"].status == \"timeout\"\n        assert cleaned.is_set()\n        assert asyncio.all_tasks() == {asyncio.current_task()}\n\n    asyncio.run(demo())\n\n\ndef test_parent_cancellation_cleans_running_and_queued():\n    async def demo():\n        started = set()\n        cleaned = set()\n        two_started = asyncio.Event()\n\n        async def blocked(job, attempt):\n            started.add(job.id)\n            if len(started) == 2:\n                two_started.set()\n            try:\n                await asyncio.Event().wait()\n            finally:\n                cleaned.add(job.id)\n\n        jobs = [Lookup(str(i), 0, 10) for i in range(5)]\n        batch = asyncio.create_task(run_batch(jobs, blocked))\n        await asyncio.wait_for(two_started.wait(), 1)\n        batch.cancel()\n        with pytest.raises(asyncio.CancelledError):\n            await asyncio.wait_for(batch, 1)\n        assert len(started) == 2 and cleaned == started\n        assert asyncio.all_tasks() == {asyncio.current_task()}\n\n    asyncio.run(demo())\n\n\ndef test_unexpected_failure_isolated():\n    async def lookup(job, attempt):\n        if job.id == \"bad\":\n            raise RuntimeError(\"private detail\")\n        return SourceRecord(job.id, job.id, ())\n\n    report = asyncio.run(run_batch([Lookup(\"bad\", 0, 1), Lookup(\"good\", 0, 1)], lookup))\n    assert report.results[\"bad\"].error == \"lookup_failed\"\n    assert report.results[\"good\"].status == \"success\"\n\n\ndef test_wrong_record_id_rejected():\n    async def wrong(job, attempt):\n        return SourceRecord(\"wrong\", \"Wrong\", ())\n\n    result = asyncio.run(run_batch([Lookup(\"x\", 0, 1)], wrong)).results[\"x\"]\n    assert result.error == \"invalid_record\" and result.value is None\n",
      "highlight": [
        [
          149,
          154
        ]
      ],
      "goal": "Test rejection of a mismatched record ID",
      "mentor": [
        "Inject a lookup returning a valid record with the wrong ID. The scheduler must reject the value rather than associate a different input’s source with this job."
      ],
      "check": "Can a record of the correct type still be invalid?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:64"
    },
    {
      "id": 65,
      "title": "Test an empty batch",
      "phase": "Test and verify",
      "path": "tests/test_batch.py",
      "snapshot": "import asyncio\n\nimport pytest\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\nfrom async_lookup.batch import Lookup, run_batch\nfrom async_lookup.cli import as_json\nfrom async_lookup.fixture import example_jobs, fixture_lookup\n\n\ndef test_five_results():\n    report = asyncio.run(run_batch(example_jobs(), fixture_lookup))\n    assert list(report.results) == list(\"abcde\")\n    assert {k: v.status for k, v in report.results.items()} == {\n        \"a\": \"success\", \"b\": \"success\", \"c\": \"error\", \"d\": \"timeout\", \"e\": \"success\"}\n    assert report.results[\"e\"].attempts == 2\n    assert report.results[\"c\"].attempts == report.results[\"d\"].attempts == 1\n    assert report.peak_active == 2\n    assert set(report.completion_order) == set(\"abcde\")\n    assert as_json(report)[\"results\"][\"e\"][\"value\"][\"id\"] == \"e\"\n\n\ndef test_completion_order_is_not_input_order():\n    async def demo():\n        first_started = asyncio.Event()\n        release_first = asyncio.Event()\n\n        async def controlled(job, attempt):\n            if job.id == \"a\":\n                first_started.set()\n                await release_first.wait()\n            else:\n                await first_started.wait()\n                release_first.set()\n            return SourceRecord(job.id, job.id, ())\n\n        jobs = [Lookup(\"a\", 0, 1), Lookup(\"b\", 0, 1)]\n        return await run_batch(jobs, controlled)\n\n    report = asyncio.run(demo())\n    assert list(report.results) == [\"a\", \"b\"]\n    assert report.completion_order == (\"b\", \"a\")\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_measured_limit(limit):\n    async def demo():\n        active = peak = 0\n\n        async def measured(job, attempt):\n            nonlocal active, peak\n            active += 1\n            peak = max(peak, active)\n            try:\n                await asyncio.sleep(0.01)\n                return SourceRecord(job.id, job.id, ())\n            finally:\n                active -= 1\n\n        jobs = [Lookup(str(i), 0, 1) for i in range(9)]\n        report = await run_batch(jobs, measured, limit=limit)\n        assert active == 0 and peak == report.peak_active == limit\n        assert len(report.results) == 9\n\n    asyncio.run(demo())\n\n\ndef test_exhausted_retry():\n    job = Lookup(\"x\", 0, 1, \"always_retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup)).results[\"x\"]\n    assert (result.status, result.attempts, result.error) == (\"error\", 2, \"transient_http\")\n\n\ndef test_no_retry_policy():\n    job = Lookup(\"x\", 0, 1, \"retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup, max_attempts=1)).results[\"x\"]\n    assert (result.status, result.attempts) == (\"error\", 1)\n\n\ndef test_timeout_includes_backoff():\n    job = Lookup(\"x\", 0, 0.02, \"always_retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup, backoff=0.2)).results[\"x\"]\n    assert (result.status, result.attempts) == (\"timeout\", 1)\n\n\ndef test_queue_wait_does_not_spend_budget():\n    jobs = [Lookup(\"a\", 0.05, 1), Lookup(\"b\", 0, 0.02)]\n    report = asyncio.run(run_batch(jobs, fixture_lookup, limit=1))\n    assert all(result.status == \"success\" for result in report.results.values())\n\n\ndef test_timeout_cleans_up_io():\n    async def demo():\n        cleaned = asyncio.Event()\n\n        async def blocked(job, attempt):\n            try:\n                await asyncio.Event().wait()\n            finally:\n                cleaned.set()\n\n        report = await run_batch([Lookup(\"x\", 0, 0.02)], blocked)\n        assert report.results[\"x\"].status == \"timeout\"\n        assert cleaned.is_set()\n        assert asyncio.all_tasks() == {asyncio.current_task()}\n\n    asyncio.run(demo())\n\n\ndef test_parent_cancellation_cleans_running_and_queued():\n    async def demo():\n        started = set()\n        cleaned = set()\n        two_started = asyncio.Event()\n\n        async def blocked(job, attempt):\n            started.add(job.id)\n            if len(started) == 2:\n                two_started.set()\n            try:\n                await asyncio.Event().wait()\n            finally:\n                cleaned.add(job.id)\n\n        jobs = [Lookup(str(i), 0, 10) for i in range(5)]\n        batch = asyncio.create_task(run_batch(jobs, blocked))\n        await asyncio.wait_for(two_started.wait(), 1)\n        batch.cancel()\n        with pytest.raises(asyncio.CancelledError):\n            await asyncio.wait_for(batch, 1)\n        assert len(started) == 2 and cleaned == started\n        assert asyncio.all_tasks() == {asyncio.current_task()}\n\n    asyncio.run(demo())\n\n\ndef test_unexpected_failure_isolated():\n    async def lookup(job, attempt):\n        if job.id == \"bad\":\n            raise RuntimeError(\"private detail\")\n        return SourceRecord(job.id, job.id, ())\n\n    report = asyncio.run(run_batch([Lookup(\"bad\", 0, 1), Lookup(\"good\", 0, 1)], lookup))\n    assert report.results[\"bad\"].error == \"lookup_failed\"\n    assert report.results[\"good\"].status == \"success\"\n\n\ndef test_wrong_record_id_rejected():\n    async def wrong(job, attempt):\n        return SourceRecord(\"wrong\", \"Wrong\", ())\n\n    result = asyncio.run(run_batch([Lookup(\"x\", 0, 1)], wrong)).results[\"x\"]\n    assert result.error == \"invalid_record\" and result.value is None\n\n\ndef test_empty_batch():\n    report = asyncio.run(run_batch([], fixture_lookup))\n    assert report.results == {} and report.completion_order == () and report.peak_active == 0\n",
      "highlight": [
        [
          157,
          159
        ]
      ],
      "goal": "Test an empty batch",
      "mentor": [
        "Run the batch with no submitted jobs. A well-defined empty result has no records, no completion history, and no active work instead of raising an unnecessary exception."
      ],
      "check": "What peak is expected for an empty batch?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:65"
    },
    {
      "id": 66,
      "title": "Parameterize invalid IDs and timers",
      "phase": "Test and verify",
      "path": "tests/test_batch.py",
      "snapshot": "import asyncio\n\nimport pytest\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\nfrom async_lookup.batch import Lookup, run_batch\nfrom async_lookup.cli import as_json\nfrom async_lookup.fixture import example_jobs, fixture_lookup\n\n\ndef test_five_results():\n    report = asyncio.run(run_batch(example_jobs(), fixture_lookup))\n    assert list(report.results) == list(\"abcde\")\n    assert {k: v.status for k, v in report.results.items()} == {\n        \"a\": \"success\", \"b\": \"success\", \"c\": \"error\", \"d\": \"timeout\", \"e\": \"success\"}\n    assert report.results[\"e\"].attempts == 2\n    assert report.results[\"c\"].attempts == report.results[\"d\"].attempts == 1\n    assert report.peak_active == 2\n    assert set(report.completion_order) == set(\"abcde\")\n    assert as_json(report)[\"results\"][\"e\"][\"value\"][\"id\"] == \"e\"\n\n\ndef test_completion_order_is_not_input_order():\n    async def demo():\n        first_started = asyncio.Event()\n        release_first = asyncio.Event()\n\n        async def controlled(job, attempt):\n            if job.id == \"a\":\n                first_started.set()\n                await release_first.wait()\n            else:\n                await first_started.wait()\n                release_first.set()\n            return SourceRecord(job.id, job.id, ())\n\n        jobs = [Lookup(\"a\", 0, 1), Lookup(\"b\", 0, 1)]\n        return await run_batch(jobs, controlled)\n\n    report = asyncio.run(demo())\n    assert list(report.results) == [\"a\", \"b\"]\n    assert report.completion_order == (\"b\", \"a\")\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_measured_limit(limit):\n    async def demo():\n        active = peak = 0\n\n        async def measured(job, attempt):\n            nonlocal active, peak\n            active += 1\n            peak = max(peak, active)\n            try:\n                await asyncio.sleep(0.01)\n                return SourceRecord(job.id, job.id, ())\n            finally:\n                active -= 1\n\n        jobs = [Lookup(str(i), 0, 1) for i in range(9)]\n        report = await run_batch(jobs, measured, limit=limit)\n        assert active == 0 and peak == report.peak_active == limit\n        assert len(report.results) == 9\n\n    asyncio.run(demo())\n\n\ndef test_exhausted_retry():\n    job = Lookup(\"x\", 0, 1, \"always_retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup)).results[\"x\"]\n    assert (result.status, result.attempts, result.error) == (\"error\", 2, \"transient_http\")\n\n\ndef test_no_retry_policy():\n    job = Lookup(\"x\", 0, 1, \"retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup, max_attempts=1)).results[\"x\"]\n    assert (result.status, result.attempts) == (\"error\", 1)\n\n\ndef test_timeout_includes_backoff():\n    job = Lookup(\"x\", 0, 0.02, \"always_retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup, backoff=0.2)).results[\"x\"]\n    assert (result.status, result.attempts) == (\"timeout\", 1)\n\n\ndef test_queue_wait_does_not_spend_budget():\n    jobs = [Lookup(\"a\", 0.05, 1), Lookup(\"b\", 0, 0.02)]\n    report = asyncio.run(run_batch(jobs, fixture_lookup, limit=1))\n    assert all(result.status == \"success\" for result in report.results.values())\n\n\ndef test_timeout_cleans_up_io():\n    async def demo():\n        cleaned = asyncio.Event()\n\n        async def blocked(job, attempt):\n            try:\n                await asyncio.Event().wait()\n            finally:\n                cleaned.set()\n\n        report = await run_batch([Lookup(\"x\", 0, 0.02)], blocked)\n        assert report.results[\"x\"].status == \"timeout\"\n        assert cleaned.is_set()\n        assert asyncio.all_tasks() == {asyncio.current_task()}\n\n    asyncio.run(demo())\n\n\ndef test_parent_cancellation_cleans_running_and_queued():\n    async def demo():\n        started = set()\n        cleaned = set()\n        two_started = asyncio.Event()\n\n        async def blocked(job, attempt):\n            started.add(job.id)\n            if len(started) == 2:\n                two_started.set()\n            try:\n                await asyncio.Event().wait()\n            finally:\n                cleaned.add(job.id)\n\n        jobs = [Lookup(str(i), 0, 10) for i in range(5)]\n        batch = asyncio.create_task(run_batch(jobs, blocked))\n        await asyncio.wait_for(two_started.wait(), 1)\n        batch.cancel()\n        with pytest.raises(asyncio.CancelledError):\n            await asyncio.wait_for(batch, 1)\n        assert len(started) == 2 and cleaned == started\n        assert asyncio.all_tasks() == {asyncio.current_task()}\n\n    asyncio.run(demo())\n\n\ndef test_unexpected_failure_isolated():\n    async def lookup(job, attempt):\n        if job.id == \"bad\":\n            raise RuntimeError(\"private detail\")\n        return SourceRecord(job.id, job.id, ())\n\n    report = asyncio.run(run_batch([Lookup(\"bad\", 0, 1), Lookup(\"good\", 0, 1)], lookup))\n    assert report.results[\"bad\"].error == \"lookup_failed\"\n    assert report.results[\"good\"].status == \"success\"\n\n\ndef test_wrong_record_id_rejected():\n    async def wrong(job, attempt):\n        return SourceRecord(\"wrong\", \"Wrong\", ())\n\n    result = asyncio.run(run_batch([Lookup(\"x\", 0, 1)], wrong)).results[\"x\"]\n    assert result.error == \"invalid_record\" and result.value is None\n\n\ndef test_empty_batch():\n    report = asyncio.run(run_batch([], fixture_lookup))\n    assert report.results == {} and report.completion_order == () and report.peak_active == 0\n\n\n@pytest.mark.parametrize(\"jobs,options\", [\n    ([Lookup(\"x\", 0, 1), Lookup(\"x\", 0, 1)], {}),\n    ([Lookup(\"\", 0, 1)], {}),\n    ([Lookup(\" x\", 0, 1)], {}),\n    ([Lookup(\"x\", -1, 1)], {}),\n    ([Lookup(\"x\", 0, float(\"inf\"))], {}),\n    ([Lookup(\"x\", 0, 0)], {}),\n",
      "highlight": [
        [
          162,
          168
        ]
      ],
      "goal": "Parameterize invalid IDs and timers",
      "mentor": [
        "Construct malformed input cases covering duplicate, empty and whitespace-padded IDs and invalid delay or timeout values. All should be rejected before any coroutine begins simulated I/O."
      ],
      "check": "Which invalid timer values are covered here?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:66"
    },
    {
      "id": 67,
      "title": "Parameterize invalid execution settings",
      "phase": "Test and verify",
      "path": "tests/test_batch.py",
      "snapshot": "import asyncio\n\nimport pytest\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\nfrom async_lookup.batch import Lookup, run_batch\nfrom async_lookup.cli import as_json\nfrom async_lookup.fixture import example_jobs, fixture_lookup\n\n\ndef test_five_results():\n    report = asyncio.run(run_batch(example_jobs(), fixture_lookup))\n    assert list(report.results) == list(\"abcde\")\n    assert {k: v.status for k, v in report.results.items()} == {\n        \"a\": \"success\", \"b\": \"success\", \"c\": \"error\", \"d\": \"timeout\", \"e\": \"success\"}\n    assert report.results[\"e\"].attempts == 2\n    assert report.results[\"c\"].attempts == report.results[\"d\"].attempts == 1\n    assert report.peak_active == 2\n    assert set(report.completion_order) == set(\"abcde\")\n    assert as_json(report)[\"results\"][\"e\"][\"value\"][\"id\"] == \"e\"\n\n\ndef test_completion_order_is_not_input_order():\n    async def demo():\n        first_started = asyncio.Event()\n        release_first = asyncio.Event()\n\n        async def controlled(job, attempt):\n            if job.id == \"a\":\n                first_started.set()\n                await release_first.wait()\n            else:\n                await first_started.wait()\n                release_first.set()\n            return SourceRecord(job.id, job.id, ())\n\n        jobs = [Lookup(\"a\", 0, 1), Lookup(\"b\", 0, 1)]\n        return await run_batch(jobs, controlled)\n\n    report = asyncio.run(demo())\n    assert list(report.results) == [\"a\", \"b\"]\n    assert report.completion_order == (\"b\", \"a\")\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_measured_limit(limit):\n    async def demo():\n        active = peak = 0\n\n        async def measured(job, attempt):\n            nonlocal active, peak\n            active += 1\n            peak = max(peak, active)\n            try:\n                await asyncio.sleep(0.01)\n                return SourceRecord(job.id, job.id, ())\n            finally:\n                active -= 1\n\n        jobs = [Lookup(str(i), 0, 1) for i in range(9)]\n        report = await run_batch(jobs, measured, limit=limit)\n        assert active == 0 and peak == report.peak_active == limit\n        assert len(report.results) == 9\n\n    asyncio.run(demo())\n\n\ndef test_exhausted_retry():\n    job = Lookup(\"x\", 0, 1, \"always_retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup)).results[\"x\"]\n    assert (result.status, result.attempts, result.error) == (\"error\", 2, \"transient_http\")\n\n\ndef test_no_retry_policy():\n    job = Lookup(\"x\", 0, 1, \"retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup, max_attempts=1)).results[\"x\"]\n    assert (result.status, result.attempts) == (\"error\", 1)\n\n\ndef test_timeout_includes_backoff():\n    job = Lookup(\"x\", 0, 0.02, \"always_retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup, backoff=0.2)).results[\"x\"]\n    assert (result.status, result.attempts) == (\"timeout\", 1)\n\n\ndef test_queue_wait_does_not_spend_budget():\n    jobs = [Lookup(\"a\", 0.05, 1), Lookup(\"b\", 0, 0.02)]\n    report = asyncio.run(run_batch(jobs, fixture_lookup, limit=1))\n    assert all(result.status == \"success\" for result in report.results.values())\n\n\ndef test_timeout_cleans_up_io():\n    async def demo():\n        cleaned = asyncio.Event()\n\n        async def blocked(job, attempt):\n            try:\n                await asyncio.Event().wait()\n            finally:\n                cleaned.set()\n\n        report = await run_batch([Lookup(\"x\", 0, 0.02)], blocked)\n        assert report.results[\"x\"].status == \"timeout\"\n        assert cleaned.is_set()\n        assert asyncio.all_tasks() == {asyncio.current_task()}\n\n    asyncio.run(demo())\n\n\ndef test_parent_cancellation_cleans_running_and_queued():\n    async def demo():\n        started = set()\n        cleaned = set()\n        two_started = asyncio.Event()\n\n        async def blocked(job, attempt):\n            started.add(job.id)\n            if len(started) == 2:\n                two_started.set()\n            try:\n                await asyncio.Event().wait()\n            finally:\n                cleaned.add(job.id)\n\n        jobs = [Lookup(str(i), 0, 10) for i in range(5)]\n        batch = asyncio.create_task(run_batch(jobs, blocked))\n        await asyncio.wait_for(two_started.wait(), 1)\n        batch.cancel()\n        with pytest.raises(asyncio.CancelledError):\n            await asyncio.wait_for(batch, 1)\n        assert len(started) == 2 and cleaned == started\n        assert asyncio.all_tasks() == {asyncio.current_task()}\n\n    asyncio.run(demo())\n\n\ndef test_unexpected_failure_isolated():\n    async def lookup(job, attempt):\n        if job.id == \"bad\":\n            raise RuntimeError(\"private detail\")\n        return SourceRecord(job.id, job.id, ())\n\n    report = asyncio.run(run_batch([Lookup(\"bad\", 0, 1), Lookup(\"good\", 0, 1)], lookup))\n    assert report.results[\"bad\"].error == \"lookup_failed\"\n    assert report.results[\"good\"].status == \"success\"\n\n\ndef test_wrong_record_id_rejected():\n    async def wrong(job, attempt):\n        return SourceRecord(\"wrong\", \"Wrong\", ())\n\n    result = asyncio.run(run_batch([Lookup(\"x\", 0, 1)], wrong)).results[\"x\"]\n    assert result.error == \"invalid_record\" and result.value is None\n\n\ndef test_empty_batch():\n    report = asyncio.run(run_batch([], fixture_lookup))\n    assert report.results == {} and report.completion_order == () and report.peak_active == 0\n\n\n@pytest.mark.parametrize(\"jobs,options\", [\n    ([Lookup(\"x\", 0, 1), Lookup(\"x\", 0, 1)], {}),\n    ([Lookup(\"\", 0, 1)], {}),\n    ([Lookup(\" x\", 0, 1)], {}),\n    ([Lookup(\"x\", -1, 1)], {}),\n    ([Lookup(\"x\", 0, float(\"inf\"))], {}),\n    ([Lookup(\"x\", 0, 0)], {}),\n    ([Lookup(\"x\", 0, 1)], {\"limit\": 0}),\n    ([Lookup(\"x\", 0, 1)], {\"limit\": True}),\n    ([Lookup(\"x\", 0, 1)], {\"limit\": 33}),\n    ([Lookup(\"x\", 0, 1)], {\"max_attempts\": 3}),\n    ([Lookup(\"x\", 0, 1)], {\"backoff\": -1}),\n])\n",
      "highlight": [
        [
          169,
          174
        ]
      ],
      "goal": "Parameterize invalid execution settings",
      "mentor": [
        "Continue the invalid input cases with zero, boolean and excessive capacity, excessive attempts and negative backoff. This checks the bounds protecting the scheduler from invalid configuration."
      ],
      "check": "Why reject a boolean concurrency limit?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:67"
    },
    {
      "id": 68,
      "title": "Prove invalid inputs start no I/O",
      "phase": "Test and verify",
      "path": "tests/test_batch.py",
      "snapshot": "import asyncio\n\nimport pytest\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\nfrom async_lookup.batch import Lookup, run_batch\nfrom async_lookup.cli import as_json\nfrom async_lookup.fixture import example_jobs, fixture_lookup\n\n\ndef test_five_results():\n    report = asyncio.run(run_batch(example_jobs(), fixture_lookup))\n    assert list(report.results) == list(\"abcde\")\n    assert {k: v.status for k, v in report.results.items()} == {\n        \"a\": \"success\", \"b\": \"success\", \"c\": \"error\", \"d\": \"timeout\", \"e\": \"success\"}\n    assert report.results[\"e\"].attempts == 2\n    assert report.results[\"c\"].attempts == report.results[\"d\"].attempts == 1\n    assert report.peak_active == 2\n    assert set(report.completion_order) == set(\"abcde\")\n    assert as_json(report)[\"results\"][\"e\"][\"value\"][\"id\"] == \"e\"\n\n\ndef test_completion_order_is_not_input_order():\n    async def demo():\n        first_started = asyncio.Event()\n        release_first = asyncio.Event()\n\n        async def controlled(job, attempt):\n            if job.id == \"a\":\n                first_started.set()\n                await release_first.wait()\n            else:\n                await first_started.wait()\n                release_first.set()\n            return SourceRecord(job.id, job.id, ())\n\n        jobs = [Lookup(\"a\", 0, 1), Lookup(\"b\", 0, 1)]\n        return await run_batch(jobs, controlled)\n\n    report = asyncio.run(demo())\n    assert list(report.results) == [\"a\", \"b\"]\n    assert report.completion_order == (\"b\", \"a\")\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_measured_limit(limit):\n    async def demo():\n        active = peak = 0\n\n        async def measured(job, attempt):\n            nonlocal active, peak\n            active += 1\n            peak = max(peak, active)\n            try:\n                await asyncio.sleep(0.01)\n                return SourceRecord(job.id, job.id, ())\n            finally:\n                active -= 1\n\n        jobs = [Lookup(str(i), 0, 1) for i in range(9)]\n        report = await run_batch(jobs, measured, limit=limit)\n        assert active == 0 and peak == report.peak_active == limit\n        assert len(report.results) == 9\n\n    asyncio.run(demo())\n\n\ndef test_exhausted_retry():\n    job = Lookup(\"x\", 0, 1, \"always_retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup)).results[\"x\"]\n    assert (result.status, result.attempts, result.error) == (\"error\", 2, \"transient_http\")\n\n\ndef test_no_retry_policy():\n    job = Lookup(\"x\", 0, 1, \"retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup, max_attempts=1)).results[\"x\"]\n    assert (result.status, result.attempts) == (\"error\", 1)\n\n\ndef test_timeout_includes_backoff():\n    job = Lookup(\"x\", 0, 0.02, \"always_retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup, backoff=0.2)).results[\"x\"]\n    assert (result.status, result.attempts) == (\"timeout\", 1)\n\n\ndef test_queue_wait_does_not_spend_budget():\n    jobs = [Lookup(\"a\", 0.05, 1), Lookup(\"b\", 0, 0.02)]\n    report = asyncio.run(run_batch(jobs, fixture_lookup, limit=1))\n    assert all(result.status == \"success\" for result in report.results.values())\n\n\ndef test_timeout_cleans_up_io():\n    async def demo():\n        cleaned = asyncio.Event()\n\n        async def blocked(job, attempt):\n            try:\n                await asyncio.Event().wait()\n            finally:\n                cleaned.set()\n\n        report = await run_batch([Lookup(\"x\", 0, 0.02)], blocked)\n        assert report.results[\"x\"].status == \"timeout\"\n        assert cleaned.is_set()\n        assert asyncio.all_tasks() == {asyncio.current_task()}\n\n    asyncio.run(demo())\n\n\ndef test_parent_cancellation_cleans_running_and_queued():\n    async def demo():\n        started = set()\n        cleaned = set()\n        two_started = asyncio.Event()\n\n        async def blocked(job, attempt):\n            started.add(job.id)\n            if len(started) == 2:\n                two_started.set()\n            try:\n                await asyncio.Event().wait()\n            finally:\n                cleaned.add(job.id)\n\n        jobs = [Lookup(str(i), 0, 10) for i in range(5)]\n        batch = asyncio.create_task(run_batch(jobs, blocked))\n        await asyncio.wait_for(two_started.wait(), 1)\n        batch.cancel()\n        with pytest.raises(asyncio.CancelledError):\n            await asyncio.wait_for(batch, 1)\n        assert len(started) == 2 and cleaned == started\n        assert asyncio.all_tasks() == {asyncio.current_task()}\n\n    asyncio.run(demo())\n\n\ndef test_unexpected_failure_isolated():\n    async def lookup(job, attempt):\n        if job.id == \"bad\":\n            raise RuntimeError(\"private detail\")\n        return SourceRecord(job.id, job.id, ())\n\n    report = asyncio.run(run_batch([Lookup(\"bad\", 0, 1), Lookup(\"good\", 0, 1)], lookup))\n    assert report.results[\"bad\"].error == \"lookup_failed\"\n    assert report.results[\"good\"].status == \"success\"\n\n\ndef test_wrong_record_id_rejected():\n    async def wrong(job, attempt):\n        return SourceRecord(\"wrong\", \"Wrong\", ())\n\n    result = asyncio.run(run_batch([Lookup(\"x\", 0, 1)], wrong)).results[\"x\"]\n    assert result.error == \"invalid_record\" and result.value is None\n\n\ndef test_empty_batch():\n    report = asyncio.run(run_batch([], fixture_lookup))\n    assert report.results == {} and report.completion_order == () and report.peak_active == 0\n\n\n@pytest.mark.parametrize(\"jobs,options\", [\n    ([Lookup(\"x\", 0, 1), Lookup(\"x\", 0, 1)], {}),\n    ([Lookup(\"\", 0, 1)], {}),\n    ([Lookup(\" x\", 0, 1)], {}),\n    ([Lookup(\"x\", -1, 1)], {}),\n    ([Lookup(\"x\", 0, float(\"inf\"))], {}),\n    ([Lookup(\"x\", 0, 0)], {}),\n    ([Lookup(\"x\", 0, 1)], {\"limit\": 0}),\n    ([Lookup(\"x\", 0, 1)], {\"limit\": True}),\n    ([Lookup(\"x\", 0, 1)], {\"limit\": 33}),\n    ([Lookup(\"x\", 0, 1)], {\"max_attempts\": 3}),\n    ([Lookup(\"x\", 0, 1)], {\"backoff\": -1}),\n])\ndef test_invalid_configuration_starts_no_io(jobs, options):\n    async def forbidden(job, attempt):\n        pytest.fail(\"invalid input started I/O\")\n\n    with pytest.raises(ValueError):\n        asyncio.run(run_batch(jobs, forbidden, **options))\n",
      "highlight": [
        [
          175,
          180
        ]
      ],
      "goal": "Prove invalid inputs start no I/O",
      "mentor": [
        "Inject a coroutine that immediately fails the test if called, then expect the batch validation to reject every malformed case. This proves the validation occurs before scheduling."
      ],
      "check": "How do we prove validation precedes I/O?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:68"
    },
    {
      "id": 69,
      "title": "Install the locked source and tests",
      "phase": "Test and verify",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Install the locked source and tests",
      "mentor": [
        "Install the completed project and its pinned dependencies into an isolated environment. The existing HTTP client and source catalog are installed from their real adjacent project directories."
      ],
      "check": "What does locked installation prevent?",
      "links": [],
      "command": "uv sync --locked --python 3.12",
      "output": "Verified: bounded-async-lookup 0.1.0, http-json-client 0.1.0, source-catalog 0.1.0 and pytest 8.3.5 installed.",
      "focus": null,
      "eventId": "step:69"
    },
    {
      "id": 70,
      "title": "Run two concurrent workers",
      "phase": "Test and verify",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Run two concurrent workers",
      "mentor": [
        "Execute the actual five-job fixture with two slots and inspect the returned JSON. Five IDs are accounted for even though completion order differs and some lookups fail."
      ],
      "check": "What is the observed peak with two permits?",
      "links": [],
      "command": "uv run --locked async-lookup --limit 2",
      "output": "{\n  \"mode\": \"LOCAL SIMULATED I/O\",\n  \"results\": {\n    \"a\": {\n      \"id\": \"a\",\n      \"status\": \"success\",\n      \"attempts\": 1,\n      \"value\": {\n        \"id\": \"a\",\n        \"title\": \"Local source a\",\n        \"tags\": [\n          \"fixture\"\n        ],\n        \"url\": null\n      },\n      \"error\": null\n    },\n    \"b\": {\n      \"id\": \"b\",\n      \"status\": \"success\",\n      \"attempts\": 1,\n      \"value\": {\n        \"id\": \"b\",\n        \"title\": \"Local source b\",\n        \"tags\": [\n          \"fixture\"\n        ],\n        \"url\": null\n      },\n      \"error\": null\n    },\n    \"c\": {\n      \"id\": \"c\",\n      \"status\": \"error\",\n      \"attempts\": 1,\n      \"value\": null,\n      \"error\": \"client_http\"\n    },\n    \"d\": {\n      \"id\": \"d\",\n      \"status\": \"timeout\",\n      \"attempts\": 1,\n      \"value\": null,\n      \"error\": \"timeout\"\n    },\n    \"e\": {\n      \"id\": \"e\",\n      \"status\": \"success\",\n      \"attempts\": 2,\n      \"value\": {\n        \"id\": \"e\",\n        \"title\": \"Local source e\",\n        \"tags\": [\n          \"fixture\"\n        ],\n        \"url\": null\n      },\n      \"error\": null\n    }\n  },\n  \"completion_order\": [\n    \"b\",\n    \"c\",\n    \"d\",\n    \"a\",\n    \"e\"\n  ],\n  \"peak_active\": 2\n}",
      "focus": null,
      "eventId": "step:70"
    },
    {
      "id": 71,
      "title": "Run with a single worker",
      "phase": "Test and verify",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Run with a single worker",
      "mentor": [
        "Repeat the same fixture with only one permit to contrast sequential admission with overlapping I/O. All input IDs and statuses survive while observed active capacity drops to one."
      ],
      "check": "What happens to the observed peak at capacity one?",
      "links": [],
      "command": "uv run --locked async-lookup --limit 1",
      "output": "{\n  \"mode\": \"LOCAL SIMULATED I/O\",\n  \"results\": {\n    \"a\": {\n      \"id\": \"a\",\n      \"status\": \"success\",\n      \"attempts\": 1,\n      \"value\": {\n        \"id\": \"a\",\n        \"title\": \"Local source a\",\n        \"tags\": [\n          \"fixture\"\n        ],\n        \"url\": null\n      },\n      \"error\": null\n    },\n    \"b\": {\n      \"id\": \"b\",\n      \"status\": \"success\",\n      \"attempts\": 1,\n      \"value\": {\n        \"id\": \"b\",\n        \"title\": \"Local source b\",\n        \"tags\": [\n          \"fixture\"\n        ],\n        \"url\": null\n      },\n      \"error\": null\n    },\n    \"c\": {\n      \"id\": \"c\",\n      \"status\": \"error\",\n      \"attempts\": 1,\n      \"value\": null,\n      \"error\": \"client_http\"\n    },\n    \"d\": {\n      \"id\": \"d\",\n      \"status\": \"timeout\",\n      \"attempts\": 1,\n      \"value\": null,\n      \"error\": \"timeout\"\n    },\n    \"e\": {\n      \"id\": \"e\",\n      \"status\": \"success\",\n      \"attempts\": 2,\n      \"value\": {\n        \"id\": \"e\",\n        \"title\": \"Local source e\",\n        \"tags\": [\n          \"fixture\"\n        ],\n        \"url\": null\n      },\n      \"error\": null\n    }\n  },\n  \"completion_order\": [\n    \"a\",\n    \"b\",\n    \"c\",\n    \"d\",\n    \"e\"\n  ],\n  \"peak_active\": 1\n}",
      "focus": null,
      "eventId": "step:71"
    },
    {
      "id": 72,
      "title": "Run with three concurrent workers",
      "phase": "Test and verify",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Run with three concurrent workers",
      "mentor": [
        "Repeat the same local batch at capacity three and compare observed peak and completion history. This is a scheduling demonstration, not a benchmark of real network throughput."
      ],
      "check": "Does a higher concurrency limit guarantee faster real network responses?",
      "links": [],
      "command": "uv run --locked async-lookup --limit 3",
      "output": "{\n  \"mode\": \"LOCAL SIMULATED I/O\",\n  \"results\": {\n    \"a\": {\n      \"id\": \"a\",\n      \"status\": \"success\",\n      \"attempts\": 1,\n      \"value\": {\n        \"id\": \"a\",\n        \"title\": \"Local source a\",\n        \"tags\": [\n          \"fixture\"\n        ],\n        \"url\": null\n      },\n      \"error\": null\n    },\n    \"b\": {\n      \"id\": \"b\",\n      \"status\": \"success\",\n      \"attempts\": 1,\n      \"value\": {\n        \"id\": \"b\",\n        \"title\": \"Local source b\",\n        \"tags\": [\n          \"fixture\"\n        ],\n        \"url\": null\n      },\n      \"error\": null\n    },\n    \"c\": {\n      \"id\": \"c\",\n      \"status\": \"error\",\n      \"attempts\": 1,\n      \"value\": null,\n      \"error\": \"client_http\"\n    },\n    \"d\": {\n      \"id\": \"d\",\n      \"status\": \"timeout\",\n      \"attempts\": 1,\n      \"value\": null,\n      \"error\": \"timeout\"\n    },\n    \"e\": {\n      \"id\": \"e\",\n      \"status\": \"success\",\n      \"attempts\": 2,\n      \"value\": {\n        \"id\": \"e\",\n        \"title\": \"Local source e\",\n        \"tags\": [\n          \"fixture\"\n        ],\n        \"url\": null\n      },\n      \"error\": null\n    }\n  },\n  \"completion_order\": [\n    \"b\",\n    \"c\",\n    \"e\",\n    \"d\",\n    \"a\"\n  ],\n  \"peak_active\": 3\n}",
      "focus": null,
      "eventId": "step:72"
    },
    {
      "id": 73,
      "title": "Reject invalid capacity at the command line",
      "phase": "Test and verify",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Reject invalid capacity at the command line",
      "mentor": [
        "Now run the command with zero permits. The parser reports a controlled validation error before any tasks start, which avoids a batch waiting forever for unavailable capacity."
      ],
      "check": "What exit status does invalid capacity produce?",
      "links": [],
      "command": "uv run --locked async-lookup --limit 0",
      "output": "usage: async-lookup [-h] [--limit LIMIT]\nasync-lookup: error: limit must be an integer from 1 to 32\nExit 2",
      "focus": null,
      "eventId": "step:73"
    },
    {
      "id": 74,
      "title": "Run the complete asynchronous test suite",
      "phase": "Test and verify",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Run the complete asynchronous test suite",
      "mentor": [
        "Verify actual runtime behavior across all five outcomes, independently measured concurrency levels, bounded retries, deadline cleanup, parent cancellation, record identity, and invalid inputs that never start I/O."
      ],
      "check": "How many tests passed?",
      "links": [],
      "command": "uv run --locked pytest -q",
      "output": "......................... [100%]\n25 passed (duration varies)",
      "focus": null,
      "eventId": "step:74"
    },
    {
      "id": 75,
      "title": "Inspect finished source files",
      "phase": "Test and verify",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect finished source files",
      "mentor": [
        "List the authored application modules now that implementation and tests are complete. Confirm the scheduler, local fixture, command adapter and package initializer are separate files."
      ],
      "check": "Which module defines the reusable scheduling helper?",
      "links": [],
      "command": "find src/async_lookup -maxdepth 1 -type f",
      "output": "Expected (order may vary):\nsrc/async_lookup/__init__.py\nsrc/async_lookup/batch.py\nsrc/async_lookup/fixture.py\nsrc/async_lookup/cli.py",
      "focus": null,
      "eventId": "step:75"
    }
  ],
  "intro": {
    "id": 0,
    "title": "Introduction — bounded asynchronous lookups",
    "phase": "Before you write code",
    "path": null,
    "snapshot": null,
    "highlight": [],
    "goal": "Run five independent simulated I/O lookups using Python asyncio. An event loop switches among tasks when they await I/O, a semaphore caps active workers, and each result keeps its original ID even when completion order differs. A deadline covers all admitted attempts and backoff, and cancellation cleans up pending work.",
    "mentor": [
      "Run five independent simulated I/O lookups using Python asyncio. An event loop switches among tasks when they await I/O, a semaphore caps active workers, and each result keeps its original ID even when completion order differs. A deadline covers all admitted attempts and backoff, and cancellation cleans up pending work.",
      "Complete D01-M21 Modular Python Project, D01-M22 Python Typed Records, and D01-M23 HTTP and JSON API Client Fundamentals. Reuse their actual source packages and locked Python 3.12 tooling. The default five local lookup fixture runs real asyncio scheduling but no network or provider calls. The browser is an authored replay, not Python execution. Timeout excludes queue wait; backoff holds a slot. A task is created per job; this educational implementation is not an unbounded production queue or real throughput benchmark."
    ],
    "check": "Why do asynchronous tasks overlap?",
    "links": [],
    "command": null,
    "output": null,
    "overview": {
      "headline": "Asynchronous I/O and Bounded Task Concurrency",
      "description": "Run five independent simulated I/O lookups using Python asyncio. An event loop switches among tasks when they await I/O, a semaphore caps active workers, and each result keeps its original ID even when completion order differs. A deadline covers all admitted attempts and backoff, and cancellation cleans up pending work.",
      "flow": [
        {
          "label": "Five typed jobs",
          "detail": "Unique IDs, simulated delay, task deadline"
        },
        {
          "label": "Event loop + semaphore",
          "detail": "Schedule cooperative coroutines; admit at most two by default"
        },
        {
          "label": "Independent outcomes",
          "detail": "Await I/O, retry temporary errors once, time out or settle"
        },
        {
          "label": "ID-keyed batch report",
          "detail": "Input-ordered mapping, actual completion history, peak active"
        }
      ],
      "examples": [
        {
          "request": "a and b",
          "status": "Success",
          "body": "Two independent jobs with different delays."
        },
        {
          "request": "c and d",
          "status": "Error / timeout",
          "body": "Permanent failure and slow task remain distinct."
        },
        {
          "request": "e",
          "status": "Recovered",
          "body": "A transient first failure succeeds on attempt two."
        }
      ],
      "prerequisites": "Complete D01-M21 Modular Python Project, D01-M22 Python Typed Records, and D01-M23 HTTP and JSON API Client Fundamentals. Reuse their actual source packages and locked Python 3.12 tooling. The default five local lookup fixture runs real asyncio scheduling but no network or provider calls. The browser is an authored replay, not Python execution. Timeout excludes queue wait; backoff holds a slot. A task is created per job; this educational implementation is not an unbounded production queue or real throughput benchmark.",
      "roadmap": [
        "Reuse the prior typed record and HTTP error interfaces.",
        "Define unique input IDs, typed outcomes and validated limits.",
        "Build asyncio workers with semaphore, deadline, bounded retry and cleanup.",
        "Simulate five outcomes and compare input order to completion order.",
        "Verify capacity, timeout, cancellation and failure isolation with actual tests."
      ],
      "concepts": [
        {
          "name": "Event loop",
          "description": "Schedules ready coroutines when other coroutines yield at await."
        },
        {
          "name": "async def and await",
          "description": "Define a coroutine and suspend cooperatively while an awaitable is pending."
        },
        {
          "name": "Semaphore",
          "description": "A shared permit gate that limits active worker sections."
        },
        {
          "name": "Gather",
          "description": "Await a group of tasks and preserve the original awaitable order."
        },
        {
          "name": "Cancellation and timeout",
          "description": "Cooperative stop requests; timeout bounds admitted work and cleanup runs in finally."
        },
        {
          "name": "Stable IDs",
          "description": "Keep original input identity independently of completion order."
        }
      ],
      "metadata": [
        [
          "Difficulty",
          "Beginner · AI 01 · D01-M24",
          "Learning-order position 14."
        ],
        [
          "Programming language",
          "Python 3.12",
          "Typed asynchronous functions."
        ],
        [
          "Framework",
          "asyncio (standard library)",
          "Event loop, semaphore, gather, timeout and cancellation."
        ],
        [
          "Reusable contracts",
          "source-catalog 0.1.0 · http-json-client 0.1.0",
          "Actual prior record and error vocabulary; no synchronous network calls."
        ],
        [
          "Build tool",
          "uv 0.13.15 · setuptools 80.9.0",
          "Reproducible package and dependencies."
        ],
        [
          "Testing",
          "pytest 8.3.5",
          "Actual coroutine execution and cleanup checks."
        ],
        [
          "Tools / infrastructure",
          "Bash / Git Bash · local fixture",
          "No credentials or real network."
        ]
      ]
    }
  },
  "result": {
    "id": 76,
    "title": "Your finished asynchronous lookup batch",
    "description": "Actual local CLI outcomes at capacity 2, 1 and 3. Each reports all five input IDs, actual finishing history and observed peak.",
    "examples": [
      {
        "title": "Run two concurrent workers",
        "url": "uv run --locked async-lookup --limit 2",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\n  \"mode\": \"LOCAL SIMULATED I/O\",\n  \"results\": {\n    \"a\": {\n      \"id\": \"a\",\n      \"status\": \"success\",\n      \"attempts\": 1,\n      \"value\": {\n        \"id\": \"a\",\n        \"title\": \"Local source a\",\n        \"tags\": [\n          \"fixture\"\n        ],\n        \"url\": null\n      },\n      \"error\": null\n    },\n    \"b\": {\n      \"id\": \"b\",\n      \"status\": \"success\",\n      \"attempts\": 1,\n      \"value\": {\n        \"id\": \"b\",\n        \"title\": \"Local source b\",\n        \"tags\": [\n          \"fixture\"\n        ],\n        \"url\": null\n      },\n      \"error\": null\n    },\n    \"c\": {\n      \"id\": \"c\",\n      \"status\": \"error\",\n      \"attempts\": 1,\n      \"value\": null,\n      \"error\": \"client_http\"\n    },\n    \"d\": {\n      \"id\": \"d\",\n      \"status\": \"timeout\",\n      \"attempts\": 1,\n      \"value\": null,\n      \"error\": \"timeout\"\n    },\n    \"e\": {\n      \"id\": \"e\",\n      \"status\": \"success\",\n      \"attempts\": 2,\n      \"value\": {\n        \"id\": \"e\",\n        \"title\": \"Local source e\",\n        \"tags\": [\n          \"fixture\"\n        ],\n        \"url\": null\n      },\n      \"error\": null\n    }\n  },\n  \"completion_order\": [\n    \"b\",\n    \"c\",\n    \"d\",\n    \"a\",\n    \"e\"\n  ],\n  \"peak_active\": 2\n}",
        "bodyLabel": "stdout · captured local execution",
        "step": 70
      },
      {
        "title": "Run with a single worker",
        "url": "uv run --locked async-lookup --limit 1",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\n  \"mode\": \"LOCAL SIMULATED I/O\",\n  \"results\": {\n    \"a\": {\n      \"id\": \"a\",\n      \"status\": \"success\",\n      \"attempts\": 1,\n      \"value\": {\n        \"id\": \"a\",\n        \"title\": \"Local source a\",\n        \"tags\": [\n          \"fixture\"\n        ],\n        \"url\": null\n      },\n      \"error\": null\n    },\n    \"b\": {\n      \"id\": \"b\",\n      \"status\": \"success\",\n      \"attempts\": 1,\n      \"value\": {\n        \"id\": \"b\",\n        \"title\": \"Local source b\",\n        \"tags\": [\n          \"fixture\"\n        ],\n        \"url\": null\n      },\n      \"error\": null\n    },\n    \"c\": {\n      \"id\": \"c\",\n      \"status\": \"error\",\n      \"attempts\": 1,\n      \"value\": null,\n      \"error\": \"client_http\"\n    },\n    \"d\": {\n      \"id\": \"d\",\n      \"status\": \"timeout\",\n      \"attempts\": 1,\n      \"value\": null,\n      \"error\": \"timeout\"\n    },\n    \"e\": {\n      \"id\": \"e\",\n      \"status\": \"success\",\n      \"attempts\": 2,\n      \"value\": {\n        \"id\": \"e\",\n        \"title\": \"Local source e\",\n        \"tags\": [\n          \"fixture\"\n        ],\n        \"url\": null\n      },\n      \"error\": null\n    }\n  },\n  \"completion_order\": [\n    \"a\",\n    \"b\",\n    \"c\",\n    \"d\",\n    \"e\"\n  ],\n  \"peak_active\": 1\n}",
        "bodyLabel": "stdout · captured local execution",
        "step": 71
      },
      {
        "title": "Run with three concurrent workers",
        "url": "uv run --locked async-lookup --limit 3",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\n  \"mode\": \"LOCAL SIMULATED I/O\",\n  \"results\": {\n    \"a\": {\n      \"id\": \"a\",\n      \"status\": \"success\",\n      \"attempts\": 1,\n      \"value\": {\n        \"id\": \"a\",\n        \"title\": \"Local source a\",\n        \"tags\": [\n          \"fixture\"\n        ],\n        \"url\": null\n      },\n      \"error\": null\n    },\n    \"b\": {\n      \"id\": \"b\",\n      \"status\": \"success\",\n      \"attempts\": 1,\n      \"value\": {\n        \"id\": \"b\",\n        \"title\": \"Local source b\",\n        \"tags\": [\n          \"fixture\"\n        ],\n        \"url\": null\n      },\n      \"error\": null\n    },\n    \"c\": {\n      \"id\": \"c\",\n      \"status\": \"error\",\n      \"attempts\": 1,\n      \"value\": null,\n      \"error\": \"client_http\"\n    },\n    \"d\": {\n      \"id\": \"d\",\n      \"status\": \"timeout\",\n      \"attempts\": 1,\n      \"value\": null,\n      \"error\": \"timeout\"\n    },\n    \"e\": {\n      \"id\": \"e\",\n      \"status\": \"success\",\n      \"attempts\": 2,\n      \"value\": {\n        \"id\": \"e\",\n        \"title\": \"Local source e\",\n        \"tags\": [\n          \"fixture\"\n        ],\n        \"url\": null\n      },\n      \"error\": null\n    }\n  },\n  \"completion_order\": [\n    \"b\",\n    \"c\",\n    \"e\",\n    \"d\",\n    \"a\"\n  ],\n  \"peak_active\": 3\n}",
        "bodyLabel": "stdout · captured local execution",
        "step": 72
      }
    ],
    "tests": {
      "command": "uv run --locked pytest -q",
      "total": 25,
      "failures": 0,
      "errors": 0,
      "result": "25 passed",
      "step": 74
    },
    "note": "All 25 tests passed. Real asyncio runtime with simulated delays; no network requests. Completion order can vary with scheduling. Deadlines cover admitted work and backoff, not queue wait; cancellation is cooperative."
  },
  "review": {
    "id": 77,
    "title": "Learning and confidence checklist",
    "description": "Check only skills you can reproduce and explain.",
    "items": [
      {
        "id": "identity",
        "label": "I can validate stable unique input IDs.",
        "step": 23
      },
      {
        "id": "async",
        "label": "I can define and await a cooperative simulated lookup.",
        "step": 35
      },
      {
        "id": "gate",
        "label": "I can cap active work with a semaphore.",
        "step": 25
      },
      {
        "id": "deadline",
        "label": "I can bound admitted work including backoff.",
        "step": 55
      },
      {
        "id": "retry",
        "label": "I can retry only a transient error with a fixed maximum.",
        "step": 28
      },
      {
        "id": "order",
        "label": "I can distinguish completion order from gathered input order.",
        "step": 49
      },
      {
        "id": "cancel",
        "label": "I can cancel and await remaining child tasks.",
        "step": 62
      },
      {
        "id": "peak",
        "label": "I can independently measure the concurrency limit.",
        "step": 52
      },
      {
        "id": "isolate",
        "label": "I can isolate a failed lookup from successful siblings.",
        "step": 63
      },
      {
        "id": "test",
        "label": "I can run the actual locked test suite.",
        "step": 74
      }
    ]
  }
};
