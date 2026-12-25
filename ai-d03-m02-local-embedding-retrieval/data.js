globalThis.MINI_PROJECT = {
  "title": "Local Embedding and Retrieval Baseline",
  "projectId": "ai-d03-m02-local-embedding-retrieval",
  "stack": "Python 3.12 · Ollama · LangChain · NumPy · pytest",
  "files": [
    "pyproject.toml",
    "src/local_retrieval/__init__.py",
    "src/local_retrieval/records.py",
    "fixtures/chunks.json",
    "fixtures/qa.jsonl",
    "src/local_retrieval/embeddings.py",
    "src/local_retrieval/retrieval.py",
    "src/local_retrieval/cli.py",
    "tests/test_retrieval.py"
  ],
  "intro": {
    "id": 0,
    "title": "Introduction — local embeddings and page-linked retrieval",
    "phase": "Before you write code",
    "path": null,
    "snapshot": null,
    "highlight": [],
    "goal": "Retrieve six page-linked evidence records using one compatible representation.",
    "mentor": [
      "Build a page-aware local retrieval baseline using the real D03-M01 chat configuration, OllamaEmbeddings and LangChain InMemoryVectorStore. Check compatible vectors, six ranked passages, and source metadata independently of the chat backend.",
      "Python 3.12, uv 0.13.15 and the actual D03-M01 package in this repository. Day 02 chunking, embedding, Qdrant and baseline evaluation are pending; eight fictional chunks and 30 synthetic questions stand in only for contract testing. Real computation requires a local Ollama daemon and nomic-embed-text. No actual model inference or Day 02 comparison verified."
    ],
    "check": "Why must query and document embeddings use the same representation?",
    "links": [],
    "command": null,
    "output": null,
    "overview": {
      "headline": "Local Embedding and Retrieval Baseline",
      "description": "Build a page-aware local retrieval baseline using the real D03-M01 chat configuration, OllamaEmbeddings and LangChain InMemoryVectorStore. Check compatible vectors, six ranked passages, and source metadata independently of the chat backend.",
      "flow": [
        {
          "label": "Page-aware chunks",
          "detail": "Stable evidence IDs, text, file and page"
        },
        {
          "label": "Local embedding adapter",
          "detail": "Ollama model or explicit keyword fixture"
        },
        {
          "label": "InMemoryVectorStore",
          "detail": "Compatible vectors, cosine similarity, stable ordering"
        },
        {
          "label": "Top-six evidence",
          "detail": "Source metadata, scores and corpus fingerprint"
        }
      ],
      "examples": [
        {
          "request": "--fixture \"index query\"",
          "status": "Verified synthetic ranking",
          "body": "E8 → E2 → E1 → E5 → E3 → E4"
        },
        {
          "request": "MODEL_BACKEND=api; --fixture \"index query\"",
          "status": "Same evidence",
          "body": "Only chat_backend changes."
        }
      ],
      "prerequisites": "Python 3.12, uv 0.13.15 and the actual D03-M01 package in this repository. Day 02 chunking, embedding, Qdrant and baseline evaluation are pending; eight fictional chunks and 30 synthetic questions stand in only for contract testing. Real computation requires a local Ollama daemon and nomic-embed-text. No actual model inference or Day 02 comparison verified.",
      "roadmap": [
        "Create a locked Python package and reuse D03-M01 settings.",
        "Validate page-aware records and label synthetic fixtures.",
        "Wrap the real local embedding SDK with vector validation.",
        "Build a compatible in-memory index and return top-six evidence.",
        "Expose the CLI and verify retrieval across backend settings.",
        "Test real SDK wire behavior separately from model quality."
      ],
      "concepts": [
        {
          "name": "Chunk",
          "description": "A passage preserving stable original source metadata."
        },
        {
          "name": "Embedding",
          "description": "A numeric text representation; model-specific coordinates."
        },
        {
          "name": "Cosine similarity",
          "description": "Compares vector direction; zero norm is invalid."
        },
        {
          "name": "Vector store",
          "description": "Stores document vectors and ranks compatible queries."
        },
        {
          "name": "Corpus fingerprint",
          "description": "SHA-256 of the canonical source records."
        },
        {
          "name": "Fixture",
          "description": "Synthetic data or responses for reproducible checks, not actual model inference."
        }
      ],
      "metadata": [
        [
          "Difficulty",
          "Intermediate · AI 03",
          "Retrieval foundation for adaptive RAG."
        ],
        [
          "Programming language",
          "Python 3.12",
          "Typed records and CLI."
        ],
        [
          "Framework",
          "LangChain Core 0.3.86 · Ollama 0.3.10",
          "Real vector store and embedding SDK."
        ],
        [
          "Numerical library",
          "NumPy 2.4.1",
          "Cosine similarity in the memory store."
        ],
        [
          "Build tool",
          "uv 0.13.15",
          "Pinned packages and upstream path."
        ],
        [
          "Storage",
          "InMemoryVectorStore",
          "Not a persistent Qdrant collection."
        ],
        [
          "Testing",
          "pytest 8.3.5 · httpx MockTransport",
          "Synthetic ranking and actual SDK wire checks."
        ],
        [
          "Infrastructure",
          "Local Ollama, nomic-embed-text",
          "Actual model pending; no external model calls."
        ]
      ]
    }
  },
  "steps": [
    {
      "id": 1,
      "title": "Locate the repository workspace",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Locate the repository workspace",
      "mentor": [
        "We will use the previously built chat backend package as a real dependency. Locate your cloned repository before creating this separate retrieval practice project."
      ],
      "check": "Why start inside the cloned repository?",
      "links": [],
      "command": "pwd",
      "output": "Expected: Mini-Projects repository directory.",
      "focus": null,
      "eventId": "step:1"
    },
    {
      "id": 2,
      "title": "Create the retrieval project folder",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the retrieval project folder",
      "mentor": [
        "The previous exercise selected a chat model, while this exercise selects evidence. Create a separate project directory for the retrieval pipeline and its fixtures."
      ],
      "check": "Why separate retrieval from chat model invocation?",
      "links": [
        1
      ],
      "command": "mkdir -p ai-d03-m02-local-embedding-retrieval/project",
      "output": "Expected: new project folder created.",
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
        "Enter the newly created project directory before adding metadata or code. The relative dependency path will be resolved from this location inside the repository."
      ],
      "check": "Where are relative project paths resolved?",
      "links": [
        2
      ],
      "command": "cd ai-d03-m02-local-embedding-retrieval/project",
      "output": "Expected: shell in the runnable project directory.",
      "focus": null,
      "eventId": "step:3"
    },
    {
      "id": 4,
      "title": "Verify Python",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Verify Python",
      "mentor": [
        "Use the same supported interpreter version as our prior project. This allows the package manager to resolve and install both Python packages together without conflicts."
      ],
      "check": "Why match the upstream Python version?",
      "links": [
        3
      ],
      "command": "python --version",
      "output": "Python 3.12.16 (verified environment)",
      "focus": null,
      "eventId": "step:4"
    },
    {
      "id": 5,
      "title": "Verify uv",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Verify uv",
      "mentor": [
        "Python executes code; uv handles the locked project dependencies. Check the tool before installing the local package and its numerical and vector store dependencies."
      ],
      "check": "What is uv responsible for in this lesson?",
      "links": [
        4
      ],
      "command": "uv --version",
      "output": "uv 0.13.15 (verified environment)",
      "focus": null,
      "eventId": "step:5"
    },
    {
      "id": 6,
      "title": "Create the source directory",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the source directory",
      "mentor": [
        "Like our earlier modules, retrieval belongs in an importable source package. Create the nested directory before writing any of the data and embedding code."
      ],
      "check": "What does the src directory contain?",
      "links": [
        5
      ],
      "command": "mkdir -p src/local_retrieval",
      "output": "Expected: src/local_retrieval created.",
      "focus": null,
      "eventId": "step:6"
    },
    {
      "id": 7,
      "title": "Create the fixture directory",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the fixture directory",
      "mentor": [
        "The Day 02 document corpus is not implemented yet. Reserve a directory for explicitly synthetic, page-aware chunks and questions instead of pretending those assets exist."
      ],
      "check": "Are these fixtures the real Day 02 corpus?",
      "links": [
        6
      ],
      "command": "mkdir -p fixtures",
      "output": "Expected: fixtures created.",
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
        "We need checks for vector compatibility, source metadata and backend independence. Create a separate test directory so verification remains independent of the runnable package."
      ],
      "check": "Why keep contract tests separate?",
      "links": [
        7
      ],
      "command": "mkdir -p tests",
      "output": "Expected: tests created.",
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
        "Our source and test directories exist. Create the metadata file to describe the independent retrieval project and its dependency on the earlier chat backend. "
      ],
      "check": "Which file declares package dependencies?",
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
      "title": "Reuse the pinned build backend",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n",
      "highlight": [
        [
          1,
          3
        ]
      ],
      "goal": "Reuse the pinned build backend",
      "mentor": [
        "Before declaring application dependencies, select the same build backend used in the previous Python packages. The project remains installable with the established source layout."
      ],
      "check": "What does setuptools do here?",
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
      "title": "Define the package identity",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"local-retrieval\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\n",
      "highlight": [
        [
          5,
          8
        ]
      ],
      "goal": "Define the package identity",
      "mentor": [
        "Give the retrieval package its own name and version so that it can be installed alongside, rather than in place of, the previous chat adapter."
      ],
      "check": "Does the distribution name replace the earlier package?",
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
      "title": "Pin the existing chat and vector tools",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"local-retrieval\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"switchable-llm==0.1.0\",\n    \"langchain-core==0.3.86\",\n    \"langchain-ollama==0.3.10\",\n    \"langsmith==0.18.3\",\n    \"httpx[socks]==0.28.1\",\n    \"numpy==2.4.1\",\n]\n",
      "highlight": [
        [
          9,
          16
        ]
      ],
      "goal": "Pin the existing chat and vector tools",
      "mentor": [
        "Declare the actual earlier chat package and pinned libraries required by our vector store. NumPy supplies numerical operations for LangChain in-memory cosine similarity implementation."
      ],
      "check": "Why pin the upstream chat package?",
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
      "title": "Resolve the actual upstream source",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"local-retrieval\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"switchable-llm==0.1.0\",\n    \"langchain-core==0.3.86\",\n    \"langchain-ollama==0.3.10\",\n    \"langsmith==0.18.3\",\n    \"httpx[socks]==0.28.1\",\n    \"numpy==2.4.1\",\n]\n\n[tool.uv.sources]\nswitchable-llm = {path = \"../../ai-d03-m01-local-ollama-backend/project\"}\n",
      "highlight": [
        [
          18,
          19
        ]
      ],
      "goal": "Resolve the actual upstream source",
      "mentor": [
        "The previous adapter is a local repository project rather than a published package. Tell uv exactly where to find that source so we do not duplicate it."
      ],
      "check": "Why use a relative local source dependency?",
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
      "title": "Install a CLI and pin development checks",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"local-retrieval\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"switchable-llm==0.1.0\",\n    \"langchain-core==0.3.86\",\n    \"langchain-ollama==0.3.10\",\n    \"langsmith==0.18.3\",\n    \"httpx[socks]==0.28.1\",\n    \"numpy==2.4.1\",\n]\n\n[tool.uv.sources]\nswitchable-llm = {path = \"../../ai-d03-m01-local-ollama-backend/project\"}\n\n[project.scripts]\nlocal-retrieve = \"local_retrieval.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]\n",
      "highlight": [
        [
          21,
          28
        ]
      ],
      "goal": "Install a CLI and pin development checks",
      "mentor": [
        "Now expose our future retrieval command through a console script. Keep the established source-folder discovery and pytest dependency so this package can run from other directories."
      ],
      "check": "What makes local-retrieve runnable after installation?",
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
      "path": "src/local_retrieval/__init__.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the package initializer",
      "mentor": [
        "Package discovery is configured. Create a small initializer inside the source tree so Python recognizes the package and can report its public interface version. "
      ],
      "check": "What is a package initializer?",
      "links": [
        14
      ],
      "command": "touch src/local_retrieval/__init__.py",
      "output": "Expected: empty src/local_retrieval/__init__.py created.",
      "focus": null,
      "eventId": "file:src/local_retrieval/__init__.py"
    },
    {
      "id": 16,
      "title": "Expose a version for downstream reuse",
      "phase": "Package foundations",
      "path": "src/local_retrieval/__init__.py",
      "snapshot": "__version__ = \"0.1.0\"\n",
      "highlight": [
        [
          1,
          1
        ]
      ],
      "goal": "Expose a version for downstream reuse",
      "mentor": [
        "The file is empty. Add a version constant matching the distribution metadata, which later routing exercises can record when depending on this retrieval interface."
      ],
      "check": "Why record an interface version?",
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
      "title": "Create the page-aware records module",
      "phase": "Page-aware source records",
      "path": "src/local_retrieval/records.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the page-aware records module",
      "mentor": [
        "Before embedding text we need stable document evidence. Create a module that validates page-aware chunks before they can be passed to the vector store. "
      ],
      "check": "What is a document chunk?",
      "links": [
        16
      ],
      "command": "touch src/local_retrieval/records.py",
      "output": "Expected: empty src/local_retrieval/records.py created.",
      "focus": null,
      "eventId": "file:src/local_retrieval/records.py"
    },
    {
      "id": 18,
      "title": "Import JSON and typed record utilities",
      "phase": "Page-aware source records",
      "path": "src/local_retrieval/records.py",
      "snapshot": "import json\nfrom dataclasses import dataclass\nfrom pathlib import Path\n",
      "highlight": [
        [
          1,
          3
        ]
      ],
      "goal": "Import JSON and typed record utilities",
      "mentor": [
        "Raw fixture files contain untrusted values. Import JSON parsing, immutable data containers and filesystem paths so we can construct explicit records and handle invalid input."
      ],
      "check": "What is JSON deserialization?",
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
      "title": "Define a controlled retrieval error",
      "phase": "Page-aware source records",
      "path": "src/local_retrieval/records.py",
      "snapshot": "import json\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\n\nclass RetrievalError(Exception):\n    def __init__(self, code: str, message: str):\n        super().__init__(message)\n        self.code = code\n",
      "highlight": [
        [
          6,
          9
        ]
      ],
      "goal": "Define a controlled retrieval error",
      "mentor": [
        "Every invalid document or embedding must fail safely rather than silently enter the index. Define one error with a stable code for later CLI handling."
      ],
      "check": "Why separate the code from the error message?",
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
      "title": "Define stable source and page metadata",
      "phase": "Page-aware source records",
      "path": "src/local_retrieval/records.py",
      "snapshot": "import json\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\n\nclass RetrievalError(Exception):\n    def __init__(self, code: str, message: str):\n        super().__init__(message)\n        self.code = code\n\n\n@dataclass(frozen=True)\nclass Chunk:\n    id: str\n    file: str\n    page: int\n    text: str\n",
      "highlight": [
        [
          12,
          17
        ]
      ],
      "goal": "Define stable source and page metadata",
      "mentor": [
        "The document text alone cannot support a citation. Store its stable chunk identifier, source file, page number and exact supplied passage in an immutable record."
      ],
      "check": "Why preserve a page number with a chunk?",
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
      "title": "Require a nonempty array of chunk records",
      "phase": "Page-aware source records",
      "path": "src/local_retrieval/records.py",
      "snapshot": "import json\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\n\nclass RetrievalError(Exception):\n    def __init__(self, code: str, message: str):\n        super().__init__(message)\n        self.code = code\n\n\n@dataclass(frozen=True)\nclass Chunk:\n    id: str\n    file: str\n    page: int\n    text: str\n\n\ndef parse_chunks(raw: object) -> tuple[Chunk, ...]:\n    if not isinstance(raw, list) or not raw:\n        raise RetrievalError(\"invalid_corpus\", \"Expected a nonempty JSON array.\")\n    chunks = []\n    seen = set()\n    for item in raw:\n",
      "highlight": [
        [
          20,
          25
        ]
      ],
      "goal": "Require a nonempty array of chunk records",
      "mentor": [
        "A typed dataclass describes the shape but does not validate arbitrary JSON. Begin an input boundary that checks the outer collection and prepares validated records."
      ],
      "check": "Why reject an empty corpus before embedding?",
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
      "title": "Validate fields before reading them",
      "phase": "Page-aware source records",
      "path": "src/local_retrieval/records.py",
      "snapshot": "import json\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\n\nclass RetrievalError(Exception):\n    def __init__(self, code: str, message: str):\n        super().__init__(message)\n        self.code = code\n\n\n@dataclass(frozen=True)\nclass Chunk:\n    id: str\n    file: str\n    page: int\n    text: str\n\n\ndef parse_chunks(raw: object) -> tuple[Chunk, ...]:\n    if not isinstance(raw, list) or not raw:\n        raise RetrievalError(\"invalid_corpus\", \"Expected a nonempty JSON array.\")\n    chunks = []\n    seen = set()\n    for item in raw:\n        if not isinstance(item, dict) or set(item) != {\"id\", \"file\", \"page\", \"text\"}:\n            raise RetrievalError(\"invalid_corpus\", \"Chunk fields must be id, file, page and text.\")\n        if any(not isinstance(item[k], str) or not item[k].strip() for k in (\"id\", \"file\", \"text\")):\n            raise RetrievalError(\"invalid_corpus\", \"Chunk id, file and text must be nonempty.\")\n        if type(item[\"page\"]) is not int or item[\"page\"] < 1:\n            raise RetrievalError(\"invalid_corpus\", \"Page must be a positive integer.\")\n",
      "highlight": [
        [
          26,
          31
        ]
      ],
      "goal": "Validate fields before reading them",
      "mentor": [
        "Each array entry must have the documented keys and usable values. Reject unknown shapes and blank text before constructing a typed record; preserve the original passage."
      ],
      "check": "Why use type(page) is int instead of isinstance(page, int)?",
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
      "title": "Preserve stable identities and reject duplicates",
      "phase": "Page-aware source records",
      "path": "src/local_retrieval/records.py",
      "snapshot": "import json\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\n\nclass RetrievalError(Exception):\n    def __init__(self, code: str, message: str):\n        super().__init__(message)\n        self.code = code\n\n\n@dataclass(frozen=True)\nclass Chunk:\n    id: str\n    file: str\n    page: int\n    text: str\n\n\ndef parse_chunks(raw: object) -> tuple[Chunk, ...]:\n    if not isinstance(raw, list) or not raw:\n        raise RetrievalError(\"invalid_corpus\", \"Expected a nonempty JSON array.\")\n    chunks = []\n    seen = set()\n    for item in raw:\n        if not isinstance(item, dict) or set(item) != {\"id\", \"file\", \"page\", \"text\"}:\n            raise RetrievalError(\"invalid_corpus\", \"Chunk fields must be id, file, page and text.\")\n        if any(not isinstance(item[k], str) or not item[k].strip() for k in (\"id\", \"file\", \"text\")):\n            raise RetrievalError(\"invalid_corpus\", \"Chunk id, file and text must be nonempty.\")\n        if type(item[\"page\"]) is not int or item[\"page\"] < 1:\n            raise RetrievalError(\"invalid_corpus\", \"Page must be a positive integer.\")\n        if item[\"id\"] != item[\"id\"].strip() or item[\"id\"] in seen:\n            raise RetrievalError(\"invalid_corpus\", \"Chunk IDs must be unique and trimmed.\")\n        seen.add(item[\"id\"])\n        chunks.append(Chunk(**item))\n    return tuple(sorted(chunks, key=lambda chunk: chunk.id))\n",
      "highlight": [
        [
          32,
          36
        ]
      ],
      "goal": "Preserve stable identities and reject duplicates",
      "mentor": [
        "After validating each value, enforce stable identity and uniqueness. Return records in a deterministic order so rebuilding the same corpus produces reproducible evidence ordering."
      ],
      "check": "Why reject duplicate IDs instead of overwriting them?",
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
      "title": "Load the local JSON file safely",
      "phase": "Page-aware source records",
      "path": "src/local_retrieval/records.py",
      "snapshot": "import json\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\n\nclass RetrievalError(Exception):\n    def __init__(self, code: str, message: str):\n        super().__init__(message)\n        self.code = code\n\n\n@dataclass(frozen=True)\nclass Chunk:\n    id: str\n    file: str\n    page: int\n    text: str\n\n\ndef parse_chunks(raw: object) -> tuple[Chunk, ...]:\n    if not isinstance(raw, list) or not raw:\n        raise RetrievalError(\"invalid_corpus\", \"Expected a nonempty JSON array.\")\n    chunks = []\n    seen = set()\n    for item in raw:\n        if not isinstance(item, dict) or set(item) != {\"id\", \"file\", \"page\", \"text\"}:\n            raise RetrievalError(\"invalid_corpus\", \"Chunk fields must be id, file, page and text.\")\n        if any(not isinstance(item[k], str) or not item[k].strip() for k in (\"id\", \"file\", \"text\")):\n            raise RetrievalError(\"invalid_corpus\", \"Chunk id, file and text must be nonempty.\")\n        if type(item[\"page\"]) is not int or item[\"page\"] < 1:\n            raise RetrievalError(\"invalid_corpus\", \"Page must be a positive integer.\")\n        if item[\"id\"] != item[\"id\"].strip() or item[\"id\"] in seen:\n            raise RetrievalError(\"invalid_corpus\", \"Chunk IDs must be unique and trimmed.\")\n        seen.add(item[\"id\"])\n        chunks.append(Chunk(**item))\n    return tuple(sorted(chunks, key=lambda chunk: chunk.id))\n\n\ndef load_chunks(path: Path) -> tuple[Chunk, ...]:\n    try:\n        with path.open(encoding=\"utf-8\") as handle:\n            raw = json.load(handle)\n    except (OSError, ValueError):\n        raise RetrievalError(\"invalid_corpus\", \"Cannot read the corpus JSON.\") from None\n    return parse_chunks(raw)\n",
      "highlight": [
        [
          39,
          45
        ]
      ],
      "goal": "Load the local JSON file safely",
      "mentor": [
        "The parser operates on Python values. Connect it to a JSON file using a context manager; malformed or unreadable input should produce a controlled corpus error."
      ],
      "check": "Does json.load enforce the Chunk schema?",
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
      "title": "Create the synthetic page-aware corpus",
      "phase": "Page-aware source records",
      "path": "fixtures/chunks.json",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the synthetic page-aware corpus",
      "mentor": [
        "The loader needs data with a known answer and reliable metadata. Create an empty fixture file; these fictional filenames represent example pages, not actual PDF files."
      ],
      "check": "Why use clearly fictional filenames?",
      "links": [
        24
      ],
      "command": "touch fixtures/chunks.json",
      "output": "Expected: empty fixtures/chunks.json created.",
      "focus": null,
      "eventId": "file:fixtures/chunks.json"
    },
    {
      "id": 26,
      "title": "Add the first labeled fixture passages",
      "phase": "Page-aware source records",
      "path": "fixtures/chunks.json",
      "snapshot": "[\n{\"id\": \"E1\", \"file\": \"fixture-cache.pdf\", \"page\": 1, \"text\": \"Cache stores repeated query results in memory.\"},\n{\"id\": \"E2\", \"file\": \"fixture-index.pdf\", \"page\": 2, \"text\": \"Index maps keys to fast lookup.\"},\n",
      "highlight": [
        [
          1,
          3
        ]
      ],
      "goal": "Add the first labeled fixture passages",
      "mentor": [
        "Start the synthetic array with cache and index passages. Each record has one evidence ID, a fictional filename, a positive page and the exact passage."
      ],
      "check": "What fields will the retrieval result preserve?",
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
      "title": "Add vector and source-reference passages",
      "phase": "Page-aware source records",
      "path": "fixtures/chunks.json",
      "snapshot": "[\n{\"id\": \"E1\", \"file\": \"fixture-cache.pdf\", \"page\": 1, \"text\": \"Cache stores repeated query results in memory.\"},\n{\"id\": \"E2\", \"file\": \"fixture-index.pdf\", \"page\": 2, \"text\": \"Index maps keys to fast lookup.\"},\n{\"id\": \"E3\", \"file\": \"fixture-embedding.pdf\", \"page\": 3, \"text\": \"Embedding converts text into a vector of numbers.\"},\n{\"id\": \"E4\", \"file\": \"fixture-evidence.pdf\", \"page\": 4, \"text\": \"Page references connect a passage to its original file.\"},\n",
      "highlight": [
        [
          4,
          5
        ]
      ],
      "goal": "Add vector and source-reference passages",
      "mentor": [
        "The first passages concern lookup. Add embedding and page-reference examples so the retrieval can distinguish related technical vocabulary from provenance-focused records in the same corpus."
      ],
      "check": "Does the fixture actually contain PDF files?",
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
      "title": "Add search, model, backup and final lookup passages",
      "phase": "Page-aware source records",
      "path": "fixtures/chunks.json",
      "snapshot": "[\n{\"id\": \"E1\", \"file\": \"fixture-cache.pdf\", \"page\": 1, \"text\": \"Cache stores repeated query results in memory.\"},\n{\"id\": \"E2\", \"file\": \"fixture-index.pdf\", \"page\": 2, \"text\": \"Index maps keys to fast lookup.\"},\n{\"id\": \"E3\", \"file\": \"fixture-embedding.pdf\", \"page\": 3, \"text\": \"Embedding converts text into a vector of numbers.\"},\n{\"id\": \"E4\", \"file\": \"fixture-evidence.pdf\", \"page\": 4, \"text\": \"Page references connect a passage to its original file.\"},\n{\"id\": \"E5\", \"file\": \"fixture-vector.pdf\", \"page\": 5, \"text\": \"Vector search compares candidates against a query.\"},\n{\"id\": \"E6\", \"file\": \"fixture-model.pdf\", \"page\": 6, \"text\": \"Model identity must match the embedding used at indexing time.\"},\n{\"id\": \"E7\", \"file\": \"fixture-backup.pdf\", \"page\": 7, \"text\": \"Backup copies protect data from accidental deletion.\"},\n{\"id\": \"E8\", \"file\": \"fixture-search.pdf\", \"page\": 8, \"text\": \"Index lookup narrows the query to relevant records.\"}\n]\n",
      "highlight": [
        [
          6,
          10
        ]
      ],
      "goal": "Add search, model, backup and final lookup passages",
      "mentor": [
        "Complete the eight-passage corpus with vector search, model consistency, backup and a combined lookup example. The last entry is designed for a hand-checkable ranking."
      ],
      "check": "Why include a passage unrelated to the query?",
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
      "title": "Create a separate synthetic evaluation question set",
      "phase": "Page-aware source records",
      "path": "fixtures/qa.jsonl",
      "snapshot": "",
      "highlight": [],
      "goal": "Create a separate synthetic evaluation question set",
      "mentor": [
        "Day 02 gold questions do not match this synthetic corpus. Add a clearly synthetic thirty-question set with known evidence labels solely for downstream contract and dataset-shape checks."
      ],
      "check": "Is this the production Day 02 evaluation dataset?",
      "links": [
        28
      ],
      "command": "touch fixtures/qa.jsonl",
      "output": "Expected: empty fixtures/qa.jsonl created.",
      "focus": null,
      "eventId": "file:fixtures/qa.jsonl"
    },
    {
      "id": 30,
      "title": "Add fixture questions 1–5",
      "phase": "Page-aware source records",
      "path": "fixtures/qa.jsonl",
      "snapshot": "{\"id\": \"Q01\", \"kind\": \"single\", \"question\": \"What stores repeated query results?\", \"reference_answer\": \"Cache\", \"gold_ids\": [\"E1\"]}\n{\"id\": \"Q02\", \"kind\": \"single\", \"question\": \"Where does the cache store repeated query results?\", \"reference_answer\": \"In memory\", \"gold_ids\": [\"E1\"]}\n{\"id\": \"Q03\", \"kind\": \"single\", \"question\": \"What is remembered by a cache?\", \"reference_answer\": \"Repeated query results\", \"gold_ids\": [\"E1\"]}\n{\"id\": \"Q04\", \"kind\": \"single\", \"question\": \"What maps keys to fast lookup?\", \"reference_answer\": \"Index\", \"gold_ids\": [\"E2\"]}\n{\"id\": \"Q05\", \"kind\": \"single\", \"question\": \"What does an index map?\", \"reference_answer\": \"Keys to fast lookup\", \"gold_ids\": [\"E2\"]}\n",
      "highlight": [
        [
          1,
          5
        ]
      ],
      "goal": "Add fixture questions 1–5",
      "mentor": [
        "Add five single-passage questions with stable IDs and explicit gold evidence labels. These synthetic records exercise dataset shape only, not measured real retrieval accuracy."
      ],
      "check": "What makes questions Q01–Q05 single-passage?",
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
      "title": "Add fixture questions 6–10",
      "phase": "Page-aware source records",
      "path": "fixtures/qa.jsonl",
      "snapshot": "{\"id\": \"Q01\", \"kind\": \"single\", \"question\": \"What stores repeated query results?\", \"reference_answer\": \"Cache\", \"gold_ids\": [\"E1\"]}\n{\"id\": \"Q02\", \"kind\": \"single\", \"question\": \"Where does the cache store repeated query results?\", \"reference_answer\": \"In memory\", \"gold_ids\": [\"E1\"]}\n{\"id\": \"Q03\", \"kind\": \"single\", \"question\": \"What is remembered by a cache?\", \"reference_answer\": \"Repeated query results\", \"gold_ids\": [\"E1\"]}\n{\"id\": \"Q04\", \"kind\": \"single\", \"question\": \"What maps keys to fast lookup?\", \"reference_answer\": \"Index\", \"gold_ids\": [\"E2\"]}\n{\"id\": \"Q05\", \"kind\": \"single\", \"question\": \"What does an index map?\", \"reference_answer\": \"Keys to fast lookup\", \"gold_ids\": [\"E2\"]}\n{\"id\": \"Q06\", \"kind\": \"single\", \"question\": \"Which structure is associated with fast lookup?\", \"reference_answer\": \"Index\", \"gold_ids\": [\"E2\"]}\n{\"id\": \"Q07\", \"kind\": \"single\", \"question\": \"What converts text into a vector?\", \"reference_answer\": \"Embedding\", \"gold_ids\": [\"E3\"]}\n{\"id\": \"Q08\", \"kind\": \"single\", \"question\": \"What does an embedding produce?\", \"reference_answer\": \"A vector of numbers\", \"gold_ids\": [\"E3\"]}\n{\"id\": \"Q09\", \"kind\": \"single\", \"question\": \"What is represented numerically by an embedding?\", \"reference_answer\": \"Text\", \"gold_ids\": [\"E3\"]}\n{\"id\": \"Q10\", \"kind\": \"single\", \"question\": \"What connects a passage to its original file?\", \"reference_answer\": \"Page references\", \"gold_ids\": [\"E4\"]}\n",
      "highlight": [
        [
          6,
          10
        ]
      ],
      "goal": "Add fixture questions 6–10",
      "mentor": [
        "Add five single-passage questions with stable IDs and explicit gold evidence labels. These synthetic records exercise dataset shape only, not measured real retrieval accuracy."
      ],
      "check": "What makes questions Q06–Q10 single-passage?",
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
      "title": "Add fixture questions 11–15",
      "phase": "Page-aware source records",
      "path": "fixtures/qa.jsonl",
      "snapshot": "{\"id\": \"Q01\", \"kind\": \"single\", \"question\": \"What stores repeated query results?\", \"reference_answer\": \"Cache\", \"gold_ids\": [\"E1\"]}\n{\"id\": \"Q02\", \"kind\": \"single\", \"question\": \"Where does the cache store repeated query results?\", \"reference_answer\": \"In memory\", \"gold_ids\": [\"E1\"]}\n{\"id\": \"Q03\", \"kind\": \"single\", \"question\": \"What is remembered by a cache?\", \"reference_answer\": \"Repeated query results\", \"gold_ids\": [\"E1\"]}\n{\"id\": \"Q04\", \"kind\": \"single\", \"question\": \"What maps keys to fast lookup?\", \"reference_answer\": \"Index\", \"gold_ids\": [\"E2\"]}\n{\"id\": \"Q05\", \"kind\": \"single\", \"question\": \"What does an index map?\", \"reference_answer\": \"Keys to fast lookup\", \"gold_ids\": [\"E2\"]}\n{\"id\": \"Q06\", \"kind\": \"single\", \"question\": \"Which structure is associated with fast lookup?\", \"reference_answer\": \"Index\", \"gold_ids\": [\"E2\"]}\n{\"id\": \"Q07\", \"kind\": \"single\", \"question\": \"What converts text into a vector?\", \"reference_answer\": \"Embedding\", \"gold_ids\": [\"E3\"]}\n{\"id\": \"Q08\", \"kind\": \"single\", \"question\": \"What does an embedding produce?\", \"reference_answer\": \"A vector of numbers\", \"gold_ids\": [\"E3\"]}\n{\"id\": \"Q09\", \"kind\": \"single\", \"question\": \"What is represented numerically by an embedding?\", \"reference_answer\": \"Text\", \"gold_ids\": [\"E3\"]}\n{\"id\": \"Q10\", \"kind\": \"single\", \"question\": \"What connects a passage to its original file?\", \"reference_answer\": \"Page references\", \"gold_ids\": [\"E4\"]}\n{\"id\": \"Q11\", \"kind\": \"single\", \"question\": \"What does a page reference preserve?\", \"reference_answer\": \"Connection to the original file\", \"gold_ids\": [\"E4\"]}\n{\"id\": \"Q12\", \"kind\": \"single\", \"question\": \"What compares candidates against a query?\", \"reference_answer\": \"Vector search\", \"gold_ids\": [\"E5\"]}\n{\"id\": \"Q13\", \"kind\": \"single\", \"question\": \"What are candidates compared against in vector search?\", \"reference_answer\": \"A query\", \"gold_ids\": [\"E5\"]}\n{\"id\": \"Q14\", \"kind\": \"single\", \"question\": \"What must match the embedding used at indexing time?\", \"reference_answer\": \"Model identity\", \"gold_ids\": [\"E6\"]}\n{\"id\": \"Q15\", \"kind\": \"single\", \"question\": \"When was the comparison embedding used?\", \"reference_answer\": \"At indexing time\", \"gold_ids\": [\"E6\"]}\n",
      "highlight": [
        [
          11,
          15
        ]
      ],
      "goal": "Add fixture questions 11–15",
      "mentor": [
        "Add five single-passage questions with stable IDs and explicit gold evidence labels. These synthetic records exercise dataset shape only, not measured real retrieval accuracy."
      ],
      "check": "What makes questions Q11–Q15 single-passage?",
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
      "title": "Add fixture questions 16–20",
      "phase": "Page-aware source records",
      "path": "fixtures/qa.jsonl",
      "snapshot": "{\"id\": \"Q01\", \"kind\": \"single\", \"question\": \"What stores repeated query results?\", \"reference_answer\": \"Cache\", \"gold_ids\": [\"E1\"]}\n{\"id\": \"Q02\", \"kind\": \"single\", \"question\": \"Where does the cache store repeated query results?\", \"reference_answer\": \"In memory\", \"gold_ids\": [\"E1\"]}\n{\"id\": \"Q03\", \"kind\": \"single\", \"question\": \"What is remembered by a cache?\", \"reference_answer\": \"Repeated query results\", \"gold_ids\": [\"E1\"]}\n{\"id\": \"Q04\", \"kind\": \"single\", \"question\": \"What maps keys to fast lookup?\", \"reference_answer\": \"Index\", \"gold_ids\": [\"E2\"]}\n{\"id\": \"Q05\", \"kind\": \"single\", \"question\": \"What does an index map?\", \"reference_answer\": \"Keys to fast lookup\", \"gold_ids\": [\"E2\"]}\n{\"id\": \"Q06\", \"kind\": \"single\", \"question\": \"Which structure is associated with fast lookup?\", \"reference_answer\": \"Index\", \"gold_ids\": [\"E2\"]}\n{\"id\": \"Q07\", \"kind\": \"single\", \"question\": \"What converts text into a vector?\", \"reference_answer\": \"Embedding\", \"gold_ids\": [\"E3\"]}\n{\"id\": \"Q08\", \"kind\": \"single\", \"question\": \"What does an embedding produce?\", \"reference_answer\": \"A vector of numbers\", \"gold_ids\": [\"E3\"]}\n{\"id\": \"Q09\", \"kind\": \"single\", \"question\": \"What is represented numerically by an embedding?\", \"reference_answer\": \"Text\", \"gold_ids\": [\"E3\"]}\n{\"id\": \"Q10\", \"kind\": \"single\", \"question\": \"What connects a passage to its original file?\", \"reference_answer\": \"Page references\", \"gold_ids\": [\"E4\"]}\n{\"id\": \"Q11\", \"kind\": \"single\", \"question\": \"What does a page reference preserve?\", \"reference_answer\": \"Connection to the original file\", \"gold_ids\": [\"E4\"]}\n{\"id\": \"Q12\", \"kind\": \"single\", \"question\": \"What compares candidates against a query?\", \"reference_answer\": \"Vector search\", \"gold_ids\": [\"E5\"]}\n{\"id\": \"Q13\", \"kind\": \"single\", \"question\": \"What are candidates compared against in vector search?\", \"reference_answer\": \"A query\", \"gold_ids\": [\"E5\"]}\n{\"id\": \"Q14\", \"kind\": \"single\", \"question\": \"What must match the embedding used at indexing time?\", \"reference_answer\": \"Model identity\", \"gold_ids\": [\"E6\"]}\n{\"id\": \"Q15\", \"kind\": \"single\", \"question\": \"When was the comparison embedding used?\", \"reference_answer\": \"At indexing time\", \"gold_ids\": [\"E6\"]}\n{\"id\": \"Q16\", \"kind\": \"single\", \"question\": \"What protects data from accidental deletion?\", \"reference_answer\": \"Backup copies\", \"gold_ids\": [\"E7\"]}\n{\"id\": \"Q17\", \"kind\": \"single\", \"question\": \"What risk do backup copies protect against?\", \"reference_answer\": \"Accidental deletion\", \"gold_ids\": [\"E7\"]}\n{\"id\": \"Q18\", \"kind\": \"single\", \"question\": \"What narrows the query to relevant records?\", \"reference_answer\": \"Index lookup\", \"gold_ids\": [\"E8\"]}\n{\"id\": \"Q19\", \"kind\": \"single\", \"question\": \"What does index lookup narrow?\", \"reference_answer\": \"The query\", \"gold_ids\": [\"E8\"]}\n{\"id\": \"Q20\", \"kind\": \"single\", \"question\": \"What are the target records in index lookup?\", \"reference_answer\": \"Relevant records\", \"gold_ids\": [\"E8\"]}\n",
      "highlight": [
        [
          16,
          20
        ]
      ],
      "goal": "Add fixture questions 16–20",
      "mentor": [
        "Add five single-passage questions with stable IDs and explicit gold evidence labels. These synthetic records exercise dataset shape only, not measured real retrieval accuracy."
      ],
      "check": "What makes questions Q16–Q20 single-passage?",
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
      "title": "Add fixture questions 21–25",
      "phase": "Page-aware source records",
      "path": "fixtures/qa.jsonl",
      "snapshot": "{\"id\": \"Q01\", \"kind\": \"single\", \"question\": \"What stores repeated query results?\", \"reference_answer\": \"Cache\", \"gold_ids\": [\"E1\"]}\n{\"id\": \"Q02\", \"kind\": \"single\", \"question\": \"Where does the cache store repeated query results?\", \"reference_answer\": \"In memory\", \"gold_ids\": [\"E1\"]}\n{\"id\": \"Q03\", \"kind\": \"single\", \"question\": \"What is remembered by a cache?\", \"reference_answer\": \"Repeated query results\", \"gold_ids\": [\"E1\"]}\n{\"id\": \"Q04\", \"kind\": \"single\", \"question\": \"What maps keys to fast lookup?\", \"reference_answer\": \"Index\", \"gold_ids\": [\"E2\"]}\n{\"id\": \"Q05\", \"kind\": \"single\", \"question\": \"What does an index map?\", \"reference_answer\": \"Keys to fast lookup\", \"gold_ids\": [\"E2\"]}\n{\"id\": \"Q06\", \"kind\": \"single\", \"question\": \"Which structure is associated with fast lookup?\", \"reference_answer\": \"Index\", \"gold_ids\": [\"E2\"]}\n{\"id\": \"Q07\", \"kind\": \"single\", \"question\": \"What converts text into a vector?\", \"reference_answer\": \"Embedding\", \"gold_ids\": [\"E3\"]}\n{\"id\": \"Q08\", \"kind\": \"single\", \"question\": \"What does an embedding produce?\", \"reference_answer\": \"A vector of numbers\", \"gold_ids\": [\"E3\"]}\n{\"id\": \"Q09\", \"kind\": \"single\", \"question\": \"What is represented numerically by an embedding?\", \"reference_answer\": \"Text\", \"gold_ids\": [\"E3\"]}\n{\"id\": \"Q10\", \"kind\": \"single\", \"question\": \"What connects a passage to its original file?\", \"reference_answer\": \"Page references\", \"gold_ids\": [\"E4\"]}\n{\"id\": \"Q11\", \"kind\": \"single\", \"question\": \"What does a page reference preserve?\", \"reference_answer\": \"Connection to the original file\", \"gold_ids\": [\"E4\"]}\n{\"id\": \"Q12\", \"kind\": \"single\", \"question\": \"What compares candidates against a query?\", \"reference_answer\": \"Vector search\", \"gold_ids\": [\"E5\"]}\n{\"id\": \"Q13\", \"kind\": \"single\", \"question\": \"What are candidates compared against in vector search?\", \"reference_answer\": \"A query\", \"gold_ids\": [\"E5\"]}\n{\"id\": \"Q14\", \"kind\": \"single\", \"question\": \"What must match the embedding used at indexing time?\", \"reference_answer\": \"Model identity\", \"gold_ids\": [\"E6\"]}\n{\"id\": \"Q15\", \"kind\": \"single\", \"question\": \"When was the comparison embedding used?\", \"reference_answer\": \"At indexing time\", \"gold_ids\": [\"E6\"]}\n{\"id\": \"Q16\", \"kind\": \"single\", \"question\": \"What protects data from accidental deletion?\", \"reference_answer\": \"Backup copies\", \"gold_ids\": [\"E7\"]}\n{\"id\": \"Q17\", \"kind\": \"single\", \"question\": \"What risk do backup copies protect against?\", \"reference_answer\": \"Accidental deletion\", \"gold_ids\": [\"E7\"]}\n{\"id\": \"Q18\", \"kind\": \"single\", \"question\": \"What narrows the query to relevant records?\", \"reference_answer\": \"Index lookup\", \"gold_ids\": [\"E8\"]}\n{\"id\": \"Q19\", \"kind\": \"single\", \"question\": \"What does index lookup narrow?\", \"reference_answer\": \"The query\", \"gold_ids\": [\"E8\"]}\n{\"id\": \"Q20\", \"kind\": \"single\", \"question\": \"What are the target records in index lookup?\", \"reference_answer\": \"Relevant records\", \"gold_ids\": [\"E8\"]}\n{\"id\": \"Q21\", \"kind\": \"multi\", \"question\": \"What stores repeated results and what maps keys?\", \"reference_answer\": \"Cache stores repeated query results; index maps keys.\", \"gold_ids\": [\"E1\", \"E2\"]}\n{\"id\": \"Q22\", \"kind\": \"multi\", \"question\": \"What converts text and what compares candidates?\", \"reference_answer\": \"Embedding converts text; vector search compares candidates.\", \"gold_ids\": [\"E3\", \"E5\"]}\n{\"id\": \"Q23\", \"kind\": \"multi\", \"question\": \"What connects the passage and what must match the embedding?\", \"reference_answer\": \"Page references connect the source; model identity must match.\", \"gold_ids\": [\"E4\", \"E6\"]}\n{\"id\": \"Q24\", \"kind\": \"multi\", \"question\": \"What protects data and what stores repeated results?\", \"reference_answer\": \"Backup copies protect data; cache stores repeated results.\", \"gold_ids\": [\"E7\", \"E1\"]}\n{\"id\": \"Q25\", \"kind\": \"multi\", \"question\": \"What maps keys and what narrows queries?\", \"reference_answer\": \"Index maps keys; index lookup narrows the query.\", \"gold_ids\": [\"E2\", \"E8\"]}\n",
      "highlight": [
        [
          21,
          25
        ]
      ],
      "goal": "Add fixture questions 21–25",
      "mentor": [
        "Add five multi-passage questions with stable IDs and explicit gold evidence labels. These synthetic records exercise dataset shape only, not measured real retrieval accuracy."
      ],
      "check": "What makes questions Q21–Q25 multi-passage?",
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
      "title": "Add fixture questions 26–30",
      "phase": "Page-aware source records",
      "path": "fixtures/qa.jsonl",
      "snapshot": "{\"id\": \"Q01\", \"kind\": \"single\", \"question\": \"What stores repeated query results?\", \"reference_answer\": \"Cache\", \"gold_ids\": [\"E1\"]}\n{\"id\": \"Q02\", \"kind\": \"single\", \"question\": \"Where does the cache store repeated query results?\", \"reference_answer\": \"In memory\", \"gold_ids\": [\"E1\"]}\n{\"id\": \"Q03\", \"kind\": \"single\", \"question\": \"What is remembered by a cache?\", \"reference_answer\": \"Repeated query results\", \"gold_ids\": [\"E1\"]}\n{\"id\": \"Q04\", \"kind\": \"single\", \"question\": \"What maps keys to fast lookup?\", \"reference_answer\": \"Index\", \"gold_ids\": [\"E2\"]}\n{\"id\": \"Q05\", \"kind\": \"single\", \"question\": \"What does an index map?\", \"reference_answer\": \"Keys to fast lookup\", \"gold_ids\": [\"E2\"]}\n{\"id\": \"Q06\", \"kind\": \"single\", \"question\": \"Which structure is associated with fast lookup?\", \"reference_answer\": \"Index\", \"gold_ids\": [\"E2\"]}\n{\"id\": \"Q07\", \"kind\": \"single\", \"question\": \"What converts text into a vector?\", \"reference_answer\": \"Embedding\", \"gold_ids\": [\"E3\"]}\n{\"id\": \"Q08\", \"kind\": \"single\", \"question\": \"What does an embedding produce?\", \"reference_answer\": \"A vector of numbers\", \"gold_ids\": [\"E3\"]}\n{\"id\": \"Q09\", \"kind\": \"single\", \"question\": \"What is represented numerically by an embedding?\", \"reference_answer\": \"Text\", \"gold_ids\": [\"E3\"]}\n{\"id\": \"Q10\", \"kind\": \"single\", \"question\": \"What connects a passage to its original file?\", \"reference_answer\": \"Page references\", \"gold_ids\": [\"E4\"]}\n{\"id\": \"Q11\", \"kind\": \"single\", \"question\": \"What does a page reference preserve?\", \"reference_answer\": \"Connection to the original file\", \"gold_ids\": [\"E4\"]}\n{\"id\": \"Q12\", \"kind\": \"single\", \"question\": \"What compares candidates against a query?\", \"reference_answer\": \"Vector search\", \"gold_ids\": [\"E5\"]}\n{\"id\": \"Q13\", \"kind\": \"single\", \"question\": \"What are candidates compared against in vector search?\", \"reference_answer\": \"A query\", \"gold_ids\": [\"E5\"]}\n{\"id\": \"Q14\", \"kind\": \"single\", \"question\": \"What must match the embedding used at indexing time?\", \"reference_answer\": \"Model identity\", \"gold_ids\": [\"E6\"]}\n{\"id\": \"Q15\", \"kind\": \"single\", \"question\": \"When was the comparison embedding used?\", \"reference_answer\": \"At indexing time\", \"gold_ids\": [\"E6\"]}\n{\"id\": \"Q16\", \"kind\": \"single\", \"question\": \"What protects data from accidental deletion?\", \"reference_answer\": \"Backup copies\", \"gold_ids\": [\"E7\"]}\n{\"id\": \"Q17\", \"kind\": \"single\", \"question\": \"What risk do backup copies protect against?\", \"reference_answer\": \"Accidental deletion\", \"gold_ids\": [\"E7\"]}\n{\"id\": \"Q18\", \"kind\": \"single\", \"question\": \"What narrows the query to relevant records?\", \"reference_answer\": \"Index lookup\", \"gold_ids\": [\"E8\"]}\n{\"id\": \"Q19\", \"kind\": \"single\", \"question\": \"What does index lookup narrow?\", \"reference_answer\": \"The query\", \"gold_ids\": [\"E8\"]}\n{\"id\": \"Q20\", \"kind\": \"single\", \"question\": \"What are the target records in index lookup?\", \"reference_answer\": \"Relevant records\", \"gold_ids\": [\"E8\"]}\n{\"id\": \"Q21\", \"kind\": \"multi\", \"question\": \"What stores repeated results and what maps keys?\", \"reference_answer\": \"Cache stores repeated query results; index maps keys.\", \"gold_ids\": [\"E1\", \"E2\"]}\n{\"id\": \"Q22\", \"kind\": \"multi\", \"question\": \"What converts text and what compares candidates?\", \"reference_answer\": \"Embedding converts text; vector search compares candidates.\", \"gold_ids\": [\"E3\", \"E5\"]}\n{\"id\": \"Q23\", \"kind\": \"multi\", \"question\": \"What connects the passage and what must match the embedding?\", \"reference_answer\": \"Page references connect the source; model identity must match.\", \"gold_ids\": [\"E4\", \"E6\"]}\n{\"id\": \"Q24\", \"kind\": \"multi\", \"question\": \"What protects data and what stores repeated results?\", \"reference_answer\": \"Backup copies protect data; cache stores repeated results.\", \"gold_ids\": [\"E7\", \"E1\"]}\n{\"id\": \"Q25\", \"kind\": \"multi\", \"question\": \"What maps keys and what narrows queries?\", \"reference_answer\": \"Index maps keys; index lookup narrows the query.\", \"gold_ids\": [\"E2\", \"E8\"]}\n{\"id\": \"Q26\", \"kind\": \"unanswerable\", \"question\": \"Which database version is installed?\", \"reference_answer\": null, \"gold_ids\": []}\n{\"id\": \"Q27\", \"kind\": \"unanswerable\", \"question\": \"What is the model download size?\", \"reference_answer\": null, \"gold_ids\": []}\n{\"id\": \"Q28\", \"kind\": \"unanswerable\", \"question\": \"What port does Qdrant use?\", \"reference_answer\": null, \"gold_ids\": []}\n{\"id\": \"Q29\", \"kind\": \"unanswerable\", \"question\": \"What is the latency of the production search service?\", \"reference_answer\": null, \"gold_ids\": []}\n{\"id\": \"Q30\", \"kind\": \"unanswerable\", \"question\": \"Which actual PDF contains a security policy?\", \"reference_answer\": null, \"gold_ids\": []}\n",
      "highlight": [
        [
          26,
          30
        ]
      ],
      "goal": "Add fixture questions 26–30",
      "mentor": [
        "Add five unanswerable questions with stable IDs and explicit gold evidence labels. These synthetic records exercise dataset shape only, not measured real retrieval accuracy."
      ],
      "check": "What makes questions Q26–Q30 unanswerable?",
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
      "title": "Create the local embedding adapter",
      "phase": "Local embedding adapter",
      "path": "src/local_retrieval/embeddings.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the local embedding adapter",
      "mentor": [
        "The source records and their labels are ready. Create a separate module to turn passages and questions into compatible vectors before the index can rank them. "
      ],
      "check": "What is an embedding vector?",
      "links": [
        35
      ],
      "command": "touch src/local_retrieval/embeddings.py",
      "output": "Expected: empty src/local_retrieval/embeddings.py created.",
      "focus": null,
      "eventId": "file:src/local_retrieval/embeddings.py"
    },
    {
      "id": 37,
      "title": "Import numerical and SDK tools",
      "phase": "Local embedding adapter",
      "path": "src/local_retrieval/embeddings.py",
      "snapshot": "import math\nimport re\n\nfrom langchain_core.embeddings import Embeddings\nfrom langchain_ollama import OllamaEmbeddings\nfrom langsmith import tracing_context\n\nfrom .records import RetrievalError\n",
      "highlight": [
        [
          1,
          8
        ]
      ],
      "goal": "Import numerical and SDK tools",
      "mentor": [
        "We need a local embedding SDK and a deterministic teaching substitute. Import numeric validation, token matching, the shared embeddings interface and tracing control before implementing either provider."
      ],
      "check": "Why implement the common Embeddings interface?",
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
      "title": "Define the fixed synthetic vocabulary",
      "phase": "Local embedding adapter",
      "path": "src/local_retrieval/embeddings.py",
      "snapshot": "import math\nimport re\n\nfrom langchain_core.embeddings import Embeddings\nfrom langchain_ollama import OllamaEmbeddings\nfrom langsmith import tracing_context\n\nfrom .records import RetrievalError\n\n\nVOCABULARY = (\"cache\", \"index\", \"query\", \"embedding\", \"page\", \"vector\", \"model\", \"backup\")\n\n\nclass KeywordFixture(Embeddings):\n    def embed_query(self, text: str) -> list[float]:\n        words = re.findall(r\"[a-z]+\", text.lower())\n        return [float(words.count(word)) for word in VOCABULARY]\n",
      "highlight": [
        [
          11,
          17
        ]
      ],
      "goal": "Define the fixed synthetic vocabulary",
      "mentor": [
        "Start with a completely deterministic vector fixture that counts words in eight known categories. This makes score ordering hand-checkable without suggesting it is real semantic inference."
      ],
      "check": "Does the keyword fixture understand paraphrases semantically?",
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
      "title": "Reuse one transformation for every document",
      "phase": "Local embedding adapter",
      "path": "src/local_retrieval/embeddings.py",
      "snapshot": "import math\nimport re\n\nfrom langchain_core.embeddings import Embeddings\nfrom langchain_ollama import OllamaEmbeddings\nfrom langsmith import tracing_context\n\nfrom .records import RetrievalError\n\n\nVOCABULARY = (\"cache\", \"index\", \"query\", \"embedding\", \"page\", \"vector\", \"model\", \"backup\")\n\n\nclass KeywordFixture(Embeddings):\n    def embed_query(self, text: str) -> list[float]:\n        words = re.findall(r\"[a-z]+\", text.lower())\n        return [float(words.count(word)) for word in VOCABULARY]\n    def embed_documents(self, texts: list[str]) -> list[list[float]]:\n        return [self.embed_query(text) for text in texts]\n",
      "highlight": [
        [
          18,
          19
        ]
      ],
      "goal": "Reuse one transformation for every document",
      "mentor": [
        "Queries and documents must inhabit the same vector space. The fixture applies exactly the same term-count calculation to each passage, rather than using a second representation."
      ],
      "check": "Why must query and document vectors share the same vocabulary order?",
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
      "title": "Bind an embedding provider to an identity",
      "phase": "Local embedding adapter",
      "path": "src/local_retrieval/embeddings.py",
      "snapshot": "import math\nimport re\n\nfrom langchain_core.embeddings import Embeddings\nfrom langchain_ollama import OllamaEmbeddings\nfrom langsmith import tracing_context\n\nfrom .records import RetrievalError\n\n\nVOCABULARY = (\"cache\", \"index\", \"query\", \"embedding\", \"page\", \"vector\", \"model\", \"backup\")\n\n\nclass KeywordFixture(Embeddings):\n    def embed_query(self, text: str) -> list[float]:\n        words = re.findall(r\"[a-z]+\", text.lower())\n        return [float(words.count(word)) for word in VOCABULARY]\n    def embed_documents(self, texts: list[str]) -> list[list[float]]:\n        return [self.embed_query(text) for text in texts]\n\n\nclass CheckedEmbeddings(Embeddings):\n    def __init__(self, identity: str, raw: Embeddings):\n        self.identity = identity\n        self.raw = raw\n        self.dimension: int | None = None\n",
      "highlight": [
        [
          22,
          26
        ]
      ],
      "goal": "Bind an embedding provider to an identity",
      "mentor": [
        "The fixture and real models have different vector spaces. Wrap a provider with a stable declared identity and a dimension learned from its first verified batch."
      ],
      "check": "Can equal vector dimensions prove different models are compatible?",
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
      "title": "Validate vector count before indexing",
      "phase": "Local embedding adapter",
      "path": "src/local_retrieval/embeddings.py",
      "snapshot": "import math\nimport re\n\nfrom langchain_core.embeddings import Embeddings\nfrom langchain_ollama import OllamaEmbeddings\nfrom langsmith import tracing_context\n\nfrom .records import RetrievalError\n\n\nVOCABULARY = (\"cache\", \"index\", \"query\", \"embedding\", \"page\", \"vector\", \"model\", \"backup\")\n\n\nclass KeywordFixture(Embeddings):\n    def embed_query(self, text: str) -> list[float]:\n        words = re.findall(r\"[a-z]+\", text.lower())\n        return [float(words.count(word)) for word in VOCABULARY]\n    def embed_documents(self, texts: list[str]) -> list[list[float]]:\n        return [self.embed_query(text) for text in texts]\n\n\nclass CheckedEmbeddings(Embeddings):\n    def __init__(self, identity: str, raw: Embeddings):\n        self.identity = identity\n        self.raw = raw\n        self.dimension: int | None = None\n\n    def _validate(self, vectors: object, count: int) -> list[list[float]]:\n        if not isinstance(vectors, list) or len(vectors) != count:\n            raise RetrievalError(\"invalid_vector\", \"Unexpected embedding count.\")\n        output = []\n        dimension = self.dimension\n        for vector in vectors:\n",
      "highlight": [
        [
          28,
          33
        ]
      ],
      "goal": "Validate vector count before indexing",
      "mentor": [
        "An embedding backend can fail or return unexpected data. Validate the number and basic shape of returned vectors before exposing them to the vector store."
      ],
      "check": "Why verify the number of vectors?",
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
      "title": "Reject nonnumeric, nonfinite and zero vectors",
      "phase": "Local embedding adapter",
      "path": "src/local_retrieval/embeddings.py",
      "snapshot": "import math\nimport re\n\nfrom langchain_core.embeddings import Embeddings\nfrom langchain_ollama import OllamaEmbeddings\nfrom langsmith import tracing_context\n\nfrom .records import RetrievalError\n\n\nVOCABULARY = (\"cache\", \"index\", \"query\", \"embedding\", \"page\", \"vector\", \"model\", \"backup\")\n\n\nclass KeywordFixture(Embeddings):\n    def embed_query(self, text: str) -> list[float]:\n        words = re.findall(r\"[a-z]+\", text.lower())\n        return [float(words.count(word)) for word in VOCABULARY]\n    def embed_documents(self, texts: list[str]) -> list[list[float]]:\n        return [self.embed_query(text) for text in texts]\n\n\nclass CheckedEmbeddings(Embeddings):\n    def __init__(self, identity: str, raw: Embeddings):\n        self.identity = identity\n        self.raw = raw\n        self.dimension: int | None = None\n\n    def _validate(self, vectors: object, count: int) -> list[list[float]]:\n        if not isinstance(vectors, list) or len(vectors) != count:\n            raise RetrievalError(\"invalid_vector\", \"Unexpected embedding count.\")\n        output = []\n        dimension = self.dimension\n        for vector in vectors:\n            if not isinstance(vector, list) or not vector:\n                raise RetrievalError(\"invalid_vector\", \"Embedding must be a nonempty vector.\")\n            if any(type(n) not in (float, int) or not math.isfinite(n) for n in vector):\n                raise RetrievalError(\"invalid_vector\", \"Embedding values must be finite numbers.\")\n            if not math.isfinite(math.hypot(*vector)) or math.hypot(*vector) == 0:\n                raise RetrievalError(\"invalid_vector\", \"Embedding norm must be finite and nonzero.\")\n",
      "highlight": [
        [
          34,
          39
        ]
      ],
      "goal": "Reject nonnumeric, nonfinite and zero vectors",
      "mentor": [
        "Cosine similarity requires finite numerical coordinates and nonzero vector norms. Validate those properties before indexing so malformed provider output cannot create meaningless or undefined scores."
      ],
      "check": "Why is a zero vector invalid for cosine similarity?",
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
      "title": "Enforce a single vector dimension",
      "phase": "Local embedding adapter",
      "path": "src/local_retrieval/embeddings.py",
      "snapshot": "import math\nimport re\n\nfrom langchain_core.embeddings import Embeddings\nfrom langchain_ollama import OllamaEmbeddings\nfrom langsmith import tracing_context\n\nfrom .records import RetrievalError\n\n\nVOCABULARY = (\"cache\", \"index\", \"query\", \"embedding\", \"page\", \"vector\", \"model\", \"backup\")\n\n\nclass KeywordFixture(Embeddings):\n    def embed_query(self, text: str) -> list[float]:\n        words = re.findall(r\"[a-z]+\", text.lower())\n        return [float(words.count(word)) for word in VOCABULARY]\n    def embed_documents(self, texts: list[str]) -> list[list[float]]:\n        return [self.embed_query(text) for text in texts]\n\n\nclass CheckedEmbeddings(Embeddings):\n    def __init__(self, identity: str, raw: Embeddings):\n        self.identity = identity\n        self.raw = raw\n        self.dimension: int | None = None\n\n    def _validate(self, vectors: object, count: int) -> list[list[float]]:\n        if not isinstance(vectors, list) or len(vectors) != count:\n            raise RetrievalError(\"invalid_vector\", \"Unexpected embedding count.\")\n        output = []\n        dimension = self.dimension\n        for vector in vectors:\n            if not isinstance(vector, list) or not vector:\n                raise RetrievalError(\"invalid_vector\", \"Embedding must be a nonempty vector.\")\n            if any(type(n) not in (float, int) or not math.isfinite(n) for n in vector):\n                raise RetrievalError(\"invalid_vector\", \"Embedding values must be finite numbers.\")\n            if not math.isfinite(math.hypot(*vector)) or math.hypot(*vector) == 0:\n                raise RetrievalError(\"invalid_vector\", \"Embedding norm must be finite and nonzero.\")\n            if dimension is None:\n                dimension = len(vector)\n            if len(vector) != dimension:\n                raise RetrievalError(\"embedding_mismatch\", \"Embedding dimensions changed.\")\n            output.append([float(n) for n in vector])\n        self.dimension = dimension\n        return output\n",
      "highlight": [
        [
          40,
          46
        ]
      ],
      "goal": "Enforce a single vector dimension",
      "mentor": [
        "The numbers are valid. Require every vector to match the first established dimension, including later query vectors, and update the recorded dimension only after validation succeeds."
      ],
      "check": "Why reject a changed vector width?",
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
      "title": "Wrap document embedding calls safely",
      "phase": "Local embedding adapter",
      "path": "src/local_retrieval/embeddings.py",
      "snapshot": "import math\nimport re\n\nfrom langchain_core.embeddings import Embeddings\nfrom langchain_ollama import OllamaEmbeddings\nfrom langsmith import tracing_context\n\nfrom .records import RetrievalError\n\n\nVOCABULARY = (\"cache\", \"index\", \"query\", \"embedding\", \"page\", \"vector\", \"model\", \"backup\")\n\n\nclass KeywordFixture(Embeddings):\n    def embed_query(self, text: str) -> list[float]:\n        words = re.findall(r\"[a-z]+\", text.lower())\n        return [float(words.count(word)) for word in VOCABULARY]\n    def embed_documents(self, texts: list[str]) -> list[list[float]]:\n        return [self.embed_query(text) for text in texts]\n\n\nclass CheckedEmbeddings(Embeddings):\n    def __init__(self, identity: str, raw: Embeddings):\n        self.identity = identity\n        self.raw = raw\n        self.dimension: int | None = None\n\n    def _validate(self, vectors: object, count: int) -> list[list[float]]:\n        if not isinstance(vectors, list) or len(vectors) != count:\n            raise RetrievalError(\"invalid_vector\", \"Unexpected embedding count.\")\n        output = []\n        dimension = self.dimension\n        for vector in vectors:\n            if not isinstance(vector, list) or not vector:\n                raise RetrievalError(\"invalid_vector\", \"Embedding must be a nonempty vector.\")\n            if any(type(n) not in (float, int) or not math.isfinite(n) for n in vector):\n                raise RetrievalError(\"invalid_vector\", \"Embedding values must be finite numbers.\")\n            if not math.isfinite(math.hypot(*vector)) or math.hypot(*vector) == 0:\n                raise RetrievalError(\"invalid_vector\", \"Embedding norm must be finite and nonzero.\")\n            if dimension is None:\n                dimension = len(vector)\n            if len(vector) != dimension:\n                raise RetrievalError(\"embedding_mismatch\", \"Embedding dimensions changed.\")\n            output.append([float(n) for n in vector])\n        self.dimension = dimension\n        return output\n\n    def embed_documents(self, texts: list[str]) -> list[list[float]]:\n        try:\n            with tracing_context(enabled=False):\n                vectors = self.raw.embed_documents(texts)\n        except Exception:\n            raise RetrievalError(\"embedding_failed\", \"Local embedding request failed.\") from None\n        return self._validate(vectors, len(texts))\n",
      "highlight": [
        [
          48,
          54
        ]
      ],
      "goal": "Wrap document embedding calls safely",
      "mentor": [
        "Connect the validation wrapper to the actual document embedding method. Disable SDK tracing, handle provider failures without leaking internal details, and validate the batch before returning."
      ],
      "check": "Does an unavailable local embedding provider trigger external fallback?",
      "links": [
        43
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:44"
    },
    {
      "id": 45,
      "title": "Wrap query embedding with the same checks",
      "phase": "Local embedding adapter",
      "path": "src/local_retrieval/embeddings.py",
      "snapshot": "import math\nimport re\n\nfrom langchain_core.embeddings import Embeddings\nfrom langchain_ollama import OllamaEmbeddings\nfrom langsmith import tracing_context\n\nfrom .records import RetrievalError\n\n\nVOCABULARY = (\"cache\", \"index\", \"query\", \"embedding\", \"page\", \"vector\", \"model\", \"backup\")\n\n\nclass KeywordFixture(Embeddings):\n    def embed_query(self, text: str) -> list[float]:\n        words = re.findall(r\"[a-z]+\", text.lower())\n        return [float(words.count(word)) for word in VOCABULARY]\n    def embed_documents(self, texts: list[str]) -> list[list[float]]:\n        return [self.embed_query(text) for text in texts]\n\n\nclass CheckedEmbeddings(Embeddings):\n    def __init__(self, identity: str, raw: Embeddings):\n        self.identity = identity\n        self.raw = raw\n        self.dimension: int | None = None\n\n    def _validate(self, vectors: object, count: int) -> list[list[float]]:\n        if not isinstance(vectors, list) or len(vectors) != count:\n            raise RetrievalError(\"invalid_vector\", \"Unexpected embedding count.\")\n        output = []\n        dimension = self.dimension\n        for vector in vectors:\n            if not isinstance(vector, list) or not vector:\n                raise RetrievalError(\"invalid_vector\", \"Embedding must be a nonempty vector.\")\n            if any(type(n) not in (float, int) or not math.isfinite(n) for n in vector):\n                raise RetrievalError(\"invalid_vector\", \"Embedding values must be finite numbers.\")\n            if not math.isfinite(math.hypot(*vector)) or math.hypot(*vector) == 0:\n                raise RetrievalError(\"invalid_vector\", \"Embedding norm must be finite and nonzero.\")\n            if dimension is None:\n                dimension = len(vector)\n            if len(vector) != dimension:\n                raise RetrievalError(\"embedding_mismatch\", \"Embedding dimensions changed.\")\n            output.append([float(n) for n in vector])\n        self.dimension = dimension\n        return output\n\n    def embed_documents(self, texts: list[str]) -> list[list[float]]:\n        try:\n            with tracing_context(enabled=False):\n                vectors = self.raw.embed_documents(texts)\n        except Exception:\n            raise RetrievalError(\"embedding_failed\", \"Local embedding request failed.\") from None\n        return self._validate(vectors, len(texts))\n\n    def embed_query(self, text: str) -> list[float]:\n        try:\n            with tracing_context(enabled=False):\n                vector = self.raw.embed_query(text)\n        except Exception:\n            raise RetrievalError(\"embedding_failed\", \"Local embedding request failed.\") from None\n        return self._validate([vector], 1)[0]\n",
      "highlight": [
        [
          56,
          62
        ]
      ],
      "goal": "Wrap query embedding with the same checks",
      "mentor": [
        "The document path is validated. Apply the same wrapper to a query, including the dimension learned during indexing, so incompatible or malformed coordinates are rejected."
      ],
      "check": "Which dimension does query validation use?",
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
      "title": "Select the fixture or the real local model",
      "phase": "Local embedding adapter",
      "path": "src/local_retrieval/embeddings.py",
      "snapshot": "import math\nimport re\n\nfrom langchain_core.embeddings import Embeddings\nfrom langchain_ollama import OllamaEmbeddings\nfrom langsmith import tracing_context\n\nfrom .records import RetrievalError\n\n\nVOCABULARY = (\"cache\", \"index\", \"query\", \"embedding\", \"page\", \"vector\", \"model\", \"backup\")\n\n\nclass KeywordFixture(Embeddings):\n    def embed_query(self, text: str) -> list[float]:\n        words = re.findall(r\"[a-z]+\", text.lower())\n        return [float(words.count(word)) for word in VOCABULARY]\n    def embed_documents(self, texts: list[str]) -> list[list[float]]:\n        return [self.embed_query(text) for text in texts]\n\n\nclass CheckedEmbeddings(Embeddings):\n    def __init__(self, identity: str, raw: Embeddings):\n        self.identity = identity\n        self.raw = raw\n        self.dimension: int | None = None\n\n    def _validate(self, vectors: object, count: int) -> list[list[float]]:\n        if not isinstance(vectors, list) or len(vectors) != count:\n            raise RetrievalError(\"invalid_vector\", \"Unexpected embedding count.\")\n        output = []\n        dimension = self.dimension\n        for vector in vectors:\n            if not isinstance(vector, list) or not vector:\n                raise RetrievalError(\"invalid_vector\", \"Embedding must be a nonempty vector.\")\n            if any(type(n) not in (float, int) or not math.isfinite(n) for n in vector):\n                raise RetrievalError(\"invalid_vector\", \"Embedding values must be finite numbers.\")\n            if not math.isfinite(math.hypot(*vector)) or math.hypot(*vector) == 0:\n                raise RetrievalError(\"invalid_vector\", \"Embedding norm must be finite and nonzero.\")\n            if dimension is None:\n                dimension = len(vector)\n            if len(vector) != dimension:\n                raise RetrievalError(\"embedding_mismatch\", \"Embedding dimensions changed.\")\n            output.append([float(n) for n in vector])\n        self.dimension = dimension\n        return output\n\n    def embed_documents(self, texts: list[str]) -> list[list[float]]:\n        try:\n            with tracing_context(enabled=False):\n                vectors = self.raw.embed_documents(texts)\n        except Exception:\n            raise RetrievalError(\"embedding_failed\", \"Local embedding request failed.\") from None\n        return self._validate(vectors, len(texts))\n\n    def embed_query(self, text: str) -> list[float]:\n        try:\n            with tracing_context(enabled=False):\n                vector = self.raw.embed_query(text)\n        except Exception:\n            raise RetrievalError(\"embedding_failed\", \"Local embedding request failed.\") from None\n        return self._validate([vector], 1)[0]\n\n\ndef get_embeddings(*, fixture: bool = False) -> CheckedEmbeddings:\n    if fixture:\n        return CheckedEmbeddings(\"fixture:keywords-v1\", KeywordFixture())\n    raw = OllamaEmbeddings(\n        model=\"nomic-embed-text\", base_url=\"http://127.0.0.1:11434\",\n        client_kwargs={\"timeout\": 30, \"trust_env\": False},\n    )\n    return CheckedEmbeddings(\"ollama:nomic-embed-text\", raw)\n",
      "highlight": [
        [
          65,
          72
        ]
      ],
      "goal": "Select the fixture or the real local model",
      "mentor": [
        "The wrapper is ready. Create one factory that either returns the explicit keyword fixture or constructs the actual Ollama embedding SDK on the local loopback address."
      ],
      "check": "Does MODEL_BACKEND change the embedding model?",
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
      "title": "Create the retrieval and vector index module",
      "phase": "Bound vector index and retrieval",
      "path": "src/local_retrieval/retrieval.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the retrieval and vector index module",
      "mentor": [
        "We now have validated chunks and compatible embedding methods. Create the index module to attach metadata to documents and return the most similar evidence records. "
      ],
      "check": "What does a vector index hold?",
      "links": [
        46
      ],
      "command": "touch src/local_retrieval/retrieval.py",
      "output": "Expected: empty src/local_retrieval/retrieval.py created.",
      "focus": null,
      "eventId": "file:src/local_retrieval/retrieval.py"
    },
    {
      "id": 48,
      "title": "Import the vector store and the actual chat contract",
      "phase": "Bound vector index and retrieval",
      "path": "src/local_retrieval/retrieval.py",
      "snapshot": "import hashlib\nimport json\nfrom dataclasses import asdict, dataclass\n\nfrom langchain_core.documents import Document\nfrom langchain_core.vectorstores import InMemoryVectorStore\nfrom switchable_llm.config import Settings\n\nfrom .embeddings import CheckedEmbeddings\nfrom .records import Chunk, RetrievalError, parse_chunks\n",
      "highlight": [
        [
          1,
          10
        ]
      ],
      "goal": "Import the vector store and the actual chat contract",
      "mentor": [
        "Use LangChain real in-memory vector store and its document type. Import the earlier chat settings contract directly so changing its backend remains separate from embeddings."
      ],
      "check": "Why import Settings from the earlier project?",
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
      "title": "Define an immutable index binding",
      "phase": "Bound vector index and retrieval",
      "path": "src/local_retrieval/retrieval.py",
      "snapshot": "import hashlib\nimport json\nfrom dataclasses import asdict, dataclass\n\nfrom langchain_core.documents import Document\nfrom langchain_core.vectorstores import InMemoryVectorStore\nfrom switchable_llm.config import Settings\n\nfrom .embeddings import CheckedEmbeddings\nfrom .records import Chunk, RetrievalError, parse_chunks\n\n\n@dataclass(frozen=True)\nclass Index:\n    store: InMemoryVectorStore\n    embedder: CheckedEmbeddings\n    embedding_id: str\n    dimension: int\n    corpus_sha256: str\n    count: int\n",
      "highlight": [
        [
          13,
          20
        ]
      ],
      "goal": "Define an immutable index binding",
      "mentor": [
        "An index should not accidentally accept a query from another model or a different embedding instance. Bind the store to its provider identity, dimension and corpus fingerprint."
      ],
      "check": "Why bind both model identity and dimension?",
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
      "title": "Define ranked evidence and retrieval output",
      "phase": "Bound vector index and retrieval",
      "path": "src/local_retrieval/retrieval.py",
      "snapshot": "import hashlib\nimport json\nfrom dataclasses import asdict, dataclass\n\nfrom langchain_core.documents import Document\nfrom langchain_core.vectorstores import InMemoryVectorStore\nfrom switchable_llm.config import Settings\n\nfrom .embeddings import CheckedEmbeddings\nfrom .records import Chunk, RetrievalError, parse_chunks\n\n\n@dataclass(frozen=True)\nclass Index:\n    store: InMemoryVectorStore\n    embedder: CheckedEmbeddings\n    embedding_id: str\n    dimension: int\n    corpus_sha256: str\n    count: int\n\n\n@dataclass(frozen=True)\nclass Hit:\n    id: str\n    file: str\n    page: int\n    text: str\n    score: float\n",
      "highlight": [
        [
          23,
          29
        ]
      ],
      "goal": "Define ranked evidence and retrieval output",
      "mentor": [
        "The caller needs the original source and score, not just a vector. Define a ranked hit record and a result envelope with explicit retrieval provenance."
      ],
      "check": "Why retain text together with the score?",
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
      "title": "Keep chat selection and embedding identity separate",
      "phase": "Bound vector index and retrieval",
      "path": "src/local_retrieval/retrieval.py",
      "snapshot": "import hashlib\nimport json\nfrom dataclasses import asdict, dataclass\n\nfrom langchain_core.documents import Document\nfrom langchain_core.vectorstores import InMemoryVectorStore\nfrom switchable_llm.config import Settings\n\nfrom .embeddings import CheckedEmbeddings\nfrom .records import Chunk, RetrievalError, parse_chunks\n\n\n@dataclass(frozen=True)\nclass Index:\n    store: InMemoryVectorStore\n    embedder: CheckedEmbeddings\n    embedding_id: str\n    dimension: int\n    corpus_sha256: str\n    count: int\n\n\n@dataclass(frozen=True)\nclass Hit:\n    id: str\n    file: str\n    page: int\n    text: str\n    score: float\n\n\n@dataclass(frozen=True)\nclass SearchReply:\n    chat_backend: str\n    embedding_id: str\n    dimension: int\n    corpus_sha256: str\n    hits: tuple[Hit, ...]\n",
      "highlight": [
        [
          32,
          38
        ]
      ],
      "goal": "Keep chat selection and embedding identity separate",
      "mentor": [
        "The hit records are ready. Wrap them with the selected chat backend and index details so a caller can compare retrieval results without confusing chat generation with embedding."
      ],
      "check": "Can two chat backends share one retrieval index?",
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
      "title": "Fingerprint the validated corpus",
      "phase": "Bound vector index and retrieval",
      "path": "src/local_retrieval/retrieval.py",
      "snapshot": "import hashlib\nimport json\nfrom dataclasses import asdict, dataclass\n\nfrom langchain_core.documents import Document\nfrom langchain_core.vectorstores import InMemoryVectorStore\nfrom switchable_llm.config import Settings\n\nfrom .embeddings import CheckedEmbeddings\nfrom .records import Chunk, RetrievalError, parse_chunks\n\n\n@dataclass(frozen=True)\nclass Index:\n    store: InMemoryVectorStore\n    embedder: CheckedEmbeddings\n    embedding_id: str\n    dimension: int\n    corpus_sha256: str\n    count: int\n\n\n@dataclass(frozen=True)\nclass Hit:\n    id: str\n    file: str\n    page: int\n    text: str\n    score: float\n\n\n@dataclass(frozen=True)\nclass SearchReply:\n    chat_backend: str\n    embedding_id: str\n    dimension: int\n    corpus_sha256: str\n    hits: tuple[Hit, ...]\n\n\ndef corpus_hash(chunks: tuple[Chunk, ...]) -> str:\n    payload = json.dumps([asdict(c) for c in chunks], sort_keys=True, ensure_ascii=False)\n    return hashlib.sha256(payload.encode(\"utf-8\")).hexdigest()\n",
      "highlight": [
        [
          41,
          43
        ]
      ],
      "goal": "Fingerprint the validated corpus",
      "mentor": [
        "A comparison requires the same documents and metadata, not merely the same number of chunks. Canonically serialize the typed records and compute a reproducible SHA-256 fingerprint."
      ],
      "check": "What changes when a page or passage changes?",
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
      "title": "Build metadata-rich LangChain documents",
      "phase": "Bound vector index and retrieval",
      "path": "src/local_retrieval/retrieval.py",
      "snapshot": "import hashlib\nimport json\nfrom dataclasses import asdict, dataclass\n\nfrom langchain_core.documents import Document\nfrom langchain_core.vectorstores import InMemoryVectorStore\nfrom switchable_llm.config import Settings\n\nfrom .embeddings import CheckedEmbeddings\nfrom .records import Chunk, RetrievalError, parse_chunks\n\n\n@dataclass(frozen=True)\nclass Index:\n    store: InMemoryVectorStore\n    embedder: CheckedEmbeddings\n    embedding_id: str\n    dimension: int\n    corpus_sha256: str\n    count: int\n\n\n@dataclass(frozen=True)\nclass Hit:\n    id: str\n    file: str\n    page: int\n    text: str\n    score: float\n\n\n@dataclass(frozen=True)\nclass SearchReply:\n    chat_backend: str\n    embedding_id: str\n    dimension: int\n    corpus_sha256: str\n    hits: tuple[Hit, ...]\n\n\ndef corpus_hash(chunks: tuple[Chunk, ...]) -> str:\n    payload = json.dumps([asdict(c) for c in chunks], sort_keys=True, ensure_ascii=False)\n    return hashlib.sha256(payload.encode(\"utf-8\")).hexdigest()\n\n\ndef build_index(chunks: tuple[Chunk, ...], embedder: CheckedEmbeddings) -> Index:\n    chunks = parse_chunks([asdict(chunk) for chunk in chunks])\n    documents = [\n        Document(id=c.id, page_content=c.text, metadata={\"id\": c.id, \"file\": c.file, \"page\": c.page})\n        for c in chunks\n    ]\n",
      "highlight": [
        [
          46,
          51
        ]
      ],
      "goal": "Build metadata-rich LangChain documents",
      "mentor": [
        "Before adding vectors, validate the supplied records again and create documents with the exact supplied passage. Attach the stable ID, file and page as metadata."
      ],
      "check": "Where does LangChain Document store the passage?",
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
      "title": "Index the documents and record the vector width",
      "phase": "Bound vector index and retrieval",
      "path": "src/local_retrieval/retrieval.py",
      "snapshot": "import hashlib\nimport json\nfrom dataclasses import asdict, dataclass\n\nfrom langchain_core.documents import Document\nfrom langchain_core.vectorstores import InMemoryVectorStore\nfrom switchable_llm.config import Settings\n\nfrom .embeddings import CheckedEmbeddings\nfrom .records import Chunk, RetrievalError, parse_chunks\n\n\n@dataclass(frozen=True)\nclass Index:\n    store: InMemoryVectorStore\n    embedder: CheckedEmbeddings\n    embedding_id: str\n    dimension: int\n    corpus_sha256: str\n    count: int\n\n\n@dataclass(frozen=True)\nclass Hit:\n    id: str\n    file: str\n    page: int\n    text: str\n    score: float\n\n\n@dataclass(frozen=True)\nclass SearchReply:\n    chat_backend: str\n    embedding_id: str\n    dimension: int\n    corpus_sha256: str\n    hits: tuple[Hit, ...]\n\n\ndef corpus_hash(chunks: tuple[Chunk, ...]) -> str:\n    payload = json.dumps([asdict(c) for c in chunks], sort_keys=True, ensure_ascii=False)\n    return hashlib.sha256(payload.encode(\"utf-8\")).hexdigest()\n\n\ndef build_index(chunks: tuple[Chunk, ...], embedder: CheckedEmbeddings) -> Index:\n    chunks = parse_chunks([asdict(chunk) for chunk in chunks])\n    documents = [\n        Document(id=c.id, page_content=c.text, metadata={\"id\": c.id, \"file\": c.file, \"page\": c.page})\n        for c in chunks\n    ]\n    store = InMemoryVectorStore(embedder)\n    store.add_documents(documents, ids=[c.id for c in chunks])\n    if embedder.dimension is None:\n        raise RetrievalError(\"invalid_vector\", \"No embedding dimension established.\")\n    return Index(store, embedder, embedder.identity, embedder.dimension, corpus_hash(chunks), len(chunks))\n",
      "highlight": [
        [
          52,
          56
        ]
      ],
      "goal": "Index the documents and record the vector width",
      "mentor": [
        "The document objects now contain real metadata. Add them to the actual LangChain vector store using stable IDs, then return a bound index with its fingerprint."
      ],
      "check": "Is InMemoryVectorStore persistent across processes?",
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
      "title": "Validate the query and its embedding binding",
      "phase": "Bound vector index and retrieval",
      "path": "src/local_retrieval/retrieval.py",
      "snapshot": "import hashlib\nimport json\nfrom dataclasses import asdict, dataclass\n\nfrom langchain_core.documents import Document\nfrom langchain_core.vectorstores import InMemoryVectorStore\nfrom switchable_llm.config import Settings\n\nfrom .embeddings import CheckedEmbeddings\nfrom .records import Chunk, RetrievalError, parse_chunks\n\n\n@dataclass(frozen=True)\nclass Index:\n    store: InMemoryVectorStore\n    embedder: CheckedEmbeddings\n    embedding_id: str\n    dimension: int\n    corpus_sha256: str\n    count: int\n\n\n@dataclass(frozen=True)\nclass Hit:\n    id: str\n    file: str\n    page: int\n    text: str\n    score: float\n\n\n@dataclass(frozen=True)\nclass SearchReply:\n    chat_backend: str\n    embedding_id: str\n    dimension: int\n    corpus_sha256: str\n    hits: tuple[Hit, ...]\n\n\ndef corpus_hash(chunks: tuple[Chunk, ...]) -> str:\n    payload = json.dumps([asdict(c) for c in chunks], sort_keys=True, ensure_ascii=False)\n    return hashlib.sha256(payload.encode(\"utf-8\")).hexdigest()\n\n\ndef build_index(chunks: tuple[Chunk, ...], embedder: CheckedEmbeddings) -> Index:\n    chunks = parse_chunks([asdict(chunk) for chunk in chunks])\n    documents = [\n        Document(id=c.id, page_content=c.text, metadata={\"id\": c.id, \"file\": c.file, \"page\": c.page})\n        for c in chunks\n    ]\n    store = InMemoryVectorStore(embedder)\n    store.add_documents(documents, ids=[c.id for c in chunks])\n    if embedder.dimension is None:\n        raise RetrievalError(\"invalid_vector\", \"No embedding dimension established.\")\n    return Index(store, embedder, embedder.identity, embedder.dimension, corpus_hash(chunks), len(chunks))\n\n\ndef retrieve(index: Index, query: str, embedder: CheckedEmbeddings, chat: Settings) -> SearchReply:\n    if not query.strip():\n        raise RetrievalError(\"empty_query\", \"Query cannot be empty.\")\n    if embedder is not index.embedder or embedder.identity != index.embedding_id or embedder.dimension != index.dimension:\n        raise RetrievalError(\"embedding_mismatch\", \"Use the original index embedding provider.\")\n    vector = embedder.embed_query(query)\n",
      "highlight": [
        [
          59,
          64
        ]
      ],
      "goal": "Validate the query and its embedding binding",
      "mentor": [
        "The index has both a vector dimension and the embedding wrapper used at indexing. Reject blank queries and any changed provider or identity before encoding a query."
      ],
      "check": "Why also check the provider instance?",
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
      "title": "Score and deterministically select the top six",
      "phase": "Bound vector index and retrieval",
      "path": "src/local_retrieval/retrieval.py",
      "snapshot": "import hashlib\nimport json\nfrom dataclasses import asdict, dataclass\n\nfrom langchain_core.documents import Document\nfrom langchain_core.vectorstores import InMemoryVectorStore\nfrom switchable_llm.config import Settings\n\nfrom .embeddings import CheckedEmbeddings\nfrom .records import Chunk, RetrievalError, parse_chunks\n\n\n@dataclass(frozen=True)\nclass Index:\n    store: InMemoryVectorStore\n    embedder: CheckedEmbeddings\n    embedding_id: str\n    dimension: int\n    corpus_sha256: str\n    count: int\n\n\n@dataclass(frozen=True)\nclass Hit:\n    id: str\n    file: str\n    page: int\n    text: str\n    score: float\n\n\n@dataclass(frozen=True)\nclass SearchReply:\n    chat_backend: str\n    embedding_id: str\n    dimension: int\n    corpus_sha256: str\n    hits: tuple[Hit, ...]\n\n\ndef corpus_hash(chunks: tuple[Chunk, ...]) -> str:\n    payload = json.dumps([asdict(c) for c in chunks], sort_keys=True, ensure_ascii=False)\n    return hashlib.sha256(payload.encode(\"utf-8\")).hexdigest()\n\n\ndef build_index(chunks: tuple[Chunk, ...], embedder: CheckedEmbeddings) -> Index:\n    chunks = parse_chunks([asdict(chunk) for chunk in chunks])\n    documents = [\n        Document(id=c.id, page_content=c.text, metadata={\"id\": c.id, \"file\": c.file, \"page\": c.page})\n        for c in chunks\n    ]\n    store = InMemoryVectorStore(embedder)\n    store.add_documents(documents, ids=[c.id for c in chunks])\n    if embedder.dimension is None:\n        raise RetrievalError(\"invalid_vector\", \"No embedding dimension established.\")\n    return Index(store, embedder, embedder.identity, embedder.dimension, corpus_hash(chunks), len(chunks))\n\n\ndef retrieve(index: Index, query: str, embedder: CheckedEmbeddings, chat: Settings) -> SearchReply:\n    if not query.strip():\n        raise RetrievalError(\"empty_query\", \"Query cannot be empty.\")\n    if embedder is not index.embedder or embedder.identity != index.embedding_id or embedder.dimension != index.dimension:\n        raise RetrievalError(\"embedding_mismatch\", \"Use the original index embedding provider.\")\n    vector = embedder.embed_query(query)\n    scored = index.store.similarity_search_with_score_by_vector(vector, k=index.count)\n    ranked = sorted(scored, key=lambda pair: (-float(pair[1]), pair[0].metadata[\"id\"]))[:6]\n    hits = tuple(\n        Hit(doc.metadata[\"id\"], doc.metadata[\"file\"], doc.metadata[\"page\"], doc.page_content, float(score))\n        for doc, score in ranked\n    )\n    return SearchReply(chat.backend, index.embedding_id, index.dimension, index.corpus_sha256, hits)\n",
      "highlight": [
        [
          65,
          71
        ]
      ],
      "goal": "Score and deterministically select the top six",
      "mentor": [
        "The query vector passed compatibility checks. Ask the actual store for cosine-ranked documents, then sort ties by stable ID and return no more than six entries."
      ],
      "check": "Why sort equal scores by ID?",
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
      "title": "Create the installed command module",
      "phase": "CLI and examples",
      "path": "src/local_retrieval/cli.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the installed command module",
      "mentor": [
        "The retrieval function now returns typed evidence. Add a small CLI that reads the local corpus, selects a local embedding mode and presents the result. "
      ],
      "check": "Why keep the CLI thin?",
      "links": [
        56
      ],
      "command": "touch src/local_retrieval/cli.py",
      "output": "Expected: empty src/local_retrieval/cli.py created.",
      "focus": null,
      "eventId": "file:src/local_retrieval/cli.py"
    },
    {
      "id": 58,
      "title": "Import command and project interfaces",
      "phase": "CLI and examples",
      "path": "src/local_retrieval/cli.py",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom switchable_llm.config import BackendError, load_settings\n",
      "highlight": [
        [
          1,
          7
        ]
      ],
      "goal": "Import command and project interfaces",
      "mentor": [
        "The CLI needs input parsing, JSON presentation and the actual upstream configuration loader. Import those tools and the reusable functions without constructing any chat client."
      ],
      "check": "Does importing load_settings send a model request?",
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
      "title": "Import the retrieval pipeline",
      "phase": "CLI and examples",
      "path": "src/local_retrieval/cli.py",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom switchable_llm.config import BackendError, load_settings\n\nfrom .embeddings import get_embeddings\nfrom .records import RetrievalError, load_chunks\nfrom .retrieval import build_index, retrieve\n",
      "highlight": [
        [
          9,
          11
        ]
      ],
      "goal": "Import the retrieval pipeline",
      "mentor": [
        "Connect the command to our own modules. Each function retains one responsibility: load validated chunks, choose embeddings, build the index, and retrieve relevant source evidence."
      ],
      "check": "Which function owns vector index creation?",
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
      "title": "Declare the query, corpus and fixture options",
      "phase": "CLI and examples",
      "path": "src/local_retrieval/cli.py",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom switchable_llm.config import BackendError, load_settings\n\nfrom .embeddings import get_embeddings\nfrom .records import RetrievalError, load_chunks\nfrom .retrieval import build_index, retrieve\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Retrieve page-linked chunks with local embeddings.\")\n    parser.add_argument(\"query\")\n    parser.add_argument(\"--corpus\", type=Path, required=True)\n    parser.add_argument(\"--fixture\", action=\"store_true\")\n    args = parser.parse_args()\n",
      "highlight": [
        [
          14,
          19
        ]
      ],
      "goal": "Declare the query, corpus and fixture options",
      "mentor": [
        "The command is ready to accept input. Require an explicit corpus file, provide the query as text, and make the synthetic embedding fixture an opt-in mode."
      ],
      "check": "What happens without --fixture?",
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
      "title": "Load real chat settings but never invoke chat",
      "phase": "CLI and examples",
      "path": "src/local_retrieval/cli.py",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom switchable_llm.config import BackendError, load_settings\n\nfrom .embeddings import get_embeddings\nfrom .records import RetrievalError, load_chunks\nfrom .retrieval import build_index, retrieve\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Retrieve page-linked chunks with local embeddings.\")\n    parser.add_argument(\"query\")\n    parser.add_argument(\"--corpus\", type=Path, required=True)\n    parser.add_argument(\"--fixture\", action=\"store_true\")\n    args = parser.parse_args()\n    try:\n        chat = load_settings()\n        chunks = load_chunks(args.corpus)\n        embeddings = get_embeddings(fixture=args.fixture)\n        index = build_index(chunks, embeddings)\n        reply = retrieve(index, args.query, embeddings, chat)\n",
      "highlight": [
        [
          20,
          25
        ]
      ],
      "goal": "Load real chat settings but never invoke chat",
      "mentor": [
        "The CLI inputs are defined. Read the previous chat adapter configuration, then independently construct the local embedding provider and index; no chat client needs to run."
      ],
      "check": "Does API chat selection cause an external embedding call?",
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
      "title": "Report controlled errors and ranked evidence",
      "phase": "CLI and examples",
      "path": "src/local_retrieval/cli.py",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom switchable_llm.config import BackendError, load_settings\n\nfrom .embeddings import get_embeddings\nfrom .records import RetrievalError, load_chunks\nfrom .retrieval import build_index, retrieve\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Retrieve page-linked chunks with local embeddings.\")\n    parser.add_argument(\"query\")\n    parser.add_argument(\"--corpus\", type=Path, required=True)\n    parser.add_argument(\"--fixture\", action=\"store_true\")\n    args = parser.parse_args()\n    try:\n        chat = load_settings()\n        chunks = load_chunks(args.corpus)\n        embeddings = get_embeddings(fixture=args.fixture)\n        index = build_index(chunks, embeddings)\n        reply = retrieve(index, args.query, embeddings, chat)\n    except (RetrievalError, BackendError) as error:\n        print(f\"Error [{error.code}]: {error}\", file=sys.stderr)\n        return 1\n    payload = asdict(reply)\n    for hit in payload[\"hits\"]:\n        hit[\"score\"] = round(hit[\"score\"], 6)\n    print(json.dumps(payload, ensure_ascii=False, indent=2))\n    return 0\n",
      "highlight": [
        [
          26,
          33
        ]
      ],
      "goal": "Report controlled errors and ranked evidence",
      "mentor": [
        "When the pipeline runs, return safe failure codes or structured result JSON. Round display scores only, retaining the original floating-point scores in the Python response."
      ],
      "check": "Why round scores only for display?",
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
      "title": "Create independent retrieval contract tests",
      "phase": "Contract tests",
      "path": "tests/test_retrieval.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create independent retrieval contract tests",
      "mentor": [
        "The full pipeline now has a runnable command. Write tests that exercise genuine vector store behavior, deterministic sample data, compatibility failures and real SDK request serialization."
      ],
      "check": "Why test the real vector store with a fixture?",
      "links": [
        62
      ],
      "command": "touch tests/test_retrieval.py",
      "output": "Expected: empty tests/test_retrieval.py created.",
      "focus": null,
      "eventId": "file:tests/test_retrieval.py"
    },
    {
      "id": 64,
      "title": "Import test and HTTP helpers",
      "phase": "Contract tests",
      "path": "tests/test_retrieval.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport httpx\nimport pytest\n\nfrom switchable_llm.config import Settings, load_settings\n",
      "highlight": [
        [
          1,
          7
        ]
      ],
      "goal": "Import test and HTTP helpers",
      "mentor": [
        "Use pytest and the in-memory HTTP transport library to test both deterministic behavior and the actual Ollama SDK boundary without making any real provider requests."
      ],
      "check": "What does a mock HTTP transport replace?",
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
      "title": "Import the tested public retrieval interfaces",
      "phase": "Contract tests",
      "path": "tests/test_retrieval.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport httpx\nimport pytest\n\nfrom switchable_llm.config import Settings, load_settings\n\nfrom local_retrieval import embeddings as module\nfrom local_retrieval.embeddings import CheckedEmbeddings, KeywordFixture, get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks, parse_chunks\nfrom local_retrieval.retrieval import build_index, retrieve\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\nLOCAL = Settings(\"local\", \"llama3.1:8b\")\n",
      "highlight": [
        [
          9,
          15
        ]
      ],
      "goal": "Import the tested public retrieval interfaces",
      "mentor": [
        "The test tools are available. Import the actual pipeline modules and locate the fixture directory relative to this test file, not the caller’s working directory."
      ],
      "check": "Why locate fixtures from __file__?",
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
      "title": "Create a reusable real-index test fixture",
      "phase": "Contract tests",
      "path": "tests/test_retrieval.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport httpx\nimport pytest\n\nfrom switchable_llm.config import Settings, load_settings\n\nfrom local_retrieval import embeddings as module\nfrom local_retrieval.embeddings import CheckedEmbeddings, KeywordFixture, get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks, parse_chunks\nfrom local_retrieval.retrieval import build_index, retrieve\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\nLOCAL = Settings(\"local\", \"llama3.1:8b\")\n\n\n@pytest.fixture\ndef indexed():\n    chunks = load_chunks(FIXTURES / \"chunks.json\")\n    embedder = get_embeddings(fixture=True)\n    return build_index(chunks, embedder), embedder\n",
      "highlight": [
        [
          18,
          22
        ]
      ],
      "goal": "Create a reusable real-index test fixture",
      "mentor": [
        "Initialize the actual memory store with the synthetic corpus and vocabulary. Return the bound index and provider so individual tests exercise the same verified representation."
      ],
      "check": "What does pytest inject into tests requesting indexed?",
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
      "title": "Verify the hand-checkable top-six ranking",
      "phase": "Contract tests",
      "path": "tests/test_retrieval.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport httpx\nimport pytest\n\nfrom switchable_llm.config import Settings, load_settings\n\nfrom local_retrieval import embeddings as module\nfrom local_retrieval.embeddings import CheckedEmbeddings, KeywordFixture, get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks, parse_chunks\nfrom local_retrieval.retrieval import build_index, retrieve\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\nLOCAL = Settings(\"local\", \"llama3.1:8b\")\n\n\n@pytest.fixture\ndef indexed():\n    chunks = load_chunks(FIXTURES / \"chunks.json\")\n    embedder = get_embeddings(fixture=True)\n    return build_index(chunks, embedder), embedder\n\n\ndef test_top_six(indexed):\n    index, embedder = indexed\n    reply = retrieve(index, \"index query\", embedder, LOCAL)\n    assert [hit.id for hit in reply.hits] == [\"E8\", \"E2\", \"E1\", \"E5\", \"E3\", \"E4\"]\n    assert reply.hits[0].score == pytest.approx(1.0)\n    assert (reply.hits[0].file, reply.hits[0].page) == (\"fixture-search.pdf\", 8)\n    assert reply.hits[0].text == \"Index lookup narrows the query to relevant records.\"\n",
      "highlight": [
        [
          25,
          31
        ]
      ],
      "goal": "Verify the hand-checkable top-six ranking",
      "mentor": [
        "The real index is ready. Query two known vocabulary terms and verify the expected order, exact count, full score for the matching passage and preserved page metadata."
      ],
      "check": "Why can the first fixture score be approximately one?",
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
      "title": "Test independent chat configurations with one index",
      "phase": "Contract tests",
      "path": "tests/test_retrieval.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport httpx\nimport pytest\n\nfrom switchable_llm.config import Settings, load_settings\n\nfrom local_retrieval import embeddings as module\nfrom local_retrieval.embeddings import CheckedEmbeddings, KeywordFixture, get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks, parse_chunks\nfrom local_retrieval.retrieval import build_index, retrieve\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\nLOCAL = Settings(\"local\", \"llama3.1:8b\")\n\n\n@pytest.fixture\ndef indexed():\n    chunks = load_chunks(FIXTURES / \"chunks.json\")\n    embedder = get_embeddings(fixture=True)\n    return build_index(chunks, embedder), embedder\n\n\ndef test_top_six(indexed):\n    index, embedder = indexed\n    reply = retrieve(index, \"index query\", embedder, LOCAL)\n    assert [hit.id for hit in reply.hits] == [\"E8\", \"E2\", \"E1\", \"E5\", \"E3\", \"E4\"]\n    assert reply.hits[0].score == pytest.approx(1.0)\n    assert (reply.hits[0].file, reply.hits[0].page) == (\"fixture-search.pdf\", 8)\n    assert reply.hits[0].text == \"Index lookup narrows the query to relevant records.\"\n\n\ndef test_chat_backend_independence(indexed, monkeypatch):\n    index, embedder = indexed\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"local\")\n    local = retrieve(index, \"index query\", embedder, load_settings())\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    monkeypatch.setenv(\"API_MODEL\", \"fixture-model\")\n    monkeypatch.setenv(\"OPENAI_API_KEY\", \"fixture-only\")\n",
      "highlight": [
        [
          34,
          40
        ]
      ],
      "goal": "Test independent chat configurations with one index",
      "mentor": [
        "Retrieve from the same index using real upstream chat configuration for both local and API selected modes. Confirm the ranked evidence and corpus fingerprint remain unchanged."
      ],
      "check": "Is a fake API key used to call OpenAI?",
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
      "title": "Compare exact retrieval results across backend labels",
      "phase": "Contract tests",
      "path": "tests/test_retrieval.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport httpx\nimport pytest\n\nfrom switchable_llm.config import Settings, load_settings\n\nfrom local_retrieval import embeddings as module\nfrom local_retrieval.embeddings import CheckedEmbeddings, KeywordFixture, get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks, parse_chunks\nfrom local_retrieval.retrieval import build_index, retrieve\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\nLOCAL = Settings(\"local\", \"llama3.1:8b\")\n\n\n@pytest.fixture\ndef indexed():\n    chunks = load_chunks(FIXTURES / \"chunks.json\")\n    embedder = get_embeddings(fixture=True)\n    return build_index(chunks, embedder), embedder\n\n\ndef test_top_six(indexed):\n    index, embedder = indexed\n    reply = retrieve(index, \"index query\", embedder, LOCAL)\n    assert [hit.id for hit in reply.hits] == [\"E8\", \"E2\", \"E1\", \"E5\", \"E3\", \"E4\"]\n    assert reply.hits[0].score == pytest.approx(1.0)\n    assert (reply.hits[0].file, reply.hits[0].page) == (\"fixture-search.pdf\", 8)\n    assert reply.hits[0].text == \"Index lookup narrows the query to relevant records.\"\n\n\ndef test_chat_backend_independence(indexed, monkeypatch):\n    index, embedder = indexed\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"local\")\n    local = retrieve(index, \"index query\", embedder, load_settings())\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    monkeypatch.setenv(\"API_MODEL\", \"fixture-model\")\n    monkeypatch.setenv(\"OPENAI_API_KEY\", \"fixture-only\")\n    api = retrieve(index, \"index query\", embedder, load_settings())\n    assert (local.chat_backend, api.chat_backend) == (\"local\", \"api\")\n    assert local.hits == api.hits\n    assert local.corpus_sha256 == api.corpus_sha256 == index.corpus_sha256\n    assert local.embedding_id == api.embedding_id == index.embedding_id\n",
      "highlight": [
        [
          41,
          45
        ]
      ],
      "goal": "Compare exact retrieval results across backend labels",
      "mentor": [
        "Both configurations have been selected through the actual upstream settings loader. Compare the outputs and verify that only the reported chat backend changes, not the evidence."
      ],
      "check": "What does the identical fingerprint demonstrate?",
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
      "title": "Reject different embedding instances and identifiers",
      "phase": "Contract tests",
      "path": "tests/test_retrieval.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport httpx\nimport pytest\n\nfrom switchable_llm.config import Settings, load_settings\n\nfrom local_retrieval import embeddings as module\nfrom local_retrieval.embeddings import CheckedEmbeddings, KeywordFixture, get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks, parse_chunks\nfrom local_retrieval.retrieval import build_index, retrieve\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\nLOCAL = Settings(\"local\", \"llama3.1:8b\")\n\n\n@pytest.fixture\ndef indexed():\n    chunks = load_chunks(FIXTURES / \"chunks.json\")\n    embedder = get_embeddings(fixture=True)\n    return build_index(chunks, embedder), embedder\n\n\ndef test_top_six(indexed):\n    index, embedder = indexed\n    reply = retrieve(index, \"index query\", embedder, LOCAL)\n    assert [hit.id for hit in reply.hits] == [\"E8\", \"E2\", \"E1\", \"E5\", \"E3\", \"E4\"]\n    assert reply.hits[0].score == pytest.approx(1.0)\n    assert (reply.hits[0].file, reply.hits[0].page) == (\"fixture-search.pdf\", 8)\n    assert reply.hits[0].text == \"Index lookup narrows the query to relevant records.\"\n\n\ndef test_chat_backend_independence(indexed, monkeypatch):\n    index, embedder = indexed\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"local\")\n    local = retrieve(index, \"index query\", embedder, load_settings())\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    monkeypatch.setenv(\"API_MODEL\", \"fixture-model\")\n    monkeypatch.setenv(\"OPENAI_API_KEY\", \"fixture-only\")\n    api = retrieve(index, \"index query\", embedder, load_settings())\n    assert (local.chat_backend, api.chat_backend) == (\"local\", \"api\")\n    assert local.hits == api.hits\n    assert local.corpus_sha256 == api.corpus_sha256 == index.corpus_sha256\n    assert local.embedding_id == api.embedding_id == index.embedding_id\n\n\n@pytest.mark.parametrize(\"identity\", [\"fixture:keywords-v1\", \"fixture:other-v1\"])\ndef test_incompatible_provider(indexed, identity):\n    index, _ = indexed\n    other = CheckedEmbeddings(identity, KeywordFixture())\n    other.dimension = index.dimension\n    with pytest.raises(RetrievalError) as caught:\n        retrieve(index, \"index query\", other, LOCAL)\n    assert caught.value.code == \"embedding_mismatch\"\n",
      "highlight": [
        [
          48,
          55
        ]
      ],
      "goal": "Reject different embedding instances and identifiers",
      "mentor": [
        "Changing the chat backend is safe, but changing the index embedding provider is not. Test that equal-sized vectors from a different wrapper cannot query this index."
      ],
      "check": "Why test an unrelated wrapper with the same dimension?",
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
      "title": "Reject malformed vector outputs",
      "phase": "Contract tests",
      "path": "tests/test_retrieval.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport httpx\nimport pytest\n\nfrom switchable_llm.config import Settings, load_settings\n\nfrom local_retrieval import embeddings as module\nfrom local_retrieval.embeddings import CheckedEmbeddings, KeywordFixture, get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks, parse_chunks\nfrom local_retrieval.retrieval import build_index, retrieve\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\nLOCAL = Settings(\"local\", \"llama3.1:8b\")\n\n\n@pytest.fixture\ndef indexed():\n    chunks = load_chunks(FIXTURES / \"chunks.json\")\n    embedder = get_embeddings(fixture=True)\n    return build_index(chunks, embedder), embedder\n\n\ndef test_top_six(indexed):\n    index, embedder = indexed\n    reply = retrieve(index, \"index query\", embedder, LOCAL)\n    assert [hit.id for hit in reply.hits] == [\"E8\", \"E2\", \"E1\", \"E5\", \"E3\", \"E4\"]\n    assert reply.hits[0].score == pytest.approx(1.0)\n    assert (reply.hits[0].file, reply.hits[0].page) == (\"fixture-search.pdf\", 8)\n    assert reply.hits[0].text == \"Index lookup narrows the query to relevant records.\"\n\n\ndef test_chat_backend_independence(indexed, monkeypatch):\n    index, embedder = indexed\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"local\")\n    local = retrieve(index, \"index query\", embedder, load_settings())\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    monkeypatch.setenv(\"API_MODEL\", \"fixture-model\")\n    monkeypatch.setenv(\"OPENAI_API_KEY\", \"fixture-only\")\n    api = retrieve(index, \"index query\", embedder, load_settings())\n    assert (local.chat_backend, api.chat_backend) == (\"local\", \"api\")\n    assert local.hits == api.hits\n    assert local.corpus_sha256 == api.corpus_sha256 == index.corpus_sha256\n    assert local.embedding_id == api.embedding_id == index.embedding_id\n\n\n@pytest.mark.parametrize(\"identity\", [\"fixture:keywords-v1\", \"fixture:other-v1\"])\ndef test_incompatible_provider(indexed, identity):\n    index, _ = indexed\n    other = CheckedEmbeddings(identity, KeywordFixture())\n    other.dimension = index.dimension\n    with pytest.raises(RetrievalError) as caught:\n        retrieve(index, \"index query\", other, LOCAL)\n    assert caught.value.code == \"embedding_mismatch\"\n\n\n@pytest.mark.parametrize(\"vector\", [[1.0], [0.0]*8, [float(\"nan\")]*8, [\"x\"]*8, [True]*8])\ndef test_invalid_query_vectors(indexed, monkeypatch, vector):\n    index, embedder = indexed\n    monkeypatch.setattr(embedder.raw, \"embed_query\", lambda _: vector)\n    with pytest.raises(RetrievalError) as caught:\n        retrieve(index, \"index query\", embedder, LOCAL)\n    assert caught.value.code in {\"embedding_mismatch\", \"invalid_vector\"}\n",
      "highlight": [
        [
          58,
          64
        ]
      ],
      "goal": "Reject malformed vector outputs",
      "mentor": [
        "Provider compatibility is necessary but the numeric values must also be valid. Inject a malformed query vector with wrong shape, zero norm or invalid numeric coordinates."
      ],
      "check": "Why reject NaN before calculating similarity?",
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
      "title": "Reject blank queries before invoking embeddings",
      "phase": "Contract tests",
      "path": "tests/test_retrieval.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport httpx\nimport pytest\n\nfrom switchable_llm.config import Settings, load_settings\n\nfrom local_retrieval import embeddings as module\nfrom local_retrieval.embeddings import CheckedEmbeddings, KeywordFixture, get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks, parse_chunks\nfrom local_retrieval.retrieval import build_index, retrieve\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\nLOCAL = Settings(\"local\", \"llama3.1:8b\")\n\n\n@pytest.fixture\ndef indexed():\n    chunks = load_chunks(FIXTURES / \"chunks.json\")\n    embedder = get_embeddings(fixture=True)\n    return build_index(chunks, embedder), embedder\n\n\ndef test_top_six(indexed):\n    index, embedder = indexed\n    reply = retrieve(index, \"index query\", embedder, LOCAL)\n    assert [hit.id for hit in reply.hits] == [\"E8\", \"E2\", \"E1\", \"E5\", \"E3\", \"E4\"]\n    assert reply.hits[0].score == pytest.approx(1.0)\n    assert (reply.hits[0].file, reply.hits[0].page) == (\"fixture-search.pdf\", 8)\n    assert reply.hits[0].text == \"Index lookup narrows the query to relevant records.\"\n\n\ndef test_chat_backend_independence(indexed, monkeypatch):\n    index, embedder = indexed\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"local\")\n    local = retrieve(index, \"index query\", embedder, load_settings())\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    monkeypatch.setenv(\"API_MODEL\", \"fixture-model\")\n    monkeypatch.setenv(\"OPENAI_API_KEY\", \"fixture-only\")\n    api = retrieve(index, \"index query\", embedder, load_settings())\n    assert (local.chat_backend, api.chat_backend) == (\"local\", \"api\")\n    assert local.hits == api.hits\n    assert local.corpus_sha256 == api.corpus_sha256 == index.corpus_sha256\n    assert local.embedding_id == api.embedding_id == index.embedding_id\n\n\n@pytest.mark.parametrize(\"identity\", [\"fixture:keywords-v1\", \"fixture:other-v1\"])\ndef test_incompatible_provider(indexed, identity):\n    index, _ = indexed\n    other = CheckedEmbeddings(identity, KeywordFixture())\n    other.dimension = index.dimension\n    with pytest.raises(RetrievalError) as caught:\n        retrieve(index, \"index query\", other, LOCAL)\n    assert caught.value.code == \"embedding_mismatch\"\n\n\n@pytest.mark.parametrize(\"vector\", [[1.0], [0.0]*8, [float(\"nan\")]*8, [\"x\"]*8, [True]*8])\ndef test_invalid_query_vectors(indexed, monkeypatch, vector):\n    index, embedder = indexed\n    monkeypatch.setattr(embedder.raw, \"embed_query\", lambda _: vector)\n    with pytest.raises(RetrievalError) as caught:\n        retrieve(index, \"index query\", embedder, LOCAL)\n    assert caught.value.code in {\"embedding_mismatch\", \"invalid_vector\"}\n\n\ndef test_blank_query_does_not_embed(indexed, monkeypatch):\n    index, embedder = indexed\n    monkeypatch.setattr(embedder.raw, \"embed_query\", lambda _: pytest.fail(\"Unexpected embedding\"))\n    with pytest.raises(RetrievalError, match=\"Query cannot be empty\"):\n        retrieve(index, \"   \", embedder, LOCAL)\n",
      "highlight": [
        [
          67,
          71
        ]
      ],
      "goal": "Reject blank queries before invoking embeddings",
      "mentor": [
        "A missing question should not cause a model request. Replace the provider query method with one that fails if executed and verify the blank input guard."
      ],
      "check": "Why check blank input before calling the client?",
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
      "title": "Check malformed or duplicate source records",
      "phase": "Contract tests",
      "path": "tests/test_retrieval.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport httpx\nimport pytest\n\nfrom switchable_llm.config import Settings, load_settings\n\nfrom local_retrieval import embeddings as module\nfrom local_retrieval.embeddings import CheckedEmbeddings, KeywordFixture, get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks, parse_chunks\nfrom local_retrieval.retrieval import build_index, retrieve\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\nLOCAL = Settings(\"local\", \"llama3.1:8b\")\n\n\n@pytest.fixture\ndef indexed():\n    chunks = load_chunks(FIXTURES / \"chunks.json\")\n    embedder = get_embeddings(fixture=True)\n    return build_index(chunks, embedder), embedder\n\n\ndef test_top_six(indexed):\n    index, embedder = indexed\n    reply = retrieve(index, \"index query\", embedder, LOCAL)\n    assert [hit.id for hit in reply.hits] == [\"E8\", \"E2\", \"E1\", \"E5\", \"E3\", \"E4\"]\n    assert reply.hits[0].score == pytest.approx(1.0)\n    assert (reply.hits[0].file, reply.hits[0].page) == (\"fixture-search.pdf\", 8)\n    assert reply.hits[0].text == \"Index lookup narrows the query to relevant records.\"\n\n\ndef test_chat_backend_independence(indexed, monkeypatch):\n    index, embedder = indexed\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"local\")\n    local = retrieve(index, \"index query\", embedder, load_settings())\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    monkeypatch.setenv(\"API_MODEL\", \"fixture-model\")\n    monkeypatch.setenv(\"OPENAI_API_KEY\", \"fixture-only\")\n    api = retrieve(index, \"index query\", embedder, load_settings())\n    assert (local.chat_backend, api.chat_backend) == (\"local\", \"api\")\n    assert local.hits == api.hits\n    assert local.corpus_sha256 == api.corpus_sha256 == index.corpus_sha256\n    assert local.embedding_id == api.embedding_id == index.embedding_id\n\n\n@pytest.mark.parametrize(\"identity\", [\"fixture:keywords-v1\", \"fixture:other-v1\"])\ndef test_incompatible_provider(indexed, identity):\n    index, _ = indexed\n    other = CheckedEmbeddings(identity, KeywordFixture())\n    other.dimension = index.dimension\n    with pytest.raises(RetrievalError) as caught:\n        retrieve(index, \"index query\", other, LOCAL)\n    assert caught.value.code == \"embedding_mismatch\"\n\n\n@pytest.mark.parametrize(\"vector\", [[1.0], [0.0]*8, [float(\"nan\")]*8, [\"x\"]*8, [True]*8])\ndef test_invalid_query_vectors(indexed, monkeypatch, vector):\n    index, embedder = indexed\n    monkeypatch.setattr(embedder.raw, \"embed_query\", lambda _: vector)\n    with pytest.raises(RetrievalError) as caught:\n        retrieve(index, \"index query\", embedder, LOCAL)\n    assert caught.value.code in {\"embedding_mismatch\", \"invalid_vector\"}\n\n\ndef test_blank_query_does_not_embed(indexed, monkeypatch):\n    index, embedder = indexed\n    monkeypatch.setattr(embedder.raw, \"embed_query\", lambda _: pytest.fail(\"Unexpected embedding\"))\n    with pytest.raises(RetrievalError, match=\"Query cannot be empty\"):\n        retrieve(index, \"   \", embedder, LOCAL)\n\n\n@pytest.mark.parametrize(\"raw\", [[], [{\"id\":\"E1\",\"file\":\"x\",\"page\":True,\"text\":\"index\"}],\n    [{\"id\":\"E1\",\"file\":\"x\",\"page\":1,\"text\":\"index\"}]*2])\ndef test_invalid_corpus(raw):\n    with pytest.raises(RetrievalError) as caught:\n        parse_chunks(raw)\n    assert caught.value.code == \"invalid_corpus\"\n",
      "highlight": [
        [
          74,
          79
        ]
      ],
      "goal": "Check malformed or duplicate source records",
      "mentor": [
        "Invalid metadata can make downstream citations misleading. Test an empty corpus, malformed page value and duplicate ID to show invalid evidence cannot silently enter the index."
      ],
      "check": "Why reject duplicate evidence IDs before indexing?",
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
      "title": "Verify synthetic evaluation labels and corpus links",
      "phase": "Contract tests",
      "path": "tests/test_retrieval.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport httpx\nimport pytest\n\nfrom switchable_llm.config import Settings, load_settings\n\nfrom local_retrieval import embeddings as module\nfrom local_retrieval.embeddings import CheckedEmbeddings, KeywordFixture, get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks, parse_chunks\nfrom local_retrieval.retrieval import build_index, retrieve\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\nLOCAL = Settings(\"local\", \"llama3.1:8b\")\n\n\n@pytest.fixture\ndef indexed():\n    chunks = load_chunks(FIXTURES / \"chunks.json\")\n    embedder = get_embeddings(fixture=True)\n    return build_index(chunks, embedder), embedder\n\n\ndef test_top_six(indexed):\n    index, embedder = indexed\n    reply = retrieve(index, \"index query\", embedder, LOCAL)\n    assert [hit.id for hit in reply.hits] == [\"E8\", \"E2\", \"E1\", \"E5\", \"E3\", \"E4\"]\n    assert reply.hits[0].score == pytest.approx(1.0)\n    assert (reply.hits[0].file, reply.hits[0].page) == (\"fixture-search.pdf\", 8)\n    assert reply.hits[0].text == \"Index lookup narrows the query to relevant records.\"\n\n\ndef test_chat_backend_independence(indexed, monkeypatch):\n    index, embedder = indexed\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"local\")\n    local = retrieve(index, \"index query\", embedder, load_settings())\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    monkeypatch.setenv(\"API_MODEL\", \"fixture-model\")\n    monkeypatch.setenv(\"OPENAI_API_KEY\", \"fixture-only\")\n    api = retrieve(index, \"index query\", embedder, load_settings())\n    assert (local.chat_backend, api.chat_backend) == (\"local\", \"api\")\n    assert local.hits == api.hits\n    assert local.corpus_sha256 == api.corpus_sha256 == index.corpus_sha256\n    assert local.embedding_id == api.embedding_id == index.embedding_id\n\n\n@pytest.mark.parametrize(\"identity\", [\"fixture:keywords-v1\", \"fixture:other-v1\"])\ndef test_incompatible_provider(indexed, identity):\n    index, _ = indexed\n    other = CheckedEmbeddings(identity, KeywordFixture())\n    other.dimension = index.dimension\n    with pytest.raises(RetrievalError) as caught:\n        retrieve(index, \"index query\", other, LOCAL)\n    assert caught.value.code == \"embedding_mismatch\"\n\n\n@pytest.mark.parametrize(\"vector\", [[1.0], [0.0]*8, [float(\"nan\")]*8, [\"x\"]*8, [True]*8])\ndef test_invalid_query_vectors(indexed, monkeypatch, vector):\n    index, embedder = indexed\n    monkeypatch.setattr(embedder.raw, \"embed_query\", lambda _: vector)\n    with pytest.raises(RetrievalError) as caught:\n        retrieve(index, \"index query\", embedder, LOCAL)\n    assert caught.value.code in {\"embedding_mismatch\", \"invalid_vector\"}\n\n\ndef test_blank_query_does_not_embed(indexed, monkeypatch):\n    index, embedder = indexed\n    monkeypatch.setattr(embedder.raw, \"embed_query\", lambda _: pytest.fail(\"Unexpected embedding\"))\n    with pytest.raises(RetrievalError, match=\"Query cannot be empty\"):\n        retrieve(index, \"   \", embedder, LOCAL)\n\n\n@pytest.mark.parametrize(\"raw\", [[], [{\"id\":\"E1\",\"file\":\"x\",\"page\":True,\"text\":\"index\"}],\n    [{\"id\":\"E1\",\"file\":\"x\",\"page\":1,\"text\":\"index\"}]*2])\ndef test_invalid_corpus(raw):\n    with pytest.raises(RetrievalError) as caught:\n        parse_chunks(raw)\n    assert caught.value.code == \"invalid_corpus\"\n\n\ndef test_synthetic_question_set():\n    ids = {c.id for c in load_chunks(FIXTURES / \"chunks.json\")}\n    rows = [json.loads(line) for line in (FIXTURES / \"qa.jsonl\").read_text().splitlines()]\n    assert len(rows) == len({row[\"id\"] for row in rows}) == 30\n    assert [sum(r[\"kind\"] == kind for r in rows) for kind in (\"single\",\"multi\",\"unanswerable\")] == [20,5,5]\n    assert all(set(r[\"gold_ids\"]) <= ids for r in rows)\n    assert all(bool(r[\"gold_ids\"]) == bool(r[\"reference_answer\"]) for r in rows)\n",
      "highlight": [
        [
          82,
          88
        ]
      ],
      "goal": "Verify synthetic evaluation labels and corpus links",
      "mentor": [
        "Our sample questions are not a production evaluation corpus. Check their count, separation of answerable and unanswerable cases, and every gold ID against known source records."
      ],
      "check": "Does this test establish real retrieval accuracy?",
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
      "title": "Use a real Ollama embedding SDK with mock HTTP",
      "phase": "Contract tests",
      "path": "tests/test_retrieval.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport httpx\nimport pytest\n\nfrom switchable_llm.config import Settings, load_settings\n\nfrom local_retrieval import embeddings as module\nfrom local_retrieval.embeddings import CheckedEmbeddings, KeywordFixture, get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks, parse_chunks\nfrom local_retrieval.retrieval import build_index, retrieve\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\nLOCAL = Settings(\"local\", \"llama3.1:8b\")\n\n\n@pytest.fixture\ndef indexed():\n    chunks = load_chunks(FIXTURES / \"chunks.json\")\n    embedder = get_embeddings(fixture=True)\n    return build_index(chunks, embedder), embedder\n\n\ndef test_top_six(indexed):\n    index, embedder = indexed\n    reply = retrieve(index, \"index query\", embedder, LOCAL)\n    assert [hit.id for hit in reply.hits] == [\"E8\", \"E2\", \"E1\", \"E5\", \"E3\", \"E4\"]\n    assert reply.hits[0].score == pytest.approx(1.0)\n    assert (reply.hits[0].file, reply.hits[0].page) == (\"fixture-search.pdf\", 8)\n    assert reply.hits[0].text == \"Index lookup narrows the query to relevant records.\"\n\n\ndef test_chat_backend_independence(indexed, monkeypatch):\n    index, embedder = indexed\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"local\")\n    local = retrieve(index, \"index query\", embedder, load_settings())\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    monkeypatch.setenv(\"API_MODEL\", \"fixture-model\")\n    monkeypatch.setenv(\"OPENAI_API_KEY\", \"fixture-only\")\n    api = retrieve(index, \"index query\", embedder, load_settings())\n    assert (local.chat_backend, api.chat_backend) == (\"local\", \"api\")\n    assert local.hits == api.hits\n    assert local.corpus_sha256 == api.corpus_sha256 == index.corpus_sha256\n    assert local.embedding_id == api.embedding_id == index.embedding_id\n\n\n@pytest.mark.parametrize(\"identity\", [\"fixture:keywords-v1\", \"fixture:other-v1\"])\ndef test_incompatible_provider(indexed, identity):\n    index, _ = indexed\n    other = CheckedEmbeddings(identity, KeywordFixture())\n    other.dimension = index.dimension\n    with pytest.raises(RetrievalError) as caught:\n        retrieve(index, \"index query\", other, LOCAL)\n    assert caught.value.code == \"embedding_mismatch\"\n\n\n@pytest.mark.parametrize(\"vector\", [[1.0], [0.0]*8, [float(\"nan\")]*8, [\"x\"]*8, [True]*8])\ndef test_invalid_query_vectors(indexed, monkeypatch, vector):\n    index, embedder = indexed\n    monkeypatch.setattr(embedder.raw, \"embed_query\", lambda _: vector)\n    with pytest.raises(RetrievalError) as caught:\n        retrieve(index, \"index query\", embedder, LOCAL)\n    assert caught.value.code in {\"embedding_mismatch\", \"invalid_vector\"}\n\n\ndef test_blank_query_does_not_embed(indexed, monkeypatch):\n    index, embedder = indexed\n    monkeypatch.setattr(embedder.raw, \"embed_query\", lambda _: pytest.fail(\"Unexpected embedding\"))\n    with pytest.raises(RetrievalError, match=\"Query cannot be empty\"):\n        retrieve(index, \"   \", embedder, LOCAL)\n\n\n@pytest.mark.parametrize(\"raw\", [[], [{\"id\":\"E1\",\"file\":\"x\",\"page\":True,\"text\":\"index\"}],\n    [{\"id\":\"E1\",\"file\":\"x\",\"page\":1,\"text\":\"index\"}]*2])\ndef test_invalid_corpus(raw):\n    with pytest.raises(RetrievalError) as caught:\n        parse_chunks(raw)\n    assert caught.value.code == \"invalid_corpus\"\n\n\ndef test_synthetic_question_set():\n    ids = {c.id for c in load_chunks(FIXTURES / \"chunks.json\")}\n    rows = [json.loads(line) for line in (FIXTURES / \"qa.jsonl\").read_text().splitlines()]\n    assert len(rows) == len({row[\"id\"] for row in rows}) == 30\n    assert [sum(r[\"kind\"] == kind for r in rows) for kind in (\"single\",\"multi\",\"unanswerable\")] == [20,5,5]\n    assert all(set(r[\"gold_ids\"]) <= ids for r in rows)\n    assert all(bool(r[\"gold_ids\"]) == bool(r[\"reference_answer\"]) for r in rows)\n\n\ndef test_ollama_sdk_wire(monkeypatch):\n    original = module.OllamaEmbeddings\n    calls = []\n    def handler(request):\n        assert str(request.url) == \"http://127.0.0.1:11434/api/embed\"\n        payload = json.loads(request.content)\n        assert payload[\"model\"] == \"nomic-embed-text\"\n",
      "highlight": [
        [
          91,
          97
        ]
      ],
      "goal": "Use a real Ollama embedding SDK with mock HTTP",
      "mentor": [
        "The fixture ranking passes but we also need the actual provider contract. Capture real Ollama SDK payloads through an in-memory transport, never a real model call."
      ],
      "check": "What endpoint should the embedding SDK target?",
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
      "title": "Return synthetic wire vectors and inject the transport",
      "phase": "Contract tests",
      "path": "tests/test_retrieval.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport httpx\nimport pytest\n\nfrom switchable_llm.config import Settings, load_settings\n\nfrom local_retrieval import embeddings as module\nfrom local_retrieval.embeddings import CheckedEmbeddings, KeywordFixture, get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks, parse_chunks\nfrom local_retrieval.retrieval import build_index, retrieve\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\nLOCAL = Settings(\"local\", \"llama3.1:8b\")\n\n\n@pytest.fixture\ndef indexed():\n    chunks = load_chunks(FIXTURES / \"chunks.json\")\n    embedder = get_embeddings(fixture=True)\n    return build_index(chunks, embedder), embedder\n\n\ndef test_top_six(indexed):\n    index, embedder = indexed\n    reply = retrieve(index, \"index query\", embedder, LOCAL)\n    assert [hit.id for hit in reply.hits] == [\"E8\", \"E2\", \"E1\", \"E5\", \"E3\", \"E4\"]\n    assert reply.hits[0].score == pytest.approx(1.0)\n    assert (reply.hits[0].file, reply.hits[0].page) == (\"fixture-search.pdf\", 8)\n    assert reply.hits[0].text == \"Index lookup narrows the query to relevant records.\"\n\n\ndef test_chat_backend_independence(indexed, monkeypatch):\n    index, embedder = indexed\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"local\")\n    local = retrieve(index, \"index query\", embedder, load_settings())\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    monkeypatch.setenv(\"API_MODEL\", \"fixture-model\")\n    monkeypatch.setenv(\"OPENAI_API_KEY\", \"fixture-only\")\n    api = retrieve(index, \"index query\", embedder, load_settings())\n    assert (local.chat_backend, api.chat_backend) == (\"local\", \"api\")\n    assert local.hits == api.hits\n    assert local.corpus_sha256 == api.corpus_sha256 == index.corpus_sha256\n    assert local.embedding_id == api.embedding_id == index.embedding_id\n\n\n@pytest.mark.parametrize(\"identity\", [\"fixture:keywords-v1\", \"fixture:other-v1\"])\ndef test_incompatible_provider(indexed, identity):\n    index, _ = indexed\n    other = CheckedEmbeddings(identity, KeywordFixture())\n    other.dimension = index.dimension\n    with pytest.raises(RetrievalError) as caught:\n        retrieve(index, \"index query\", other, LOCAL)\n    assert caught.value.code == \"embedding_mismatch\"\n\n\n@pytest.mark.parametrize(\"vector\", [[1.0], [0.0]*8, [float(\"nan\")]*8, [\"x\"]*8, [True]*8])\ndef test_invalid_query_vectors(indexed, monkeypatch, vector):\n    index, embedder = indexed\n    monkeypatch.setattr(embedder.raw, \"embed_query\", lambda _: vector)\n    with pytest.raises(RetrievalError) as caught:\n        retrieve(index, \"index query\", embedder, LOCAL)\n    assert caught.value.code in {\"embedding_mismatch\", \"invalid_vector\"}\n\n\ndef test_blank_query_does_not_embed(indexed, monkeypatch):\n    index, embedder = indexed\n    monkeypatch.setattr(embedder.raw, \"embed_query\", lambda _: pytest.fail(\"Unexpected embedding\"))\n    with pytest.raises(RetrievalError, match=\"Query cannot be empty\"):\n        retrieve(index, \"   \", embedder, LOCAL)\n\n\n@pytest.mark.parametrize(\"raw\", [[], [{\"id\":\"E1\",\"file\":\"x\",\"page\":True,\"text\":\"index\"}],\n    [{\"id\":\"E1\",\"file\":\"x\",\"page\":1,\"text\":\"index\"}]*2])\ndef test_invalid_corpus(raw):\n    with pytest.raises(RetrievalError) as caught:\n        parse_chunks(raw)\n    assert caught.value.code == \"invalid_corpus\"\n\n\ndef test_synthetic_question_set():\n    ids = {c.id for c in load_chunks(FIXTURES / \"chunks.json\")}\n    rows = [json.loads(line) for line in (FIXTURES / \"qa.jsonl\").read_text().splitlines()]\n    assert len(rows) == len({row[\"id\"] for row in rows}) == 30\n    assert [sum(r[\"kind\"] == kind for r in rows) for kind in (\"single\",\"multi\",\"unanswerable\")] == [20,5,5]\n    assert all(set(r[\"gold_ids\"]) <= ids for r in rows)\n    assert all(bool(r[\"gold_ids\"]) == bool(r[\"reference_answer\"]) for r in rows)\n\n\ndef test_ollama_sdk_wire(monkeypatch):\n    original = module.OllamaEmbeddings\n    calls = []\n    def handler(request):\n        assert str(request.url) == \"http://127.0.0.1:11434/api/embed\"\n        payload = json.loads(request.content)\n        assert payload[\"model\"] == \"nomic-embed-text\"\n        calls.append(payload[\"input\"])\n        vectors = KeywordFixture().embed_documents(payload[\"input\"])\n        return httpx.Response(200, json={\"model\": \"nomic-embed-text\", \"embeddings\": vectors})\n    def factory(**kwargs):\n        assert kwargs[\"client_kwargs\"][\"trust_env\"] is False\n        kwargs[\"client_kwargs\"][\"transport\"] = httpx.MockTransport(handler)\n        return original(**kwargs)\n    monkeypatch.setattr(module, \"OllamaEmbeddings\", factory)\n",
      "highlight": [
        [
          98,
          105
        ]
      ],
      "goal": "Return synthetic wire vectors and inject the transport",
      "mentor": [
        "Now return controlled vectors in the real Ollama response format. Wrap the actual client constructor with the mock transport, retaining the same production adapter selection logic."
      ],
      "check": "Are these SDK vectors generated by the actual Nomic model?",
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
      "title": "Verify real SDK indexing and query paths",
      "phase": "Contract tests",
      "path": "tests/test_retrieval.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport httpx\nimport pytest\n\nfrom switchable_llm.config import Settings, load_settings\n\nfrom local_retrieval import embeddings as module\nfrom local_retrieval.embeddings import CheckedEmbeddings, KeywordFixture, get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks, parse_chunks\nfrom local_retrieval.retrieval import build_index, retrieve\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\nLOCAL = Settings(\"local\", \"llama3.1:8b\")\n\n\n@pytest.fixture\ndef indexed():\n    chunks = load_chunks(FIXTURES / \"chunks.json\")\n    embedder = get_embeddings(fixture=True)\n    return build_index(chunks, embedder), embedder\n\n\ndef test_top_six(indexed):\n    index, embedder = indexed\n    reply = retrieve(index, \"index query\", embedder, LOCAL)\n    assert [hit.id for hit in reply.hits] == [\"E8\", \"E2\", \"E1\", \"E5\", \"E3\", \"E4\"]\n    assert reply.hits[0].score == pytest.approx(1.0)\n    assert (reply.hits[0].file, reply.hits[0].page) == (\"fixture-search.pdf\", 8)\n    assert reply.hits[0].text == \"Index lookup narrows the query to relevant records.\"\n\n\ndef test_chat_backend_independence(indexed, monkeypatch):\n    index, embedder = indexed\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"local\")\n    local = retrieve(index, \"index query\", embedder, load_settings())\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    monkeypatch.setenv(\"API_MODEL\", \"fixture-model\")\n    monkeypatch.setenv(\"OPENAI_API_KEY\", \"fixture-only\")\n    api = retrieve(index, \"index query\", embedder, load_settings())\n    assert (local.chat_backend, api.chat_backend) == (\"local\", \"api\")\n    assert local.hits == api.hits\n    assert local.corpus_sha256 == api.corpus_sha256 == index.corpus_sha256\n    assert local.embedding_id == api.embedding_id == index.embedding_id\n\n\n@pytest.mark.parametrize(\"identity\", [\"fixture:keywords-v1\", \"fixture:other-v1\"])\ndef test_incompatible_provider(indexed, identity):\n    index, _ = indexed\n    other = CheckedEmbeddings(identity, KeywordFixture())\n    other.dimension = index.dimension\n    with pytest.raises(RetrievalError) as caught:\n        retrieve(index, \"index query\", other, LOCAL)\n    assert caught.value.code == \"embedding_mismatch\"\n\n\n@pytest.mark.parametrize(\"vector\", [[1.0], [0.0]*8, [float(\"nan\")]*8, [\"x\"]*8, [True]*8])\ndef test_invalid_query_vectors(indexed, monkeypatch, vector):\n    index, embedder = indexed\n    monkeypatch.setattr(embedder.raw, \"embed_query\", lambda _: vector)\n    with pytest.raises(RetrievalError) as caught:\n        retrieve(index, \"index query\", embedder, LOCAL)\n    assert caught.value.code in {\"embedding_mismatch\", \"invalid_vector\"}\n\n\ndef test_blank_query_does_not_embed(indexed, monkeypatch):\n    index, embedder = indexed\n    monkeypatch.setattr(embedder.raw, \"embed_query\", lambda _: pytest.fail(\"Unexpected embedding\"))\n    with pytest.raises(RetrievalError, match=\"Query cannot be empty\"):\n        retrieve(index, \"   \", embedder, LOCAL)\n\n\n@pytest.mark.parametrize(\"raw\", [[], [{\"id\":\"E1\",\"file\":\"x\",\"page\":True,\"text\":\"index\"}],\n    [{\"id\":\"E1\",\"file\":\"x\",\"page\":1,\"text\":\"index\"}]*2])\ndef test_invalid_corpus(raw):\n    with pytest.raises(RetrievalError) as caught:\n        parse_chunks(raw)\n    assert caught.value.code == \"invalid_corpus\"\n\n\ndef test_synthetic_question_set():\n    ids = {c.id for c in load_chunks(FIXTURES / \"chunks.json\")}\n    rows = [json.loads(line) for line in (FIXTURES / \"qa.jsonl\").read_text().splitlines()]\n    assert len(rows) == len({row[\"id\"] for row in rows}) == 30\n    assert [sum(r[\"kind\"] == kind for r in rows) for kind in (\"single\",\"multi\",\"unanswerable\")] == [20,5,5]\n    assert all(set(r[\"gold_ids\"]) <= ids for r in rows)\n    assert all(bool(r[\"gold_ids\"]) == bool(r[\"reference_answer\"]) for r in rows)\n\n\ndef test_ollama_sdk_wire(monkeypatch):\n    original = module.OllamaEmbeddings\n    calls = []\n    def handler(request):\n        assert str(request.url) == \"http://127.0.0.1:11434/api/embed\"\n        payload = json.loads(request.content)\n        assert payload[\"model\"] == \"nomic-embed-text\"\n        calls.append(payload[\"input\"])\n        vectors = KeywordFixture().embed_documents(payload[\"input\"])\n        return httpx.Response(200, json={\"model\": \"nomic-embed-text\", \"embeddings\": vectors})\n    def factory(**kwargs):\n        assert kwargs[\"client_kwargs\"][\"trust_env\"] is False\n        kwargs[\"client_kwargs\"][\"transport\"] = httpx.MockTransport(handler)\n        return original(**kwargs)\n    monkeypatch.setattr(module, \"OllamaEmbeddings\", factory)\n    embedder = get_embeddings()\n    chunks = load_chunks(FIXTURES / \"chunks.json\")\n    index = build_index(chunks, embedder)\n    reply = retrieve(index, \"index query\", embedder, LOCAL)\n    assert reply.embedding_id == \"ollama:nomic-embed-text\"\n    assert reply.hits[0].id == \"E8\" and len(calls) == 2\n    assert calls == [[c.text for c in chunks], [\"index query\"]]\n",
      "highlight": [
        [
          106,
          112
        ]
      ],
      "goal": "Verify real SDK indexing and query paths",
      "mentor": [
        "The transport is configured. Use the real embedding factory, index all eight documents and perform one retrieval to prove the same client handles document and question inputs."
      ],
      "check": "How many SDK calls are expected for one build and search?",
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
      "title": "Simulate absence of the local daemon",
      "phase": "Contract tests",
      "path": "tests/test_retrieval.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport httpx\nimport pytest\n\nfrom switchable_llm.config import Settings, load_settings\n\nfrom local_retrieval import embeddings as module\nfrom local_retrieval.embeddings import CheckedEmbeddings, KeywordFixture, get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks, parse_chunks\nfrom local_retrieval.retrieval import build_index, retrieve\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\nLOCAL = Settings(\"local\", \"llama3.1:8b\")\n\n\n@pytest.fixture\ndef indexed():\n    chunks = load_chunks(FIXTURES / \"chunks.json\")\n    embedder = get_embeddings(fixture=True)\n    return build_index(chunks, embedder), embedder\n\n\ndef test_top_six(indexed):\n    index, embedder = indexed\n    reply = retrieve(index, \"index query\", embedder, LOCAL)\n    assert [hit.id for hit in reply.hits] == [\"E8\", \"E2\", \"E1\", \"E5\", \"E3\", \"E4\"]\n    assert reply.hits[0].score == pytest.approx(1.0)\n    assert (reply.hits[0].file, reply.hits[0].page) == (\"fixture-search.pdf\", 8)\n    assert reply.hits[0].text == \"Index lookup narrows the query to relevant records.\"\n\n\ndef test_chat_backend_independence(indexed, monkeypatch):\n    index, embedder = indexed\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"local\")\n    local = retrieve(index, \"index query\", embedder, load_settings())\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    monkeypatch.setenv(\"API_MODEL\", \"fixture-model\")\n    monkeypatch.setenv(\"OPENAI_API_KEY\", \"fixture-only\")\n    api = retrieve(index, \"index query\", embedder, load_settings())\n    assert (local.chat_backend, api.chat_backend) == (\"local\", \"api\")\n    assert local.hits == api.hits\n    assert local.corpus_sha256 == api.corpus_sha256 == index.corpus_sha256\n    assert local.embedding_id == api.embedding_id == index.embedding_id\n\n\n@pytest.mark.parametrize(\"identity\", [\"fixture:keywords-v1\", \"fixture:other-v1\"])\ndef test_incompatible_provider(indexed, identity):\n    index, _ = indexed\n    other = CheckedEmbeddings(identity, KeywordFixture())\n    other.dimension = index.dimension\n    with pytest.raises(RetrievalError) as caught:\n        retrieve(index, \"index query\", other, LOCAL)\n    assert caught.value.code == \"embedding_mismatch\"\n\n\n@pytest.mark.parametrize(\"vector\", [[1.0], [0.0]*8, [float(\"nan\")]*8, [\"x\"]*8, [True]*8])\ndef test_invalid_query_vectors(indexed, monkeypatch, vector):\n    index, embedder = indexed\n    monkeypatch.setattr(embedder.raw, \"embed_query\", lambda _: vector)\n    with pytest.raises(RetrievalError) as caught:\n        retrieve(index, \"index query\", embedder, LOCAL)\n    assert caught.value.code in {\"embedding_mismatch\", \"invalid_vector\"}\n\n\ndef test_blank_query_does_not_embed(indexed, monkeypatch):\n    index, embedder = indexed\n    monkeypatch.setattr(embedder.raw, \"embed_query\", lambda _: pytest.fail(\"Unexpected embedding\"))\n    with pytest.raises(RetrievalError, match=\"Query cannot be empty\"):\n        retrieve(index, \"   \", embedder, LOCAL)\n\n\n@pytest.mark.parametrize(\"raw\", [[], [{\"id\":\"E1\",\"file\":\"x\",\"page\":True,\"text\":\"index\"}],\n    [{\"id\":\"E1\",\"file\":\"x\",\"page\":1,\"text\":\"index\"}]*2])\ndef test_invalid_corpus(raw):\n    with pytest.raises(RetrievalError) as caught:\n        parse_chunks(raw)\n    assert caught.value.code == \"invalid_corpus\"\n\n\ndef test_synthetic_question_set():\n    ids = {c.id for c in load_chunks(FIXTURES / \"chunks.json\")}\n    rows = [json.loads(line) for line in (FIXTURES / \"qa.jsonl\").read_text().splitlines()]\n    assert len(rows) == len({row[\"id\"] for row in rows}) == 30\n    assert [sum(r[\"kind\"] == kind for r in rows) for kind in (\"single\",\"multi\",\"unanswerable\")] == [20,5,5]\n    assert all(set(r[\"gold_ids\"]) <= ids for r in rows)\n    assert all(bool(r[\"gold_ids\"]) == bool(r[\"reference_answer\"]) for r in rows)\n\n\ndef test_ollama_sdk_wire(monkeypatch):\n    original = module.OllamaEmbeddings\n    calls = []\n    def handler(request):\n        assert str(request.url) == \"http://127.0.0.1:11434/api/embed\"\n        payload = json.loads(request.content)\n        assert payload[\"model\"] == \"nomic-embed-text\"\n        calls.append(payload[\"input\"])\n        vectors = KeywordFixture().embed_documents(payload[\"input\"])\n        return httpx.Response(200, json={\"model\": \"nomic-embed-text\", \"embeddings\": vectors})\n    def factory(**kwargs):\n        assert kwargs[\"client_kwargs\"][\"trust_env\"] is False\n        kwargs[\"client_kwargs\"][\"transport\"] = httpx.MockTransport(handler)\n        return original(**kwargs)\n    monkeypatch.setattr(module, \"OllamaEmbeddings\", factory)\n    embedder = get_embeddings()\n    chunks = load_chunks(FIXTURES / \"chunks.json\")\n    index = build_index(chunks, embedder)\n    reply = retrieve(index, \"index query\", embedder, LOCAL)\n    assert reply.embedding_id == \"ollama:nomic-embed-text\"\n    assert reply.hits[0].id == \"E8\" and len(calls) == 2\n    assert calls == [[c.text for c in chunks], [\"index query\"]]\n\n\ndef test_ollama_connection_failure(monkeypatch):\n    original = module.OllamaEmbeddings\n    def handler(request):\n        raise httpx.ConnectError(\"fixture refused\", request=request)\n    def factory(**kwargs):\n        kwargs[\"client_kwargs\"][\"transport\"] = httpx.MockTransport(handler)\n        return original(**kwargs)\n",
      "highlight": [
        [
          115,
          121
        ]
      ],
      "goal": "Simulate absence of the local daemon",
      "mentor": [
        "A running model is not guaranteed on every learner machine. Exercise the real SDK connection-error boundary with an in-memory transport that simulates an unreachable local server."
      ],
      "check": "Why simulate connection refusal in the SDK path?",
      "links": [
        77
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:78"
    },
    {
      "id": 79,
      "title": "Confirm no fallback after the SDK failure",
      "phase": "Contract tests",
      "path": "tests/test_retrieval.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport httpx\nimport pytest\n\nfrom switchable_llm.config import Settings, load_settings\n\nfrom local_retrieval import embeddings as module\nfrom local_retrieval.embeddings import CheckedEmbeddings, KeywordFixture, get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks, parse_chunks\nfrom local_retrieval.retrieval import build_index, retrieve\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\nLOCAL = Settings(\"local\", \"llama3.1:8b\")\n\n\n@pytest.fixture\ndef indexed():\n    chunks = load_chunks(FIXTURES / \"chunks.json\")\n    embedder = get_embeddings(fixture=True)\n    return build_index(chunks, embedder), embedder\n\n\ndef test_top_six(indexed):\n    index, embedder = indexed\n    reply = retrieve(index, \"index query\", embedder, LOCAL)\n    assert [hit.id for hit in reply.hits] == [\"E8\", \"E2\", \"E1\", \"E5\", \"E3\", \"E4\"]\n    assert reply.hits[0].score == pytest.approx(1.0)\n    assert (reply.hits[0].file, reply.hits[0].page) == (\"fixture-search.pdf\", 8)\n    assert reply.hits[0].text == \"Index lookup narrows the query to relevant records.\"\n\n\ndef test_chat_backend_independence(indexed, monkeypatch):\n    index, embedder = indexed\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"local\")\n    local = retrieve(index, \"index query\", embedder, load_settings())\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    monkeypatch.setenv(\"API_MODEL\", \"fixture-model\")\n    monkeypatch.setenv(\"OPENAI_API_KEY\", \"fixture-only\")\n    api = retrieve(index, \"index query\", embedder, load_settings())\n    assert (local.chat_backend, api.chat_backend) == (\"local\", \"api\")\n    assert local.hits == api.hits\n    assert local.corpus_sha256 == api.corpus_sha256 == index.corpus_sha256\n    assert local.embedding_id == api.embedding_id == index.embedding_id\n\n\n@pytest.mark.parametrize(\"identity\", [\"fixture:keywords-v1\", \"fixture:other-v1\"])\ndef test_incompatible_provider(indexed, identity):\n    index, _ = indexed\n    other = CheckedEmbeddings(identity, KeywordFixture())\n    other.dimension = index.dimension\n    with pytest.raises(RetrievalError) as caught:\n        retrieve(index, \"index query\", other, LOCAL)\n    assert caught.value.code == \"embedding_mismatch\"\n\n\n@pytest.mark.parametrize(\"vector\", [[1.0], [0.0]*8, [float(\"nan\")]*8, [\"x\"]*8, [True]*8])\ndef test_invalid_query_vectors(indexed, monkeypatch, vector):\n    index, embedder = indexed\n    monkeypatch.setattr(embedder.raw, \"embed_query\", lambda _: vector)\n    with pytest.raises(RetrievalError) as caught:\n        retrieve(index, \"index query\", embedder, LOCAL)\n    assert caught.value.code in {\"embedding_mismatch\", \"invalid_vector\"}\n\n\ndef test_blank_query_does_not_embed(indexed, monkeypatch):\n    index, embedder = indexed\n    monkeypatch.setattr(embedder.raw, \"embed_query\", lambda _: pytest.fail(\"Unexpected embedding\"))\n    with pytest.raises(RetrievalError, match=\"Query cannot be empty\"):\n        retrieve(index, \"   \", embedder, LOCAL)\n\n\n@pytest.mark.parametrize(\"raw\", [[], [{\"id\":\"E1\",\"file\":\"x\",\"page\":True,\"text\":\"index\"}],\n    [{\"id\":\"E1\",\"file\":\"x\",\"page\":1,\"text\":\"index\"}]*2])\ndef test_invalid_corpus(raw):\n    with pytest.raises(RetrievalError) as caught:\n        parse_chunks(raw)\n    assert caught.value.code == \"invalid_corpus\"\n\n\ndef test_synthetic_question_set():\n    ids = {c.id for c in load_chunks(FIXTURES / \"chunks.json\")}\n    rows = [json.loads(line) for line in (FIXTURES / \"qa.jsonl\").read_text().splitlines()]\n    assert len(rows) == len({row[\"id\"] for row in rows}) == 30\n    assert [sum(r[\"kind\"] == kind for r in rows) for kind in (\"single\",\"multi\",\"unanswerable\")] == [20,5,5]\n    assert all(set(r[\"gold_ids\"]) <= ids for r in rows)\n    assert all(bool(r[\"gold_ids\"]) == bool(r[\"reference_answer\"]) for r in rows)\n\n\ndef test_ollama_sdk_wire(monkeypatch):\n    original = module.OllamaEmbeddings\n    calls = []\n    def handler(request):\n        assert str(request.url) == \"http://127.0.0.1:11434/api/embed\"\n        payload = json.loads(request.content)\n        assert payload[\"model\"] == \"nomic-embed-text\"\n        calls.append(payload[\"input\"])\n        vectors = KeywordFixture().embed_documents(payload[\"input\"])\n        return httpx.Response(200, json={\"model\": \"nomic-embed-text\", \"embeddings\": vectors})\n    def factory(**kwargs):\n        assert kwargs[\"client_kwargs\"][\"trust_env\"] is False\n        kwargs[\"client_kwargs\"][\"transport\"] = httpx.MockTransport(handler)\n        return original(**kwargs)\n    monkeypatch.setattr(module, \"OllamaEmbeddings\", factory)\n    embedder = get_embeddings()\n    chunks = load_chunks(FIXTURES / \"chunks.json\")\n    index = build_index(chunks, embedder)\n    reply = retrieve(index, \"index query\", embedder, LOCAL)\n    assert reply.embedding_id == \"ollama:nomic-embed-text\"\n    assert reply.hits[0].id == \"E8\" and len(calls) == 2\n    assert calls == [[c.text for c in chunks], [\"index query\"]]\n\n\ndef test_ollama_connection_failure(monkeypatch):\n    original = module.OllamaEmbeddings\n    def handler(request):\n        raise httpx.ConnectError(\"fixture refused\", request=request)\n    def factory(**kwargs):\n        kwargs[\"client_kwargs\"][\"transport\"] = httpx.MockTransport(handler)\n        return original(**kwargs)\n    monkeypatch.setattr(module, \"OllamaEmbeddings\", factory)\n    with pytest.raises(RetrievalError) as caught:\n        build_index(load_chunks(FIXTURES / \"chunks.json\"), get_embeddings())\n    assert caught.value.code == \"embedding_failed\"\n",
      "highlight": [
        [
          122,
          125
        ]
      ],
      "goal": "Confirm no fallback after the SDK failure",
      "mentor": [
        "With the failing transport installed, try to build the local index. The expected error must be controlled and no external embedding provider should be substituted."
      ],
      "check": "What happens when the daemon is unavailable?",
      "links": [
        78
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:79"
    },
    {
      "id": 80,
      "title": "Inspect the authored files",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the authored files",
      "mentor": [
        "All source, fixture and test files now exist. List their paths while excluding generated caches and compare the result with the files in the replay explorer."
      ],
      "check": "Why include fixture paths in this inspection?",
      "links": [
        79
      ],
      "command": "find src tests fixtures -type f \\( -name \"*.py\" -o -name \"*.json\" -o -name \"*.jsonl\" \\) | sort",
      "output": "fixtures/chunks.json\nfixtures/qa.jsonl\nsrc/local_retrieval/__init__.py\nsrc/local_retrieval/cli.py\nsrc/local_retrieval/embeddings.py\nsrc/local_retrieval/records.py\nsrc/local_retrieval/retrieval.py\ntests/test_retrieval.py",
      "focus": null,
      "eventId": "step:80"
    },
    {
      "id": 81,
      "title": "Inspect the declared dependencies",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the declared dependencies",
      "mentor": [
        "Before installing dependencies, inspect the actual metadata we authored. Confirm the local D03-M01 dependency, pinned embedding SDK, numerical library and console script are present."
      ],
      "check": "Where is the upstream local package resolved?",
      "links": [
        80
      ],
      "command": "cat pyproject.toml",
      "output": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"local-retrieval\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"switchable-llm==0.1.0\",\n    \"langchain-core==0.3.86\",\n    \"langchain-ollama==0.3.10\",\n    \"langsmith==0.18.3\",\n    \"httpx[socks]==0.28.1\",\n    \"numpy==2.4.1\",\n]\n\n[tool.uv.sources]\nswitchable-llm = {path = \"../../ai-d03-m01-local-ollama-backend/project\"}\n\n[project.scripts]\nlocal-retrieve = \"local_retrieval.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]",
      "focus": null,
      "eventId": "step:81"
    },
    {
      "id": 82,
      "title": "Lock the dependency graph",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Lock the dependency graph",
      "mentor": [
        "The metadata pins the direct dependencies. Generate the lockfile so the indirect packages and local source dependency can be installed consistently by another learner."
      ],
      "check": "What is the purpose of the lockfile?",
      "links": [
        81
      ],
      "command": "uv lock --python 3.12",
      "output": "Observed: 49 packages resolved; uv.lock generated.",
      "focus": null,
      "eventId": "step:82"
    },
    {
      "id": 83,
      "title": "Install the isolated environment",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Install the isolated environment",
      "mentor": [
        "The lockfile is ready. Install only the locked versions, including both actual local packages; the initial dependency setup can require registry access but not model inference."
      ],
      "check": "Why use --locked during synchronization?",
      "links": [
        82
      ],
      "command": "uv sync --locked --python 3.12",
      "output": "Observed: locked environment installed; local-retrieval and switchable-llm installed.",
      "focus": null,
      "eventId": "step:83"
    },
    {
      "id": 84,
      "title": "Inspect the environment",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the environment",
      "mentor": [
        "Our source is now installable and the command entry point is configured. List hidden entries to see the environment alongside the source and fixture directories."
      ],
      "check": "What directory contains the installed CLI?",
      "links": [
        83
      ],
      "command": "ls -a",
      "output": "Expected includes .venv, fixtures, pyproject.toml, src, tests, uv.lock.",
      "focus": null,
      "eventId": "step:84"
    },
    {
      "id": 85,
      "title": "Run the default local configuration",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Run the default local configuration",
      "mentor": [
        "Use the explicit synthetic fixture flag and a query containing two known terms. Inspect the six ranked evidence records, their source pages and the representation label."
      ],
      "check": "What proves this result is synthetic rather than Ollama inference?",
      "links": [
        84
      ],
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY uv run --locked local-retrieve --corpus fixtures/chunks.json --fixture \"index query\"",
      "output": "{\n  \"chat_backend\": \"local\",\n  \"embedding_id\": \"fixture:keywords-v1\",\n  \"dimension\": 8,\n  \"corpus_sha256\": \"9ca05f179cf5592cdaf9187821273dd8d5c716dfce1566a30410aa305c8cd822\",\n  \"hits\": [\n    {\n      \"id\": \"E8\",\n      \"file\": \"fixture-search.pdf\",\n      \"page\": 8,\n      \"text\": \"Index lookup narrows the query to relevant records.\",\n      \"score\": 1.0\n    },\n    {\n      \"id\": \"E2\",\n      \"file\": \"fixture-index.pdf\",\n      \"page\": 2,\n      \"text\": \"Index maps keys to fast lookup.\",\n      \"score\": 0.707107\n    },\n    {\n      \"id\": \"E1\",\n      \"file\": \"fixture-cache.pdf\",\n      \"page\": 1,\n      \"text\": \"Cache stores repeated query results in memory.\",\n      \"score\": 0.5\n    },\n    {\n      \"id\": \"E5\",\n      \"file\": \"fixture-vector.pdf\",\n      \"page\": 5,\n      \"text\": \"Vector search compares candidates against a query.\",\n      \"score\": 0.5\n    },\n    {\n      \"id\": \"E3\",\n      \"file\": \"fixture-embedding.pdf\",\n      \"page\": 3,\n      \"text\": \"Embedding converts text into a vector of numbers.\",\n      \"score\": 0.0\n    },\n    {\n      \"id\": \"E4\",\n      \"file\": \"fixture-evidence.pdf\",\n      \"page\": 4,\n      \"text\": \"Page references connect a passage to its original file.\",\n      \"score\": 0.0\n    }\n  ]\n}",
      "focus": null,
      "eventId": "step:85"
    },
    {
      "id": 86,
      "title": "Switch chat configuration without changing retrieval",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Switch chat configuration without changing retrieval",
      "mentor": [
        "Select API chat configuration with clearly fake settings while keeping the same corpus and local fixture embeddings. Compare the resulting evidence, scores and fingerprint with local mode."
      ],
      "check": "Which part changes when selecting API chat configuration?",
      "links": [
        85
      ],
      "command": "MODEL_BACKEND=api API_MODEL=fixture-model OPENAI_API_KEY=fixture-only uv run --locked local-retrieve --corpus fixtures/chunks.json --fixture \"index query\"",
      "output": "{\n  \"chat_backend\": \"api\",\n  \"embedding_id\": \"fixture:keywords-v1\",\n  \"dimension\": 8,\n  \"corpus_sha256\": \"9ca05f179cf5592cdaf9187821273dd8d5c716dfce1566a30410aa305c8cd822\",\n  \"hits\": [\n    {\n      \"id\": \"E8\",\n      \"file\": \"fixture-search.pdf\",\n      \"page\": 8,\n      \"text\": \"Index lookup narrows the query to relevant records.\",\n      \"score\": 1.0\n    },\n    {\n      \"id\": \"E2\",\n      \"file\": \"fixture-index.pdf\",\n      \"page\": 2,\n      \"text\": \"Index maps keys to fast lookup.\",\n      \"score\": 0.707107\n    },\n    {\n      \"id\": \"E1\",\n      \"file\": \"fixture-cache.pdf\",\n      \"page\": 1,\n      \"text\": \"Cache stores repeated query results in memory.\",\n      \"score\": 0.5\n    },\n    {\n      \"id\": \"E5\",\n      \"file\": \"fixture-vector.pdf\",\n      \"page\": 5,\n      \"text\": \"Vector search compares candidates against a query.\",\n      \"score\": 0.5\n    },\n    {\n      \"id\": \"E3\",\n      \"file\": \"fixture-embedding.pdf\",\n      \"page\": 3,\n      \"text\": \"Embedding converts text into a vector of numbers.\",\n      \"score\": 0.0\n    },\n    {\n      \"id\": \"E4\",\n      \"file\": \"fixture-evidence.pdf\",\n      \"page\": 4,\n      \"text\": \"Page references connect a passage to its original file.\",\n      \"score\": 0.0\n    }\n  ]\n}",
      "focus": null,
      "eventId": "step:86"
    },
    {
      "id": 87,
      "title": "Reject a blank query",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Reject a blank query",
      "mentor": [
        "A blank search cannot provide a useful evidence request. Send whitespace as the query and observe a controlled application error rather than interpreting empty text as evidence."
      ],
      "check": "What is the CLI exit status for a blank query?",
      "links": [
        86
      ],
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY uv run --locked local-retrieve --corpus fixtures/chunks.json --fixture \"   \"",
      "output": "Error [empty_query]: Query cannot be empty.",
      "focus": null,
      "eventId": "step:87"
    },
    {
      "id": 88,
      "title": "Reject a zero-norm synthetic query",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Reject a zero-norm synthetic query",
      "mentor": [
        "The synthetic fixture only counts its eight known terms. Try an unknown term to demonstrate explicit zero-vector rejection, not a claim about real semantic embedding models."
      ],
      "check": "Why reject a zero-norm query vector?",
      "links": [
        87
      ],
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY uv run --locked local-retrieve --corpus fixtures/chunks.json --fixture \"unseen\"",
      "output": "Error [invalid_vector]: Embedding norm must be finite and nonzero.",
      "focus": null,
      "eventId": "step:88"
    },
    {
      "id": 89,
      "title": "Reject a missing corpus file",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Reject a missing corpus file",
      "mentor": [
        "Retrieval needs a valid corpus before ranking. Provide a nonexistent file to demonstrate the controlled error boundary without printing internal exceptions or accepting fabricated evidence."
      ],
      "check": "Can an unreadable corpus produce verified evidence?",
      "links": [
        88
      ],
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY uv run --locked local-retrieve --corpus fixtures/absent.json --fixture \"index query\"",
      "output": "Error [invalid_corpus]: Cannot read the corpus JSON.",
      "focus": null,
      "eventId": "step:89"
    },
    {
      "id": 90,
      "title": "Run the automated retrieval contract tests",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Run the automated retrieval contract tests",
      "mentor": [
        "The CLI cases verified success and controlled failures. Run the complete suite, including real SDK wire contracts, metadata preservation and embedding compatibility, without a model server."
      ],
      "check": "Does passing the mock transport test prove model quality?",
      "links": [
        89
      ],
      "command": "uv run --locked pytest -q",
      "output": "16 passed (actual verified result; timing varies).",
      "focus": null,
      "eventId": "step:90"
    },
    {
      "id": 91,
      "title": "Optional: start Ollama locally",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Optional: start Ollama locally",
      "mentor": [
        "The synthetic pipeline and wire checks pass without Ollama. To obtain actual trained embeddings, start the local daemon separately on a machine where Ollama is installed."
      ],
      "check": "What does the local daemon provide?",
      "links": [
        90
      ],
      "command": "ollama serve",
      "output": "Expected only if Ollama is installed and not running: local daemon listens. Not executed.",
      "focus": null,
      "eventId": "step:91"
    },
    {
      "id": 92,
      "title": "Optional: obtain the local embedding model",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Optional: obtain the local embedding model",
      "mentor": [
        "The daemon needs the chosen embedding model installed before real retrieval. Download it only with consent and adequate disk space; this verification environment lacks the daemon."
      ],
      "check": "Is downloading weights the same as using a hosted inference API?",
      "links": [
        91
      ],
      "command": "ollama pull nomic-embed-text",
      "output": "Expected with consent, storage and network: model download or confirmation. Not executed.",
      "focus": null,
      "eventId": "step:92"
    },
    {
      "id": 93,
      "title": "Optional: use actual local embeddings",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Optional: use actual local embeddings",
      "mentor": [
        "Omit the fixture flag only when the actual daemon and model are ready. The same source records will be embedded locally; the fixture ranking is not promised."
      ],
      "check": "What must be repeated with the actual Day 02 corpus?",
      "links": [
        92
      ],
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY uv run --locked local-retrieve --corpus fixtures/chunks.json \"index query\"",
      "output": "Expected with a running daemon and model: six page-aware hits, ollama:nomic-embed-text identity and real dimension; ranking varies. Not verified against actual model.",
      "focus": null,
      "eventId": "step:93"
    }
  ],
  "result": {
    "id": 94,
    "title": "Your finished page-aware retrieval baseline",
    "description": "Observed installed CLI results with the real in-memory vector store and synthetic keyword embeddings. Actual Ollama SDK contracts are exercised over mock HTTP; actual model inference remains unverified.",
    "examples": [
      {
        "title": "Run the default local configuration",
        "url": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY uv run --locked local-retrieve --corpus fixtures/chunks.json --fixture \"index query\"",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\n  \"chat_backend\": \"local\",\n  \"embedding_id\": \"fixture:keywords-v1\",\n  \"dimension\": 8,\n  \"corpus_sha256\": \"9ca05f179cf5592cdaf9187821273dd8d5c716dfce1566a30410aa305c8cd822\",\n  \"hits\": [\n    {\n      \"id\": \"E8\",\n      \"file\": \"fixture-search.pdf\",\n      \"page\": 8,\n      \"text\": \"Index lookup narrows the query to relevant records.\",\n      \"score\": 1.0\n    },\n    {\n      \"id\": \"E2\",\n      \"file\": \"fixture-index.pdf\",\n      \"page\": 2,\n      \"text\": \"Index maps keys to fast lookup.\",\n      \"score\": 0.707107\n    },\n    {\n      \"id\": \"E1\",\n      \"file\": \"fixture-cache.pdf\",\n      \"page\": 1,\n      \"text\": \"Cache stores repeated query results in memory.\",\n      \"score\": 0.5\n    },\n    {\n      \"id\": \"E5\",\n      \"file\": \"fixture-vector.pdf\",\n      \"page\": 5,\n      \"text\": \"Vector search compares candidates against a query.\",\n      \"score\": 0.5\n    },\n    {\n      \"id\": \"E3\",\n      \"file\": \"fixture-embedding.pdf\",\n      \"page\": 3,\n      \"text\": \"Embedding converts text into a vector of numbers.\",\n      \"score\": 0.0\n    },\n    {\n      \"id\": \"E4\",\n      \"file\": \"fixture-evidence.pdf\",\n      \"page\": 4,\n      \"text\": \"Page references connect a passage to its original file.\",\n      \"score\": 0.0\n    }\n  ]\n}",
        "bodyLabel": "stdout",
        "step": 85
      },
      {
        "title": "Switch chat configuration without changing retrieval",
        "url": "MODEL_BACKEND=api API_MODEL=fixture-model OPENAI_API_KEY=fixture-only uv run --locked local-retrieve --corpus fixtures/chunks.json --fixture \"index query\"",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\n  \"chat_backend\": \"api\",\n  \"embedding_id\": \"fixture:keywords-v1\",\n  \"dimension\": 8,\n  \"corpus_sha256\": \"9ca05f179cf5592cdaf9187821273dd8d5c716dfce1566a30410aa305c8cd822\",\n  \"hits\": [\n    {\n      \"id\": \"E8\",\n      \"file\": \"fixture-search.pdf\",\n      \"page\": 8,\n      \"text\": \"Index lookup narrows the query to relevant records.\",\n      \"score\": 1.0\n    },\n    {\n      \"id\": \"E2\",\n      \"file\": \"fixture-index.pdf\",\n      \"page\": 2,\n      \"text\": \"Index maps keys to fast lookup.\",\n      \"score\": 0.707107\n    },\n    {\n      \"id\": \"E1\",\n      \"file\": \"fixture-cache.pdf\",\n      \"page\": 1,\n      \"text\": \"Cache stores repeated query results in memory.\",\n      \"score\": 0.5\n    },\n    {\n      \"id\": \"E5\",\n      \"file\": \"fixture-vector.pdf\",\n      \"page\": 5,\n      \"text\": \"Vector search compares candidates against a query.\",\n      \"score\": 0.5\n    },\n    {\n      \"id\": \"E3\",\n      \"file\": \"fixture-embedding.pdf\",\n      \"page\": 3,\n      \"text\": \"Embedding converts text into a vector of numbers.\",\n      \"score\": 0.0\n    },\n    {\n      \"id\": \"E4\",\n      \"file\": \"fixture-evidence.pdf\",\n      \"page\": 4,\n      \"text\": \"Page references connect a passage to its original file.\",\n      \"score\": 0.0\n    }\n  ]\n}",
        "bodyLabel": "stdout",
        "step": 86
      },
      {
        "title": "Reject a blank query",
        "url": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY uv run --locked local-retrieve --corpus fixtures/chunks.json --fixture \"   \"",
        "method": "CLI",
        "status": "Exit 1",
        "body": "Error [empty_query]: Query cannot be empty.",
        "bodyLabel": "stderr",
        "step": 87
      },
      {
        "title": "Reject a zero-norm synthetic query",
        "url": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY uv run --locked local-retrieve --corpus fixtures/chunks.json --fixture \"unseen\"",
        "method": "CLI",
        "status": "Exit 1",
        "body": "Error [invalid_vector]: Embedding norm must be finite and nonzero.",
        "bodyLabel": "stderr",
        "step": 88
      },
      {
        "title": "Reject a missing corpus file",
        "url": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY uv run --locked local-retrieve --corpus fixtures/absent.json --fixture \"index query\"",
        "method": "CLI",
        "status": "Exit 1",
        "body": "Error [invalid_corpus]: Cannot read the corpus JSON.",
        "bodyLabel": "stderr",
        "step": 89
      }
    ],
    "tests": {
      "command": "uv run --locked pytest -q",
      "total": 16,
      "failures": 0,
      "errors": 0,
      "result": "16 passed",
      "step": 90
    },
    "note": "The real Day 02 chunks, compatible index and comparison evaluation are not available for this run. The 30 synthetic labeled questions are checked for shape only, not measured quality. Zero-score hits are not proof of relevance. No chat model or external provider request was made."
  },
  "review": {
    "id": 95,
    "title": "Learning and confidence checklist",
    "description": "Check skills you can reproduce independently. This self-assessment is not proof of real semantic retrieval performance.",
    "items": [
      {
        "id": "chunk",
        "label": "I can validate stable source IDs, file, page and text.",
        "step": 20
      },
      {
        "id": "load",
        "label": "I can load page-aware JSON and reject invalid records.",
        "step": 24
      },
      {
        "id": "fixture",
        "label": "I can distinguish keyword fixture vectors from real embeddings.",
        "step": 38
      },
      {
        "id": "validation",
        "label": "I can reject malformed and zero-norm vectors.",
        "step": 42
      },
      {
        "id": "model",
        "label": "I can select local Ollama embeddings without calling chat.",
        "step": 46
      },
      {
        "id": "dimension",
        "label": "I can explain why dimension alone is not sufficient.",
        "step": 43
      },
      {
        "id": "index",
        "label": "I can build the actual in-memory vector store.",
        "step": 54
      },
      {
        "id": "hash",
        "label": "I can explain a corpus fingerprint.",
        "step": 52
      },
      {
        "id": "ranking",
        "label": "I can retrieve and inspect the six page-linked hits.",
        "step": 56
      },
      {
        "id": "backend",
        "label": "I can prove retrieval is independent of chat settings.",
        "step": 69
      },
      {
        "id": "mismatch",
        "label": "I can reject incompatible providers.",
        "step": 70
      },
      {
        "id": "wire",
        "label": "I can verify the SDK wire contract without a daemon.",
        "step": 75
      },
      {
        "id": "tests",
        "label": "I can run the locked test suite.",
        "step": 90
      },
      {
        "id": "limits",
        "label": "I can distinguish synthetic results from the pending real baseline.",
        "step": 93
      }
    ]
  }
};
