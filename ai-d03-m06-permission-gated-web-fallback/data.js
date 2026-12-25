globalThis.MINI_PROJECT = {
  "title": "Permission-Gated Web Search Fallback",
  "projectId": "ai-d03-m06-permission-gated-web-fallback",
  "stack": "Python 3.12 · LangChain · HTTPX · Tavily · pytest",
  "files": [
    "pyproject.toml",
    "src/web_fallback/__init__.py",
    "src/web_fallback/policy.py",
    "src/web_fallback/schema.py",
    "src/web_fallback/gate.py",
    "src/web_fallback/pipeline.py",
    "fixtures/routes.jsonl",
    "src/web_fallback/cli.py",
    "tests/test_fallback.py"
  ],
  "intro": {
    "id": 0,
    "title": "Introduction — permission before external research",
    "phase": "Before you write code",
    "path": null,
    "snapshot": null,
    "highlight": [],
    "goal": "Gate both external search paths, minimize outbound query data and return explicit evidence or refusal.",
    "mentor": [
      "Build a permission-gated evidence orchestrator that reuses the real Day 01 search tool, Day 03 router and bounded corrective retrieval. Both web recommendations and weak local evidence reach one fail-closed gate; only permitted sanitized original query text can reach a search provider. Prefer sufficient local evidence and keep direct tasks separate.",
      "Python 3.12, uv 0.13.15, D01-M03 web-search-tool, actual D03-M03 router, D03-M05 corrective retrieval and earlier packages. Uses actual local vector-store ranking on deterministic embeddings, scripted router/grade/rewrite responses and original fake or mocked real Tavily HTTP transport. No live Tavily or model inference executed; candidate relevance and original Day 02 comparison remain pending. The sanitizer is a limited ASCII teaching policy, not a complete private-data detector. This browser is a static guided replay."
    ],
    "check": "Why is a recommended web route not permission to make an external request?",
    "links": [],
    "command": null,
    "output": null,
    "overview": {
      "headline": "Permission-Gated Web Search Fallback",
      "description": "Build a permission-gated evidence orchestrator that reuses the real Day 01 search tool, Day 03 router and bounded corrective retrieval. Both web recommendations and weak local evidence reach one fail-closed gate; only permitted sanitized original query text can reach a search provider. Prefer sufficient local evidence and keep direct tasks separate.",
      "flow": [
        {
          "label": "Original question",
          "detail": "Actual router selects local, web or direct"
        },
        {
          "label": "Local correction or web route",
          "detail": "Sufficient local and direct skip search; weak local and web enter gate"
        },
        {
          "label": "Authorization + sanitization",
          "detail": "Default false; block unsafe queries before provider creation"
        },
        {
          "label": "Typed evidence or refusal",
          "detail": "Exact source tags and URLs, safe audit, bounded request"
        }
      ],
      "examples": [
        {
          "request": "vector index · ALLOW_WEB=false",
          "status": "refused",
          "body": "0 provider opens, 0 web requests."
        },
        {
          "request": "Which backup protects data from power outages? · ALLOW_WEB=false",
          "status": "weak local → refused",
          "body": "0 external requests."
        },
        {
          "request": "vector index + fictional email/phone · ALLOW_WEB=true",
          "status": "web evidence",
          "body": "Only vector index sent; 2 fixture URLs retained."
        }
      ],
      "prerequisites": "Python 3.12, uv 0.13.15, D01-M03 web-search-tool, actual D03-M03 router, D03-M05 corrective retrieval and earlier packages. Uses actual local vector-store ranking on deterministic embeddings, scripted router/grade/rewrite responses and original fake or mocked real Tavily HTTP transport. No live Tavily or model inference executed; candidate relevance and original Day 02 comparison remain pending. The sanitizer is a limited ASCII teaching policy, not a complete private-data detector. This browser is a static guided replay.",
      "roadmap": [
        "Install the actual earlier packages with pinned dependencies.",
        "Parse trusted permission and sanitize supported identifier formats.",
        "Define source-tagged evidence and one lazy provider gate.",
        "Integrate web and weak-local routing paths with a default refusal.",
        "Run the installed CLI through denied, permitted and direct/local cases.",
        "Verify actual zero-call and sanitized wire contracts."
      ],
      "concepts": [
        {
          "name": "Permission",
          "description": "Explicit caller-controlled Boolean, never a model guess."
        },
        {
          "name": "Fail closed",
          "description": "Deny if permission or required safety checks fail."
        },
        {
          "name": "Lazy factory",
          "description": "A function constructing a provider only when the gate allows it."
        },
        {
          "name": "Sanitization",
          "description": "Remove known formatted identifiers and reject unsupported or ambiguous syntax."
        },
        {
          "name": "Provenance",
          "description": "Local file/page or actual provider URL plus distinct source tag."
        },
        {
          "name": "Refusal",
          "description": "Explicit terminal result when permitted evidence is unavailable."
        },
        {
          "name": "Fixture",
          "description": "Scripted labels and mock HTTP; real network serialization, no live search."
        }
      ],
      "metadata": [
        [
          "Difficulty",
          "Intermediate · AI 03",
          "Permission-gated corrective RAG."
        ],
        [
          "Programming language",
          "Python 3.12",
          "Typed immutable evidence and policy."
        ],
        [
          "Framework",
          "LangChain via earlier packages; HTTPX 0.28.1",
          "Actual router, correction and provider transport."
        ],
        [
          "Build tool",
          "uv 0.13.15",
          "Locked local dependency graph."
        ],
        [
          "API/protocol",
          "Tavily HTTPS POST via D01-M03",
          "One authorized search call; fake default."
        ],
        [
          "Testing",
          "pytest 8.3.5 · MockTransport",
          "Provider and HTTP spies; both triggers and redacted wire payload."
        ],
        [
          "Infrastructure",
          "Optional Ollama / Tavily key",
          "Live provider and model verification pending."
        ]
      ]
    }
  },
  "steps": [
    {
      "id": 1,
      "title": "Locate the cloned repository",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Locate the cloned repository",
      "mentor": [
        "Our earlier components route requests, retrieve and grade local passages, and perform web searches independently. Begin in the repository to connect their actual installed interfaces safely."
      ],
      "check": "Why start from the existing repository?",
      "links": [],
      "command": "pwd",
      "output": "Expected: Mini-Projects repository directory.",
      "focus": null,
      "eventId": "step:1"
    },
    {
      "id": 2,
      "title": "Create the isolated fallback project",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the isolated fallback project",
      "mentor": [
        "Create an independently runnable component that mediates all possible external search paths. This project will enforce permission even when a model recommends the external web route."
      ],
      "check": "Does a model recommendation grant web permission?",
      "links": [
        1
      ],
      "command": "mkdir -p ai-d03-m06-permission-gated-web-fallback/project",
      "output": "Expected: new project directory.",
      "focus": null,
      "eventId": "step:2"
    },
    {
      "id": 3,
      "title": "Enter the runnable project",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Enter the runnable project",
      "mentor": [
        "Enter the new source project before writing metadata. The local dependency paths will be resolved relative to this directory, preserving the previous packages as separate installations."
      ],
      "check": "Where are local package references resolved?",
      "links": [
        2
      ],
      "command": "cd ai-d03-m06-permission-gated-web-fallback/project",
      "output": "Expected: working directory inside the new package.",
      "focus": null,
      "eventId": "step:3"
    },
    {
      "id": 4,
      "title": "Confirm Python version",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Confirm Python version",
      "mentor": [
        "The earlier agent components use Python 3.12, so confirm the runtime is compatible before creating the new package and its independent set of contract tests."
      ],
      "check": "Why match Python versions across packages?",
      "links": [
        3
      ],
      "command": "python --version",
      "output": "Python 3.12.16 (verified).",
      "focus": null,
      "eventId": "step:4"
    },
    {
      "id": 5,
      "title": "Confirm uv version",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Confirm uv version",
      "mentor": [
        "Use the established uv version to resolve and lock the existing dependencies. The isolated environment will support deterministic tests without requiring a local model daemon or network search."
      ],
      "check": "What does uv manage here?",
      "links": [
        4
      ],
      "command": "uv --version",
      "output": "uv 0.13.15 (verified).",
      "focus": null,
      "eventId": "step:5"
    },
    {
      "id": 6,
      "title": "Create source package directory",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create source package directory",
      "mentor": [
        "Create the new Python source directory before defining any modules. The permission gate and evidence orchestrator will expose importable functions that later graph nodes can use."
      ],
      "check": "Why use an importable package?",
      "links": [
        5
      ],
      "command": "mkdir -p src/web_fallback",
      "output": "Expected: source package directory.",
      "focus": null,
      "eventId": "step:6"
    },
    {
      "id": 7,
      "title": "Create fixture directory",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create fixture directory",
      "mentor": [
        "Create a separate folder for scripted router labels. Independent fixture scenarios will demonstrate direct web recommendations, blocked requests, strong local evidence and exhausted corrective retrieval without live inference."
      ],
      "check": "What does a router fixture provide?",
      "links": [
        6
      ],
      "command": "mkdir -p fixtures",
      "output": "Expected: fixture directory.",
      "focus": null,
      "eventId": "step:7"
    },
    {
      "id": 8,
      "title": "Create test directory",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create test directory",
      "mentor": [
        "We need tests that observe actual provider creation and HTTP requests, not just a claimed permission flag. Create a test directory for the integrated policy checks."
      ],
      "check": "Why spy on network requests?",
      "links": [
        7
      ],
      "command": "mkdir -p tests",
      "output": "Expected: test directory.",
      "focus": null,
      "eventId": "step:8"
    },
    {
      "id": 9,
      "title": "Create the package metadata",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the package metadata",
      "mentor": [
        "The project structure is ready. Create its metadata to declare actual prior package dependencies, install an independent command and pin the tools used for deterministic verification. "
      ],
      "check": "What is the role of pyproject.toml?",
      "links": [
        8
      ],
      "command": "touch pyproject.toml",
      "output": "Expected: empty pyproject.toml created.",
      "focus": null,
      "eventId": "file:pyproject.toml"
    },
    {
      "id": 10,
      "title": "Pin the established build backend",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n",
      "highlight": [
        [
          1,
          3
        ]
      ],
      "goal": "Pin the established build backend",
      "mentor": [
        "Use the same build backend as the previously implemented lessons. Pin the version to reduce installation differences and let uv install this package as a distinct distribution."
      ],
      "check": "Why use the same backend?",
      "links": [
        9
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:10"
    },
    {
      "id": 11,
      "title": "Define the fallback distribution",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"permission-gated-web-fallback\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\n",
      "highlight": [
        [
          5,
          8
        ]
      ],
      "goal": "Define the fallback distribution",
      "mentor": [
        "Name the new package independently of the original search tool and corrective retrieval package. Specify its interface version and match the established Python compatibility range."
      ],
      "check": "Does this replace web-search-tool?",
      "links": [
        10
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:11"
    },
    {
      "id": 12,
      "title": "Depend on the real prior agent components",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"permission-gated-web-fallback\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"adaptive-router==0.1.0\",\n    \"corrective-retrieval==0.1.0\",\n    \"local-retrieval==0.1.0\",\n    \"switchable-llm==0.1.0\",\n    \"web-search-tool==0.1.0\",\n    \"http-json-client==0.1.0\", \"httpx[socks]==0.28.1\",\n]\n",
      "highlight": [
        [
          9,
          16
        ]
      ],
      "goal": "Depend on the real prior agent components",
      "mentor": [
        "The router, corrective retrieval and web tool already exist. Declare them as genuine dependencies alongside the adapter, retrieval package and HTTP client for controlled transport tests."
      ],
      "check": "Which earlier package performs the external search?",
      "links": [
        11
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:12"
    },
    {
      "id": 13,
      "title": "Resolve actual earlier project locations",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"permission-gated-web-fallback\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"adaptive-router==0.1.0\",\n    \"corrective-retrieval==0.1.0\",\n    \"local-retrieval==0.1.0\",\n    \"switchable-llm==0.1.0\",\n    \"web-search-tool==0.1.0\",\n    \"http-json-client==0.1.0\", \"httpx[socks]==0.28.1\",\n]\n\n[tool.uv.sources]\nadaptive-router = {path = \"../../ai-d03-m03-adaptive-query-router/project\"}\ncorrective-retrieval = {path = \"../../ai-d03-m05-query-rewriter-corrective-retrieval/project\"}\nlocal-retrieval = {path = \"../../ai-d03-m02-local-embedding-retrieval/project\"}\nswitchable-llm = {path = \"../../ai-d03-m01-local-ollama-backend/project\"}\nweb-search-tool = {path = \"../../ai-d01-m03-web-search-tool/project\"}\nhttp-json-client = {path = \"../../ai-d01-m23-http-json-api-client/project\"}\n",
      "highlight": [
        [
          18,
          24
        ]
      ],
      "goal": "Resolve actual earlier project locations",
      "mentor": [
        "Point uv to the actual sibling project directories, not new copies. These paths make the installed fallback depend on the exact earlier source interfaces in the repository."
      ],
      "check": "Why depend on actual sibling source directories?",
      "links": [
        12
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:13"
    },
    {
      "id": 14,
      "title": "Register the CLI and automated test tools",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"permission-gated-web-fallback\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"adaptive-router==0.1.0\",\n    \"corrective-retrieval==0.1.0\",\n    \"local-retrieval==0.1.0\",\n    \"switchable-llm==0.1.0\",\n    \"web-search-tool==0.1.0\",\n    \"http-json-client==0.1.0\", \"httpx[socks]==0.28.1\",\n]\n\n[tool.uv.sources]\nadaptive-router = {path = \"../../ai-d03-m03-adaptive-query-router/project\"}\ncorrective-retrieval = {path = \"../../ai-d03-m05-query-rewriter-corrective-retrieval/project\"}\nlocal-retrieval = {path = \"../../ai-d03-m02-local-embedding-retrieval/project\"}\nswitchable-llm = {path = \"../../ai-d03-m01-local-ollama-backend/project\"}\nweb-search-tool = {path = \"../../ai-d01-m03-web-search-tool/project\"}\nhttp-json-client = {path = \"../../ai-d01-m23-http-json-api-client/project\"}\n\n[project.scripts]\nweb-fallback = \"web_fallback.cli:main\"\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]\n",
      "highlight": [
        [
          26,
          31
        ]
      ],
      "goal": "Register the CLI and automated test tools",
      "mentor": [
        "Configure the learner-facing command and source discovery. Install the pinned pytest runner with our metadata so the integrated contract checks can run in the locked environment."
      ],
      "check": "Which Python function does web-fallback execute?",
      "links": [
        13
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:14"
    },
    {
      "id": 15,
      "title": "Create the package initializer",
      "phase": "Package foundations",
      "path": "src/web_fallback/__init__.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the package initializer",
      "mentor": [
        "Now the distribution metadata can discover our source modules. Create a package initializer so code from later graph lessons can import the new fallback implementation directly. "
      ],
      "check": "How does Python recognize this source package?",
      "links": [
        14
      ],
      "command": "touch src/web_fallback/__init__.py",
      "output": "Expected: empty src/web_fallback/__init__.py created.",
      "focus": null,
      "eventId": "file:src/web_fallback/__init__.py"
    },
    {
      "id": 16,
      "title": "Expose the installed package version",
      "phase": "Package foundations",
      "path": "src/web_fallback/__init__.py",
      "snapshot": "__version__ = \"0.1.0\"\n",
      "highlight": [
        [
          1,
          1
        ]
      ],
      "goal": "Expose the installed package version",
      "mentor": [
        "The new distribution has a declared version. Expose that same version from the importable package to make it easier to verify installed interfaces during integration tests."
      ],
      "check": "Why expose the version from Python?",
      "links": [
        15
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:16"
    },
    {
      "id": 17,
      "title": "Create permission and sanitization rules",
      "phase": "Permission and query sanitization",
      "path": "src/web_fallback/policy.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create permission and sanitization rules",
      "mentor": [
        "Create a small policy module that treats missing web permission as false and sanitizes only the original query. It will not transmit local evidence or rewritten text. "
      ],
      "check": "What is data minimization in this project?",
      "links": [
        16
      ],
      "command": "touch src/web_fallback/policy.py",
      "output": "Expected: empty src/web_fallback/policy.py created.",
      "focus": null,
      "eventId": "file:src/web_fallback/policy.py"
    },
    {
      "id": 18,
      "title": "Declare strict opt-in configuration",
      "phase": "Permission and query sanitization",
      "path": "src/web_fallback/policy.py",
      "snapshot": "import re\nimport unicodedata\n\n\ndef parse_allow_web(value: str | None) -> bool:\n    if value is None:\n        return False\n    if value.strip().lower() not in {\"true\", \"false\"}:\n        raise ValueError(\"ALLOW_WEB must be true or false.\")\n",
      "highlight": [
        [
          1,
          9
        ]
      ],
      "goal": "Declare strict opt-in configuration",
      "mentor": [
        "Permission comes from configuration, not model output. Parse only the documented true and false values; missing configuration means no web access and ambiguous values are rejected."
      ],
      "check": "What does an unset ALLOW_WEB mean?",
      "links": [
        17
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:18"
    },
    {
      "id": 19,
      "title": "Return only a validated boolean",
      "phase": "Permission and query sanitization",
      "path": "src/web_fallback/policy.py",
      "snapshot": "import re\nimport unicodedata\n\n\ndef parse_allow_web(value: str | None) -> bool:\n    if value is None:\n        return False\n    if value.strip().lower() not in {\"true\", \"false\"}:\n        raise ValueError(\"ALLOW_WEB must be true or false.\")\n    return value.strip().lower() == \"true\"\n",
      "highlight": [
        [
          10,
          10
        ]
      ],
      "goal": "Return only a validated boolean",
      "mentor": [
        "The configuration parser has rejected every ambiguous input. Convert the accepted string into an actual Python boolean, avoiding the dangerous truthiness of a nonempty string like false."
      ],
      "check": "Why not use bool(value) for environment configuration?",
      "links": [
        18
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:19"
    },
    {
      "id": 20,
      "title": "Recognize explicit secrets and private identifiers",
      "phase": "Permission and query sanitization",
      "path": "src/web_fallback/policy.py",
      "snapshot": "import re\nimport unicodedata\n\n\ndef parse_allow_web(value: str | None) -> bool:\n    if value is None:\n        return False\n    if value.strip().lower() not in {\"true\", \"false\"}:\n        raise ValueError(\"ALLOW_WEB must be true or false.\")\n    return value.strip().lower() == \"true\"\n\nBLOCK_MARKERS = re.compile(\n    r\"\\b(?:password|passwd|passphrase|secret|token|api[ _-]?key|authorization|bearer|\"\n    r\"private[ _-]?key|ssn|social security|credit card|account number|medical record|\"\n    r\"passport|driver.?s licen[cs]e|date of birth|dob|patient|diagnosis|confidential|\"\n    r\"home address|private address|employee id|routing number)\\b\", re.I,\n)\n",
      "highlight": [
        [
          12,
          17
        ]
      ],
      "goal": "Recognize explicit secrets and private identifiers",
      "mentor": [
        "Some sensitive data is too ambiguous to redact reliably. Block queries containing credential or sensitive-record markers, rather than risk transmitting part of an unknown multiword value."
      ],
      "check": "Why block credential-labeled queries rather than guess the secret length?",
      "links": [
        19
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:20"
    },
    {
      "id": 21,
      "title": "Define deterministic redaction patterns",
      "phase": "Permission and query sanitization",
      "path": "src/web_fallback/policy.py",
      "snapshot": "import re\nimport unicodedata\n\n\ndef parse_allow_web(value: str | None) -> bool:\n    if value is None:\n        return False\n    if value.strip().lower() not in {\"true\", \"false\"}:\n        raise ValueError(\"ALLOW_WEB must be true or false.\")\n    return value.strip().lower() == \"true\"\n\nBLOCK_MARKERS = re.compile(\n    r\"\\b(?:password|passwd|passphrase|secret|token|api[ _-]?key|authorization|bearer|\"\n    r\"private[ _-]?key|ssn|social security|credit card|account number|medical record|\"\n    r\"passport|driver.?s licen[cs]e|date of birth|dob|patient|diagnosis|confidential|\"\n    r\"home address|private address|employee id|routing number)\\b\", re.I,\n)\n\nREDACTIONS = (\n    (r\"(?i)\\b(?:https?://|www\\.)\\S+\", \"url\"),\n    (r\"(?i)[a-z0-9._%+\\-]+@[a-z0-9.\\-]+\\.[a-z]{2,}\", \"email\"),\n    (r\"(?<!\\w)(?:\\+?1[ .-]?)?\\(?\\d{3}\\)?[ .-]?\\d{3}[ .-]?\\d{4}(?!\\w)\", \"phone\"),\n    (r\"(?<!\\w)(?:\\d{1,3}\\.){3}\\d{1,3}(?!\\w)\", \"ip\"),\n    (r\"(?<!\\w)\\d(?:[ -]?\\d){3,}(?!\\w)\", \"numeric_id\"),\n)\n",
      "highlight": [
        [
          19,
          25
        ]
      ],
      "goal": "Define deterministic redaction patterns",
      "mentor": [
        "Common formatted identifiers can be removed before a public search. Match email addresses, web links, telephone numbers, IP addresses and long digit runs without attempting to identify people."
      ],
      "check": "Are these patterns a complete personal-information detector?",
      "links": [
        20
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:21"
    },
    {
      "id": 22,
      "title": "Normalize and reject ambiguous input before redaction",
      "phase": "Permission and query sanitization",
      "path": "src/web_fallback/policy.py",
      "snapshot": "import re\nimport unicodedata\n\n\ndef parse_allow_web(value: str | None) -> bool:\n    if value is None:\n        return False\n    if value.strip().lower() not in {\"true\", \"false\"}:\n        raise ValueError(\"ALLOW_WEB must be true or false.\")\n    return value.strip().lower() == \"true\"\n\nBLOCK_MARKERS = re.compile(\n    r\"\\b(?:password|passwd|passphrase|secret|token|api[ _-]?key|authorization|bearer|\"\n    r\"private[ _-]?key|ssn|social security|credit card|account number|medical record|\"\n    r\"passport|driver.?s licen[cs]e|date of birth|dob|patient|diagnosis|confidential|\"\n    r\"home address|private address|employee id|routing number)\\b\", re.I,\n)\n\nREDACTIONS = (\n    (r\"(?i)\\b(?:https?://|www\\.)\\S+\", \"url\"),\n    (r\"(?i)[a-z0-9._%+\\-]+@[a-z0-9.\\-]+\\.[a-z]{2,}\", \"email\"),\n    (r\"(?<!\\w)(?:\\+?1[ .-]?)?\\(?\\d{3}\\)?[ .-]?\\d{3}[ .-]?\\d{4}(?!\\w)\", \"phone\"),\n    (r\"(?<!\\w)(?:\\d{1,3}\\.){3}\\d{1,3}(?!\\w)\", \"ip\"),\n    (r\"(?<!\\w)\\d(?:[ -]?\\d){3,}(?!\\w)\", \"numeric_id\"),\n)\n\ndef sanitize_query(original: str) -> tuple[str, tuple[str, ...]]:\n    if not isinstance(original, str) or not original.strip() or len(original) > 4000:\n        raise ValueError(\"invalid_query\")\n    value = unicodedata.normalize(\"NFKC\", original)\n    if not value.isascii() or any(unicodedata.category(c).startswith(\"C\") for c in value):\n        raise ValueError(\"unsafe_query\")\n",
      "highlight": [
        [
          27,
          32
        ]
      ],
      "goal": "Normalize and reject ambiguous input before redaction",
      "mentor": [
        "Before applying the patterns, reject unsupported formats and control characters. Normalize compatibility characters first so full-width credentials and identifiers cannot bypass the simple ASCII policy."
      ],
      "check": "Why reject unsupported Unicode instead of asserting universal redaction?",
      "links": [
        21
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:22"
    },
    {
      "id": 23,
      "title": "Block risky markers and redact recognized values",
      "phase": "Permission and query sanitization",
      "path": "src/web_fallback/policy.py",
      "snapshot": "import re\nimport unicodedata\n\n\ndef parse_allow_web(value: str | None) -> bool:\n    if value is None:\n        return False\n    if value.strip().lower() not in {\"true\", \"false\"}:\n        raise ValueError(\"ALLOW_WEB must be true or false.\")\n    return value.strip().lower() == \"true\"\n\nBLOCK_MARKERS = re.compile(\n    r\"\\b(?:password|passwd|passphrase|secret|token|api[ _-]?key|authorization|bearer|\"\n    r\"private[ _-]?key|ssn|social security|credit card|account number|medical record|\"\n    r\"passport|driver.?s licen[cs]e|date of birth|dob|patient|diagnosis|confidential|\"\n    r\"home address|private address|employee id|routing number)\\b\", re.I,\n)\n\nREDACTIONS = (\n    (r\"(?i)\\b(?:https?://|www\\.)\\S+\", \"url\"),\n    (r\"(?i)[a-z0-9._%+\\-]+@[a-z0-9.\\-]+\\.[a-z]{2,}\", \"email\"),\n    (r\"(?<!\\w)(?:\\+?1[ .-]?)?\\(?\\d{3}\\)?[ .-]?\\d{3}[ .-]?\\d{4}(?!\\w)\", \"phone\"),\n    (r\"(?<!\\w)(?:\\d{1,3}\\.){3}\\d{1,3}(?!\\w)\", \"ip\"),\n    (r\"(?<!\\w)\\d(?:[ -]?\\d){3,}(?!\\w)\", \"numeric_id\"),\n)\n\ndef sanitize_query(original: str) -> tuple[str, tuple[str, ...]]:\n    if not isinstance(original, str) or not original.strip() or len(original) > 4000:\n        raise ValueError(\"invalid_query\")\n    value = unicodedata.normalize(\"NFKC\", original)\n    if not value.isascii() or any(unicodedata.category(c).startswith(\"C\") for c in value):\n        raise ValueError(\"unsafe_query\")\n    if BLOCK_MARKERS.search(value):\n        raise ValueError(\"unsafe_query\")\n    kinds = []\n    for pattern, kind in REDACTIONS:\n        value, count = re.subn(pattern, \" \", value)\n        if count:\n            kinds.append(kind)\n",
      "highlight": [
        [
          33,
          39
        ]
      ],
      "goal": "Block risky markers and redact recognized values",
      "mentor": [
        "Check for explicit sensitive labels before replacing known formatted identifiers with spaces. Record only the categories removed; never store original redacted values in the web audit."
      ],
      "check": "Why record redaction categories instead of exact matches?",
      "links": [
        22
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:23"
    },
    {
      "id": 24,
      "title": "Require usable public search terms after sanitization",
      "phase": "Permission and query sanitization",
      "path": "src/web_fallback/policy.py",
      "snapshot": "import re\nimport unicodedata\n\n\ndef parse_allow_web(value: str | None) -> bool:\n    if value is None:\n        return False\n    if value.strip().lower() not in {\"true\", \"false\"}:\n        raise ValueError(\"ALLOW_WEB must be true or false.\")\n    return value.strip().lower() == \"true\"\n\nBLOCK_MARKERS = re.compile(\n    r\"\\b(?:password|passwd|passphrase|secret|token|api[ _-]?key|authorization|bearer|\"\n    r\"private[ _-]?key|ssn|social security|credit card|account number|medical record|\"\n    r\"passport|driver.?s licen[cs]e|date of birth|dob|patient|diagnosis|confidential|\"\n    r\"home address|private address|employee id|routing number)\\b\", re.I,\n)\n\nREDACTIONS = (\n    (r\"(?i)\\b(?:https?://|www\\.)\\S+\", \"url\"),\n    (r\"(?i)[a-z0-9._%+\\-]+@[a-z0-9.\\-]+\\.[a-z]{2,}\", \"email\"),\n    (r\"(?<!\\w)(?:\\+?1[ .-]?)?\\(?\\d{3}\\)?[ .-]?\\d{3}[ .-]?\\d{4}(?!\\w)\", \"phone\"),\n    (r\"(?<!\\w)(?:\\d{1,3}\\.){3}\\d{1,3}(?!\\w)\", \"ip\"),\n    (r\"(?<!\\w)\\d(?:[ -]?\\d){3,}(?!\\w)\", \"numeric_id\"),\n)\n\ndef sanitize_query(original: str) -> tuple[str, tuple[str, ...]]:\n    if not isinstance(original, str) or not original.strip() or len(original) > 4000:\n        raise ValueError(\"invalid_query\")\n    value = unicodedata.normalize(\"NFKC\", original)\n    if not value.isascii() or any(unicodedata.category(c).startswith(\"C\") for c in value):\n        raise ValueError(\"unsafe_query\")\n    if BLOCK_MARKERS.search(value):\n        raise ValueError(\"unsafe_query\")\n    kinds = []\n    for pattern, kind in REDACTIONS:\n        value, count = re.subn(pattern, \" \", value)\n        if count:\n            kinds.append(kind)\n    value = \" \".join(value.split()).strip(\" ,;.-\")\n    if not value or len(value) > 400 or not re.fullmatch(r\"[A-Za-z0-9 .,?!'()_-]+\", value):\n        raise ValueError(\"unsafe_query\")\n    if not re.search(r\"[A-Za-z]{2,}\", value) or re.search(r\"[A-Za-z0-9_-]{24,}\", value):\n        raise ValueError(\"unsafe_query\")\n    return value, tuple(kinds)\n",
      "highlight": [
        [
          40,
          45
        ]
      ],
      "goal": "Require usable public search terms after sanitization",
      "mentor": [
        "After redaction, normalize whitespace and conservatively reject residual risky syntax such as paths, usernames or encoded strings. Ensure the remaining query satisfies the actual search tool size limit."
      ],
      "check": "What if redaction leaves no meaningful public terms?",
      "links": [
        23
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:24"
    },
    {
      "id": 25,
      "title": "Create source-tagged evidence and terminal state",
      "phase": "Evidence and guarded search",
      "path": "src/web_fallback/schema.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create source-tagged evidence and terminal state",
      "mentor": [
        "Create immutable records that distinguish local and external evidence. Real source identifiers and returned URLs remain inspectable, while the result makes refusal and external attempts explicit. "
      ],
      "check": "Why tag evidence by source type?",
      "links": [
        24
      ],
      "command": "touch src/web_fallback/schema.py",
      "output": "Expected: empty src/web_fallback/schema.py created.",
      "focus": null,
      "eventId": "file:src/web_fallback/schema.py"
    },
    {
      "id": 26,
      "title": "Import immutable data contracts and the direct-task type",
      "phase": "Evidence and guarded search",
      "path": "src/web_fallback/schema.py",
      "snapshot": "from dataclasses import dataclass\nfrom typing import Literal\n\nfrom adaptive_router.schema import DirectTask\n",
      "highlight": [
        [
          1,
          4
        ]
      ],
      "goal": "Import immutable data contracts and the direct-task type",
      "mentor": [
        "Use frozen Python dataclasses for state rather than generating unlabeled dictionaries. Reuse the router direct-task record so source-free transformations remain distinct from factual evidence retrieval."
      ],
      "check": "What is a frozen dataclass?",
      "links": [
        25
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:26"
    },
    {
      "id": 27,
      "title": "Define explicit local and web evidence metadata",
      "phase": "Evidence and guarded search",
      "path": "src/web_fallback/schema.py",
      "snapshot": "from dataclasses import dataclass\nfrom typing import Literal\n\nfrom adaptive_router.schema import DirectTask\n\n@dataclass(frozen=True)\nclass Evidence:\n    id: str\n    source_type: Literal[\"local\", \"web\"]\n    text: str\n    url: str | None = None\n    title: str | None = None\n    file: str | None = None\n",
      "highlight": [
        [
          6,
          13
        ]
      ],
      "goal": "Define explicit local and web evidence metadata",
      "mentor": [
        "Define a shared source record with a unique identifier, source type and exact text. Web sources retain their provided URLs and titles; local sources retain file and page."
      ],
      "check": "Do local PDF passages need a web URL?",
      "links": [
        26
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:27"
    },
    {
      "id": 28,
      "title": "Keep original local numeric metadata and separate HTTP audit",
      "phase": "Evidence and guarded search",
      "path": "src/web_fallback/schema.py",
      "snapshot": "from dataclasses import dataclass\nfrom typing import Literal\n\nfrom adaptive_router.schema import DirectTask\n\n@dataclass(frozen=True)\nclass Evidence:\n    id: str\n    source_type: Literal[\"local\", \"web\"]\n    text: str\n    url: str | None = None\n    title: str | None = None\n    file: str | None = None\n    page: int | None = None\n    score: float | None = None\n\n\n@dataclass(frozen=True)\nclass SearchAttempt:\n    method: str\n    status: int | None\n    outcome: str\n",
      "highlight": [
        [
          14,
          22
        ]
      ],
      "goal": "Keep original local numeric metadata and separate HTTP audit",
      "mentor": [
        "Preserve local page and score separately from web metadata. For HTTP attempts retain only the method, status and controlled outcome, excluding durations to make replay examples reproducible."
      ],
      "check": "Why omit elapsed duration from replay state?",
      "links": [
        27
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:28"
    },
    {
      "id": 29,
      "title": "Define a complete explicit fallback result",
      "phase": "Evidence and guarded search",
      "path": "src/web_fallback/schema.py",
      "snapshot": "from dataclasses import dataclass\nfrom typing import Literal\n\nfrom adaptive_router.schema import DirectTask\n\n@dataclass(frozen=True)\nclass Evidence:\n    id: str\n    source_type: Literal[\"local\", \"web\"]\n    text: str\n    url: str | None = None\n    title: str | None = None\n    file: str | None = None\n    page: int | None = None\n    score: float | None = None\n\n\n@dataclass(frozen=True)\nclass SearchAttempt:\n    method: str\n    status: int | None\n    outcome: str\n\n@dataclass(frozen=True)\nclass FallbackState:\n    route: str\n    routing_reason: str\n    web_allowed: bool\n    status: Literal[\"local_evidence\", \"web_evidence\", \"direct\", \"refused\"]\n    reason: str\n    direct_task: DirectTask | None = None\n",
      "highlight": [
        [
          24,
          31
        ]
      ],
      "goal": "Define a complete explicit fallback result",
      "mentor": [
        "Return one structured result describing route choice, permission, outcome and reason. Keep local evidence separate even when a permitted web search is used or the operation refuses."
      ],
      "check": "Can refused state masquerade as a grounded answer?",
      "links": [
        28
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:29"
    },
    {
      "id": 30,
      "title": "Record both evidence paths and actual web attempt counts",
      "phase": "Evidence and guarded search",
      "path": "src/web_fallback/schema.py",
      "snapshot": "from dataclasses import dataclass\nfrom typing import Literal\n\nfrom adaptive_router.schema import DirectTask\n\n@dataclass(frozen=True)\nclass Evidence:\n    id: str\n    source_type: Literal[\"local\", \"web\"]\n    text: str\n    url: str | None = None\n    title: str | None = None\n    file: str | None = None\n    page: int | None = None\n    score: float | None = None\n\n\n@dataclass(frozen=True)\nclass SearchAttempt:\n    method: str\n    status: int | None\n    outcome: str\n\n@dataclass(frozen=True)\nclass FallbackState:\n    route: str\n    routing_reason: str\n    web_allowed: bool\n    status: Literal[\"local_evidence\", \"web_evidence\", \"direct\", \"refused\"]\n    reason: str\n    direct_task: DirectTask | None = None\n    local_status: str | None = None\n    local_reason: str | None = None\n    local_evidence: tuple[Evidence, ...] = ()\n    web_evidence: tuple[Evidence, ...] = ()\n    search_query: str | None = None\n    redactions: tuple[str, ...] = ()\n    web_calls: int = 0\n    http_attempts: tuple[SearchAttempt, ...] = ()\n",
      "highlight": [
        [
          32,
          39
        ]
      ],
      "goal": "Record both evidence paths and actual web attempt counts",
      "mentor": [
        "The terminal result also preserves local correction status, selected evidence and public query audit. These fields distinguish requests blocked before search from permitted empty or failed searches."
      ],
      "check": "Are web snippets automatically trusted as relevant facts?",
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
      "title": "Create the single guarded search boundary",
      "phase": "Evidence and guarded search",
      "path": "src/web_fallback/gate.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the single guarded search boundary",
      "mentor": [
        "Create the only search boundary used by this orchestrator. It must deny disabled requests before opening a provider or reading a key, and sanitize before either operation. "
      ],
      "check": "Why pass a provider factory instead of a constructed provider?",
      "links": [
        30
      ],
      "command": "touch src/web_fallback/gate.py",
      "output": "Expected: empty src/web_fallback/gate.py created.",
      "focus": null,
      "eventId": "file:src/web_fallback/gate.py"
    },
    {
      "id": 32,
      "title": "Import the real earlier web search function",
      "phase": "Evidence and guarded search",
      "path": "src/web_fallback/gate.py",
      "snapshot": "from collections.abc import Callable\nfrom contextlib import AbstractContextManager\nfrom dataclasses import replace\n\nfrom http_json_client.client import ClientError\nfrom web_search_tool.search import SearchProvider, search\nfrom .policy import sanitize_query\nfrom .schema import Evidence, FallbackState, SearchAttempt\n",
      "highlight": [
        [
          1,
          8
        ]
      ],
      "goal": "Import the real earlier web search function",
      "mentor": [
        "Reuse the actual D01 search tool, normalized provider protocol and controlled client errors. A context manager will ensure any permitted HTTP client is closed after the request."
      ],
      "check": "What is the difference between a getter and a lazy provider factory?",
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
      "title": "Apply the mandatory authorization check before provider creation",
      "phase": "Evidence and guarded search",
      "path": "src/web_fallback/gate.py",
      "snapshot": "from collections.abc import Callable\nfrom contextlib import AbstractContextManager\nfrom dataclasses import replace\n\nfrom http_json_client.client import ClientError\nfrom web_search_tool.search import SearchProvider, search\nfrom .policy import sanitize_query\nfrom .schema import Evidence, FallbackState, SearchAttempt\n\nProviderFactory = Callable[[], AbstractContextManager[SearchProvider]]\n\n\ndef guarded_search(question: str, state: FallbackState, open_search: ProviderFactory) -> FallbackState:\n    if state.web_allowed is not True:\n        return replace(state, status=\"refused\", reason=\"web_permission_required\")\n",
      "highlight": [
        [
          10,
          15
        ]
      ],
      "goal": "Apply the mandatory authorization check before provider creation",
      "mentor": [
        "The same boundary receives every web path. Check the trusted state flag strictly against Python true before sanitizing the query, calling a search function or opening a client."
      ],
      "check": "What happens if a route says web but permission is false?",
      "links": [
        32
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:33"
    },
    {
      "id": 34,
      "title": "Sanitize the original query before any outward request",
      "phase": "Evidence and guarded search",
      "path": "src/web_fallback/gate.py",
      "snapshot": "from collections.abc import Callable\nfrom contextlib import AbstractContextManager\nfrom dataclasses import replace\n\nfrom http_json_client.client import ClientError\nfrom web_search_tool.search import SearchProvider, search\nfrom .policy import sanitize_query\nfrom .schema import Evidence, FallbackState, SearchAttempt\n\nProviderFactory = Callable[[], AbstractContextManager[SearchProvider]]\n\n\ndef guarded_search(question: str, state: FallbackState, open_search: ProviderFactory) -> FallbackState:\n    if state.web_allowed is not True:\n        return replace(state, status=\"refused\", reason=\"web_permission_required\")\n    try:\n        query, redactions = sanitize_query(question)\n    except ValueError:\n        return replace(state, status=\"refused\", reason=\"unsafe_search_query\")\n    state = replace(state, search_query=query, redactions=redactions)\n",
      "highlight": [
        [
          16,
          20
        ]
      ],
      "goal": "Sanitize the original query before any outward request",
      "mentor": [
        "Only explicit authorization reaches the sanitizer. Reject unsupported or sensitive content with a generic refusal reason, avoiding raw query or secret logging in the returned external audit."
      ],
      "check": "Does the gate send the corrective rewritten query?",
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
      "title": "Open the provider only after both security checks pass",
      "phase": "Evidence and guarded search",
      "path": "src/web_fallback/gate.py",
      "snapshot": "from collections.abc import Callable\nfrom contextlib import AbstractContextManager\nfrom dataclasses import replace\n\nfrom http_json_client.client import ClientError\nfrom web_search_tool.search import SearchProvider, search\nfrom .policy import sanitize_query\nfrom .schema import Evidence, FallbackState, SearchAttempt\n\nProviderFactory = Callable[[], AbstractContextManager[SearchProvider]]\n\n\ndef guarded_search(question: str, state: FallbackState, open_search: ProviderFactory) -> FallbackState:\n    if state.web_allowed is not True:\n        return replace(state, status=\"refused\", reason=\"web_permission_required\")\n    try:\n        query, redactions = sanitize_query(question)\n    except ValueError:\n        return replace(state, status=\"refused\", reason=\"unsafe_search_query\")\n    state = replace(state, search_query=query, redactions=redactions)\n    calls = 0\n    try:\n        with open_search() as provider:\n            calls += 1\n            hits, trace = search(query, provider, limit=5)\n    except ClientError as error:\n        attempts = tuple(SearchAttempt(a.method, a.status, a.outcome) for a in error.trace)\n        return replace(state, status=\"refused\", reason=\"search_\" + error.category, web_calls=calls, http_attempts=attempts)\n",
      "highlight": [
        [
          21,
          28
        ]
      ],
      "goal": "Open the provider only after both security checks pass",
      "mentor": [
        "Authorization and sanitization are complete. Now open the lazy provider inside a context manager and call the previous search function once, bounding result count to five."
      ],
      "check": "Does the existing POST search retry after an HTTP failure?",
      "links": [
        34
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:35"
    },
    {
      "id": 36,
      "title": "Keep exact returned web URLs and distinct source identifiers",
      "phase": "Evidence and guarded search",
      "path": "src/web_fallback/gate.py",
      "snapshot": "from collections.abc import Callable\nfrom contextlib import AbstractContextManager\nfrom dataclasses import replace\n\nfrom http_json_client.client import ClientError\nfrom web_search_tool.search import SearchProvider, search\nfrom .policy import sanitize_query\nfrom .schema import Evidence, FallbackState, SearchAttempt\n\nProviderFactory = Callable[[], AbstractContextManager[SearchProvider]]\n\n\ndef guarded_search(question: str, state: FallbackState, open_search: ProviderFactory) -> FallbackState:\n    if state.web_allowed is not True:\n        return replace(state, status=\"refused\", reason=\"web_permission_required\")\n    try:\n        query, redactions = sanitize_query(question)\n    except ValueError:\n        return replace(state, status=\"refused\", reason=\"unsafe_search_query\")\n    state = replace(state, search_query=query, redactions=redactions)\n    calls = 0\n    try:\n        with open_search() as provider:\n            calls += 1\n            hits, trace = search(query, provider, limit=5)\n    except ClientError as error:\n        attempts = tuple(SearchAttempt(a.method, a.status, a.outcome) for a in error.trace)\n        return replace(state, status=\"refused\", reason=\"search_\" + error.category, web_calls=calls, http_attempts=attempts)\n    attempts = tuple(SearchAttempt(a.method, a.status, a.outcome) for a in trace)\n    evidence, seen = [], set()\n    for hit in hits:\n        if hit.url not in seen:\n            seen.add(hit.url)\n            evidence.append(Evidence(f\"W{len(evidence) + 1}\", \"web\", hit.snippet, url=hit.url, title=hit.title))\n",
      "highlight": [
        [
          29,
          34
        ]
      ],
      "goal": "Keep exact returned web URLs and distinct source identifiers",
      "mentor": [
        "Convert normalized SearchHit records into candidate evidence, preserving the actual title, snippet and URL. Deduplicate exact URL matches instead of inflating the number of independent sources."
      ],
      "check": "Why preserve the actual provider URL rather than fabricate a citation?",
      "links": [
        35
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:36"
    },
    {
      "id": 37,
      "title": "Refuse empty permitted searches and expose tagged candidates",
      "phase": "Evidence and guarded search",
      "path": "src/web_fallback/gate.py",
      "snapshot": "from collections.abc import Callable\nfrom contextlib import AbstractContextManager\nfrom dataclasses import replace\n\nfrom http_json_client.client import ClientError\nfrom web_search_tool.search import SearchProvider, search\nfrom .policy import sanitize_query\nfrom .schema import Evidence, FallbackState, SearchAttempt\n\nProviderFactory = Callable[[], AbstractContextManager[SearchProvider]]\n\n\ndef guarded_search(question: str, state: FallbackState, open_search: ProviderFactory) -> FallbackState:\n    if state.web_allowed is not True:\n        return replace(state, status=\"refused\", reason=\"web_permission_required\")\n    try:\n        query, redactions = sanitize_query(question)\n    except ValueError:\n        return replace(state, status=\"refused\", reason=\"unsafe_search_query\")\n    state = replace(state, search_query=query, redactions=redactions)\n    calls = 0\n    try:\n        with open_search() as provider:\n            calls += 1\n            hits, trace = search(query, provider, limit=5)\n    except ClientError as error:\n        attempts = tuple(SearchAttempt(a.method, a.status, a.outcome) for a in error.trace)\n        return replace(state, status=\"refused\", reason=\"search_\" + error.category, web_calls=calls, http_attempts=attempts)\n    attempts = tuple(SearchAttempt(a.method, a.status, a.outcome) for a in trace)\n    evidence, seen = [], set()\n    for hit in hits:\n        if hit.url not in seen:\n            seen.add(hit.url)\n            evidence.append(Evidence(f\"W{len(evidence) + 1}\", \"web\", hit.snippet, url=hit.url, title=hit.title))\n    state = replace(state, web_calls=calls, http_attempts=attempts, web_evidence=tuple(evidence))\n    if not evidence:\n        return replace(state, status=\"refused\", reason=\"no_web_evidence\")\n    return replace(state, status=\"web_evidence\", reason=\"permitted_web_candidates\")\n",
      "highlight": [
        [
          35,
          38
        ]
      ],
      "goal": "Refuse empty permitted searches and expose tagged candidates",
      "mentor": [
        "Permission does not guarantee useful results. If the search returns no normalized candidates, refuse explicitly; otherwise return the tagged evidence for future verification, not a generated answer."
      ],
      "check": "Does web_evidence mean that every snippet is accurate?",
      "links": [
        36
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:37"
    },
    {
      "id": 38,
      "title": "Create the route and fallback orchestrator",
      "phase": "Route and fallback orchestration",
      "path": "src/web_fallback/pipeline.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the route and fallback orchestrator",
      "mentor": [
        "The guarded search function is ready. Compose it with actual upstream routing and local corrective retrieval, preserving the direct route and allowing only the two designated fallback triggers. "
      ],
      "check": "Which paths can request web search?",
      "links": [
        37
      ],
      "command": "touch src/web_fallback/pipeline.py",
      "output": "Expected: empty src/web_fallback/pipeline.py created.",
      "focus": null,
      "eventId": "file:src/web_fallback/pipeline.py"
    },
    {
      "id": 39,
      "title": "Import actual upstream route and correction state contracts",
      "phase": "Route and fallback orchestration",
      "path": "src/web_fallback/pipeline.py",
      "snapshot": "from collections.abc import Callable\nfrom dataclasses import replace\n\nfrom adaptive_router.router import route_query\nfrom corrective_retrieval.schema import CorrectionState\nfrom local_retrieval.records import Chunk\nfrom switchable_llm.adapter import Adapter\nfrom .gate import ProviderFactory, guarded_search\n",
      "highlight": [
        [
          1,
          8
        ]
      ],
      "goal": "Import actual upstream route and correction state contracts",
      "mentor": [
        "Use the actual router and corrective retrieval contracts, plus immutable record replacement. A lazy correction function ensures direct and web-routed requests do not build a local index."
      ],
      "check": "Why make local correction lazy?",
      "links": [
        38
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:39"
    },
    {
      "id": 40,
      "title": "Define the public orchestration entry point",
      "phase": "Route and fallback orchestration",
      "path": "src/web_fallback/pipeline.py",
      "snapshot": "from collections.abc import Callable\nfrom dataclasses import replace\n\nfrom adaptive_router.router import route_query\nfrom corrective_retrieval.schema import CorrectionState\nfrom local_retrieval.records import Chunk\nfrom switchable_llm.adapter import Adapter\nfrom .gate import ProviderFactory, guarded_search\nfrom .schema import Evidence, FallbackState\n\n\ndef resolve_evidence(question: str, chunks: tuple[Chunk, ...], adapter: Adapter,\n                     correct: Callable[[str], CorrectionState], open_search: ProviderFactory,\n                     *, allow_web: bool = False) -> FallbackState:\n    if type(allow_web) is not bool:\n        raise ValueError(\"Web permission must be a boolean.\")\n    route = route_query(adapter, question, chunks, allow_web=allow_web)\n",
      "highlight": [
        [
          9,
          17
        ]
      ],
      "goal": "Define the public orchestration entry point",
      "mentor": [
        "The caller supplies the trusted permission separately from the model adapter. Validate it strictly then call the real router, ensuring the same flag reaches that earlier decision boundary."
      ],
      "check": "Which value authorizes external search?",
      "links": [
        39
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:40"
    },
    {
      "id": 41,
      "title": "Keep direct and explicit web paths distinct",
      "phase": "Route and fallback orchestration",
      "path": "src/web_fallback/pipeline.py",
      "snapshot": "from collections.abc import Callable\nfrom dataclasses import replace\n\nfrom adaptive_router.router import route_query\nfrom corrective_retrieval.schema import CorrectionState\nfrom local_retrieval.records import Chunk\nfrom switchable_llm.adapter import Adapter\nfrom .gate import ProviderFactory, guarded_search\nfrom .schema import Evidence, FallbackState\n\n\ndef resolve_evidence(question: str, chunks: tuple[Chunk, ...], adapter: Adapter,\n                     correct: Callable[[str], CorrectionState], open_search: ProviderFactory,\n                     *, allow_web: bool = False) -> FallbackState:\n    if type(allow_web) is not bool:\n        raise ValueError(\"Web permission must be a boolean.\")\n    route = route_query(adapter, question, chunks, allow_web=allow_web)\n    state = FallbackState(route.route.datasource, route.reason, allow_web, \"refused\", \"no_permitted_evidence\")\n    if route.route.datasource == \"direct\":\n        return replace(state, status=\"direct\", reason=\"direct_task\", direct_task=route.direct_task)\n    if route.route.datasource == \"web\":\n        return guarded_search(question, state, open_search)\n",
      "highlight": [
        [
          18,
          22
        ]
      ],
      "goal": "Keep direct and explicit web paths distinct",
      "mentor": [
        "Start with a refused terminal state so no success is implied prematurely. Direct tasks return without evidence searches; web recommendations enter the same guarded boundary regardless of permission."
      ],
      "check": "Does the direct route execute web search even if permission is true?",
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
      "title": "Run actual bounded corrective retrieval on the local route",
      "phase": "Route and fallback orchestration",
      "path": "src/web_fallback/pipeline.py",
      "snapshot": "from collections.abc import Callable\nfrom dataclasses import replace\n\nfrom adaptive_router.router import route_query\nfrom corrective_retrieval.schema import CorrectionState\nfrom local_retrieval.records import Chunk\nfrom switchable_llm.adapter import Adapter\nfrom .gate import ProviderFactory, guarded_search\nfrom .schema import Evidence, FallbackState\n\n\ndef resolve_evidence(question: str, chunks: tuple[Chunk, ...], adapter: Adapter,\n                     correct: Callable[[str], CorrectionState], open_search: ProviderFactory,\n                     *, allow_web: bool = False) -> FallbackState:\n    if type(allow_web) is not bool:\n        raise ValueError(\"Web permission must be a boolean.\")\n    route = route_query(adapter, question, chunks, allow_web=allow_web)\n    state = FallbackState(route.route.datasource, route.reason, allow_web, \"refused\", \"no_permitted_evidence\")\n    if route.route.datasource == \"direct\":\n        return replace(state, status=\"direct\", reason=\"direct_task\", direct_task=route.direct_task)\n    if route.route.datasource == \"web\":\n        return guarded_search(question, state, open_search)\n    local = correct(question)\n    if local.original_question != question or local.corpus_sha256 != route.corpus_sha256:\n        return replace(state, reason=\"local_state_mismatch\")\n    evidence = tuple(Evidence(h.id, \"local\", h.text, file=h.file, page=h.page, score=h.score)\n                     for h in local.relevant_hits)\n    state = replace(state, local_status=local.status, local_reason=local.reason, local_evidence=evidence)\n",
      "highlight": [
        [
          23,
          28
        ]
      ],
      "goal": "Run actual bounded corrective retrieval on the local route",
      "mentor": [
        "For a local factual request, run the earlier corrective pipeline once. Check question and corpus provenance before trusting its result, then preserve selected original local hit metadata."
      ],
      "check": "Why check the corpus hash?",
      "links": [
        41
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:42"
    },
    {
      "id": 43,
      "title": "Skip web entirely when correct local evidence is sufficient",
      "phase": "Route and fallback orchestration",
      "path": "src/web_fallback/pipeline.py",
      "snapshot": "from collections.abc import Callable\nfrom dataclasses import replace\n\nfrom adaptive_router.router import route_query\nfrom corrective_retrieval.schema import CorrectionState\nfrom local_retrieval.records import Chunk\nfrom switchable_llm.adapter import Adapter\nfrom .gate import ProviderFactory, guarded_search\nfrom .schema import Evidence, FallbackState\n\n\ndef resolve_evidence(question: str, chunks: tuple[Chunk, ...], adapter: Adapter,\n                     correct: Callable[[str], CorrectionState], open_search: ProviderFactory,\n                     *, allow_web: bool = False) -> FallbackState:\n    if type(allow_web) is not bool:\n        raise ValueError(\"Web permission must be a boolean.\")\n    route = route_query(adapter, question, chunks, allow_web=allow_web)\n    state = FallbackState(route.route.datasource, route.reason, allow_web, \"refused\", \"no_permitted_evidence\")\n    if route.route.datasource == \"direct\":\n        return replace(state, status=\"direct\", reason=\"direct_task\", direct_task=route.direct_task)\n    if route.route.datasource == \"web\":\n        return guarded_search(question, state, open_search)\n    local = correct(question)\n    if local.original_question != question or local.corpus_sha256 != route.corpus_sha256:\n        return replace(state, reason=\"local_state_mismatch\")\n    evidence = tuple(Evidence(h.id, \"local\", h.text, file=h.file, page=h.page, score=h.score)\n                     for h in local.relevant_hits)\n    state = replace(state, local_status=local.status, local_reason=local.reason, local_evidence=evidence)\n    if local.status == \"sufficient\" and local.relevant_count >= 2 and len(evidence) >= 2:\n        return replace(state, status=\"local_evidence\", reason=\"local_sufficient\")\n    if local.status == \"weak_evidence\":\n        return guarded_search(question, state, open_search)\n    return replace(state, reason=\"invalid_local_state\")\n",
      "highlight": [
        [
          29,
          33
        ]
      ],
      "goal": "Skip web entirely when correct local evidence is sufficient",
      "mentor": [
        "The previous corrective retrieval exposes a sufficient or weak result. Prefer sufficient local evidence even when web is permitted, and only route explicit weakness through the same gate."
      ],
      "check": "What happens after weak correction with ALLOW_WEB=false?",
      "links": [
        42
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:43"
    },
    {
      "id": 44,
      "title": "Create independent routing scenarios",
      "phase": "Fixtures and CLI",
      "path": "fixtures/routes.jsonl",
      "snapshot": "",
      "highlight": [],
      "goal": "Create independent routing scenarios",
      "mentor": [
        "The orchestrator can now select local, web, direct or refused states. Add independent route fixtures for focused queries, private query patterns and the exact prior correction scenarios. "
      ],
      "check": "Why label both web and local scenarios?",
      "links": [
        43
      ],
      "command": "touch fixtures/routes.jsonl",
      "output": "Expected: empty fixtures/routes.jsonl created.",
      "focus": null,
      "eventId": "file:fixtures/routes.jsonl"
    },
    {
      "id": 45,
      "title": "Label web suggestions and sensitive-format queries",
      "phase": "Fixtures and CLI",
      "path": "fixtures/routes.jsonl",
      "snapshot": "{\"id\": \"W01\", \"question\": \"vector index\", \"datasource\": \"web\"}\n{\"id\": \"W02\", \"question\": \"vector index alice@example.com +1 (512) 555-0100\", \"datasource\": \"web\"}\n{\"id\": \"W03\", \"question\": \"vector index password=example-secret\", \"datasource\": \"web\"}\n",
      "highlight": [
        [
          1,
          3
        ]
      ],
      "goal": "Label web suggestions and sensitive-format queries",
      "mentor": [
        "The fixture uses known fictional identifiers for deterministic redaction tests. Three requests deliberately recommend web; authorization and sanitization, not model selection, will decide whether any search occurs."
      ],
      "check": "Does a fixture route with confidential text permit transmission?",
      "links": [
        44
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:45"
    },
    {
      "id": 46,
      "title": "Label weak, sufficient, corrected and direct routes",
      "phase": "Fixtures and CLI",
      "path": "fixtures/routes.jsonl",
      "snapshot": "{\"id\": \"W01\", \"question\": \"vector index\", \"datasource\": \"web\"}\n{\"id\": \"W02\", \"question\": \"vector index alice@example.com +1 (512) 555-0100\", \"datasource\": \"web\"}\n{\"id\": \"W03\", \"question\": \"vector index password=example-secret\", \"datasource\": \"web\"}\n{\"id\": \"W04\", \"question\": \"Which backup protects data from power outages?\", \"datasource\": \"vectorstore\"}\n{\"id\": \"W05\", \"question\": \"How does an index map keys and narrow the query?\", \"datasource\": \"vectorstore\"}\n{\"id\": \"W06\", \"question\": \"How does the query lookup work, not the cache, vector, model or backup?\", \"datasource\": \"vectorstore\"}\n{\"id\": \"W07\", \"question\": \"Uppercase this text: \\\"local retrieval\\\"\", \"datasource\": \"direct\"}\n{\"id\": \"W08\", \"question\": \"What does a cache store in memory?\", \"datasource\": \"vectorstore\"}\n",
      "highlight": [
        [
          4,
          8
        ]
      ],
      "goal": "Label weak, sufficient, corrected and direct routes",
      "mentor": [
        "Reuse the exact earlier correction questions to demonstrate actual local evidence handling. Add one direct task matching the prior router guard so that no web or local retrieval occurs."
      ],
      "check": "Why use the exact prior correction questions?",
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
      "title": "Create the installed fallback command",
      "phase": "Fixtures and CLI",
      "path": "src/web_fallback/cli.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the installed fallback command",
      "mentor": [
        "Create a command that reads trusted permission from the environment, selects explicit fixture or live inference and lazily constructs search clients only inside the authorized boundary. "
      ],
      "check": "Which environment variable controls web search?",
      "links": [
        46
      ],
      "command": "touch src/web_fallback/cli.py",
      "output": "Expected: empty src/web_fallback/cli.py created.",
      "focus": null,
      "eventId": "file:src/web_fallback/cli.py"
    },
    {
      "id": 48,
      "title": "Import configuration and actual prior adapters",
      "phase": "Fixtures and CLI",
      "path": "src/web_fallback/cli.py",
      "snapshot": "import argparse\nimport json\nimport os\nimport sys\nfrom contextlib import contextmanager\nfrom dataclasses import asdict\nfrom pathlib import Path\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\n",
      "highlight": [
        [
          1,
          8
        ]
      ],
      "goal": "Import configuration and actual prior adapters",
      "mentor": [
        "The command will expose fixture and live modes through existing model constructors. Import only their actual interfaces, including the earlier search client implementations and retrieval record functions."
      ],
      "check": "What mode should a beginner run without Ollama?",
      "links": [
        47
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:48"
    },
    {
      "id": 49,
      "title": "Import actual local correction and web clients",
      "phase": "Fixtures and CLI",
      "path": "src/web_fallback/cli.py",
      "snapshot": "import argparse\nimport json\nimport os\nimport sys\nfrom contextlib import contextmanager\nfrom dataclasses import asdict\nfrom pathlib import Path\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom switchable_llm.adapter import get_llm\nfrom switchable_llm.config import BackendError, load_settings\nfrom web_search_tool.providers import CASES, HttpSearchProvider, fake_client, tavily_client\n",
      "highlight": [
        [
          9,
          16
        ]
      ],
      "goal": "Import actual local correction and web clients",
      "mentor": [
        "Use earlier retrieval functions and actual correction adapter separately from the router fixture. The web provider stays lazy, and the existing search transport retains its own validation."
      ],
      "check": "What provider is available without a real search key?",
      "links": [
        48
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:49"
    },
    {
      "id": 50,
      "title": "Make Tavily construction lazy and scoped",
      "phase": "Fixtures and CLI",
      "path": "src/web_fallback/cli.py",
      "snapshot": "import argparse\nimport json\nimport os\nimport sys\nfrom contextlib import contextmanager\nfrom dataclasses import asdict\nfrom pathlib import Path\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom switchable_llm.adapter import get_llm\nfrom switchable_llm.config import BackendError, load_settings\nfrom web_search_tool.providers import CASES, HttpSearchProvider, fake_client, tavily_client\nfrom .policy import parse_allow_web\nfrom .pipeline import resolve_evidence\n\n\n@contextmanager\ndef open_provider(provider: str, case: str):\n    client = fake_client(case) if provider == \"fake\" else tavily_client(os.getenv(\"TAVILY_API_KEY\"))\n    with client:\n        yield HttpSearchProvider(client)\n",
      "highlight": [
        [
          17,
          25
        ]
      ],
      "goal": "Make Tavily construction lazy and scoped",
      "mentor": [
        "Define a context manager that opens either the previous fake client or the actual Tavily client only when the gate calls it. Read the key inside this boundary."
      ],
      "check": "When is TAVILY_API_KEY read?",
      "links": [
        49
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:50"
    },
    {
      "id": 51,
      "title": "Require explicit chat execution mode and input corpus",
      "phase": "Fixtures and CLI",
      "path": "src/web_fallback/cli.py",
      "snapshot": "import argparse\nimport json\nimport os\nimport sys\nfrom contextlib import contextmanager\nfrom dataclasses import asdict\nfrom pathlib import Path\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom switchable_llm.adapter import get_llm\nfrom switchable_llm.config import BackendError, load_settings\nfrom web_search_tool.providers import CASES, HttpSearchProvider, fake_client, tavily_client\nfrom .policy import parse_allow_web\nfrom .pipeline import resolve_evidence\n\n\n@contextmanager\ndef open_provider(provider: str, case: str):\n    client = fake_client(case) if provider == \"fake\" else tavily_client(os.getenv(\"TAVILY_API_KEY\"))\n    with client:\n        yield HttpSearchProvider(client)\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Permission-gated web fallback\")\n    parser.add_argument(\"question\")\n    parser.add_argument(\"--corpus\", type=Path, required=True)\n    mode = parser.add_mutually_exclusive_group(required=True)\n    mode.add_argument(\"--route-labels\", type=Path)\n    mode.add_argument(\"--live\", action=\"store_true\")\n",
      "highlight": [
        [
          27,
          33
        ]
      ],
      "goal": "Require explicit chat execution mode and input corpus",
      "mentor": [
        "The command needs an original question, prior corpus and explicit model mode. Require fixture routing labels or live inference so learners never accidentally send a real model request."
      ],
      "check": "Can the CLI make live chat calls without an explicit mode?",
      "links": [
        50
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:51"
    },
    {
      "id": 52,
      "title": "Select existing correction labels and independent web provider",
      "phase": "Fixtures and CLI",
      "path": "src/web_fallback/cli.py",
      "snapshot": "import argparse\nimport json\nimport os\nimport sys\nfrom contextlib import contextmanager\nfrom dataclasses import asdict\nfrom pathlib import Path\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom switchable_llm.adapter import get_llm\nfrom switchable_llm.config import BackendError, load_settings\nfrom web_search_tool.providers import CASES, HttpSearchProvider, fake_client, tavily_client\nfrom .policy import parse_allow_web\nfrom .pipeline import resolve_evidence\n\n\n@contextmanager\ndef open_provider(provider: str, case: str):\n    client = fake_client(case) if provider == \"fake\" else tavily_client(os.getenv(\"TAVILY_API_KEY\"))\n    with client:\n        yield HttpSearchProvider(client)\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Permission-gated web fallback\")\n    parser.add_argument(\"question\")\n    parser.add_argument(\"--corpus\", type=Path, required=True)\n    mode = parser.add_mutually_exclusive_group(required=True)\n    mode.add_argument(\"--route-labels\", type=Path)\n    mode.add_argument(\"--live\", action=\"store_true\")\n    parser.add_argument(\"--correction-cases\", type=Path)\n    parser.add_argument(\"--fixture-embeddings\", action=\"store_true\")\n    parser.add_argument(\"--allow-api\", action=\"store_true\")\n    parser.add_argument(\"--provider\", choices=(\"fake\", \"tavily\"), default=\"fake\")\n    parser.add_argument(\"--case\", choices=CASES, default=\"ok\")\n    args = parser.parse_args()\n",
      "highlight": [
        [
          34,
          39
        ]
      ],
      "goal": "Select existing correction labels and independent web provider",
      "mentor": [
        "Add the prior correction fixture path and optional synthetic embeddings for live comparisons. Default web transport to fake; real Tavily selection does not independently grant permission to search."
      ],
      "check": "Does selecting --provider tavily implicitly set ALLOW_WEB?",
      "links": [
        51
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:52"
    },
    {
      "id": 53,
      "title": "Read trusted permission and reject unauthorized external chat",
      "phase": "Fixtures and CLI",
      "path": "src/web_fallback/cli.py",
      "snapshot": "import argparse\nimport json\nimport os\nimport sys\nfrom contextlib import contextmanager\nfrom dataclasses import asdict\nfrom pathlib import Path\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom switchable_llm.adapter import get_llm\nfrom switchable_llm.config import BackendError, load_settings\nfrom web_search_tool.providers import CASES, HttpSearchProvider, fake_client, tavily_client\nfrom .policy import parse_allow_web\nfrom .pipeline import resolve_evidence\n\n\n@contextmanager\ndef open_provider(provider: str, case: str):\n    client = fake_client(case) if provider == \"fake\" else tavily_client(os.getenv(\"TAVILY_API_KEY\"))\n    with client:\n        yield HttpSearchProvider(client)\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Permission-gated web fallback\")\n    parser.add_argument(\"question\")\n    parser.add_argument(\"--corpus\", type=Path, required=True)\n    mode = parser.add_mutually_exclusive_group(required=True)\n    mode.add_argument(\"--route-labels\", type=Path)\n    mode.add_argument(\"--live\", action=\"store_true\")\n    parser.add_argument(\"--correction-cases\", type=Path)\n    parser.add_argument(\"--fixture-embeddings\", action=\"store_true\")\n    parser.add_argument(\"--allow-api\", action=\"store_true\")\n    parser.add_argument(\"--provider\", choices=(\"fake\", \"tavily\"), default=\"fake\")\n    parser.add_argument(\"--case\", choices=CASES, default=\"ok\")\n    args = parser.parse_args()\n    try:\n        allow_web = parse_allow_web(os.getenv(\"ALLOW_WEB\"))\n        settings = load_settings()\n        if (not args.live and args.correction_cases is None) or (args.live and args.correction_cases is not None):\n            raise ValueError(\"Choose matching model mode.\")\n        if args.live and settings.backend == \"api\" and not args.allow_api:\n            raise ValueError(\"Live external chat requires --allow-api.\")\n",
      "highlight": [
        [
          40,
          46
        ]
      ],
      "goal": "Read trusted permission and reject unauthorized external chat",
      "mentor": [
        "Parse web permission before constructing any model or client. Verify the fixture mode has correction data and require separate explicit consent for any live external chat configuration."
      ],
      "check": "Why separate chat and web authorization?",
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
      "title": "Build the actual earlier local pipeline only if routed there",
      "phase": "Fixtures and CLI",
      "path": "src/web_fallback/cli.py",
      "snapshot": "import argparse\nimport json\nimport os\nimport sys\nfrom contextlib import contextmanager\nfrom dataclasses import asdict\nfrom pathlib import Path\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom switchable_llm.adapter import get_llm\nfrom switchable_llm.config import BackendError, load_settings\nfrom web_search_tool.providers import CASES, HttpSearchProvider, fake_client, tavily_client\nfrom .policy import parse_allow_web\nfrom .pipeline import resolve_evidence\n\n\n@contextmanager\ndef open_provider(provider: str, case: str):\n    client = fake_client(case) if provider == \"fake\" else tavily_client(os.getenv(\"TAVILY_API_KEY\"))\n    with client:\n        yield HttpSearchProvider(client)\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Permission-gated web fallback\")\n    parser.add_argument(\"question\")\n    parser.add_argument(\"--corpus\", type=Path, required=True)\n    mode = parser.add_mutually_exclusive_group(required=True)\n    mode.add_argument(\"--route-labels\", type=Path)\n    mode.add_argument(\"--live\", action=\"store_true\")\n    parser.add_argument(\"--correction-cases\", type=Path)\n    parser.add_argument(\"--fixture-embeddings\", action=\"store_true\")\n    parser.add_argument(\"--allow-api\", action=\"store_true\")\n    parser.add_argument(\"--provider\", choices=(\"fake\", \"tavily\"), default=\"fake\")\n    parser.add_argument(\"--case\", choices=CASES, default=\"ok\")\n    args = parser.parse_args()\n    try:\n        allow_web = parse_allow_web(os.getenv(\"ALLOW_WEB\"))\n        settings = load_settings()\n        if (not args.live and args.correction_cases is None) or (args.live and args.correction_cases is not None):\n            raise ValueError(\"Choose matching model mode.\")\n        if args.live and settings.backend == \"api\" and not args.allow_api:\n            raise ValueError(\"Live external chat requires --allow-api.\")\n        chunks = load_chunks(args.corpus)\n        adapter = get_llm() if args.live else router_fixture(args.route_labels)\n        def correct(question):\n            embedder = get_embeddings(fixture=not args.live or args.fixture_embeddings)\n            index = build_index(chunks, embedder)\n            grader = adapter if args.live else correction_fixture(args.correction_cases)\n            return corrective_retrieve(grader, question, index, embedder)\n",
      "highlight": [
        [
          47,
          53
        ]
      ],
      "goal": "Build the actual earlier local pipeline only if routed there",
      "mentor": [
        "Load the actual chunks and configure the router. Define a local correction callback that selects its proper adapter and embedding representation only when the real route requires it."
      ],
      "check": "Will a direct route construct this index?",
      "links": [
        53
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:54"
    },
    {
      "id": 55,
      "title": "Connect the guarded provider and produce a structured terminal result",
      "phase": "Fixtures and CLI",
      "path": "src/web_fallback/cli.py",
      "snapshot": "import argparse\nimport json\nimport os\nimport sys\nfrom contextlib import contextmanager\nfrom dataclasses import asdict\nfrom pathlib import Path\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom switchable_llm.adapter import get_llm\nfrom switchable_llm.config import BackendError, load_settings\nfrom web_search_tool.providers import CASES, HttpSearchProvider, fake_client, tavily_client\nfrom .policy import parse_allow_web\nfrom .pipeline import resolve_evidence\n\n\n@contextmanager\ndef open_provider(provider: str, case: str):\n    client = fake_client(case) if provider == \"fake\" else tavily_client(os.getenv(\"TAVILY_API_KEY\"))\n    with client:\n        yield HttpSearchProvider(client)\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Permission-gated web fallback\")\n    parser.add_argument(\"question\")\n    parser.add_argument(\"--corpus\", type=Path, required=True)\n    mode = parser.add_mutually_exclusive_group(required=True)\n    mode.add_argument(\"--route-labels\", type=Path)\n    mode.add_argument(\"--live\", action=\"store_true\")\n    parser.add_argument(\"--correction-cases\", type=Path)\n    parser.add_argument(\"--fixture-embeddings\", action=\"store_true\")\n    parser.add_argument(\"--allow-api\", action=\"store_true\")\n    parser.add_argument(\"--provider\", choices=(\"fake\", \"tavily\"), default=\"fake\")\n    parser.add_argument(\"--case\", choices=CASES, default=\"ok\")\n    args = parser.parse_args()\n    try:\n        allow_web = parse_allow_web(os.getenv(\"ALLOW_WEB\"))\n        settings = load_settings()\n        if (not args.live and args.correction_cases is None) or (args.live and args.correction_cases is not None):\n            raise ValueError(\"Choose matching model mode.\")\n        if args.live and settings.backend == \"api\" and not args.allow_api:\n            raise ValueError(\"Live external chat requires --allow-api.\")\n        chunks = load_chunks(args.corpus)\n        adapter = get_llm() if args.live else router_fixture(args.route_labels)\n        def correct(question):\n            embedder = get_embeddings(fixture=not args.live or args.fixture_embeddings)\n            index = build_index(chunks, embedder)\n            grader = adapter if args.live else correction_fixture(args.correction_cases)\n            return corrective_retrieve(grader, question, index, embedder)\n        state = resolve_evidence(args.question, chunks, adapter, correct,\n                                 lambda: open_provider(args.provider, args.case), allow_web=allow_web)\n    except (ValueError, OSError, RetrievalError, BackendError):\n        print(\"Error: invalid input, fixture or configuration.\", file=sys.stderr)\n        return 1\n    payload = asdict(state)\n",
      "highlight": [
        [
          54,
          59
        ]
      ],
      "goal": "Connect the guarded provider and produce a structured terminal result",
      "mentor": [
        "Pass the lazy provider factory to the orchestrator so permission and sanitization decide whether it is opened. Handle known input configuration failures and print structured state for learners."
      ],
      "check": "Does a refused but valid request have to crash?",
      "links": [
        54
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:55"
    },
    {
      "id": 56,
      "title": "Round display-only local scores and print actual output",
      "phase": "Fixtures and CLI",
      "path": "src/web_fallback/cli.py",
      "snapshot": "import argparse\nimport json\nimport os\nimport sys\nfrom contextlib import contextmanager\nfrom dataclasses import asdict\nfrom pathlib import Path\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom switchable_llm.adapter import get_llm\nfrom switchable_llm.config import BackendError, load_settings\nfrom web_search_tool.providers import CASES, HttpSearchProvider, fake_client, tavily_client\nfrom .policy import parse_allow_web\nfrom .pipeline import resolve_evidence\n\n\n@contextmanager\ndef open_provider(provider: str, case: str):\n    client = fake_client(case) if provider == \"fake\" else tavily_client(os.getenv(\"TAVILY_API_KEY\"))\n    with client:\n        yield HttpSearchProvider(client)\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Permission-gated web fallback\")\n    parser.add_argument(\"question\")\n    parser.add_argument(\"--corpus\", type=Path, required=True)\n    mode = parser.add_mutually_exclusive_group(required=True)\n    mode.add_argument(\"--route-labels\", type=Path)\n    mode.add_argument(\"--live\", action=\"store_true\")\n    parser.add_argument(\"--correction-cases\", type=Path)\n    parser.add_argument(\"--fixture-embeddings\", action=\"store_true\")\n    parser.add_argument(\"--allow-api\", action=\"store_true\")\n    parser.add_argument(\"--provider\", choices=(\"fake\", \"tavily\"), default=\"fake\")\n    parser.add_argument(\"--case\", choices=CASES, default=\"ok\")\n    args = parser.parse_args()\n    try:\n        allow_web = parse_allow_web(os.getenv(\"ALLOW_WEB\"))\n        settings = load_settings()\n        if (not args.live and args.correction_cases is None) or (args.live and args.correction_cases is not None):\n            raise ValueError(\"Choose matching model mode.\")\n        if args.live and settings.backend == \"api\" and not args.allow_api:\n            raise ValueError(\"Live external chat requires --allow-api.\")\n        chunks = load_chunks(args.corpus)\n        adapter = get_llm() if args.live else router_fixture(args.route_labels)\n        def correct(question):\n            embedder = get_embeddings(fixture=not args.live or args.fixture_embeddings)\n            index = build_index(chunks, embedder)\n            grader = adapter if args.live else correction_fixture(args.correction_cases)\n            return corrective_retrieve(grader, question, index, embedder)\n        state = resolve_evidence(args.question, chunks, adapter, correct,\n                                 lambda: open_provider(args.provider, args.case), allow_web=allow_web)\n    except (ValueError, OSError, RetrievalError, BackendError):\n        print(\"Error: invalid input, fixture or configuration.\", file=sys.stderr)\n        return 1\n    payload = asdict(state)\n    for item in payload[\"local_evidence\"]:\n        item[\"score\"] = round(item[\"score\"], 6)\n    print(json.dumps(payload, ensure_ascii=False, indent=2))\n    return 0\n",
      "highlight": [
        [
          60,
          63
        ]
      ],
      "goal": "Round display-only local scores and print actual output",
      "mentor": [
        "The final result contains original evidence records. Round only the JSON display scores for reproducibility; preserve the exact underlying objects and report terminal refusal as a completed state."
      ],
      "check": "Does exit zero mean external search was performed?",
      "links": [
        55
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:56"
    },
    {
      "id": 57,
      "title": "Create integrated permission and HTTP tests",
      "phase": "Contract tests",
      "path": "tests/test_fallback.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create integrated permission and HTTP tests",
      "mentor": [
        "Exercise the real routing, correction and search packages together. Record both lazy provider construction and actual network-shaped HTTP dispatch, so zero-call claims are independently checked. "
      ],
      "check": "Why prove both provider construction and HTTP dispatch counts?",
      "links": [
        56
      ],
      "command": "touch tests/test_fallback.py",
      "output": "Expected: empty tests/test_fallback.py created.",
      "focus": null,
      "eventId": "file:tests/test_fallback.py"
    },
    {
      "id": 58,
      "title": "Import the real upstream APIs for runtime verification",
      "phase": "Contract tests",
      "path": "tests/test_fallback.py",
      "snapshot": "import json\nfrom contextlib import contextmanager\nfrom pathlib import Path\nfrom dataclasses import replace\nimport httpx\nimport pytest\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\n",
      "highlight": [
        [
          1,
          8
        ]
      ],
      "goal": "Import the real upstream APIs for runtime verification",
      "mentor": [
        "The tests will use the earlier actual router and correction interfaces plus the original D01 Tavily client with a mock transport. No real search provider is contacted."
      ],
      "check": "Does a mocked HTTP response replace the search tool?",
      "links": [
        57
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:58"
    },
    {
      "id": 59,
      "title": "Import actual upstream retrieval and guarded search tools",
      "phase": "Contract tests",
      "path": "tests/test_fallback.py",
      "snapshot": "import json\nfrom contextlib import contextmanager\nfrom pathlib import Path\nfrom dataclasses import replace\nimport httpx\nimport pytest\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_search_tool.providers import HttpSearchProvider, tavily_client\nfrom web_fallback.pipeline import resolve_evidence\nfrom web_fallback.policy import parse_allow_web, sanitize_query\nfrom web_fallback import cli\n",
      "highlight": [
        [
          9,
          16
        ]
      ],
      "goal": "Import actual upstream retrieval and guarded search tools",
      "mentor": [
        "Retrieve from the same prior corpus and fixture embeddings for real local ranking. Use the genuine search provider interface and test the permission and sanitization functions directly."
      ],
      "check": "Which web requests will these tests actually send?",
      "links": [
        58
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:59"
    },
    {
      "id": 60,
      "title": "Locate original corpus and fixture cases",
      "phase": "Contract tests",
      "path": "tests/test_fallback.py",
      "snapshot": "import json\nfrom contextlib import contextmanager\nfrom pathlib import Path\nfrom dataclasses import replace\nimport httpx\nimport pytest\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_search_tool.providers import HttpSearchProvider, tavily_client\nfrom web_fallback.pipeline import resolve_evidence\nfrom web_fallback.policy import parse_allow_web, sanitize_query\nfrom web_fallback import cli\nROOT = Path(__file__).resolve().parents[3]\nROUTES = Path(__file__).resolve().parents[1] / \"fixtures/routes.jsonl\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCORRECTIONS = ROOT / \"ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl\"\nQUESTIONS = [json.loads(line)[\"question\"] for line in ROUTES.read_text().splitlines()]\n",
      "highlight": [
        [
          17,
          21
        ]
      ],
      "goal": "Locate original corpus and fixture cases",
      "mentor": [
        "Resolve paths from the test file rather than working directory. Load known router scenarios and reuse the exact earlier correction dataset to exercise the prior vector store."
      ],
      "check": "Why avoid copying the old corpus and case labels?",
      "links": [
        59
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:60"
    },
    {
      "id": 61,
      "title": "Record actual local corrections and real HTTP search dispatch",
      "phase": "Contract tests",
      "path": "tests/test_fallback.py",
      "snapshot": "import json\nfrom contextlib import contextmanager\nfrom pathlib import Path\nfrom dataclasses import replace\nimport httpx\nimport pytest\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_search_tool.providers import HttpSearchProvider, tavily_client\nfrom web_fallback.pipeline import resolve_evidence\nfrom web_fallback.policy import parse_allow_web, sanitize_query\nfrom web_fallback import cli\nROOT = Path(__file__).resolve().parents[3]\nROUTES = Path(__file__).resolve().parents[1] / \"fixtures/routes.jsonl\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCORRECTIONS = ROOT / \"ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl\"\nQUESTIONS = [json.loads(line)[\"question\"] for line in ROUTES.read_text().splitlines()]\nclass Harness:\n    def __init__(self, response=None, status=200):\n        self.chunks = load_chunks(CORPUS)\n        self.local_calls, self.opens, self.requests = [], 0, []\n        self.response = response if response is not None else {\"results\": [\n            {\"title\": \"Public fixture\", \"url\": \"https://docs.example/source\", \"content\": \"Fixture candidate evidence.\"}]}\n        self.status = status\n",
      "highlight": [
        [
          22,
          28
        ]
      ],
      "goal": "Record actual local corrections and real HTTP search dispatch",
      "mentor": [
        "Create an instrumented harness. It keeps independent counters for local correction calls, provider factory creation and actual HTTP dispatch while leveraging the same installed functions as production."
      ],
      "check": "Why use a reserved example domain in tests?",
      "links": [
        60
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:61"
    },
    {
      "id": 62,
      "title": "Exercise actual local correction and the real provider wire format",
      "phase": "Contract tests",
      "path": "tests/test_fallback.py",
      "snapshot": "import json\nfrom contextlib import contextmanager\nfrom pathlib import Path\nfrom dataclasses import replace\nimport httpx\nimport pytest\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_search_tool.providers import HttpSearchProvider, tavily_client\nfrom web_fallback.pipeline import resolve_evidence\nfrom web_fallback.policy import parse_allow_web, sanitize_query\nfrom web_fallback import cli\nROOT = Path(__file__).resolve().parents[3]\nROUTES = Path(__file__).resolve().parents[1] / \"fixtures/routes.jsonl\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCORRECTIONS = ROOT / \"ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl\"\nQUESTIONS = [json.loads(line)[\"question\"] for line in ROUTES.read_text().splitlines()]\nclass Harness:\n    def __init__(self, response=None, status=200):\n        self.chunks = load_chunks(CORPUS)\n        self.local_calls, self.opens, self.requests = [], 0, []\n        self.response = response if response is not None else {\"results\": [\n            {\"title\": \"Public fixture\", \"url\": \"https://docs.example/source\", \"content\": \"Fixture candidate evidence.\"}]}\n        self.status = status\n    def correct(self, question):\n        self.local_calls.append(question)\n        embedder = get_embeddings(fixture=True)\n        index = build_index(self.chunks, embedder)\n        return corrective_retrieve(correction_fixture(CORRECTIONS), question, index, embedder)\n\n    def handler(self, request):\n        self.requests.append(request)\n",
      "highlight": [
        [
          29,
          36
        ]
      ],
      "goal": "Exercise actual local correction and the real provider wire format",
      "mentor": [
        "The correction callback builds the exact prior index only on the local route. The mock handler records the true serialized HTTP request and returns controlled candidate data."
      ],
      "check": "Why record request objects instead of assuming a call occurred?",
      "links": [
        61
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:62"
    },
    {
      "id": 63,
      "title": "Open the actual Tavily client only inside the gate",
      "phase": "Contract tests",
      "path": "tests/test_fallback.py",
      "snapshot": "import json\nfrom contextlib import contextmanager\nfrom pathlib import Path\nfrom dataclasses import replace\nimport httpx\nimport pytest\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_search_tool.providers import HttpSearchProvider, tavily_client\nfrom web_fallback.pipeline import resolve_evidence\nfrom web_fallback.policy import parse_allow_web, sanitize_query\nfrom web_fallback import cli\nROOT = Path(__file__).resolve().parents[3]\nROUTES = Path(__file__).resolve().parents[1] / \"fixtures/routes.jsonl\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCORRECTIONS = ROOT / \"ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl\"\nQUESTIONS = [json.loads(line)[\"question\"] for line in ROUTES.read_text().splitlines()]\nclass Harness:\n    def __init__(self, response=None, status=200):\n        self.chunks = load_chunks(CORPUS)\n        self.local_calls, self.opens, self.requests = [], 0, []\n        self.response = response if response is not None else {\"results\": [\n            {\"title\": \"Public fixture\", \"url\": \"https://docs.example/source\", \"content\": \"Fixture candidate evidence.\"}]}\n        self.status = status\n    def correct(self, question):\n        self.local_calls.append(question)\n        embedder = get_embeddings(fixture=True)\n        index = build_index(self.chunks, embedder)\n        return corrective_retrieve(correction_fixture(CORRECTIONS), question, index, embedder)\n\n    def handler(self, request):\n        self.requests.append(request)\n        assert str(request.url) == \"https://api.tavily.com/search\"\n        assert request.method == \"POST\"\n        return httpx.Response(self.status, json=self.response)\n\n    @contextmanager\n    def provider(self):\n        self.opens += 1\n        with tavily_client(\"fixture-only\", transport=httpx.MockTransport(self.handler)) as client:\n            yield HttpSearchProvider(client)\n",
      "highlight": [
        [
          37,
          45
        ]
      ],
      "goal": "Open the actual Tavily client only inside the gate",
      "mentor": [
        "Use the real D01 Tavily constructor with an in-memory transport. Verify the expected HTTPS endpoint and single POST request while preventing all actual network access."
      ],
      "check": "Is a live Tavily API key needed here?",
      "links": [
        62
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:63"
    },
    {
      "id": 64,
      "title": "Connect the real router to the integrated harness",
      "phase": "Contract tests",
      "path": "tests/test_fallback.py",
      "snapshot": "import json\nfrom contextlib import contextmanager\nfrom pathlib import Path\nfrom dataclasses import replace\nimport httpx\nimport pytest\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_search_tool.providers import HttpSearchProvider, tavily_client\nfrom web_fallback.pipeline import resolve_evidence\nfrom web_fallback.policy import parse_allow_web, sanitize_query\nfrom web_fallback import cli\nROOT = Path(__file__).resolve().parents[3]\nROUTES = Path(__file__).resolve().parents[1] / \"fixtures/routes.jsonl\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCORRECTIONS = ROOT / \"ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl\"\nQUESTIONS = [json.loads(line)[\"question\"] for line in ROUTES.read_text().splitlines()]\nclass Harness:\n    def __init__(self, response=None, status=200):\n        self.chunks = load_chunks(CORPUS)\n        self.local_calls, self.opens, self.requests = [], 0, []\n        self.response = response if response is not None else {\"results\": [\n            {\"title\": \"Public fixture\", \"url\": \"https://docs.example/source\", \"content\": \"Fixture candidate evidence.\"}]}\n        self.status = status\n    def correct(self, question):\n        self.local_calls.append(question)\n        embedder = get_embeddings(fixture=True)\n        index = build_index(self.chunks, embedder)\n        return corrective_retrieve(correction_fixture(CORRECTIONS), question, index, embedder)\n\n    def handler(self, request):\n        self.requests.append(request)\n        assert str(request.url) == \"https://api.tavily.com/search\"\n        assert request.method == \"POST\"\n        return httpx.Response(self.status, json=self.response)\n\n    @contextmanager\n    def provider(self):\n        self.opens += 1\n        with tavily_client(\"fixture-only\", transport=httpx.MockTransport(self.handler)) as client:\n            yield HttpSearchProvider(client)\n    def run(self, question, allow_web=False):\n        return resolve_evidence(question, self.chunks, router_fixture(ROUTES), self.correct,\n                                self.provider, allow_web=allow_web)\n",
      "highlight": [
        [
          46,
          48
        ]
      ],
      "goal": "Connect the real router to the integrated harness",
      "mentor": [
        "Each scenario should pass through actual route_query inside the public orchestration function. Use the actual router fixture object and enforce caller permission on the public entry point."
      ],
      "check": "Is route classification bypassed in the harness?",
      "links": [
        63
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:64"
    },
    {
      "id": 65,
      "title": "Prove both denied web paths make zero requests",
      "phase": "Contract tests",
      "path": "tests/test_fallback.py",
      "snapshot": "import json\nfrom contextlib import contextmanager\nfrom pathlib import Path\nfrom dataclasses import replace\nimport httpx\nimport pytest\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_search_tool.providers import HttpSearchProvider, tavily_client\nfrom web_fallback.pipeline import resolve_evidence\nfrom web_fallback.policy import parse_allow_web, sanitize_query\nfrom web_fallback import cli\nROOT = Path(__file__).resolve().parents[3]\nROUTES = Path(__file__).resolve().parents[1] / \"fixtures/routes.jsonl\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCORRECTIONS = ROOT / \"ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl\"\nQUESTIONS = [json.loads(line)[\"question\"] for line in ROUTES.read_text().splitlines()]\nclass Harness:\n    def __init__(self, response=None, status=200):\n        self.chunks = load_chunks(CORPUS)\n        self.local_calls, self.opens, self.requests = [], 0, []\n        self.response = response if response is not None else {\"results\": [\n            {\"title\": \"Public fixture\", \"url\": \"https://docs.example/source\", \"content\": \"Fixture candidate evidence.\"}]}\n        self.status = status\n    def correct(self, question):\n        self.local_calls.append(question)\n        embedder = get_embeddings(fixture=True)\n        index = build_index(self.chunks, embedder)\n        return corrective_retrieve(correction_fixture(CORRECTIONS), question, index, embedder)\n\n    def handler(self, request):\n        self.requests.append(request)\n        assert str(request.url) == \"https://api.tavily.com/search\"\n        assert request.method == \"POST\"\n        return httpx.Response(self.status, json=self.response)\n\n    @contextmanager\n    def provider(self):\n        self.opens += 1\n        with tavily_client(\"fixture-only\", transport=httpx.MockTransport(self.handler)) as client:\n            yield HttpSearchProvider(client)\n    def run(self, question, allow_web=False):\n        return resolve_evidence(question, self.chunks, router_fixture(ROUTES), self.correct,\n                                self.provider, allow_web=allow_web)\n@pytest.mark.parametrize(\"index\", [0, 3, 7])\ndef test_deny_every_path(index):\n    h = Harness()\n    result = h.run(QUESTIONS[index])\n    assert (result.status, result.reason) == (\"refused\", \"web_permission_required\")\n    assert result.web_calls == h.opens == len(h.requests) == 0\n    assert not result.http_attempts and result.search_query is None\n    assert len(h.local_calls) == int(index in (3, 7))\n",
      "highlight": [
        [
          49,
          56
        ]
      ],
      "goal": "Prove both denied web paths make zero requests",
      "mentor": [
        "Test a web recommendation and persistent local weakness with default or explicit false permission. Assert independent provider and request counters as well as the public refusal state."
      ],
      "check": "What is the strongest proof that web is disabled?",
      "links": [
        64
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:65"
    },
    {
      "id": 66,
      "title": "Assert permitted local evidence and direct tasks never search",
      "phase": "Contract tests",
      "path": "tests/test_fallback.py",
      "snapshot": "import json\nfrom contextlib import contextmanager\nfrom pathlib import Path\nfrom dataclasses import replace\nimport httpx\nimport pytest\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_search_tool.providers import HttpSearchProvider, tavily_client\nfrom web_fallback.pipeline import resolve_evidence\nfrom web_fallback.policy import parse_allow_web, sanitize_query\nfrom web_fallback import cli\nROOT = Path(__file__).resolve().parents[3]\nROUTES = Path(__file__).resolve().parents[1] / \"fixtures/routes.jsonl\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCORRECTIONS = ROOT / \"ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl\"\nQUESTIONS = [json.loads(line)[\"question\"] for line in ROUTES.read_text().splitlines()]\nclass Harness:\n    def __init__(self, response=None, status=200):\n        self.chunks = load_chunks(CORPUS)\n        self.local_calls, self.opens, self.requests = [], 0, []\n        self.response = response if response is not None else {\"results\": [\n            {\"title\": \"Public fixture\", \"url\": \"https://docs.example/source\", \"content\": \"Fixture candidate evidence.\"}]}\n        self.status = status\n    def correct(self, question):\n        self.local_calls.append(question)\n        embedder = get_embeddings(fixture=True)\n        index = build_index(self.chunks, embedder)\n        return corrective_retrieve(correction_fixture(CORRECTIONS), question, index, embedder)\n\n    def handler(self, request):\n        self.requests.append(request)\n        assert str(request.url) == \"https://api.tavily.com/search\"\n        assert request.method == \"POST\"\n        return httpx.Response(self.status, json=self.response)\n\n    @contextmanager\n    def provider(self):\n        self.opens += 1\n        with tavily_client(\"fixture-only\", transport=httpx.MockTransport(self.handler)) as client:\n            yield HttpSearchProvider(client)\n    def run(self, question, allow_web=False):\n        return resolve_evidence(question, self.chunks, router_fixture(ROUTES), self.correct,\n                                self.provider, allow_web=allow_web)\n@pytest.mark.parametrize(\"index\", [0, 3, 7])\ndef test_deny_every_path(index):\n    h = Harness()\n    result = h.run(QUESTIONS[index])\n    assert (result.status, result.reason) == (\"refused\", \"web_permission_required\")\n    assert result.web_calls == h.opens == len(h.requests) == 0\n    assert not result.http_attempts and result.search_query is None\n    assert len(h.local_calls) == int(index in (3, 7))\n@pytest.mark.parametrize(\"index,status\", [(4, \"local_evidence\"), (5, \"local_evidence\"), (6, \"direct\")])\ndef test_no_unnecessary_web(index, status):\n    h = Harness()\n    state = h.run(QUESTIONS[index], True)\n    assert state.status == status\n    assert h.opens == len(h.requests) == state.web_calls == 0\n    assert len(h.local_calls) == int(index != 6)\n    assert len(state.local_evidence) == (0 if index == 6 else 2)\n",
      "highlight": [
        [
          57,
          64
        ]
      ],
      "goal": "Assert permitted local evidence and direct tasks never search",
      "mentor": [
        "Even with permission enabled, strong or corrected local results should stay local. Direct text transformations do not require source evidence and should never open the provider either."
      ],
      "check": "Does permission mean the orchestrator must use web search?",
      "links": [
        65
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:66"
    },
    {
      "id": 67,
      "title": "Prove authorized web and weak local routes use one search",
      "phase": "Contract tests",
      "path": "tests/test_fallback.py",
      "snapshot": "import json\nfrom contextlib import contextmanager\nfrom pathlib import Path\nfrom dataclasses import replace\nimport httpx\nimport pytest\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_search_tool.providers import HttpSearchProvider, tavily_client\nfrom web_fallback.pipeline import resolve_evidence\nfrom web_fallback.policy import parse_allow_web, sanitize_query\nfrom web_fallback import cli\nROOT = Path(__file__).resolve().parents[3]\nROUTES = Path(__file__).resolve().parents[1] / \"fixtures/routes.jsonl\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCORRECTIONS = ROOT / \"ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl\"\nQUESTIONS = [json.loads(line)[\"question\"] for line in ROUTES.read_text().splitlines()]\nclass Harness:\n    def __init__(self, response=None, status=200):\n        self.chunks = load_chunks(CORPUS)\n        self.local_calls, self.opens, self.requests = [], 0, []\n        self.response = response if response is not None else {\"results\": [\n            {\"title\": \"Public fixture\", \"url\": \"https://docs.example/source\", \"content\": \"Fixture candidate evidence.\"}]}\n        self.status = status\n    def correct(self, question):\n        self.local_calls.append(question)\n        embedder = get_embeddings(fixture=True)\n        index = build_index(self.chunks, embedder)\n        return corrective_retrieve(correction_fixture(CORRECTIONS), question, index, embedder)\n\n    def handler(self, request):\n        self.requests.append(request)\n        assert str(request.url) == \"https://api.tavily.com/search\"\n        assert request.method == \"POST\"\n        return httpx.Response(self.status, json=self.response)\n\n    @contextmanager\n    def provider(self):\n        self.opens += 1\n        with tavily_client(\"fixture-only\", transport=httpx.MockTransport(self.handler)) as client:\n            yield HttpSearchProvider(client)\n    def run(self, question, allow_web=False):\n        return resolve_evidence(question, self.chunks, router_fixture(ROUTES), self.correct,\n                                self.provider, allow_web=allow_web)\n@pytest.mark.parametrize(\"index\", [0, 3, 7])\ndef test_deny_every_path(index):\n    h = Harness()\n    result = h.run(QUESTIONS[index])\n    assert (result.status, result.reason) == (\"refused\", \"web_permission_required\")\n    assert result.web_calls == h.opens == len(h.requests) == 0\n    assert not result.http_attempts and result.search_query is None\n    assert len(h.local_calls) == int(index in (3, 7))\n@pytest.mark.parametrize(\"index,status\", [(4, \"local_evidence\"), (5, \"local_evidence\"), (6, \"direct\")])\ndef test_no_unnecessary_web(index, status):\n    h = Harness()\n    state = h.run(QUESTIONS[index], True)\n    assert state.status == status\n    assert h.opens == len(h.requests) == state.web_calls == 0\n    assert len(h.local_calls) == int(index != 6)\n    assert len(state.local_evidence) == (0 if index == 6 else 2)\n@pytest.mark.parametrize(\"index\", [0, 3])\ndef test_allowed_paths(index):\n    h = Harness()\n    state = h.run(QUESTIONS[index], True)\n    assert state.status == \"web_evidence\"\n    assert h.opens == len(h.requests) == state.web_calls == len(state.http_attempts) == 1\n    assert json.loads(h.requests[0].content)[\"query\"] == QUESTIONS[index]\n    assert state.search_query == QUESTIONS[index]\n",
      "highlight": [
        [
          65,
          72
        ]
      ],
      "goal": "Prove authorized web and weak local routes use one search",
      "mentor": [
        "With explicit true permission, send both actual web and weak local routes through the same gate. Verify the real HTTP body contains only sanitized original question terms."
      ],
      "check": "Does the weak-local web query include retrieved passages?",
      "links": [
        66
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:67"
    },
    {
      "id": 68,
      "title": "Check actual provider provenance and web candidate metadata",
      "phase": "Contract tests",
      "path": "tests/test_fallback.py",
      "snapshot": "import json\nfrom contextlib import contextmanager\nfrom pathlib import Path\nfrom dataclasses import replace\nimport httpx\nimport pytest\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_search_tool.providers import HttpSearchProvider, tavily_client\nfrom web_fallback.pipeline import resolve_evidence\nfrom web_fallback.policy import parse_allow_web, sanitize_query\nfrom web_fallback import cli\nROOT = Path(__file__).resolve().parents[3]\nROUTES = Path(__file__).resolve().parents[1] / \"fixtures/routes.jsonl\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCORRECTIONS = ROOT / \"ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl\"\nQUESTIONS = [json.loads(line)[\"question\"] for line in ROUTES.read_text().splitlines()]\nclass Harness:\n    def __init__(self, response=None, status=200):\n        self.chunks = load_chunks(CORPUS)\n        self.local_calls, self.opens, self.requests = [], 0, []\n        self.response = response if response is not None else {\"results\": [\n            {\"title\": \"Public fixture\", \"url\": \"https://docs.example/source\", \"content\": \"Fixture candidate evidence.\"}]}\n        self.status = status\n    def correct(self, question):\n        self.local_calls.append(question)\n        embedder = get_embeddings(fixture=True)\n        index = build_index(self.chunks, embedder)\n        return corrective_retrieve(correction_fixture(CORRECTIONS), question, index, embedder)\n\n    def handler(self, request):\n        self.requests.append(request)\n        assert str(request.url) == \"https://api.tavily.com/search\"\n        assert request.method == \"POST\"\n        return httpx.Response(self.status, json=self.response)\n\n    @contextmanager\n    def provider(self):\n        self.opens += 1\n        with tavily_client(\"fixture-only\", transport=httpx.MockTransport(self.handler)) as client:\n            yield HttpSearchProvider(client)\n    def run(self, question, allow_web=False):\n        return resolve_evidence(question, self.chunks, router_fixture(ROUTES), self.correct,\n                                self.provider, allow_web=allow_web)\n@pytest.mark.parametrize(\"index\", [0, 3, 7])\ndef test_deny_every_path(index):\n    h = Harness()\n    result = h.run(QUESTIONS[index])\n    assert (result.status, result.reason) == (\"refused\", \"web_permission_required\")\n    assert result.web_calls == h.opens == len(h.requests) == 0\n    assert not result.http_attempts and result.search_query is None\n    assert len(h.local_calls) == int(index in (3, 7))\n@pytest.mark.parametrize(\"index,status\", [(4, \"local_evidence\"), (5, \"local_evidence\"), (6, \"direct\")])\ndef test_no_unnecessary_web(index, status):\n    h = Harness()\n    state = h.run(QUESTIONS[index], True)\n    assert state.status == status\n    assert h.opens == len(h.requests) == state.web_calls == 0\n    assert len(h.local_calls) == int(index != 6)\n    assert len(state.local_evidence) == (0 if index == 6 else 2)\n@pytest.mark.parametrize(\"index\", [0, 3])\ndef test_allowed_paths(index):\n    h = Harness()\n    state = h.run(QUESTIONS[index], True)\n    assert state.status == \"web_evidence\"\n    assert h.opens == len(h.requests) == state.web_calls == len(state.http_attempts) == 1\n    assert json.loads(h.requests[0].content)[\"query\"] == QUESTIONS[index]\n    assert state.search_query == QUESTIONS[index]\n    evidence = state.web_evidence[0]\n    assert (evidence.id, evidence.source_type, evidence.url) == (\"W1\", \"web\", \"https://docs.example/source\")\n    assert evidence.text == \"Fixture candidate evidence.\"\n    assert (evidence.file, evidence.page, evidence.score) == (None, None, None)\n    assert state.local_status == (\"weak_evidence\" if index == 3 else None)\n",
      "highlight": [
        [
          73,
          77
        ]
      ],
      "goal": "Check actual provider provenance and web candidate metadata",
      "mentor": [
        "The real D01 provider returns normalized SearchHit records. Verify the new evidence adapter preserves its exact provided URL, snippet, title and an explicitly tagged source identifier."
      ],
      "check": "Do web candidates have made-up page numbers?",
      "links": [
        67
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:68"
    },
    {
      "id": 69,
      "title": "Inspect actual sanitized wire payload and audit categories",
      "phase": "Contract tests",
      "path": "tests/test_fallback.py",
      "snapshot": "import json\nfrom contextlib import contextmanager\nfrom pathlib import Path\nfrom dataclasses import replace\nimport httpx\nimport pytest\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_search_tool.providers import HttpSearchProvider, tavily_client\nfrom web_fallback.pipeline import resolve_evidence\nfrom web_fallback.policy import parse_allow_web, sanitize_query\nfrom web_fallback import cli\nROOT = Path(__file__).resolve().parents[3]\nROUTES = Path(__file__).resolve().parents[1] / \"fixtures/routes.jsonl\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCORRECTIONS = ROOT / \"ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl\"\nQUESTIONS = [json.loads(line)[\"question\"] for line in ROUTES.read_text().splitlines()]\nclass Harness:\n    def __init__(self, response=None, status=200):\n        self.chunks = load_chunks(CORPUS)\n        self.local_calls, self.opens, self.requests = [], 0, []\n        self.response = response if response is not None else {\"results\": [\n            {\"title\": \"Public fixture\", \"url\": \"https://docs.example/source\", \"content\": \"Fixture candidate evidence.\"}]}\n        self.status = status\n    def correct(self, question):\n        self.local_calls.append(question)\n        embedder = get_embeddings(fixture=True)\n        index = build_index(self.chunks, embedder)\n        return corrective_retrieve(correction_fixture(CORRECTIONS), question, index, embedder)\n\n    def handler(self, request):\n        self.requests.append(request)\n        assert str(request.url) == \"https://api.tavily.com/search\"\n        assert request.method == \"POST\"\n        return httpx.Response(self.status, json=self.response)\n\n    @contextmanager\n    def provider(self):\n        self.opens += 1\n        with tavily_client(\"fixture-only\", transport=httpx.MockTransport(self.handler)) as client:\n            yield HttpSearchProvider(client)\n    def run(self, question, allow_web=False):\n        return resolve_evidence(question, self.chunks, router_fixture(ROUTES), self.correct,\n                                self.provider, allow_web=allow_web)\n@pytest.mark.parametrize(\"index\", [0, 3, 7])\ndef test_deny_every_path(index):\n    h = Harness()\n    result = h.run(QUESTIONS[index])\n    assert (result.status, result.reason) == (\"refused\", \"web_permission_required\")\n    assert result.web_calls == h.opens == len(h.requests) == 0\n    assert not result.http_attempts and result.search_query is None\n    assert len(h.local_calls) == int(index in (3, 7))\n@pytest.mark.parametrize(\"index,status\", [(4, \"local_evidence\"), (5, \"local_evidence\"), (6, \"direct\")])\ndef test_no_unnecessary_web(index, status):\n    h = Harness()\n    state = h.run(QUESTIONS[index], True)\n    assert state.status == status\n    assert h.opens == len(h.requests) == state.web_calls == 0\n    assert len(h.local_calls) == int(index != 6)\n    assert len(state.local_evidence) == (0 if index == 6 else 2)\n@pytest.mark.parametrize(\"index\", [0, 3])\ndef test_allowed_paths(index):\n    h = Harness()\n    state = h.run(QUESTIONS[index], True)\n    assert state.status == \"web_evidence\"\n    assert h.opens == len(h.requests) == state.web_calls == len(state.http_attempts) == 1\n    assert json.loads(h.requests[0].content)[\"query\"] == QUESTIONS[index]\n    assert state.search_query == QUESTIONS[index]\n    evidence = state.web_evidence[0]\n    assert (evidence.id, evidence.source_type, evidence.url) == (\"W1\", \"web\", \"https://docs.example/source\")\n    assert evidence.text == \"Fixture candidate evidence.\"\n    assert (evidence.file, evidence.page, evidence.score) == (None, None, None)\n    assert state.local_status == (\"weak_evidence\" if index == 3 else None)\ndef test_redaction_on_wire():\n    h = Harness()\n    state = h.run(QUESTIONS[1], True)\n    payload = json.loads(h.requests[0].content)\n    assert payload == {\"query\": \"vector index\", \"max_results\": 5, \"search_depth\": \"basic\"}\n    assert state.search_query == \"vector index\" and state.redactions == (\"email\", \"phone\")\n    assert \"alice@example.com\" not in repr(state) and \"555-0100\" not in repr(state)\n",
      "highlight": [
        [
          78,
          84
        ]
      ],
      "goal": "Inspect actual sanitized wire payload and audit categories",
      "mentor": [
        "Use a query containing fictional email and telephone data. Capture the real HTTP serialization, prove that only public search terms are sent and check the audit categories."
      ],
      "check": "What is actually transmitted for the email and phone fixture?",
      "links": [
        68
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:69"
    },
    {
      "id": 70,
      "title": "Reject dangerous or unsupported inputs without provider access",
      "phase": "Contract tests",
      "path": "tests/test_fallback.py",
      "snapshot": "import json\nfrom contextlib import contextmanager\nfrom pathlib import Path\nfrom dataclasses import replace\nimport httpx\nimport pytest\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_search_tool.providers import HttpSearchProvider, tavily_client\nfrom web_fallback.pipeline import resolve_evidence\nfrom web_fallback.policy import parse_allow_web, sanitize_query\nfrom web_fallback import cli\nROOT = Path(__file__).resolve().parents[3]\nROUTES = Path(__file__).resolve().parents[1] / \"fixtures/routes.jsonl\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCORRECTIONS = ROOT / \"ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl\"\nQUESTIONS = [json.loads(line)[\"question\"] for line in ROUTES.read_text().splitlines()]\nclass Harness:\n    def __init__(self, response=None, status=200):\n        self.chunks = load_chunks(CORPUS)\n        self.local_calls, self.opens, self.requests = [], 0, []\n        self.response = response if response is not None else {\"results\": [\n            {\"title\": \"Public fixture\", \"url\": \"https://docs.example/source\", \"content\": \"Fixture candidate evidence.\"}]}\n        self.status = status\n    def correct(self, question):\n        self.local_calls.append(question)\n        embedder = get_embeddings(fixture=True)\n        index = build_index(self.chunks, embedder)\n        return corrective_retrieve(correction_fixture(CORRECTIONS), question, index, embedder)\n\n    def handler(self, request):\n        self.requests.append(request)\n        assert str(request.url) == \"https://api.tavily.com/search\"\n        assert request.method == \"POST\"\n        return httpx.Response(self.status, json=self.response)\n\n    @contextmanager\n    def provider(self):\n        self.opens += 1\n        with tavily_client(\"fixture-only\", transport=httpx.MockTransport(self.handler)) as client:\n            yield HttpSearchProvider(client)\n    def run(self, question, allow_web=False):\n        return resolve_evidence(question, self.chunks, router_fixture(ROUTES), self.correct,\n                                self.provider, allow_web=allow_web)\n@pytest.mark.parametrize(\"index\", [0, 3, 7])\ndef test_deny_every_path(index):\n    h = Harness()\n    result = h.run(QUESTIONS[index])\n    assert (result.status, result.reason) == (\"refused\", \"web_permission_required\")\n    assert result.web_calls == h.opens == len(h.requests) == 0\n    assert not result.http_attempts and result.search_query is None\n    assert len(h.local_calls) == int(index in (3, 7))\n@pytest.mark.parametrize(\"index,status\", [(4, \"local_evidence\"), (5, \"local_evidence\"), (6, \"direct\")])\ndef test_no_unnecessary_web(index, status):\n    h = Harness()\n    state = h.run(QUESTIONS[index], True)\n    assert state.status == status\n    assert h.opens == len(h.requests) == state.web_calls == 0\n    assert len(h.local_calls) == int(index != 6)\n    assert len(state.local_evidence) == (0 if index == 6 else 2)\n@pytest.mark.parametrize(\"index\", [0, 3])\ndef test_allowed_paths(index):\n    h = Harness()\n    state = h.run(QUESTIONS[index], True)\n    assert state.status == \"web_evidence\"\n    assert h.opens == len(h.requests) == state.web_calls == len(state.http_attempts) == 1\n    assert json.loads(h.requests[0].content)[\"query\"] == QUESTIONS[index]\n    assert state.search_query == QUESTIONS[index]\n    evidence = state.web_evidence[0]\n    assert (evidence.id, evidence.source_type, evidence.url) == (\"W1\", \"web\", \"https://docs.example/source\")\n    assert evidence.text == \"Fixture candidate evidence.\"\n    assert (evidence.file, evidence.page, evidence.score) == (None, None, None)\n    assert state.local_status == (\"weak_evidence\" if index == 3 else None)\ndef test_redaction_on_wire():\n    h = Harness()\n    state = h.run(QUESTIONS[1], True)\n    payload = json.loads(h.requests[0].content)\n    assert payload == {\"query\": \"vector index\", \"max_results\": 5, \"search_depth\": \"basic\"}\n    assert state.search_query == \"vector index\" and state.redactions == (\"email\", \"phone\")\n    assert \"alice@example.com\" not in repr(state) and \"555-0100\" not in repr(state)\n@pytest.mark.parametrize(\"question\", [\n    \"vector index password=example-secret\", \"alice@example.com\", \"https://example.com/private\",\n    \"vector index /home/private\", \"café\", \"vector\\nindex\", \"vector abcdefghijklmnopqrstuvwxyz\",\n    \"vector account number 1234\", \"vector index @unknown\", \"1234-5678-9012-3456\"])\ndef test_unsafe_sanitizer(question):\n    with pytest.raises(ValueError):\n        sanitize_query(question)\n",
      "highlight": [
        [
          85,
          91
        ]
      ],
      "goal": "Reject dangerous or unsupported inputs without provider access",
      "mentor": [
        "Some sensitive text cannot reliably be scrubbed. Test a credential-marked query, redaction-only inputs, private path syntax, unsupported Unicode, controls and long token-like segments before search."
      ],
      "check": "Why not send a query that contains only a redacted identifier?",
      "links": [
        69
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:70"
    },
    {
      "id": 71,
      "title": "Observe credential refusal and enforce the exact Boolean contract",
      "phase": "Contract tests",
      "path": "tests/test_fallback.py",
      "snapshot": "import json\nfrom contextlib import contextmanager\nfrom pathlib import Path\nfrom dataclasses import replace\nimport httpx\nimport pytest\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_search_tool.providers import HttpSearchProvider, tavily_client\nfrom web_fallback.pipeline import resolve_evidence\nfrom web_fallback.policy import parse_allow_web, sanitize_query\nfrom web_fallback import cli\nROOT = Path(__file__).resolve().parents[3]\nROUTES = Path(__file__).resolve().parents[1] / \"fixtures/routes.jsonl\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCORRECTIONS = ROOT / \"ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl\"\nQUESTIONS = [json.loads(line)[\"question\"] for line in ROUTES.read_text().splitlines()]\nclass Harness:\n    def __init__(self, response=None, status=200):\n        self.chunks = load_chunks(CORPUS)\n        self.local_calls, self.opens, self.requests = [], 0, []\n        self.response = response if response is not None else {\"results\": [\n            {\"title\": \"Public fixture\", \"url\": \"https://docs.example/source\", \"content\": \"Fixture candidate evidence.\"}]}\n        self.status = status\n    def correct(self, question):\n        self.local_calls.append(question)\n        embedder = get_embeddings(fixture=True)\n        index = build_index(self.chunks, embedder)\n        return corrective_retrieve(correction_fixture(CORRECTIONS), question, index, embedder)\n\n    def handler(self, request):\n        self.requests.append(request)\n        assert str(request.url) == \"https://api.tavily.com/search\"\n        assert request.method == \"POST\"\n        return httpx.Response(self.status, json=self.response)\n\n    @contextmanager\n    def provider(self):\n        self.opens += 1\n        with tavily_client(\"fixture-only\", transport=httpx.MockTransport(self.handler)) as client:\n            yield HttpSearchProvider(client)\n    def run(self, question, allow_web=False):\n        return resolve_evidence(question, self.chunks, router_fixture(ROUTES), self.correct,\n                                self.provider, allow_web=allow_web)\n@pytest.mark.parametrize(\"index\", [0, 3, 7])\ndef test_deny_every_path(index):\n    h = Harness()\n    result = h.run(QUESTIONS[index])\n    assert (result.status, result.reason) == (\"refused\", \"web_permission_required\")\n    assert result.web_calls == h.opens == len(h.requests) == 0\n    assert not result.http_attempts and result.search_query is None\n    assert len(h.local_calls) == int(index in (3, 7))\n@pytest.mark.parametrize(\"index,status\", [(4, \"local_evidence\"), (5, \"local_evidence\"), (6, \"direct\")])\ndef test_no_unnecessary_web(index, status):\n    h = Harness()\n    state = h.run(QUESTIONS[index], True)\n    assert state.status == status\n    assert h.opens == len(h.requests) == state.web_calls == 0\n    assert len(h.local_calls) == int(index != 6)\n    assert len(state.local_evidence) == (0 if index == 6 else 2)\n@pytest.mark.parametrize(\"index\", [0, 3])\ndef test_allowed_paths(index):\n    h = Harness()\n    state = h.run(QUESTIONS[index], True)\n    assert state.status == \"web_evidence\"\n    assert h.opens == len(h.requests) == state.web_calls == len(state.http_attempts) == 1\n    assert json.loads(h.requests[0].content)[\"query\"] == QUESTIONS[index]\n    assert state.search_query == QUESTIONS[index]\n    evidence = state.web_evidence[0]\n    assert (evidence.id, evidence.source_type, evidence.url) == (\"W1\", \"web\", \"https://docs.example/source\")\n    assert evidence.text == \"Fixture candidate evidence.\"\n    assert (evidence.file, evidence.page, evidence.score) == (None, None, None)\n    assert state.local_status == (\"weak_evidence\" if index == 3 else None)\ndef test_redaction_on_wire():\n    h = Harness()\n    state = h.run(QUESTIONS[1], True)\n    payload = json.loads(h.requests[0].content)\n    assert payload == {\"query\": \"vector index\", \"max_results\": 5, \"search_depth\": \"basic\"}\n    assert state.search_query == \"vector index\" and state.redactions == (\"email\", \"phone\")\n    assert \"alice@example.com\" not in repr(state) and \"555-0100\" not in repr(state)\n@pytest.mark.parametrize(\"question\", [\n    \"vector index password=example-secret\", \"alice@example.com\", \"https://example.com/private\",\n    \"vector index /home/private\", \"café\", \"vector\\nindex\", \"vector abcdefghijklmnopqrstuvwxyz\",\n    \"vector account number 1234\", \"vector index @unknown\", \"1234-5678-9012-3456\"])\ndef test_unsafe_sanitizer(question):\n    with pytest.raises(ValueError):\n        sanitize_query(question)\ndef test_unsafe_gate():\n    h = Harness()\n    state = h.run(QUESTIONS[2], True)\n    assert (state.status, state.reason) == (\"refused\", \"unsafe_search_query\")\n    assert h.opens == len(h.requests) == state.web_calls == 0\n    with pytest.raises(ValueError):\n        h.run(QUESTIONS[0], \"false\")\n",
      "highlight": [
        [
          92,
          98
        ]
      ],
      "goal": "Observe credential refusal and enforce the exact Boolean contract",
      "mentor": [
        "A model recommendation and true permission are still insufficient when query safety fails. Test the credential-marked route and ensure truthy strings do not bypass the public permission contract."
      ],
      "check": "Can the string false authorize the public pipeline?",
      "links": [
        70
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:71"
    },
    {
      "id": 72,
      "title": "Test configured default and strict environment parsing",
      "phase": "Contract tests",
      "path": "tests/test_fallback.py",
      "snapshot": "import json\nfrom contextlib import contextmanager\nfrom pathlib import Path\nfrom dataclasses import replace\nimport httpx\nimport pytest\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_search_tool.providers import HttpSearchProvider, tavily_client\nfrom web_fallback.pipeline import resolve_evidence\nfrom web_fallback.policy import parse_allow_web, sanitize_query\nfrom web_fallback import cli\nROOT = Path(__file__).resolve().parents[3]\nROUTES = Path(__file__).resolve().parents[1] / \"fixtures/routes.jsonl\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCORRECTIONS = ROOT / \"ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl\"\nQUESTIONS = [json.loads(line)[\"question\"] for line in ROUTES.read_text().splitlines()]\nclass Harness:\n    def __init__(self, response=None, status=200):\n        self.chunks = load_chunks(CORPUS)\n        self.local_calls, self.opens, self.requests = [], 0, []\n        self.response = response if response is not None else {\"results\": [\n            {\"title\": \"Public fixture\", \"url\": \"https://docs.example/source\", \"content\": \"Fixture candidate evidence.\"}]}\n        self.status = status\n    def correct(self, question):\n        self.local_calls.append(question)\n        embedder = get_embeddings(fixture=True)\n        index = build_index(self.chunks, embedder)\n        return corrective_retrieve(correction_fixture(CORRECTIONS), question, index, embedder)\n\n    def handler(self, request):\n        self.requests.append(request)\n        assert str(request.url) == \"https://api.tavily.com/search\"\n        assert request.method == \"POST\"\n        return httpx.Response(self.status, json=self.response)\n\n    @contextmanager\n    def provider(self):\n        self.opens += 1\n        with tavily_client(\"fixture-only\", transport=httpx.MockTransport(self.handler)) as client:\n            yield HttpSearchProvider(client)\n    def run(self, question, allow_web=False):\n        return resolve_evidence(question, self.chunks, router_fixture(ROUTES), self.correct,\n                                self.provider, allow_web=allow_web)\n@pytest.mark.parametrize(\"index\", [0, 3, 7])\ndef test_deny_every_path(index):\n    h = Harness()\n    result = h.run(QUESTIONS[index])\n    assert (result.status, result.reason) == (\"refused\", \"web_permission_required\")\n    assert result.web_calls == h.opens == len(h.requests) == 0\n    assert not result.http_attempts and result.search_query is None\n    assert len(h.local_calls) == int(index in (3, 7))\n@pytest.mark.parametrize(\"index,status\", [(4, \"local_evidence\"), (5, \"local_evidence\"), (6, \"direct\")])\ndef test_no_unnecessary_web(index, status):\n    h = Harness()\n    state = h.run(QUESTIONS[index], True)\n    assert state.status == status\n    assert h.opens == len(h.requests) == state.web_calls == 0\n    assert len(h.local_calls) == int(index != 6)\n    assert len(state.local_evidence) == (0 if index == 6 else 2)\n@pytest.mark.parametrize(\"index\", [0, 3])\ndef test_allowed_paths(index):\n    h = Harness()\n    state = h.run(QUESTIONS[index], True)\n    assert state.status == \"web_evidence\"\n    assert h.opens == len(h.requests) == state.web_calls == len(state.http_attempts) == 1\n    assert json.loads(h.requests[0].content)[\"query\"] == QUESTIONS[index]\n    assert state.search_query == QUESTIONS[index]\n    evidence = state.web_evidence[0]\n    assert (evidence.id, evidence.source_type, evidence.url) == (\"W1\", \"web\", \"https://docs.example/source\")\n    assert evidence.text == \"Fixture candidate evidence.\"\n    assert (evidence.file, evidence.page, evidence.score) == (None, None, None)\n    assert state.local_status == (\"weak_evidence\" if index == 3 else None)\ndef test_redaction_on_wire():\n    h = Harness()\n    state = h.run(QUESTIONS[1], True)\n    payload = json.loads(h.requests[0].content)\n    assert payload == {\"query\": \"vector index\", \"max_results\": 5, \"search_depth\": \"basic\"}\n    assert state.search_query == \"vector index\" and state.redactions == (\"email\", \"phone\")\n    assert \"alice@example.com\" not in repr(state) and \"555-0100\" not in repr(state)\n@pytest.mark.parametrize(\"question\", [\n    \"vector index password=example-secret\", \"alice@example.com\", \"https://example.com/private\",\n    \"vector index /home/private\", \"café\", \"vector\\nindex\", \"vector abcdefghijklmnopqrstuvwxyz\",\n    \"vector account number 1234\", \"vector index @unknown\", \"1234-5678-9012-3456\"])\ndef test_unsafe_sanitizer(question):\n    with pytest.raises(ValueError):\n        sanitize_query(question)\ndef test_unsafe_gate():\n    h = Harness()\n    state = h.run(QUESTIONS[2], True)\n    assert (state.status, state.reason) == (\"refused\", \"unsafe_search_query\")\n    assert h.opens == len(h.requests) == state.web_calls == 0\n    with pytest.raises(ValueError):\n        h.run(QUESTIONS[0], \"false\")\n@pytest.mark.parametrize(\"raw,expected\", [(None, False), (\"false\", False), (\"TRUE\", True), (\" true \", True)])\ndef test_valid_permission(raw, expected):\n    assert parse_allow_web(raw) is expected\n\n\n@pytest.mark.parametrize(\"raw\", [\"\", \"yes\", \"1\", \"on\"])\ndef test_invalid_permission(raw):\n    with pytest.raises(ValueError): parse_allow_web(raw)\n",
      "highlight": [
        [
          99,
          106
        ]
      ],
      "goal": "Test configured default and strict environment parsing",
      "mentor": [
        "Environment values are strings, not Python booleans. Verify missing, true, false and malformed configuration independently and ensure the parser never accepts generic nonempty string truthiness."
      ],
      "check": "Will ALLOW_WEB=1 enable external search?",
      "links": [
        71
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:72"
    },
    {
      "id": 73,
      "title": "Verify permitted empty and failed provider outcomes refuse",
      "phase": "Contract tests",
      "path": "tests/test_fallback.py",
      "snapshot": "import json\nfrom contextlib import contextmanager\nfrom pathlib import Path\nfrom dataclasses import replace\nimport httpx\nimport pytest\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_search_tool.providers import HttpSearchProvider, tavily_client\nfrom web_fallback.pipeline import resolve_evidence\nfrom web_fallback.policy import parse_allow_web, sanitize_query\nfrom web_fallback import cli\nROOT = Path(__file__).resolve().parents[3]\nROUTES = Path(__file__).resolve().parents[1] / \"fixtures/routes.jsonl\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCORRECTIONS = ROOT / \"ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl\"\nQUESTIONS = [json.loads(line)[\"question\"] for line in ROUTES.read_text().splitlines()]\nclass Harness:\n    def __init__(self, response=None, status=200):\n        self.chunks = load_chunks(CORPUS)\n        self.local_calls, self.opens, self.requests = [], 0, []\n        self.response = response if response is not None else {\"results\": [\n            {\"title\": \"Public fixture\", \"url\": \"https://docs.example/source\", \"content\": \"Fixture candidate evidence.\"}]}\n        self.status = status\n    def correct(self, question):\n        self.local_calls.append(question)\n        embedder = get_embeddings(fixture=True)\n        index = build_index(self.chunks, embedder)\n        return corrective_retrieve(correction_fixture(CORRECTIONS), question, index, embedder)\n\n    def handler(self, request):\n        self.requests.append(request)\n        assert str(request.url) == \"https://api.tavily.com/search\"\n        assert request.method == \"POST\"\n        return httpx.Response(self.status, json=self.response)\n\n    @contextmanager\n    def provider(self):\n        self.opens += 1\n        with tavily_client(\"fixture-only\", transport=httpx.MockTransport(self.handler)) as client:\n            yield HttpSearchProvider(client)\n    def run(self, question, allow_web=False):\n        return resolve_evidence(question, self.chunks, router_fixture(ROUTES), self.correct,\n                                self.provider, allow_web=allow_web)\n@pytest.mark.parametrize(\"index\", [0, 3, 7])\ndef test_deny_every_path(index):\n    h = Harness()\n    result = h.run(QUESTIONS[index])\n    assert (result.status, result.reason) == (\"refused\", \"web_permission_required\")\n    assert result.web_calls == h.opens == len(h.requests) == 0\n    assert not result.http_attempts and result.search_query is None\n    assert len(h.local_calls) == int(index in (3, 7))\n@pytest.mark.parametrize(\"index,status\", [(4, \"local_evidence\"), (5, \"local_evidence\"), (6, \"direct\")])\ndef test_no_unnecessary_web(index, status):\n    h = Harness()\n    state = h.run(QUESTIONS[index], True)\n    assert state.status == status\n    assert h.opens == len(h.requests) == state.web_calls == 0\n    assert len(h.local_calls) == int(index != 6)\n    assert len(state.local_evidence) == (0 if index == 6 else 2)\n@pytest.mark.parametrize(\"index\", [0, 3])\ndef test_allowed_paths(index):\n    h = Harness()\n    state = h.run(QUESTIONS[index], True)\n    assert state.status == \"web_evidence\"\n    assert h.opens == len(h.requests) == state.web_calls == len(state.http_attempts) == 1\n    assert json.loads(h.requests[0].content)[\"query\"] == QUESTIONS[index]\n    assert state.search_query == QUESTIONS[index]\n    evidence = state.web_evidence[0]\n    assert (evidence.id, evidence.source_type, evidence.url) == (\"W1\", \"web\", \"https://docs.example/source\")\n    assert evidence.text == \"Fixture candidate evidence.\"\n    assert (evidence.file, evidence.page, evidence.score) == (None, None, None)\n    assert state.local_status == (\"weak_evidence\" if index == 3 else None)\ndef test_redaction_on_wire():\n    h = Harness()\n    state = h.run(QUESTIONS[1], True)\n    payload = json.loads(h.requests[0].content)\n    assert payload == {\"query\": \"vector index\", \"max_results\": 5, \"search_depth\": \"basic\"}\n    assert state.search_query == \"vector index\" and state.redactions == (\"email\", \"phone\")\n    assert \"alice@example.com\" not in repr(state) and \"555-0100\" not in repr(state)\n@pytest.mark.parametrize(\"question\", [\n    \"vector index password=example-secret\", \"alice@example.com\", \"https://example.com/private\",\n    \"vector index /home/private\", \"café\", \"vector\\nindex\", \"vector abcdefghijklmnopqrstuvwxyz\",\n    \"vector account number 1234\", \"vector index @unknown\", \"1234-5678-9012-3456\"])\ndef test_unsafe_sanitizer(question):\n    with pytest.raises(ValueError):\n        sanitize_query(question)\ndef test_unsafe_gate():\n    h = Harness()\n    state = h.run(QUESTIONS[2], True)\n    assert (state.status, state.reason) == (\"refused\", \"unsafe_search_query\")\n    assert h.opens == len(h.requests) == state.web_calls == 0\n    with pytest.raises(ValueError):\n        h.run(QUESTIONS[0], \"false\")\n@pytest.mark.parametrize(\"raw,expected\", [(None, False), (\"false\", False), (\"TRUE\", True), (\" true \", True)])\ndef test_valid_permission(raw, expected):\n    assert parse_allow_web(raw) is expected\n\n\n@pytest.mark.parametrize(\"raw\", [\"\", \"yes\", \"1\", \"on\"])\ndef test_invalid_permission(raw):\n    with pytest.raises(ValueError): parse_allow_web(raw)\n@pytest.mark.parametrize(\"response,http_status,reason\", [\n    ({\"results\": []}, 200, \"no_web_evidence\"),\n    ({\"results\": [{\"title\": \"x\", \"url\": \"file:///private\", \"content\": \"x\"}]}, 200, \"search_invalid_url\"),\n    ({\"results\": \"bad\"}, 200, \"search_invalid_results\"),\n    ({\"error\": \"unavailable\"}, 503, \"search_transient_http\")])\ndef test_failed_search(response, http_status, reason):\n    h = Harness(response, http_status)\n    state = h.run(QUESTIONS[0], True)\n",
      "highlight": [
        [
          107,
          114
        ]
      ],
      "goal": "Verify permitted empty and failed provider outcomes refuse",
      "mentor": [
        "A permitted web call can return no usable evidence or fail at the HTTP boundary. Test empty results, invalid URLs, malformed response and server failure without hidden retries."
      ],
      "check": "What happens when permission is true but search fails?",
      "links": [
        72
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:73"
    },
    {
      "id": 74,
      "title": "Assert failure counts and deduplicate returned URLs",
      "phase": "Contract tests",
      "path": "tests/test_fallback.py",
      "snapshot": "import json\nfrom contextlib import contextmanager\nfrom pathlib import Path\nfrom dataclasses import replace\nimport httpx\nimport pytest\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_search_tool.providers import HttpSearchProvider, tavily_client\nfrom web_fallback.pipeline import resolve_evidence\nfrom web_fallback.policy import parse_allow_web, sanitize_query\nfrom web_fallback import cli\nROOT = Path(__file__).resolve().parents[3]\nROUTES = Path(__file__).resolve().parents[1] / \"fixtures/routes.jsonl\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCORRECTIONS = ROOT / \"ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl\"\nQUESTIONS = [json.loads(line)[\"question\"] for line in ROUTES.read_text().splitlines()]\nclass Harness:\n    def __init__(self, response=None, status=200):\n        self.chunks = load_chunks(CORPUS)\n        self.local_calls, self.opens, self.requests = [], 0, []\n        self.response = response if response is not None else {\"results\": [\n            {\"title\": \"Public fixture\", \"url\": \"https://docs.example/source\", \"content\": \"Fixture candidate evidence.\"}]}\n        self.status = status\n    def correct(self, question):\n        self.local_calls.append(question)\n        embedder = get_embeddings(fixture=True)\n        index = build_index(self.chunks, embedder)\n        return corrective_retrieve(correction_fixture(CORRECTIONS), question, index, embedder)\n\n    def handler(self, request):\n        self.requests.append(request)\n        assert str(request.url) == \"https://api.tavily.com/search\"\n        assert request.method == \"POST\"\n        return httpx.Response(self.status, json=self.response)\n\n    @contextmanager\n    def provider(self):\n        self.opens += 1\n        with tavily_client(\"fixture-only\", transport=httpx.MockTransport(self.handler)) as client:\n            yield HttpSearchProvider(client)\n    def run(self, question, allow_web=False):\n        return resolve_evidence(question, self.chunks, router_fixture(ROUTES), self.correct,\n                                self.provider, allow_web=allow_web)\n@pytest.mark.parametrize(\"index\", [0, 3, 7])\ndef test_deny_every_path(index):\n    h = Harness()\n    result = h.run(QUESTIONS[index])\n    assert (result.status, result.reason) == (\"refused\", \"web_permission_required\")\n    assert result.web_calls == h.opens == len(h.requests) == 0\n    assert not result.http_attempts and result.search_query is None\n    assert len(h.local_calls) == int(index in (3, 7))\n@pytest.mark.parametrize(\"index,status\", [(4, \"local_evidence\"), (5, \"local_evidence\"), (6, \"direct\")])\ndef test_no_unnecessary_web(index, status):\n    h = Harness()\n    state = h.run(QUESTIONS[index], True)\n    assert state.status == status\n    assert h.opens == len(h.requests) == state.web_calls == 0\n    assert len(h.local_calls) == int(index != 6)\n    assert len(state.local_evidence) == (0 if index == 6 else 2)\n@pytest.mark.parametrize(\"index\", [0, 3])\ndef test_allowed_paths(index):\n    h = Harness()\n    state = h.run(QUESTIONS[index], True)\n    assert state.status == \"web_evidence\"\n    assert h.opens == len(h.requests) == state.web_calls == len(state.http_attempts) == 1\n    assert json.loads(h.requests[0].content)[\"query\"] == QUESTIONS[index]\n    assert state.search_query == QUESTIONS[index]\n    evidence = state.web_evidence[0]\n    assert (evidence.id, evidence.source_type, evidence.url) == (\"W1\", \"web\", \"https://docs.example/source\")\n    assert evidence.text == \"Fixture candidate evidence.\"\n    assert (evidence.file, evidence.page, evidence.score) == (None, None, None)\n    assert state.local_status == (\"weak_evidence\" if index == 3 else None)\ndef test_redaction_on_wire():\n    h = Harness()\n    state = h.run(QUESTIONS[1], True)\n    payload = json.loads(h.requests[0].content)\n    assert payload == {\"query\": \"vector index\", \"max_results\": 5, \"search_depth\": \"basic\"}\n    assert state.search_query == \"vector index\" and state.redactions == (\"email\", \"phone\")\n    assert \"alice@example.com\" not in repr(state) and \"555-0100\" not in repr(state)\n@pytest.mark.parametrize(\"question\", [\n    \"vector index password=example-secret\", \"alice@example.com\", \"https://example.com/private\",\n    \"vector index /home/private\", \"café\", \"vector\\nindex\", \"vector abcdefghijklmnopqrstuvwxyz\",\n    \"vector account number 1234\", \"vector index @unknown\", \"1234-5678-9012-3456\"])\ndef test_unsafe_sanitizer(question):\n    with pytest.raises(ValueError):\n        sanitize_query(question)\ndef test_unsafe_gate():\n    h = Harness()\n    state = h.run(QUESTIONS[2], True)\n    assert (state.status, state.reason) == (\"refused\", \"unsafe_search_query\")\n    assert h.opens == len(h.requests) == state.web_calls == 0\n    with pytest.raises(ValueError):\n        h.run(QUESTIONS[0], \"false\")\n@pytest.mark.parametrize(\"raw,expected\", [(None, False), (\"false\", False), (\"TRUE\", True), (\" true \", True)])\ndef test_valid_permission(raw, expected):\n    assert parse_allow_web(raw) is expected\n\n\n@pytest.mark.parametrize(\"raw\", [\"\", \"yes\", \"1\", \"on\"])\ndef test_invalid_permission(raw):\n    with pytest.raises(ValueError): parse_allow_web(raw)\n@pytest.mark.parametrize(\"response,http_status,reason\", [\n    ({\"results\": []}, 200, \"no_web_evidence\"),\n    ({\"results\": [{\"title\": \"x\", \"url\": \"file:///private\", \"content\": \"x\"}]}, 200, \"search_invalid_url\"),\n    ({\"results\": \"bad\"}, 200, \"search_invalid_results\"),\n    ({\"error\": \"unavailable\"}, 503, \"search_transient_http\")])\ndef test_failed_search(response, http_status, reason):\n    h = Harness(response, http_status)\n    state = h.run(QUESTIONS[0], True)\n    assert state.status == \"refused\" and state.reason == reason\n    assert h.opens == len(h.requests) == state.web_calls == 1\n    assert len(state.http_attempts) == 1 and not state.web_evidence\n\n\ndef test_duplicate_urls():\n    item = {\"title\": \"x\", \"url\": \"https://docs.example/x\", \"content\": \"x\"}\n    state = Harness({\"results\": [item, item]}).run(QUESTIONS[0], True)\n    assert len(state.web_evidence) == 1\n",
      "highlight": [
        [
          115,
          123
        ]
      ],
      "goal": "Assert failure counts and deduplicate returned URLs",
      "mentor": [
        "Search failures must not be hidden by retry or fallback. Assert one actual attempt and no returned evidence; independently verify deduplication of repeated exact URL records."
      ],
      "check": "Why collapse duplicate exact URLs?",
      "links": [
        73
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:74"
    },
    {
      "id": 75,
      "title": "Retain previously accepted local evidence on refusal",
      "phase": "Contract tests",
      "path": "tests/test_fallback.py",
      "snapshot": "import json\nfrom contextlib import contextmanager\nfrom pathlib import Path\nfrom dataclasses import replace\nimport httpx\nimport pytest\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_search_tool.providers import HttpSearchProvider, tavily_client\nfrom web_fallback.pipeline import resolve_evidence\nfrom web_fallback.policy import parse_allow_web, sanitize_query\nfrom web_fallback import cli\nROOT = Path(__file__).resolve().parents[3]\nROUTES = Path(__file__).resolve().parents[1] / \"fixtures/routes.jsonl\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCORRECTIONS = ROOT / \"ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl\"\nQUESTIONS = [json.loads(line)[\"question\"] for line in ROUTES.read_text().splitlines()]\nclass Harness:\n    def __init__(self, response=None, status=200):\n        self.chunks = load_chunks(CORPUS)\n        self.local_calls, self.opens, self.requests = [], 0, []\n        self.response = response if response is not None else {\"results\": [\n            {\"title\": \"Public fixture\", \"url\": \"https://docs.example/source\", \"content\": \"Fixture candidate evidence.\"}]}\n        self.status = status\n    def correct(self, question):\n        self.local_calls.append(question)\n        embedder = get_embeddings(fixture=True)\n        index = build_index(self.chunks, embedder)\n        return corrective_retrieve(correction_fixture(CORRECTIONS), question, index, embedder)\n\n    def handler(self, request):\n        self.requests.append(request)\n        assert str(request.url) == \"https://api.tavily.com/search\"\n        assert request.method == \"POST\"\n        return httpx.Response(self.status, json=self.response)\n\n    @contextmanager\n    def provider(self):\n        self.opens += 1\n        with tavily_client(\"fixture-only\", transport=httpx.MockTransport(self.handler)) as client:\n            yield HttpSearchProvider(client)\n    def run(self, question, allow_web=False):\n        return resolve_evidence(question, self.chunks, router_fixture(ROUTES), self.correct,\n                                self.provider, allow_web=allow_web)\n@pytest.mark.parametrize(\"index\", [0, 3, 7])\ndef test_deny_every_path(index):\n    h = Harness()\n    result = h.run(QUESTIONS[index])\n    assert (result.status, result.reason) == (\"refused\", \"web_permission_required\")\n    assert result.web_calls == h.opens == len(h.requests) == 0\n    assert not result.http_attempts and result.search_query is None\n    assert len(h.local_calls) == int(index in (3, 7))\n@pytest.mark.parametrize(\"index,status\", [(4, \"local_evidence\"), (5, \"local_evidence\"), (6, \"direct\")])\ndef test_no_unnecessary_web(index, status):\n    h = Harness()\n    state = h.run(QUESTIONS[index], True)\n    assert state.status == status\n    assert h.opens == len(h.requests) == state.web_calls == 0\n    assert len(h.local_calls) == int(index != 6)\n    assert len(state.local_evidence) == (0 if index == 6 else 2)\n@pytest.mark.parametrize(\"index\", [0, 3])\ndef test_allowed_paths(index):\n    h = Harness()\n    state = h.run(QUESTIONS[index], True)\n    assert state.status == \"web_evidence\"\n    assert h.opens == len(h.requests) == state.web_calls == len(state.http_attempts) == 1\n    assert json.loads(h.requests[0].content)[\"query\"] == QUESTIONS[index]\n    assert state.search_query == QUESTIONS[index]\n    evidence = state.web_evidence[0]\n    assert (evidence.id, evidence.source_type, evidence.url) == (\"W1\", \"web\", \"https://docs.example/source\")\n    assert evidence.text == \"Fixture candidate evidence.\"\n    assert (evidence.file, evidence.page, evidence.score) == (None, None, None)\n    assert state.local_status == (\"weak_evidence\" if index == 3 else None)\ndef test_redaction_on_wire():\n    h = Harness()\n    state = h.run(QUESTIONS[1], True)\n    payload = json.loads(h.requests[0].content)\n    assert payload == {\"query\": \"vector index\", \"max_results\": 5, \"search_depth\": \"basic\"}\n    assert state.search_query == \"vector index\" and state.redactions == (\"email\", \"phone\")\n    assert \"alice@example.com\" not in repr(state) and \"555-0100\" not in repr(state)\n@pytest.mark.parametrize(\"question\", [\n    \"vector index password=example-secret\", \"alice@example.com\", \"https://example.com/private\",\n    \"vector index /home/private\", \"café\", \"vector\\nindex\", \"vector abcdefghijklmnopqrstuvwxyz\",\n    \"vector account number 1234\", \"vector index @unknown\", \"1234-5678-9012-3456\"])\ndef test_unsafe_sanitizer(question):\n    with pytest.raises(ValueError):\n        sanitize_query(question)\ndef test_unsafe_gate():\n    h = Harness()\n    state = h.run(QUESTIONS[2], True)\n    assert (state.status, state.reason) == (\"refused\", \"unsafe_search_query\")\n    assert h.opens == len(h.requests) == state.web_calls == 0\n    with pytest.raises(ValueError):\n        h.run(QUESTIONS[0], \"false\")\n@pytest.mark.parametrize(\"raw,expected\", [(None, False), (\"false\", False), (\"TRUE\", True), (\" true \", True)])\ndef test_valid_permission(raw, expected):\n    assert parse_allow_web(raw) is expected\n\n\n@pytest.mark.parametrize(\"raw\", [\"\", \"yes\", \"1\", \"on\"])\ndef test_invalid_permission(raw):\n    with pytest.raises(ValueError): parse_allow_web(raw)\n@pytest.mark.parametrize(\"response,http_status,reason\", [\n    ({\"results\": []}, 200, \"no_web_evidence\"),\n    ({\"results\": [{\"title\": \"x\", \"url\": \"file:///private\", \"content\": \"x\"}]}, 200, \"search_invalid_url\"),\n    ({\"results\": \"bad\"}, 200, \"search_invalid_results\"),\n    ({\"error\": \"unavailable\"}, 503, \"search_transient_http\")])\ndef test_failed_search(response, http_status, reason):\n    h = Harness(response, http_status)\n    state = h.run(QUESTIONS[0], True)\n    assert state.status == \"refused\" and state.reason == reason\n    assert h.opens == len(h.requests) == state.web_calls == 1\n    assert len(state.http_attempts) == 1 and not state.web_evidence\n\n\ndef test_duplicate_urls():\n    item = {\"title\": \"x\", \"url\": \"https://docs.example/x\", \"content\": \"x\"}\n    state = Harness({\"results\": [item, item]}).run(QUESTIONS[0], True)\n    assert len(state.web_evidence) == 1\ndef test_preserve_weak_local():\n    h = Harness()\n    state = h.run(QUESTIONS[7], False)\n    assert state.status == \"refused\" and state.local_status == \"weak_evidence\"\n    assert [e.id for e in state.local_evidence] == [\"E1\"]\n    assert state.local_evidence[0].source_type == \"local\"\n    assert state.local_evidence[0].file == \"fixture-cache.pdf\"\n    assert h.opens == len(h.requests) == 0\n",
      "highlight": [
        [
          124,
          131
        ]
      ],
      "goal": "Retain previously accepted local evidence on refusal",
      "mentor": [
        "An invalid corrective rewrite can still leave one original local hit. Verify denied fallback preserves that original passage and its file metadata without presenting a grounded final answer."
      ],
      "check": "Does refusal erase previously accepted local evidence?",
      "links": [
        74
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:75"
    },
    {
      "id": 76,
      "title": "Reject stale correction state before the guarded search",
      "phase": "Contract tests",
      "path": "tests/test_fallback.py",
      "snapshot": "import json\nfrom contextlib import contextmanager\nfrom pathlib import Path\nfrom dataclasses import replace\nimport httpx\nimport pytest\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_search_tool.providers import HttpSearchProvider, tavily_client\nfrom web_fallback.pipeline import resolve_evidence\nfrom web_fallback.policy import parse_allow_web, sanitize_query\nfrom web_fallback import cli\nROOT = Path(__file__).resolve().parents[3]\nROUTES = Path(__file__).resolve().parents[1] / \"fixtures/routes.jsonl\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCORRECTIONS = ROOT / \"ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl\"\nQUESTIONS = [json.loads(line)[\"question\"] for line in ROUTES.read_text().splitlines()]\nclass Harness:\n    def __init__(self, response=None, status=200):\n        self.chunks = load_chunks(CORPUS)\n        self.local_calls, self.opens, self.requests = [], 0, []\n        self.response = response if response is not None else {\"results\": [\n            {\"title\": \"Public fixture\", \"url\": \"https://docs.example/source\", \"content\": \"Fixture candidate evidence.\"}]}\n        self.status = status\n    def correct(self, question):\n        self.local_calls.append(question)\n        embedder = get_embeddings(fixture=True)\n        index = build_index(self.chunks, embedder)\n        return corrective_retrieve(correction_fixture(CORRECTIONS), question, index, embedder)\n\n    def handler(self, request):\n        self.requests.append(request)\n        assert str(request.url) == \"https://api.tavily.com/search\"\n        assert request.method == \"POST\"\n        return httpx.Response(self.status, json=self.response)\n\n    @contextmanager\n    def provider(self):\n        self.opens += 1\n        with tavily_client(\"fixture-only\", transport=httpx.MockTransport(self.handler)) as client:\n            yield HttpSearchProvider(client)\n    def run(self, question, allow_web=False):\n        return resolve_evidence(question, self.chunks, router_fixture(ROUTES), self.correct,\n                                self.provider, allow_web=allow_web)\n@pytest.mark.parametrize(\"index\", [0, 3, 7])\ndef test_deny_every_path(index):\n    h = Harness()\n    result = h.run(QUESTIONS[index])\n    assert (result.status, result.reason) == (\"refused\", \"web_permission_required\")\n    assert result.web_calls == h.opens == len(h.requests) == 0\n    assert not result.http_attempts and result.search_query is None\n    assert len(h.local_calls) == int(index in (3, 7))\n@pytest.mark.parametrize(\"index,status\", [(4, \"local_evidence\"), (5, \"local_evidence\"), (6, \"direct\")])\ndef test_no_unnecessary_web(index, status):\n    h = Harness()\n    state = h.run(QUESTIONS[index], True)\n    assert state.status == status\n    assert h.opens == len(h.requests) == state.web_calls == 0\n    assert len(h.local_calls) == int(index != 6)\n    assert len(state.local_evidence) == (0 if index == 6 else 2)\n@pytest.mark.parametrize(\"index\", [0, 3])\ndef test_allowed_paths(index):\n    h = Harness()\n    state = h.run(QUESTIONS[index], True)\n    assert state.status == \"web_evidence\"\n    assert h.opens == len(h.requests) == state.web_calls == len(state.http_attempts) == 1\n    assert json.loads(h.requests[0].content)[\"query\"] == QUESTIONS[index]\n    assert state.search_query == QUESTIONS[index]\n    evidence = state.web_evidence[0]\n    assert (evidence.id, evidence.source_type, evidence.url) == (\"W1\", \"web\", \"https://docs.example/source\")\n    assert evidence.text == \"Fixture candidate evidence.\"\n    assert (evidence.file, evidence.page, evidence.score) == (None, None, None)\n    assert state.local_status == (\"weak_evidence\" if index == 3 else None)\ndef test_redaction_on_wire():\n    h = Harness()\n    state = h.run(QUESTIONS[1], True)\n    payload = json.loads(h.requests[0].content)\n    assert payload == {\"query\": \"vector index\", \"max_results\": 5, \"search_depth\": \"basic\"}\n    assert state.search_query == \"vector index\" and state.redactions == (\"email\", \"phone\")\n    assert \"alice@example.com\" not in repr(state) and \"555-0100\" not in repr(state)\n@pytest.mark.parametrize(\"question\", [\n    \"vector index password=example-secret\", \"alice@example.com\", \"https://example.com/private\",\n    \"vector index /home/private\", \"café\", \"vector\\nindex\", \"vector abcdefghijklmnopqrstuvwxyz\",\n    \"vector account number 1234\", \"vector index @unknown\", \"1234-5678-9012-3456\"])\ndef test_unsafe_sanitizer(question):\n    with pytest.raises(ValueError):\n        sanitize_query(question)\ndef test_unsafe_gate():\n    h = Harness()\n    state = h.run(QUESTIONS[2], True)\n    assert (state.status, state.reason) == (\"refused\", \"unsafe_search_query\")\n    assert h.opens == len(h.requests) == state.web_calls == 0\n    with pytest.raises(ValueError):\n        h.run(QUESTIONS[0], \"false\")\n@pytest.mark.parametrize(\"raw,expected\", [(None, False), (\"false\", False), (\"TRUE\", True), (\" true \", True)])\ndef test_valid_permission(raw, expected):\n    assert parse_allow_web(raw) is expected\n\n\n@pytest.mark.parametrize(\"raw\", [\"\", \"yes\", \"1\", \"on\"])\ndef test_invalid_permission(raw):\n    with pytest.raises(ValueError): parse_allow_web(raw)\n@pytest.mark.parametrize(\"response,http_status,reason\", [\n    ({\"results\": []}, 200, \"no_web_evidence\"),\n    ({\"results\": [{\"title\": \"x\", \"url\": \"file:///private\", \"content\": \"x\"}]}, 200, \"search_invalid_url\"),\n    ({\"results\": \"bad\"}, 200, \"search_invalid_results\"),\n    ({\"error\": \"unavailable\"}, 503, \"search_transient_http\")])\ndef test_failed_search(response, http_status, reason):\n    h = Harness(response, http_status)\n    state = h.run(QUESTIONS[0], True)\n    assert state.status == \"refused\" and state.reason == reason\n    assert h.opens == len(h.requests) == state.web_calls == 1\n    assert len(state.http_attempts) == 1 and not state.web_evidence\n\n\ndef test_duplicate_urls():\n    item = {\"title\": \"x\", \"url\": \"https://docs.example/x\", \"content\": \"x\"}\n    state = Harness({\"results\": [item, item]}).run(QUESTIONS[0], True)\n    assert len(state.web_evidence) == 1\ndef test_preserve_weak_local():\n    h = Harness()\n    state = h.run(QUESTIONS[7], False)\n    assert state.status == \"refused\" and state.local_status == \"weak_evidence\"\n    assert [e.id for e in state.local_evidence] == [\"E1\"]\n    assert state.local_evidence[0].source_type == \"local\"\n    assert state.local_evidence[0].file == \"fixture-cache.pdf\"\n    assert h.opens == len(h.requests) == 0\ndef test_mismatched_correction():\n    h = Harness()\n    def stale(question):\n        return replace(h.correct(question), original_question=\"different\")\n    state = resolve_evidence(QUESTIONS[3], h.chunks, router_fixture(ROUTES), stale, h.provider, allow_web=True)\n    assert state.reason == \"local_state_mismatch\" and state.status == \"refused\"\n    assert h.opens == len(h.requests) == 0\n",
      "highlight": [
        [
          132,
          138
        ]
      ],
      "goal": "Reject stale correction state before the guarded search",
      "mentor": [
        "A bad integration could pass a prior result for a different request. Deliberately modify the returned original question and prove the orchestrator refuses before any provider access."
      ],
      "check": "Why refuse mismatched local state rather than search automatically?",
      "links": [
        75
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:76"
    },
    {
      "id": 77,
      "title": "Verify CLI never constructs Tavily when permission is disabled",
      "phase": "Contract tests",
      "path": "tests/test_fallback.py",
      "snapshot": "import json\nfrom contextlib import contextmanager\nfrom pathlib import Path\nfrom dataclasses import replace\nimport httpx\nimport pytest\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_search_tool.providers import HttpSearchProvider, tavily_client\nfrom web_fallback.pipeline import resolve_evidence\nfrom web_fallback.policy import parse_allow_web, sanitize_query\nfrom web_fallback import cli\nROOT = Path(__file__).resolve().parents[3]\nROUTES = Path(__file__).resolve().parents[1] / \"fixtures/routes.jsonl\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCORRECTIONS = ROOT / \"ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl\"\nQUESTIONS = [json.loads(line)[\"question\"] for line in ROUTES.read_text().splitlines()]\nclass Harness:\n    def __init__(self, response=None, status=200):\n        self.chunks = load_chunks(CORPUS)\n        self.local_calls, self.opens, self.requests = [], 0, []\n        self.response = response if response is not None else {\"results\": [\n            {\"title\": \"Public fixture\", \"url\": \"https://docs.example/source\", \"content\": \"Fixture candidate evidence.\"}]}\n        self.status = status\n    def correct(self, question):\n        self.local_calls.append(question)\n        embedder = get_embeddings(fixture=True)\n        index = build_index(self.chunks, embedder)\n        return corrective_retrieve(correction_fixture(CORRECTIONS), question, index, embedder)\n\n    def handler(self, request):\n        self.requests.append(request)\n        assert str(request.url) == \"https://api.tavily.com/search\"\n        assert request.method == \"POST\"\n        return httpx.Response(self.status, json=self.response)\n\n    @contextmanager\n    def provider(self):\n        self.opens += 1\n        with tavily_client(\"fixture-only\", transport=httpx.MockTransport(self.handler)) as client:\n            yield HttpSearchProvider(client)\n    def run(self, question, allow_web=False):\n        return resolve_evidence(question, self.chunks, router_fixture(ROUTES), self.correct,\n                                self.provider, allow_web=allow_web)\n@pytest.mark.parametrize(\"index\", [0, 3, 7])\ndef test_deny_every_path(index):\n    h = Harness()\n    result = h.run(QUESTIONS[index])\n    assert (result.status, result.reason) == (\"refused\", \"web_permission_required\")\n    assert result.web_calls == h.opens == len(h.requests) == 0\n    assert not result.http_attempts and result.search_query is None\n    assert len(h.local_calls) == int(index in (3, 7))\n@pytest.mark.parametrize(\"index,status\", [(4, \"local_evidence\"), (5, \"local_evidence\"), (6, \"direct\")])\ndef test_no_unnecessary_web(index, status):\n    h = Harness()\n    state = h.run(QUESTIONS[index], True)\n    assert state.status == status\n    assert h.opens == len(h.requests) == state.web_calls == 0\n    assert len(h.local_calls) == int(index != 6)\n    assert len(state.local_evidence) == (0 if index == 6 else 2)\n@pytest.mark.parametrize(\"index\", [0, 3])\ndef test_allowed_paths(index):\n    h = Harness()\n    state = h.run(QUESTIONS[index], True)\n    assert state.status == \"web_evidence\"\n    assert h.opens == len(h.requests) == state.web_calls == len(state.http_attempts) == 1\n    assert json.loads(h.requests[0].content)[\"query\"] == QUESTIONS[index]\n    assert state.search_query == QUESTIONS[index]\n    evidence = state.web_evidence[0]\n    assert (evidence.id, evidence.source_type, evidence.url) == (\"W1\", \"web\", \"https://docs.example/source\")\n    assert evidence.text == \"Fixture candidate evidence.\"\n    assert (evidence.file, evidence.page, evidence.score) == (None, None, None)\n    assert state.local_status == (\"weak_evidence\" if index == 3 else None)\ndef test_redaction_on_wire():\n    h = Harness()\n    state = h.run(QUESTIONS[1], True)\n    payload = json.loads(h.requests[0].content)\n    assert payload == {\"query\": \"vector index\", \"max_results\": 5, \"search_depth\": \"basic\"}\n    assert state.search_query == \"vector index\" and state.redactions == (\"email\", \"phone\")\n    assert \"alice@example.com\" not in repr(state) and \"555-0100\" not in repr(state)\n@pytest.mark.parametrize(\"question\", [\n    \"vector index password=example-secret\", \"alice@example.com\", \"https://example.com/private\",\n    \"vector index /home/private\", \"café\", \"vector\\nindex\", \"vector abcdefghijklmnopqrstuvwxyz\",\n    \"vector account number 1234\", \"vector index @unknown\", \"1234-5678-9012-3456\"])\ndef test_unsafe_sanitizer(question):\n    with pytest.raises(ValueError):\n        sanitize_query(question)\ndef test_unsafe_gate():\n    h = Harness()\n    state = h.run(QUESTIONS[2], True)\n    assert (state.status, state.reason) == (\"refused\", \"unsafe_search_query\")\n    assert h.opens == len(h.requests) == state.web_calls == 0\n    with pytest.raises(ValueError):\n        h.run(QUESTIONS[0], \"false\")\n@pytest.mark.parametrize(\"raw,expected\", [(None, False), (\"false\", False), (\"TRUE\", True), (\" true \", True)])\ndef test_valid_permission(raw, expected):\n    assert parse_allow_web(raw) is expected\n\n\n@pytest.mark.parametrize(\"raw\", [\"\", \"yes\", \"1\", \"on\"])\ndef test_invalid_permission(raw):\n    with pytest.raises(ValueError): parse_allow_web(raw)\n@pytest.mark.parametrize(\"response,http_status,reason\", [\n    ({\"results\": []}, 200, \"no_web_evidence\"),\n    ({\"results\": [{\"title\": \"x\", \"url\": \"file:///private\", \"content\": \"x\"}]}, 200, \"search_invalid_url\"),\n    ({\"results\": \"bad\"}, 200, \"search_invalid_results\"),\n    ({\"error\": \"unavailable\"}, 503, \"search_transient_http\")])\ndef test_failed_search(response, http_status, reason):\n    h = Harness(response, http_status)\n    state = h.run(QUESTIONS[0], True)\n    assert state.status == \"refused\" and state.reason == reason\n    assert h.opens == len(h.requests) == state.web_calls == 1\n    assert len(state.http_attempts) == 1 and not state.web_evidence\n\n\ndef test_duplicate_urls():\n    item = {\"title\": \"x\", \"url\": \"https://docs.example/x\", \"content\": \"x\"}\n    state = Harness({\"results\": [item, item]}).run(QUESTIONS[0], True)\n    assert len(state.web_evidence) == 1\ndef test_preserve_weak_local():\n    h = Harness()\n    state = h.run(QUESTIONS[7], False)\n    assert state.status == \"refused\" and state.local_status == \"weak_evidence\"\n    assert [e.id for e in state.local_evidence] == [\"E1\"]\n    assert state.local_evidence[0].source_type == \"local\"\n    assert state.local_evidence[0].file == \"fixture-cache.pdf\"\n    assert h.opens == len(h.requests) == 0\ndef test_mismatched_correction():\n    h = Harness()\n    def stale(question):\n        return replace(h.correct(question), original_question=\"different\")\n    state = resolve_evidence(QUESTIONS[3], h.chunks, router_fixture(ROUTES), stale, h.provider, allow_web=True)\n    assert state.reason == \"local_state_mismatch\" and state.status == \"refused\"\n    assert h.opens == len(h.requests) == 0\n@pytest.mark.parametrize(\"index\", [0, 3])\ndef test_cli_tavily_denied(index, monkeypatch, capsys):\n    monkeypatch.delenv(\"ALLOW_WEB\", raising=False)\n    monkeypatch.setattr(cli, \"tavily_client\", lambda key: pytest.fail(\"Tavily constructed\"))\n    monkeypatch.setattr(\"sys.argv\", [\"web-fallback\", \"--corpus\", str(CORPUS), \"--route-labels\", str(ROUTES),\n                                    \"--correction-cases\", str(CORRECTIONS), \"--provider\", \"tavily\", QUESTIONS[index]])\n    assert cli.main() == 0\n    assert json.loads(capsys.readouterr().out)[\"reason\"] == \"web_permission_required\"\n",
      "highlight": [
        [
          139,
          146
        ]
      ],
      "goal": "Verify CLI never constructs Tavily when permission is disabled",
      "mentor": [
        "Use the actual CLI with Tavily selected and no authorization. Patch only the constructor to record an independent failure if called; prove both external triggers remain blocked."
      ],
      "check": "Does choosing Tavily itself authorize the CLI to open it?",
      "links": [
        76
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:77"
    },
    {
      "id": 78,
      "title": "Inspect authored source files",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect authored source files",
      "mentor": [
        "The authored code and fixture files are complete. List the actual source, test and label paths without generated files before checking the metadata and installing the project."
      ],
      "check": "Why exclude generated cache files?",
      "links": [
        77
      ],
      "command": "find src tests fixtures -type f \\( -name \"*.py\" -o -name \"*.jsonl\" \\) | sort",
      "output": "fixtures/routes.jsonl\nsrc/web_fallback/__init__.py\nsrc/web_fallback/cli.py\nsrc/web_fallback/gate.py\nsrc/web_fallback/pipeline.py\nsrc/web_fallback/policy.py\nsrc/web_fallback/schema.py\ntests/test_fallback.py",
      "focus": null,
      "eventId": "step:78"
    },
    {
      "id": 79,
      "title": "Inspect complete package metadata",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect complete package metadata",
      "mentor": [
        "Review the declared earlier packages, local source paths and console script. The installed project must use actual prior modules rather than hidden copied implementations or stand-ins."
      ],
      "check": "Which console command invokes the new package?",
      "links": [
        78
      ],
      "command": "cat pyproject.toml",
      "output": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"permission-gated-web-fallback\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"adaptive-router==0.1.0\",\n    \"corrective-retrieval==0.1.0\",\n    \"local-retrieval==0.1.0\",\n    \"switchable-llm==0.1.0\",\n    \"web-search-tool==0.1.0\",\n    \"http-json-client==0.1.0\", \"httpx[socks]==0.28.1\",\n]\n\n[tool.uv.sources]\nadaptive-router = {path = \"../../ai-d03-m03-adaptive-query-router/project\"}\ncorrective-retrieval = {path = \"../../ai-d03-m05-query-rewriter-corrective-retrieval/project\"}\nlocal-retrieval = {path = \"../../ai-d03-m02-local-embedding-retrieval/project\"}\nswitchable-llm = {path = \"../../ai-d03-m01-local-ollama-backend/project\"}\nweb-search-tool = {path = \"../../ai-d01-m03-web-search-tool/project\"}\nhttp-json-client = {path = \"../../ai-d01-m23-http-json-api-client/project\"}\n\n[project.scripts]\nweb-fallback = \"web_fallback.cli:main\"\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]",
      "focus": null,
      "eventId": "step:79"
    },
    {
      "id": 80,
      "title": "Generate a reproducible dependency lock",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Generate a reproducible dependency lock",
      "mentor": [
        "Resolve exact pinned dependencies including all required local projects. Store the complete dependency lock in the repository so the tested installation can be repeated by other learners."
      ],
      "check": "What is captured in uv.lock?",
      "links": [
        79
      ],
      "command": "uv lock --python 3.12",
      "output": "Observed: 58 packages resolved; uv.lock created.",
      "focus": null,
      "eventId": "step:80"
    },
    {
      "id": 81,
      "title": "Install the locked project environment",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Install the locked project environment",
      "mentor": [
        "Install the locked package environment and existing integrations. Dependency installation may contact the package registry; no actual web search service or trained model is required for the tests."
      ],
      "check": "Why use --locked during installation?",
      "links": [
        80
      ],
      "command": "uv sync --locked --python 3.12",
      "output": "Observed: 56 packages installed, including actual prerequisite packages.",
      "focus": null,
      "eventId": "step:81"
    },
    {
      "id": 82,
      "title": "Inspect installed project contents",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect installed project contents",
      "mentor": [
        "Inspect project files and the hidden environment after installation. The command and dependencies are now present; use them to demonstrate permission decisions without real external access."
      ],
      "check": "Where is the installed command on Unix?",
      "links": [
        81
      ],
      "command": "ls -a",
      "output": "Expected includes .venv, fixtures, pyproject.toml, src, tests and uv.lock.",
      "focus": null,
      "eventId": "step:82"
    },
    {
      "id": 83,
      "title": "Deny the explicit web route before constructing Tavily",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Deny the explicit web route before constructing Tavily",
      "mentor": [
        "First try a scripted web recommendation while permission is unset. Even with Tavily selected and no key configured, the command returns a refusal without constructing the provider."
      ],
      "check": "What is the recorded web request count?",
      "links": [
        82
      ],
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked web-fallback --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --route-labels fixtures/routes.jsonl --correction-cases ../../ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl --provider tavily 'vector index'",
      "output": "{\n  \"route\": \"web\",\n  \"routing_reason\": \"model\",\n  \"web_allowed\": false,\n  \"status\": \"refused\",\n  \"reason\": \"web_permission_required\",\n  \"direct_task\": null,\n  \"local_status\": null,\n  \"local_reason\": null,\n  \"local_evidence\": [],\n  \"web_evidence\": [],\n  \"search_query\": null,\n  \"redactions\": [],\n  \"web_calls\": 0,\n  \"http_attempts\": []\n}",
      "focus": null,
      "eventId": "step:83"
    },
    {
      "id": 84,
      "title": "Deny web fallback after weak local correction",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Deny web fallback after weak local correction",
      "mentor": [
        "Run the actual earlier persistent weak scenario with web permission explicitly false. The local retrieval and correction execute, but the same gate prevents any search request."
      ],
      "check": "Does the correction rewrite grant web permission?",
      "links": [
        83
      ],
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY ALLOW_WEB=false uv run --locked web-fallback --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --route-labels fixtures/routes.jsonl --correction-cases ../../ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl --provider tavily 'Which backup protects data from power outages?'",
      "output": "{\n  \"route\": \"vectorstore\",\n  \"routing_reason\": \"model\",\n  \"web_allowed\": false,\n  \"status\": \"refused\",\n  \"reason\": \"web_permission_required\",\n  \"direct_task\": null,\n  \"local_status\": \"weak_evidence\",\n  \"local_reason\": \"still_weak\",\n  \"local_evidence\": [],\n  \"web_evidence\": [],\n  \"search_query\": null,\n  \"redactions\": [],\n  \"web_calls\": 0,\n  \"http_attempts\": []\n}",
      "focus": null,
      "eventId": "step:84"
    },
    {
      "id": 85,
      "title": "Return permitted source-tagged candidates using the earlier fake search",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Return permitted source-tagged candidates using the earlier fake search",
      "mentor": [
        "Now explicitly enable the web path while retaining the earlier fake transport. The real search function returns two normalized candidates, preserves their fixture URLs and records one request."
      ],
      "check": "Are these example-domain URLs verified live research sources?",
      "links": [
        84
      ],
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY ALLOW_WEB=true uv run --locked web-fallback --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --route-labels fixtures/routes.jsonl --correction-cases ../../ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl 'vector index'",
      "output": "{\n  \"route\": \"web\",\n  \"routing_reason\": \"model\",\n  \"web_allowed\": true,\n  \"status\": \"web_evidence\",\n  \"reason\": \"permitted_web_candidates\",\n  \"direct_task\": null,\n  \"local_status\": null,\n  \"local_reason\": null,\n  \"local_evidence\": [],\n  \"web_evidence\": [\n    {\n      \"id\": \"W1\",\n      \"source_type\": \"web\",\n      \"text\": \"Fixture: an index organizes vectors for similarity search.\",\n      \"url\": \"https://docs.example/vector-index\",\n      \"title\": \"Vector index overview\",\n      \"file\": null,\n      \"page\": null,\n      \"score\": null\n    },\n    {\n      \"id\": \"W2\",\n      \"source_type\": \"web\",\n      \"text\": \"Fixture: nearest-neighbor search retrieves similar vectors.\",\n      \"url\": \"https://research.example/nearest-neighbors\",\n      \"title\": \"Nearest neighbors\",\n      \"file\": null,\n      \"page\": null,\n      \"score\": null\n    }\n  ],\n  \"search_query\": \"vector index\",\n  \"redactions\": [],\n  \"web_calls\": 1,\n  \"http_attempts\": [\n    {\n      \"method\": \"POST\",\n      \"status\": 200,\n      \"outcome\": \"success\"\n    }\n  ]\n}",
      "focus": null,
      "eventId": "step:85"
    },
    {
      "id": 86,
      "title": "Redact fictional email and phone data before search",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Redact fictional email and phone data before search",
      "mentor": [
        "The original fixture contains a fictional email address and telephone number. The sanitizer removes both, and the earlier fake provider receives only the public search terms."
      ],
      "check": "Which redaction kinds should appear in the audit?",
      "links": [
        85
      ],
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY ALLOW_WEB=true uv run --locked web-fallback --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --route-labels fixtures/routes.jsonl --correction-cases ../../ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl 'vector index alice@example.com +1 (512) 555-0100'",
      "output": "{\n  \"route\": \"web\",\n  \"routing_reason\": \"model\",\n  \"web_allowed\": true,\n  \"status\": \"web_evidence\",\n  \"reason\": \"permitted_web_candidates\",\n  \"direct_task\": null,\n  \"local_status\": null,\n  \"local_reason\": null,\n  \"local_evidence\": [],\n  \"web_evidence\": [\n    {\n      \"id\": \"W1\",\n      \"source_type\": \"web\",\n      \"text\": \"Fixture: an index organizes vectors for similarity search.\",\n      \"url\": \"https://docs.example/vector-index\",\n      \"title\": \"Vector index overview\",\n      \"file\": null,\n      \"page\": null,\n      \"score\": null\n    },\n    {\n      \"id\": \"W2\",\n      \"source_type\": \"web\",\n      \"text\": \"Fixture: nearest-neighbor search retrieves similar vectors.\",\n      \"url\": \"https://research.example/nearest-neighbors\",\n      \"title\": \"Nearest neighbors\",\n      \"file\": null,\n      \"page\": null,\n      \"score\": null\n    }\n  ],\n  \"search_query\": \"vector index\",\n  \"redactions\": [\n    \"email\",\n    \"phone\"\n  ],\n  \"web_calls\": 1,\n  \"http_attempts\": [\n    {\n      \"method\": \"POST\",\n      \"status\": 200,\n      \"outcome\": \"success\"\n    }\n  ]\n}",
      "focus": null,
      "eventId": "step:86"
    },
    {
      "id": 87,
      "title": "Refuse a credential-marked question even with permission",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Refuse a credential-marked question even with permission",
      "mentor": [
        "A trusted true flag does not permit unsafe content. The credential marker makes the query too risky for this limited sanitizer, so no provider is opened."
      ],
      "check": "Can authorization override the mandatory query safety check?",
      "links": [
        86
      ],
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY ALLOW_WEB=true uv run --locked web-fallback --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --route-labels fixtures/routes.jsonl --correction-cases ../../ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl --provider tavily 'vector index password=example-secret'",
      "output": "{\n  \"route\": \"web\",\n  \"routing_reason\": \"model\",\n  \"web_allowed\": true,\n  \"status\": \"refused\",\n  \"reason\": \"unsafe_search_query\",\n  \"direct_task\": null,\n  \"local_status\": null,\n  \"local_reason\": null,\n  \"local_evidence\": [],\n  \"web_evidence\": [],\n  \"search_query\": null,\n  \"redactions\": [],\n  \"web_calls\": 0,\n  \"http_attempts\": []\n}",
      "focus": null,
      "eventId": "step:87"
    },
    {
      "id": 88,
      "title": "Prefer corrected sufficient local evidence despite web permission",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Prefer corrected sufficient local evidence despite web permission",
      "mentor": [
        "The exact earlier noisy query improves to two relevant passages after bounded correction. The orchestrator preserves those local records and never opens a search provider, despite permission."
      ],
      "check": "Which local evidence IDs remain selected here?",
      "links": [
        87
      ],
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY ALLOW_WEB=true uv run --locked web-fallback --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --route-labels fixtures/routes.jsonl --correction-cases ../../ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl 'How does the query lookup work, not the cache, vector, model or backup?'",
      "output": "{\n  \"route\": \"vectorstore\",\n  \"routing_reason\": \"model\",\n  \"web_allowed\": true,\n  \"status\": \"local_evidence\",\n  \"reason\": \"local_sufficient\",\n  \"direct_task\": null,\n  \"local_status\": \"sufficient\",\n  \"local_reason\": \"corrected_sufficient\",\n  \"local_evidence\": [\n    {\n      \"id\": \"E8\",\n      \"source_type\": \"local\",\n      \"text\": \"Index lookup narrows the query to relevant records.\",\n      \"url\": null,\n      \"title\": null,\n      \"file\": \"fixture-search.pdf\",\n      \"page\": 8,\n      \"score\": 1.0\n    },\n    {\n      \"id\": \"E2\",\n      \"source_type\": \"local\",\n      \"text\": \"Index maps keys to fast lookup.\",\n      \"url\": null,\n      \"title\": null,\n      \"file\": \"fixture-index.pdf\",\n      \"page\": 2,\n      \"score\": 0.707107\n    }\n  ],\n  \"web_evidence\": [],\n  \"search_query\": null,\n  \"redactions\": [],\n  \"web_calls\": 0,\n  \"http_attempts\": []\n}",
      "focus": null,
      "eventId": "step:88"
    },
    {
      "id": 89,
      "title": "Return the validated direct task without any source search",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Return the validated direct task without any source search",
      "mentor": [
        "A literal uppercase transformation requires no factual evidence. The existing router validates this direct task, and the fallback preserves the task without retrieval or web searching."
      ],
      "check": "Does the fallback itself generate a transformed answer?",
      "links": [
        88
      ],
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY ALLOW_WEB=true uv run --locked web-fallback --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --route-labels fixtures/routes.jsonl --correction-cases ../../ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl 'Uppercase this text: \"local retrieval\"'",
      "output": "{\n  \"route\": \"direct\",\n  \"routing_reason\": \"model\",\n  \"web_allowed\": true,\n  \"status\": \"direct\",\n  \"reason\": \"direct_task\",\n  \"direct_task\": {\n    \"operation\": \"uppercase\",\n    \"text\": \"local retrieval\"\n  },\n  \"local_status\": null,\n  \"local_reason\": null,\n  \"local_evidence\": [],\n  \"web_evidence\": [],\n  \"search_query\": null,\n  \"redactions\": [],\n  \"web_calls\": 0,\n  \"http_attempts\": []\n}",
      "focus": null,
      "eventId": "step:89"
    },
    {
      "id": 90,
      "title": "Refuse permitted fallback with no returned candidates",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Refuse permitted fallback with no returned candidates",
      "mentor": [
        "The same weak local question now has web permission. The original fake provider only supports its known vector-index query, so this permitted lookup returns no candidates and refuses."
      ],
      "check": "Does a completed HTTP search establish that evidence exists?",
      "links": [
        89
      ],
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY ALLOW_WEB=true uv run --locked web-fallback --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --route-labels fixtures/routes.jsonl --correction-cases ../../ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl 'Which backup protects data from power outages?'",
      "output": "{\n  \"route\": \"vectorstore\",\n  \"routing_reason\": \"model\",\n  \"web_allowed\": true,\n  \"status\": \"refused\",\n  \"reason\": \"no_web_evidence\",\n  \"direct_task\": null,\n  \"local_status\": \"weak_evidence\",\n  \"local_reason\": \"still_weak\",\n  \"local_evidence\": [],\n  \"web_evidence\": [],\n  \"search_query\": \"Which backup protects data from power outages?\",\n  \"redactions\": [],\n  \"web_calls\": 1,\n  \"http_attempts\": [\n    {\n      \"method\": \"POST\",\n      \"status\": 200,\n      \"outcome\": \"success\"\n    }\n  ]\n}",
      "focus": null,
      "eventId": "step:90"
    },
    {
      "id": 91,
      "title": "Reject ambiguous permission configuration",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Reject ambiguous permission configuration",
      "mentor": [
        "Try an ambiguous permission value rather than the documented true or false strings. The command rejects configuration before constructing the router, correction pipeline or web provider."
      ],
      "check": "What exit status indicates malformed configuration?",
      "links": [
        90
      ],
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY ALLOW_WEB=yes uv run --locked web-fallback --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --route-labels fixtures/routes.jsonl --correction-cases ../../ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl 'vector index'",
      "output": "Error: invalid input, fixture or configuration.",
      "focus": null,
      "eventId": "step:91"
    },
    {
      "id": 92,
      "title": "Run the integrated permission and wire contract tests",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Run the integrated permission and wire contract tests",
      "mentor": [
        "Run every contract test, including default denial on both web paths, independent provider and HTTP counters, actual serialized sanitization, accepted candidate metadata and controlled refusal paths."
      ],
      "check": "How do the tests establish zero web requests?",
      "links": [
        91
      ],
      "command": "uv run --locked pytest -q",
      "output": "37 passed (actual verified result; timing varies).",
      "focus": null,
      "eventId": "step:92"
    },
    {
      "id": 93,
      "title": "Optional: run genuine local routing and correction",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Optional: run genuine local routing and correction",
      "mentor": [
        "The fixture tests exercised actual pipeline functions but scripted all model responses. To later evaluate real classification and correction, first confirm the prior local Ollama setup."
      ],
      "check": "Are real models necessary for the permission contract checks?",
      "links": [
        92
      ],
      "command": "ollama --version",
      "output": "Expected if installed: Ollama version. Not installed in this environment.",
      "focus": null,
      "eventId": "step:93"
    },
    {
      "id": 94,
      "title": "Optional: permit an authorized public Tavily search",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Optional: permit an authorized public Tavily search",
      "mentor": [
        "Only after public query approval, configure a valid Tavily key securely in your local environment. This optional command makes an actual external request if authorization and sanitization pass."
      ],
      "check": "What must be approved before a real search?",
      "links": [
        93
      ],
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB ALLOW_WEB=true uv run --locked web-fallback --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --route-labels fixtures/routes.jsonl --correction-cases ../../ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl --provider tavily 'vector index'",
      "output": "Expected with an explicitly authorized public query and configured TAVILY_API_KEY: real external candidate URLs or controlled refusal. Not executed.",
      "focus": null,
      "eventId": "step:94"
    }
  ],
  "result": {
    "id": 95,
    "title": "Your finished permission-gated web fallback",
    "description": "Observed installed CLI output from actual routing, bounded correction, policy and the earlier HTTP search tool using deterministic fixtures.",
    "examples": [
      {
        "title": "Deny the explicit web route before constructing Tavily",
        "url": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked web-fallback --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --route-labels fixtures/routes.jsonl --correction-cases ../../ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl --provider tavily 'vector index'",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\n  \"route\": \"web\",\n  \"routing_reason\": \"model\",\n  \"web_allowed\": false,\n  \"status\": \"refused\",\n  \"reason\": \"web_permission_required\",\n  \"direct_task\": null,\n  \"local_status\": null,\n  \"local_reason\": null,\n  \"local_evidence\": [],\n  \"web_evidence\": [],\n  \"search_query\": null,\n  \"redactions\": [],\n  \"web_calls\": 0,\n  \"http_attempts\": []\n}",
        "bodyLabel": "stdout",
        "step": 83
      },
      {
        "title": "Deny web fallback after weak local correction",
        "url": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY ALLOW_WEB=false uv run --locked web-fallback --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --route-labels fixtures/routes.jsonl --correction-cases ../../ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl --provider tavily 'Which backup protects data from power outages?'",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\n  \"route\": \"vectorstore\",\n  \"routing_reason\": \"model\",\n  \"web_allowed\": false,\n  \"status\": \"refused\",\n  \"reason\": \"web_permission_required\",\n  \"direct_task\": null,\n  \"local_status\": \"weak_evidence\",\n  \"local_reason\": \"still_weak\",\n  \"local_evidence\": [],\n  \"web_evidence\": [],\n  \"search_query\": null,\n  \"redactions\": [],\n  \"web_calls\": 0,\n  \"http_attempts\": []\n}",
        "bodyLabel": "stdout",
        "step": 84
      },
      {
        "title": "Return permitted source-tagged candidates using the earlier fake search",
        "url": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY ALLOW_WEB=true uv run --locked web-fallback --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --route-labels fixtures/routes.jsonl --correction-cases ../../ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl 'vector index'",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\n  \"route\": \"web\",\n  \"routing_reason\": \"model\",\n  \"web_allowed\": true,\n  \"status\": \"web_evidence\",\n  \"reason\": \"permitted_web_candidates\",\n  \"direct_task\": null,\n  \"local_status\": null,\n  \"local_reason\": null,\n  \"local_evidence\": [],\n  \"web_evidence\": [\n    {\n      \"id\": \"W1\",\n      \"source_type\": \"web\",\n      \"text\": \"Fixture: an index organizes vectors for similarity search.\",\n      \"url\": \"https://docs.example/vector-index\",\n      \"title\": \"Vector index overview\",\n      \"file\": null,\n      \"page\": null,\n      \"score\": null\n    },\n    {\n      \"id\": \"W2\",\n      \"source_type\": \"web\",\n      \"text\": \"Fixture: nearest-neighbor search retrieves similar vectors.\",\n      \"url\": \"https://research.example/nearest-neighbors\",\n      \"title\": \"Nearest neighbors\",\n      \"file\": null,\n      \"page\": null,\n      \"score\": null\n    }\n  ],\n  \"search_query\": \"vector index\",\n  \"redactions\": [],\n  \"web_calls\": 1,\n  \"http_attempts\": [\n    {\n      \"method\": \"POST\",\n      \"status\": 200,\n      \"outcome\": \"success\"\n    }\n  ]\n}",
        "bodyLabel": "stdout",
        "step": 85
      },
      {
        "title": "Redact fictional email and phone data before search",
        "url": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY ALLOW_WEB=true uv run --locked web-fallback --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --route-labels fixtures/routes.jsonl --correction-cases ../../ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl 'vector index alice@example.com +1 (512) 555-0100'",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\n  \"route\": \"web\",\n  \"routing_reason\": \"model\",\n  \"web_allowed\": true,\n  \"status\": \"web_evidence\",\n  \"reason\": \"permitted_web_candidates\",\n  \"direct_task\": null,\n  \"local_status\": null,\n  \"local_reason\": null,\n  \"local_evidence\": [],\n  \"web_evidence\": [\n    {\n      \"id\": \"W1\",\n      \"source_type\": \"web\",\n      \"text\": \"Fixture: an index organizes vectors for similarity search.\",\n      \"url\": \"https://docs.example/vector-index\",\n      \"title\": \"Vector index overview\",\n      \"file\": null,\n      \"page\": null,\n      \"score\": null\n    },\n    {\n      \"id\": \"W2\",\n      \"source_type\": \"web\",\n      \"text\": \"Fixture: nearest-neighbor search retrieves similar vectors.\",\n      \"url\": \"https://research.example/nearest-neighbors\",\n      \"title\": \"Nearest neighbors\",\n      \"file\": null,\n      \"page\": null,\n      \"score\": null\n    }\n  ],\n  \"search_query\": \"vector index\",\n  \"redactions\": [\n    \"email\",\n    \"phone\"\n  ],\n  \"web_calls\": 1,\n  \"http_attempts\": [\n    {\n      \"method\": \"POST\",\n      \"status\": 200,\n      \"outcome\": \"success\"\n    }\n  ]\n}",
        "bodyLabel": "stdout",
        "step": 86
      },
      {
        "title": "Refuse a credential-marked question even with permission",
        "url": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY ALLOW_WEB=true uv run --locked web-fallback --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --route-labels fixtures/routes.jsonl --correction-cases ../../ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl --provider tavily 'vector index password=example-secret'",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\n  \"route\": \"web\",\n  \"routing_reason\": \"model\",\n  \"web_allowed\": true,\n  \"status\": \"refused\",\n  \"reason\": \"unsafe_search_query\",\n  \"direct_task\": null,\n  \"local_status\": null,\n  \"local_reason\": null,\n  \"local_evidence\": [],\n  \"web_evidence\": [],\n  \"search_query\": null,\n  \"redactions\": [],\n  \"web_calls\": 0,\n  \"http_attempts\": []\n}",
        "bodyLabel": "stdout",
        "step": 87
      },
      {
        "title": "Prefer corrected sufficient local evidence despite web permission",
        "url": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY ALLOW_WEB=true uv run --locked web-fallback --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --route-labels fixtures/routes.jsonl --correction-cases ../../ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl 'How does the query lookup work, not the cache, vector, model or backup?'",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\n  \"route\": \"vectorstore\",\n  \"routing_reason\": \"model\",\n  \"web_allowed\": true,\n  \"status\": \"local_evidence\",\n  \"reason\": \"local_sufficient\",\n  \"direct_task\": null,\n  \"local_status\": \"sufficient\",\n  \"local_reason\": \"corrected_sufficient\",\n  \"local_evidence\": [\n    {\n      \"id\": \"E8\",\n      \"source_type\": \"local\",\n      \"text\": \"Index lookup narrows the query to relevant records.\",\n      \"url\": null,\n      \"title\": null,\n      \"file\": \"fixture-search.pdf\",\n      \"page\": 8,\n      \"score\": 1.0\n    },\n    {\n      \"id\": \"E2\",\n      \"source_type\": \"local\",\n      \"text\": \"Index maps keys to fast lookup.\",\n      \"url\": null,\n      \"title\": null,\n      \"file\": \"fixture-index.pdf\",\n      \"page\": 2,\n      \"score\": 0.707107\n    }\n  ],\n  \"web_evidence\": [],\n  \"search_query\": null,\n  \"redactions\": [],\n  \"web_calls\": 0,\n  \"http_attempts\": []\n}",
        "bodyLabel": "stdout",
        "step": 88
      },
      {
        "title": "Return the validated direct task without any source search",
        "url": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY ALLOW_WEB=true uv run --locked web-fallback --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --route-labels fixtures/routes.jsonl --correction-cases ../../ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl 'Uppercase this text: \"local retrieval\"'",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\n  \"route\": \"direct\",\n  \"routing_reason\": \"model\",\n  \"web_allowed\": true,\n  \"status\": \"direct\",\n  \"reason\": \"direct_task\",\n  \"direct_task\": {\n    \"operation\": \"uppercase\",\n    \"text\": \"local retrieval\"\n  },\n  \"local_status\": null,\n  \"local_reason\": null,\n  \"local_evidence\": [],\n  \"web_evidence\": [],\n  \"search_query\": null,\n  \"redactions\": [],\n  \"web_calls\": 0,\n  \"http_attempts\": []\n}",
        "bodyLabel": "stdout",
        "step": 89
      },
      {
        "title": "Refuse permitted fallback with no returned candidates",
        "url": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY ALLOW_WEB=true uv run --locked web-fallback --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --route-labels fixtures/routes.jsonl --correction-cases ../../ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl 'Which backup protects data from power outages?'",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\n  \"route\": \"vectorstore\",\n  \"routing_reason\": \"model\",\n  \"web_allowed\": true,\n  \"status\": \"refused\",\n  \"reason\": \"no_web_evidence\",\n  \"direct_task\": null,\n  \"local_status\": \"weak_evidence\",\n  \"local_reason\": \"still_weak\",\n  \"local_evidence\": [],\n  \"web_evidence\": [],\n  \"search_query\": \"Which backup protects data from power outages?\",\n  \"redactions\": [],\n  \"web_calls\": 1,\n  \"http_attempts\": [\n    {\n      \"method\": \"POST\",\n      \"status\": 200,\n      \"outcome\": \"success\"\n    }\n  ]\n}",
        "bodyLabel": "stdout",
        "step": 90
      },
      {
        "title": "Reject ambiguous permission configuration",
        "url": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY ALLOW_WEB=yes uv run --locked web-fallback --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --route-labels fixtures/routes.jsonl --correction-cases ../../ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl 'vector index'",
        "method": "CLI",
        "status": "Exit 1",
        "body": "Error: invalid input, fixture or configuration.",
        "bodyLabel": "stderr",
        "step": 91
      }
    ],
    "tests": {
      "command": "uv run --locked pytest -q",
      "total": 37,
      "failures": 0,
      "errors": 0,
      "result": "37 passed",
      "step": 92
    },
    "note": "Both disabled web paths produce explicit refusal and independent zero provider-open/HTTP-request counters. Permitted redaction sends only vector index; actual fake source URLs remain tagged. Mock Tavily POST wire tests cover both permitted triggers. No live Tavily or trained model inference; heuristic redaction cannot detect all private data, and candidate evidence is not a grounded answer."
  },
  "review": {
    "id": 96,
    "title": "Learning and confidence checklist",
    "description": "Check each skill you can reproduce independently. This is self-assessment, not proof of comprehensive privacy protection or model accuracy.",
    "items": [
      {
        "id": "permission",
        "label": "I can parse default-denied permission without string truthiness.",
        "step": 18
      },
      {
        "id": "redact",
        "label": "I can remove known formatted identifiers without storing original values.",
        "step": 23
      },
      {
        "id": "sanitize",
        "label": "I can refuse unsupported or ambiguous residual content.",
        "step": 24
      },
      {
        "id": "gate",
        "label": "I can centralize both possible external search paths in one gate.",
        "step": 33
      },
      {
        "id": "provider",
        "label": "I can open a provider only after permission and sanitization.",
        "step": 50
      },
      {
        "id": "tag",
        "label": "I can tag exact returned provider URLs and original snippets.",
        "step": 36
      },
      {
        "id": "local",
        "label": "I can retain origin file and page for selected local evidence.",
        "step": 42
      },
      {
        "id": "weak",
        "label": "I can route local weak evidence through the same permission gate.",
        "step": 43
      },
      {
        "id": "deny",
        "label": "I can prove disabled web routes produce zero provider and HTTP requests.",
        "step": 65
      },
      {
        "id": "allowed",
        "label": "I can prove allowed web and weak-local paths use one request.",
        "step": 67
      },
      {
        "id": "wire",
        "label": "I can verify actual redacted query serialization.",
        "step": 69
      },
      {
        "id": "fail",
        "label": "I can refuse empty, malformed or failed search results.",
        "step": 74
      },
      {
        "id": "preserve",
        "label": "I can preserve weak local evidence separately from refusal.",
        "step": 75
      },
      {
        "id": "pytest",
        "label": "I can run the locked integrated tests.",
        "step": 92
      },
      {
        "id": "live",
        "label": "I can distinguish mock HTTP verification from genuine external search.",
        "step": 94
      }
    ]
  }
};
