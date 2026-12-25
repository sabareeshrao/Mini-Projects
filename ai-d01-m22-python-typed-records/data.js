globalThis.MINI_PROJECT = {
  "title": "Python Typed Records and JSON Serialization",
  "projectId": "ai-d01-m22-python-typed-records",
  "stack": [
    "Python 3.12",
    "uv",
    "dataclasses",
    "TypedDict",
    "JSON",
    "pytest"
  ],
  "files": [
    "pyproject.toml",
    "src/source_catalog/__init__.py",
    "src/source_catalog/records.py",
    "src/source_catalog/catalog.py",
    "examples/catalog.json",
    "examples/invalid.json",
    "src/source_catalog/cli.py",
    "tests/test_catalog.py"
  ],
  "intro": {
    "id": 0,
    "title": "Introduction — from flexible JSON to reliable records",
    "phase": "Before you write code",
    "path": null,
    "snapshot": null,
    "highlight": [],
    "goal": "Turn uncertain local JSON into validated, importable typed records and serialize them without losing IDs or null values.",
    "mentor": [
      "A research assistant must remember which source is which, even when input contains repeated tags, unknown information or missing fields. Build a local catalog inspector that turns raw JSON into typed Python records, then serializes valid data back into JSON. Reject malformed records before later AI components consume them.",
      "Complete D01-M21 first. Reuse its src layout, pinned uv/pytest environment and installed-command workflow. You need Python 3.12, uv and Bash/Git Bash. Installing the dependencies initially requires package-registry access; all app operations use local data. No Pydantic, model API, or internet search. A type hint describes a type; we will write the checks that enforce it. The simulator is a static replay, not a Python runner."
    ],
    "check": "Why do we need explicit validation when input comes from JSON, even if our Python fields have type hints?",
    "links": [],
    "command": null,
    "output": null,
    "overview": {
      "headline": "Python Typed Records and JSON Serialization",
      "description": "A research assistant must remember which source is which, even when input contains repeated tags, unknown information or missing fields. Build a local catalog inspector that turns raw JSON into typed Python records, then serializes valid data back into JSON. Reject malformed records before later AI components consume them.",
      "flow": [
        {
          "label": "Local JSON file",
          "detail": "Arrays of source objects"
        },
        {
          "label": "Python parser",
          "detail": "Check shape, IDs, tags and URL"
        },
        {
          "label": "Typed catalog",
          "detail": "Dataclass, list and dictionary index"
        },
        {
          "label": "JSON output",
          "detail": "Normalized records or explicit error"
        }
      ],
      "examples": [
        {
          "request": "source-catalog examples/catalog.json --tag AI",
          "status": "Exit 0",
          "body": "E1 · Intro · tags AI, Research · URL null"
        },
        {
          "request": "source-catalog examples/invalid.json",
          "status": "Exit 1",
          "body": "Error: Record 2: Missing required fields: id."
        }
      ],
      "prerequisites": "Complete D01-M21 first. Reuse its src layout, pinned uv/pytest environment and installed-command workflow. You need Python 3.12, uv and Bash/Git Bash. Installing the dependencies initially requires package-registry access; all app operations use local data. No Pydantic, model API, or internet search. A type hint describes a type; we will write the checks that enforce it. The simulator is a static replay, not a Python runner.",
      "roadmap": [
        "Reuse the locked package foundations.",
        "Define TypedDict and immutable dataclass records.",
        "Validate input at runtime and normalize distinct tags.",
        "Load and serialize local JSON, filter and index records.",
        "Verify valid, invalid and round-trip behavior with pytest."
      ],
      "concepts": [
        {
          "name": "List",
          "description": "An ordered collection of values."
        },
        {
          "name": "Dictionary",
          "description": "Keys mapped to values."
        },
        {
          "name": "Set",
          "description": "A collection of distinct values."
        },
        {
          "name": "Tuple",
          "description": "An ordered immutable sequence."
        },
        {
          "name": "Serialization",
          "description": "Convert values into text for storage or exchange."
        }
      ],
      "metadata": [
        [
          "Difficulty",
          "Beginner · AI 01",
          "After D01-M21."
        ],
        [
          "Programming language",
          "Python 3.12",
          "Use type hints, containers and validation."
        ],
        [
          "Framework",
          "None",
          "Manual standard-library input validation."
        ],
        [
          "Build tool",
          "uv + setuptools",
          "Reuse the locked modular package environment."
        ],
        [
          "Interface",
          "Installed local CLI",
          "Load, filter and serialize JSON."
        ],
        [
          "Testing",
          "pytest",
          "Verify record contracts, round trips and errors."
        ],
        [
          "Tools",
          "Python / optional VS Code",
          "Inspect and run source locally."
        ],
        [
          "Infrastructure",
          "Local files",
          "No API or external model calls."
        ]
      ]
    }
  },
  "steps": [
    {
      "id": 1,
      "title": "Locate your practice directory",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Locate your practice directory",
      "mentor": [
        "Previously we installed a small modular Python package. Find your current practice directory before creating a new package that will convert untrusted JSON into typed records."
      ],
      "check": "What does the working directory determine?",
      "links": [],
      "command": "pwd",
      "output": "Expected: your practice directory.",
      "focus": null,
      "eventId": "step:1"
    },
    {
      "id": 2,
      "title": "Create the catalog project",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the catalog project",
      "mentor": [
        "Keep the typed-record lesson isolated from the earlier prompt formatter. This directory will contain the source catalog package, fixed local JSON examples and automated tests."
      ],
      "check": "Why keep the earlier prompt formatter separate?",
      "links": [],
      "command": "mkdir -p ai-d01-m22-python-typed-records",
      "output": "Expected: new project directory.",
      "focus": null,
      "eventId": "step:2"
    },
    {
      "id": 3,
      "title": "Enter the catalog directory",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Enter the catalog directory",
      "mentor": [
        "Move into the new directory before adding files. All relative paths used by the following setup commands assume that we are inside this project directory."
      ],
      "check": "What changes when we use cd?",
      "links": [],
      "command": "cd ai-d01-m22-python-typed-records",
      "output": "Expected: terminal in the new project directory.",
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
        "Reconfirm the same Python minor version used by the prerequisite. The standard library includes dataclasses, typing and JSON tools, so no validation framework is needed yet."
      ],
      "check": "Which Python library will parse JSON in this project?",
      "links": [],
      "command": "python --version",
      "output": "Expected: Python 3.12.x",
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
        "Reuse the earlier environment workflow instead of introducing a new package manager. Confirm uv is available so we can install this project with a locked test environment."
      ],
      "check": "Why reuse the previous environment workflow?",
      "links": [],
      "command": "uv --version",
      "output": "Expected: uv 0.13.15 or compatible.",
      "focus": null,
      "eventId": "step:5"
    },
    {
      "id": 6,
      "title": "Open your editor (optional)",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Open your editor (optional)",
      "mentor": [
        "If you have VS Code installed, open the current folder now. The browser simulator shows the code changes, but Python runs separately in a real environment."
      ],
      "check": "Is VS Code required to execute the package?",
      "links": [],
      "command": "code .",
      "output": "Expected: VS Code opens the current project if its launcher is installed.",
      "focus": null,
      "eventId": "step:6"
    },
    {
      "id": 7,
      "title": "Create the package folder",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the package folder",
      "mentor": [
        "Use the src layout learned previously so imports resolve through package installation. Only source files for the catalog will live inside the source_catalog directory."
      ],
      "check": "Which directory will contain importable catalog modules?",
      "links": [],
      "command": "mkdir -p src/source_catalog",
      "output": "Expected: src/source_catalog created.",
      "focus": null,
      "eventId": "step:7"
    },
    {
      "id": 8,
      "title": "Create the fixture folder",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the fixture folder",
      "mentor": [
        "Store known inputs separately from package logic. These small example files represent local source records that later research applications might receive from search or document pipelines."
      ],
      "check": "What is a fixture in this lesson?",
      "links": [],
      "command": "mkdir -p examples",
      "output": "Expected: examples created.",
      "focus": null,
      "eventId": "step:8"
    },
    {
      "id": 9,
      "title": "Create the tests folder",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the tests folder",
      "mentor": [
        "Put automated tests in their own directory as before. We will test validation, data transformations and JSON round trips rather than rebuilding the earlier formatter."
      ],
      "check": "What behavior should these tests protect?",
      "links": [],
      "command": "mkdir -p tests",
      "output": "Expected: tests created.",
      "focus": null,
      "eventId": "step:9"
    },
    {
      "id": 10,
      "title": "Inspect the starter directories",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the starter directories",
      "mentor": [
        "Check the three directories before writing any source. Keeping fixtures, implementation and automated tests separate helps learners see which files belong to each responsibility."
      ],
      "check": "What is the difference between ls and find?",
      "links": [],
      "command": "ls",
      "output": "Expected: examples  src  tests (order may vary).",
      "focus": null,
      "eventId": "step:10"
    },
    {
      "id": 11,
      "title": "Create the package metadata",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the package metadata",
      "mentor": [
        "The new package needs its own installation metadata. Reuse the packaging structure from D01-M21 and specify the dependency versions that worked in that environment."
      ],
      "check": "Which prior mini-project taught the packaging workflow?",
      "links": [],
      "command": "touch pyproject.toml",
      "output": "Expected: empty pyproject.toml created.",
      "focus": null,
      "eventId": "file:pyproject.toml"
    },
    {
      "id": 12,
      "title": "Reuse the pinned build configuration",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n",
      "highlight": [
        [
          1,
          3
        ]
      ],
      "goal": "Reuse the pinned build configuration",
      "mentor": [
        "Declare the same pinned setuptools backend used in our prerequisite. The build configuration is unchanged in purpose, because the new learning objective is data types and serialization."
      ],
      "check": "Why pin the same build backend version?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:12"
    },
    {
      "id": 13,
      "title": "Name the independent package",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"source-catalog\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = []\n",
      "highlight": [
        [
          5,
          9
        ]
      ],
      "goal": "Name the independent package",
      "mentor": [
        "Give the new distribution its own name and version. We use the standard library for runtime parsing and validation, so there are no external runtime dependencies."
      ],
      "check": "Why are Pydantic and a model SDK absent?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:13"
    },
    {
      "id": 14,
      "title": "Reuse entry point, source layout and test pin",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"source-catalog\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = []\n\n[project.scripts]\nsource-catalog = \"source_catalog.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]\n",
      "highlight": [
        [
          11,
          18
        ]
      ],
      "goal": "Reuse entry point, source layout and test pin",
      "mentor": [
        "Finish the familiar setup by connecting a new terminal command, locating the src package and pinning pytest. The following steps focus on the record contract itself."
      ],
      "check": "Which function will the installed command invoke?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:14"
    },
    {
      "id": 15,
      "title": "Inspect the metadata",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the metadata",
      "mentor": [
        "Before adding application code, inspect the metadata we just created. Confirm that the package name and command belong to this project rather than the earlier formatter."
      ],
      "check": "What does cat do to a file?",
      "links": [],
      "command": "cat pyproject.toml",
      "output": "Expected: source-catalog metadata and pinned pytest dependency as written.",
      "focus": null,
      "eventId": "step:15"
    },
    {
      "id": 16,
      "title": "Create the package initializer",
      "phase": "Package foundations",
      "path": "src/source_catalog/__init__.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the package initializer",
      "mentor": [
        "The project metadata points to an importable source_catalog package. Create the initializer so Python can recognize the package and we can expose its version."
      ],
      "check": "What makes this an ordinary import package?",
      "links": [],
      "command": "touch src/source_catalog/__init__.py",
      "output": "Expected: empty src/source_catalog/__init__.py created.",
      "focus": null,
      "eventId": "file:src/source_catalog/__init__.py"
    },
    {
      "id": 17,
      "title": "Expose the version",
      "phase": "Package foundations",
      "path": "src/source_catalog/__init__.py",
      "snapshot": "__version__ = \"0.1.0\"\n",
      "highlight": [
        [
          1,
          1
        ]
      ],
      "goal": "Expose the version",
      "mentor": [
        "Record the public version here to match the distribution metadata. Future exercises can refer to this verified contract version when using catalog records or related concepts."
      ],
      "check": "What is the version of this record contract?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:17"
    },
    {
      "id": 18,
      "title": "Create the record module",
      "phase": "Define and validate typed records",
      "path": "src/source_catalog/records.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the record module",
      "mentor": [
        "We need a specific shape for source records rather than arbitrary dictionaries. Start an empty module where we will define the serialized and in-memory types."
      ],
      "check": "Why define a record shape?",
      "links": [],
      "command": "touch src/source_catalog/records.py",
      "output": "Expected: empty src/source_catalog/records.py created.",
      "focus": null,
      "eventId": "file:src/source_catalog/records.py"
    },
    {
      "id": 19,
      "title": "Import the standard-library type tools",
      "phase": "Define and validate typed records",
      "path": "src/source_catalog/records.py",
      "snapshot": "from dataclasses import dataclass\nfrom typing import TypedDict\n",
      "highlight": [
        [
          1,
          2
        ]
      ],
      "goal": "Import the standard-library type tools",
      "mentor": [
        "Import two standard-library tools with different responsibilities. A dataclass creates Python objects with named fields, while TypedDict describes which keys and value types a dictionary should contain."
      ],
      "check": "Does either import introduce a third-party dependency?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:19"
    },
    {
      "id": 20,
      "title": "Describe the JSON dictionary shape",
      "phase": "Define and validate typed records",
      "path": "src/source_catalog/records.py",
      "snapshot": "from dataclasses import dataclass\nfrom typing import TypedDict\n\n\nclass SourceJSON(TypedDict):\n    id: str\n    title: str\n    tags: list[str]\n    url: str | None\n",
      "highlight": [
        [
          5,
          9
        ]
      ],
      "goal": "Describe the JSON dictionary shape",
      "mentor": [
        "Define the normalized dictionary we will serialize. Each key has an expected value type, and the URL may be a string or None when unknown."
      ],
      "check": "Does TypedDict automatically reject invalid values at runtime?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:20"
    },
    {
      "id": 21,
      "title": "Define an immutable typed record",
      "phase": "Define and validate typed records",
      "path": "src/source_catalog/records.py",
      "snapshot": "from dataclasses import dataclass\nfrom typing import TypedDict\n\n\nclass SourceJSON(TypedDict):\n    id: str\n    title: str\n    tags: list[str]\n    url: str | None\n\n\n@dataclass(frozen=True)\nclass SourceRecord:\n    id: str\n    title: str\n    tags: tuple[str, ...]\n    url: str | None = None\n",
      "highlight": [
        [
          12,
          17
        ]
      ],
      "goal": "Define an immutable typed record",
      "mentor": [
        "Now define the in-memory record as a dataclass. Use a tuple for ordered immutable tags and allow an unknown URL without confusing it with an empty string."
      ],
      "check": "Why store the tags as a tuple in the dataclass?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:21"
    },
    {
      "id": 22,
      "title": "Create a runtime text validator",
      "phase": "Define and validate typed records",
      "path": "src/source_catalog/records.py",
      "snapshot": "from dataclasses import dataclass\nfrom typing import TypedDict\n\n\nclass SourceJSON(TypedDict):\n    id: str\n    title: str\n    tags: list[str]\n    url: str | None\n\n\n@dataclass(frozen=True)\nclass SourceRecord:\n    id: str\n    title: str\n    tags: tuple[str, ...]\n    url: str | None = None\n\n\ndef require_text(value: object, field: str) -> str:\n    if not isinstance(value, str) or not value.strip():\n        raise ValueError(f\"{field} must be nonempty text.\")\n    return value.strip()\n",
      "highlight": [
        [
          20,
          23
        ]
      ],
      "goal": "Create a runtime text validator",
      "mentor": [
        "Type annotations describe our intent, but JSON may supply any data type. Define a small runtime guard that rejects nontext or blank values and normalizes valid text."
      ],
      "check": "Why do we use isinstance even with type hints?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:22"
    },
    {
      "id": 23,
      "title": "Check object shape and required keys",
      "phase": "Define and validate typed records",
      "path": "src/source_catalog/records.py",
      "snapshot": "from dataclasses import dataclass\nfrom typing import TypedDict\n\n\nclass SourceJSON(TypedDict):\n    id: str\n    title: str\n    tags: list[str]\n    url: str | None\n\n\n@dataclass(frozen=True)\nclass SourceRecord:\n    id: str\n    title: str\n    tags: tuple[str, ...]\n    url: str | None = None\n\n\ndef require_text(value: object, field: str) -> str:\n    if not isinstance(value, str) or not value.strip():\n        raise ValueError(f\"{field} must be nonempty text.\")\n    return value.strip()\n\n\ndef parse_record(raw: object) -> SourceRecord:\n    if not isinstance(raw, dict):\n        raise ValueError(\"Record must be a JSON object.\")\n    missing = {\"id\", \"title\", \"tags\"} - set(raw)\n    if missing:\n        raise ValueError(f\"Missing required fields: {', '.join(sorted(missing))}.\")\n",
      "highlight": [
        [
          26,
          31
        ]
      ],
      "goal": "Check object shape and required keys",
      "mentor": [
        "Start the boundary that turns untrusted JSON into a record. Verify the value is a dictionary and use set difference to discover required keys that are absent."
      ],
      "check": "How does a set difference detect missing fields?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:23"
    },
    {
      "id": 24,
      "title": "Reject unsupported fields",
      "phase": "Define and validate typed records",
      "path": "src/source_catalog/records.py",
      "snapshot": "from dataclasses import dataclass\nfrom typing import TypedDict\n\n\nclass SourceJSON(TypedDict):\n    id: str\n    title: str\n    tags: list[str]\n    url: str | None\n\n\n@dataclass(frozen=True)\nclass SourceRecord:\n    id: str\n    title: str\n    tags: tuple[str, ...]\n    url: str | None = None\n\n\ndef require_text(value: object, field: str) -> str:\n    if not isinstance(value, str) or not value.strip():\n        raise ValueError(f\"{field} must be nonempty text.\")\n    return value.strip()\n\n\ndef parse_record(raw: object) -> SourceRecord:\n    if not isinstance(raw, dict):\n        raise ValueError(\"Record must be a JSON object.\")\n    missing = {\"id\", \"title\", \"tags\"} - set(raw)\n    if missing:\n        raise ValueError(f\"Missing required fields: {', '.join(sorted(missing))}.\")\n    unknown = set(raw) - {\"id\", \"title\", \"tags\", \"url\"}\n    if unknown:\n        raise ValueError(f\"Unknown fields: {', '.join(sorted(unknown))}.\")\n",
      "highlight": [
        [
          32,
          34
        ]
      ],
      "goal": "Reject unsupported fields",
      "mentor": [
        "Choose an explicit unknown-field policy rather than silently dropping input. Reject unrecognized keys so the programmer can notice unexpected schema changes before building downstream records."
      ],
      "check": "Why reject unknown fields instead of silently dropping them?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:24"
    },
    {
      "id": 25,
      "title": "Validate the ID and title",
      "phase": "Define and validate typed records",
      "path": "src/source_catalog/records.py",
      "snapshot": "from dataclasses import dataclass\nfrom typing import TypedDict\n\n\nclass SourceJSON(TypedDict):\n    id: str\n    title: str\n    tags: list[str]\n    url: str | None\n\n\n@dataclass(frozen=True)\nclass SourceRecord:\n    id: str\n    title: str\n    tags: tuple[str, ...]\n    url: str | None = None\n\n\ndef require_text(value: object, field: str) -> str:\n    if not isinstance(value, str) or not value.strip():\n        raise ValueError(f\"{field} must be nonempty text.\")\n    return value.strip()\n\n\ndef parse_record(raw: object) -> SourceRecord:\n    if not isinstance(raw, dict):\n        raise ValueError(\"Record must be a JSON object.\")\n    missing = {\"id\", \"title\", \"tags\"} - set(raw)\n    if missing:\n        raise ValueError(f\"Missing required fields: {', '.join(sorted(missing))}.\")\n    unknown = set(raw) - {\"id\", \"title\", \"tags\", \"url\"}\n    if unknown:\n        raise ValueError(f\"Unknown fields: {', '.join(sorted(unknown))}.\")\n    record_id = require_text(raw[\"id\"], \"id\")\n    if record_id != raw[\"id\"]:\n        raise ValueError(\"id must not have surrounding whitespace.\")\n    title = require_text(raw[\"title\"], \"title\")\n",
      "highlight": [
        [
          35,
          38
        ]
      ],
      "goal": "Validate the ID and title",
      "mentor": [
        "Check the two required text fields. Keep the stable identifier unchanged by rejecting surrounding whitespace, while the title may be trimmed as ordinary human-readable text."
      ],
      "check": "Why reject whitespace around IDs rather than silently trimming them?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:25"
    },
    {
      "id": 26,
      "title": "Validate and deduplicate tags",
      "phase": "Define and validate typed records",
      "path": "src/source_catalog/records.py",
      "snapshot": "from dataclasses import dataclass\nfrom typing import TypedDict\n\n\nclass SourceJSON(TypedDict):\n    id: str\n    title: str\n    tags: list[str]\n    url: str | None\n\n\n@dataclass(frozen=True)\nclass SourceRecord:\n    id: str\n    title: str\n    tags: tuple[str, ...]\n    url: str | None = None\n\n\ndef require_text(value: object, field: str) -> str:\n    if not isinstance(value, str) or not value.strip():\n        raise ValueError(f\"{field} must be nonempty text.\")\n    return value.strip()\n\n\ndef parse_record(raw: object) -> SourceRecord:\n    if not isinstance(raw, dict):\n        raise ValueError(\"Record must be a JSON object.\")\n    missing = {\"id\", \"title\", \"tags\"} - set(raw)\n    if missing:\n        raise ValueError(f\"Missing required fields: {', '.join(sorted(missing))}.\")\n    unknown = set(raw) - {\"id\", \"title\", \"tags\", \"url\"}\n    if unknown:\n        raise ValueError(f\"Unknown fields: {', '.join(sorted(unknown))}.\")\n    record_id = require_text(raw[\"id\"], \"id\")\n    if record_id != raw[\"id\"]:\n        raise ValueError(\"id must not have surrounding whitespace.\")\n    title = require_text(raw[\"title\"], \"title\")\n    raw_tags = raw[\"tags\"]\n    if not isinstance(raw_tags, list):\n        raise ValueError(\"tags must be a JSON array.\")\n    seen: set[str] = set()\n    tags: list[str] = []\n",
      "highlight": [
        [
          39,
          43
        ]
      ],
      "goal": "Validate and deduplicate tags",
      "mentor": [
        "Tags from JSON must be a list, not a string or object. Create a set to track membership and a list to preserve the first-seen order."
      ],
      "check": "Why use both a set and a list?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:26"
    },
    {
      "id": 27,
      "title": "Keep each tag only once",
      "phase": "Define and validate typed records",
      "path": "src/source_catalog/records.py",
      "snapshot": "from dataclasses import dataclass\nfrom typing import TypedDict\n\n\nclass SourceJSON(TypedDict):\n    id: str\n    title: str\n    tags: list[str]\n    url: str | None\n\n\n@dataclass(frozen=True)\nclass SourceRecord:\n    id: str\n    title: str\n    tags: tuple[str, ...]\n    url: str | None = None\n\n\ndef require_text(value: object, field: str) -> str:\n    if not isinstance(value, str) or not value.strip():\n        raise ValueError(f\"{field} must be nonempty text.\")\n    return value.strip()\n\n\ndef parse_record(raw: object) -> SourceRecord:\n    if not isinstance(raw, dict):\n        raise ValueError(\"Record must be a JSON object.\")\n    missing = {\"id\", \"title\", \"tags\"} - set(raw)\n    if missing:\n        raise ValueError(f\"Missing required fields: {', '.join(sorted(missing))}.\")\n    unknown = set(raw) - {\"id\", \"title\", \"tags\", \"url\"}\n    if unknown:\n        raise ValueError(f\"Unknown fields: {', '.join(sorted(unknown))}.\")\n    record_id = require_text(raw[\"id\"], \"id\")\n    if record_id != raw[\"id\"]:\n        raise ValueError(\"id must not have surrounding whitespace.\")\n    title = require_text(raw[\"title\"], \"title\")\n    raw_tags = raw[\"tags\"]\n    if not isinstance(raw_tags, list):\n        raise ValueError(\"tags must be a JSON array.\")\n    seen: set[str] = set()\n    tags: list[str] = []\n    for value in raw_tags:\n        tag = require_text(value, \"tag\")\n        if tag not in seen:\n            seen.add(tag)\n            tags.append(tag)\n",
      "highlight": [
        [
          44,
          48
        ]
      ],
      "goal": "Keep each tag only once",
      "mentor": [
        "Iterate through the original list and validate every tag. Add a new tag to both structures only once, preserving the first appearance of each distinct value."
      ],
      "check": "What happens to tags AI, Research, AI?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:27"
    },
    {
      "id": 28,
      "title": "Handle the optional URL and construct the record",
      "phase": "Define and validate typed records",
      "path": "src/source_catalog/records.py",
      "snapshot": "from dataclasses import dataclass\nfrom typing import TypedDict\n\n\nclass SourceJSON(TypedDict):\n    id: str\n    title: str\n    tags: list[str]\n    url: str | None\n\n\n@dataclass(frozen=True)\nclass SourceRecord:\n    id: str\n    title: str\n    tags: tuple[str, ...]\n    url: str | None = None\n\n\ndef require_text(value: object, field: str) -> str:\n    if not isinstance(value, str) or not value.strip():\n        raise ValueError(f\"{field} must be nonempty text.\")\n    return value.strip()\n\n\ndef parse_record(raw: object) -> SourceRecord:\n    if not isinstance(raw, dict):\n        raise ValueError(\"Record must be a JSON object.\")\n    missing = {\"id\", \"title\", \"tags\"} - set(raw)\n    if missing:\n        raise ValueError(f\"Missing required fields: {', '.join(sorted(missing))}.\")\n    unknown = set(raw) - {\"id\", \"title\", \"tags\", \"url\"}\n    if unknown:\n        raise ValueError(f\"Unknown fields: {', '.join(sorted(unknown))}.\")\n    record_id = require_text(raw[\"id\"], \"id\")\n    if record_id != raw[\"id\"]:\n        raise ValueError(\"id must not have surrounding whitespace.\")\n    title = require_text(raw[\"title\"], \"title\")\n    raw_tags = raw[\"tags\"]\n    if not isinstance(raw_tags, list):\n        raise ValueError(\"tags must be a JSON array.\")\n    seen: set[str] = set()\n    tags: list[str] = []\n    for value in raw_tags:\n        tag = require_text(value, \"tag\")\n        if tag not in seen:\n            seen.add(tag)\n            tags.append(tag)\n    url = raw.get(\"url\")\n    if url is not None:\n        url = require_text(url, \"url\")\n    return SourceRecord(record_id, title, tuple(tags), url)\n",
      "highlight": [
        [
          49,
          52
        ]
      ],
      "goal": "Handle the optional URL and construct the record",
      "mentor": [
        "A URL may be absent or explicitly null, so retrieve it with get and validate only supplied text. Construct the record from the normalized values."
      ],
      "check": "What does Python None become when serialized to JSON?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:28"
    },
    {
      "id": 29,
      "title": "Convert the dataclass to a JSON dictionary",
      "phase": "Define and validate typed records",
      "path": "src/source_catalog/records.py",
      "snapshot": "from dataclasses import dataclass\nfrom typing import TypedDict\n\n\nclass SourceJSON(TypedDict):\n    id: str\n    title: str\n    tags: list[str]\n    url: str | None\n\n\n@dataclass(frozen=True)\nclass SourceRecord:\n    id: str\n    title: str\n    tags: tuple[str, ...]\n    url: str | None = None\n\n\ndef require_text(value: object, field: str) -> str:\n    if not isinstance(value, str) or not value.strip():\n        raise ValueError(f\"{field} must be nonempty text.\")\n    return value.strip()\n\n\ndef parse_record(raw: object) -> SourceRecord:\n    if not isinstance(raw, dict):\n        raise ValueError(\"Record must be a JSON object.\")\n    missing = {\"id\", \"title\", \"tags\"} - set(raw)\n    if missing:\n        raise ValueError(f\"Missing required fields: {', '.join(sorted(missing))}.\")\n    unknown = set(raw) - {\"id\", \"title\", \"tags\", \"url\"}\n    if unknown:\n        raise ValueError(f\"Unknown fields: {', '.join(sorted(unknown))}.\")\n    record_id = require_text(raw[\"id\"], \"id\")\n    if record_id != raw[\"id\"]:\n        raise ValueError(\"id must not have surrounding whitespace.\")\n    title = require_text(raw[\"title\"], \"title\")\n    raw_tags = raw[\"tags\"]\n    if not isinstance(raw_tags, list):\n        raise ValueError(\"tags must be a JSON array.\")\n    seen: set[str] = set()\n    tags: list[str] = []\n    for value in raw_tags:\n        tag = require_text(value, \"tag\")\n        if tag not in seen:\n            seen.add(tag)\n            tags.append(tag)\n    url = raw.get(\"url\")\n    if url is not None:\n        url = require_text(url, \"url\")\n    return SourceRecord(record_id, title, tuple(tags), url)\n\n\ndef to_json(record: SourceRecord) -> SourceJSON:\n    return {\n        \"id\": record.id,\n        \"title\": record.title,\n        \"tags\": list(record.tags),\n        \"url\": record.url,\n    }\n",
      "highlight": [
        [
          55,
          61
        ]
      ],
      "goal": "Convert the dataclass to a JSON dictionary",
      "mentor": [
        "Define the return boundary from Python object to predictable dictionary. Convert the tuple back into a list and preserve the identifier and optional URL exactly."
      ],
      "check": "Why convert tags back into a list here?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:29"
    },
    {
      "id": 30,
      "title": "Create the catalog module",
      "phase": "Load, index and serialize catalogs",
      "path": "src/source_catalog/catalog.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the catalog module",
      "mentor": [
        "We can now validate one record. Create a separate module to load multiple records, reject duplicate identifiers, filter the source collection and serialize its contents."
      ],
      "check": "Why separate catalog operations from single-record validation?",
      "links": [],
      "command": "touch src/source_catalog/catalog.py",
      "output": "Expected: empty src/source_catalog/catalog.py created.",
      "focus": null,
      "eventId": "file:src/source_catalog/catalog.py"
    },
    {
      "id": 31,
      "title": "Import file and JSON helpers",
      "phase": "Load, index and serialize catalogs",
      "path": "src/source_catalog/catalog.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nfrom .records import SourceRecord, parse_record, to_json\n",
      "highlight": [
        [
          1,
          4
        ]
      ],
      "goal": "Import file and JSON helpers",
      "mentor": [
        "Import Python’s JSON and path tools along with the record functions we just wrote. The catalog layer will accept local files and expose typed collections."
      ],
      "check": "What does deserialization mean?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:31"
    },
    {
      "id": 32,
      "title": "Build a dictionary index by stable ID",
      "phase": "Load, index and serialize catalogs",
      "path": "src/source_catalog/catalog.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nfrom .records import SourceRecord, parse_record, to_json\n\n\ndef index_by_id(records: list[SourceRecord]) -> dict[str, SourceRecord]:\n    index: dict[str, SourceRecord] = {}\n    for record in records:\n        if record.id in index:\n            raise ValueError(f\"Duplicate id: {record.id}.\")\n        index[record.id] = record\n    return index\n",
      "highlight": [
        [
          7,
          13
        ]
      ],
      "goal": "Build a dictionary index by stable ID",
      "mentor": [
        "Use the stable ID as a dictionary key to find records without repeatedly scanning the list. Reject duplicates so one source cannot silently replace another."
      ],
      "check": "Why reject duplicate IDs before dictionary assignment?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:32"
    },
    {
      "id": 33,
      "title": "Convert a JSON collection to typed records",
      "phase": "Load, index and serialize catalogs",
      "path": "src/source_catalog/catalog.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nfrom .records import SourceRecord, parse_record, to_json\n\n\ndef index_by_id(records: list[SourceRecord]) -> dict[str, SourceRecord]:\n    index: dict[str, SourceRecord] = {}\n    for record in records:\n        if record.id in index:\n            raise ValueError(f\"Duplicate id: {record.id}.\")\n        index[record.id] = record\n    return index\n\n\ndef parse_catalog(raw: object) -> list[SourceRecord]:\n    if not isinstance(raw, list):\n        raise ValueError(\"Catalog must be a JSON array.\")\n    records: list[SourceRecord] = []\n    for number, item in enumerate(raw, start=1):\n        try:\n            records.append(parse_record(item))\n",
      "highlight": [
        [
          16,
          22
        ]
      ],
      "goal": "Convert a JSON collection to typed records",
      "mentor": [
        "Check the top-level JSON shape before processing individual objects. Keep a typed list of results and track each input position so failures can identify the offending record."
      ],
      "check": "Why check the top-level list separately?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:33"
    },
    {
      "id": 34,
      "title": "Report bad records and enforce unique IDs",
      "phase": "Load, index and serialize catalogs",
      "path": "src/source_catalog/catalog.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nfrom .records import SourceRecord, parse_record, to_json\n\n\ndef index_by_id(records: list[SourceRecord]) -> dict[str, SourceRecord]:\n    index: dict[str, SourceRecord] = {}\n    for record in records:\n        if record.id in index:\n            raise ValueError(f\"Duplicate id: {record.id}.\")\n        index[record.id] = record\n    return index\n\n\ndef parse_catalog(raw: object) -> list[SourceRecord]:\n    if not isinstance(raw, list):\n        raise ValueError(\"Catalog must be a JSON array.\")\n    records: list[SourceRecord] = []\n    for number, item in enumerate(raw, start=1):\n        try:\n            records.append(parse_record(item))\n        except ValueError as error:\n            raise ValueError(f\"Record {number}: {error}\") from error\n    index_by_id(records)\n    return records\n",
      "highlight": [
        [
          23,
          26
        ]
      ],
      "goal": "Report bad records and enforce unique IDs",
      "mentor": [
        "A validation failure should identify its position in the collection. Add that context, then check the unique-ID invariant before returning the normalized list to callers."
      ],
      "check": "What does Record 2 in an error tell you?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:34"
    },
    {
      "id": 35,
      "title": "Load JSON with a context manager",
      "phase": "Load, index and serialize catalogs",
      "path": "src/source_catalog/catalog.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nfrom .records import SourceRecord, parse_record, to_json\n\n\ndef index_by_id(records: list[SourceRecord]) -> dict[str, SourceRecord]:\n    index: dict[str, SourceRecord] = {}\n    for record in records:\n        if record.id in index:\n            raise ValueError(f\"Duplicate id: {record.id}.\")\n        index[record.id] = record\n    return index\n\n\ndef parse_catalog(raw: object) -> list[SourceRecord]:\n    if not isinstance(raw, list):\n        raise ValueError(\"Catalog must be a JSON array.\")\n    records: list[SourceRecord] = []\n    for number, item in enumerate(raw, start=1):\n        try:\n            records.append(parse_record(item))\n        except ValueError as error:\n            raise ValueError(f\"Record {number}: {error}\") from error\n    index_by_id(records)\n    return records\n\n\ndef load_catalog(path: Path) -> list[SourceRecord]:\n    with path.open(encoding=\"utf-8\") as handle:\n        raw = json.load(handle)\n    return parse_catalog(raw)\n",
      "highlight": [
        [
          29,
          32
        ]
      ],
      "goal": "Load JSON with a context manager",
      "mentor": [
        "Read a local file in a context manager so the file is closed automatically. Decode JSON into Python structures first, then enforce the typed catalog contract."
      ],
      "check": "What does json.load return before validation?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:35"
    },
    {
      "id": 36,
      "title": "Filter by a tag",
      "phase": "Load, index and serialize catalogs",
      "path": "src/source_catalog/catalog.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nfrom .records import SourceRecord, parse_record, to_json\n\n\ndef index_by_id(records: list[SourceRecord]) -> dict[str, SourceRecord]:\n    index: dict[str, SourceRecord] = {}\n    for record in records:\n        if record.id in index:\n            raise ValueError(f\"Duplicate id: {record.id}.\")\n        index[record.id] = record\n    return index\n\n\ndef parse_catalog(raw: object) -> list[SourceRecord]:\n    if not isinstance(raw, list):\n        raise ValueError(\"Catalog must be a JSON array.\")\n    records: list[SourceRecord] = []\n    for number, item in enumerate(raw, start=1):\n        try:\n            records.append(parse_record(item))\n        except ValueError as error:\n            raise ValueError(f\"Record {number}: {error}\") from error\n    index_by_id(records)\n    return records\n\n\ndef load_catalog(path: Path) -> list[SourceRecord]:\n    with path.open(encoding=\"utf-8\") as handle:\n        raw = json.load(handle)\n    return parse_catalog(raw)\n\n\ndef filter_by_tag(records: list[SourceRecord], tag: str) -> list[SourceRecord]:\n    return [record for record in records if tag in record.tags]\n",
      "highlight": [
        [
          35,
          36
        ]
      ],
      "goal": "Filter by a tag",
      "mentor": [
        "Now that every record has typed tags, filter a collection using a list comprehension. It produces a new list containing only records with the requested tag."
      ],
      "check": "Does filtering change the original record list?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:36"
    },
    {
      "id": 37,
      "title": "Serialize typed records as JSON text",
      "phase": "Load, index and serialize catalogs",
      "path": "src/source_catalog/catalog.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nfrom .records import SourceRecord, parse_record, to_json\n\n\ndef index_by_id(records: list[SourceRecord]) -> dict[str, SourceRecord]:\n    index: dict[str, SourceRecord] = {}\n    for record in records:\n        if record.id in index:\n            raise ValueError(f\"Duplicate id: {record.id}.\")\n        index[record.id] = record\n    return index\n\n\ndef parse_catalog(raw: object) -> list[SourceRecord]:\n    if not isinstance(raw, list):\n        raise ValueError(\"Catalog must be a JSON array.\")\n    records: list[SourceRecord] = []\n    for number, item in enumerate(raw, start=1):\n        try:\n            records.append(parse_record(item))\n        except ValueError as error:\n            raise ValueError(f\"Record {number}: {error}\") from error\n    index_by_id(records)\n    return records\n\n\ndef load_catalog(path: Path) -> list[SourceRecord]:\n    with path.open(encoding=\"utf-8\") as handle:\n        raw = json.load(handle)\n    return parse_catalog(raw)\n\n\ndef filter_by_tag(records: list[SourceRecord], tag: str) -> list[SourceRecord]:\n    return [record for record in records if tag in record.tags]\n\n\ndef dump_catalog(records: list[SourceRecord]) -> str:\n    return json.dumps([to_json(record) for record in records], ensure_ascii=False, indent=2)\n\n\ndef write_catalog(path: Path, text: str) -> None:\n    with path.open(\"x\", encoding=\"utf-8\") as handle:\n        handle.write(text + \"\\n\")\n",
      "highlight": [
        [
          39,
          45
        ]
      ],
      "goal": "Serialize typed records as JSON text",
      "mentor": [
        "Convert each typed record into its JSON dictionary and serialize the list. Provide a safe file-writing helper that refuses to overwrite an existing file."
      ],
      "check": "Why use file mode x for the output?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:37"
    },
    {
      "id": 38,
      "title": "Create the valid JSON fixture",
      "phase": "Build the local CLI and fixtures",
      "path": "examples/catalog.json",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the valid JSON fixture",
      "mentor": [
        "Create the first local catalog input. It will demonstrate two stable identifiers, duplicate tags, a known URL and an unknown URL without needing any network requests."
      ],
      "check": "What is the purpose of this valid fixture?",
      "links": [],
      "command": "touch examples/catalog.json",
      "output": "Expected: empty examples/catalog.json created.",
      "focus": null,
      "eventId": "file:examples/catalog.json"
    },
    {
      "id": 39,
      "title": "Add the valid catalog objects",
      "phase": "Build the local CLI and fixtures",
      "path": "examples/catalog.json",
      "snapshot": "[\n  {\"id\": \"E1\", \"title\": \"Intro\", \"tags\": [\"AI\", \"AI\", \"Research\"], \"url\": null},\n  {\"id\": \"E2\", \"title\": \"Python\", \"tags\": [\"Python\"], \"url\": \"https://example.org/python\"}\n]\n",
      "highlight": [
        [
          1,
          4
        ]
      ],
      "goal": "Add the valid catalog objects",
      "mentor": [
        "The first object contains duplicate AI tags and an unknown URL. The second has a different stable identifier, so filtering and dictionary lookup have visible outcomes."
      ],
      "check": "What is the expected normalized tag list for E1?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:39"
    },
    {
      "id": 40,
      "title": "Create the invalid JSON fixture",
      "phase": "Build the local CLI and fixtures",
      "path": "examples/invalid.json",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the invalid JSON fixture",
      "mentor": [
        "Make a second input that is syntactically valid JSON but contains a record missing its required identifier. This distinguishes JSON decoding from actual schema validation."
      ],
      "check": "Can valid JSON still contain invalid application data?",
      "links": [],
      "command": "touch examples/invalid.json",
      "output": "Expected: empty examples/invalid.json created.",
      "focus": null,
      "eventId": "file:examples/invalid.json"
    },
    {
      "id": 41,
      "title": "Add a record with a missing ID",
      "phase": "Build the local CLI and fixtures",
      "path": "examples/invalid.json",
      "snapshot": "[\n  {\"id\": \"E1\", \"title\": \"Intro\", \"tags\": [\"AI\", \"AI\"]},\n  {\"title\": \"Missing identifier\", \"tags\": [\"AI\"]}\n]\n",
      "highlight": [
        [
          1,
          4
        ]
      ],
      "goal": "Add a record with a missing ID",
      "mentor": [
        "Use one valid record followed by an invalid object. The parser must reject the entire collection with the second record’s missing-field message, without serializing partial output."
      ],
      "check": "Why is this fixture not malformed JSON?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:41"
    },
    {
      "id": 42,
      "title": "Create the command-line module",
      "phase": "Build the local CLI and fixtures",
      "path": "src/source_catalog/cli.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the command-line module",
      "mentor": [
        "Create a command-line boundary for the local catalog. Users will select an input file and optionally filter by tag, look up an identifier or save normalized JSON."
      ],
      "check": "What is the user-facing entry point?",
      "links": [],
      "command": "touch src/source_catalog/cli.py",
      "output": "Expected: empty src/source_catalog/cli.py created.",
      "focus": null,
      "eventId": "file:src/source_catalog/cli.py"
    },
    {
      "id": 43,
      "title": "Import CLI and catalog operations",
      "phase": "Build the local CLI and fixtures",
      "path": "src/source_catalog/cli.py",
      "snapshot": "import argparse\nimport sys\nfrom pathlib import Path\n\nfrom .catalog import dump_catalog, filter_by_tag, index_by_id, load_catalog, write_catalog\n",
      "highlight": [
        [
          1,
          5
        ]
      ],
      "goal": "Import CLI and catalog operations",
      "mentor": [
        "Import the local catalog operations instead of duplicating validation in the command-line code. Arguments become paths or selectors, then the catalog functions perform the actual work."
      ],
      "check": "Why does the CLI import the parser rather than reimplement validation?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:43"
    },
    {
      "id": 44,
      "title": "Declare input and optional output paths",
      "phase": "Build the local CLI and fixtures",
      "path": "src/source_catalog/cli.py",
      "snapshot": "import argparse\nimport sys\nfrom pathlib import Path\n\nfrom .catalog import dump_catalog, filter_by_tag, index_by_id, load_catalog, write_catalog\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Inspect local source records.\")\n    parser.add_argument(\"input\", type=Path)\n    parser.add_argument(\"--output\", type=Path)\n    selectors = parser.add_mutually_exclusive_group()\n    selectors.add_argument(\"--tag\")\n    selectors.add_argument(\"--id\")\n",
      "highlight": [
        [
          8,
          14
        ]
      ],
      "goal": "Declare input and optional output paths",
      "mentor": [
        "Declare a required input path and an optional new output file. The two alternative selectors are mutually exclusive because the lesson compares filtering with direct identifier lookup."
      ],
      "check": "Why make the tag and ID selectors mutually exclusive?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:44"
    },
    {
      "id": 45,
      "title": "Load and select typed records",
      "phase": "Build the local CLI and fixtures",
      "path": "src/source_catalog/cli.py",
      "snapshot": "import argparse\nimport sys\nfrom pathlib import Path\n\nfrom .catalog import dump_catalog, filter_by_tag, index_by_id, load_catalog, write_catalog\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Inspect local source records.\")\n    parser.add_argument(\"input\", type=Path)\n    parser.add_argument(\"--output\", type=Path)\n    selectors = parser.add_mutually_exclusive_group()\n    selectors.add_argument(\"--tag\")\n    selectors.add_argument(\"--id\")\n    args = parser.parse_args()\n    try:\n        records = load_catalog(args.input)\n        if args.tag is not None:\n            records = filter_by_tag(records, args.tag)\n        elif args.id is not None:\n            record = index_by_id(records).get(args.id)\n            records = [] if record is None else [record]\n",
      "highlight": [
        [
          15,
          22
        ]
      ],
      "goal": "Load and select typed records",
      "mentor": [
        "Read arguments and load the fully validated catalog. Filter by tag or perform dictionary lookup by ID; a missing identifier returns an empty output array."
      ],
      "check": "What is the result for an unknown ID?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:45"
    },
    {
      "id": 46,
      "title": "Serialize output and report errors",
      "phase": "Build the local CLI and fixtures",
      "path": "src/source_catalog/cli.py",
      "snapshot": "import argparse\nimport sys\nfrom pathlib import Path\n\nfrom .catalog import dump_catalog, filter_by_tag, index_by_id, load_catalog, write_catalog\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Inspect local source records.\")\n    parser.add_argument(\"input\", type=Path)\n    parser.add_argument(\"--output\", type=Path)\n    selectors = parser.add_mutually_exclusive_group()\n    selectors.add_argument(\"--tag\")\n    selectors.add_argument(\"--id\")\n    args = parser.parse_args()\n    try:\n        records = load_catalog(args.input)\n        if args.tag is not None:\n            records = filter_by_tag(records, args.tag)\n        elif args.id is not None:\n            record = index_by_id(records).get(args.id)\n            records = [] if record is None else [record]\n        text = dump_catalog(records)\n        if args.output is not None:\n            write_catalog(args.output, text)\n        print(text)\n        return 0\n    except (OSError, ValueError) as error:\n        print(f\"Error: {error}\", file=sys.stderr)\n        return 1\n",
      "highlight": [
        [
          23,
          30
        ]
      ],
      "goal": "Serialize output and report errors",
      "mentor": [
        "Serialize only after validation succeeds, optionally saving a new file. Catch file errors and validation or decoding errors so malformed inputs produce clear messages without tracebacks."
      ],
      "check": "Why does JSONDecodeError reach this exception handler?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:46"
    },
    {
      "id": 47,
      "title": "Create the catalog test file",
      "phase": "Verify the record contract",
      "path": "tests/test_catalog.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the catalog test file",
      "mentor": [
        "The implementation now has a clear input and output contract. Add tests for key shapes, distinct values, runtime validation, collection semantics and file error handling."
      ],
      "check": "Why test both functions and the CLI?",
      "links": [],
      "command": "touch tests/test_catalog.py",
      "output": "Expected: empty tests/test_catalog.py created.",
      "focus": null,
      "eventId": "file:tests/test_catalog.py"
    },
    {
      "id": 48,
      "title": "Import pytest and public functions",
      "phase": "Verify the record contract",
      "path": "tests/test_catalog.py",
      "snapshot": "import json\n\nimport pytest\n\nfrom source_catalog.catalog import dump_catalog, filter_by_tag, index_by_id, load_catalog, parse_catalog, write_catalog\nfrom source_catalog.cli import main\nfrom source_catalog.records import SourceRecord, parse_record, to_json\n",
      "highlight": [
        [
          1,
          7
        ]
      ],
      "goal": "Import pytest and public functions",
      "mentor": [
        "Import the installed package functions and pytest. Tests can exercise public interfaces without modifying the source files or needing a provider, framework or remote catalog."
      ],
      "check": "What does importing source_catalog in tests verify?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:48"
    },
    {
      "id": 49,
      "title": "Create an isolated source fixture",
      "phase": "Verify the record contract",
      "path": "tests/test_catalog.py",
      "snapshot": "import json\n\nimport pytest\n\nfrom source_catalog.catalog import dump_catalog, filter_by_tag, index_by_id, load_catalog, parse_catalog, write_catalog\nfrom source_catalog.cli import main\nfrom source_catalog.records import SourceRecord, parse_record, to_json\n\n\n@pytest.fixture\ndef raw_records():\n    return [\n        {\"id\": \"E1\", \"title\": \" Intro \", \"tags\": [\"AI\", \"AI\", \"Research\"], \"url\": None},\n        {\"id\": \"E2\", \"title\": \"Python\", \"tags\": [\"Python\"]},\n    ]\n",
      "highlight": [
        [
          10,
          15
        ]
      ],
      "goal": "Create an isolated source fixture",
      "mentor": [
        "Provide fresh raw data for each test. It includes duplicate tags, title whitespace, an explicit unknown URL and an omitted URL so normalization behavior is predictable."
      ],
      "check": "Why return new fixture data for each test?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:49"
    },
    {
      "id": 50,
      "title": "Test typed normalization and null handling",
      "phase": "Verify the record contract",
      "path": "tests/test_catalog.py",
      "snapshot": "import json\n\nimport pytest\n\nfrom source_catalog.catalog import dump_catalog, filter_by_tag, index_by_id, load_catalog, parse_catalog, write_catalog\nfrom source_catalog.cli import main\nfrom source_catalog.records import SourceRecord, parse_record, to_json\n\n\n@pytest.fixture\ndef raw_records():\n    return [\n        {\"id\": \"E1\", \"title\": \" Intro \", \"tags\": [\"AI\", \"AI\", \"Research\"], \"url\": None},\n        {\"id\": \"E2\", \"title\": \"Python\", \"tags\": [\"Python\"]},\n    ]\n\n\ndef test_normalization(raw_records):\n    records = parse_catalog(raw_records)\n    assert records[0] == SourceRecord(\"E1\", \"Intro\", (\"AI\", \"Research\"), None)\n    assert to_json(records[1])[\"url\"] is None\n",
      "highlight": [
        [
          18,
          21
        ]
      ],
      "goal": "Test typed normalization and null handling",
      "mentor": [
        "Check that validation produces actual dataclass objects, not just arbitrary dictionaries. Assert that duplicate tags disappear in order and that missing optional values become explicit None."
      ],
      "check": "What specific transformation is checked for the first record?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:50"
    },
    {
      "id": 51,
      "title": "Test JSON file round trip",
      "phase": "Verify the record contract",
      "path": "tests/test_catalog.py",
      "snapshot": "import json\n\nimport pytest\n\nfrom source_catalog.catalog import dump_catalog, filter_by_tag, index_by_id, load_catalog, parse_catalog, write_catalog\nfrom source_catalog.cli import main\nfrom source_catalog.records import SourceRecord, parse_record, to_json\n\n\n@pytest.fixture\ndef raw_records():\n    return [\n        {\"id\": \"E1\", \"title\": \" Intro \", \"tags\": [\"AI\", \"AI\", \"Research\"], \"url\": None},\n        {\"id\": \"E2\", \"title\": \"Python\", \"tags\": [\"Python\"]},\n    ]\n\n\ndef test_normalization(raw_records):\n    records = parse_catalog(raw_records)\n    assert records[0] == SourceRecord(\"E1\", \"Intro\", (\"AI\", \"Research\"), None)\n    assert to_json(records[1])[\"url\"] is None\n\n\ndef test_file_round_trip(raw_records, tmp_path):\n    records = parse_catalog(raw_records)\n    path = tmp_path / \"normalized.json\"\n    write_catalog(path, dump_catalog(records))\n    assert load_catalog(path) == records\n    assert json.loads(path.read_text()) == [to_json(record) for record in records]\n",
      "highlight": [
        [
          24,
          29
        ]
      ],
      "goal": "Test JSON file round trip",
      "mentor": [
        "Write the normalized records to a new temporary JSON file and load them again. Compare both the reconstructed Python objects and the actual decoded JSON dictionaries."
      ],
      "check": "What does a successful round trip prove here?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:51"
    },
    {
      "id": 52,
      "title": "Test dictionary lookup and tag filtering",
      "phase": "Verify the record contract",
      "path": "tests/test_catalog.py",
      "snapshot": "import json\n\nimport pytest\n\nfrom source_catalog.catalog import dump_catalog, filter_by_tag, index_by_id, load_catalog, parse_catalog, write_catalog\nfrom source_catalog.cli import main\nfrom source_catalog.records import SourceRecord, parse_record, to_json\n\n\n@pytest.fixture\ndef raw_records():\n    return [\n        {\"id\": \"E1\", \"title\": \" Intro \", \"tags\": [\"AI\", \"AI\", \"Research\"], \"url\": None},\n        {\"id\": \"E2\", \"title\": \"Python\", \"tags\": [\"Python\"]},\n    ]\n\n\ndef test_normalization(raw_records):\n    records = parse_catalog(raw_records)\n    assert records[0] == SourceRecord(\"E1\", \"Intro\", (\"AI\", \"Research\"), None)\n    assert to_json(records[1])[\"url\"] is None\n\n\ndef test_file_round_trip(raw_records, tmp_path):\n    records = parse_catalog(raw_records)\n    path = tmp_path / \"normalized.json\"\n    write_catalog(path, dump_catalog(records))\n    assert load_catalog(path) == records\n    assert json.loads(path.read_text()) == [to_json(record) for record in records]\n\n\ndef test_lookup_and_filter(raw_records):\n    records = parse_catalog(raw_records)\n    assert index_by_id(records)[\"E2\"] == records[1]\n    assert index_by_id(records).get(\"E9\") is None\n    assert filter_by_tag(records, \"AI\") == [records[0]]\n    assert filter_by_tag(records, \"missing\") == []\n",
      "highlight": [
        [
          32,
          37
        ]
      ],
      "goal": "Test dictionary lookup and tag filtering",
      "mentor": [
        "Verify both collection selection operations on the normalized fixture. A lookup uses the stable identifier, while filtering selects records by membership in their normalized tag tuple."
      ],
      "check": "How does lookup differ from filtering?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:52"
    },
    {
      "id": 53,
      "title": "Specify malformed record cases",
      "phase": "Verify the record contract",
      "path": "tests/test_catalog.py",
      "snapshot": "import json\n\nimport pytest\n\nfrom source_catalog.catalog import dump_catalog, filter_by_tag, index_by_id, load_catalog, parse_catalog, write_catalog\nfrom source_catalog.cli import main\nfrom source_catalog.records import SourceRecord, parse_record, to_json\n\n\n@pytest.fixture\ndef raw_records():\n    return [\n        {\"id\": \"E1\", \"title\": \" Intro \", \"tags\": [\"AI\", \"AI\", \"Research\"], \"url\": None},\n        {\"id\": \"E2\", \"title\": \"Python\", \"tags\": [\"Python\"]},\n    ]\n\n\ndef test_normalization(raw_records):\n    records = parse_catalog(raw_records)\n    assert records[0] == SourceRecord(\"E1\", \"Intro\", (\"AI\", \"Research\"), None)\n    assert to_json(records[1])[\"url\"] is None\n\n\ndef test_file_round_trip(raw_records, tmp_path):\n    records = parse_catalog(raw_records)\n    path = tmp_path / \"normalized.json\"\n    write_catalog(path, dump_catalog(records))\n    assert load_catalog(path) == records\n    assert json.loads(path.read_text()) == [to_json(record) for record in records]\n\n\ndef test_lookup_and_filter(raw_records):\n    records = parse_catalog(raw_records)\n    assert index_by_id(records)[\"E2\"] == records[1]\n    assert index_by_id(records).get(\"E9\") is None\n    assert filter_by_tag(records, \"AI\") == [records[0]]\n    assert filter_by_tag(records, \"missing\") == []\n\n\n@pytest.mark.parametrize(\"raw, message\", [\n    (42, \"JSON object\"),\n    ({\"title\": \"x\", \"tags\": []}, \"Missing required fields: id\"),\n    ({\"id\": 7, \"title\": \"x\", \"tags\": []}, \"id must be nonempty\"),\n    ({\"id\": \" E1 \", \"title\": \"x\", \"tags\": []}, \"surrounding whitespace\"),\n",
      "highlight": [
        [
          40,
          44
        ]
      ],
      "goal": "Specify malformed record cases",
      "mentor": [
        "Use pytest parameterization to test several invalid inputs with one test body. Begin with invalid object shape, missing ID, wrong ID type and ambiguous ID whitespace."
      ],
      "check": "What does parameterization avoid?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:53"
    },
    {
      "id": 54,
      "title": "Add type and unknown-field cases",
      "phase": "Verify the record contract",
      "path": "tests/test_catalog.py",
      "snapshot": "import json\n\nimport pytest\n\nfrom source_catalog.catalog import dump_catalog, filter_by_tag, index_by_id, load_catalog, parse_catalog, write_catalog\nfrom source_catalog.cli import main\nfrom source_catalog.records import SourceRecord, parse_record, to_json\n\n\n@pytest.fixture\ndef raw_records():\n    return [\n        {\"id\": \"E1\", \"title\": \" Intro \", \"tags\": [\"AI\", \"AI\", \"Research\"], \"url\": None},\n        {\"id\": \"E2\", \"title\": \"Python\", \"tags\": [\"Python\"]},\n    ]\n\n\ndef test_normalization(raw_records):\n    records = parse_catalog(raw_records)\n    assert records[0] == SourceRecord(\"E1\", \"Intro\", (\"AI\", \"Research\"), None)\n    assert to_json(records[1])[\"url\"] is None\n\n\ndef test_file_round_trip(raw_records, tmp_path):\n    records = parse_catalog(raw_records)\n    path = tmp_path / \"normalized.json\"\n    write_catalog(path, dump_catalog(records))\n    assert load_catalog(path) == records\n    assert json.loads(path.read_text()) == [to_json(record) for record in records]\n\n\ndef test_lookup_and_filter(raw_records):\n    records = parse_catalog(raw_records)\n    assert index_by_id(records)[\"E2\"] == records[1]\n    assert index_by_id(records).get(\"E9\") is None\n    assert filter_by_tag(records, \"AI\") == [records[0]]\n    assert filter_by_tag(records, \"missing\") == []\n\n\n@pytest.mark.parametrize(\"raw, message\", [\n    (42, \"JSON object\"),\n    ({\"title\": \"x\", \"tags\": []}, \"Missing required fields: id\"),\n    ({\"id\": 7, \"title\": \"x\", \"tags\": []}, \"id must be nonempty\"),\n    ({\"id\": \" E1 \", \"title\": \"x\", \"tags\": []}, \"surrounding whitespace\"),\n    ({\"id\": \"E1\", \"title\": \" \", \"tags\": []}, \"title must be nonempty\"),\n    ({\"id\": \"E1\", \"title\": \"x\", \"tags\": \"AI\"}, \"JSON array\"),\n    ({\"id\": \"E1\", \"title\": \"x\", \"tags\": [1]}, \"tag must be nonempty\"),\n    ({\"id\": \"E1\", \"title\": \"x\", \"tags\": [], \"url\": False}, \"url must be nonempty\"),\n    ({\"id\": \"E1\", \"title\": \"x\", \"tags\": [], \"extra\": 1}, \"Unknown fields\"),\n])\ndef test_invalid_record(raw, message):\n    with pytest.raises(ValueError, match=message):\n",
      "highlight": [
        [
          45,
          52
        ]
      ],
      "goal": "Add type and unknown-field cases",
      "mentor": [
        "Complete the negative case table, then start the common assertion. The parser should reject invalid text, incorrect containers, nontext tags, wrong optional values and unknown fields."
      ],
      "check": "Why should a string not count as a tags list?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:54"
    },
    {
      "id": 55,
      "title": "Run each invalid record assertion",
      "phase": "Verify the record contract",
      "path": "tests/test_catalog.py",
      "snapshot": "import json\n\nimport pytest\n\nfrom source_catalog.catalog import dump_catalog, filter_by_tag, index_by_id, load_catalog, parse_catalog, write_catalog\nfrom source_catalog.cli import main\nfrom source_catalog.records import SourceRecord, parse_record, to_json\n\n\n@pytest.fixture\ndef raw_records():\n    return [\n        {\"id\": \"E1\", \"title\": \" Intro \", \"tags\": [\"AI\", \"AI\", \"Research\"], \"url\": None},\n        {\"id\": \"E2\", \"title\": \"Python\", \"tags\": [\"Python\"]},\n    ]\n\n\ndef test_normalization(raw_records):\n    records = parse_catalog(raw_records)\n    assert records[0] == SourceRecord(\"E1\", \"Intro\", (\"AI\", \"Research\"), None)\n    assert to_json(records[1])[\"url\"] is None\n\n\ndef test_file_round_trip(raw_records, tmp_path):\n    records = parse_catalog(raw_records)\n    path = tmp_path / \"normalized.json\"\n    write_catalog(path, dump_catalog(records))\n    assert load_catalog(path) == records\n    assert json.loads(path.read_text()) == [to_json(record) for record in records]\n\n\ndef test_lookup_and_filter(raw_records):\n    records = parse_catalog(raw_records)\n    assert index_by_id(records)[\"E2\"] == records[1]\n    assert index_by_id(records).get(\"E9\") is None\n    assert filter_by_tag(records, \"AI\") == [records[0]]\n    assert filter_by_tag(records, \"missing\") == []\n\n\n@pytest.mark.parametrize(\"raw, message\", [\n    (42, \"JSON object\"),\n    ({\"title\": \"x\", \"tags\": []}, \"Missing required fields: id\"),\n    ({\"id\": 7, \"title\": \"x\", \"tags\": []}, \"id must be nonempty\"),\n    ({\"id\": \" E1 \", \"title\": \"x\", \"tags\": []}, \"surrounding whitespace\"),\n    ({\"id\": \"E1\", \"title\": \" \", \"tags\": []}, \"title must be nonempty\"),\n    ({\"id\": \"E1\", \"title\": \"x\", \"tags\": \"AI\"}, \"JSON array\"),\n    ({\"id\": \"E1\", \"title\": \"x\", \"tags\": [1]}, \"tag must be nonempty\"),\n    ({\"id\": \"E1\", \"title\": \"x\", \"tags\": [], \"url\": False}, \"url must be nonempty\"),\n    ({\"id\": \"E1\", \"title\": \"x\", \"tags\": [], \"extra\": 1}, \"Unknown fields\"),\n])\ndef test_invalid_record(raw, message):\n    with pytest.raises(ValueError, match=message):\n        parse_record(raw)\n",
      "highlight": [
        [
          53,
          53
        ]
      ],
      "goal": "Run each invalid record assertion",
      "mentor": [
        "Complete the parameterized test by calling the parser on each supplied input. Every invalid case must raise the matching ValueError rather than return an incorrect record."
      ],
      "check": "What if parse_record unexpectedly returns for a bad input?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:55"
    },
    {
      "id": 56,
      "title": "Test catalog shape and duplicate IDs",
      "phase": "Verify the record contract",
      "path": "tests/test_catalog.py",
      "snapshot": "import json\n\nimport pytest\n\nfrom source_catalog.catalog import dump_catalog, filter_by_tag, index_by_id, load_catalog, parse_catalog, write_catalog\nfrom source_catalog.cli import main\nfrom source_catalog.records import SourceRecord, parse_record, to_json\n\n\n@pytest.fixture\ndef raw_records():\n    return [\n        {\"id\": \"E1\", \"title\": \" Intro \", \"tags\": [\"AI\", \"AI\", \"Research\"], \"url\": None},\n        {\"id\": \"E2\", \"title\": \"Python\", \"tags\": [\"Python\"]},\n    ]\n\n\ndef test_normalization(raw_records):\n    records = parse_catalog(raw_records)\n    assert records[0] == SourceRecord(\"E1\", \"Intro\", (\"AI\", \"Research\"), None)\n    assert to_json(records[1])[\"url\"] is None\n\n\ndef test_file_round_trip(raw_records, tmp_path):\n    records = parse_catalog(raw_records)\n    path = tmp_path / \"normalized.json\"\n    write_catalog(path, dump_catalog(records))\n    assert load_catalog(path) == records\n    assert json.loads(path.read_text()) == [to_json(record) for record in records]\n\n\ndef test_lookup_and_filter(raw_records):\n    records = parse_catalog(raw_records)\n    assert index_by_id(records)[\"E2\"] == records[1]\n    assert index_by_id(records).get(\"E9\") is None\n    assert filter_by_tag(records, \"AI\") == [records[0]]\n    assert filter_by_tag(records, \"missing\") == []\n\n\n@pytest.mark.parametrize(\"raw, message\", [\n    (42, \"JSON object\"),\n    ({\"title\": \"x\", \"tags\": []}, \"Missing required fields: id\"),\n    ({\"id\": 7, \"title\": \"x\", \"tags\": []}, \"id must be nonempty\"),\n    ({\"id\": \" E1 \", \"title\": \"x\", \"tags\": []}, \"surrounding whitespace\"),\n    ({\"id\": \"E1\", \"title\": \" \", \"tags\": []}, \"title must be nonempty\"),\n    ({\"id\": \"E1\", \"title\": \"x\", \"tags\": \"AI\"}, \"JSON array\"),\n    ({\"id\": \"E1\", \"title\": \"x\", \"tags\": [1]}, \"tag must be nonempty\"),\n    ({\"id\": \"E1\", \"title\": \"x\", \"tags\": [], \"url\": False}, \"url must be nonempty\"),\n    ({\"id\": \"E1\", \"title\": \"x\", \"tags\": [], \"extra\": 1}, \"Unknown fields\"),\n])\ndef test_invalid_record(raw, message):\n    with pytest.raises(ValueError, match=message):\n        parse_record(raw)\n\n\ndef test_catalog_invariants(raw_records):\n    with pytest.raises(ValueError, match=\"JSON array\"):\n        parse_catalog({})\n    with pytest.raises(ValueError, match=\"Duplicate id: E1\"):\n        parse_catalog([raw_records[0], raw_records[0]])\n",
      "highlight": [
        [
          56,
          60
        ]
      ],
      "goal": "Test catalog shape and duplicate IDs",
      "mentor": [
        "Test collection-level invariants independently from individual record fields. A dictionary cannot substitute for the catalog array, and duplicate identifiers must be detected before any lookup overwrites data."
      ],
      "check": "What can happen if duplicate IDs enter a dictionary unchecked?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:56"
    },
    {
      "id": 57,
      "title": "Test malformed JSON and missing input",
      "phase": "Verify the record contract",
      "path": "tests/test_catalog.py",
      "snapshot": "import json\n\nimport pytest\n\nfrom source_catalog.catalog import dump_catalog, filter_by_tag, index_by_id, load_catalog, parse_catalog, write_catalog\nfrom source_catalog.cli import main\nfrom source_catalog.records import SourceRecord, parse_record, to_json\n\n\n@pytest.fixture\ndef raw_records():\n    return [\n        {\"id\": \"E1\", \"title\": \" Intro \", \"tags\": [\"AI\", \"AI\", \"Research\"], \"url\": None},\n        {\"id\": \"E2\", \"title\": \"Python\", \"tags\": [\"Python\"]},\n    ]\n\n\ndef test_normalization(raw_records):\n    records = parse_catalog(raw_records)\n    assert records[0] == SourceRecord(\"E1\", \"Intro\", (\"AI\", \"Research\"), None)\n    assert to_json(records[1])[\"url\"] is None\n\n\ndef test_file_round_trip(raw_records, tmp_path):\n    records = parse_catalog(raw_records)\n    path = tmp_path / \"normalized.json\"\n    write_catalog(path, dump_catalog(records))\n    assert load_catalog(path) == records\n    assert json.loads(path.read_text()) == [to_json(record) for record in records]\n\n\ndef test_lookup_and_filter(raw_records):\n    records = parse_catalog(raw_records)\n    assert index_by_id(records)[\"E2\"] == records[1]\n    assert index_by_id(records).get(\"E9\") is None\n    assert filter_by_tag(records, \"AI\") == [records[0]]\n    assert filter_by_tag(records, \"missing\") == []\n\n\n@pytest.mark.parametrize(\"raw, message\", [\n    (42, \"JSON object\"),\n    ({\"title\": \"x\", \"tags\": []}, \"Missing required fields: id\"),\n    ({\"id\": 7, \"title\": \"x\", \"tags\": []}, \"id must be nonempty\"),\n    ({\"id\": \" E1 \", \"title\": \"x\", \"tags\": []}, \"surrounding whitespace\"),\n    ({\"id\": \"E1\", \"title\": \" \", \"tags\": []}, \"title must be nonempty\"),\n    ({\"id\": \"E1\", \"title\": \"x\", \"tags\": \"AI\"}, \"JSON array\"),\n    ({\"id\": \"E1\", \"title\": \"x\", \"tags\": [1]}, \"tag must be nonempty\"),\n    ({\"id\": \"E1\", \"title\": \"x\", \"tags\": [], \"url\": False}, \"url must be nonempty\"),\n    ({\"id\": \"E1\", \"title\": \"x\", \"tags\": [], \"extra\": 1}, \"Unknown fields\"),\n])\ndef test_invalid_record(raw, message):\n    with pytest.raises(ValueError, match=message):\n        parse_record(raw)\n\n\ndef test_catalog_invariants(raw_records):\n    with pytest.raises(ValueError, match=\"JSON array\"):\n        parse_catalog({})\n    with pytest.raises(ValueError, match=\"Duplicate id: E1\"):\n        parse_catalog([raw_records[0], raw_records[0]])\n\n\ndef test_read_errors(tmp_path):\n    malformed = tmp_path / \"malformed.json\"\n    malformed.write_text(\"[{\", encoding=\"utf-8\")\n    with pytest.raises(json.JSONDecodeError):\n        load_catalog(malformed)\n    with pytest.raises(FileNotFoundError):\n        load_catalog(tmp_path / \"missing.json\")\n",
      "highlight": [
        [
          63,
          69
        ]
      ],
      "goal": "Test malformed JSON and missing input",
      "mentor": [
        "Test file decoding and reading errors separately from record validation. Write broken JSON into an isolated path, then confirm that both invalid syntax and missing files raise errors."
      ],
      "check": "How do malformed JSON and a missing file differ?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:57"
    },
    {
      "id": 58,
      "title": "Show why annotations are not validation",
      "phase": "Verify the record contract",
      "path": "tests/test_catalog.py",
      "snapshot": "import json\n\nimport pytest\n\nfrom source_catalog.catalog import dump_catalog, filter_by_tag, index_by_id, load_catalog, parse_catalog, write_catalog\nfrom source_catalog.cli import main\nfrom source_catalog.records import SourceRecord, parse_record, to_json\n\n\n@pytest.fixture\ndef raw_records():\n    return [\n        {\"id\": \"E1\", \"title\": \" Intro \", \"tags\": [\"AI\", \"AI\", \"Research\"], \"url\": None},\n        {\"id\": \"E2\", \"title\": \"Python\", \"tags\": [\"Python\"]},\n    ]\n\n\ndef test_normalization(raw_records):\n    records = parse_catalog(raw_records)\n    assert records[0] == SourceRecord(\"E1\", \"Intro\", (\"AI\", \"Research\"), None)\n    assert to_json(records[1])[\"url\"] is None\n\n\ndef test_file_round_trip(raw_records, tmp_path):\n    records = parse_catalog(raw_records)\n    path = tmp_path / \"normalized.json\"\n    write_catalog(path, dump_catalog(records))\n    assert load_catalog(path) == records\n    assert json.loads(path.read_text()) == [to_json(record) for record in records]\n\n\ndef test_lookup_and_filter(raw_records):\n    records = parse_catalog(raw_records)\n    assert index_by_id(records)[\"E2\"] == records[1]\n    assert index_by_id(records).get(\"E9\") is None\n    assert filter_by_tag(records, \"AI\") == [records[0]]\n    assert filter_by_tag(records, \"missing\") == []\n\n\n@pytest.mark.parametrize(\"raw, message\", [\n    (42, \"JSON object\"),\n    ({\"title\": \"x\", \"tags\": []}, \"Missing required fields: id\"),\n    ({\"id\": 7, \"title\": \"x\", \"tags\": []}, \"id must be nonempty\"),\n    ({\"id\": \" E1 \", \"title\": \"x\", \"tags\": []}, \"surrounding whitespace\"),\n    ({\"id\": \"E1\", \"title\": \" \", \"tags\": []}, \"title must be nonempty\"),\n    ({\"id\": \"E1\", \"title\": \"x\", \"tags\": \"AI\"}, \"JSON array\"),\n    ({\"id\": \"E1\", \"title\": \"x\", \"tags\": [1]}, \"tag must be nonempty\"),\n    ({\"id\": \"E1\", \"title\": \"x\", \"tags\": [], \"url\": False}, \"url must be nonempty\"),\n    ({\"id\": \"E1\", \"title\": \"x\", \"tags\": [], \"extra\": 1}, \"Unknown fields\"),\n])\ndef test_invalid_record(raw, message):\n    with pytest.raises(ValueError, match=message):\n        parse_record(raw)\n\n\ndef test_catalog_invariants(raw_records):\n    with pytest.raises(ValueError, match=\"JSON array\"):\n        parse_catalog({})\n    with pytest.raises(ValueError, match=\"Duplicate id: E1\"):\n        parse_catalog([raw_records[0], raw_records[0]])\n\n\ndef test_read_errors(tmp_path):\n    malformed = tmp_path / \"malformed.json\"\n    malformed.write_text(\"[{\", encoding=\"utf-8\")\n    with pytest.raises(json.JSONDecodeError):\n        load_catalog(malformed)\n    with pytest.raises(FileNotFoundError):\n        load_catalog(tmp_path / \"missing.json\")\n\n\ndef test_hints_do_not_validate():\n    record = SourceRecord(123, \"Demo\", (), None)\n    assert record.id == 123\n    with pytest.raises(ValueError, match=\"id must be nonempty\"):\n        parse_record({\"id\": 123, \"title\": \"Demo\", \"tags\": []})\n",
      "highlight": [
        [
          72,
          76
        ]
      ],
      "goal": "Show why annotations are not validation",
      "mentor": [
        "Deliberately pass an integer to a dataclass field annotated as string. Python accepts it directly, but our parser rejects the same invalid value at the input boundary."
      ],
      "check": "Does a dataclass constructor automatically enforce annotations?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:58"
    },
    {
      "id": 59,
      "title": "Test CLI error and protect existing output",
      "phase": "Verify the record contract",
      "path": "tests/test_catalog.py",
      "snapshot": "import json\n\nimport pytest\n\nfrom source_catalog.catalog import dump_catalog, filter_by_tag, index_by_id, load_catalog, parse_catalog, write_catalog\nfrom source_catalog.cli import main\nfrom source_catalog.records import SourceRecord, parse_record, to_json\n\n\n@pytest.fixture\ndef raw_records():\n    return [\n        {\"id\": \"E1\", \"title\": \" Intro \", \"tags\": [\"AI\", \"AI\", \"Research\"], \"url\": None},\n        {\"id\": \"E2\", \"title\": \"Python\", \"tags\": [\"Python\"]},\n    ]\n\n\ndef test_normalization(raw_records):\n    records = parse_catalog(raw_records)\n    assert records[0] == SourceRecord(\"E1\", \"Intro\", (\"AI\", \"Research\"), None)\n    assert to_json(records[1])[\"url\"] is None\n\n\ndef test_file_round_trip(raw_records, tmp_path):\n    records = parse_catalog(raw_records)\n    path = tmp_path / \"normalized.json\"\n    write_catalog(path, dump_catalog(records))\n    assert load_catalog(path) == records\n    assert json.loads(path.read_text()) == [to_json(record) for record in records]\n\n\ndef test_lookup_and_filter(raw_records):\n    records = parse_catalog(raw_records)\n    assert index_by_id(records)[\"E2\"] == records[1]\n    assert index_by_id(records).get(\"E9\") is None\n    assert filter_by_tag(records, \"AI\") == [records[0]]\n    assert filter_by_tag(records, \"missing\") == []\n\n\n@pytest.mark.parametrize(\"raw, message\", [\n    (42, \"JSON object\"),\n    ({\"title\": \"x\", \"tags\": []}, \"Missing required fields: id\"),\n    ({\"id\": 7, \"title\": \"x\", \"tags\": []}, \"id must be nonempty\"),\n    ({\"id\": \" E1 \", \"title\": \"x\", \"tags\": []}, \"surrounding whitespace\"),\n    ({\"id\": \"E1\", \"title\": \" \", \"tags\": []}, \"title must be nonempty\"),\n    ({\"id\": \"E1\", \"title\": \"x\", \"tags\": \"AI\"}, \"JSON array\"),\n    ({\"id\": \"E1\", \"title\": \"x\", \"tags\": [1]}, \"tag must be nonempty\"),\n    ({\"id\": \"E1\", \"title\": \"x\", \"tags\": [], \"url\": False}, \"url must be nonempty\"),\n    ({\"id\": \"E1\", \"title\": \"x\", \"tags\": [], \"extra\": 1}, \"Unknown fields\"),\n])\ndef test_invalid_record(raw, message):\n    with pytest.raises(ValueError, match=message):\n        parse_record(raw)\n\n\ndef test_catalog_invariants(raw_records):\n    with pytest.raises(ValueError, match=\"JSON array\"):\n        parse_catalog({})\n    with pytest.raises(ValueError, match=\"Duplicate id: E1\"):\n        parse_catalog([raw_records[0], raw_records[0]])\n\n\ndef test_read_errors(tmp_path):\n    malformed = tmp_path / \"malformed.json\"\n    malformed.write_text(\"[{\", encoding=\"utf-8\")\n    with pytest.raises(json.JSONDecodeError):\n        load_catalog(malformed)\n    with pytest.raises(FileNotFoundError):\n        load_catalog(tmp_path / \"missing.json\")\n\n\ndef test_hints_do_not_validate():\n    record = SourceRecord(123, \"Demo\", (), None)\n    assert record.id == 123\n    with pytest.raises(ValueError, match=\"id must be nonempty\"):\n        parse_record({\"id\": 123, \"title\": \"Demo\", \"tags\": []})\n\n\ndef test_cli_failure(tmp_path, monkeypatch, capsys):\n    source = tmp_path / \"invalid.json\"\n    source.write_text('[{\"title\":\"No id\",\"tags\":[]}]', encoding=\"utf-8\")\n    output = tmp_path / \"existing.json\"\n    output.write_text(\"keep me\", encoding=\"utf-8\")\n    monkeypatch.setattr(\"sys.argv\", [\"source-catalog\", str(source), \"--output\", str(output)])\n",
      "highlight": [
        [
          79,
          84
        ]
      ],
      "goal": "Test CLI error and protect existing output",
      "mentor": [
        "Prepare invalid input and an existing destination file in a temporary directory. Replace command arguments so the real entry point can be exercised without writing project files."
      ],
      "check": "What must happen to existing output on validation failure?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:59"
    },
    {
      "id": 60,
      "title": "Assert the controlled CLI failure",
      "phase": "Verify the record contract",
      "path": "tests/test_catalog.py",
      "snapshot": "import json\n\nimport pytest\n\nfrom source_catalog.catalog import dump_catalog, filter_by_tag, index_by_id, load_catalog, parse_catalog, write_catalog\nfrom source_catalog.cli import main\nfrom source_catalog.records import SourceRecord, parse_record, to_json\n\n\n@pytest.fixture\ndef raw_records():\n    return [\n        {\"id\": \"E1\", \"title\": \" Intro \", \"tags\": [\"AI\", \"AI\", \"Research\"], \"url\": None},\n        {\"id\": \"E2\", \"title\": \"Python\", \"tags\": [\"Python\"]},\n    ]\n\n\ndef test_normalization(raw_records):\n    records = parse_catalog(raw_records)\n    assert records[0] == SourceRecord(\"E1\", \"Intro\", (\"AI\", \"Research\"), None)\n    assert to_json(records[1])[\"url\"] is None\n\n\ndef test_file_round_trip(raw_records, tmp_path):\n    records = parse_catalog(raw_records)\n    path = tmp_path / \"normalized.json\"\n    write_catalog(path, dump_catalog(records))\n    assert load_catalog(path) == records\n    assert json.loads(path.read_text()) == [to_json(record) for record in records]\n\n\ndef test_lookup_and_filter(raw_records):\n    records = parse_catalog(raw_records)\n    assert index_by_id(records)[\"E2\"] == records[1]\n    assert index_by_id(records).get(\"E9\") is None\n    assert filter_by_tag(records, \"AI\") == [records[0]]\n    assert filter_by_tag(records, \"missing\") == []\n\n\n@pytest.mark.parametrize(\"raw, message\", [\n    (42, \"JSON object\"),\n    ({\"title\": \"x\", \"tags\": []}, \"Missing required fields: id\"),\n    ({\"id\": 7, \"title\": \"x\", \"tags\": []}, \"id must be nonempty\"),\n    ({\"id\": \" E1 \", \"title\": \"x\", \"tags\": []}, \"surrounding whitespace\"),\n    ({\"id\": \"E1\", \"title\": \" \", \"tags\": []}, \"title must be nonempty\"),\n    ({\"id\": \"E1\", \"title\": \"x\", \"tags\": \"AI\"}, \"JSON array\"),\n    ({\"id\": \"E1\", \"title\": \"x\", \"tags\": [1]}, \"tag must be nonempty\"),\n    ({\"id\": \"E1\", \"title\": \"x\", \"tags\": [], \"url\": False}, \"url must be nonempty\"),\n    ({\"id\": \"E1\", \"title\": \"x\", \"tags\": [], \"extra\": 1}, \"Unknown fields\"),\n])\ndef test_invalid_record(raw, message):\n    with pytest.raises(ValueError, match=message):\n        parse_record(raw)\n\n\ndef test_catalog_invariants(raw_records):\n    with pytest.raises(ValueError, match=\"JSON array\"):\n        parse_catalog({})\n    with pytest.raises(ValueError, match=\"Duplicate id: E1\"):\n        parse_catalog([raw_records[0], raw_records[0]])\n\n\ndef test_read_errors(tmp_path):\n    malformed = tmp_path / \"malformed.json\"\n    malformed.write_text(\"[{\", encoding=\"utf-8\")\n    with pytest.raises(json.JSONDecodeError):\n        load_catalog(malformed)\n    with pytest.raises(FileNotFoundError):\n        load_catalog(tmp_path / \"missing.json\")\n\n\ndef test_hints_do_not_validate():\n    record = SourceRecord(123, \"Demo\", (), None)\n    assert record.id == 123\n    with pytest.raises(ValueError, match=\"id must be nonempty\"):\n        parse_record({\"id\": 123, \"title\": \"Demo\", \"tags\": []})\n\n\ndef test_cli_failure(tmp_path, monkeypatch, capsys):\n    source = tmp_path / \"invalid.json\"\n    source.write_text('[{\"title\":\"No id\",\"tags\":[]}]', encoding=\"utf-8\")\n    output = tmp_path / \"existing.json\"\n    output.write_text(\"keep me\", encoding=\"utf-8\")\n    monkeypatch.setattr(\"sys.argv\", [\"source-catalog\", str(source), \"--output\", str(output)])\n    assert main() == 1\n    captured = capsys.readouterr()\n    assert captured.out == \"\"\n    assert \"Record 1: Missing required fields: id\" in captured.err\n    assert output.read_text() == \"keep me\"\n",
      "highlight": [
        [
          85,
          89
        ]
      ],
      "goal": "Assert the controlled CLI failure",
      "mentor": [
        "Run the CLI and verify its observable behavior. A bad record yields a nonzero status and contextual error, emits no normalized stdout, and preserves the existing file."
      ],
      "check": "Why verify stdout is empty on invalid input?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:60"
    },
    {
      "id": 61,
      "title": "Test exclusive output creation",
      "phase": "Verify the record contract",
      "path": "tests/test_catalog.py",
      "snapshot": "import json\n\nimport pytest\n\nfrom source_catalog.catalog import dump_catalog, filter_by_tag, index_by_id, load_catalog, parse_catalog, write_catalog\nfrom source_catalog.cli import main\nfrom source_catalog.records import SourceRecord, parse_record, to_json\n\n\n@pytest.fixture\ndef raw_records():\n    return [\n        {\"id\": \"E1\", \"title\": \" Intro \", \"tags\": [\"AI\", \"AI\", \"Research\"], \"url\": None},\n        {\"id\": \"E2\", \"title\": \"Python\", \"tags\": [\"Python\"]},\n    ]\n\n\ndef test_normalization(raw_records):\n    records = parse_catalog(raw_records)\n    assert records[0] == SourceRecord(\"E1\", \"Intro\", (\"AI\", \"Research\"), None)\n    assert to_json(records[1])[\"url\"] is None\n\n\ndef test_file_round_trip(raw_records, tmp_path):\n    records = parse_catalog(raw_records)\n    path = tmp_path / \"normalized.json\"\n    write_catalog(path, dump_catalog(records))\n    assert load_catalog(path) == records\n    assert json.loads(path.read_text()) == [to_json(record) for record in records]\n\n\ndef test_lookup_and_filter(raw_records):\n    records = parse_catalog(raw_records)\n    assert index_by_id(records)[\"E2\"] == records[1]\n    assert index_by_id(records).get(\"E9\") is None\n    assert filter_by_tag(records, \"AI\") == [records[0]]\n    assert filter_by_tag(records, \"missing\") == []\n\n\n@pytest.mark.parametrize(\"raw, message\", [\n    (42, \"JSON object\"),\n    ({\"title\": \"x\", \"tags\": []}, \"Missing required fields: id\"),\n    ({\"id\": 7, \"title\": \"x\", \"tags\": []}, \"id must be nonempty\"),\n    ({\"id\": \" E1 \", \"title\": \"x\", \"tags\": []}, \"surrounding whitespace\"),\n    ({\"id\": \"E1\", \"title\": \" \", \"tags\": []}, \"title must be nonempty\"),\n    ({\"id\": \"E1\", \"title\": \"x\", \"tags\": \"AI\"}, \"JSON array\"),\n    ({\"id\": \"E1\", \"title\": \"x\", \"tags\": [1]}, \"tag must be nonempty\"),\n    ({\"id\": \"E1\", \"title\": \"x\", \"tags\": [], \"url\": False}, \"url must be nonempty\"),\n    ({\"id\": \"E1\", \"title\": \"x\", \"tags\": [], \"extra\": 1}, \"Unknown fields\"),\n])\ndef test_invalid_record(raw, message):\n    with pytest.raises(ValueError, match=message):\n        parse_record(raw)\n\n\ndef test_catalog_invariants(raw_records):\n    with pytest.raises(ValueError, match=\"JSON array\"):\n        parse_catalog({})\n    with pytest.raises(ValueError, match=\"Duplicate id: E1\"):\n        parse_catalog([raw_records[0], raw_records[0]])\n\n\ndef test_read_errors(tmp_path):\n    malformed = tmp_path / \"malformed.json\"\n    malformed.write_text(\"[{\", encoding=\"utf-8\")\n    with pytest.raises(json.JSONDecodeError):\n        load_catalog(malformed)\n    with pytest.raises(FileNotFoundError):\n        load_catalog(tmp_path / \"missing.json\")\n\n\ndef test_hints_do_not_validate():\n    record = SourceRecord(123, \"Demo\", (), None)\n    assert record.id == 123\n    with pytest.raises(ValueError, match=\"id must be nonempty\"):\n        parse_record({\"id\": 123, \"title\": \"Demo\", \"tags\": []})\n\n\ndef test_cli_failure(tmp_path, monkeypatch, capsys):\n    source = tmp_path / \"invalid.json\"\n    source.write_text('[{\"title\":\"No id\",\"tags\":[]}]', encoding=\"utf-8\")\n    output = tmp_path / \"existing.json\"\n    output.write_text(\"keep me\", encoding=\"utf-8\")\n    monkeypatch.setattr(\"sys.argv\", [\"source-catalog\", str(source), \"--output\", str(output)])\n    assert main() == 1\n    captured = capsys.readouterr()\n    assert captured.out == \"\"\n    assert \"Record 1: Missing required fields: id\" in captured.err\n    assert output.read_text() == \"keep me\"\n\n\ndef test_existing_output_is_not_overwritten(tmp_path):\n    path = tmp_path / \"existing.json\"\n    path.write_text(\"keep me\", encoding=\"utf-8\")\n    with pytest.raises(FileExistsError):\n        write_catalog(path, \"[]\")\n    assert path.read_text() == \"keep me\"\n",
      "highlight": [
        [
          92,
          97
        ]
      ],
      "goal": "Test exclusive output creation",
      "mentor": [
        "Protect the output policy directly with a test that attempts to write a valid serialized array to an existing file. Confirm the original content is preserved."
      ],
      "check": "What exception does exclusive creation raise for an existing path?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:61"
    },
    {
      "id": 62,
      "title": "Generate the resolved lockfile",
      "phase": "Verify the record contract",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Generate the resolved lockfile",
      "mentor": [
        "We have reused the previous pinned build and pytest setup, but this package has its own identity. Generate the matching resolved lockfile rather than copying one blindly."
      ],
      "check": "Why create a new lockfile for this package?",
      "links": [],
      "command": "uv lock --python 3.12",
      "output": "Expected: uv.lock created.",
      "focus": null,
      "eventId": "step:62"
    },
    {
      "id": 63,
      "title": "Synchronize the isolated project",
      "phase": "Verify the record contract",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Synchronize the isolated project",
      "mentor": [
        "Install the newly created package and its test dependencies from the lockfile. The application code uses only standard-library tools, while pytest is installed for development."
      ],
      "check": "What is the benefit of the locked synchronization?",
      "links": [],
      "command": "uv sync --locked --python 3.12",
      "output": "Expected: installed source-catalog and pytest in .venv.",
      "focus": null,
      "eventId": "step:63"
    },
    {
      "id": 64,
      "title": "Observe type hints without validation",
      "phase": "Verify the record contract",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Observe type hints without validation",
      "mentor": [
        "Use a direct dataclass constructor with the wrong type to observe Python’s behavior. The annotation says string, but Python accepts an integer until our runtime parser checks it."
      ],
      "check": "What does the printed int demonstrate?",
      "links": [],
      "command": "uv run --locked python -c 'from source_catalog.records import SourceRecord; print(type(SourceRecord(123, \"Demo\", (), None).id).__name__)'",
      "output": "Expected:\nint",
      "focus": null,
      "eventId": "step:64"
    },
    {
      "id": 65,
      "title": "Inspect the valid catalog",
      "phase": "Verify the record contract",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the valid catalog",
      "mentor": [
        "Run the installed command against the valid fixture. Inspect the normalized list, including deduplicated tags and the explicit null URL in the first source record."
      ],
      "check": "Why does the unknown URL remain visible as null?",
      "links": [],
      "command": "uv run --locked source-catalog examples/catalog.json",
      "output": "Expected stdout:\n[\n  {\n    \"id\": \"E1\",\n    \"title\": \"Intro\",\n    \"tags\": [\n      \"AI\",\n      \"Research\"\n    ],\n    \"url\": null\n  },\n  {\n    \"id\": \"E2\",\n    \"title\": \"Python\",\n    \"tags\": [\n      \"Python\"\n    ],\n    \"url\": \"https://example.org/python\"\n  }\n]\nExit 0.",
      "focus": null,
      "eventId": "step:65"
    },
    {
      "id": 66,
      "title": "Filter the catalog by tag",
      "phase": "Verify the record contract",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Filter the catalog by tag",
      "mentor": [
        "Now request sources tagged AI instead of the whole collection. The output is a new JSON list with only the matching source and its original stable ID."
      ],
      "check": "Why keep the original ID after filtering?",
      "links": [],
      "command": "uv run --locked source-catalog examples/catalog.json --tag AI",
      "output": "Expected stdout:\n[\n  {\n    \"id\": \"E1\",\n    \"title\": \"Intro\",\n    \"tags\": [\n      \"AI\",\n      \"Research\"\n    ],\n    \"url\": null\n  }\n]\nExit 0.",
      "focus": null,
      "eventId": "step:66"
    },
    {
      "id": 67,
      "title": "Look up one stable ID",
      "phase": "Verify the record contract",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Look up one stable ID",
      "mentor": [
        "Compare tag filtering with direct dictionary lookup. Selecting the stable ID E2 returns one record without changing the catalog’s identities or relying on its list position."
      ],
      "check": "What is better about ID lookup than assuming an item position?",
      "links": [],
      "command": "uv run --locked source-catalog examples/catalog.json --id E2",
      "output": "Expected stdout:\n[\n  {\n    \"id\": \"E2\",\n    \"title\": \"Python\",\n    \"tags\": [\n      \"Python\"\n    ],\n    \"url\": \"https://example.org/python\"\n  }\n]\nExit 0.",
      "focus": null,
      "eventId": "step:67"
    },
    {
      "id": 68,
      "title": "Reject a record with a missing ID",
      "phase": "Verify the record contract",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Reject a record with a missing ID",
      "mentor": [
        "Run against the second fixture. The JSON syntax is valid but the second object lacks an ID, so the CLI reports a contextual error without emitting partial JSON."
      ],
      "check": "Why should this failure stop serialization?",
      "links": [],
      "command": "uv run --locked source-catalog examples/invalid.json",
      "output": "Expected stderr:\nError: Record 2: Missing required fields: id.\nExit 1.",
      "focus": null,
      "eventId": "step:68"
    },
    {
      "id": 69,
      "title": "Write a new normalized JSON file",
      "phase": "Verify the record contract",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Write a new normalized JSON file",
      "mentor": [
        "Save the normalized catalog to a new file and print the same serialized text. The output uses exclusive creation, so a repeated command refuses to overwrite it."
      ],
      "check": "Is it safe to rerun this command with the same output filename?",
      "links": [],
      "command": "uv run --locked source-catalog examples/catalog.json --output normalized.json",
      "output": "Expected:\n[\n  {\n    \"id\": \"E1\",\n    \"title\": \"Intro\",\n    \"tags\": [\n      \"AI\",\n      \"Research\"\n    ],\n    \"url\": null\n  },\n  {\n    \"id\": \"E2\",\n    \"title\": \"Python\",\n    \"tags\": [\n      \"Python\"\n    ],\n    \"url\": \"https://example.org/python\"\n  }\n]\nSaved to normalized.json. Exit 0 on first run.",
      "focus": null,
      "eventId": "step:69"
    },
    {
      "id": 70,
      "title": "Read the serialized output",
      "phase": "Verify the record contract",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Read the serialized output",
      "mentor": [
        "Inspect the actual saved output file. Notice the record IDs are unchanged, tags appear only once in order, and the unknown URL is still represented as null."
      ],
      "check": "How is the serialized output different from the original fixture?",
      "links": [],
      "command": "cat normalized.json",
      "output": "Expected:\n[\n  {\n    \"id\": \"E1\",\n    \"title\": \"Intro\",\n    \"tags\": [\n      \"AI\",\n      \"Research\"\n    ],\n    \"url\": null\n  },\n  {\n    \"id\": \"E2\",\n    \"title\": \"Python\",\n    \"tags\": [\n      \"Python\"\n    ],\n    \"url\": \"https://example.org/python\"\n  }\n]",
      "focus": null,
      "eventId": "step:70"
    },
    {
      "id": 71,
      "title": "Run the automated contract tests",
      "phase": "Verify the record contract",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Run the automated contract tests",
      "mentor": [
        "Run the entire contract test suite against the installed package. The cases cover valid normalization, file round trips, lookup, filtering, malformed input and the distinction between hints and validation."
      ],
      "check": "Why test both valid and malformed input?",
      "links": [],
      "command": "uv run --locked pytest -q",
      "output": "Expected: 17 passed.",
      "focus": null,
      "eventId": "step:71"
    },
    {
      "id": 72,
      "title": "Inspect the authored package files",
      "phase": "Verify the record contract",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the authored package files",
      "mentor": [
        "Finish by checking the package layout. Each file has a clear responsibility and the typed record interface can be reused by a later project without invoking the CLI."
      ],
      "check": "Which module defines the public record shape?",
      "links": [],
      "command": "find src/source_catalog -maxdepth 1 -type f",
      "output": "Expected: __init__.py, records.py, catalog.py, cli.py (order may vary).",
      "focus": null,
      "eventId": "step:72"
    }
  ],
  "result": {
    "id": 73,
    "title": "Your finished typed source catalog",
    "description": "The installed CLI normalizes, selects and serializes source records. The following output is reproduced from actual local runs.",
    "examples": [
      {
        "title": "Normalize the entire catalog",
        "url": "uv run --locked source-catalog examples/catalog.json",
        "method": "CLI",
        "status": "Exit 0",
        "body": "[\n  {\n    \"id\": \"E1\",\n    \"title\": \"Intro\",\n    \"tags\": [\n      \"AI\",\n      \"Research\"\n    ],\n    \"url\": null\n  },\n  {\n    \"id\": \"E2\",\n    \"title\": \"Python\",\n    \"tags\": [\n      \"Python\"\n    ],\n    \"url\": \"https://example.org/python\"\n  }\n]",
        "bodyLabel": "stdout · JSON",
        "step": 65
      },
      {
        "title": "Filter by the AI tag",
        "url": "uv run --locked source-catalog examples/catalog.json --tag AI",
        "method": "CLI",
        "status": "Exit 0",
        "body": "[\n  {\n    \"id\": \"E1\",\n    \"title\": \"Intro\",\n    \"tags\": [\n      \"AI\",\n      \"Research\"\n    ],\n    \"url\": null\n  }\n]",
        "bodyLabel": "stdout · JSON",
        "step": 66
      },
      {
        "title": "Look up source E2",
        "url": "uv run --locked source-catalog examples/catalog.json --id E2",
        "method": "CLI",
        "status": "Exit 0",
        "body": "[\n  {\n    \"id\": \"E2\",\n    \"title\": \"Python\",\n    \"tags\": [\n      \"Python\"\n    ],\n    \"url\": \"https://example.org/python\"\n  }\n]",
        "bodyLabel": "stdout · JSON",
        "step": 67
      },
      {
        "title": "Reject missing ID",
        "url": "uv run --locked source-catalog examples/invalid.json",
        "method": "CLI",
        "status": "Exit 1",
        "body": "Error: Record 2: Missing required fields: id.",
        "bodyLabel": "stderr",
        "step": 68
      }
    ],
    "tests": {
      "command": "uv run --locked pytest -q",
      "total": 17,
      "failures": 0,
      "errors": 0,
      "result": "17 passed",
      "step": 71
    },
    "note": "Python 3.12.16 and uv 0.13.15 successfully installed the locked package; all 17 pytest cases passed. The JSON fixtures and example URL are deliberately local synthetic data; no model call or web request occurs. URLs are text or null, not verified web addresses."
  },
  "review": {
    "id": 74,
    "title": "Learning and confidence checklist",
    "description": "Check only abilities you can explain or reproduce independently. The result is self-assessment, not measured mastery.",
    "items": [
      {
        "id": "typed_dict",
        "label": "I can define a typed JSON dictionary.",
        "step": 20
      },
      {
        "id": "dataclass",
        "label": "I can write a dataclass whose tags use a tuple.",
        "step": 21
      },
      {
        "id": "hints",
        "label": "I can demonstrate why a type hint does not validate runtime input.",
        "step": 64
      },
      {
        "id": "required",
        "label": "I can check required and unknown keys.",
        "step": 23
      },
      {
        "id": "identity",
        "label": "I can preserve a stable ID without silently rewriting it.",
        "step": 25
      },
      {
        "id": "set",
        "label": "I can deduplicate a list with a set while preserving order.",
        "step": 27
      },
      {
        "id": "optional",
        "label": "I can preserve an unknown value as None and JSON null.",
        "step": 28
      },
      {
        "id": "list",
        "label": "I can validate a list of JSON objects.",
        "step": 33
      },
      {
        "id": "index",
        "label": "I can build an ID-to-record dictionary and reject duplicates.",
        "step": 32
      },
      {
        "id": "filter",
        "label": "I can filter records using a list comprehension.",
        "step": 36
      },
      {
        "id": "io",
        "label": "I can load and write JSON safely with pathlib and context managers.",
        "step": 37
      },
      {
        "id": "errors",
        "label": "I can explain controlled decoding and validation errors.",
        "step": 68
      },
      {
        "id": "roundtrip",
        "label": "I can test that data survives a JSON round trip.",
        "step": 51
      },
      {
        "id": "tests",
        "label": "I can run all pytest contract checks.",
        "step": 71
      }
    ]
  }
};
