globalThis.MINI_PROJECT={
  "title": "Web Search Tool",
  "projectId": "ai-d01-m03-web-search-tool",
  "stack": [
    "Python 3.12",
    "uv",
    "HTTPX 0.28.1",
    "pytest",
    "Fake search / optional Tavily"
  ],
  "files": [
    "pyproject.toml",
    "src/web_search_tool/__init__.py",
    "src/web_search_tool/search.py",
    "src/web_search_tool/providers.py",
    "src/web_search_tool/cli.py",
    "tests/test_search.py"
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
        "Start in the cloned Mini Projects repository so the new search package can install and directly reuse the earlier HTTP client through a local path."
      ],
      "check": "What does pwd print?",
      "links": [],
      "command": "pwd",
      "output": "Expected: repository root Mini-Projects.",
      "focus": null,
      "eventId": "step:1"
    },
    {
      "id": 2,
      "title": "Create the project directory",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the project directory",
      "mentor": [
        "Create a separate source directory for the web search application. Leave all existing lessons unchanged so the earlier client remains available as a reusable dependency."
      ],
      "check": "Why create a separate directory?",
      "links": [],
      "command": "mkdir -p ai-d01-m03-web-search-tool/project",
      "output": "Expected: directory created.",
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
        "The new directory is ready. Enter it before creating files so the relative paths for package installation and source edits resolve within this project."
      ],
      "check": "What does cd change?",
      "links": [],
      "command": "cd ai-d01-m03-web-search-tool/project",
      "output": "Expected: project directory selected.",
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
        "Check that the interpreter is from the Python 3.12 series used by the HTTP client prerequisite. The same version series supports both installed packages."
      ],
      "check": "Which Python version series is used?",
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
        "Confirm uv is available to resolve pinned packages and local source dependencies. This lets us run the new search tool without copying its prerequisite code."
      ],
      "check": "What does uv manage?",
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
        "Create an importable package directory following the previous Python project layout. The search contract, providers and command interface will each live in distinct modules."
      ],
      "check": "Why use a source layout?",
      "links": [],
      "command": "mkdir -p src/web_search_tool",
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
        "The package directory exists. Create a separate test folder to exercise input validation, normalized records, provider request behavior and controlled error paths without external services."
      ],
      "check": "What belongs in tests?",
      "links": [],
      "command": "mkdir -p tests",
      "output": "Expected: directory created.",
      "focus": null,
      "eventId": "step:7"
    },
    {
      "id": 8,
      "title": "Inspect the workspace",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the workspace",
      "mentor": [
        "Before adding the package metadata, list the two newly prepared directories so it is clear where the production source and independent tests will be created."
      ],
      "check": "What does ls show?",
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
        "The workspace is ready. Create the metadata file before declaring the installable tool, its console entry point, and its dependencies on the existing packages."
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
      "title": "Pin the build backend",
      "phase": "Package foundations",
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
        "Reuse the setuptools backend from the earlier modular Python project. Its pinned version gives the new search package the same reproducible source build mechanism."
      ],
      "check": "What does setuptools build?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:10"
    },
    {
      "id": 11,
      "title": "Declare the reusable dependencies",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"web-search-tool\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"httpx==0.28.1\", \"http-json-client==0.1.0\"]\n",
      "highlight": [
        [
          5,
          9
        ]
      ],
      "goal": "Declare the reusable dependencies",
      "mentor": [
        "Define the package and its supported interpreter version. HTTPX handles request objects, while the earlier HTTP client provides the existing JSON and error contract."
      ],
      "check": "Why reuse http-json-client?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:11"
    },
    {
      "id": 12,
      "title": "Expose the installed command",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"web-search-tool\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"httpx==0.28.1\", \"http-json-client==0.1.0\"]\n\n[project.scripts]\nweb-search = \"web_search_tool.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n",
      "highlight": [
        [
          11,
          15
        ]
      ],
      "goal": "Expose the installed command",
      "mentor": [
        "Register a web-search command instead of requiring users to know module paths. Setuptools discovers the package source from the directory created during the workspace setup."
      ],
      "check": "What is a console entry point?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:12"
    },
    {
      "id": 13,
      "title": "Connect the local source packages",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"web-search-tool\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"httpx==0.28.1\", \"http-json-client==0.1.0\"]\n\n[project.scripts]\nweb-search = \"web_search_tool.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.uv.sources]\nhttp-json-client = { path = \"../../ai-d01-m23-http-json-api-client/project\" }\nsource-catalog = { path = \"../../ai-d01-m22-python-typed-records/project\" }\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]\n",
      "highlight": [
        [
          17,
          22
        ]
      ],
      "goal": "Connect the local source packages",
      "mentor": [
        "Connect both local prerequisites because the HTTP client itself depends on the typed source catalog. Pin pytest so the new search behavior can be checked consistently."
      ],
      "check": "Why map the source catalog as well?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:13"
    },
    {
      "id": 14,
      "title": "Read the dependency settings",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Read the dependency settings",
      "mentor": [
        "Read the completed package metadata to verify that the source paths, pinned versions and installed command are correct before creating the modules that import them."
      ],
      "check": "Why read the saved configuration?",
      "links": [],
      "command": "cat pyproject.toml",
      "output": "Expected:\n[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"web-search-tool\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"httpx==0.28.1\", \"http-json-client==0.1.0\"]\n\n[project.scripts]\nweb-search = \"web_search_tool.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.uv.sources]\nhttp-json-client = { path = \"../../ai-d01-m23-http-json-api-client/project\" }\nsource-catalog = { path = \"../../ai-d01-m22-python-typed-records/project\" }\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]",
      "focus": null,
      "eventId": "step:14"
    },
    {
      "id": 15,
      "title": "Create src/web_search_tool/__init__.py",
      "phase": "Package foundations",
      "path": "src/web_search_tool/__init__.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create src/web_search_tool/__init__.py",
      "mentor": [
        "Create the package initializer now that metadata is complete. The initializer will expose the public package version without creating a client or sending any request."
      ],
      "check": "Why create __init__.py before editing?",
      "links": [],
      "command": "touch src/web_search_tool/__init__.py",
      "output": "Expected: empty src/web_search_tool/__init__.py created.",
      "focus": null,
      "eventId": "file:src/web_search_tool/__init__.py"
    },
    {
      "id": 16,
      "title": "Declare the package version",
      "phase": "Package foundations",
      "path": "src/web_search_tool/__init__.py",
      "snapshot": "__version__ = \"0.1.0\"\n",
      "highlight": [
        [
          1,
          1
        ]
      ],
      "goal": "Declare the package version",
      "mentor": [
        "Write the package version to match the project metadata. Other code can inspect the installed version without invoking a search or changing the provider configuration."
      ],
      "check": "What does __version__ identify?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:16"
    },
    {
      "id": 17,
      "title": "Create src/web_search_tool/search.py",
      "phase": "Search contract and validation",
      "path": "src/web_search_tool/search.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create src/web_search_tool/search.py",
      "mentor": [
        "The search package exists. Create a module for the provider independent data contract, URL checks and normalization rather than coupling the application to Tavily directly."
      ],
      "check": "Why create search.py before editing?",
      "links": [],
      "command": "touch src/web_search_tool/search.py",
      "output": "Expected: empty src/web_search_tool/search.py created.",
      "focus": null,
      "eventId": "file:src/web_search_tool/search.py"
    },
    {
      "id": 18,
      "title": "Import contract and validation tools",
      "phase": "Search contract and validation",
      "path": "src/web_search_tool/search.py",
      "snapshot": "from dataclasses import dataclass\nfrom typing import Protocol\nfrom urllib.parse import urlsplit\n\nfrom http_json_client.client import Attempt, ClientError\n",
      "highlight": [
        [
          1,
          5
        ]
      ],
      "goal": "Import contract and validation tools",
      "mentor": [
        "Bring in the dataclass and protocol tools for a shared provider interface. Reuse the earlier Attempt and ClientError types so failure reports retain their established structure."
      ],
      "check": "What does Protocol describe?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:18"
    },
    {
      "id": 19,
      "title": "Define normalized search hits",
      "phase": "Search contract and validation",
      "path": "src/web_search_tool/search.py",
      "snapshot": "from dataclasses import dataclass\nfrom typing import Protocol\nfrom urllib.parse import urlsplit\n\nfrom http_json_client.client import Attempt, ClientError\n\n\n@dataclass(frozen=True)\nclass SearchHit:\n    title: str\n    url: str\n    snippet: str\n",
      "highlight": [
        [
          8,
          12
        ]
      ],
      "goal": "Define normalized search hits",
      "mentor": [
        "Define the three fields every search result must expose to the caller. An immutable record provides consistent output even when different providers use different field names."
      ],
      "check": "Why normalize search results?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:19"
    },
    {
      "id": 20,
      "title": "Define a provider interface",
      "phase": "Search contract and validation",
      "path": "src/web_search_tool/search.py",
      "snapshot": "from dataclasses import dataclass\nfrom typing import Protocol\nfrom urllib.parse import urlsplit\n\nfrom http_json_client.client import Attempt, ClientError\n\n\n@dataclass(frozen=True)\nclass SearchHit:\n    title: str\n    url: str\n    snippet: str\n\n\nclass SearchProvider(Protocol):\n    def fetch(self, query: str, limit: int) -> tuple[object, tuple[Attempt, ...]]: ...\n",
      "highlight": [
        [
          15,
          16
        ]
      ],
      "goal": "Define a provider interface",
      "mentor": [
        "With the normalized output defined, declare the behavior expected from an injected provider. It fetches the raw search response and the existing client attempt trace."
      ],
      "check": "What makes this provider independent?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:20"
    },
    {
      "id": 21,
      "title": "Parse URLs and reject invalid ports",
      "phase": "Search contract and validation",
      "path": "src/web_search_tool/search.py",
      "snapshot": "from dataclasses import dataclass\nfrom typing import Protocol\nfrom urllib.parse import urlsplit\n\nfrom http_json_client.client import Attempt, ClientError\n\n\n@dataclass(frozen=True)\nclass SearchHit:\n    title: str\n    url: str\n    snippet: str\n\n\nclass SearchProvider(Protocol):\n    def fetch(self, query: str, limit: int) -> tuple[object, tuple[Attempt, ...]]: ...\n\n\ndef validate_url(value: str) -> None:\n    try:\n        parts = urlsplit(value)\n        port = parts.port\n    except ValueError:\n        raise ValueError(\"invalid_url\") from None\n",
      "highlight": [
        [
          19,
          24
        ]
      ],
      "goal": "Parse URLs and reject invalid ports",
      "mentor": [
        "Before accepting a result, separate its URL into components and access the port to detect malformed values. Convert parser exceptions into a stable validation category."
      ],
      "check": "Why access parts.port explicitly?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:21"
    },
    {
      "id": 22,
      "title": "Restrict result URLs",
      "phase": "Search contract and validation",
      "path": "src/web_search_tool/search.py",
      "snapshot": "from dataclasses import dataclass\nfrom typing import Protocol\nfrom urllib.parse import urlsplit\n\nfrom http_json_client.client import Attempt, ClientError\n\n\n@dataclass(frozen=True)\nclass SearchHit:\n    title: str\n    url: str\n    snippet: str\n\n\nclass SearchProvider(Protocol):\n    def fetch(self, query: str, limit: int) -> tuple[object, tuple[Attempt, ...]]: ...\n\n\ndef validate_url(value: str) -> None:\n    try:\n        parts = urlsplit(value)\n        port = parts.port\n    except ValueError:\n        raise ValueError(\"invalid_url\") from None\n    if (parts.scheme not in (\"http\", \"https\") or not parts.hostname\n            or parts.username is not None or parts.password is not None\n            or any(c.isspace() or ord(c) < 32 or c == \"\\\\\" for c in value)\n            or port == 0):\n        raise ValueError(\"invalid_url\")\n",
      "highlight": [
        [
          25,
          29
        ]
      ],
      "goal": "Restrict result URLs",
      "mentor": [
        "After parsing succeeds, reject unsupported schemes, missing hosts, embedded credentials and ambiguous characters. This is a syntax gate only; it does not fetch or trust links."
      ],
      "check": "Does this URL check prove a website is safe?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:22"
    },
    {
      "id": 23,
      "title": "Validate the response envelope",
      "phase": "Search contract and validation",
      "path": "src/web_search_tool/search.py",
      "snapshot": "from dataclasses import dataclass\nfrom typing import Protocol\nfrom urllib.parse import urlsplit\n\nfrom http_json_client.client import Attempt, ClientError\n\n\n@dataclass(frozen=True)\nclass SearchHit:\n    title: str\n    url: str\n    snippet: str\n\n\nclass SearchProvider(Protocol):\n    def fetch(self, query: str, limit: int) -> tuple[object, tuple[Attempt, ...]]: ...\n\n\ndef validate_url(value: str) -> None:\n    try:\n        parts = urlsplit(value)\n        port = parts.port\n    except ValueError:\n        raise ValueError(\"invalid_url\") from None\n    if (parts.scheme not in (\"http\", \"https\") or not parts.hostname\n            or parts.username is not None or parts.password is not None\n            or any(c.isspace() or ord(c) < 32 or c == \"\\\\\" for c in value)\n            or port == 0):\n        raise ValueError(\"invalid_url\")\n\n\ndef normalize(raw: object, limit: int) -> list[SearchHit]:\n    if not isinstance(raw, dict) or not isinstance(raw.get(\"results\"), list):\n        raise ValueError(\"invalid_results\")\n    hits = []\n",
      "highlight": [
        [
          32,
          35
        ]
      ],
      "goal": "Validate the response envelope",
      "mentor": [
        "A provider response must first contain a results array. Check the outer shape before reading individual records, and prepare the empty normalized list for successful responses."
      ],
      "check": "Why check the outer shape first?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:23"
    },
    {
      "id": 24,
      "title": "Cap and validate selected records",
      "phase": "Search contract and validation",
      "path": "src/web_search_tool/search.py",
      "snapshot": "from dataclasses import dataclass\nfrom typing import Protocol\nfrom urllib.parse import urlsplit\n\nfrom http_json_client.client import Attempt, ClientError\n\n\n@dataclass(frozen=True)\nclass SearchHit:\n    title: str\n    url: str\n    snippet: str\n\n\nclass SearchProvider(Protocol):\n    def fetch(self, query: str, limit: int) -> tuple[object, tuple[Attempt, ...]]: ...\n\n\ndef validate_url(value: str) -> None:\n    try:\n        parts = urlsplit(value)\n        port = parts.port\n    except ValueError:\n        raise ValueError(\"invalid_url\") from None\n    if (parts.scheme not in (\"http\", \"https\") or not parts.hostname\n            or parts.username is not None or parts.password is not None\n            or any(c.isspace() or ord(c) < 32 or c == \"\\\\\" for c in value)\n            or port == 0):\n        raise ValueError(\"invalid_url\")\n\n\ndef normalize(raw: object, limit: int) -> list[SearchHit]:\n    if not isinstance(raw, dict) or not isinstance(raw.get(\"results\"), list):\n        raise ValueError(\"invalid_results\")\n    hits = []\n    for item in raw[\"results\"][:limit]:\n        if not isinstance(item, dict):\n            raise ValueError(\"invalid_results\")\n        fields = [item.get(key) for key in (\"title\", \"url\", \"content\")]\n        if not all(isinstance(value, str) and value.strip() for value in fields):\n            raise ValueError(\"invalid_results\")\n",
      "highlight": [
        [
          36,
          41
        ]
      ],
      "goal": "Cap and validate selected records",
      "mentor": [
        "Even if a provider returns too many results, inspect only the requested prefix. Each selected record needs three nonblank strings before it can become a typed hit."
      ],
      "check": "Why enforce the cap locally?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:24"
    },
    {
      "id": 25,
      "title": "Convert to normalized output",
      "phase": "Search contract and validation",
      "path": "src/web_search_tool/search.py",
      "snapshot": "from dataclasses import dataclass\nfrom typing import Protocol\nfrom urllib.parse import urlsplit\n\nfrom http_json_client.client import Attempt, ClientError\n\n\n@dataclass(frozen=True)\nclass SearchHit:\n    title: str\n    url: str\n    snippet: str\n\n\nclass SearchProvider(Protocol):\n    def fetch(self, query: str, limit: int) -> tuple[object, tuple[Attempt, ...]]: ...\n\n\ndef validate_url(value: str) -> None:\n    try:\n        parts = urlsplit(value)\n        port = parts.port\n    except ValueError:\n        raise ValueError(\"invalid_url\") from None\n    if (parts.scheme not in (\"http\", \"https\") or not parts.hostname\n            or parts.username is not None or parts.password is not None\n            or any(c.isspace() or ord(c) < 32 or c == \"\\\\\" for c in value)\n            or port == 0):\n        raise ValueError(\"invalid_url\")\n\n\ndef normalize(raw: object, limit: int) -> list[SearchHit]:\n    if not isinstance(raw, dict) or not isinstance(raw.get(\"results\"), list):\n        raise ValueError(\"invalid_results\")\n    hits = []\n    for item in raw[\"results\"][:limit]:\n        if not isinstance(item, dict):\n            raise ValueError(\"invalid_results\")\n        fields = [item.get(key) for key in (\"title\", \"url\", \"content\")]\n        if not all(isinstance(value, str) and value.strip() for value in fields):\n            raise ValueError(\"invalid_results\")\n        title, url, snippet = (value.strip() for value in fields)\n        validate_url(url)\n        hits.append(SearchHit(title, url, snippet))\n    return hits\n",
      "highlight": [
        [
          42,
          45
        ]
      ],
      "goal": "Convert to normalized output",
      "mentor": [
        "The selected fields are valid strings. Trim them, validate each URL, and construct a consistent SearchHit record with provider content renamed to snippet for callers."
      ],
      "check": "What is the normalized snippet field derived from?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:25"
    },
    {
      "id": 26,
      "title": "Validate query and limit before fetching",
      "phase": "Search contract and validation",
      "path": "src/web_search_tool/search.py",
      "snapshot": "from dataclasses import dataclass\nfrom typing import Protocol\nfrom urllib.parse import urlsplit\n\nfrom http_json_client.client import Attempt, ClientError\n\n\n@dataclass(frozen=True)\nclass SearchHit:\n    title: str\n    url: str\n    snippet: str\n\n\nclass SearchProvider(Protocol):\n    def fetch(self, query: str, limit: int) -> tuple[object, tuple[Attempt, ...]]: ...\n\n\ndef validate_url(value: str) -> None:\n    try:\n        parts = urlsplit(value)\n        port = parts.port\n    except ValueError:\n        raise ValueError(\"invalid_url\") from None\n    if (parts.scheme not in (\"http\", \"https\") or not parts.hostname\n            or parts.username is not None or parts.password is not None\n            or any(c.isspace() or ord(c) < 32 or c == \"\\\\\" for c in value)\n            or port == 0):\n        raise ValueError(\"invalid_url\")\n\n\ndef normalize(raw: object, limit: int) -> list[SearchHit]:\n    if not isinstance(raw, dict) or not isinstance(raw.get(\"results\"), list):\n        raise ValueError(\"invalid_results\")\n    hits = []\n    for item in raw[\"results\"][:limit]:\n        if not isinstance(item, dict):\n            raise ValueError(\"invalid_results\")\n        fields = [item.get(key) for key in (\"title\", \"url\", \"content\")]\n        if not all(isinstance(value, str) and value.strip() for value in fields):\n            raise ValueError(\"invalid_results\")\n        title, url, snippet = (value.strip() for value in fields)\n        validate_url(url)\n        hits.append(SearchHit(title, url, snippet))\n    return hits\n\n\ndef search(query: str, provider: SearchProvider, limit: int = 5):\n    if not isinstance(query, str) or not query.strip() or len(query.strip()) > 400:\n        raise ClientError(\"invalid_query\", [])\n    if type(limit) is not int or not 1 <= limit <= 5:\n        raise ClientError(\"invalid_limit\", [])\n",
      "highlight": [
        [
          48,
          52
        ]
      ],
      "goal": "Validate query and limit before fetching",
      "mentor": [
        "Expose the public search function with a default five result limit. Reject blank or oversized queries and invalid limits before contacting any provider or creating a request."
      ],
      "check": "Why reject a Boolean limit?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:26"
    },
    {
      "id": 27,
      "title": "Normalize or preserve the error trace",
      "phase": "Search contract and validation",
      "path": "src/web_search_tool/search.py",
      "snapshot": "from dataclasses import dataclass\nfrom typing import Protocol\nfrom urllib.parse import urlsplit\n\nfrom http_json_client.client import Attempt, ClientError\n\n\n@dataclass(frozen=True)\nclass SearchHit:\n    title: str\n    url: str\n    snippet: str\n\n\nclass SearchProvider(Protocol):\n    def fetch(self, query: str, limit: int) -> tuple[object, tuple[Attempt, ...]]: ...\n\n\ndef validate_url(value: str) -> None:\n    try:\n        parts = urlsplit(value)\n        port = parts.port\n    except ValueError:\n        raise ValueError(\"invalid_url\") from None\n    if (parts.scheme not in (\"http\", \"https\") or not parts.hostname\n            or parts.username is not None or parts.password is not None\n            or any(c.isspace() or ord(c) < 32 or c == \"\\\\\" for c in value)\n            or port == 0):\n        raise ValueError(\"invalid_url\")\n\n\ndef normalize(raw: object, limit: int) -> list[SearchHit]:\n    if not isinstance(raw, dict) or not isinstance(raw.get(\"results\"), list):\n        raise ValueError(\"invalid_results\")\n    hits = []\n    for item in raw[\"results\"][:limit]:\n        if not isinstance(item, dict):\n            raise ValueError(\"invalid_results\")\n        fields = [item.get(key) for key in (\"title\", \"url\", \"content\")]\n        if not all(isinstance(value, str) and value.strip() for value in fields):\n            raise ValueError(\"invalid_results\")\n        title, url, snippet = (value.strip() for value in fields)\n        validate_url(url)\n        hits.append(SearchHit(title, url, snippet))\n    return hits\n\n\ndef search(query: str, provider: SearchProvider, limit: int = 5):\n    if not isinstance(query, str) or not query.strip() or len(query.strip()) > 400:\n        raise ClientError(\"invalid_query\", [])\n    if type(limit) is not int or not 1 <= limit <= 5:\n        raise ClientError(\"invalid_limit\", [])\n    raw, trace = provider.fetch(query.strip(), limit)\n    try:\n        return normalize(raw, limit), trace\n    except ValueError as exc:\n        raise ClientError(str(exc), list(trace)) from None\n",
      "highlight": [
        [
          53,
          57
        ]
      ],
      "goal": "Normalize or preserve the error trace",
      "mentor": [
        "Once validation passes, fetch through the injected provider and normalize the returned payload. Preserve the real HTTP attempt trace when the provider response violates application validation."
      ],
      "check": "Why can a 200 response still fail search?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:27"
    },
    {
      "id": 28,
      "title": "Create src/web_search_tool/providers.py",
      "phase": "Provider independence",
      "path": "src/web_search_tool/providers.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create src/web_search_tool/providers.py",
      "mentor": [
        "The provider independent contract is ready. Create the provider adapters module to implement deterministic local responses and an optional explicitly configured HTTP service using the earlier client."
      ],
      "check": "Why create providers.py before editing?",
      "links": [],
      "command": "touch src/web_search_tool/providers.py",
      "output": "Expected: empty src/web_search_tool/providers.py created.",
      "focus": null,
      "eventId": "file:src/web_search_tool/providers.py"
    },
    {
      "id": 29,
      "title": "Import the shared HTTP adapter",
      "phase": "Provider independence",
      "path": "src/web_search_tool/providers.py",
      "snapshot": "import json\n\nimport httpx\nfrom http_json_client.client import ClientError, request_json\n",
      "highlight": [
        [
          1,
          4
        ]
      ],
      "goal": "Import the shared HTTP adapter",
      "mentor": [
        "Reuse HTTPX and the previously implemented request_json function rather than repeating transport logic. JSON decoding is needed only to inspect the synthetic request body in fixtures."
      ],
      "check": "Which function actually sends the request?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:29"
    },
    {
      "id": 30,
      "title": "Name deterministic search scenarios",
      "phase": "Provider independence",
      "path": "src/web_search_tool/providers.py",
      "snapshot": "import json\n\nimport httpx\nfrom http_json_client.client import ClientError, request_json\n\n\nFIXTURE_QUERY = \"vector index\"\nCASES = (\"ok\", \"empty\", \"many\", \"failure\", \"invalid-url\", \"malformed\")\n",
      "highlight": [
        [
          7,
          8
        ]
      ],
      "goal": "Name deterministic search scenarios",
      "mentor": [
        "Define the exact query covered by the fake provider and the available fixture cases. These labels distinguish scripted training data from genuine external search results."
      ],
      "check": "Why use a known fixture query?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:30"
    },
    {
      "id": 31,
      "title": "Inspect the HTTP request locally",
      "phase": "Deterministic fixtures",
      "path": "src/web_search_tool/providers.py",
      "snapshot": "import json\n\nimport httpx\nfrom http_json_client.client import ClientError, request_json\n\n\nFIXTURE_QUERY = \"vector index\"\nCASES = (\"ok\", \"empty\", \"many\", \"failure\", \"invalid-url\", \"malformed\")\n\n\ndef make_fixture(case: str) -> httpx.MockTransport:\n    def handle(request: httpx.Request) -> httpx.Response:\n        if request.method != \"POST\" or request.url.path != \"/search\":\n            return httpx.Response(405, json={})\n        payload = json.loads(request.content)\n",
      "highlight": [
        [
          11,
          15
        ]
      ],
      "goal": "Inspect the HTTP request locally",
      "mentor": [
        "Create a mock transport handler accepting genuine HTTPX request objects. It recognizes the search endpoint and reads the JSON body instead of ignoring the incoming request."
      ],
      "check": "What does a mock transport replace?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:31"
    },
    {
      "id": 32,
      "title": "Script unavailable and empty responses",
      "phase": "Deterministic fixtures",
      "path": "src/web_search_tool/providers.py",
      "snapshot": "import json\n\nimport httpx\nfrom http_json_client.client import ClientError, request_json\n\n\nFIXTURE_QUERY = \"vector index\"\nCASES = (\"ok\", \"empty\", \"many\", \"failure\", \"invalid-url\", \"malformed\")\n\n\ndef make_fixture(case: str) -> httpx.MockTransport:\n    def handle(request: httpx.Request) -> httpx.Response:\n        if request.method != \"POST\" or request.url.path != \"/search\":\n            return httpx.Response(405, json={})\n        payload = json.loads(request.content)\n        if case == \"failure\":\n            return httpx.Response(503, json={\"error\": \"fixture unavailable\"})\n        if payload[\"query\"] != FIXTURE_QUERY or case == \"empty\":\n            return httpx.Response(200, json={\"results\": []})\n        if case == \"malformed\":\n            return httpx.Response(200, json={\"results\": \"not a list\"})\n",
      "highlight": [
        [
          16,
          21
        ]
      ],
      "goal": "Script unavailable and empty responses",
      "mentor": [
        "With the request decoded, simulate service unavailability, an empty successful search, or malformed result data. These scenarios let learners distinguish transport errors from application validation failures."
      ],
      "check": "Is an empty results array a failure?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:32"
    },
    {
      "id": 33,
      "title": "Create two invented fixture results",
      "phase": "Deterministic fixtures",
      "path": "src/web_search_tool/providers.py",
      "snapshot": "import json\n\nimport httpx\nfrom http_json_client.client import ClientError, request_json\n\n\nFIXTURE_QUERY = \"vector index\"\nCASES = (\"ok\", \"empty\", \"many\", \"failure\", \"invalid-url\", \"malformed\")\n\n\ndef make_fixture(case: str) -> httpx.MockTransport:\n    def handle(request: httpx.Request) -> httpx.Response:\n        if request.method != \"POST\" or request.url.path != \"/search\":\n            return httpx.Response(405, json={})\n        payload = json.loads(request.content)\n        if case == \"failure\":\n            return httpx.Response(503, json={\"error\": \"fixture unavailable\"})\n        if payload[\"query\"] != FIXTURE_QUERY or case == \"empty\":\n            return httpx.Response(200, json={\"results\": []})\n        if case == \"malformed\":\n            return httpx.Response(200, json={\"results\": \"not a list\"})\n        hits = [\n            {\"title\": \"Vector index overview\", \"url\": \"https://docs.example/vector-index\",\n             \"content\": \"Fixture: an index organizes vectors for similarity search.\"},\n            {\"title\": \"Nearest neighbors\", \"url\": \"https://research.example/nearest-neighbors\",\n             \"content\": \"Fixture: nearest-neighbor search retrieves similar vectors.\"},\n        ]\n",
      "highlight": [
        [
          22,
          27
        ]
      ],
      "goal": "Create two invented fixture results",
      "mentor": [
        "For the documented sample query, prepare two deterministic result objects shaped like provider results. Reserved example domains and labeled snippets clearly identify the records as invented."
      ],
      "check": "Are these fixture URLs real search evidence?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:33"
    },
    {
      "id": 34,
      "title": "Return invalid or oversized fixture data",
      "phase": "Deterministic fixtures",
      "path": "src/web_search_tool/providers.py",
      "snapshot": "import json\n\nimport httpx\nfrom http_json_client.client import ClientError, request_json\n\n\nFIXTURE_QUERY = \"vector index\"\nCASES = (\"ok\", \"empty\", \"many\", \"failure\", \"invalid-url\", \"malformed\")\n\n\ndef make_fixture(case: str) -> httpx.MockTransport:\n    def handle(request: httpx.Request) -> httpx.Response:\n        if request.method != \"POST\" or request.url.path != \"/search\":\n            return httpx.Response(405, json={})\n        payload = json.loads(request.content)\n        if case == \"failure\":\n            return httpx.Response(503, json={\"error\": \"fixture unavailable\"})\n        if payload[\"query\"] != FIXTURE_QUERY or case == \"empty\":\n            return httpx.Response(200, json={\"results\": []})\n        if case == \"malformed\":\n            return httpx.Response(200, json={\"results\": \"not a list\"})\n        hits = [\n            {\"title\": \"Vector index overview\", \"url\": \"https://docs.example/vector-index\",\n             \"content\": \"Fixture: an index organizes vectors for similarity search.\"},\n            {\"title\": \"Nearest neighbors\", \"url\": \"https://research.example/nearest-neighbors\",\n             \"content\": \"Fixture: nearest-neighbor search retrieves similar vectors.\"},\n        ]\n        if case == \"invalid-url\":\n            hits[0][\"url\"] = \"file:///private.txt\"\n        if case == \"many\":\n            hits.extend({\"title\": f\"Fixture hit {i}\", \"url\": f\"https://docs.example/hit-{i}\",\n                         \"content\": \"Fixture: additional result.\"} for i in range(3, 8))\n        return httpx.Response(200, json={\"results\": hits})\n",
      "highlight": [
        [
          28,
          33
        ]
      ],
      "goal": "Return invalid or oversized fixture data",
      "mentor": [
        "Add cases where the provider returns an unsupported URL or seven results. The application must reject invalid records and enforce its result cap regardless of provider behavior."
      ],
      "check": "Why deliberately return seven hits?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:34"
    },
    {
      "id": 35,
      "title": "Expose the fixture transport",
      "phase": "Deterministic fixtures",
      "path": "src/web_search_tool/providers.py",
      "snapshot": "import json\n\nimport httpx\nfrom http_json_client.client import ClientError, request_json\n\n\nFIXTURE_QUERY = \"vector index\"\nCASES = (\"ok\", \"empty\", \"many\", \"failure\", \"invalid-url\", \"malformed\")\n\n\ndef make_fixture(case: str) -> httpx.MockTransport:\n    def handle(request: httpx.Request) -> httpx.Response:\n        if request.method != \"POST\" or request.url.path != \"/search\":\n            return httpx.Response(405, json={})\n        payload = json.loads(request.content)\n        if case == \"failure\":\n            return httpx.Response(503, json={\"error\": \"fixture unavailable\"})\n        if payload[\"query\"] != FIXTURE_QUERY or case == \"empty\":\n            return httpx.Response(200, json={\"results\": []})\n        if case == \"malformed\":\n            return httpx.Response(200, json={\"results\": \"not a list\"})\n        hits = [\n            {\"title\": \"Vector index overview\", \"url\": \"https://docs.example/vector-index\",\n             \"content\": \"Fixture: an index organizes vectors for similarity search.\"},\n            {\"title\": \"Nearest neighbors\", \"url\": \"https://research.example/nearest-neighbors\",\n             \"content\": \"Fixture: nearest-neighbor search retrieves similar vectors.\"},\n        ]\n        if case == \"invalid-url\":\n            hits[0][\"url\"] = \"file:///private.txt\"\n        if case == \"many\":\n            hits.extend({\"title\": f\"Fixture hit {i}\", \"url\": f\"https://docs.example/hit-{i}\",\n                         \"content\": \"Fixture: additional result.\"} for i in range(3, 8))\n        return httpx.Response(200, json={\"results\": hits})\n    if case not in CASES:\n        raise ClientError(\"invalid_fixture\", [])\n    return httpx.MockTransport(handle)\n",
      "highlight": [
        [
          34,
          36
        ]
      ],
      "goal": "Expose the fixture transport",
      "mentor": [
        "The response handler is finished. Validate the selected scenario before returning a mock transport, so callers cannot accidentally run unsupported fixture behavior or contact a service."
      ],
      "check": "When does invalid_fixture occur?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:35"
    },
    {
      "id": 36,
      "title": "Implement the HTTP provider interface",
      "phase": "Deterministic fixtures",
      "path": "src/web_search_tool/providers.py",
      "snapshot": "import json\n\nimport httpx\nfrom http_json_client.client import ClientError, request_json\n\n\nFIXTURE_QUERY = \"vector index\"\nCASES = (\"ok\", \"empty\", \"many\", \"failure\", \"invalid-url\", \"malformed\")\n\n\ndef make_fixture(case: str) -> httpx.MockTransport:\n    def handle(request: httpx.Request) -> httpx.Response:\n        if request.method != \"POST\" or request.url.path != \"/search\":\n            return httpx.Response(405, json={})\n        payload = json.loads(request.content)\n        if case == \"failure\":\n            return httpx.Response(503, json={\"error\": \"fixture unavailable\"})\n        if payload[\"query\"] != FIXTURE_QUERY or case == \"empty\":\n            return httpx.Response(200, json={\"results\": []})\n        if case == \"malformed\":\n            return httpx.Response(200, json={\"results\": \"not a list\"})\n        hits = [\n            {\"title\": \"Vector index overview\", \"url\": \"https://docs.example/vector-index\",\n             \"content\": \"Fixture: an index organizes vectors for similarity search.\"},\n            {\"title\": \"Nearest neighbors\", \"url\": \"https://research.example/nearest-neighbors\",\n             \"content\": \"Fixture: nearest-neighbor search retrieves similar vectors.\"},\n        ]\n        if case == \"invalid-url\":\n            hits[0][\"url\"] = \"file:///private.txt\"\n        if case == \"many\":\n            hits.extend({\"title\": f\"Fixture hit {i}\", \"url\": f\"https://docs.example/hit-{i}\",\n                         \"content\": \"Fixture: additional result.\"} for i in range(3, 8))\n        return httpx.Response(200, json={\"results\": hits})\n    if case not in CASES:\n        raise ClientError(\"invalid_fixture\", [])\n    return httpx.MockTransport(handle)\n\n\nclass HttpSearchProvider:\n    def __init__(self, client: httpx.Client):\n        self.client = client\n\n    def fetch(self, query: str, limit: int):\n        body = {\"query\": query, \"max_results\": limit, \"search_depth\": \"basic\"}\n        return request_json(self.client, \"POST\", \"/search\", body=body)\n",
      "highlight": [
        [
          39,
          45
        ]
      ],
      "goal": "Implement the HTTP provider interface",
      "mentor": [
        "The mock handler is ready to receive real HTTPX requests. Implement the shared fetch interface by accepting an injected client and delegating to the previous request function."
      ],
      "check": "How does the HTTP provider reuse earlier code?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:36"
    },
    {
      "id": 37,
      "title": "Configure the default fake client",
      "phase": "Deterministic fixtures",
      "path": "src/web_search_tool/providers.py",
      "snapshot": "import json\n\nimport httpx\nfrom http_json_client.client import ClientError, request_json\n\n\nFIXTURE_QUERY = \"vector index\"\nCASES = (\"ok\", \"empty\", \"many\", \"failure\", \"invalid-url\", \"malformed\")\n\n\ndef make_fixture(case: str) -> httpx.MockTransport:\n    def handle(request: httpx.Request) -> httpx.Response:\n        if request.method != \"POST\" or request.url.path != \"/search\":\n            return httpx.Response(405, json={})\n        payload = json.loads(request.content)\n        if case == \"failure\":\n            return httpx.Response(503, json={\"error\": \"fixture unavailable\"})\n        if payload[\"query\"] != FIXTURE_QUERY or case == \"empty\":\n            return httpx.Response(200, json={\"results\": []})\n        if case == \"malformed\":\n            return httpx.Response(200, json={\"results\": \"not a list\"})\n        hits = [\n            {\"title\": \"Vector index overview\", \"url\": \"https://docs.example/vector-index\",\n             \"content\": \"Fixture: an index organizes vectors for similarity search.\"},\n            {\"title\": \"Nearest neighbors\", \"url\": \"https://research.example/nearest-neighbors\",\n             \"content\": \"Fixture: nearest-neighbor search retrieves similar vectors.\"},\n        ]\n        if case == \"invalid-url\":\n            hits[0][\"url\"] = \"file:///private.txt\"\n        if case == \"many\":\n            hits.extend({\"title\": f\"Fixture hit {i}\", \"url\": f\"https://docs.example/hit-{i}\",\n                         \"content\": \"Fixture: additional result.\"} for i in range(3, 8))\n        return httpx.Response(200, json={\"results\": hits})\n    if case not in CASES:\n        raise ClientError(\"invalid_fixture\", [])\n    return httpx.MockTransport(handle)\n\n\nclass HttpSearchProvider:\n    def __init__(self, client: httpx.Client):\n        self.client = client\n\n    def fetch(self, query: str, limit: int):\n        body = {\"query\": query, \"max_results\": limit, \"search_depth\": \"basic\"}\n        return request_json(self.client, \"POST\", \"/search\", body=body)\n\n\ndef fake_client(case: str) -> httpx.Client:\n    return httpx.Client(base_url=\"https://fixture.example\", transport=make_fixture(case),\n                        timeout=10, trust_env=False)\n",
      "highlight": [
        [
          48,
          50
        ]
      ],
      "goal": "Configure the default fake client",
      "mentor": [
        "Connect the local handler to an HTTPX client with an invented base address and network operation timeout. MockTransport keeps every fixture request within the process."
      ],
      "check": "Does fake_client contact fixture.example?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:37"
    },
    {
      "id": 38,
      "title": "Configure explicit Tavily access",
      "phase": "Deterministic fixtures",
      "path": "src/web_search_tool/providers.py",
      "snapshot": "import json\n\nimport httpx\nfrom http_json_client.client import ClientError, request_json\n\n\nFIXTURE_QUERY = \"vector index\"\nCASES = (\"ok\", \"empty\", \"many\", \"failure\", \"invalid-url\", \"malformed\")\n\n\ndef make_fixture(case: str) -> httpx.MockTransport:\n    def handle(request: httpx.Request) -> httpx.Response:\n        if request.method != \"POST\" or request.url.path != \"/search\":\n            return httpx.Response(405, json={})\n        payload = json.loads(request.content)\n        if case == \"failure\":\n            return httpx.Response(503, json={\"error\": \"fixture unavailable\"})\n        if payload[\"query\"] != FIXTURE_QUERY or case == \"empty\":\n            return httpx.Response(200, json={\"results\": []})\n        if case == \"malformed\":\n            return httpx.Response(200, json={\"results\": \"not a list\"})\n        hits = [\n            {\"title\": \"Vector index overview\", \"url\": \"https://docs.example/vector-index\",\n             \"content\": \"Fixture: an index organizes vectors for similarity search.\"},\n            {\"title\": \"Nearest neighbors\", \"url\": \"https://research.example/nearest-neighbors\",\n             \"content\": \"Fixture: nearest-neighbor search retrieves similar vectors.\"},\n        ]\n        if case == \"invalid-url\":\n            hits[0][\"url\"] = \"file:///private.txt\"\n        if case == \"many\":\n            hits.extend({\"title\": f\"Fixture hit {i}\", \"url\": f\"https://docs.example/hit-{i}\",\n                         \"content\": \"Fixture: additional result.\"} for i in range(3, 8))\n        return httpx.Response(200, json={\"results\": hits})\n    if case not in CASES:\n        raise ClientError(\"invalid_fixture\", [])\n    return httpx.MockTransport(handle)\n\n\nclass HttpSearchProvider:\n    def __init__(self, client: httpx.Client):\n        self.client = client\n\n    def fetch(self, query: str, limit: int):\n        body = {\"query\": query, \"max_results\": limit, \"search_depth\": \"basic\"}\n        return request_json(self.client, \"POST\", \"/search\", body=body)\n\n\ndef fake_client(case: str) -> httpx.Client:\n    return httpx.Client(base_url=\"https://fixture.example\", transport=make_fixture(case),\n                        timeout=10, trust_env=False)\n\n\ndef tavily_client(key: str | None, *, transport=None) -> httpx.Client:\n    if not key or not key.strip() or not key.isascii() or any(c.isspace() or not 33 <= ord(c) <= 126 for c in key):\n        raise ClientError(\"missing_or_invalid_key\", [])\n    return httpx.Client(base_url=\"https://api.tavily.com\", timeout=10, trust_env=False,\n                        headers={\"Authorization\": f\"Bearer {key}\"}, transport=transport)\n",
      "highlight": [
        [
          53,
          57
        ]
      ],
      "goal": "Configure explicit Tavily access",
      "mentor": [
        "Offer a separate optional external client factory with an environment supplied credential. Reject missing or malformed keys before constructing the client and never silently substitute a different provider."
      ],
      "check": "When can the optional client contact Tavily?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:38"
    },
    {
      "id": 39,
      "title": "Create src/web_search_tool/cli.py",
      "phase": "Command interface",
      "path": "src/web_search_tool/cli.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create src/web_search_tool/cli.py",
      "mentor": [
        "Both provider configurations are available. Create a command interface that defaults to the offline fixture, makes live access explicit and prints machine readable results or errors."
      ],
      "check": "Why create cli.py before editing?",
      "links": [],
      "command": "touch src/web_search_tool/cli.py",
      "output": "Expected: empty src/web_search_tool/cli.py created.",
      "focus": null,
      "eventId": "file:src/web_search_tool/cli.py"
    },
    {
      "id": 40,
      "title": "Import command and output helpers",
      "phase": "Command interface",
      "path": "src/web_search_tool/cli.py",
      "snapshot": "import argparse\nimport json\nimport os\nimport sys\nfrom dataclasses import asdict\n\nfrom http_json_client.client import ClientError\n",
      "highlight": [
        [
          1,
          7
        ]
      ],
      "goal": "Import command and output helpers",
      "mentor": [
        "Use the standard library for command parsing, environment variables and JSON reporting. Import the established ClientError type to handle validation and HTTP failures consistently."
      ],
      "check": "Why import asdict?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:40"
    },
    {
      "id": 41,
      "title": "Connect providers and search contract",
      "phase": "Command interface",
      "path": "src/web_search_tool/cli.py",
      "snapshot": "import argparse\nimport json\nimport os\nimport sys\nfrom dataclasses import asdict\n\nfrom http_json_client.client import ClientError\n\nfrom .providers import CASES, FIXTURE_QUERY, HttpSearchProvider, fake_client, tavily_client\nfrom .search import search\n",
      "highlight": [
        [
          9,
          10
        ]
      ],
      "goal": "Connect providers and search contract",
      "mentor": [
        "The reporting tools are ready. Import the fixture names and client factories, the HTTP adapter and provider independent search function to connect the command to actual application logic."
      ],
      "check": "Why import the search function separately?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:41"
    },
    {
      "id": 42,
      "title": "Declare the command options",
      "phase": "Command interface",
      "path": "src/web_search_tool/cli.py",
      "snapshot": "import argparse\nimport json\nimport os\nimport sys\nfrom dataclasses import asdict\n\nfrom http_json_client.client import ClientError\n\nfrom .providers import CASES, FIXTURE_QUERY, HttpSearchProvider, fake_client, tavily_client\nfrom .search import search\n\n\ndef main(argv: list[str] | None = None) -> int:\n    parser = argparse.ArgumentParser(description=\"Read-only search tool\")\n    parser.add_argument(\"--query\", default=FIXTURE_QUERY)\n    parser.add_argument(\"--limit\", type=int, default=5)\n    parser.add_argument(\"--provider\", choices=(\"fake\", \"tavily\"), default=\"fake\")\n    parser.add_argument(\"--case\", choices=CASES)\n    args = parser.parse_args(argv)\n",
      "highlight": [
        [
          13,
          19
        ]
      ],
      "goal": "Declare the command options",
      "mentor": [
        "Define the command line controls for query, result limit, provider selection and fixture case. The provider default is fake even when a real environment key exists."
      ],
      "check": "What is the default provider?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:42"
    },
    {
      "id": 43,
      "title": "Choose and run exactly one provider",
      "phase": "Command interface",
      "path": "src/web_search_tool/cli.py",
      "snapshot": "import argparse\nimport json\nimport os\nimport sys\nfrom dataclasses import asdict\n\nfrom http_json_client.client import ClientError\n\nfrom .providers import CASES, FIXTURE_QUERY, HttpSearchProvider, fake_client, tavily_client\nfrom .search import search\n\n\ndef main(argv: list[str] | None = None) -> int:\n    parser = argparse.ArgumentParser(description=\"Read-only search tool\")\n    parser.add_argument(\"--query\", default=FIXTURE_QUERY)\n    parser.add_argument(\"--limit\", type=int, default=5)\n    parser.add_argument(\"--provider\", choices=(\"fake\", \"tavily\"), default=\"fake\")\n    parser.add_argument(\"--case\", choices=CASES)\n    args = parser.parse_args(argv)\n    if args.provider == \"tavily\" and args.case is not None:\n        parser.error(\"--case is available only for the fake provider\")\n    try:\n        client = (fake_client(args.case or \"ok\") if args.provider == \"fake\"\n                  else tavily_client(os.getenv(\"TAVILY_API_KEY\")))\n        with client:\n            hits, trace = search(args.query, HttpSearchProvider(client), args.limit)\n",
      "highlight": [
        [
          20,
          26
        ]
      ],
      "goal": "Choose and run exactly one provider",
      "mentor": [
        "Reject incompatible live and fixture options. Construct precisely the selected client, close it after use and inject its HTTP search adapter into the same public search function."
      ],
      "check": "Why use a with block for the client?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:43"
    },
    {
      "id": 44,
      "title": "Report classified errors or normalized hits",
      "phase": "Command interface",
      "path": "src/web_search_tool/cli.py",
      "snapshot": "import argparse\nimport json\nimport os\nimport sys\nfrom dataclasses import asdict\n\nfrom http_json_client.client import ClientError\n\nfrom .providers import CASES, FIXTURE_QUERY, HttpSearchProvider, fake_client, tavily_client\nfrom .search import search\n\n\ndef main(argv: list[str] | None = None) -> int:\n    parser = argparse.ArgumentParser(description=\"Read-only search tool\")\n    parser.add_argument(\"--query\", default=FIXTURE_QUERY)\n    parser.add_argument(\"--limit\", type=int, default=5)\n    parser.add_argument(\"--provider\", choices=(\"fake\", \"tavily\"), default=\"fake\")\n    parser.add_argument(\"--case\", choices=CASES)\n    args = parser.parse_args(argv)\n    if args.provider == \"tavily\" and args.case is not None:\n        parser.error(\"--case is available only for the fake provider\")\n    try:\n        client = (fake_client(args.case or \"ok\") if args.provider == \"fake\"\n                  else tavily_client(os.getenv(\"TAVILY_API_KEY\")))\n        with client:\n            hits, trace = search(args.query, HttpSearchProvider(client), args.limit)\n    except ClientError as exc:\n        print(json.dumps({\"provider\": args.provider, \"error\": exc.category,\n                          \"trace\": [asdict(attempt) for attempt in exc.trace]}, indent=2), file=sys.stderr)\n        return 1\n    print(json.dumps({\"provider\": args.provider, \"results\": [asdict(hit) for hit in hits],\n                      \"trace\": [asdict(attempt) for attempt in trace]}, indent=2))\n    return 0\n",
      "highlight": [
        [
          27,
          33
        ]
      ],
      "goal": "Report classified errors or normalized hits",
      "mentor": [
        "Print a JSON report with provider identity and trace. Failures go to standard error with a nonzero exit; successful search results go to standard output."
      ],
      "check": "Why report the provider in each result?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:44"
    },
    {
      "id": 45,
      "title": "Create tests/test_search.py",
      "phase": "Test and verify",
      "path": "tests/test_search.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create tests/test_search.py",
      "mentor": [
        "The command is ready for verification. Create a test module to exercise validated record output, query rules, provider configuration, failure handling and the actual HTTP request contract."
      ],
      "check": "Why create test_search.py before editing?",
      "links": [],
      "command": "touch tests/test_search.py",
      "output": "Expected: empty tests/test_search.py created.",
      "focus": null,
      "eventId": "file:tests/test_search.py"
    },
    {
      "id": 46,
      "title": "Import testing and HTTP tools",
      "phase": "Test and verify",
      "path": "tests/test_search.py",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom http_json_client.client import ClientError\n",
      "highlight": [
        [
          1,
          5
        ]
      ],
      "goal": "Import testing and HTTP tools",
      "mentor": [
        "Bring in pytest for deterministic assertions and HTTPX for mock request inspection. Reuse the earlier error class so tests can inspect stable categories and trace contents."
      ],
      "check": "What is pytest used for?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:46"
    },
    {
      "id": 47,
      "title": "Import the application interfaces",
      "phase": "Test and verify",
      "path": "tests/test_search.py",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom http_json_client.client import ClientError\n\nfrom web_search_tool.cli import main\nfrom web_search_tool.providers import HttpSearchProvider, fake_client, tavily_client\nfrom web_search_tool.search import SearchHit, search, validate_url\n",
      "highlight": [
        [
          7,
          9
        ]
      ],
      "goal": "Import the application interfaces",
      "mentor": [
        "Import the CLI, both provider configurations and the normalized result contract. Tests will call the real application rather than reimplementing the search behavior inside the test module."
      ],
      "check": "Why test imports directly?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:47"
    },
    {
      "id": 48,
      "title": "Set up a repeatable fixture helper",
      "phase": "Test and verify",
      "path": "tests/test_search.py",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom http_json_client.client import ClientError\n\nfrom web_search_tool.cli import main\nfrom web_search_tool.providers import HttpSearchProvider, fake_client, tavily_client\nfrom web_search_tool.search import SearchHit, search, validate_url\n\n\ndef run_case(case=\"ok\", query=\"vector index\", limit=5):\n    with fake_client(case) as client:\n        return search(query, HttpSearchProvider(client), limit)\n",
      "highlight": [
        [
          12,
          14
        ]
      ],
      "goal": "Set up a repeatable fixture helper",
      "mentor": [
        "Create a small helper that calls the real search interface inside a cleanup managed fake client. Each test can specify a fixture case, query and limit independently."
      ],
      "check": "What does run_case return?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:48"
    },
    {
      "id": 49,
      "title": "Compare the two normalized search records",
      "phase": "Test and verify",
      "path": "tests/test_search.py",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom http_json_client.client import ClientError\n\nfrom web_search_tool.cli import main\nfrom web_search_tool.providers import HttpSearchProvider, fake_client, tavily_client\nfrom web_search_tool.search import SearchHit, search, validate_url\n\n\ndef run_case(case=\"ok\", query=\"vector index\", limit=5):\n    with fake_client(case) as client:\n        return search(query, HttpSearchProvider(client), limit)\n\n\ndef test_normalized_hits():\n    hits, trace = run_case(query=\" vector index \")\n    assert hits == [\n        SearchHit(\"Vector index overview\", \"https://docs.example/vector-index\",\n                  \"Fixture: an index organizes vectors for similarity search.\"),\n        SearchHit(\"Nearest neighbors\", \"https://research.example/nearest-neighbors\",\n                  \"Fixture: nearest-neighbor search retrieves similar vectors.\"),\n    ]\n",
      "highlight": [
        [
          17,
          24
        ]
      ],
      "goal": "Compare the two normalized search records",
      "mentor": [
        "Run the documented query with surrounding whitespace and compare the exact returned record values. This verifies the real normalizer produces both expected typed search results."
      ],
      "check": "What proves content was normalized to snippet?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:49"
    },
    {
      "id": 50,
      "title": "Confirm the returned HTTP attempt",
      "phase": "Test and verify",
      "path": "tests/test_search.py",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom http_json_client.client import ClientError\n\nfrom web_search_tool.cli import main\nfrom web_search_tool.providers import HttpSearchProvider, fake_client, tavily_client\nfrom web_search_tool.search import SearchHit, search, validate_url\n\n\ndef run_case(case=\"ok\", query=\"vector index\", limit=5):\n    with fake_client(case) as client:\n        return search(query, HttpSearchProvider(client), limit)\n\n\ndef test_normalized_hits():\n    hits, trace = run_case(query=\" vector index \")\n    assert hits == [\n        SearchHit(\"Vector index overview\", \"https://docs.example/vector-index\",\n                  \"Fixture: an index organizes vectors for similarity search.\"),\n        SearchHit(\"Nearest neighbors\", \"https://research.example/nearest-neighbors\",\n                  \"Fixture: nearest-neighbor search retrieves similar vectors.\"),\n    ]\n    assert [(a.method, a.status, a.outcome) for a in trace] == [(\"POST\", 200, \"success\")]\n",
      "highlight": [
        [
          25,
          25
        ]
      ],
      "goal": "Confirm the returned HTTP attempt",
      "mentor": [
        "The returned records match the expected fixture strings. Now check the associated attempt trace to verify the existing HTTP request function actually reports one successful POST."
      ],
      "check": "Which status represents the successful fixture response?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:50"
    },
    {
      "id": 51,
      "title": "Reject invalid query values before fetch",
      "phase": "Test and verify",
      "path": "tests/test_search.py",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom http_json_client.client import ClientError\n\nfrom web_search_tool.cli import main\nfrom web_search_tool.providers import HttpSearchProvider, fake_client, tavily_client\nfrom web_search_tool.search import SearchHit, search, validate_url\n\n\ndef run_case(case=\"ok\", query=\"vector index\", limit=5):\n    with fake_client(case) as client:\n        return search(query, HttpSearchProvider(client), limit)\n\n\ndef test_normalized_hits():\n    hits, trace = run_case(query=\" vector index \")\n    assert hits == [\n        SearchHit(\"Vector index overview\", \"https://docs.example/vector-index\",\n                  \"Fixture: an index organizes vectors for similarity search.\"),\n        SearchHit(\"Nearest neighbors\", \"https://research.example/nearest-neighbors\",\n                  \"Fixture: nearest-neighbor search retrieves similar vectors.\"),\n    ]\n    assert [(a.method, a.status, a.outcome) for a in trace] == [(\"POST\", 200, \"success\")]\n\n\n@pytest.mark.parametrize(\"query\", [\"\", \"  \", \"x\" * 401, None])\ndef test_invalid_query(query):\n    with pytest.raises(ClientError) as error:\n        search(query, None)\n    assert error.value.category == \"invalid_query\" and not error.value.trace\n",
      "highlight": [
        [
          28,
          32
        ]
      ],
      "goal": "Reject invalid query values before fetch",
      "mentor": [
        "Use parameterized checks for empty, whitespace only, oversized and nonstring queries. An absent provider makes accidental fetching obvious while the expected error trace must remain empty."
      ],
      "check": "Why pass None as the provider in invalid input tests?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:51"
    },
    {
      "id": 52,
      "title": "Reject invalid result limits",
      "phase": "Test and verify",
      "path": "tests/test_search.py",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom http_json_client.client import ClientError\n\nfrom web_search_tool.cli import main\nfrom web_search_tool.providers import HttpSearchProvider, fake_client, tavily_client\nfrom web_search_tool.search import SearchHit, search, validate_url\n\n\ndef run_case(case=\"ok\", query=\"vector index\", limit=5):\n    with fake_client(case) as client:\n        return search(query, HttpSearchProvider(client), limit)\n\n\ndef test_normalized_hits():\n    hits, trace = run_case(query=\" vector index \")\n    assert hits == [\n        SearchHit(\"Vector index overview\", \"https://docs.example/vector-index\",\n                  \"Fixture: an index organizes vectors for similarity search.\"),\n        SearchHit(\"Nearest neighbors\", \"https://research.example/nearest-neighbors\",\n                  \"Fixture: nearest-neighbor search retrieves similar vectors.\"),\n    ]\n    assert [(a.method, a.status, a.outcome) for a in trace] == [(\"POST\", 200, \"success\")]\n\n\n@pytest.mark.parametrize(\"query\", [\"\", \"  \", \"x\" * 401, None])\ndef test_invalid_query(query):\n    with pytest.raises(ClientError) as error:\n        search(query, None)\n    assert error.value.category == \"invalid_query\" and not error.value.trace\n\n\n@pytest.mark.parametrize(\"limit\", [0, 6, True, 2.5])\ndef test_invalid_limit(limit):\n    with pytest.raises(ClientError) as error:\n        search(\"vector index\", None, limit)\n    assert error.value.category == \"invalid_limit\" and not error.value.trace\n",
      "highlight": [
        [
          35,
          39
        ]
      ],
      "goal": "Reject invalid result limits",
      "mentor": [
        "Apply the same prefetch assertion to out of range, Boolean and fractional limits. This verifies the application rejects them without relying on the provider to enforce bounds."
      ],
      "check": "Which result counts are valid?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:52"
    },
    {
      "id": 53,
      "title": "Confirm empty results are valid",
      "phase": "Test and verify",
      "path": "tests/test_search.py",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom http_json_client.client import ClientError\n\nfrom web_search_tool.cli import main\nfrom web_search_tool.providers import HttpSearchProvider, fake_client, tavily_client\nfrom web_search_tool.search import SearchHit, search, validate_url\n\n\ndef run_case(case=\"ok\", query=\"vector index\", limit=5):\n    with fake_client(case) as client:\n        return search(query, HttpSearchProvider(client), limit)\n\n\ndef test_normalized_hits():\n    hits, trace = run_case(query=\" vector index \")\n    assert hits == [\n        SearchHit(\"Vector index overview\", \"https://docs.example/vector-index\",\n                  \"Fixture: an index organizes vectors for similarity search.\"),\n        SearchHit(\"Nearest neighbors\", \"https://research.example/nearest-neighbors\",\n                  \"Fixture: nearest-neighbor search retrieves similar vectors.\"),\n    ]\n    assert [(a.method, a.status, a.outcome) for a in trace] == [(\"POST\", 200, \"success\")]\n\n\n@pytest.mark.parametrize(\"query\", [\"\", \"  \", \"x\" * 401, None])\ndef test_invalid_query(query):\n    with pytest.raises(ClientError) as error:\n        search(query, None)\n    assert error.value.category == \"invalid_query\" and not error.value.trace\n\n\n@pytest.mark.parametrize(\"limit\", [0, 6, True, 2.5])\ndef test_invalid_limit(limit):\n    with pytest.raises(ClientError) as error:\n        search(\"vector index\", None, limit)\n    assert error.value.category == \"invalid_limit\" and not error.value.trace\n\n\ndef test_empty():\n    assert run_case(\"empty\")[0] == []\n    assert run_case(query=\"unknown\")[0] == []\n",
      "highlight": [
        [
          42,
          44
        ]
      ],
      "goal": "Confirm empty results are valid",
      "mentor": [
        "Test an explicitly empty response and a query not supported by the fixture. Both should produce an ordinary empty list, not a fabricated result or error."
      ],
      "check": "What does an unknown fake query return?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:53"
    },
    {
      "id": 54,
      "title": "Enforce the local cap",
      "phase": "Test and verify",
      "path": "tests/test_search.py",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom http_json_client.client import ClientError\n\nfrom web_search_tool.cli import main\nfrom web_search_tool.providers import HttpSearchProvider, fake_client, tavily_client\nfrom web_search_tool.search import SearchHit, search, validate_url\n\n\ndef run_case(case=\"ok\", query=\"vector index\", limit=5):\n    with fake_client(case) as client:\n        return search(query, HttpSearchProvider(client), limit)\n\n\ndef test_normalized_hits():\n    hits, trace = run_case(query=\" vector index \")\n    assert hits == [\n        SearchHit(\"Vector index overview\", \"https://docs.example/vector-index\",\n                  \"Fixture: an index organizes vectors for similarity search.\"),\n        SearchHit(\"Nearest neighbors\", \"https://research.example/nearest-neighbors\",\n                  \"Fixture: nearest-neighbor search retrieves similar vectors.\"),\n    ]\n    assert [(a.method, a.status, a.outcome) for a in trace] == [(\"POST\", 200, \"success\")]\n\n\n@pytest.mark.parametrize(\"query\", [\"\", \"  \", \"x\" * 401, None])\ndef test_invalid_query(query):\n    with pytest.raises(ClientError) as error:\n        search(query, None)\n    assert error.value.category == \"invalid_query\" and not error.value.trace\n\n\n@pytest.mark.parametrize(\"limit\", [0, 6, True, 2.5])\ndef test_invalid_limit(limit):\n    with pytest.raises(ClientError) as error:\n        search(\"vector index\", None, limit)\n    assert error.value.category == \"invalid_limit\" and not error.value.trace\n\n\ndef test_empty():\n    assert run_case(\"empty\")[0] == []\n    assert run_case(query=\"unknown\")[0] == []\n\n\ndef test_cap():\n    assert len(run_case(\"many\")[0]) == 5\n    assert len(run_case(\"many\", limit=2)[0]) == 2\n",
      "highlight": [
        [
          47,
          49
        ]
      ],
      "goal": "Enforce the local cap",
      "mentor": [
        "Next let the fake provider return seven results despite the requested maximum. Check that the default cap and an explicitly smaller limit are both enforced."
      ],
      "check": "Why test both five and two?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:54"
    },
    {
      "id": 55,
      "title": "Specify distinct failure expectations",
      "phase": "Test and verify",
      "path": "tests/test_search.py",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom http_json_client.client import ClientError\n\nfrom web_search_tool.cli import main\nfrom web_search_tool.providers import HttpSearchProvider, fake_client, tavily_client\nfrom web_search_tool.search import SearchHit, search, validate_url\n\n\ndef run_case(case=\"ok\", query=\"vector index\", limit=5):\n    with fake_client(case) as client:\n        return search(query, HttpSearchProvider(client), limit)\n\n\ndef test_normalized_hits():\n    hits, trace = run_case(query=\" vector index \")\n    assert hits == [\n        SearchHit(\"Vector index overview\", \"https://docs.example/vector-index\",\n                  \"Fixture: an index organizes vectors for similarity search.\"),\n        SearchHit(\"Nearest neighbors\", \"https://research.example/nearest-neighbors\",\n                  \"Fixture: nearest-neighbor search retrieves similar vectors.\"),\n    ]\n    assert [(a.method, a.status, a.outcome) for a in trace] == [(\"POST\", 200, \"success\")]\n\n\n@pytest.mark.parametrize(\"query\", [\"\", \"  \", \"x\" * 401, None])\ndef test_invalid_query(query):\n    with pytest.raises(ClientError) as error:\n        search(query, None)\n    assert error.value.category == \"invalid_query\" and not error.value.trace\n\n\n@pytest.mark.parametrize(\"limit\", [0, 6, True, 2.5])\ndef test_invalid_limit(limit):\n    with pytest.raises(ClientError) as error:\n        search(\"vector index\", None, limit)\n    assert error.value.category == \"invalid_limit\" and not error.value.trace\n\n\ndef test_empty():\n    assert run_case(\"empty\")[0] == []\n    assert run_case(query=\"unknown\")[0] == []\n\n\ndef test_cap():\n    assert len(run_case(\"many\")[0]) == 5\n    assert len(run_case(\"many\", limit=2)[0]) == 2\n\n\n@pytest.mark.parametrize(\"case,category,status\", [\n    (\"failure\", \"transient_http\", 503), (\"invalid-url\", \"invalid_url\", 200),\n    (\"malformed\", \"invalid_results\", 200),\n])\n",
      "highlight": [
        [
          52,
          55
        ]
      ],
      "goal": "Specify distinct failure expectations",
      "mentor": [
        "Describe test inputs for service unavailability, unsupported URLs and malformed data. Each test case has an expected category and response status to distinguish the failure layers."
      ],
      "check": "Why specify the status separately from the category?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:55"
    },
    {
      "id": 56,
      "title": "Assert failures retain the original trace",
      "phase": "Test and verify",
      "path": "tests/test_search.py",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom http_json_client.client import ClientError\n\nfrom web_search_tool.cli import main\nfrom web_search_tool.providers import HttpSearchProvider, fake_client, tavily_client\nfrom web_search_tool.search import SearchHit, search, validate_url\n\n\ndef run_case(case=\"ok\", query=\"vector index\", limit=5):\n    with fake_client(case) as client:\n        return search(query, HttpSearchProvider(client), limit)\n\n\ndef test_normalized_hits():\n    hits, trace = run_case(query=\" vector index \")\n    assert hits == [\n        SearchHit(\"Vector index overview\", \"https://docs.example/vector-index\",\n                  \"Fixture: an index organizes vectors for similarity search.\"),\n        SearchHit(\"Nearest neighbors\", \"https://research.example/nearest-neighbors\",\n                  \"Fixture: nearest-neighbor search retrieves similar vectors.\"),\n    ]\n    assert [(a.method, a.status, a.outcome) for a in trace] == [(\"POST\", 200, \"success\")]\n\n\n@pytest.mark.parametrize(\"query\", [\"\", \"  \", \"x\" * 401, None])\ndef test_invalid_query(query):\n    with pytest.raises(ClientError) as error:\n        search(query, None)\n    assert error.value.category == \"invalid_query\" and not error.value.trace\n\n\n@pytest.mark.parametrize(\"limit\", [0, 6, True, 2.5])\ndef test_invalid_limit(limit):\n    with pytest.raises(ClientError) as error:\n        search(\"vector index\", None, limit)\n    assert error.value.category == \"invalid_limit\" and not error.value.trace\n\n\ndef test_empty():\n    assert run_case(\"empty\")[0] == []\n    assert run_case(query=\"unknown\")[0] == []\n\n\ndef test_cap():\n    assert len(run_case(\"many\")[0]) == 5\n    assert len(run_case(\"many\", limit=2)[0]) == 2\n\n\n@pytest.mark.parametrize(\"case,category,status\", [\n    (\"failure\", \"transient_http\", 503), (\"invalid-url\", \"invalid_url\", 200),\n    (\"malformed\", \"invalid_results\", 200),\n])\ndef test_classified_errors(case, category, status):\n    with pytest.raises(ClientError) as error:\n        run_case(case)\n    assert error.value.category == category\n    assert [a.status for a in error.value.trace] == [status]\n",
      "highlight": [
        [
          56,
          60
        ]
      ],
      "goal": "Assert failures retain the original trace",
      "mentor": [
        "Use those cases to run the installed search implementation. Check both the error category and actual response status, rather than accepting arbitrary exceptions as successful tests."
      ],
      "check": "Why do invalid records preserve HTTP 200?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:56"
    },
    {
      "id": 57,
      "title": "Test rejected URL syntax",
      "phase": "Test and verify",
      "path": "tests/test_search.py",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom http_json_client.client import ClientError\n\nfrom web_search_tool.cli import main\nfrom web_search_tool.providers import HttpSearchProvider, fake_client, tavily_client\nfrom web_search_tool.search import SearchHit, search, validate_url\n\n\ndef run_case(case=\"ok\", query=\"vector index\", limit=5):\n    with fake_client(case) as client:\n        return search(query, HttpSearchProvider(client), limit)\n\n\ndef test_normalized_hits():\n    hits, trace = run_case(query=\" vector index \")\n    assert hits == [\n        SearchHit(\"Vector index overview\", \"https://docs.example/vector-index\",\n                  \"Fixture: an index organizes vectors for similarity search.\"),\n        SearchHit(\"Nearest neighbors\", \"https://research.example/nearest-neighbors\",\n                  \"Fixture: nearest-neighbor search retrieves similar vectors.\"),\n    ]\n    assert [(a.method, a.status, a.outcome) for a in trace] == [(\"POST\", 200, \"success\")]\n\n\n@pytest.mark.parametrize(\"query\", [\"\", \"  \", \"x\" * 401, None])\ndef test_invalid_query(query):\n    with pytest.raises(ClientError) as error:\n        search(query, None)\n    assert error.value.category == \"invalid_query\" and not error.value.trace\n\n\n@pytest.mark.parametrize(\"limit\", [0, 6, True, 2.5])\ndef test_invalid_limit(limit):\n    with pytest.raises(ClientError) as error:\n        search(\"vector index\", None, limit)\n    assert error.value.category == \"invalid_limit\" and not error.value.trace\n\n\ndef test_empty():\n    assert run_case(\"empty\")[0] == []\n    assert run_case(query=\"unknown\")[0] == []\n\n\ndef test_cap():\n    assert len(run_case(\"many\")[0]) == 5\n    assert len(run_case(\"many\", limit=2)[0]) == 2\n\n\n@pytest.mark.parametrize(\"case,category,status\", [\n    (\"failure\", \"transient_http\", 503), (\"invalid-url\", \"invalid_url\", 200),\n    (\"malformed\", \"invalid_results\", 200),\n])\ndef test_classified_errors(case, category, status):\n    with pytest.raises(ClientError) as error:\n        run_case(case)\n    assert error.value.category == category\n    assert [a.status for a in error.value.trace] == [status]\n\n\n@pytest.mark.parametrize(\"url\", [\"file:///x\", \"/relative\", \"https://\",\n                                  \"https://user:password@example.com\", \"https://a.com:xyz\",\n                                  \"https://a.com/a b\", \"https://a.com\\\\b\"])\ndef test_invalid_urls(url):\n    with pytest.raises(ValueError, match=\"invalid_url\"):\n        validate_url(url)\n",
      "highlight": [
        [
          63,
          68
        ]
      ],
      "goal": "Test rejected URL syntax",
      "mentor": [
        "Exercise unsupported schemes, relative addresses, missing hosts, embedded credentials, malformed ports and ambiguous characters. The validator must reject these without visiting any of the supplied addresses."
      ],
      "check": "Which schemes does the search tool permit?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:57"
    },
    {
      "id": 58,
      "title": "Check the optional provider request",
      "phase": "Test and verify",
      "path": "tests/test_search.py",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom http_json_client.client import ClientError\n\nfrom web_search_tool.cli import main\nfrom web_search_tool.providers import HttpSearchProvider, fake_client, tavily_client\nfrom web_search_tool.search import SearchHit, search, validate_url\n\n\ndef run_case(case=\"ok\", query=\"vector index\", limit=5):\n    with fake_client(case) as client:\n        return search(query, HttpSearchProvider(client), limit)\n\n\ndef test_normalized_hits():\n    hits, trace = run_case(query=\" vector index \")\n    assert hits == [\n        SearchHit(\"Vector index overview\", \"https://docs.example/vector-index\",\n                  \"Fixture: an index organizes vectors for similarity search.\"),\n        SearchHit(\"Nearest neighbors\", \"https://research.example/nearest-neighbors\",\n                  \"Fixture: nearest-neighbor search retrieves similar vectors.\"),\n    ]\n    assert [(a.method, a.status, a.outcome) for a in trace] == [(\"POST\", 200, \"success\")]\n\n\n@pytest.mark.parametrize(\"query\", [\"\", \"  \", \"x\" * 401, None])\ndef test_invalid_query(query):\n    with pytest.raises(ClientError) as error:\n        search(query, None)\n    assert error.value.category == \"invalid_query\" and not error.value.trace\n\n\n@pytest.mark.parametrize(\"limit\", [0, 6, True, 2.5])\ndef test_invalid_limit(limit):\n    with pytest.raises(ClientError) as error:\n        search(\"vector index\", None, limit)\n    assert error.value.category == \"invalid_limit\" and not error.value.trace\n\n\ndef test_empty():\n    assert run_case(\"empty\")[0] == []\n    assert run_case(query=\"unknown\")[0] == []\n\n\ndef test_cap():\n    assert len(run_case(\"many\")[0]) == 5\n    assert len(run_case(\"many\", limit=2)[0]) == 2\n\n\n@pytest.mark.parametrize(\"case,category,status\", [\n    (\"failure\", \"transient_http\", 503), (\"invalid-url\", \"invalid_url\", 200),\n    (\"malformed\", \"invalid_results\", 200),\n])\ndef test_classified_errors(case, category, status):\n    with pytest.raises(ClientError) as error:\n        run_case(case)\n    assert error.value.category == category\n    assert [a.status for a in error.value.trace] == [status]\n\n\n@pytest.mark.parametrize(\"url\", [\"file:///x\", \"/relative\", \"https://\",\n                                  \"https://user:password@example.com\", \"https://a.com:xyz\",\n                                  \"https://a.com/a b\", \"https://a.com\\\\b\"])\ndef test_invalid_urls(url):\n    with pytest.raises(ValueError, match=\"invalid_url\"):\n        validate_url(url)\n\n\ndef test_provider_request_contract():\n    def handler(request):\n        assert str(request.url) == \"https://api.tavily.com/search\"\n        assert request.method == \"POST\"\n        assert request.headers[\"Authorization\"] == \"Bearer test-key\"\n        assert request.headers[\"Accept\"] == \"application/json\"\n        assert json.loads(request.content) == {\n            \"query\": \"vector index\", \"max_results\": 2, \"search_depth\": \"basic\"}\n",
      "highlight": [
        [
          71,
          78
        ]
      ],
      "goal": "Check the optional provider request",
      "mentor": [
        "Use a synthetic handler to inspect the actual request produced by the optional provider. Check the endpoint, method, test key, response type preference and JSON payload."
      ],
      "check": "Is the test key sent to the internet?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:58"
    },
    {
      "id": 59,
      "title": "Check optional provider normalization",
      "phase": "Test and verify",
      "path": "tests/test_search.py",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom http_json_client.client import ClientError\n\nfrom web_search_tool.cli import main\nfrom web_search_tool.providers import HttpSearchProvider, fake_client, tavily_client\nfrom web_search_tool.search import SearchHit, search, validate_url\n\n\ndef run_case(case=\"ok\", query=\"vector index\", limit=5):\n    with fake_client(case) as client:\n        return search(query, HttpSearchProvider(client), limit)\n\n\ndef test_normalized_hits():\n    hits, trace = run_case(query=\" vector index \")\n    assert hits == [\n        SearchHit(\"Vector index overview\", \"https://docs.example/vector-index\",\n                  \"Fixture: an index organizes vectors for similarity search.\"),\n        SearchHit(\"Nearest neighbors\", \"https://research.example/nearest-neighbors\",\n                  \"Fixture: nearest-neighbor search retrieves similar vectors.\"),\n    ]\n    assert [(a.method, a.status, a.outcome) for a in trace] == [(\"POST\", 200, \"success\")]\n\n\n@pytest.mark.parametrize(\"query\", [\"\", \"  \", \"x\" * 401, None])\ndef test_invalid_query(query):\n    with pytest.raises(ClientError) as error:\n        search(query, None)\n    assert error.value.category == \"invalid_query\" and not error.value.trace\n\n\n@pytest.mark.parametrize(\"limit\", [0, 6, True, 2.5])\ndef test_invalid_limit(limit):\n    with pytest.raises(ClientError) as error:\n        search(\"vector index\", None, limit)\n    assert error.value.category == \"invalid_limit\" and not error.value.trace\n\n\ndef test_empty():\n    assert run_case(\"empty\")[0] == []\n    assert run_case(query=\"unknown\")[0] == []\n\n\ndef test_cap():\n    assert len(run_case(\"many\")[0]) == 5\n    assert len(run_case(\"many\", limit=2)[0]) == 2\n\n\n@pytest.mark.parametrize(\"case,category,status\", [\n    (\"failure\", \"transient_http\", 503), (\"invalid-url\", \"invalid_url\", 200),\n    (\"malformed\", \"invalid_results\", 200),\n])\ndef test_classified_errors(case, category, status):\n    with pytest.raises(ClientError) as error:\n        run_case(case)\n    assert error.value.category == category\n    assert [a.status for a in error.value.trace] == [status]\n\n\n@pytest.mark.parametrize(\"url\", [\"file:///x\", \"/relative\", \"https://\",\n                                  \"https://user:password@example.com\", \"https://a.com:xyz\",\n                                  \"https://a.com/a b\", \"https://a.com\\\\b\"])\ndef test_invalid_urls(url):\n    with pytest.raises(ValueError, match=\"invalid_url\"):\n        validate_url(url)\n\n\ndef test_provider_request_contract():\n    def handler(request):\n        assert str(request.url) == \"https://api.tavily.com/search\"\n        assert request.method == \"POST\"\n        assert request.headers[\"Authorization\"] == \"Bearer test-key\"\n        assert request.headers[\"Accept\"] == \"application/json\"\n        assert json.loads(request.content) == {\n            \"query\": \"vector index\", \"max_results\": 2, \"search_depth\": \"basic\"}\n        return httpx.Response(200, json={\"results\": [\n            {\"title\": \" A \", \"url\": \"https://example.com/a\", \"content\": \" B \"}]})\n    with tavily_client(\"test-key\", transport=httpx.MockTransport(handler)) as client:\n        hits, trace = search(\"vector index\", HttpSearchProvider(client), 2)\n    assert hits == [SearchHit(\"A\", \"https://example.com/a\", \"B\")]\n    assert trace[0].status == 200\n",
      "highlight": [
        [
          79,
          84
        ]
      ],
      "goal": "Check optional provider normalization",
      "mentor": [
        "Have the test handler return a provider shaped result with extra whitespace. Inject the transport into the optional client and check normalized content and the trace."
      ],
      "check": "How is optional Tavily behavior verified without credentials?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:59"
    },
    {
      "id": 60,
      "title": "Script a single service failure",
      "phase": "Test and verify",
      "path": "tests/test_search.py",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom http_json_client.client import ClientError\n\nfrom web_search_tool.cli import main\nfrom web_search_tool.providers import HttpSearchProvider, fake_client, tavily_client\nfrom web_search_tool.search import SearchHit, search, validate_url\n\n\ndef run_case(case=\"ok\", query=\"vector index\", limit=5):\n    with fake_client(case) as client:\n        return search(query, HttpSearchProvider(client), limit)\n\n\ndef test_normalized_hits():\n    hits, trace = run_case(query=\" vector index \")\n    assert hits == [\n        SearchHit(\"Vector index overview\", \"https://docs.example/vector-index\",\n                  \"Fixture: an index organizes vectors for similarity search.\"),\n        SearchHit(\"Nearest neighbors\", \"https://research.example/nearest-neighbors\",\n                  \"Fixture: nearest-neighbor search retrieves similar vectors.\"),\n    ]\n    assert [(a.method, a.status, a.outcome) for a in trace] == [(\"POST\", 200, \"success\")]\n\n\n@pytest.mark.parametrize(\"query\", [\"\", \"  \", \"x\" * 401, None])\ndef test_invalid_query(query):\n    with pytest.raises(ClientError) as error:\n        search(query, None)\n    assert error.value.category == \"invalid_query\" and not error.value.trace\n\n\n@pytest.mark.parametrize(\"limit\", [0, 6, True, 2.5])\ndef test_invalid_limit(limit):\n    with pytest.raises(ClientError) as error:\n        search(\"vector index\", None, limit)\n    assert error.value.category == \"invalid_limit\" and not error.value.trace\n\n\ndef test_empty():\n    assert run_case(\"empty\")[0] == []\n    assert run_case(query=\"unknown\")[0] == []\n\n\ndef test_cap():\n    assert len(run_case(\"many\")[0]) == 5\n    assert len(run_case(\"many\", limit=2)[0]) == 2\n\n\n@pytest.mark.parametrize(\"case,category,status\", [\n    (\"failure\", \"transient_http\", 503), (\"invalid-url\", \"invalid_url\", 200),\n    (\"malformed\", \"invalid_results\", 200),\n])\ndef test_classified_errors(case, category, status):\n    with pytest.raises(ClientError) as error:\n        run_case(case)\n    assert error.value.category == category\n    assert [a.status for a in error.value.trace] == [status]\n\n\n@pytest.mark.parametrize(\"url\", [\"file:///x\", \"/relative\", \"https://\",\n                                  \"https://user:password@example.com\", \"https://a.com:xyz\",\n                                  \"https://a.com/a b\", \"https://a.com\\\\b\"])\ndef test_invalid_urls(url):\n    with pytest.raises(ValueError, match=\"invalid_url\"):\n        validate_url(url)\n\n\ndef test_provider_request_contract():\n    def handler(request):\n        assert str(request.url) == \"https://api.tavily.com/search\"\n        assert request.method == \"POST\"\n        assert request.headers[\"Authorization\"] == \"Bearer test-key\"\n        assert request.headers[\"Accept\"] == \"application/json\"\n        assert json.loads(request.content) == {\n            \"query\": \"vector index\", \"max_results\": 2, \"search_depth\": \"basic\"}\n        return httpx.Response(200, json={\"results\": [\n            {\"title\": \" A \", \"url\": \"https://example.com/a\", \"content\": \" B \"}]})\n    with tavily_client(\"test-key\", transport=httpx.MockTransport(handler)) as client:\n        hits, trace = search(\"vector index\", HttpSearchProvider(client), 2)\n    assert hits == [SearchHit(\"A\", \"https://example.com/a\", \"B\")]\n    assert trace[0].status == 200\n\n\ndef test_no_retry_or_fallback():\n    calls = []\n    def handler(request):\n        calls.append(request)\n        return httpx.Response(503, json={\"error\": \"test-key\"})\n",
      "highlight": [
        [
          87,
          91
        ]
      ],
      "goal": "Script a single service failure",
      "mentor": [
        "Create a request counter and a scripted service error to verify the HTTP adapter does not automatically retry the POST or silently switch from optional live selection."
      ],
      "check": "Why count actual requests?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:60"
    },
    {
      "id": 61,
      "title": "Verify no retry and sanitized error",
      "phase": "Test and verify",
      "path": "tests/test_search.py",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom http_json_client.client import ClientError\n\nfrom web_search_tool.cli import main\nfrom web_search_tool.providers import HttpSearchProvider, fake_client, tavily_client\nfrom web_search_tool.search import SearchHit, search, validate_url\n\n\ndef run_case(case=\"ok\", query=\"vector index\", limit=5):\n    with fake_client(case) as client:\n        return search(query, HttpSearchProvider(client), limit)\n\n\ndef test_normalized_hits():\n    hits, trace = run_case(query=\" vector index \")\n    assert hits == [\n        SearchHit(\"Vector index overview\", \"https://docs.example/vector-index\",\n                  \"Fixture: an index organizes vectors for similarity search.\"),\n        SearchHit(\"Nearest neighbors\", \"https://research.example/nearest-neighbors\",\n                  \"Fixture: nearest-neighbor search retrieves similar vectors.\"),\n    ]\n    assert [(a.method, a.status, a.outcome) for a in trace] == [(\"POST\", 200, \"success\")]\n\n\n@pytest.mark.parametrize(\"query\", [\"\", \"  \", \"x\" * 401, None])\ndef test_invalid_query(query):\n    with pytest.raises(ClientError) as error:\n        search(query, None)\n    assert error.value.category == \"invalid_query\" and not error.value.trace\n\n\n@pytest.mark.parametrize(\"limit\", [0, 6, True, 2.5])\ndef test_invalid_limit(limit):\n    with pytest.raises(ClientError) as error:\n        search(\"vector index\", None, limit)\n    assert error.value.category == \"invalid_limit\" and not error.value.trace\n\n\ndef test_empty():\n    assert run_case(\"empty\")[0] == []\n    assert run_case(query=\"unknown\")[0] == []\n\n\ndef test_cap():\n    assert len(run_case(\"many\")[0]) == 5\n    assert len(run_case(\"many\", limit=2)[0]) == 2\n\n\n@pytest.mark.parametrize(\"case,category,status\", [\n    (\"failure\", \"transient_http\", 503), (\"invalid-url\", \"invalid_url\", 200),\n    (\"malformed\", \"invalid_results\", 200),\n])\ndef test_classified_errors(case, category, status):\n    with pytest.raises(ClientError) as error:\n        run_case(case)\n    assert error.value.category == category\n    assert [a.status for a in error.value.trace] == [status]\n\n\n@pytest.mark.parametrize(\"url\", [\"file:///x\", \"/relative\", \"https://\",\n                                  \"https://user:password@example.com\", \"https://a.com:xyz\",\n                                  \"https://a.com/a b\", \"https://a.com\\\\b\"])\ndef test_invalid_urls(url):\n    with pytest.raises(ValueError, match=\"invalid_url\"):\n        validate_url(url)\n\n\ndef test_provider_request_contract():\n    def handler(request):\n        assert str(request.url) == \"https://api.tavily.com/search\"\n        assert request.method == \"POST\"\n        assert request.headers[\"Authorization\"] == \"Bearer test-key\"\n        assert request.headers[\"Accept\"] == \"application/json\"\n        assert json.loads(request.content) == {\n            \"query\": \"vector index\", \"max_results\": 2, \"search_depth\": \"basic\"}\n        return httpx.Response(200, json={\"results\": [\n            {\"title\": \" A \", \"url\": \"https://example.com/a\", \"content\": \" B \"}]})\n    with tavily_client(\"test-key\", transport=httpx.MockTransport(handler)) as client:\n        hits, trace = search(\"vector index\", HttpSearchProvider(client), 2)\n    assert hits == [SearchHit(\"A\", \"https://example.com/a\", \"B\")]\n    assert trace[0].status == 200\n\n\ndef test_no_retry_or_fallback():\n    calls = []\n    def handler(request):\n        calls.append(request)\n        return httpx.Response(503, json={\"error\": \"test-key\"})\n    with tavily_client(\"test-key\", transport=httpx.MockTransport(handler)) as client:\n        with pytest.raises(ClientError) as error:\n            search(\"vector index\", HttpSearchProvider(client))\n    assert len(calls) == 1 and error.value.category == \"transient_http\"\n    assert \"test-key\" not in str(error.value)\n",
      "highlight": [
        [
          92,
          96
        ]
      ],
      "goal": "Verify no retry and sanitized error",
      "mentor": [
        "Run the failing request using the optional client and the local test transport. Assert that only one request occurred and the error category excludes the test credential."
      ],
      "check": "What should happen when Tavily fails?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:61"
    },
    {
      "id": 62,
      "title": "Verify key requirements and the fake default",
      "phase": "Test and verify",
      "path": "tests/test_search.py",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom http_json_client.client import ClientError\n\nfrom web_search_tool.cli import main\nfrom web_search_tool.providers import HttpSearchProvider, fake_client, tavily_client\nfrom web_search_tool.search import SearchHit, search, validate_url\n\n\ndef run_case(case=\"ok\", query=\"vector index\", limit=5):\n    with fake_client(case) as client:\n        return search(query, HttpSearchProvider(client), limit)\n\n\ndef test_normalized_hits():\n    hits, trace = run_case(query=\" vector index \")\n    assert hits == [\n        SearchHit(\"Vector index overview\", \"https://docs.example/vector-index\",\n                  \"Fixture: an index organizes vectors for similarity search.\"),\n        SearchHit(\"Nearest neighbors\", \"https://research.example/nearest-neighbors\",\n                  \"Fixture: nearest-neighbor search retrieves similar vectors.\"),\n    ]\n    assert [(a.method, a.status, a.outcome) for a in trace] == [(\"POST\", 200, \"success\")]\n\n\n@pytest.mark.parametrize(\"query\", [\"\", \"  \", \"x\" * 401, None])\ndef test_invalid_query(query):\n    with pytest.raises(ClientError) as error:\n        search(query, None)\n    assert error.value.category == \"invalid_query\" and not error.value.trace\n\n\n@pytest.mark.parametrize(\"limit\", [0, 6, True, 2.5])\ndef test_invalid_limit(limit):\n    with pytest.raises(ClientError) as error:\n        search(\"vector index\", None, limit)\n    assert error.value.category == \"invalid_limit\" and not error.value.trace\n\n\ndef test_empty():\n    assert run_case(\"empty\")[0] == []\n    assert run_case(query=\"unknown\")[0] == []\n\n\ndef test_cap():\n    assert len(run_case(\"many\")[0]) == 5\n    assert len(run_case(\"many\", limit=2)[0]) == 2\n\n\n@pytest.mark.parametrize(\"case,category,status\", [\n    (\"failure\", \"transient_http\", 503), (\"invalid-url\", \"invalid_url\", 200),\n    (\"malformed\", \"invalid_results\", 200),\n])\ndef test_classified_errors(case, category, status):\n    with pytest.raises(ClientError) as error:\n        run_case(case)\n    assert error.value.category == category\n    assert [a.status for a in error.value.trace] == [status]\n\n\n@pytest.mark.parametrize(\"url\", [\"file:///x\", \"/relative\", \"https://\",\n                                  \"https://user:password@example.com\", \"https://a.com:xyz\",\n                                  \"https://a.com/a b\", \"https://a.com\\\\b\"])\ndef test_invalid_urls(url):\n    with pytest.raises(ValueError, match=\"invalid_url\"):\n        validate_url(url)\n\n\ndef test_provider_request_contract():\n    def handler(request):\n        assert str(request.url) == \"https://api.tavily.com/search\"\n        assert request.method == \"POST\"\n        assert request.headers[\"Authorization\"] == \"Bearer test-key\"\n        assert request.headers[\"Accept\"] == \"application/json\"\n        assert json.loads(request.content) == {\n            \"query\": \"vector index\", \"max_results\": 2, \"search_depth\": \"basic\"}\n        return httpx.Response(200, json={\"results\": [\n            {\"title\": \" A \", \"url\": \"https://example.com/a\", \"content\": \" B \"}]})\n    with tavily_client(\"test-key\", transport=httpx.MockTransport(handler)) as client:\n        hits, trace = search(\"vector index\", HttpSearchProvider(client), 2)\n    assert hits == [SearchHit(\"A\", \"https://example.com/a\", \"B\")]\n    assert trace[0].status == 200\n\n\ndef test_no_retry_or_fallback():\n    calls = []\n    def handler(request):\n        calls.append(request)\n        return httpx.Response(503, json={\"error\": \"test-key\"})\n    with tavily_client(\"test-key\", transport=httpx.MockTransport(handler)) as client:\n        with pytest.raises(ClientError) as error:\n            search(\"vector index\", HttpSearchProvider(client))\n    assert len(calls) == 1 and error.value.category == \"transient_http\"\n    assert \"test-key\" not in str(error.value)\n\n\ndef test_missing_key_and_fake_default(monkeypatch, capsys):\n    monkeypatch.delenv(\"TAVILY_API_KEY\", raising=False)\n    assert main([\"--provider\", \"tavily\"]) == 1\n    assert json.loads(capsys.readouterr().err)[\"error\"] == \"missing_or_invalid_key\"\n    monkeypatch.setenv(\"TAVILY_API_KEY\", \"test-key\")\n    assert main([]) == 0\n    output = capsys.readouterr().out\n    assert json.loads(output)[\"provider\"] == \"fake\" and \"test-key\" not in output\n",
      "highlight": [
        [
          99,
          106
        ]
      ],
      "goal": "Verify key requirements and the fake default",
      "mentor": [
        "Finally test the CLI without an environment key, then with a synthetic key. Explicit Tavily must fail without authorization while the ordinary command still uses the fake."
      ],
      "check": "Does setting a key activate live search automatically?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:62"
    },
    {
      "id": 63,
      "title": "Resolve dependencies",
      "phase": "Test and verify",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Resolve dependencies",
      "mentor": [
        "The implementation and tests are complete. Resolve the pinned requirements and sibling source projects into a dependency lock before installing the exact environment used by the lesson."
      ],
      "check": "What does uv.lock record?",
      "links": [],
      "command": "uv lock --python 3.12",
      "output": "Verified: resolved 15 packages.",
      "focus": null,
      "eventId": "step:63"
    },
    {
      "id": 64,
      "title": "Install the locked project",
      "phase": "Test and verify",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Install the locked project",
      "mentor": [
        "Install the exact resolved environment with the actual earlier HTTP client and source catalog. The locked installation ensures the tests exercise the specified dependency versions."
      ],
      "check": "What does the locked option require?",
      "links": [],
      "command": "uv sync --locked --python 3.12",
      "output": "Verified: installed web-search-tool and its pinned dependencies.",
      "focus": null,
      "eventId": "step:64"
    },
    {
      "id": 65,
      "title": "Search the invented sample",
      "phase": "Test and verify",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Search the invented sample",
      "mentor": [
        "Run the default fake provider against the documented vector index query. Inspect two normalized records and the provider label, alongside the successful HTTP attempt trace."
      ],
      "check": "What fields appear in each result?",
      "links": [],
      "command": "uv run --locked web-search --query \"vector index\"",
      "output": "{\n  \"provider\": \"fake\",\n  \"results\": [\n    {\n      \"title\": \"Vector index overview\",\n      \"url\": \"https://docs.example/vector-index\",\n      \"snippet\": \"Fixture: an index organizes vectors for similarity search.\"\n    },\n    {\n      \"title\": \"Nearest neighbors\",\n      \"url\": \"https://research.example/nearest-neighbors\",\n      \"snippet\": \"Fixture: nearest-neighbor search retrieves similar vectors.\"\n    }\n  ],\n  \"trace\": [\n    {\n      \"method\": \"POST\",\n      \"status\": 200,\n      \"elapsed_ms\": 0.871,\n      \"outcome\": \"success\"\n    }\n  ]\n}\nExit 0\nElapsed milliseconds vary.",
      "focus": null,
      "eventId": "step:65"
    },
    {
      "id": 66,
      "title": "Return an empty search",
      "phase": "Test and verify",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Return an empty search",
      "mentor": [
        "Choose the empty scenario next. The fake provider returns a successful response with an empty array, verifying that no results is different from a service failure."
      ],
      "check": "How should a caller handle no results?",
      "links": [],
      "command": "uv run --locked web-search --case empty",
      "output": "{\n  \"provider\": \"fake\",\n  \"results\": [],\n  \"trace\": [\n    {\n      \"method\": \"POST\",\n      \"status\": 200,\n      \"elapsed_ms\": 0.671,\n      \"outcome\": \"success\"\n    }\n  ]\n}\nExit 0\nElapsed milliseconds vary.",
      "focus": null,
      "eventId": "step:66"
    },
    {
      "id": 67,
      "title": "Enforce five results",
      "phase": "Test and verify",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Enforce five results",
      "mentor": [
        "Select the oversized fixture response and explicitly request five results. Observe that the application returns only the permitted prefix even though the local provider returns seven."
      ],
      "check": "What is the upper result limit?",
      "links": [],
      "command": "uv run --locked web-search --case many",
      "output": "{\n  \"provider\": \"fake\",\n  \"results\": [\n    {\n      \"title\": \"Vector index overview\",\n      \"url\": \"https://docs.example/vector-index\",\n      \"snippet\": \"Fixture: an index organizes vectors for similarity search.\"\n    },\n    {\n      \"title\": \"Nearest neighbors\",\n      \"url\": \"https://research.example/nearest-neighbors\",\n      \"snippet\": \"Fixture: nearest-neighbor search retrieves similar vectors.\"\n    },\n    {\n      \"title\": \"Fixture hit 3\",\n      \"url\": \"https://docs.example/hit-3\",\n      \"snippet\": \"Fixture: additional result.\"\n    },\n    {\n      \"title\": \"Fixture hit 4\",\n      \"url\": \"https://docs.example/hit-4\",\n      \"snippet\": \"Fixture: additional result.\"\n    },\n    {\n      \"title\": \"Fixture hit 5\",\n      \"url\": \"https://docs.example/hit-5\",\n      \"snippet\": \"Fixture: additional result.\"\n    }\n  ],\n  \"trace\": [\n    {\n      \"method\": \"POST\",\n      \"status\": 200,\n      \"elapsed_ms\": 0.64,\n      \"outcome\": \"success\"\n    }\n  ]\n}\nExit 0\nElapsed milliseconds vary.",
      "focus": null,
      "eventId": "step:67"
    },
    {
      "id": 68,
      "title": "Report unavailable service",
      "phase": "Test and verify",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Report unavailable service",
      "mentor": [
        "The fixture can simulate service failure without external calls. Select that scenario to inspect a single classified HTTP attempt and a nonzero process exit code."
      ],
      "check": "How many attempts occur for this POST?",
      "links": [],
      "command": "uv run --locked web-search --case failure",
      "output": "{\n  \"provider\": \"fake\",\n  \"error\": \"transient_http\",\n  \"trace\": [\n    {\n      \"method\": \"POST\",\n      \"status\": 503,\n      \"elapsed_ms\": 0.584,\n      \"outcome\": \"transient_http\"\n    }\n  ]\n}\nExit 1\nElapsed milliseconds vary.",
      "focus": null,
      "eventId": "step:68"
    },
    {
      "id": 69,
      "title": "Reject an unsupported URL",
      "phase": "Test and verify",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Reject an unsupported URL",
      "mentor": [
        "Now choose a response containing a file URL instead of an HTTP address. Observe the application validation error while the successful HTTP status remains in its trace."
      ],
      "check": "Why is an invalid URL not a transport failure?",
      "links": [],
      "command": "uv run --locked web-search --case invalid-url",
      "output": "{\n  \"provider\": \"fake\",\n  \"error\": \"invalid_url\",\n  \"trace\": [\n    {\n      \"method\": \"POST\",\n      \"status\": 200,\n      \"elapsed_ms\": 0.831,\n      \"outcome\": \"success\"\n    }\n  ]\n}\nExit 1\nElapsed milliseconds vary.",
      "focus": null,
      "eventId": "step:69"
    },
    {
      "id": 70,
      "title": "Reject malformed search records",
      "phase": "Test and verify",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Reject malformed search records",
      "mentor": [
        "Select the invalid response shape to verify that successful JSON decoding does not guarantee useful search results. The tool fails explicitly instead of silently dropping invalid records."
      ],
      "check": "Which category describes a wrong results shape?",
      "links": [],
      "command": "uv run --locked web-search --case malformed",
      "output": "{\n  \"provider\": \"fake\",\n  \"error\": \"invalid_results\",\n  \"trace\": [\n    {\n      \"method\": \"POST\",\n      \"status\": 200,\n      \"elapsed_ms\": 0.547,\n      \"outcome\": \"success\"\n    }\n  ]\n}\nExit 1\nElapsed milliseconds vary.",
      "focus": null,
      "eventId": "step:70"
    },
    {
      "id": 71,
      "title": "Reject a blank query",
      "phase": "Test and verify",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Reject a blank query",
      "mentor": [
        "Check the input boundary with an empty query. The tool rejects it before executing the provider fetch, so the classified report contains no HTTP attempts."
      ],
      "check": "Why is the trace empty here?",
      "links": [],
      "command": "uv run --locked web-search --query \"\"",
      "output": "{\n  \"provider\": \"fake\",\n  \"error\": \"invalid_query\",\n  \"trace\": []\n}\nExit 1\nElapsed milliseconds vary.",
      "focus": null,
      "eventId": "step:71"
    },
    {
      "id": 72,
      "title": "Execute the automated tests",
      "phase": "Test and verify",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Execute the automated tests",
      "mentor": [
        "Run the installed test suite to confirm normalized hits, limits, validation, actual HTTPX request construction, secret handling and provider separation. All checks operate without real credentials."
      ],
      "check": "How many parameterized and ordinary test cases passed?",
      "links": [],
      "command": "uv run --locked pytest -q",
      "output": "........................ [100%]\n24 passed (duration varies)",
      "focus": null,
      "eventId": "step:72"
    },
    {
      "id": 73,
      "title": "Inspect the completed source",
      "phase": "Test and verify",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the completed source",
      "mentor": [
        "The tests passed. List the package source files and confirm the provider contract, implementations and command entry point are present in the same source tree as replay."
      ],
      "check": "What does find with type f return?",
      "links": [],
      "command": "find src/web_search_tool -maxdepth 1 -type f",
      "output": "Expected (order may vary):\nsrc/web_search_tool/__init__.py\nsrc/web_search_tool/search.py\nsrc/web_search_tool/providers.py\nsrc/web_search_tool/cli.py",
      "focus": null,
      "eventId": "step:73"
    }
  ],
  "intro": {
    "id": 0,
    "title": "Introduction — build a web search tool",
    "phase": "Before you write code",
    "path": null,
    "snapshot": null,
    "highlight": [],
    "goal": "Build a provider-independent search function returning five or fewer consistent records or a classified error.",
    "mentor": [
      "Build a read-only search tool accepting a query and returning normalized title, URL and snippet records. Run deterministic invented search fixtures without a key, or explicitly configure the optional Tavily client. Validate inputs and selected URLs, cap results at five, preserve classified HTTP errors and never silently switch providers.",
      "Complete D01-M01 Basic LLM Application and D01-M23 HTTP and JSON API Client Fundamentals. Reuse the actual HTTP client and its D01-M22 dependency, Python 3.12, uv and Bash/Git Bash. A search provider retrieves candidate documents; a protocol specifies the fetch interface; normalization converts differing response data into a shared shape. HTTPX MockTransport handles requests locally. The fake provider only recognizes vector index, and its .example URLs and snippets are invented. Tavily is optional and requires a securely supplied environment key; live search may consume credits and was not exercised. Browser playback is not a live Python terminal."
    ],
    "check": "Why keep the search tool independent of the provider?",
    "links": [],
    "command": null,
    "output": null,
    "overview": {
      "headline": "Web Search Tool",
      "description": "Build a read-only search tool accepting a query and returning normalized title, URL and snippet records. Run deterministic invented search fixtures without a key, or explicitly configure the optional Tavily client. Validate inputs and selected URLs, cap results at five, preserve classified HTTP errors and never silently switch providers.",
      "flow": [
        {
          "label": "User query and limit",
          "detail": "Nonblank query; one to five results"
        },
        {
          "label": "Injected search provider",
          "detail": "Local fake by default; optional Tavily explicitly"
        },
        {
          "label": "Reused HTTP client",
          "detail": "POST JSON, actual status and attempt trace"
        },
        {
          "label": "Normalize and return",
          "detail": "Title, URL and snippet or classified error"
        }
      ],
      "examples": [
        {
          "request": "vector index",
          "status": "200",
          "body": "Two invented normalized fixture hits."
        },
        {
          "request": "Empty fixture",
          "status": "200",
          "body": "Successful empty results list."
        },
        {
          "request": "Service failure",
          "status": "503",
          "body": "Classified failure; no silent fallback."
        }
      ],
      "prerequisites": "Complete D01-M01 Basic LLM Application and D01-M23 HTTP and JSON API Client Fundamentals. Reuse the actual HTTP client and its D01-M22 dependency, Python 3.12, uv and Bash/Git Bash. A search provider retrieves candidate documents; a protocol specifies the fetch interface; normalization converts differing response data into a shared shape. HTTPX MockTransport handles requests locally. The fake provider only recognizes vector index, and its .example URLs and snippets are invented. Tavily is optional and requires a securely supplied environment key; live search may consume credits and was not exercised. Browser playback is not a live Python terminal.",
      "roadmap": [
        "Reuse the existing HTTP request and error contract.",
        "Define the shared provider interface and normalized response records.",
        "Validate input, URL syntax and maximum result count.",
        "Build deterministic fixtures and explicit optional provider selection.",
        "Test and compare normalized hits, empty results and classified failures."
      ],
      "concepts": [
        {
          "name": "Read-only search",
          "description": "Retrieves candidate results without editing the indexed documents."
        },
        {
          "name": "Provider interface",
          "description": "A common fetch contract allows independently configured implementations."
        },
        {
          "name": "Normalization",
          "description": "Convert provider-specific content fields into consistent typed snippets."
        },
        {
          "name": "URL validation",
          "description": "Check syntax constraints without visiting or trusting the URL."
        },
        {
          "name": "Fixture",
          "description": "Invented deterministic responses for offline testing."
        }
      ],
      "metadata": [
        [
          "Difficulty",
          "Beginner · AI 01 · D01-M03",
          "Learning-order position 7."
        ],
        [
          "Programming language",
          "Python 3.12",
          "Define typed results and provider contract."
        ],
        [
          "HTTP client",
          "HTTPX 0.28.1 + D01-M23",
          "Reuse existing JSON and error handling."
        ],
        [
          "Build tool",
          "uv 0.13.15 + setuptools 80.9.0",
          "Install pinned and local dependencies."
        ],
        [
          "API",
          "HTTP / JSON · optional Tavily",
          "Explicit read-only search endpoint."
        ],
        [
          "Testing",
          "pytest 8.3.5",
          "Verify fixture results and actual request contract."
        ],
        [
          "Tools",
          "Bash / Git Bash",
          "Run the local command and tests."
        ],
        [
          "Infrastructure",
          "Offline fixture by default",
          "No external credentials or live calls required."
        ]
      ]
    }
  },
  "result": {
    "id": 74,
    "title": "Your finished web search tool",
    "description": "Actual offline CLI example outputs with invented .example search hits. Attempt timing varies. The optional Tavily request contract is mock tested, not live tested.",
    "examples": [
      {
        "title": "Search the invented sample",
        "url": "uv run --locked web-search --query \"vector index\"",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\n  \"provider\": \"fake\",\n  \"results\": [\n    {\n      \"title\": \"Vector index overview\",\n      \"url\": \"https://docs.example/vector-index\",\n      \"snippet\": \"Fixture: an index organizes vectors for similarity search.\"\n    },\n    {\n      \"title\": \"Nearest neighbors\",\n      \"url\": \"https://research.example/nearest-neighbors\",\n      \"snippet\": \"Fixture: nearest-neighbor search retrieves similar vectors.\"\n    }\n  ],\n  \"trace\": [\n    {\n      \"method\": \"POST\",\n      \"status\": 200,\n      \"elapsed_ms\": 0.871,\n      \"outcome\": \"success\"\n    }\n  ]\n}",
        "bodyLabel": "stdout · local fixture",
        "step": 65
      },
      {
        "title": "Return an empty search",
        "url": "uv run --locked web-search --case empty",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\n  \"provider\": \"fake\",\n  \"results\": [],\n  \"trace\": [\n    {\n      \"method\": \"POST\",\n      \"status\": 200,\n      \"elapsed_ms\": 0.671,\n      \"outcome\": \"success\"\n    }\n  ]\n}",
        "bodyLabel": "stdout · local fixture",
        "step": 66
      },
      {
        "title": "Enforce five results",
        "url": "uv run --locked web-search --case many",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\n  \"provider\": \"fake\",\n  \"results\": [\n    {\n      \"title\": \"Vector index overview\",\n      \"url\": \"https://docs.example/vector-index\",\n      \"snippet\": \"Fixture: an index organizes vectors for similarity search.\"\n    },\n    {\n      \"title\": \"Nearest neighbors\",\n      \"url\": \"https://research.example/nearest-neighbors\",\n      \"snippet\": \"Fixture: nearest-neighbor search retrieves similar vectors.\"\n    },\n    {\n      \"title\": \"Fixture hit 3\",\n      \"url\": \"https://docs.example/hit-3\",\n      \"snippet\": \"Fixture: additional result.\"\n    },\n    {\n      \"title\": \"Fixture hit 4\",\n      \"url\": \"https://docs.example/hit-4\",\n      \"snippet\": \"Fixture: additional result.\"\n    },\n    {\n      \"title\": \"Fixture hit 5\",\n      \"url\": \"https://docs.example/hit-5\",\n      \"snippet\": \"Fixture: additional result.\"\n    }\n  ],\n  \"trace\": [\n    {\n      \"method\": \"POST\",\n      \"status\": 200,\n      \"elapsed_ms\": 0.64,\n      \"outcome\": \"success\"\n    }\n  ]\n}",
        "bodyLabel": "stdout · local fixture",
        "step": 67
      },
      {
        "title": "Report unavailable service",
        "url": "uv run --locked web-search --case failure",
        "method": "CLI",
        "status": "Exit 1",
        "body": "{\n  \"provider\": \"fake\",\n  \"error\": \"transient_http\",\n  \"trace\": [\n    {\n      \"method\": \"POST\",\n      \"status\": 503,\n      \"elapsed_ms\": 0.584,\n      \"outcome\": \"transient_http\"\n    }\n  ]\n}",
        "bodyLabel": "stderr · classified error",
        "step": 68
      },
      {
        "title": "Reject an unsupported URL",
        "url": "uv run --locked web-search --case invalid-url",
        "method": "CLI",
        "status": "Exit 1",
        "body": "{\n  \"provider\": \"fake\",\n  \"error\": \"invalid_url\",\n  \"trace\": [\n    {\n      \"method\": \"POST\",\n      \"status\": 200,\n      \"elapsed_ms\": 0.831,\n      \"outcome\": \"success\"\n    }\n  ]\n}",
        "bodyLabel": "stderr · classified error",
        "step": 69
      },
      {
        "title": "Reject malformed search records",
        "url": "uv run --locked web-search --case malformed",
        "method": "CLI",
        "status": "Exit 1",
        "body": "{\n  \"provider\": \"fake\",\n  \"error\": \"invalid_results\",\n  \"trace\": [\n    {\n      \"method\": \"POST\",\n      \"status\": 200,\n      \"elapsed_ms\": 0.547,\n      \"outcome\": \"success\"\n    }\n  ]\n}",
        "bodyLabel": "stderr · classified error",
        "step": 70
      },
      {
        "title": "Reject a blank query",
        "url": "uv run --locked web-search --query \"\"",
        "method": "CLI",
        "status": "Exit 1",
        "body": "{\n  \"provider\": \"fake\",\n  \"error\": \"invalid_query\",\n  \"trace\": []\n}",
        "bodyLabel": "stderr · classified error",
        "step": 71
      }
    ],
    "tests": {
      "command": "uv run --locked pytest -q",
      "total": 24,
      "failures": 0,
      "errors": 0,
      "result": "24 passed",
      "step": 72
    },
    "note": "All 24 pytest cases passed. Empty results are valid, provider errors remain explicit, and the fake is always the default. No paid service or credentials were used."
  },
  "review": {
    "id": 75,
    "title": "Learning and confidence checklist",
    "description": "Check only the abilities you can reproduce and explain; this is a self-assessment, not measured mastery.",
    "items": [
      {
        "id": "interface",
        "label": "I can define a stable provider fetch interface.",
        "step": 20
      },
      {
        "id": "hit",
        "label": "I can express a normalized search record.",
        "step": 19
      },
      {
        "id": "url",
        "label": "I can reject unsupported URL syntax without trusting the destination.",
        "step": 22
      },
      {
        "id": "shape",
        "label": "I can validate response data before constructing records.",
        "step": 23
      },
      {
        "id": "cap",
        "label": "I can enforce the requested result cap locally.",
        "step": 24
      },
      {
        "id": "query",
        "label": "I can reject invalid queries before fetching.",
        "step": 26
      },
      {
        "id": "trace",
        "label": "I can preserve HTTP traces on application errors.",
        "step": 27
      },
      {
        "id": "fixture",
        "label": "I can construct a deterministic local mock transport.",
        "step": 35
      },
      {
        "id": "reuse",
        "label": "I can reuse the earlier actual HTTP client.",
        "step": 36
      },
      {
        "id": "provider",
        "label": "I can require explicit selection and credentials for Tavily.",
        "step": 38
      },
      {
        "id": "cli",
        "label": "I can distinguish successful JSON output from classified failure.",
        "step": 44
      },
      {
        "id": "contract",
        "label": "I can test the optional request without live access.",
        "step": 58
      },
      {
        "id": "fallback",
        "label": "I can verify no automatic retry or fallback.",
        "step": 61
      },
      {
        "id": "tests",
        "label": "I can execute all automated tests.",
        "step": 72
      }
    ]
  }
};
