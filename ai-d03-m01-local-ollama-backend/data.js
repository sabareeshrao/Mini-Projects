globalThis.MINI_PROJECT = {
  "title": "Local Ollama LLM with Switchable Backend",
  "projectId": "ai-d03-m01-local-ollama-backend",
  "stack": "Python 3.12 · Ollama · LangChain · Pydantic · pytest",
  "files": [
    "pyproject.toml",
    "src/switchable_llm/__init__.py",
    "src/switchable_llm/config.py",
    "src/switchable_llm/adapter.py",
    "src/switchable_llm/cli.py",
    "tests/test_adapter.py"
  ],
  "intro": {
    "id": 0,
    "title": "Introduction — one interface, two chat backends",
    "phase": "Before you write code",
    "path": null,
    "snapshot": null,
    "highlight": [],
    "goal": "Select and validate a local or explicit API chat backend through one Python interface.",
    "mentor": [
      "Build a Python chat adapter that selects a local Ollama model by default or an explicitly configured OpenAI API model. Learn how one get_llm() interface supports plain replies, strict JSON replies and clear errors without silently switching providers. The actual SDK request shapes are verified through in-memory transports, not real model inference.",
      "Use Python 3.12, uv 0.13.15, Bash or Git Bash, and the D01-M01 CLI/validation, D01-M21 package layout and D01-M22 typed-record concepts. D01-M26 has now been implemented as a fixture-only message-control lesson; D01-M02 is still pending. This standalone project uses a small fixed message/schema contract and genuine SDK request controls instead of claiming upstream interface integration. Dependencies initially require registry access. Real local use requires Ollama running on 127.0.0.1:11434 with llama3.1:8b installed. External API use is optional and requires consent, a compatible model, a valid key and billing authorization. No live model inference has been verified. This browser is a static code replay."
    ],
    "check": "Why should an unavailable local model never automatically switch to an external API?",
    "links": [],
    "command": null,
    "output": null,
    "overview": {
      "headline": "Local Ollama LLM with Switchable Backend",
      "description": "Build a Python chat adapter that selects a local Ollama model by default or an explicitly configured OpenAI API model. Learn how one get_llm() interface supports plain replies, strict JSON replies and clear errors without silently switching providers. The actual SDK request shapes are verified through in-memory transports, not real model inference.",
      "flow": [
        {
          "label": "User prompt",
          "detail": "Text or typed JSON request"
        },
        {
          "label": "get_llm()",
          "detail": "Validate backend and configuration"
        },
        {
          "label": "Selected chat backend",
          "detail": "Local Ollama / opt-in OpenAI / explicit fixture"
        },
        {
          "label": "Reply or error",
          "detail": "Provenance, schema checks, measured usage/time"
        }
      ],
      "examples": [
        {
          "request": "MODEL_BACKEND=local; --fixture \"What is Ollama?\"",
          "status": "Local fixture",
          "body": "Ollama runs models on your machine."
        },
        {
          "request": "MODEL_BACKEND=local; --fixture --structured malformed",
          "status": "Controlled failure",
          "body": "Error [invalid_output]: Model output did not match Topic."
        }
      ],
      "prerequisites": "Use Python 3.12, uv 0.13.15, Bash or Git Bash, and the D01-M01 CLI/validation, D01-M21 package layout and D01-M22 typed-record concepts. D01-M26 has now been implemented as a fixture-only message-control lesson; D01-M02 is still pending. This standalone project uses a small fixed message/schema contract and genuine SDK request controls instead of claiming upstream interface integration. Dependencies initially require registry access. Real local use requires Ollama running on 127.0.0.1:11434 with llama3.1:8b installed. External API use is optional and requires consent, a compatible model, a valid key and billing authorization. No live model inference has been verified. This browser is a static code replay.",
      "roadmap": [
        "Set up a separate locked Python package.",
        "Read and validate MODEL_BACKEND; local is the default.",
        "Define a common chat client interface and tiny strict Topic schema.",
        "Build the factory, deterministic fixture and safe request path.",
        "Expose the installed CLI, verify SDK contracts and failure paths.",
        "Try real local inference separately when Ollama is ready."
      ],
      "concepts": [
        {
          "name": "Local LLM",
          "description": "A model served on the learner’s own machine through Ollama."
        },
        {
          "name": "Backend",
          "description": "The selected provider that handles a request."
        },
        {
          "name": "Adapter",
          "description": "A shared interface hiding provider-specific request details."
        },
        {
          "name": "Structured output",
          "description": "JSON checked against a runtime schema before use."
        },
        {
          "name": "Fixture",
          "description": "A scripted input or response used for repeatable tests; not actual inference."
        },
        {
          "name": "Loopback",
          "description": "A network address that targets the same machine, not a remote host."
        }
      ],
      "metadata": [
        [
          "Difficulty",
          "Beginner–intermediate · AI 03",
          "After basic Python LLM/package concepts; structured-output prerequisite remains pending."
        ],
        [
          "Programming language",
          "Python 3.12",
          "Typed records, errors and CLI."
        ],
        [
          "Framework",
          "langchain-ollama 0.3.10 · langchain-openai 0.3.35",
          "Provider-specific wrappers behind one interface."
        ],
        [
          "Validation",
          "Pydantic 2.12.5",
          "Reject malformed output and incorrect types."
        ],
        [
          "Build tool",
          "uv 0.13.15 · setuptools 80.9.0",
          "Pinned package environment."
        ],
        [
          "API/protocol",
          "Ollama HTTP loopback; optional OpenAI chat completions",
          "Real SDK requests with no automatic fallback."
        ],
        [
          "Testing",
          "pytest 8.3.5 · httpx MockTransport",
          "Deterministic fixtures and real SDK wire tests."
        ],
        [
          "Infrastructure",
          "Optional local Ollama + llama3.1:8b",
          "Real local model separate from static replay; external API opt-in."
        ]
      ]
    }
  },
  "steps": [
    {
      "id": 1,
      "title": "Locate your workspace",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Locate your workspace",
      "mentor": [
        "Before adding the Day 03 adapter, locate the directory where you will create the project. Relative paths depend on the shell working directory."
      ],
      "check": "What does pwd display?",
      "links": [],
      "command": "pwd",
      "output": "Expected: your practice directory.",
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
        "Keep this backend exercise separate from the earlier Day 01 source. Create a new directory so that package files, tests and configuration have their own location."
      ],
      "check": "Why make a separate project directory?",
      "links": [
        1
      ],
      "command": "mkdir -p ai-d03-m01-local-ollama-backend",
      "output": "Expected: project directory created.",
      "focus": null,
      "eventId": "step:2"
    },
    {
      "id": 3,
      "title": "Enter the project",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Enter the project",
      "mentor": [
        "The directory exists, but the shell still points to the parent. Enter the directory so later relative paths refer to this specific learning project."
      ],
      "check": "Does mkdir change directories automatically?",
      "links": [
        2
      ],
      "command": "cd ai-d03-m01-local-ollama-backend",
      "output": "Expected: shell now inside the practice project.",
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
        "Before declaring dependencies, confirm the runtime version. We reuse the Python 3.12 foundation so package installation and test results can be reproduced reliably."
      ],
      "check": "Why check the Python version first?",
      "links": [
        3
      ],
      "command": "python --version",
      "output": "Python 3.12.16 (example verified environment)",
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
        "The Python interpreter runs code, while uv manages the project environment. Check uv before we begin so dependency locking and installed commands will work."
      ],
      "check": "What does uv manage?",
      "links": [
        4
      ],
      "command": "uv --version",
      "output": "uv 0.13.15 (example verified environment)",
      "focus": null,
      "eventId": "step:5"
    },
    {
      "id": 6,
      "title": "Check local Ollama availability",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Check local Ollama availability",
      "mentor": [
        "Ollama is a local model server, separate from Python. Check its command now, but use deterministic fixtures until the daemon and model are available."
      ],
      "check": "Is the Ollama CLI the same as a running model?",
      "links": [
        5
      ],
      "command": "ollama --version",
      "output": "Expected when installed: Ollama version. If missing, install from https://ollama.com/download. Not available in the verification environment.",
      "focus": null,
      "eventId": "step:6"
    },
    {
      "id": 7,
      "title": "Create the source package directory",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the source package directory",
      "mentor": [
        "Reuse the modular source layout from D01-M21. A dedicated package directory makes our backend code importable from other scripts and the installed command."
      ],
      "check": "Why use a src layout?",
      "links": [
        6
      ],
      "command": "mkdir -p src/switchable_llm",
      "output": "Expected: src/switchable_llm created.",
      "focus": null,
      "eventId": "step:7"
    },
    {
      "id": 8,
      "title": "Create the test directory",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the test directory",
      "mentor": [
        "Before building the adapters, reserve a directory for automated tests. Separate verification code from application code so learners can locate both without guessing paths."
      ],
      "check": "Why do tests live outside the source package?",
      "links": [
        7
      ],
      "command": "mkdir -p tests",
      "output": "Expected: tests directory created.",
      "focus": null,
      "eventId": "step:8"
    },
    {
      "id": 9,
      "title": "Create the Python project metadata",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the Python project metadata",
      "mentor": [
        "The directories are ready. Create an empty project metadata file before adding the build system, dependencies and console command that will install this package."
      ],
      "check": "What belongs in pyproject.toml?",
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
      "title": "Declare the build backend",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n",
      "highlight": [
        [
          1,
          3
        ]
      ],
      "goal": "Declare the build backend",
      "mentor": [
        "First describe how Python should build this package. Reuse the exact setuptools pin from the modular Python foundation instead of inventing another build workflow."
      ],
      "check": "What does the build backend do?",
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
      "title": "Name the backend adapter package",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"switchable-llm\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\n",
      "highlight": [
        [
          5,
          8
        ]
      ],
      "goal": "Name the backend adapter package",
      "mentor": [
        "After declaring the build tool, give this package its own identity and supported Python range. The version identifies our first public adapter contract."
      ],
      "check": "Why specify a Python version range?",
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
      "title": "Pin chat and validation dependencies",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"switchable-llm\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"langchain-ollama==0.3.10\",\n    \"langchain-openai==0.3.35\",\n    \"pydantic==2.12.5\",\n    \"langchain-core==0.3.86\",\n    \"langsmith==0.18.3\",\n    \"httpx[socks]==0.28.1\",\n]\n",
      "highlight": [
        [
          9,
          16
        ]
      ],
      "goal": "Pin chat and validation dependencies",
      "mentor": [
        "The project now has an identity. Pin the two chat integrations and the libraries they use for message types, local tracing control and strict validation."
      ],
      "check": "Why pin the two integration packages separately?",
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
      "title": "Expose the command and test dependency",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"switchable-llm\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"langchain-ollama==0.3.10\",\n    \"langchain-openai==0.3.35\",\n    \"pydantic==2.12.5\",\n    \"langchain-core==0.3.86\",\n    \"langsmith==0.18.3\",\n    \"httpx[socks]==0.28.1\",\n]\n\n[project.scripts]\nswitchable-llm = \"switchable_llm.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]\n",
      "highlight": [
        [
          18,
          25
        ]
      ],
      "goal": "Expose the command and test dependency",
      "mentor": [
        "Once the libraries are declared, connect the package to a terminal command. Reuse the src discovery convention and pin pytest for reproducible development checks."
      ],
      "check": "What is a console entry point?",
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
      "title": "Create the package marker",
      "phase": "Package foundations",
      "path": "src/switchable_llm/__init__.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the package marker",
      "mentor": [
        "The project metadata can discover code under src. Create the package initializer so our adapter is a normal importable Python package with an explicit version."
      ],
      "check": "What does __init__.py identify?",
      "links": [
        13
      ],
      "command": "touch src/switchable_llm/__init__.py",
      "output": "Expected: empty src/switchable_llm/__init__.py created.",
      "focus": null,
      "eventId": "file:src/switchable_llm/__init__.py"
    },
    {
      "id": 15,
      "title": "Record the public version",
      "phase": "Package foundations",
      "path": "src/switchable_llm/__init__.py",
      "snapshot": "__version__ = \"0.1.0\"\n",
      "highlight": [
        [
          1,
          1
        ]
      ],
      "goal": "Record the public version",
      "mentor": [
        "Now expose the package version through its initializer. Downstream projects can record which public adapter interface they used when comparing local and API behavior."
      ],
      "check": "Why expose the package version?",
      "links": [
        14
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:15"
    },
    {
      "id": 16,
      "title": "Create the backend configuration module",
      "phase": "Backend configuration",
      "path": "src/switchable_llm/config.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the backend configuration module",
      "mentor": [
        "The package exists, so separate backend selection settings from model calls. A configuration module lets tests examine the selection policy without contacting a provider."
      ],
      "check": "Why keep configuration separate from invocation?",
      "links": [
        15
      ],
      "command": "touch src/switchable_llm/config.py",
      "output": "Expected: empty src/switchable_llm/config.py created.",
      "focus": null,
      "eventId": "file:src/switchable_llm/config.py"
    },
    {
      "id": 17,
      "title": "Import configuration building blocks",
      "phase": "Backend configuration",
      "path": "src/switchable_llm/config.py",
      "snapshot": "import os\nfrom dataclasses import dataclass, field\nfrom typing import Literal\n",
      "highlight": [
        [
          1,
          3
        ]
      ],
      "goal": "Import configuration building blocks",
      "mentor": [
        "Before defining settings, import environment access and dataclass support. We also need a type annotation to document which backend names are allowed by our interface."
      ],
      "check": "What is an environment variable?",
      "links": [
        16
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:17"
    },
    {
      "id": 18,
      "title": "Define controlled backend errors",
      "phase": "Backend configuration",
      "path": "src/switchable_llm/config.py",
      "snapshot": "import os\nfrom dataclasses import dataclass, field\nfrom typing import Literal\n\n\nclass BackendError(Exception):\n    def __init__(self, code: str, message: str):\n        super().__init__(message)\n        self.code = code\n",
      "highlight": [
        [
          6,
          9
        ]
      ],
      "goal": "Define controlled backend errors",
      "mentor": [
        "Configuration can fail before any request is sent. Define an error with a short stable code and a safe description so callers can distinguish failure types."
      ],
      "check": "Why keep an error code separate from its message?",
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
      "title": "Define the settings record",
      "phase": "Backend configuration",
      "path": "src/switchable_llm/config.py",
      "snapshot": "import os\nfrom dataclasses import dataclass, field\nfrom typing import Literal\n\n\nclass BackendError(Exception):\n    def __init__(self, code: str, message: str):\n        super().__init__(message)\n        self.code = code\n\n\n@dataclass(frozen=True)\nclass Settings:\n    backend: Literal[\"local\", \"api\"]\n    model: str\n    api_key: str | None = field(default=None, repr=False)\n",
      "highlight": [
        [
          12,
          16
        ]
      ],
      "goal": "Define the settings record",
      "mentor": [
        "Now define the data that a chosen backend needs. A frozen dataclass prevents accidental mutation; the key field is excluded from the generated string representation."
      ],
      "check": "Does repr=False encrypt the API key?",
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
      "title": "Default to local and reject unknown modes",
      "phase": "Backend configuration",
      "path": "src/switchable_llm/config.py",
      "snapshot": "import os\nfrom dataclasses import dataclass, field\nfrom typing import Literal\n\n\nclass BackendError(Exception):\n    def __init__(self, code: str, message: str):\n        super().__init__(message)\n        self.code = code\n\n\n@dataclass(frozen=True)\nclass Settings:\n    backend: Literal[\"local\", \"api\"]\n    model: str\n    api_key: str | None = field(default=None, repr=False)\n\n\ndef load_settings() -> Settings:\n    backend = os.getenv(\"MODEL_BACKEND\", \"local\").strip().lower()\n    if backend == \"local\":\n        return Settings(\"local\", \"llama3.1:8b\")\n    if backend != \"api\":\n        raise BackendError(\"invalid_backend\", \"Choose local or api.\")\n",
      "highlight": [
        [
          19,
          24
        ]
      ],
      "goal": "Default to local and reject unknown modes",
      "mentor": [
        "With settings defined, read the backend selector from the environment. Default to local and reject other names rather than making an ambiguous or unintended external request."
      ],
      "check": "What happens when MODEL_BACKEND is absent?",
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
      "title": "Require explicit API credentials and model",
      "phase": "Backend configuration",
      "path": "src/switchable_llm/config.py",
      "snapshot": "import os\nfrom dataclasses import dataclass, field\nfrom typing import Literal\n\n\nclass BackendError(Exception):\n    def __init__(self, code: str, message: str):\n        super().__init__(message)\n        self.code = code\n\n\n@dataclass(frozen=True)\nclass Settings:\n    backend: Literal[\"local\", \"api\"]\n    model: str\n    api_key: str | None = field(default=None, repr=False)\n\n\ndef load_settings() -> Settings:\n    backend = os.getenv(\"MODEL_BACKEND\", \"local\").strip().lower()\n    if backend == \"local\":\n        return Settings(\"local\", \"llama3.1:8b\")\n    if backend != \"api\":\n        raise BackendError(\"invalid_backend\", \"Choose local or api.\")\n    key = os.getenv(\"OPENAI_API_KEY\", \"\").strip()\n    model = os.getenv(\"API_MODEL\", \"\").strip()\n    if not key or not model:\n        raise BackendError(\"missing_config\", \"Set OPENAI_API_KEY and API_MODEL.\")\n    return Settings(\"api\", model, key)\n",
      "highlight": [
        [
          25,
          29
        ]
      ],
      "goal": "Require explicit API credentials and model",
      "mentor": [
        "Only the explicit API branch reaches these lines. Verify both the secret and model name before constructing an external client; never substitute a provider automatically."
      ],
      "check": "Why require both API settings?",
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
      "title": "Create the chat adapter module",
      "phase": "Model response contract",
      "path": "src/switchable_llm/adapter.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the chat adapter module",
      "mentor": [
        "Backend selection is now validated independently. Create a module for the common request and response interface, provider construction and controlled fixture behavior used by the CLI."
      ],
      "check": "What is an adapter?",
      "links": [
        21
      ],
      "command": "touch src/switchable_llm/adapter.py",
      "output": "Expected: empty src/switchable_llm/adapter.py created.",
      "focus": null,
      "eventId": "file:src/switchable_llm/adapter.py"
    },
    {
      "id": 23,
      "title": "Import response and timing primitives",
      "phase": "Model response contract",
      "path": "src/switchable_llm/adapter.py",
      "snapshot": "from dataclasses import dataclass\nfrom time import perf_counter\nfrom typing import Protocol\nfrom uuid import uuid4\n",
      "highlight": [
        [
          1,
          4
        ]
      ],
      "goal": "Import response and timing primitives",
      "mentor": [
        "The adapter will report which model handled a request and how it ended. Import data containers, monotonic timing and unique identifiers before defining a typed reply."
      ],
      "check": "Why use perf_counter for elapsed time?",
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
      "title": "Import pinned model integrations",
      "phase": "Model response contract",
      "path": "src/switchable_llm/adapter.py",
      "snapshot": "from dataclasses import dataclass\nfrom time import perf_counter\nfrom typing import Protocol\nfrom uuid import uuid4\n\nfrom langchain_core.messages import AIMessage\nfrom langchain_ollama import ChatOllama\nfrom langchain_openai import ChatOpenAI\nfrom langsmith import tracing_context\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError\n\nfrom .config import BackendError, Settings, load_settings\n",
      "highlight": [
        [
          6,
          12
        ]
      ],
      "goal": "Import pinned model integrations",
      "mentor": [
        "The shared interface uses LangChain chat messages and real provider implementations. Bring in runtime validation and tracing control so a local request stays explicit and private."
      ],
      "check": "Why use AIMessage in a common adapter?",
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
      "title": "Describe the minimal chat client interface",
      "phase": "Model response contract",
      "path": "src/switchable_llm/adapter.py",
      "snapshot": "from dataclasses import dataclass\nfrom time import perf_counter\nfrom typing import Protocol\nfrom uuid import uuid4\n\nfrom langchain_core.messages import AIMessage\nfrom langchain_ollama import ChatOllama\nfrom langchain_openai import ChatOpenAI\nfrom langsmith import tracing_context\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError\n\nfrom .config import BackendError, Settings, load_settings\n\n\nclass ChatClient(Protocol):\n    def invoke(self, messages: list[tuple[str, str]]) -> AIMessage: ...\n",
      "highlight": [
        [
          15,
          16
        ]
      ],
      "goal": "Describe the minimal chat client interface",
      "mentor": [
        "Both providers implement an invoke operation that accepts ordered chat messages. Define only that smaller interface here, so tests can inject a deterministic compatible client."
      ],
      "check": "What does Protocol allow here?",
      "links": [
        24
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:25"
    },
    {
      "id": 26,
      "title": "Define the tiny structured output schema",
      "phase": "Model response contract",
      "path": "src/switchable_llm/adapter.py",
      "snapshot": "from dataclasses import dataclass\nfrom time import perf_counter\nfrom typing import Protocol\nfrom uuid import uuid4\n\nfrom langchain_core.messages import AIMessage\nfrom langchain_ollama import ChatOllama\nfrom langchain_openai import ChatOpenAI\nfrom langsmith import tracing_context\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError\n\nfrom .config import BackendError, Settings, load_settings\n\n\nclass ChatClient(Protocol):\n    def invoke(self, messages: list[tuple[str, str]]) -> AIMessage: ...\n\n\nclass Topic(BaseModel):\n    model_config = ConfigDict(extra=\"forbid\", strict=True, str_strip_whitespace=True)\n    topic: str = Field(min_length=1)\n    local: bool\n",
      "highlight": [
        [
          19,
          22
        ]
      ],
      "goal": "Define the tiny structured output schema",
      "mentor": [
        "A later agent will need more than free text. Introduce a small runtime schema for this exercise, rejecting wrong types and unexpected keys rather than guessing."
      ],
      "check": "How is this schema different from a type hint?",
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
      "title": "Define a provider-neutral reply",
      "phase": "Model response contract",
      "path": "src/switchable_llm/adapter.py",
      "snapshot": "from dataclasses import dataclass\nfrom time import perf_counter\nfrom typing import Protocol\nfrom uuid import uuid4\n\nfrom langchain_core.messages import AIMessage\nfrom langchain_ollama import ChatOllama\nfrom langchain_openai import ChatOpenAI\nfrom langsmith import tracing_context\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError\n\nfrom .config import BackendError, Settings, load_settings\n\n\nclass ChatClient(Protocol):\n    def invoke(self, messages: list[tuple[str, str]]) -> AIMessage: ...\n\n\nclass Topic(BaseModel):\n    model_config = ConfigDict(extra=\"forbid\", strict=True, str_strip_whitespace=True)\n    topic: str = Field(min_length=1)\n    local: bool\n\n\n@dataclass(frozen=True)\nclass Reply:\n    backend: str\n    model: str\n    mode: str\n    call_id: str\n    text: str\n    data: Topic | None\n",
      "highlight": [
        [
          25,
          32
        ]
      ],
      "goal": "Define a provider-neutral reply",
      "mentor": [
        "With structured data defined, create a response envelope that records provenance and measurements. A caller can distinguish local, API and fixture results without provider-specific code."
      ],
      "check": "Why keep backend and mode as separate fields?",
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
      "title": "Preserve usage and elapsed time",
      "phase": "Model response contract",
      "path": "src/switchable_llm/adapter.py",
      "snapshot": "from dataclasses import dataclass\nfrom time import perf_counter\nfrom typing import Protocol\nfrom uuid import uuid4\n\nfrom langchain_core.messages import AIMessage\nfrom langchain_ollama import ChatOllama\nfrom langchain_openai import ChatOpenAI\nfrom langsmith import tracing_context\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError\n\nfrom .config import BackendError, Settings, load_settings\n\n\nclass ChatClient(Protocol):\n    def invoke(self, messages: list[tuple[str, str]]) -> AIMessage: ...\n\n\nclass Topic(BaseModel):\n    model_config = ConfigDict(extra=\"forbid\", strict=True, str_strip_whitespace=True)\n    topic: str = Field(min_length=1)\n    local: bool\n\n\n@dataclass(frozen=True)\nclass Reply:\n    backend: str\n    model: str\n    mode: str\n    call_id: str\n    text: str\n    data: Topic | None\n    usage: dict[str, int] | None\n    elapsed_ms: float\n",
      "highlight": [
        [
          33,
          34
        ]
      ],
      "goal": "Preserve usage and elapsed time",
      "mentor": [
        "Finish the response envelope with optional token counts and actual elapsed duration. Unknown usage remains None instead of inventing numbers for local providers or fixtures."
      ],
      "check": "What does None mean for usage?",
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
      "title": "Add a deterministic fixture client",
      "phase": "Model response contract",
      "path": "src/switchable_llm/adapter.py",
      "snapshot": "from dataclasses import dataclass\nfrom time import perf_counter\nfrom typing import Protocol\nfrom uuid import uuid4\n\nfrom langchain_core.messages import AIMessage\nfrom langchain_ollama import ChatOllama\nfrom langchain_openai import ChatOpenAI\nfrom langsmith import tracing_context\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError\n\nfrom .config import BackendError, Settings, load_settings\n\n\nclass ChatClient(Protocol):\n    def invoke(self, messages: list[tuple[str, str]]) -> AIMessage: ...\n\n\nclass Topic(BaseModel):\n    model_config = ConfigDict(extra=\"forbid\", strict=True, str_strip_whitespace=True)\n    topic: str = Field(min_length=1)\n    local: bool\n\n\n@dataclass(frozen=True)\nclass Reply:\n    backend: str\n    model: str\n    mode: str\n    call_id: str\n    text: str\n    data: Topic | None\n    usage: dict[str, int] | None\n    elapsed_ms: float\n\n\nclass FixtureClient:\n    def invoke(self, messages: list[tuple[str, str]]) -> AIMessage:\n        prompt = messages[-1][1]\n        if prompt == \"unavailable\":\n            raise ConnectionError(\"fixture server unavailable\")\n        if prompt == \"malformed\":\n            return AIMessage(content=\"not-json\")\n",
      "highlight": [
        [
          37,
          43
        ]
      ],
      "goal": "Add a deterministic fixture client",
      "mentor": [
        "The reply contract is ready. Define a fixture client that returns scripted responses without contacting Ollama or OpenAI; its failures make error paths reproducible in tests."
      ],
      "check": "Does the fixture generate language model answers?",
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
      "title": "Return fixture text and structured JSON",
      "phase": "Model response contract",
      "path": "src/switchable_llm/adapter.py",
      "snapshot": "from dataclasses import dataclass\nfrom time import perf_counter\nfrom typing import Protocol\nfrom uuid import uuid4\n\nfrom langchain_core.messages import AIMessage\nfrom langchain_ollama import ChatOllama\nfrom langchain_openai import ChatOpenAI\nfrom langsmith import tracing_context\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError\n\nfrom .config import BackendError, Settings, load_settings\n\n\nclass ChatClient(Protocol):\n    def invoke(self, messages: list[tuple[str, str]]) -> AIMessage: ...\n\n\nclass Topic(BaseModel):\n    model_config = ConfigDict(extra=\"forbid\", strict=True, str_strip_whitespace=True)\n    topic: str = Field(min_length=1)\n    local: bool\n\n\n@dataclass(frozen=True)\nclass Reply:\n    backend: str\n    model: str\n    mode: str\n    call_id: str\n    text: str\n    data: Topic | None\n    usage: dict[str, int] | None\n    elapsed_ms: float\n\n\nclass FixtureClient:\n    def invoke(self, messages: list[tuple[str, str]]) -> AIMessage:\n        prompt = messages[-1][1]\n        if prompt == \"unavailable\":\n            raise ConnectionError(\"fixture server unavailable\")\n        if prompt == \"malformed\":\n            return AIMessage(content=\"not-json\")\n        if prompt == \"empty\":\n            return AIMessage(content=\" \")\n        if \"JSON\" in messages[0][1]:\n            return AIMessage(content='{\"topic\":\"Ollama\",\"local\":true}')\n        return AIMessage(content=\"Ollama runs models on your machine.\")\n",
      "highlight": [
        [
          44,
          48
        ]
      ],
      "goal": "Return fixture text and structured JSON",
      "mentor": [
        "The fixture already handles simulated errors. Add empty output, valid JSON and a plain reply so we can exercise normal and malformed results with no external calls."
      ],
      "check": "Why do fixture responses need explicit labels?",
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
      "title": "Connect the adapter to its chosen client",
      "phase": "Backend selection",
      "path": "src/switchable_llm/adapter.py",
      "snapshot": "from dataclasses import dataclass\nfrom time import perf_counter\nfrom typing import Protocol\nfrom uuid import uuid4\n\nfrom langchain_core.messages import AIMessage\nfrom langchain_ollama import ChatOllama\nfrom langchain_openai import ChatOpenAI\nfrom langsmith import tracing_context\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError\n\nfrom .config import BackendError, Settings, load_settings\n\n\nclass ChatClient(Protocol):\n    def invoke(self, messages: list[tuple[str, str]]) -> AIMessage: ...\n\n\nclass Topic(BaseModel):\n    model_config = ConfigDict(extra=\"forbid\", strict=True, str_strip_whitespace=True)\n    topic: str = Field(min_length=1)\n    local: bool\n\n\n@dataclass(frozen=True)\nclass Reply:\n    backend: str\n    model: str\n    mode: str\n    call_id: str\n    text: str\n    data: Topic | None\n    usage: dict[str, int] | None\n    elapsed_ms: float\n\n\nclass FixtureClient:\n    def invoke(self, messages: list[tuple[str, str]]) -> AIMessage:\n        prompt = messages[-1][1]\n        if prompt == \"unavailable\":\n            raise ConnectionError(\"fixture server unavailable\")\n        if prompt == \"malformed\":\n            return AIMessage(content=\"not-json\")\n        if prompt == \"empty\":\n            return AIMessage(content=\" \")\n        if \"JSON\" in messages[0][1]:\n            return AIMessage(content='{\"topic\":\"Ollama\",\"local\":true}')\n        return AIMessage(content=\"Ollama runs models on your machine.\")\n\n\n@dataclass\nclass Adapter:\n    settings: Settings\n    client: ChatClient\n    mode: str\n",
      "highlight": [
        [
          51,
          55
        ]
      ],
      "goal": "Connect the adapter to its chosen client",
      "mentor": [
        "The fixture and real integrations share the same method signature. Create an adapter that stores the validated settings, client instance and execution mode without changing the model."
      ],
      "check": "Can the adapter work with a fixture and a real provider?",
      "links": [
        30
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:31"
    },
    {
      "id": 32,
      "title": "Validate the prompt and build role messages",
      "phase": "Backend selection",
      "path": "src/switchable_llm/adapter.py",
      "snapshot": "from dataclasses import dataclass\nfrom time import perf_counter\nfrom typing import Protocol\nfrom uuid import uuid4\n\nfrom langchain_core.messages import AIMessage\nfrom langchain_ollama import ChatOllama\nfrom langchain_openai import ChatOpenAI\nfrom langsmith import tracing_context\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError\n\nfrom .config import BackendError, Settings, load_settings\n\n\nclass ChatClient(Protocol):\n    def invoke(self, messages: list[tuple[str, str]]) -> AIMessage: ...\n\n\nclass Topic(BaseModel):\n    model_config = ConfigDict(extra=\"forbid\", strict=True, str_strip_whitespace=True)\n    topic: str = Field(min_length=1)\n    local: bool\n\n\n@dataclass(frozen=True)\nclass Reply:\n    backend: str\n    model: str\n    mode: str\n    call_id: str\n    text: str\n    data: Topic | None\n    usage: dict[str, int] | None\n    elapsed_ms: float\n\n\nclass FixtureClient:\n    def invoke(self, messages: list[tuple[str, str]]) -> AIMessage:\n        prompt = messages[-1][1]\n        if prompt == \"unavailable\":\n            raise ConnectionError(\"fixture server unavailable\")\n        if prompt == \"malformed\":\n            return AIMessage(content=\"not-json\")\n        if prompt == \"empty\":\n            return AIMessage(content=\" \")\n        if \"JSON\" in messages[0][1]:\n            return AIMessage(content='{\"topic\":\"Ollama\",\"local\":true}')\n        return AIMessage(content=\"Ollama runs models on your machine.\")\n\n\n@dataclass\nclass Adapter:\n    settings: Settings\n    client: ChatClient\n    mode: str\n\n    def ask(self, prompt: str, structured: bool = False) -> Reply:\n        prompt = prompt.strip()\n        if not prompt:\n            raise BackendError(\"empty_prompt\", \"Prompt cannot be empty.\")\n        instruction = \"Answer briefly.\"\n        if structured:\n            instruction = \"Return only JSON with topic (nonempty string) and local (boolean).\"\n",
      "highlight": [
        [
          57,
          63
        ]
      ],
      "goal": "Validate the prompt and build role messages",
      "mentor": [
        "Before sending a model request, trim the input and reject blank text. Choose a fixed instruction based on the requested output shape; keep user text separate."
      ],
      "check": "Why keep user input separate from system instructions?",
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
      "title": "Invoke under a tracing-disabled boundary",
      "phase": "Backend selection",
      "path": "src/switchable_llm/adapter.py",
      "snapshot": "from dataclasses import dataclass\nfrom time import perf_counter\nfrom typing import Protocol\nfrom uuid import uuid4\n\nfrom langchain_core.messages import AIMessage\nfrom langchain_ollama import ChatOllama\nfrom langchain_openai import ChatOpenAI\nfrom langsmith import tracing_context\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError\n\nfrom .config import BackendError, Settings, load_settings\n\n\nclass ChatClient(Protocol):\n    def invoke(self, messages: list[tuple[str, str]]) -> AIMessage: ...\n\n\nclass Topic(BaseModel):\n    model_config = ConfigDict(extra=\"forbid\", strict=True, str_strip_whitespace=True)\n    topic: str = Field(min_length=1)\n    local: bool\n\n\n@dataclass(frozen=True)\nclass Reply:\n    backend: str\n    model: str\n    mode: str\n    call_id: str\n    text: str\n    data: Topic | None\n    usage: dict[str, int] | None\n    elapsed_ms: float\n\n\nclass FixtureClient:\n    def invoke(self, messages: list[tuple[str, str]]) -> AIMessage:\n        prompt = messages[-1][1]\n        if prompt == \"unavailable\":\n            raise ConnectionError(\"fixture server unavailable\")\n        if prompt == \"malformed\":\n            return AIMessage(content=\"not-json\")\n        if prompt == \"empty\":\n            return AIMessage(content=\" \")\n        if \"JSON\" in messages[0][1]:\n            return AIMessage(content='{\"topic\":\"Ollama\",\"local\":true}')\n        return AIMessage(content=\"Ollama runs models on your machine.\")\n\n\n@dataclass\nclass Adapter:\n    settings: Settings\n    client: ChatClient\n    mode: str\n\n    def ask(self, prompt: str, structured: bool = False) -> Reply:\n        prompt = prompt.strip()\n        if not prompt:\n            raise BackendError(\"empty_prompt\", \"Prompt cannot be empty.\")\n        instruction = \"Answer briefly.\"\n        if structured:\n            instruction = \"Return only JSON with topic (nonempty string) and local (boolean).\"\n        messages = [(\"system\", instruction), (\"human\", prompt)]\n        start = perf_counter()\n        call_id = str(uuid4())\n        try:\n            with tracing_context(enabled=False):\n                message = self.client.invoke(messages)\n        except Exception:\n            raise BackendError(\"request_failed\", \"Model request failed; check the selected backend.\") from None\n",
      "highlight": [
        [
          64,
          71
        ]
      ],
      "goal": "Invoke under a tracing-disabled boundary",
      "mentor": [
        "The prompt is valid and the instruction is fixed. Build ordered messages, measure the invocation and turn provider exceptions into a safe error without exposing details."
      ],
      "check": "If the local request fails, does the adapter try OpenAI?",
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
      "title": "Reject non-text and malformed structured output",
      "phase": "Backend selection",
      "path": "src/switchable_llm/adapter.py",
      "snapshot": "from dataclasses import dataclass\nfrom time import perf_counter\nfrom typing import Protocol\nfrom uuid import uuid4\n\nfrom langchain_core.messages import AIMessage\nfrom langchain_ollama import ChatOllama\nfrom langchain_openai import ChatOpenAI\nfrom langsmith import tracing_context\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError\n\nfrom .config import BackendError, Settings, load_settings\n\n\nclass ChatClient(Protocol):\n    def invoke(self, messages: list[tuple[str, str]]) -> AIMessage: ...\n\n\nclass Topic(BaseModel):\n    model_config = ConfigDict(extra=\"forbid\", strict=True, str_strip_whitespace=True)\n    topic: str = Field(min_length=1)\n    local: bool\n\n\n@dataclass(frozen=True)\nclass Reply:\n    backend: str\n    model: str\n    mode: str\n    call_id: str\n    text: str\n    data: Topic | None\n    usage: dict[str, int] | None\n    elapsed_ms: float\n\n\nclass FixtureClient:\n    def invoke(self, messages: list[tuple[str, str]]) -> AIMessage:\n        prompt = messages[-1][1]\n        if prompt == \"unavailable\":\n            raise ConnectionError(\"fixture server unavailable\")\n        if prompt == \"malformed\":\n            return AIMessage(content=\"not-json\")\n        if prompt == \"empty\":\n            return AIMessage(content=\" \")\n        if \"JSON\" in messages[0][1]:\n            return AIMessage(content='{\"topic\":\"Ollama\",\"local\":true}')\n        return AIMessage(content=\"Ollama runs models on your machine.\")\n\n\n@dataclass\nclass Adapter:\n    settings: Settings\n    client: ChatClient\n    mode: str\n\n    def ask(self, prompt: str, structured: bool = False) -> Reply:\n        prompt = prompt.strip()\n        if not prompt:\n            raise BackendError(\"empty_prompt\", \"Prompt cannot be empty.\")\n        instruction = \"Answer briefly.\"\n        if structured:\n            instruction = \"Return only JSON with topic (nonempty string) and local (boolean).\"\n        messages = [(\"system\", instruction), (\"human\", prompt)]\n        start = perf_counter()\n        call_id = str(uuid4())\n        try:\n            with tracing_context(enabled=False):\n                message = self.client.invoke(messages)\n        except Exception:\n            raise BackendError(\"request_failed\", \"Model request failed; check the selected backend.\") from None\n        if not isinstance(message.content, str) or not message.content.strip():\n            raise BackendError(\"empty_output\", \"Model returned no usable text.\")\n        data = None\n        if structured:\n            try:\n                data = Topic.model_validate_json(message.content)\n            except ValidationError:\n                raise BackendError(\"invalid_output\", \"Model output did not match Topic.\") from None\n",
      "highlight": [
        [
          72,
          79
        ]
      ],
      "goal": "Reject non-text and malformed structured output",
      "mentor": [
        "The provider returned a message, but that does not guarantee usable content. Check that it contains text and validate JSON against Topic when the caller requests it."
      ],
      "check": "Does valid JSON always satisfy a schema?",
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
      "title": "Return measured provenance and usage",
      "phase": "Backend selection",
      "path": "src/switchable_llm/adapter.py",
      "snapshot": "from dataclasses import dataclass\nfrom time import perf_counter\nfrom typing import Protocol\nfrom uuid import uuid4\n\nfrom langchain_core.messages import AIMessage\nfrom langchain_ollama import ChatOllama\nfrom langchain_openai import ChatOpenAI\nfrom langsmith import tracing_context\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError\n\nfrom .config import BackendError, Settings, load_settings\n\n\nclass ChatClient(Protocol):\n    def invoke(self, messages: list[tuple[str, str]]) -> AIMessage: ...\n\n\nclass Topic(BaseModel):\n    model_config = ConfigDict(extra=\"forbid\", strict=True, str_strip_whitespace=True)\n    topic: str = Field(min_length=1)\n    local: bool\n\n\n@dataclass(frozen=True)\nclass Reply:\n    backend: str\n    model: str\n    mode: str\n    call_id: str\n    text: str\n    data: Topic | None\n    usage: dict[str, int] | None\n    elapsed_ms: float\n\n\nclass FixtureClient:\n    def invoke(self, messages: list[tuple[str, str]]) -> AIMessage:\n        prompt = messages[-1][1]\n        if prompt == \"unavailable\":\n            raise ConnectionError(\"fixture server unavailable\")\n        if prompt == \"malformed\":\n            return AIMessage(content=\"not-json\")\n        if prompt == \"empty\":\n            return AIMessage(content=\" \")\n        if \"JSON\" in messages[0][1]:\n            return AIMessage(content='{\"topic\":\"Ollama\",\"local\":true}')\n        return AIMessage(content=\"Ollama runs models on your machine.\")\n\n\n@dataclass\nclass Adapter:\n    settings: Settings\n    client: ChatClient\n    mode: str\n\n    def ask(self, prompt: str, structured: bool = False) -> Reply:\n        prompt = prompt.strip()\n        if not prompt:\n            raise BackendError(\"empty_prompt\", \"Prompt cannot be empty.\")\n        instruction = \"Answer briefly.\"\n        if structured:\n            instruction = \"Return only JSON with topic (nonempty string) and local (boolean).\"\n        messages = [(\"system\", instruction), (\"human\", prompt)]\n        start = perf_counter()\n        call_id = str(uuid4())\n        try:\n            with tracing_context(enabled=False):\n                message = self.client.invoke(messages)\n        except Exception:\n            raise BackendError(\"request_failed\", \"Model request failed; check the selected backend.\") from None\n        if not isinstance(message.content, str) or not message.content.strip():\n            raise BackendError(\"empty_output\", \"Model returned no usable text.\")\n        data = None\n        if structured:\n            try:\n                data = Topic.model_validate_json(message.content)\n            except ValidationError:\n                raise BackendError(\"invalid_output\", \"Model output did not match Topic.\") from None\n        usage = message.usage_metadata\n        counts = {k: usage[k] for k in (\"input_tokens\", \"output_tokens\")} if usage else None\n        return Reply(\n            self.settings.backend, self.settings.model, self.mode, call_id,\n            message.content, data, counts, (perf_counter() - start) * 1000,\n        )\n",
      "highlight": [
        [
          80,
          85
        ]
      ],
      "goal": "Return measured provenance and usage",
      "mentor": [
        "After text and any structured data pass validation, preserve available counts and measured duration. Return the same typed reply regardless of which provider produced the message."
      ],
      "check": "Why not calculate a guessed API cost from the fixture?",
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
      "title": "Begin the backend factory",
      "phase": "Backend selection",
      "path": "src/switchable_llm/adapter.py",
      "snapshot": "from dataclasses import dataclass\nfrom time import perf_counter\nfrom typing import Protocol\nfrom uuid import uuid4\n\nfrom langchain_core.messages import AIMessage\nfrom langchain_ollama import ChatOllama\nfrom langchain_openai import ChatOpenAI\nfrom langsmith import tracing_context\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError\n\nfrom .config import BackendError, Settings, load_settings\n\n\nclass ChatClient(Protocol):\n    def invoke(self, messages: list[tuple[str, str]]) -> AIMessage: ...\n\n\nclass Topic(BaseModel):\n    model_config = ConfigDict(extra=\"forbid\", strict=True, str_strip_whitespace=True)\n    topic: str = Field(min_length=1)\n    local: bool\n\n\n@dataclass(frozen=True)\nclass Reply:\n    backend: str\n    model: str\n    mode: str\n    call_id: str\n    text: str\n    data: Topic | None\n    usage: dict[str, int] | None\n    elapsed_ms: float\n\n\nclass FixtureClient:\n    def invoke(self, messages: list[tuple[str, str]]) -> AIMessage:\n        prompt = messages[-1][1]\n        if prompt == \"unavailable\":\n            raise ConnectionError(\"fixture server unavailable\")\n        if prompt == \"malformed\":\n            return AIMessage(content=\"not-json\")\n        if prompt == \"empty\":\n            return AIMessage(content=\" \")\n        if \"JSON\" in messages[0][1]:\n            return AIMessage(content='{\"topic\":\"Ollama\",\"local\":true}')\n        return AIMessage(content=\"Ollama runs models on your machine.\")\n\n\n@dataclass\nclass Adapter:\n    settings: Settings\n    client: ChatClient\n    mode: str\n\n    def ask(self, prompt: str, structured: bool = False) -> Reply:\n        prompt = prompt.strip()\n        if not prompt:\n            raise BackendError(\"empty_prompt\", \"Prompt cannot be empty.\")\n        instruction = \"Answer briefly.\"\n        if structured:\n            instruction = \"Return only JSON with topic (nonempty string) and local (boolean).\"\n        messages = [(\"system\", instruction), (\"human\", prompt)]\n        start = perf_counter()\n        call_id = str(uuid4())\n        try:\n            with tracing_context(enabled=False):\n                message = self.client.invoke(messages)\n        except Exception:\n            raise BackendError(\"request_failed\", \"Model request failed; check the selected backend.\") from None\n        if not isinstance(message.content, str) or not message.content.strip():\n            raise BackendError(\"empty_output\", \"Model returned no usable text.\")\n        data = None\n        if structured:\n            try:\n                data = Topic.model_validate_json(message.content)\n            except ValidationError:\n                raise BackendError(\"invalid_output\", \"Model output did not match Topic.\") from None\n        usage = message.usage_metadata\n        counts = {k: usage[k] for k in (\"input_tokens\", \"output_tokens\")} if usage else None\n        return Reply(\n            self.settings.backend, self.settings.model, self.mode, call_id,\n            message.content, data, counts, (perf_counter() - start) * 1000,\n        )\n\n\ndef get_llm(*, fixture: bool = False) -> Adapter:\n    settings = load_settings()\n    if fixture:\n        return Adapter(settings, FixtureClient(), \"fixture\")\n",
      "highlight": [
        [
          88,
          91
        ]
      ],
      "goal": "Begin the backend factory",
      "mentor": [
        "The adapter can now invoke any compatible client. Create get_llm as the single factory entry point and read settings once before choosing a provider implementation."
      ],
      "check": "Is fixture mode the default for get_llm?",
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
      "title": "Instantiate the local ChatOllama model",
      "phase": "Backend selection",
      "path": "src/switchable_llm/adapter.py",
      "snapshot": "from dataclasses import dataclass\nfrom time import perf_counter\nfrom typing import Protocol\nfrom uuid import uuid4\n\nfrom langchain_core.messages import AIMessage\nfrom langchain_ollama import ChatOllama\nfrom langchain_openai import ChatOpenAI\nfrom langsmith import tracing_context\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError\n\nfrom .config import BackendError, Settings, load_settings\n\n\nclass ChatClient(Protocol):\n    def invoke(self, messages: list[tuple[str, str]]) -> AIMessage: ...\n\n\nclass Topic(BaseModel):\n    model_config = ConfigDict(extra=\"forbid\", strict=True, str_strip_whitespace=True)\n    topic: str = Field(min_length=1)\n    local: bool\n\n\n@dataclass(frozen=True)\nclass Reply:\n    backend: str\n    model: str\n    mode: str\n    call_id: str\n    text: str\n    data: Topic | None\n    usage: dict[str, int] | None\n    elapsed_ms: float\n\n\nclass FixtureClient:\n    def invoke(self, messages: list[tuple[str, str]]) -> AIMessage:\n        prompt = messages[-1][1]\n        if prompt == \"unavailable\":\n            raise ConnectionError(\"fixture server unavailable\")\n        if prompt == \"malformed\":\n            return AIMessage(content=\"not-json\")\n        if prompt == \"empty\":\n            return AIMessage(content=\" \")\n        if \"JSON\" in messages[0][1]:\n            return AIMessage(content='{\"topic\":\"Ollama\",\"local\":true}')\n        return AIMessage(content=\"Ollama runs models on your machine.\")\n\n\n@dataclass\nclass Adapter:\n    settings: Settings\n    client: ChatClient\n    mode: str\n\n    def ask(self, prompt: str, structured: bool = False) -> Reply:\n        prompt = prompt.strip()\n        if not prompt:\n            raise BackendError(\"empty_prompt\", \"Prompt cannot be empty.\")\n        instruction = \"Answer briefly.\"\n        if structured:\n            instruction = \"Return only JSON with topic (nonempty string) and local (boolean).\"\n        messages = [(\"system\", instruction), (\"human\", prompt)]\n        start = perf_counter()\n        call_id = str(uuid4())\n        try:\n            with tracing_context(enabled=False):\n                message = self.client.invoke(messages)\n        except Exception:\n            raise BackendError(\"request_failed\", \"Model request failed; check the selected backend.\") from None\n        if not isinstance(message.content, str) or not message.content.strip():\n            raise BackendError(\"empty_output\", \"Model returned no usable text.\")\n        data = None\n        if structured:\n            try:\n                data = Topic.model_validate_json(message.content)\n            except ValidationError:\n                raise BackendError(\"invalid_output\", \"Model output did not match Topic.\") from None\n        usage = message.usage_metadata\n        counts = {k: usage[k] for k in (\"input_tokens\", \"output_tokens\")} if usage else None\n        return Reply(\n            self.settings.backend, self.settings.model, self.mode, call_id,\n            message.content, data, counts, (perf_counter() - start) * 1000,\n        )\n\n\ndef get_llm(*, fixture: bool = False) -> Adapter:\n    settings = load_settings()\n    if fixture:\n        return Adapter(settings, FixtureClient(), \"fixture\")\n    with tracing_context(enabled=False):\n        if settings.backend == \"local\":\n            client = ChatOllama(\n                model=settings.model, temperature=0, num_predict=150,\n                base_url=\"http://127.0.0.1:11434\",\n                client_kwargs={\"timeout\": 30, \"trust_env\": False},\n            )\n",
      "highlight": [
        [
          92,
          98
        ]
      ],
      "goal": "Instantiate the local ChatOllama model",
      "mentor": [
        "For live local mode, construct the actual LangChain Ollama client using a fixed loopback address. Set deterministic sampling, bound generation and avoid environment proxy routing."
      ],
      "check": "Why use 127.0.0.1 instead of a remote host?",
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
      "title": "Instantiate OpenAI only for the explicit API branch",
      "phase": "Backend selection",
      "path": "src/switchable_llm/adapter.py",
      "snapshot": "from dataclasses import dataclass\nfrom time import perf_counter\nfrom typing import Protocol\nfrom uuid import uuid4\n\nfrom langchain_core.messages import AIMessage\nfrom langchain_ollama import ChatOllama\nfrom langchain_openai import ChatOpenAI\nfrom langsmith import tracing_context\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError\n\nfrom .config import BackendError, Settings, load_settings\n\n\nclass ChatClient(Protocol):\n    def invoke(self, messages: list[tuple[str, str]]) -> AIMessage: ...\n\n\nclass Topic(BaseModel):\n    model_config = ConfigDict(extra=\"forbid\", strict=True, str_strip_whitespace=True)\n    topic: str = Field(min_length=1)\n    local: bool\n\n\n@dataclass(frozen=True)\nclass Reply:\n    backend: str\n    model: str\n    mode: str\n    call_id: str\n    text: str\n    data: Topic | None\n    usage: dict[str, int] | None\n    elapsed_ms: float\n\n\nclass FixtureClient:\n    def invoke(self, messages: list[tuple[str, str]]) -> AIMessage:\n        prompt = messages[-1][1]\n        if prompt == \"unavailable\":\n            raise ConnectionError(\"fixture server unavailable\")\n        if prompt == \"malformed\":\n            return AIMessage(content=\"not-json\")\n        if prompt == \"empty\":\n            return AIMessage(content=\" \")\n        if \"JSON\" in messages[0][1]:\n            return AIMessage(content='{\"topic\":\"Ollama\",\"local\":true}')\n        return AIMessage(content=\"Ollama runs models on your machine.\")\n\n\n@dataclass\nclass Adapter:\n    settings: Settings\n    client: ChatClient\n    mode: str\n\n    def ask(self, prompt: str, structured: bool = False) -> Reply:\n        prompt = prompt.strip()\n        if not prompt:\n            raise BackendError(\"empty_prompt\", \"Prompt cannot be empty.\")\n        instruction = \"Answer briefly.\"\n        if structured:\n            instruction = \"Return only JSON with topic (nonempty string) and local (boolean).\"\n        messages = [(\"system\", instruction), (\"human\", prompt)]\n        start = perf_counter()\n        call_id = str(uuid4())\n        try:\n            with tracing_context(enabled=False):\n                message = self.client.invoke(messages)\n        except Exception:\n            raise BackendError(\"request_failed\", \"Model request failed; check the selected backend.\") from None\n        if not isinstance(message.content, str) or not message.content.strip():\n            raise BackendError(\"empty_output\", \"Model returned no usable text.\")\n        data = None\n        if structured:\n            try:\n                data = Topic.model_validate_json(message.content)\n            except ValidationError:\n                raise BackendError(\"invalid_output\", \"Model output did not match Topic.\") from None\n        usage = message.usage_metadata\n        counts = {k: usage[k] for k in (\"input_tokens\", \"output_tokens\")} if usage else None\n        return Reply(\n            self.settings.backend, self.settings.model, self.mode, call_id,\n            message.content, data, counts, (perf_counter() - start) * 1000,\n        )\n\n\ndef get_llm(*, fixture: bool = False) -> Adapter:\n    settings = load_settings()\n    if fixture:\n        return Adapter(settings, FixtureClient(), \"fixture\")\n    with tracing_context(enabled=False):\n        if settings.backend == \"local\":\n            client = ChatOllama(\n                model=settings.model, temperature=0, num_predict=150,\n                base_url=\"http://127.0.0.1:11434\",\n                client_kwargs={\"timeout\": 30, \"trust_env\": False},\n            )\n        else:\n            client = ChatOpenAI(\n                model=settings.model, api_key=settings.api_key,\n                base_url=\"https://api.openai.com/v1\", temperature=0,\n                max_tokens=150, max_retries=0, timeout=30,\n            )\n    return Adapter(settings, client, \"live\")\n",
      "highlight": [
        [
          99,
          105
        ]
      ],
      "goal": "Instantiate OpenAI only for the explicit API branch",
      "mentor": [
        "The other branch is reachable only after API settings are validated. Construct a provider client with bounded output, a timeout and no automatic retry, then return the adapter."
      ],
      "check": "Why is max_retries set to zero?",
      "links": [
        37
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:38"
    },
    {
      "id": 39,
      "title": "Create the installed CLI module",
      "phase": "CLI and verification",
      "path": "src/switchable_llm/cli.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the installed CLI module",
      "mentor": [
        "The backend factory and reply contracts are ready. Build a thin terminal interface around them so learners can exercise either backend and inspect the result selection."
      ],
      "check": "Why not put provider logic directly inside the CLI?",
      "links": [
        38
      ],
      "command": "touch src/switchable_llm/cli.py",
      "output": "Expected: empty src/switchable_llm/cli.py created.",
      "focus": null,
      "eventId": "file:src/switchable_llm/cli.py"
    },
    {
      "id": 40,
      "title": "Import CLI tools and adapter factory",
      "phase": "CLI and verification",
      "path": "src/switchable_llm/cli.py",
      "snapshot": "import argparse\nimport sys\n\nfrom .adapter import get_llm\nfrom .config import BackendError\n",
      "highlight": [
        [
          1,
          5
        ]
      ],
      "goal": "Import CLI tools and adapter factory",
      "mentor": [
        "Start by importing the standard command parser and stderr support. Reuse the factory and controlled error from our other modules rather than creating a second request implementation."
      ],
      "check": "Which module handles backend creation?",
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
      "title": "Declare prompt and demonstration flags",
      "phase": "CLI and verification",
      "path": "src/switchable_llm/cli.py",
      "snapshot": "import argparse\nimport sys\n\nfrom .adapter import get_llm\nfrom .config import BackendError\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Ask a local or explicit API chat model.\")\n    parser.add_argument(\"prompt\")\n    parser.add_argument(\"--structured\", action=\"store_true\")\n    parser.add_argument(\"--fixture\", action=\"store_true\")\n    args = parser.parse_args()\n",
      "highlight": [
        [
          8,
          13
        ]
      ],
      "goal": "Declare prompt and demonstration flags",
      "mentor": [
        "With the CLI tools imported, describe the values accepted from the terminal. The fixture switch is explicit, and structured output is independent from which backend is selected."
      ],
      "check": "Does --structured select the provider?",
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
      "title": "Handle model errors without tracebacks",
      "phase": "CLI and verification",
      "path": "src/switchable_llm/cli.py",
      "snapshot": "import argparse\nimport sys\n\nfrom .adapter import get_llm\nfrom .config import BackendError\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Ask a local or explicit API chat model.\")\n    parser.add_argument(\"prompt\")\n    parser.add_argument(\"--structured\", action=\"store_true\")\n    parser.add_argument(\"--fixture\", action=\"store_true\")\n    args = parser.parse_args()\n    try:\n        reply = get_llm(fixture=args.fixture).ask(args.prompt, args.structured)\n    except BackendError as error:\n        print(f\"Error [{error.code}]: {error}\", file=sys.stderr)\n        return 1\n",
      "highlight": [
        [
          14,
          18
        ]
      ],
      "goal": "Handle model errors without tracebacks",
      "mentor": [
        "Now use the parsed flags to create the selected adapter and ask the question. Print controlled errors to stderr and return a nonzero exit status on failure."
      ],
      "check": "How does a shell recognize command failure?",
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
      "title": "Print the selected backend and result",
      "phase": "CLI and verification",
      "path": "src/switchable_llm/cli.py",
      "snapshot": "import argparse\nimport sys\n\nfrom .adapter import get_llm\nfrom .config import BackendError\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Ask a local or explicit API chat model.\")\n    parser.add_argument(\"prompt\")\n    parser.add_argument(\"--structured\", action=\"store_true\")\n    parser.add_argument(\"--fixture\", action=\"store_true\")\n    args = parser.parse_args()\n    try:\n        reply = get_llm(fixture=args.fixture).ask(args.prompt, args.structured)\n    except BackendError as error:\n        print(f\"Error [{error.code}]: {error}\", file=sys.stderr)\n        return 1\n    print(f\"Backend: {reply.backend} | Model: {reply.model} | Mode: {reply.mode}\")\n    print(reply.data.model_dump_json() if reply.data else reply.text)\n    return 0\n",
      "highlight": [
        [
          19,
          21
        ]
      ],
      "goal": "Print the selected backend and result",
      "mentor": [
        "When invocation succeeds, clearly show the selected backend and execution mode before displaying data. Print validated JSON if available, otherwise the provider text; never print credentials."
      ],
      "check": "What tells the learner whether a response was scripted?",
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
      "title": "Create the backend contract tests",
      "phase": "Tests and demonstrations",
      "path": "tests/test_adapter.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the backend contract tests",
      "mentor": [
        "The installed command has a complete path from input to response. Now create a separate test module to verify configuration, provider wiring, schema validation and failure handling."
      ],
      "check": "Why test failure cases as well as success?",
      "links": [
        43
      ],
      "command": "touch tests/test_adapter.py",
      "output": "Expected: empty tests/test_adapter.py created.",
      "focus": null,
      "eventId": "file:tests/test_adapter.py"
    },
    {
      "id": 45,
      "title": "Import test helpers and the adapter module",
      "phase": "Tests and demonstrations",
      "path": "tests/test_adapter.py",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom langchain_core.messages import AIMessage\n\nfrom switchable_llm import adapter\nfrom switchable_llm.config import BackendError, load_settings\n",
      "highlight": [
        [
          1,
          8
        ]
      ],
      "goal": "Import test helpers and the adapter module",
      "mentor": [
        "We will call the public adapter directly, then use transport fixtures to exercise real SDK serialization safely. Import pytest, HTTP request fixtures and shared application interfaces."
      ],
      "check": "What is an HTTP mock transport?",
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
      "title": "Isolate environment configuration in every test",
      "phase": "Tests and demonstrations",
      "path": "tests/test_adapter.py",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom langchain_core.messages import AIMessage\n\nfrom switchable_llm import adapter\nfrom switchable_llm.config import BackendError, load_settings\n\n\n@pytest.fixture(autouse=True)\ndef clean_environment(monkeypatch):\n    for key in (\"MODEL_BACKEND\", \"API_MODEL\", \"OPENAI_API_KEY\"):\n        monkeypatch.delenv(key, raising=False)\n",
      "highlight": [
        [
          11,
          14
        ]
      ],
      "goal": "Isolate environment configuration in every test",
      "mentor": [
        "Configuration is read from the process environment, so tests must not inherit a developer key or backend choice. Use an automatic fixture to clear our settings."
      ],
      "check": "Why use monkeypatch to clear variables?",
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
      "title": "Test default local and reject invalid backend",
      "phase": "Tests and demonstrations",
      "path": "tests/test_adapter.py",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom langchain_core.messages import AIMessage\n\nfrom switchable_llm import adapter\nfrom switchable_llm.config import BackendError, load_settings\n\n\n@pytest.fixture(autouse=True)\ndef clean_environment(monkeypatch):\n    for key in (\"MODEL_BACKEND\", \"API_MODEL\", \"OPENAI_API_KEY\"):\n        monkeypatch.delenv(key, raising=False)\n\n\ndef test_default_local():\n    assert load_settings().backend == \"local\"\n    assert load_settings().model == \"llama3.1:8b\"\n\n\ndef test_invalid_backend(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"other\")\n    with pytest.raises(BackendError, match=\"Choose local or api\"):\n        load_settings()\n",
      "highlight": [
        [
          17,
          25
        ]
      ],
      "goal": "Test default local and reject invalid backend",
      "mentor": [
        "Start with the safest configuration rule. Verify the model ID and local selection without calling a service, and reject an unsupported selector before any client is constructed."
      ],
      "check": "What does the default test establish?",
      "links": [
        46
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:47"
    },
    {
      "id": 48,
      "title": "Test the missing API configuration gate",
      "phase": "Tests and demonstrations",
      "path": "tests/test_adapter.py",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom langchain_core.messages import AIMessage\n\nfrom switchable_llm import adapter\nfrom switchable_llm.config import BackendError, load_settings\n\n\n@pytest.fixture(autouse=True)\ndef clean_environment(monkeypatch):\n    for key in (\"MODEL_BACKEND\", \"API_MODEL\", \"OPENAI_API_KEY\"):\n        monkeypatch.delenv(key, raising=False)\n\n\ndef test_default_local():\n    assert load_settings().backend == \"local\"\n    assert load_settings().model == \"llama3.1:8b\"\n\n\ndef test_invalid_backend(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"other\")\n    with pytest.raises(BackendError, match=\"Choose local or api\"):\n        load_settings()\n\n\ndef test_missing_api_credentials(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    with pytest.raises(BackendError) as caught:\n        adapter.get_llm()\n    assert caught.value.code == \"missing_config\"\n",
      "highlight": [
        [
          28,
          32
        ]
      ],
      "goal": "Test the missing API configuration gate",
      "mentor": [
        "Explicit API mode must not fall back to a guessed model or attempt to charge an account without credentials. Confirm that the configuration gate fails before client creation."
      ],
      "check": "Why should missing API configuration fail early?",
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
      "title": "Test fixture text with unknown token counts",
      "phase": "Tests and demonstrations",
      "path": "tests/test_adapter.py",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom langchain_core.messages import AIMessage\n\nfrom switchable_llm import adapter\nfrom switchable_llm.config import BackendError, load_settings\n\n\n@pytest.fixture(autouse=True)\ndef clean_environment(monkeypatch):\n    for key in (\"MODEL_BACKEND\", \"API_MODEL\", \"OPENAI_API_KEY\"):\n        monkeypatch.delenv(key, raising=False)\n\n\ndef test_default_local():\n    assert load_settings().backend == \"local\"\n    assert load_settings().model == \"llama3.1:8b\"\n\n\ndef test_invalid_backend(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"other\")\n    with pytest.raises(BackendError, match=\"Choose local or api\"):\n        load_settings()\n\n\ndef test_missing_api_credentials(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    with pytest.raises(BackendError) as caught:\n        adapter.get_llm()\n    assert caught.value.code == \"missing_config\"\n\n\ndef test_fixture_text():\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\")\n    assert reply.backend == \"local\" and reply.mode == \"fixture\"\n    assert reply.text == \"Ollama runs models on your machine.\"\n    assert reply.usage is None and reply.elapsed_ms >= 0\n    assert reply.call_id\n",
      "highlight": [
        [
          35,
          40
        ]
      ],
      "goal": "Test fixture text with unknown token counts",
      "mentor": [
        "Next inspect a successful fixture invocation using the normal factory. The response should preserve the selected local backend, the fixture provenance and unknown provider token metadata."
      ],
      "check": "Why is usage None for this fixture?",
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
      "title": "Test the tiny structured reply",
      "phase": "Tests and demonstrations",
      "path": "tests/test_adapter.py",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom langchain_core.messages import AIMessage\n\nfrom switchable_llm import adapter\nfrom switchable_llm.config import BackendError, load_settings\n\n\n@pytest.fixture(autouse=True)\ndef clean_environment(monkeypatch):\n    for key in (\"MODEL_BACKEND\", \"API_MODEL\", \"OPENAI_API_KEY\"):\n        monkeypatch.delenv(key, raising=False)\n\n\ndef test_default_local():\n    assert load_settings().backend == \"local\"\n    assert load_settings().model == \"llama3.1:8b\"\n\n\ndef test_invalid_backend(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"other\")\n    with pytest.raises(BackendError, match=\"Choose local or api\"):\n        load_settings()\n\n\ndef test_missing_api_credentials(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    with pytest.raises(BackendError) as caught:\n        adapter.get_llm()\n    assert caught.value.code == \"missing_config\"\n\n\ndef test_fixture_text():\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\")\n    assert reply.backend == \"local\" and reply.mode == \"fixture\"\n    assert reply.text == \"Ollama runs models on your machine.\"\n    assert reply.usage is None and reply.elapsed_ms >= 0\n    assert reply.call_id\n\n\ndef test_structured_fixture():\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\", True)\n    assert isinstance(reply.data, adapter.Topic)\n    assert reply.data.model_dump() == {\"topic\": \"Ollama\", \"local\": True}\n",
      "highlight": [
        [
          43,
          46
        ]
      ],
      "goal": "Test the tiny structured reply",
      "mentor": [
        "After checking plain text, request a typed response using the same client. Verify that validation produces a Topic object and preserves the correct JSON field types."
      ],
      "check": "What does model_dump return?",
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
      "title": "Test explicit failures through the same adapter",
      "phase": "Tests and demonstrations",
      "path": "tests/test_adapter.py",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom langchain_core.messages import AIMessage\n\nfrom switchable_llm import adapter\nfrom switchable_llm.config import BackendError, load_settings\n\n\n@pytest.fixture(autouse=True)\ndef clean_environment(monkeypatch):\n    for key in (\"MODEL_BACKEND\", \"API_MODEL\", \"OPENAI_API_KEY\"):\n        monkeypatch.delenv(key, raising=False)\n\n\ndef test_default_local():\n    assert load_settings().backend == \"local\"\n    assert load_settings().model == \"llama3.1:8b\"\n\n\ndef test_invalid_backend(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"other\")\n    with pytest.raises(BackendError, match=\"Choose local or api\"):\n        load_settings()\n\n\ndef test_missing_api_credentials(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    with pytest.raises(BackendError) as caught:\n        adapter.get_llm()\n    assert caught.value.code == \"missing_config\"\n\n\ndef test_fixture_text():\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\")\n    assert reply.backend == \"local\" and reply.mode == \"fixture\"\n    assert reply.text == \"Ollama runs models on your machine.\"\n    assert reply.usage is None and reply.elapsed_ms >= 0\n    assert reply.call_id\n\n\ndef test_structured_fixture():\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\", True)\n    assert isinstance(reply.data, adapter.Topic)\n    assert reply.data.model_dump() == {\"topic\": \"Ollama\", \"local\": True}\n\n\n@pytest.mark.parametrize(\"prompt,structured,code\", [\n    (\"unavailable\", False, \"request_failed\"), (\"malformed\", True, \"invalid_output\"),\n    (\"empty\", False, \"empty_output\"), (\" \", False, \"empty_prompt\"),\n])\ndef test_controlled_failures(prompt, structured, code):\n    with pytest.raises(BackendError) as caught:\n        adapter.get_llm(fixture=True).ask(prompt, structured)\n    assert caught.value.code == code\n",
      "highlight": [
        [
          49,
          56
        ]
      ],
      "goal": "Test explicit failures through the same adapter",
      "mentor": [
        "A reliable adapter needs predictable failure codes. Exercise connection failure, malformed JSON, empty output and blank prompt using fixtures so each failure can be reproduced without Ollama."
      ],
      "check": "What does pytest parametrize do?",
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
      "title": "Reject wrong JSON types instead of coercing them",
      "phase": "Tests and demonstrations",
      "path": "tests/test_adapter.py",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom langchain_core.messages import AIMessage\n\nfrom switchable_llm import adapter\nfrom switchable_llm.config import BackendError, load_settings\n\n\n@pytest.fixture(autouse=True)\ndef clean_environment(monkeypatch):\n    for key in (\"MODEL_BACKEND\", \"API_MODEL\", \"OPENAI_API_KEY\"):\n        monkeypatch.delenv(key, raising=False)\n\n\ndef test_default_local():\n    assert load_settings().backend == \"local\"\n    assert load_settings().model == \"llama3.1:8b\"\n\n\ndef test_invalid_backend(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"other\")\n    with pytest.raises(BackendError, match=\"Choose local or api\"):\n        load_settings()\n\n\ndef test_missing_api_credentials(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    with pytest.raises(BackendError) as caught:\n        adapter.get_llm()\n    assert caught.value.code == \"missing_config\"\n\n\ndef test_fixture_text():\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\")\n    assert reply.backend == \"local\" and reply.mode == \"fixture\"\n    assert reply.text == \"Ollama runs models on your machine.\"\n    assert reply.usage is None and reply.elapsed_ms >= 0\n    assert reply.call_id\n\n\ndef test_structured_fixture():\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\", True)\n    assert isinstance(reply.data, adapter.Topic)\n    assert reply.data.model_dump() == {\"topic\": \"Ollama\", \"local\": True}\n\n\n@pytest.mark.parametrize(\"prompt,structured,code\", [\n    (\"unavailable\", False, \"request_failed\"), (\"malformed\", True, \"invalid_output\"),\n    (\"empty\", False, \"empty_output\"), (\" \", False, \"empty_prompt\"),\n])\ndef test_controlled_failures(prompt, structured, code):\n    with pytest.raises(BackendError) as caught:\n        adapter.get_llm(fixture=True).ask(prompt, structured)\n    assert caught.value.code == code\n\n\ndef test_strict_schema(monkeypatch):\n    llm = adapter.get_llm(fixture=True)\n    monkeypatch.setattr(llm.client, \"invoke\", lambda _: AIMessage(content='{\"topic\":\"Ollama\",\"local\":\"true\"}'))\n    with pytest.raises(BackendError) as caught:\n        llm.ask(\"classify\", True)\n    assert caught.value.code == \"invalid_output\"\n",
      "highlight": [
        [
          59,
          64
        ]
      ],
      "goal": "Reject wrong JSON types instead of coercing them",
      "mentor": [
        "Malformed JSON is one problem, but a valid JSON object can still have incorrect types. Test a custom client that returns a string instead of a boolean."
      ],
      "check": "Why reject the string \"true\" as a boolean?",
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
      "title": "Verify blank prompt never invokes the client",
      "phase": "Tests and demonstrations",
      "path": "tests/test_adapter.py",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom langchain_core.messages import AIMessage\n\nfrom switchable_llm import adapter\nfrom switchable_llm.config import BackendError, load_settings\n\n\n@pytest.fixture(autouse=True)\ndef clean_environment(monkeypatch):\n    for key in (\"MODEL_BACKEND\", \"API_MODEL\", \"OPENAI_API_KEY\"):\n        monkeypatch.delenv(key, raising=False)\n\n\ndef test_default_local():\n    assert load_settings().backend == \"local\"\n    assert load_settings().model == \"llama3.1:8b\"\n\n\ndef test_invalid_backend(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"other\")\n    with pytest.raises(BackendError, match=\"Choose local or api\"):\n        load_settings()\n\n\ndef test_missing_api_credentials(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    with pytest.raises(BackendError) as caught:\n        adapter.get_llm()\n    assert caught.value.code == \"missing_config\"\n\n\ndef test_fixture_text():\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\")\n    assert reply.backend == \"local\" and reply.mode == \"fixture\"\n    assert reply.text == \"Ollama runs models on your machine.\"\n    assert reply.usage is None and reply.elapsed_ms >= 0\n    assert reply.call_id\n\n\ndef test_structured_fixture():\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\", True)\n    assert isinstance(reply.data, adapter.Topic)\n    assert reply.data.model_dump() == {\"topic\": \"Ollama\", \"local\": True}\n\n\n@pytest.mark.parametrize(\"prompt,structured,code\", [\n    (\"unavailable\", False, \"request_failed\"), (\"malformed\", True, \"invalid_output\"),\n    (\"empty\", False, \"empty_output\"), (\" \", False, \"empty_prompt\"),\n])\ndef test_controlled_failures(prompt, structured, code):\n    with pytest.raises(BackendError) as caught:\n        adapter.get_llm(fixture=True).ask(prompt, structured)\n    assert caught.value.code == code\n\n\ndef test_strict_schema(monkeypatch):\n    llm = adapter.get_llm(fixture=True)\n    monkeypatch.setattr(llm.client, \"invoke\", lambda _: AIMessage(content='{\"topic\":\"Ollama\",\"local\":\"true\"}'))\n    with pytest.raises(BackendError) as caught:\n        llm.ask(\"classify\", True)\n    assert caught.value.code == \"invalid_output\"\n\n\ndef test_blank_prompt_no_call(monkeypatch):\n    llm = adapter.get_llm(fixture=True)\n    monkeypatch.setattr(llm.client, \"invoke\", lambda _: pytest.fail(\"Unexpected call\"))\n    with pytest.raises(BackendError, match=\"Prompt cannot be empty\"):\n        llm.ask(\"   \")\n",
      "highlight": [
        [
          67,
          71
        ]
      ],
      "goal": "Verify blank prompt never invokes the client",
      "mentor": [
        "A blank prompt should fail before any model invocation. Replace the client with a function that fails the test if called, then assert the validation error."
      ],
      "check": "How can a test prove a client was never called?",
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
      "title": "Test explicit API fixture selection",
      "phase": "Tests and demonstrations",
      "path": "tests/test_adapter.py",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom langchain_core.messages import AIMessage\n\nfrom switchable_llm import adapter\nfrom switchable_llm.config import BackendError, load_settings\n\n\n@pytest.fixture(autouse=True)\ndef clean_environment(monkeypatch):\n    for key in (\"MODEL_BACKEND\", \"API_MODEL\", \"OPENAI_API_KEY\"):\n        monkeypatch.delenv(key, raising=False)\n\n\ndef test_default_local():\n    assert load_settings().backend == \"local\"\n    assert load_settings().model == \"llama3.1:8b\"\n\n\ndef test_invalid_backend(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"other\")\n    with pytest.raises(BackendError, match=\"Choose local or api\"):\n        load_settings()\n\n\ndef test_missing_api_credentials(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    with pytest.raises(BackendError) as caught:\n        adapter.get_llm()\n    assert caught.value.code == \"missing_config\"\n\n\ndef test_fixture_text():\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\")\n    assert reply.backend == \"local\" and reply.mode == \"fixture\"\n    assert reply.text == \"Ollama runs models on your machine.\"\n    assert reply.usage is None and reply.elapsed_ms >= 0\n    assert reply.call_id\n\n\ndef test_structured_fixture():\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\", True)\n    assert isinstance(reply.data, adapter.Topic)\n    assert reply.data.model_dump() == {\"topic\": \"Ollama\", \"local\": True}\n\n\n@pytest.mark.parametrize(\"prompt,structured,code\", [\n    (\"unavailable\", False, \"request_failed\"), (\"malformed\", True, \"invalid_output\"),\n    (\"empty\", False, \"empty_output\"), (\" \", False, \"empty_prompt\"),\n])\ndef test_controlled_failures(prompt, structured, code):\n    with pytest.raises(BackendError) as caught:\n        adapter.get_llm(fixture=True).ask(prompt, structured)\n    assert caught.value.code == code\n\n\ndef test_strict_schema(monkeypatch):\n    llm = adapter.get_llm(fixture=True)\n    monkeypatch.setattr(llm.client, \"invoke\", lambda _: AIMessage(content='{\"topic\":\"Ollama\",\"local\":\"true\"}'))\n    with pytest.raises(BackendError) as caught:\n        llm.ask(\"classify\", True)\n    assert caught.value.code == \"invalid_output\"\n\n\ndef test_blank_prompt_no_call(monkeypatch):\n    llm = adapter.get_llm(fixture=True)\n    monkeypatch.setattr(llm.client, \"invoke\", lambda _: pytest.fail(\"Unexpected call\"))\n    with pytest.raises(BackendError, match=\"Prompt cannot be empty\"):\n        llm.ask(\"   \")\n\n\ndef test_api_fixture(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    monkeypatch.setenv(\"API_MODEL\", \"fixture-model\")\n    monkeypatch.setenv(\"OPENAI_API_KEY\", \"fixture-only\")\n    monkeypatch.setattr(adapter, \"ChatOpenAI\", lambda **_: pytest.fail(\"Unexpected API client\"))\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\")\n    assert (reply.backend, reply.model, reply.mode) == (\"api\", \"fixture-model\", \"fixture\")\n",
      "highlight": [
        [
          74,
          80
        ]
      ],
      "goal": "Test explicit API fixture selection",
      "mentor": [
        "The previous checks selected the default local backend. Exercise the alternate configuration with a deliberately fake key and explicit fixture flag; the external SDK must remain unused."
      ],
      "check": "Why supply a fake value only in fixture mode?",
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
      "title": "Capture the actual Ollama SDK request",
      "phase": "Tests and demonstrations",
      "path": "tests/test_adapter.py",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom langchain_core.messages import AIMessage\n\nfrom switchable_llm import adapter\nfrom switchable_llm.config import BackendError, load_settings\n\n\n@pytest.fixture(autouse=True)\ndef clean_environment(monkeypatch):\n    for key in (\"MODEL_BACKEND\", \"API_MODEL\", \"OPENAI_API_KEY\"):\n        monkeypatch.delenv(key, raising=False)\n\n\ndef test_default_local():\n    assert load_settings().backend == \"local\"\n    assert load_settings().model == \"llama3.1:8b\"\n\n\ndef test_invalid_backend(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"other\")\n    with pytest.raises(BackendError, match=\"Choose local or api\"):\n        load_settings()\n\n\ndef test_missing_api_credentials(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    with pytest.raises(BackendError) as caught:\n        adapter.get_llm()\n    assert caught.value.code == \"missing_config\"\n\n\ndef test_fixture_text():\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\")\n    assert reply.backend == \"local\" and reply.mode == \"fixture\"\n    assert reply.text == \"Ollama runs models on your machine.\"\n    assert reply.usage is None and reply.elapsed_ms >= 0\n    assert reply.call_id\n\n\ndef test_structured_fixture():\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\", True)\n    assert isinstance(reply.data, adapter.Topic)\n    assert reply.data.model_dump() == {\"topic\": \"Ollama\", \"local\": True}\n\n\n@pytest.mark.parametrize(\"prompt,structured,code\", [\n    (\"unavailable\", False, \"request_failed\"), (\"malformed\", True, \"invalid_output\"),\n    (\"empty\", False, \"empty_output\"), (\" \", False, \"empty_prompt\"),\n])\ndef test_controlled_failures(prompt, structured, code):\n    with pytest.raises(BackendError) as caught:\n        adapter.get_llm(fixture=True).ask(prompt, structured)\n    assert caught.value.code == code\n\n\ndef test_strict_schema(monkeypatch):\n    llm = adapter.get_llm(fixture=True)\n    monkeypatch.setattr(llm.client, \"invoke\", lambda _: AIMessage(content='{\"topic\":\"Ollama\",\"local\":\"true\"}'))\n    with pytest.raises(BackendError) as caught:\n        llm.ask(\"classify\", True)\n    assert caught.value.code == \"invalid_output\"\n\n\ndef test_blank_prompt_no_call(monkeypatch):\n    llm = adapter.get_llm(fixture=True)\n    monkeypatch.setattr(llm.client, \"invoke\", lambda _: pytest.fail(\"Unexpected call\"))\n    with pytest.raises(BackendError, match=\"Prompt cannot be empty\"):\n        llm.ask(\"   \")\n\n\ndef test_api_fixture(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    monkeypatch.setenv(\"API_MODEL\", \"fixture-model\")\n    monkeypatch.setenv(\"OPENAI_API_KEY\", \"fixture-only\")\n    monkeypatch.setattr(adapter, \"ChatOpenAI\", lambda **_: pytest.fail(\"Unexpected API client\"))\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\")\n    assert (reply.backend, reply.model, reply.mode) == (\"api\", \"fixture-model\", \"fixture\")\n\n\ndef test_ollama_sdk_wire(monkeypatch):\n    original = adapter.ChatOllama\n    def handler(request):\n        assert str(request.url) == \"http://127.0.0.1:11434/api/chat\"\n        payload = json.loads(request.content)\n        assert payload[\"model\"] == \"llama3.1:8b\"\n        assert payload[\"options\"][\"temperature\"] == 0\n        assert payload[\"options\"][\"num_predict\"] == 150\n",
      "highlight": [
        [
          83,
          90
        ]
      ],
      "goal": "Capture the actual Ollama SDK request",
      "mentor": [
        "Fixtures verify adapter logic; the next test also exercises the real ChatOllama client. Use an in-memory HTTP handler to check the local URL and serialized request."
      ],
      "check": "Does this test contact a real Ollama daemon?",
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
      "title": "Supply an Ollama protocol fixture and verify it",
      "phase": "Tests and demonstrations",
      "path": "tests/test_adapter.py",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom langchain_core.messages import AIMessage\n\nfrom switchable_llm import adapter\nfrom switchable_llm.config import BackendError, load_settings\n\n\n@pytest.fixture(autouse=True)\ndef clean_environment(monkeypatch):\n    for key in (\"MODEL_BACKEND\", \"API_MODEL\", \"OPENAI_API_KEY\"):\n        monkeypatch.delenv(key, raising=False)\n\n\ndef test_default_local():\n    assert load_settings().backend == \"local\"\n    assert load_settings().model == \"llama3.1:8b\"\n\n\ndef test_invalid_backend(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"other\")\n    with pytest.raises(BackendError, match=\"Choose local or api\"):\n        load_settings()\n\n\ndef test_missing_api_credentials(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    with pytest.raises(BackendError) as caught:\n        adapter.get_llm()\n    assert caught.value.code == \"missing_config\"\n\n\ndef test_fixture_text():\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\")\n    assert reply.backend == \"local\" and reply.mode == \"fixture\"\n    assert reply.text == \"Ollama runs models on your machine.\"\n    assert reply.usage is None and reply.elapsed_ms >= 0\n    assert reply.call_id\n\n\ndef test_structured_fixture():\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\", True)\n    assert isinstance(reply.data, adapter.Topic)\n    assert reply.data.model_dump() == {\"topic\": \"Ollama\", \"local\": True}\n\n\n@pytest.mark.parametrize(\"prompt,structured,code\", [\n    (\"unavailable\", False, \"request_failed\"), (\"malformed\", True, \"invalid_output\"),\n    (\"empty\", False, \"empty_output\"), (\" \", False, \"empty_prompt\"),\n])\ndef test_controlled_failures(prompt, structured, code):\n    with pytest.raises(BackendError) as caught:\n        adapter.get_llm(fixture=True).ask(prompt, structured)\n    assert caught.value.code == code\n\n\ndef test_strict_schema(monkeypatch):\n    llm = adapter.get_llm(fixture=True)\n    monkeypatch.setattr(llm.client, \"invoke\", lambda _: AIMessage(content='{\"topic\":\"Ollama\",\"local\":\"true\"}'))\n    with pytest.raises(BackendError) as caught:\n        llm.ask(\"classify\", True)\n    assert caught.value.code == \"invalid_output\"\n\n\ndef test_blank_prompt_no_call(monkeypatch):\n    llm = adapter.get_llm(fixture=True)\n    monkeypatch.setattr(llm.client, \"invoke\", lambda _: pytest.fail(\"Unexpected call\"))\n    with pytest.raises(BackendError, match=\"Prompt cannot be empty\"):\n        llm.ask(\"   \")\n\n\ndef test_api_fixture(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    monkeypatch.setenv(\"API_MODEL\", \"fixture-model\")\n    monkeypatch.setenv(\"OPENAI_API_KEY\", \"fixture-only\")\n    monkeypatch.setattr(adapter, \"ChatOpenAI\", lambda **_: pytest.fail(\"Unexpected API client\"))\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\")\n    assert (reply.backend, reply.model, reply.mode) == (\"api\", \"fixture-model\", \"fixture\")\n\n\ndef test_ollama_sdk_wire(monkeypatch):\n    original = adapter.ChatOllama\n    def handler(request):\n        assert str(request.url) == \"http://127.0.0.1:11434/api/chat\"\n        payload = json.loads(request.content)\n        assert payload[\"model\"] == \"llama3.1:8b\"\n        assert payload[\"options\"][\"temperature\"] == 0\n        assert payload[\"options\"][\"num_predict\"] == 150\n        assert payload[\"messages\"][-1][\"content\"] == \"wire check\"\n        return httpx.Response(200, json={\n            \"model\": \"llama3.1:8b\", \"message\": {\"role\": \"assistant\", \"content\": \"Wire fixture\"},\n            \"done\": True, \"prompt_eval_count\": 4, \"eval_count\": 2,\n        })\n    def factory(**kwargs):\n        kwargs[\"client_kwargs\"][\"transport\"] = httpx.MockTransport(handler)\n        return original(**kwargs)\n",
      "highlight": [
        [
          91,
          98
        ]
      ],
      "goal": "Supply an Ollama protocol fixture and verify it",
      "mentor": [
        "The handler now inspects real SDK request data. Return a small Ollama-shaped response, inject the handler into the actual client and check the normalized assistant result."
      ],
      "check": "What does injecting transport replace?",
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
      "title": "Assert local SDK reply and forbid API fallback",
      "phase": "Tests and demonstrations",
      "path": "tests/test_adapter.py",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom langchain_core.messages import AIMessage\n\nfrom switchable_llm import adapter\nfrom switchable_llm.config import BackendError, load_settings\n\n\n@pytest.fixture(autouse=True)\ndef clean_environment(monkeypatch):\n    for key in (\"MODEL_BACKEND\", \"API_MODEL\", \"OPENAI_API_KEY\"):\n        monkeypatch.delenv(key, raising=False)\n\n\ndef test_default_local():\n    assert load_settings().backend == \"local\"\n    assert load_settings().model == \"llama3.1:8b\"\n\n\ndef test_invalid_backend(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"other\")\n    with pytest.raises(BackendError, match=\"Choose local or api\"):\n        load_settings()\n\n\ndef test_missing_api_credentials(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    with pytest.raises(BackendError) as caught:\n        adapter.get_llm()\n    assert caught.value.code == \"missing_config\"\n\n\ndef test_fixture_text():\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\")\n    assert reply.backend == \"local\" and reply.mode == \"fixture\"\n    assert reply.text == \"Ollama runs models on your machine.\"\n    assert reply.usage is None and reply.elapsed_ms >= 0\n    assert reply.call_id\n\n\ndef test_structured_fixture():\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\", True)\n    assert isinstance(reply.data, adapter.Topic)\n    assert reply.data.model_dump() == {\"topic\": \"Ollama\", \"local\": True}\n\n\n@pytest.mark.parametrize(\"prompt,structured,code\", [\n    (\"unavailable\", False, \"request_failed\"), (\"malformed\", True, \"invalid_output\"),\n    (\"empty\", False, \"empty_output\"), (\" \", False, \"empty_prompt\"),\n])\ndef test_controlled_failures(prompt, structured, code):\n    with pytest.raises(BackendError) as caught:\n        adapter.get_llm(fixture=True).ask(prompt, structured)\n    assert caught.value.code == code\n\n\ndef test_strict_schema(monkeypatch):\n    llm = adapter.get_llm(fixture=True)\n    monkeypatch.setattr(llm.client, \"invoke\", lambda _: AIMessage(content='{\"topic\":\"Ollama\",\"local\":\"true\"}'))\n    with pytest.raises(BackendError) as caught:\n        llm.ask(\"classify\", True)\n    assert caught.value.code == \"invalid_output\"\n\n\ndef test_blank_prompt_no_call(monkeypatch):\n    llm = adapter.get_llm(fixture=True)\n    monkeypatch.setattr(llm.client, \"invoke\", lambda _: pytest.fail(\"Unexpected call\"))\n    with pytest.raises(BackendError, match=\"Prompt cannot be empty\"):\n        llm.ask(\"   \")\n\n\ndef test_api_fixture(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    monkeypatch.setenv(\"API_MODEL\", \"fixture-model\")\n    monkeypatch.setenv(\"OPENAI_API_KEY\", \"fixture-only\")\n    monkeypatch.setattr(adapter, \"ChatOpenAI\", lambda **_: pytest.fail(\"Unexpected API client\"))\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\")\n    assert (reply.backend, reply.model, reply.mode) == (\"api\", \"fixture-model\", \"fixture\")\n\n\ndef test_ollama_sdk_wire(monkeypatch):\n    original = adapter.ChatOllama\n    def handler(request):\n        assert str(request.url) == \"http://127.0.0.1:11434/api/chat\"\n        payload = json.loads(request.content)\n        assert payload[\"model\"] == \"llama3.1:8b\"\n        assert payload[\"options\"][\"temperature\"] == 0\n        assert payload[\"options\"][\"num_predict\"] == 150\n        assert payload[\"messages\"][-1][\"content\"] == \"wire check\"\n        return httpx.Response(200, json={\n            \"model\": \"llama3.1:8b\", \"message\": {\"role\": \"assistant\", \"content\": \"Wire fixture\"},\n            \"done\": True, \"prompt_eval_count\": 4, \"eval_count\": 2,\n        })\n    def factory(**kwargs):\n        kwargs[\"client_kwargs\"][\"transport\"] = httpx.MockTransport(handler)\n        return original(**kwargs)\n    monkeypatch.setattr(adapter, \"ChatOllama\", factory)\n    monkeypatch.setattr(adapter, \"ChatOpenAI\", lambda **_: pytest.fail(\"Unexpected API\"))\n    reply = adapter.get_llm().ask(\"wire check\")\n    assert reply.text == \"Wire fixture\" and reply.mode == \"live\"\n    assert reply.usage == {\"input_tokens\": 4, \"output_tokens\": 2}\n",
      "highlight": [
        [
          99,
          103
        ]
      ],
      "goal": "Assert local SDK reply and forbid API fallback",
      "mentor": [
        "Now replace just the Ollama constructor with the transport wrapper. Assert the real adapter extracts the response and usage, while forbidding construction of an API client."
      ],
      "check": "Why does this test still show mode live?",
      "links": [
        56
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:57"
    },
    {
      "id": 58,
      "title": "Simulate an Ollama connection refusal",
      "phase": "Tests and demonstrations",
      "path": "tests/test_adapter.py",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom langchain_core.messages import AIMessage\n\nfrom switchable_llm import adapter\nfrom switchable_llm.config import BackendError, load_settings\n\n\n@pytest.fixture(autouse=True)\ndef clean_environment(monkeypatch):\n    for key in (\"MODEL_BACKEND\", \"API_MODEL\", \"OPENAI_API_KEY\"):\n        monkeypatch.delenv(key, raising=False)\n\n\ndef test_default_local():\n    assert load_settings().backend == \"local\"\n    assert load_settings().model == \"llama3.1:8b\"\n\n\ndef test_invalid_backend(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"other\")\n    with pytest.raises(BackendError, match=\"Choose local or api\"):\n        load_settings()\n\n\ndef test_missing_api_credentials(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    with pytest.raises(BackendError) as caught:\n        adapter.get_llm()\n    assert caught.value.code == \"missing_config\"\n\n\ndef test_fixture_text():\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\")\n    assert reply.backend == \"local\" and reply.mode == \"fixture\"\n    assert reply.text == \"Ollama runs models on your machine.\"\n    assert reply.usage is None and reply.elapsed_ms >= 0\n    assert reply.call_id\n\n\ndef test_structured_fixture():\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\", True)\n    assert isinstance(reply.data, adapter.Topic)\n    assert reply.data.model_dump() == {\"topic\": \"Ollama\", \"local\": True}\n\n\n@pytest.mark.parametrize(\"prompt,structured,code\", [\n    (\"unavailable\", False, \"request_failed\"), (\"malformed\", True, \"invalid_output\"),\n    (\"empty\", False, \"empty_output\"), (\" \", False, \"empty_prompt\"),\n])\ndef test_controlled_failures(prompt, structured, code):\n    with pytest.raises(BackendError) as caught:\n        adapter.get_llm(fixture=True).ask(prompt, structured)\n    assert caught.value.code == code\n\n\ndef test_strict_schema(monkeypatch):\n    llm = adapter.get_llm(fixture=True)\n    monkeypatch.setattr(llm.client, \"invoke\", lambda _: AIMessage(content='{\"topic\":\"Ollama\",\"local\":\"true\"}'))\n    with pytest.raises(BackendError) as caught:\n        llm.ask(\"classify\", True)\n    assert caught.value.code == \"invalid_output\"\n\n\ndef test_blank_prompt_no_call(monkeypatch):\n    llm = adapter.get_llm(fixture=True)\n    monkeypatch.setattr(llm.client, \"invoke\", lambda _: pytest.fail(\"Unexpected call\"))\n    with pytest.raises(BackendError, match=\"Prompt cannot be empty\"):\n        llm.ask(\"   \")\n\n\ndef test_api_fixture(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    monkeypatch.setenv(\"API_MODEL\", \"fixture-model\")\n    monkeypatch.setenv(\"OPENAI_API_KEY\", \"fixture-only\")\n    monkeypatch.setattr(adapter, \"ChatOpenAI\", lambda **_: pytest.fail(\"Unexpected API client\"))\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\")\n    assert (reply.backend, reply.model, reply.mode) == (\"api\", \"fixture-model\", \"fixture\")\n\n\ndef test_ollama_sdk_wire(monkeypatch):\n    original = adapter.ChatOllama\n    def handler(request):\n        assert str(request.url) == \"http://127.0.0.1:11434/api/chat\"\n        payload = json.loads(request.content)\n        assert payload[\"model\"] == \"llama3.1:8b\"\n        assert payload[\"options\"][\"temperature\"] == 0\n        assert payload[\"options\"][\"num_predict\"] == 150\n        assert payload[\"messages\"][-1][\"content\"] == \"wire check\"\n        return httpx.Response(200, json={\n            \"model\": \"llama3.1:8b\", \"message\": {\"role\": \"assistant\", \"content\": \"Wire fixture\"},\n            \"done\": True, \"prompt_eval_count\": 4, \"eval_count\": 2,\n        })\n    def factory(**kwargs):\n        kwargs[\"client_kwargs\"][\"transport\"] = httpx.MockTransport(handler)\n        return original(**kwargs)\n    monkeypatch.setattr(adapter, \"ChatOllama\", factory)\n    monkeypatch.setattr(adapter, \"ChatOpenAI\", lambda **_: pytest.fail(\"Unexpected API\"))\n    reply = adapter.get_llm().ask(\"wire check\")\n    assert reply.text == \"Wire fixture\" and reply.mode == \"live\"\n    assert reply.usage == {\"input_tokens\": 4, \"output_tokens\": 2}\n\n\ndef test_ollama_connection_failure(monkeypatch):\n    original = adapter.ChatOllama\n    def fail(request):\n        raise httpx.ConnectError(\"fixture connection refused\", request=request)\n    def factory(**kwargs):\n        kwargs[\"client_kwargs\"][\"transport\"] = httpx.MockTransport(fail)\n        return original(**kwargs)\n",
      "highlight": [
        [
          106,
          112
        ]
      ],
      "goal": "Simulate an Ollama connection refusal",
      "mentor": [
        "A local daemon may be unavailable in practice. Use the real SDK with an HTTP transport that raises a connection error; verify failure never constructs another provider."
      ],
      "check": "Why simulate connection refusal at HTTP level?",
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
      "title": "Confirm failure closes without external requests",
      "phase": "Tests and demonstrations",
      "path": "tests/test_adapter.py",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom langchain_core.messages import AIMessage\n\nfrom switchable_llm import adapter\nfrom switchable_llm.config import BackendError, load_settings\n\n\n@pytest.fixture(autouse=True)\ndef clean_environment(monkeypatch):\n    for key in (\"MODEL_BACKEND\", \"API_MODEL\", \"OPENAI_API_KEY\"):\n        monkeypatch.delenv(key, raising=False)\n\n\ndef test_default_local():\n    assert load_settings().backend == \"local\"\n    assert load_settings().model == \"llama3.1:8b\"\n\n\ndef test_invalid_backend(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"other\")\n    with pytest.raises(BackendError, match=\"Choose local or api\"):\n        load_settings()\n\n\ndef test_missing_api_credentials(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    with pytest.raises(BackendError) as caught:\n        adapter.get_llm()\n    assert caught.value.code == \"missing_config\"\n\n\ndef test_fixture_text():\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\")\n    assert reply.backend == \"local\" and reply.mode == \"fixture\"\n    assert reply.text == \"Ollama runs models on your machine.\"\n    assert reply.usage is None and reply.elapsed_ms >= 0\n    assert reply.call_id\n\n\ndef test_structured_fixture():\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\", True)\n    assert isinstance(reply.data, adapter.Topic)\n    assert reply.data.model_dump() == {\"topic\": \"Ollama\", \"local\": True}\n\n\n@pytest.mark.parametrize(\"prompt,structured,code\", [\n    (\"unavailable\", False, \"request_failed\"), (\"malformed\", True, \"invalid_output\"),\n    (\"empty\", False, \"empty_output\"), (\" \", False, \"empty_prompt\"),\n])\ndef test_controlled_failures(prompt, structured, code):\n    with pytest.raises(BackendError) as caught:\n        adapter.get_llm(fixture=True).ask(prompt, structured)\n    assert caught.value.code == code\n\n\ndef test_strict_schema(monkeypatch):\n    llm = adapter.get_llm(fixture=True)\n    monkeypatch.setattr(llm.client, \"invoke\", lambda _: AIMessage(content='{\"topic\":\"Ollama\",\"local\":\"true\"}'))\n    with pytest.raises(BackendError) as caught:\n        llm.ask(\"classify\", True)\n    assert caught.value.code == \"invalid_output\"\n\n\ndef test_blank_prompt_no_call(monkeypatch):\n    llm = adapter.get_llm(fixture=True)\n    monkeypatch.setattr(llm.client, \"invoke\", lambda _: pytest.fail(\"Unexpected call\"))\n    with pytest.raises(BackendError, match=\"Prompt cannot be empty\"):\n        llm.ask(\"   \")\n\n\ndef test_api_fixture(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    monkeypatch.setenv(\"API_MODEL\", \"fixture-model\")\n    monkeypatch.setenv(\"OPENAI_API_KEY\", \"fixture-only\")\n    monkeypatch.setattr(adapter, \"ChatOpenAI\", lambda **_: pytest.fail(\"Unexpected API client\"))\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\")\n    assert (reply.backend, reply.model, reply.mode) == (\"api\", \"fixture-model\", \"fixture\")\n\n\ndef test_ollama_sdk_wire(monkeypatch):\n    original = adapter.ChatOllama\n    def handler(request):\n        assert str(request.url) == \"http://127.0.0.1:11434/api/chat\"\n        payload = json.loads(request.content)\n        assert payload[\"model\"] == \"llama3.1:8b\"\n        assert payload[\"options\"][\"temperature\"] == 0\n        assert payload[\"options\"][\"num_predict\"] == 150\n        assert payload[\"messages\"][-1][\"content\"] == \"wire check\"\n        return httpx.Response(200, json={\n            \"model\": \"llama3.1:8b\", \"message\": {\"role\": \"assistant\", \"content\": \"Wire fixture\"},\n            \"done\": True, \"prompt_eval_count\": 4, \"eval_count\": 2,\n        })\n    def factory(**kwargs):\n        kwargs[\"client_kwargs\"][\"transport\"] = httpx.MockTransport(handler)\n        return original(**kwargs)\n    monkeypatch.setattr(adapter, \"ChatOllama\", factory)\n    monkeypatch.setattr(adapter, \"ChatOpenAI\", lambda **_: pytest.fail(\"Unexpected API\"))\n    reply = adapter.get_llm().ask(\"wire check\")\n    assert reply.text == \"Wire fixture\" and reply.mode == \"live\"\n    assert reply.usage == {\"input_tokens\": 4, \"output_tokens\": 2}\n\n\ndef test_ollama_connection_failure(monkeypatch):\n    original = adapter.ChatOllama\n    def fail(request):\n        raise httpx.ConnectError(\"fixture connection refused\", request=request)\n    def factory(**kwargs):\n        kwargs[\"client_kwargs\"][\"transport\"] = httpx.MockTransport(fail)\n        return original(**kwargs)\n    monkeypatch.setattr(adapter, \"ChatOllama\", factory)\n    monkeypatch.setattr(adapter, \"ChatOpenAI\", lambda **_: pytest.fail(\"Unexpected API\"))\n    with pytest.raises(BackendError) as caught:\n        adapter.get_llm().ask(\"wire check\")\n    assert caught.value.code == \"request_failed\"\n",
      "highlight": [
        [
          113,
          117
        ]
      ],
      "goal": "Confirm failure closes without external requests",
      "mentor": [
        "The failing transport is ready. Block the OpenAI constructor, trigger the real local SDK path and confirm the adapter returns its stable controlled request failure."
      ],
      "check": "What proves the local failure does not switch providers?",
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
      "title": "Test explicit OpenAI SDK request configuration",
      "phase": "Tests and demonstrations",
      "path": "tests/test_adapter.py",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom langchain_core.messages import AIMessage\n\nfrom switchable_llm import adapter\nfrom switchable_llm.config import BackendError, load_settings\n\n\n@pytest.fixture(autouse=True)\ndef clean_environment(monkeypatch):\n    for key in (\"MODEL_BACKEND\", \"API_MODEL\", \"OPENAI_API_KEY\"):\n        monkeypatch.delenv(key, raising=False)\n\n\ndef test_default_local():\n    assert load_settings().backend == \"local\"\n    assert load_settings().model == \"llama3.1:8b\"\n\n\ndef test_invalid_backend(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"other\")\n    with pytest.raises(BackendError, match=\"Choose local or api\"):\n        load_settings()\n\n\ndef test_missing_api_credentials(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    with pytest.raises(BackendError) as caught:\n        adapter.get_llm()\n    assert caught.value.code == \"missing_config\"\n\n\ndef test_fixture_text():\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\")\n    assert reply.backend == \"local\" and reply.mode == \"fixture\"\n    assert reply.text == \"Ollama runs models on your machine.\"\n    assert reply.usage is None and reply.elapsed_ms >= 0\n    assert reply.call_id\n\n\ndef test_structured_fixture():\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\", True)\n    assert isinstance(reply.data, adapter.Topic)\n    assert reply.data.model_dump() == {\"topic\": \"Ollama\", \"local\": True}\n\n\n@pytest.mark.parametrize(\"prompt,structured,code\", [\n    (\"unavailable\", False, \"request_failed\"), (\"malformed\", True, \"invalid_output\"),\n    (\"empty\", False, \"empty_output\"), (\" \", False, \"empty_prompt\"),\n])\ndef test_controlled_failures(prompt, structured, code):\n    with pytest.raises(BackendError) as caught:\n        adapter.get_llm(fixture=True).ask(prompt, structured)\n    assert caught.value.code == code\n\n\ndef test_strict_schema(monkeypatch):\n    llm = adapter.get_llm(fixture=True)\n    monkeypatch.setattr(llm.client, \"invoke\", lambda _: AIMessage(content='{\"topic\":\"Ollama\",\"local\":\"true\"}'))\n    with pytest.raises(BackendError) as caught:\n        llm.ask(\"classify\", True)\n    assert caught.value.code == \"invalid_output\"\n\n\ndef test_blank_prompt_no_call(monkeypatch):\n    llm = adapter.get_llm(fixture=True)\n    monkeypatch.setattr(llm.client, \"invoke\", lambda _: pytest.fail(\"Unexpected call\"))\n    with pytest.raises(BackendError, match=\"Prompt cannot be empty\"):\n        llm.ask(\"   \")\n\n\ndef test_api_fixture(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    monkeypatch.setenv(\"API_MODEL\", \"fixture-model\")\n    monkeypatch.setenv(\"OPENAI_API_KEY\", \"fixture-only\")\n    monkeypatch.setattr(adapter, \"ChatOpenAI\", lambda **_: pytest.fail(\"Unexpected API client\"))\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\")\n    assert (reply.backend, reply.model, reply.mode) == (\"api\", \"fixture-model\", \"fixture\")\n\n\ndef test_ollama_sdk_wire(monkeypatch):\n    original = adapter.ChatOllama\n    def handler(request):\n        assert str(request.url) == \"http://127.0.0.1:11434/api/chat\"\n        payload = json.loads(request.content)\n        assert payload[\"model\"] == \"llama3.1:8b\"\n        assert payload[\"options\"][\"temperature\"] == 0\n        assert payload[\"options\"][\"num_predict\"] == 150\n        assert payload[\"messages\"][-1][\"content\"] == \"wire check\"\n        return httpx.Response(200, json={\n            \"model\": \"llama3.1:8b\", \"message\": {\"role\": \"assistant\", \"content\": \"Wire fixture\"},\n            \"done\": True, \"prompt_eval_count\": 4, \"eval_count\": 2,\n        })\n    def factory(**kwargs):\n        kwargs[\"client_kwargs\"][\"transport\"] = httpx.MockTransport(handler)\n        return original(**kwargs)\n    monkeypatch.setattr(adapter, \"ChatOllama\", factory)\n    monkeypatch.setattr(adapter, \"ChatOpenAI\", lambda **_: pytest.fail(\"Unexpected API\"))\n    reply = adapter.get_llm().ask(\"wire check\")\n    assert reply.text == \"Wire fixture\" and reply.mode == \"live\"\n    assert reply.usage == {\"input_tokens\": 4, \"output_tokens\": 2}\n\n\ndef test_ollama_connection_failure(monkeypatch):\n    original = adapter.ChatOllama\n    def fail(request):\n        raise httpx.ConnectError(\"fixture connection refused\", request=request)\n    def factory(**kwargs):\n        kwargs[\"client_kwargs\"][\"transport\"] = httpx.MockTransport(fail)\n        return original(**kwargs)\n    monkeypatch.setattr(adapter, \"ChatOllama\", factory)\n    monkeypatch.setattr(adapter, \"ChatOpenAI\", lambda **_: pytest.fail(\"Unexpected API\"))\n    with pytest.raises(BackendError) as caught:\n        adapter.get_llm().ask(\"wire check\")\n    assert caught.value.code == \"request_failed\"\n\n\ndef test_openai_sdk_wire(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    monkeypatch.setenv(\"API_MODEL\", \"fixture-model\")\n    monkeypatch.setenv(\"OPENAI_API_KEY\", \"fixture-only\")\n    original = adapter.ChatOpenAI\n    def handler(request):\n        assert str(request.url) == \"https://api.openai.com/v1/chat/completions\"\n        payload = json.loads(request.content)\n",
      "highlight": [
        [
          120,
          127
        ]
      ],
      "goal": "Test explicit OpenAI SDK request configuration",
      "mentor": [
        "We also want confidence in the API adapter without spending money. Use a second mock HTTP transport and inspect the model, request cap and explicit provider endpoint."
      ],
      "check": "Do these API tests incur provider fees?",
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
      "title": "Return a scripted provider response",
      "phase": "Tests and demonstrations",
      "path": "tests/test_adapter.py",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom langchain_core.messages import AIMessage\n\nfrom switchable_llm import adapter\nfrom switchable_llm.config import BackendError, load_settings\n\n\n@pytest.fixture(autouse=True)\ndef clean_environment(monkeypatch):\n    for key in (\"MODEL_BACKEND\", \"API_MODEL\", \"OPENAI_API_KEY\"):\n        monkeypatch.delenv(key, raising=False)\n\n\ndef test_default_local():\n    assert load_settings().backend == \"local\"\n    assert load_settings().model == \"llama3.1:8b\"\n\n\ndef test_invalid_backend(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"other\")\n    with pytest.raises(BackendError, match=\"Choose local or api\"):\n        load_settings()\n\n\ndef test_missing_api_credentials(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    with pytest.raises(BackendError) as caught:\n        adapter.get_llm()\n    assert caught.value.code == \"missing_config\"\n\n\ndef test_fixture_text():\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\")\n    assert reply.backend == \"local\" and reply.mode == \"fixture\"\n    assert reply.text == \"Ollama runs models on your machine.\"\n    assert reply.usage is None and reply.elapsed_ms >= 0\n    assert reply.call_id\n\n\ndef test_structured_fixture():\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\", True)\n    assert isinstance(reply.data, adapter.Topic)\n    assert reply.data.model_dump() == {\"topic\": \"Ollama\", \"local\": True}\n\n\n@pytest.mark.parametrize(\"prompt,structured,code\", [\n    (\"unavailable\", False, \"request_failed\"), (\"malformed\", True, \"invalid_output\"),\n    (\"empty\", False, \"empty_output\"), (\" \", False, \"empty_prompt\"),\n])\ndef test_controlled_failures(prompt, structured, code):\n    with pytest.raises(BackendError) as caught:\n        adapter.get_llm(fixture=True).ask(prompt, structured)\n    assert caught.value.code == code\n\n\ndef test_strict_schema(monkeypatch):\n    llm = adapter.get_llm(fixture=True)\n    monkeypatch.setattr(llm.client, \"invoke\", lambda _: AIMessage(content='{\"topic\":\"Ollama\",\"local\":\"true\"}'))\n    with pytest.raises(BackendError) as caught:\n        llm.ask(\"classify\", True)\n    assert caught.value.code == \"invalid_output\"\n\n\ndef test_blank_prompt_no_call(monkeypatch):\n    llm = adapter.get_llm(fixture=True)\n    monkeypatch.setattr(llm.client, \"invoke\", lambda _: pytest.fail(\"Unexpected call\"))\n    with pytest.raises(BackendError, match=\"Prompt cannot be empty\"):\n        llm.ask(\"   \")\n\n\ndef test_api_fixture(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    monkeypatch.setenv(\"API_MODEL\", \"fixture-model\")\n    monkeypatch.setenv(\"OPENAI_API_KEY\", \"fixture-only\")\n    monkeypatch.setattr(adapter, \"ChatOpenAI\", lambda **_: pytest.fail(\"Unexpected API client\"))\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\")\n    assert (reply.backend, reply.model, reply.mode) == (\"api\", \"fixture-model\", \"fixture\")\n\n\ndef test_ollama_sdk_wire(monkeypatch):\n    original = adapter.ChatOllama\n    def handler(request):\n        assert str(request.url) == \"http://127.0.0.1:11434/api/chat\"\n        payload = json.loads(request.content)\n        assert payload[\"model\"] == \"llama3.1:8b\"\n        assert payload[\"options\"][\"temperature\"] == 0\n        assert payload[\"options\"][\"num_predict\"] == 150\n        assert payload[\"messages\"][-1][\"content\"] == \"wire check\"\n        return httpx.Response(200, json={\n            \"model\": \"llama3.1:8b\", \"message\": {\"role\": \"assistant\", \"content\": \"Wire fixture\"},\n            \"done\": True, \"prompt_eval_count\": 4, \"eval_count\": 2,\n        })\n    def factory(**kwargs):\n        kwargs[\"client_kwargs\"][\"transport\"] = httpx.MockTransport(handler)\n        return original(**kwargs)\n    monkeypatch.setattr(adapter, \"ChatOllama\", factory)\n    monkeypatch.setattr(adapter, \"ChatOpenAI\", lambda **_: pytest.fail(\"Unexpected API\"))\n    reply = adapter.get_llm().ask(\"wire check\")\n    assert reply.text == \"Wire fixture\" and reply.mode == \"live\"\n    assert reply.usage == {\"input_tokens\": 4, \"output_tokens\": 2}\n\n\ndef test_ollama_connection_failure(monkeypatch):\n    original = adapter.ChatOllama\n    def fail(request):\n        raise httpx.ConnectError(\"fixture connection refused\", request=request)\n    def factory(**kwargs):\n        kwargs[\"client_kwargs\"][\"transport\"] = httpx.MockTransport(fail)\n        return original(**kwargs)\n    monkeypatch.setattr(adapter, \"ChatOllama\", factory)\n    monkeypatch.setattr(adapter, \"ChatOpenAI\", lambda **_: pytest.fail(\"Unexpected API\"))\n    with pytest.raises(BackendError) as caught:\n        adapter.get_llm().ask(\"wire check\")\n    assert caught.value.code == \"request_failed\"\n\n\ndef test_openai_sdk_wire(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    monkeypatch.setenv(\"API_MODEL\", \"fixture-model\")\n    monkeypatch.setenv(\"OPENAI_API_KEY\", \"fixture-only\")\n    original = adapter.ChatOpenAI\n    def handler(request):\n        assert str(request.url) == \"https://api.openai.com/v1/chat/completions\"\n        payload = json.loads(request.content)\n        assert payload[\"model\"] == \"fixture-model\"\n        assert payload[\"max_completion_tokens\"] == 150\n        assert payload[\"messages\"][-1][\"content\"] == \"wire check\"\n        return httpx.Response(200, json={\n            \"id\": \"fixture\", \"object\": \"chat.completion\", \"created\": 0, \"model\": \"fixture-model\",\n            \"choices\": [{\"index\": 0, \"message\": {\"role\": \"assistant\", \"content\": \"API wire fixture\"}, \"finish_reason\": \"stop\"}],\n            \"usage\": {\"prompt_tokens\": 4, \"completion_tokens\": 2, \"total_tokens\": 6},\n        })\n",
      "highlight": [
        [
          128,
          135
        ]
      ],
      "goal": "Return a scripted provider response",
      "mentor": [
        "After verifying the endpoint, check model selection and output limits. Provide a minimal chat-completion response in the expected provider format so the actual SDK can decode it."
      ],
      "check": "Why use a realistic API response shape?",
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
      "title": "Verify the API path without contacting OpenAI",
      "phase": "Tests and demonstrations",
      "path": "tests/test_adapter.py",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom langchain_core.messages import AIMessage\n\nfrom switchable_llm import adapter\nfrom switchable_llm.config import BackendError, load_settings\n\n\n@pytest.fixture(autouse=True)\ndef clean_environment(monkeypatch):\n    for key in (\"MODEL_BACKEND\", \"API_MODEL\", \"OPENAI_API_KEY\"):\n        monkeypatch.delenv(key, raising=False)\n\n\ndef test_default_local():\n    assert load_settings().backend == \"local\"\n    assert load_settings().model == \"llama3.1:8b\"\n\n\ndef test_invalid_backend(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"other\")\n    with pytest.raises(BackendError, match=\"Choose local or api\"):\n        load_settings()\n\n\ndef test_missing_api_credentials(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    with pytest.raises(BackendError) as caught:\n        adapter.get_llm()\n    assert caught.value.code == \"missing_config\"\n\n\ndef test_fixture_text():\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\")\n    assert reply.backend == \"local\" and reply.mode == \"fixture\"\n    assert reply.text == \"Ollama runs models on your machine.\"\n    assert reply.usage is None and reply.elapsed_ms >= 0\n    assert reply.call_id\n\n\ndef test_structured_fixture():\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\", True)\n    assert isinstance(reply.data, adapter.Topic)\n    assert reply.data.model_dump() == {\"topic\": \"Ollama\", \"local\": True}\n\n\n@pytest.mark.parametrize(\"prompt,structured,code\", [\n    (\"unavailable\", False, \"request_failed\"), (\"malformed\", True, \"invalid_output\"),\n    (\"empty\", False, \"empty_output\"), (\" \", False, \"empty_prompt\"),\n])\ndef test_controlled_failures(prompt, structured, code):\n    with pytest.raises(BackendError) as caught:\n        adapter.get_llm(fixture=True).ask(prompt, structured)\n    assert caught.value.code == code\n\n\ndef test_strict_schema(monkeypatch):\n    llm = adapter.get_llm(fixture=True)\n    monkeypatch.setattr(llm.client, \"invoke\", lambda _: AIMessage(content='{\"topic\":\"Ollama\",\"local\":\"true\"}'))\n    with pytest.raises(BackendError) as caught:\n        llm.ask(\"classify\", True)\n    assert caught.value.code == \"invalid_output\"\n\n\ndef test_blank_prompt_no_call(monkeypatch):\n    llm = adapter.get_llm(fixture=True)\n    monkeypatch.setattr(llm.client, \"invoke\", lambda _: pytest.fail(\"Unexpected call\"))\n    with pytest.raises(BackendError, match=\"Prompt cannot be empty\"):\n        llm.ask(\"   \")\n\n\ndef test_api_fixture(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    monkeypatch.setenv(\"API_MODEL\", \"fixture-model\")\n    monkeypatch.setenv(\"OPENAI_API_KEY\", \"fixture-only\")\n    monkeypatch.setattr(adapter, \"ChatOpenAI\", lambda **_: pytest.fail(\"Unexpected API client\"))\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\")\n    assert (reply.backend, reply.model, reply.mode) == (\"api\", \"fixture-model\", \"fixture\")\n\n\ndef test_ollama_sdk_wire(monkeypatch):\n    original = adapter.ChatOllama\n    def handler(request):\n        assert str(request.url) == \"http://127.0.0.1:11434/api/chat\"\n        payload = json.loads(request.content)\n        assert payload[\"model\"] == \"llama3.1:8b\"\n        assert payload[\"options\"][\"temperature\"] == 0\n        assert payload[\"options\"][\"num_predict\"] == 150\n        assert payload[\"messages\"][-1][\"content\"] == \"wire check\"\n        return httpx.Response(200, json={\n            \"model\": \"llama3.1:8b\", \"message\": {\"role\": \"assistant\", \"content\": \"Wire fixture\"},\n            \"done\": True, \"prompt_eval_count\": 4, \"eval_count\": 2,\n        })\n    def factory(**kwargs):\n        kwargs[\"client_kwargs\"][\"transport\"] = httpx.MockTransport(handler)\n        return original(**kwargs)\n    monkeypatch.setattr(adapter, \"ChatOllama\", factory)\n    monkeypatch.setattr(adapter, \"ChatOpenAI\", lambda **_: pytest.fail(\"Unexpected API\"))\n    reply = adapter.get_llm().ask(\"wire check\")\n    assert reply.text == \"Wire fixture\" and reply.mode == \"live\"\n    assert reply.usage == {\"input_tokens\": 4, \"output_tokens\": 2}\n\n\ndef test_ollama_connection_failure(monkeypatch):\n    original = adapter.ChatOllama\n    def fail(request):\n        raise httpx.ConnectError(\"fixture connection refused\", request=request)\n    def factory(**kwargs):\n        kwargs[\"client_kwargs\"][\"transport\"] = httpx.MockTransport(fail)\n        return original(**kwargs)\n    monkeypatch.setattr(adapter, \"ChatOllama\", factory)\n    monkeypatch.setattr(adapter, \"ChatOpenAI\", lambda **_: pytest.fail(\"Unexpected API\"))\n    with pytest.raises(BackendError) as caught:\n        adapter.get_llm().ask(\"wire check\")\n    assert caught.value.code == \"request_failed\"\n\n\ndef test_openai_sdk_wire(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    monkeypatch.setenv(\"API_MODEL\", \"fixture-model\")\n    monkeypatch.setenv(\"OPENAI_API_KEY\", \"fixture-only\")\n    original = adapter.ChatOpenAI\n    def handler(request):\n        assert str(request.url) == \"https://api.openai.com/v1/chat/completions\"\n        payload = json.loads(request.content)\n        assert payload[\"model\"] == \"fixture-model\"\n        assert payload[\"max_completion_tokens\"] == 150\n        assert payload[\"messages\"][-1][\"content\"] == \"wire check\"\n        return httpx.Response(200, json={\n            \"id\": \"fixture\", \"object\": \"chat.completion\", \"created\": 0, \"model\": \"fixture-model\",\n            \"choices\": [{\"index\": 0, \"message\": {\"role\": \"assistant\", \"content\": \"API wire fixture\"}, \"finish_reason\": \"stop\"}],\n            \"usage\": {\"prompt_tokens\": 4, \"completion_tokens\": 2, \"total_tokens\": 6},\n        })\n    def factory(**kwargs):\n        kwargs[\"http_client\"] = httpx.Client(transport=httpx.MockTransport(handler))\n        return original(**kwargs)\n    monkeypatch.setattr(adapter, \"ChatOpenAI\", factory)\n    reply = adapter.get_llm().ask(\"wire check\")\n    assert reply.backend == \"api\" and reply.text == \"API wire fixture\"\n    assert reply.usage == {\"input_tokens\": 4, \"output_tokens\": 2}\n",
      "highlight": [
        [
          136,
          142
        ]
      ],
      "goal": "Verify the API path without contacting OpenAI",
      "mentor": [
        "The response fixture is complete. Inject the mock transport into the actual API SDK and verify the factory selects API, extracts assistant text and preserves token metadata."
      ],
      "check": "What remains unverified despite the API wire test?",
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
      "title": "Inspect the authored files",
      "phase": "Tests and demonstrations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the authored files",
      "mentor": [
        "All source and test files now exist. Inspect the Python filenames without including generated caches or package metadata; compare the result with the replay explorer."
      ],
      "check": "Why restrict find to Python files?",
      "links": [
        62
      ],
      "command": "find src tests -type f -name \"*.py\" | sort",
      "output": "src/switchable_llm/__init__.py\nsrc/switchable_llm/adapter.py\nsrc/switchable_llm/cli.py\nsrc/switchable_llm/config.py\ntests/test_adapter.py",
      "focus": null,
      "eventId": "step:63"
    },
    {
      "id": 64,
      "title": "Inspect the project metadata",
      "phase": "Tests and demonstrations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the project metadata",
      "mentor": [
        "Before synchronizing dependencies, inspect the actual metadata we wrote. The dependency versions, source layout and console entry point must match our application and tests."
      ],
      "check": "What maps switchable-llm to a Python function?",
      "links": [
        63
      ],
      "command": "cat pyproject.toml",
      "output": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"switchable-llm\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"langchain-ollama==0.3.10\",\n    \"langchain-openai==0.3.35\",\n    \"pydantic==2.12.5\",\n    \"langchain-core==0.3.86\",\n    \"langsmith==0.18.3\",\n    \"httpx[socks]==0.28.1\",\n]\n\n[project.scripts]\nswitchable-llm = \"switchable_llm.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]",
      "focus": null,
      "eventId": "step:64"
    },
    {
      "id": 65,
      "title": "Generate the dependency lockfile",
      "phase": "Tests and demonstrations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Generate the dependency lockfile",
      "mentor": [
        "The metadata declares direct dependencies. Now generate a lockfile recording compatible transitive versions, so the SDKs and validation library can be installed reproducibly."
      ],
      "check": "Why commit uv.lock instead of manually typing it?",
      "links": [
        64
      ],
      "command": "uv lock --python 3.12",
      "output": "Expected: resolves dependencies and creates uv.lock (47 packages in the verified environment).",
      "focus": null,
      "eventId": "step:65"
    },
    {
      "id": 66,
      "title": "Install the locked environment",
      "phase": "Tests and demonstrations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Install the locked environment",
      "mentor": [
        "With the lockfile available, synchronize the isolated environment. The initial installation may need package registry access, but the fixture tests will not contact model providers."
      ],
      "check": "What does --locked prevent during sync?",
      "links": [
        65
      ],
      "command": "uv sync --locked --python 3.12",
      "output": "Expected: the locked packages and switchable-llm package are installed in .venv. Verified locally.",
      "focus": null,
      "eventId": "step:66"
    },
    {
      "id": 67,
      "title": "Inspect the environment and project",
      "phase": "Tests and demonstrations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the environment and project",
      "mentor": [
        "The environment now contains our installed package and libraries. List hidden entries as well to see the generated virtual environment alongside the authored project files."
      ],
      "check": "What does the -a flag include?",
      "links": [
        66
      ],
      "command": "ls -a",
      "output": "Expected: .venv  pyproject.toml  src  tests  uv.lock (plus any local tooling files).",
      "focus": null,
      "eventId": "step:67"
    },
    {
      "id": 68,
      "title": "Run the default local fixture",
      "phase": "Tests and demonstrations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Run the default local fixture",
      "mentor": [
        "The package is installed. Start with the explicit fixture flag and clear backend settings to prove local is the default without running a language model."
      ],
      "check": "What shows this example did not call Ollama?",
      "links": [
        67
      ],
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY uv run --locked switchable-llm --fixture \"What is Ollama?\"",
      "output": "Backend: local | Model: llama3.1:8b | Mode: fixture\nOllama runs models on your machine.",
      "focus": null,
      "eventId": "step:68"
    },
    {
      "id": 69,
      "title": "Request the tiny typed JSON response",
      "phase": "Tests and demonstrations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Request the tiny typed JSON response",
      "mentor": [
        "The text demonstration worked. Request the structured variant with the same fixture to show that the adapter returns JSON only after strict Topic schema validation."
      ],
      "check": "Why is local printed without quotation marks in the JSON?",
      "links": [
        68
      ],
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY uv run --locked switchable-llm --fixture --structured \"What is Ollama?\"",
      "output": "Backend: local | Model: llama3.1:8b | Mode: fixture\n{\"topic\":\"Ollama\",\"local\":true}",
      "focus": null,
      "eventId": "step:69"
    },
    {
      "id": 70,
      "title": "Switch to the API fixture explicitly",
      "phase": "Tests and demonstrations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Switch to the API fixture explicitly",
      "mentor": [
        "Switch providers through configuration instead of editing code. Use a clearly fake credential and an explicit fixture flag so this demonstration cannot issue a billed request."
      ],
      "check": "Does changing MODEL_BACKEND require changing application source?",
      "links": [
        69
      ],
      "command": "MODEL_BACKEND=api API_MODEL=fixture-model OPENAI_API_KEY=fixture-only uv run --locked switchable-llm --fixture \"What is Ollama?\"",
      "output": "Backend: api | Model: fixture-model | Mode: fixture\nOllama runs models on your machine.",
      "focus": null,
      "eventId": "step:70"
    },
    {
      "id": 71,
      "title": "Reject malformed model output",
      "phase": "Tests and demonstrations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Reject malformed model output",
      "mentor": [
        "A structured model can return a response that does not match our schema. Trigger the scripted malformed response and observe the controlled nonzero exit result."
      ],
      "check": "What should a caller do with invalid_output?",
      "links": [
        70
      ],
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY uv run --locked switchable-llm --fixture --structured malformed",
      "output": "Error [invalid_output]: Model output did not match Topic.",
      "focus": null,
      "eventId": "step:71"
    },
    {
      "id": 72,
      "title": "Handle a simulated unavailable local server",
      "phase": "Tests and demonstrations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Handle a simulated unavailable local server",
      "mentor": [
        "A provider may be unavailable. Call the fixture that raises a connection exception and confirm that the user receives a controlled message instead of fallback."
      ],
      "check": "Why is the error message deliberately generic?",
      "links": [
        71
      ],
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY uv run --locked switchable-llm --fixture unavailable",
      "output": "Error [request_failed]: Model request failed; check the selected backend.",
      "focus": null,
      "eventId": "step:72"
    },
    {
      "id": 73,
      "title": "Reject API selection without settings",
      "phase": "Tests and demonstrations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Reject API selection without settings",
      "mentor": [
        "Explicit API mode still requires complete configuration before a client can be created. Remove both settings and observe that even the scripted API demonstration fails safely."
      ],
      "check": "Can API selection silently reuse local configuration?",
      "links": [
        72
      ],
      "command": "env -u API_MODEL -u OPENAI_API_KEY MODEL_BACKEND=api uv run --locked switchable-llm --fixture \"What is Ollama?\"",
      "output": "Error [missing_config]: Set OPENAI_API_KEY and API_MODEL.",
      "focus": null,
      "eventId": "step:73"
    },
    {
      "id": 74,
      "title": "Run the automated contract tests",
      "phase": "Tests and demonstrations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Run the automated contract tests",
      "mentor": [
        "We exercised the installed CLI on success and failure paths. Run all automated checks, including actual SDK serialization over in-memory HTTP fixtures, before trying real services."
      ],
      "check": "What do the SDK transport tests verify?",
      "links": [
        73
      ],
      "command": "uv run --locked pytest -q",
      "output": "15 passed (actual verified result; timing varies).",
      "focus": null,
      "eventId": "step:74"
    },
    {
      "id": 75,
      "title": "Optional: start the local daemon",
      "phase": "Tests and demonstrations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Optional: start the local daemon",
      "mentor": [
        "The fixture and SDK contract tests passed without a model server. To try real local inference, start Ollama in another terminal if it is not running."
      ],
      "check": "Why run the service in a separate terminal?",
      "links": [
        74
      ],
      "command": "ollama serve",
      "output": "Expected only if Ollama is installed and not already running: listens locally. Leave it running in a separate terminal. Not executed here.",
      "focus": null,
      "eventId": "step:75"
    },
    {
      "id": 76,
      "title": "Optional: obtain the local model",
      "phase": "Tests and demonstrations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Optional: obtain the local model",
      "mentor": [
        "With a local Ollama daemon available, obtain the required model only if you have consent and enough storage. Model downloads need network access; later inference remains local."
      ],
      "check": "Does local inference require downloading the model every time?",
      "links": [
        75
      ],
      "command": "ollama pull llama3.1:8b",
      "output": "Expected with network access and disk space: downloads or confirms the model. Not executed; requires separate user authorization for download.",
      "focus": null,
      "eventId": "step:76"
    },
    {
      "id": 77,
      "title": "Optional: ask the actual local model",
      "phase": "Tests and demonstrations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Optional: ask the actual local model",
      "mentor": [
        "After installing the local model, omit the fixture flag to request genuine inference. This requires a running daemon; if unavailable, the controlled request_failed error remains."
      ],
      "check": "What remains to verify on your machine?",
      "links": [
        76
      ],
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY uv run --locked switchable-llm \"What is Ollama?\"",
      "output": "Expected with a running daemon and model: Backend: local | Model: llama3.1:8b | Mode: live, followed by variable model text. Not verified against a running model.",
      "focus": null,
      "eventId": "step:77"
    },
    {
      "id": 78,
      "title": "Optional: request real structured output",
      "phase": "Tests and demonstrations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Optional: request real structured output",
      "mentor": [
        "The real model might generate malformed JSON even with temperature zero. Request the structured output and inspect either validated data or the deliberate schema failure."
      ],
      "check": "Does temperature zero guarantee valid JSON?",
      "links": [
        77
      ],
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY uv run --locked switchable-llm --structured \"What is Ollama?\"",
      "output": "Expected with available local model: either validated Topic JSON or controlled invalid_output. Actual generated content is not guaranteed; not tested here.",
      "focus": null,
      "eventId": "step:78"
    }
  ],
  "result": {
    "id": 79,
    "title": "Your finished switchable chat adapter",
    "description": "Observed installed-CLI outputs from deterministic fixtures. The actual LangChain chat integrations are also tested through in-memory HTTP transports; no successful real model inference was performed.",
    "examples": [
      {
        "title": "Run the default local fixture",
        "url": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY uv run --locked switchable-llm --fixture \"What is Ollama?\"",
        "method": "CLI",
        "status": "Exit 0",
        "body": "Backend: local | Model: llama3.1:8b | Mode: fixture\nOllama runs models on your machine.",
        "bodyLabel": "stdout",
        "step": 68
      },
      {
        "title": "Request the tiny typed JSON response",
        "url": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY uv run --locked switchable-llm --fixture --structured \"What is Ollama?\"",
        "method": "CLI",
        "status": "Exit 0",
        "body": "Backend: local | Model: llama3.1:8b | Mode: fixture\n{\"topic\":\"Ollama\",\"local\":true}",
        "bodyLabel": "stdout",
        "step": 69
      },
      {
        "title": "Switch to the API fixture explicitly",
        "url": "MODEL_BACKEND=api API_MODEL=fixture-model OPENAI_API_KEY=fixture-only uv run --locked switchable-llm --fixture \"What is Ollama?\"",
        "method": "CLI",
        "status": "Exit 0",
        "body": "Backend: api | Model: fixture-model | Mode: fixture\nOllama runs models on your machine.",
        "bodyLabel": "stdout",
        "step": 70
      },
      {
        "title": "Reject malformed model output",
        "url": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY uv run --locked switchable-llm --fixture --structured malformed",
        "method": "CLI",
        "status": "Exit 1",
        "body": "Error [invalid_output]: Model output did not match Topic.",
        "bodyLabel": "stderr",
        "step": 71
      },
      {
        "title": "Handle a simulated unavailable local server",
        "url": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY uv run --locked switchable-llm --fixture unavailable",
        "method": "CLI",
        "status": "Exit 1",
        "body": "Error [request_failed]: Model request failed; check the selected backend.",
        "bodyLabel": "stderr",
        "step": 72
      },
      {
        "title": "Reject API selection without settings",
        "url": "env -u API_MODEL -u OPENAI_API_KEY MODEL_BACKEND=api uv run --locked switchable-llm --fixture \"What is Ollama?\"",
        "method": "CLI",
        "status": "Exit 1",
        "body": "Error [missing_config]: Set OPENAI_API_KEY and API_MODEL.",
        "bodyLabel": "stderr",
        "step": 73
      }
    ],
    "tests": {
      "command": "uv run --locked pytest -q",
      "total": 15,
      "failures": 0,
      "errors": 0,
      "result": "15 passed",
      "step": 74
    },
    "note": "Real Python 3.12.16, uv 0.13.15 and the locked packages were exercised. Ollama is not installed in the verification environment. An actual local invocation returned request_failed; no external model call was made. D01-M26 is fixture-only and D01-M02 is pending; their interface integration with this adapter remains unverified."
  },
  "review": {
    "id": 80,
    "title": "Learning and confidence checklist",
    "description": "Check the concepts you could reproduce without the simulator. This is self-assessment, not measured mastery or proof of a running model.",
    "items": [
      {
        "id": "default",
        "label": "I can explain the local default and fixed loopback address.",
        "step": 20
      },
      {
        "id": "api",
        "label": "I can configure the API backend explicitly without exposing a credential.",
        "step": 21
      },
      {
        "id": "factory",
        "label": "I can explain how get_llm selects a client.",
        "step": 36
      },
      {
        "id": "schema",
        "label": "I can distinguish a type annotation from strict Pydantic validation.",
        "step": 26
      },
      {
        "id": "messages",
        "label": "I can separate system instructions from a user prompt.",
        "step": 32
      },
      {
        "id": "fixture",
        "label": "I can explain why fixture text is not actual inference.",
        "step": 68
      },
      {
        "id": "typed",
        "label": "I can request and inspect a schema-validated result.",
        "step": 69
      },
      {
        "id": "provenance",
        "label": "I can identify the selected backend and execution mode.",
        "step": 70
      },
      {
        "id": "error",
        "label": "I can identify malformed output and connection failure.",
        "step": 71
      },
      {
        "id": "no_fallback",
        "label": "I can explain why local failure never makes an external model call.",
        "step": 33
      },
      {
        "id": "wire",
        "label": "I can explain an in-memory SDK HTTP transport test.",
        "step": 55
      },
      {
        "id": "usage",
        "label": "I can preserve real/unknown token counts and elapsed time.",
        "step": 35
      },
      {
        "id": "pytest",
        "label": "I can run the automated contract tests in a locked environment.",
        "step": 74
      },
      {
        "id": "real",
        "label": "I can distinguish verified SDK behavior from unverified local inference.",
        "step": 77
      }
    ]
  }
};
