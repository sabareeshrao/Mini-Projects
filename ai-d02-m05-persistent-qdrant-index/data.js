globalThis.MINI_PROJECT = {
  "title": "Persistent Qdrant Document Index",
  "projectId": "ai-d02-m05-persistent-qdrant-index",
  "stack": [
    "Python 3.12",
    "uv",
    "LlamaIndex",
    "Qdrant",
    "BGE-small",
    "pytest",
    "Docker"
  ],
  "files": [
    ".gitignore",
    "pyproject.toml",
    "src/qdrant_document_index/__init__.py",
    "src/qdrant_document_index/index.py",
    "src/qdrant_document_index/cli.py",
    "tests/test_index.py",
    "scripts/service-cycle.sh"
  ],
  "intro": {
    "id": 0,
    "title": "Introduction — persist source embeddings instead of recomputing them",
    "phase": "Before you write code",
    "path": null,
    "snapshot": null,
    "highlight": [],
    "goal": "Persist actual embedded source chunks in Qdrant and verify the same evidence is accessible after reopening and service recreation.",
    "mentor": [
      "A RAG pipeline needs to retain vectors and source evidence between application runs. Reuse the previous page-aware chunker and pinned BGE encoder; convert embedded source chunks into real LlamaIndex TextNodes and upsert them into a persistent Qdrant collection. Save the model contract, inspect actual points, reopen and query the same database, refuse incompatible models, then verify the real Qdrant server through Docker volume recreation.",
      "Complete D02-M03, D02-M04 and D02-M19 in the same checkout. Python 3.12, uv 0.13.15, Bash/Git Bash and initial dependency/tokenizer caching; fixture needs no model weights. BGE needs the earlier pinned ONNX model download. Docker 28+ and curl are required for the real server exercise. Local disk Qdrant and BGE were executed here; all seven actual Docker service checks passed in GitHub Actions. The browser is an interactive static replay."
    ],
    "check": "Why persist embeddings rather than recompute all document vectors for each question?",
    "links": [],
    "command": null,
    "output": null,
    "overview": {
      "headline": "Persistent Qdrant Document Index",
      "description": "A RAG pipeline needs to retain vectors and source evidence between application runs. Reuse the previous page-aware chunker and pinned BGE encoder; convert embedded source chunks into real LlamaIndex TextNodes and upsert them into a persistent Qdrant collection. Save the model contract, inspect actual points, reopen and query the same database, refuse incompatible models, then verify the real Qdrant server through Docker volume recreation.",
      "flow": [
        {
          "label": "D02-M03 + D02-M04",
          "detail": "Original chunks with provenance and actual vectors"
        },
        {
          "label": "LlamaIndex TextNode",
          "detail": "Deterministic UUID, original hash, text and payload"
        },
        {
          "label": "Qdrant collection",
          "detail": "Named cosine vector + persistent model metadata"
        },
        {
          "label": "Reopen and inspect",
          "detail": "Exact count, sample point and same source lookup"
        }
      ],
      "examples": [
        {
          "request": "uv run --locked qdrant-index seed --fixture",
          "status": "Observed local Qdrant disk mode",
          "body": "{\n  \"upserted\": 3,\n  \"collection\": \"documents\",\n  \"schema\": \"d02-m05-v1\",\n  \"model_id\": \"fixture:geometry-v1\",\n  \"dimensions\": 3,\n  \"point_count\": 3,\n  \"sample\": {\n    \"point_id\": \"42179d54-8096-5532-92ab-2f24c44abaec\",\n    \"node_id\": \"db7c7dc81dbaa57935d0d800c33a2a8cfa0ed676d949a513acb1339600097ad2\",\n    \"file\": \"demo.pdf\",\n    \"page\": 1,\n    \"page_label\": \"1\",\n    \"start\": 0,\n    \"end\": 88,\n    \"model_id\": \"fixture:geometry-v1\"\n  }\n}"
        },
        {
          "request": "uv run --locked qdrant-index lookup --collection documents_bge --model-dir \"$model_dir\"",
          "status": "Observed real BGE CPU inference after reopen",
          "body": "{\n  \"point_id\": \"42179d54-8096-5532-92ab-2f24c44abaec\",\n  \"node_id\": \"db7c7dc81dbaa57935d0d800c33a2a8cfa0ed676d949a513acb1339600097ad2\",\n  \"file\": \"demo.pdf\",\n  \"page\": 1,\n  \"page_label\": \"1\",\n  \"start\": 0,\n  \"end\": 88,\n  \"text\": \"A database index lets a query locate matching records quickly without scanning each row.\",\n  \"score\": 0.7856618807480311\n}"
        }
      ],
      "prerequisites": "Complete D02-M03, D02-M04 and D02-M19 in the same checkout. Python 3.12, uv 0.13.15, Bash/Git Bash and initial dependency/tokenizer caching; fixture needs no model weights. BGE needs the earlier pinned ONNX model download. Docker 28+ and curl are required for the real server exercise. Local disk Qdrant and BGE were executed here; all seven actual Docker service checks passed in GitHub Actions. The browser is an interactive static replay.",
      "roadmap": [
        "Define a persisted model/schema contract and stable point identity.",
        "Adapt the original EmbeddedChunk to TextNode; preserve file, physical page, labels, span and text.",
        "Create or validate named cosine vectors and real Qdrant collection metadata.",
        "Upsert through LlamaIndex, inspect count and sample, and run a one-result persistence smoke lookup.",
        "Prove disk reopen, actual BGE inference, duplicate prevention and mismatched model refusal.",
        "Reuse M19 lifecycle for a pinned real Qdrant server, restart and recreate with the same volume."
      ],
      "concepts": [
        {
          "name": "Collection",
          "description": "Named vector database container; model contract stored in its metadata."
        },
        {
          "name": "Point",
          "description": "Database record: UUID, vector and source payload."
        },
        {
          "name": "Payload",
          "description": "Source fields such as original hash, file, physical page, text and offsets."
        },
        {
          "name": "Upsert",
          "description": "Insert or replace a record with the same ID."
        },
        {
          "name": "Model identity",
          "description": "Exact checkpoint and encoding policy, not merely vector dimensions."
        },
        {
          "name": "Disk versus server",
          "description": "Persistent local client directory versus real HTTP Qdrant container."
        }
      ],
      "metadata": [
        [
          "Difficulty",
          "Beginner · Day 02",
          "Vector database and persistence foundations."
        ],
        [
          "Programming language",
          "Python 3.12",
          "Typed source records and database API."
        ],
        [
          "Dependency manager",
          "uv 0.13.15",
          "Locked editable upstream packages."
        ],
        [
          "LlamaIndex",
          "Core 0.14.26 / Qdrant adapter 0.11.0",
          "Actual TextNode and QdrantVectorStore writes and queries."
        ],
        [
          "Vector database",
          "Qdrant client 1.16.2 / server 1.16.3",
          "Persist model metadata and actual vectors."
        ],
        [
          "Embedding",
          "D02-M04 fixed geometry or pinned BGE-small",
          "Reuse exact encoder identity and vector dimensions."
        ],
        [
          "Testing",
          "pytest 8.3.5 + service assertions",
          "17 real disk-mode cases and 7 actual service checkpoints."
        ],
        [
          "Infrastructure",
          "Local disk or Docker named volume",
          "Loopback-only HTTP Qdrant and persistent data."
        ]
      ]
    }
  },
  "steps": [
    {
      "id": 1,
      "title": "Locate the repository",
      "phase": "Set up the index package",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Locate the repository",
      "mentor": [
        "Start beside the existing chunker, local embedding and Docker lifecycle projects. We will import their actual reusable interfaces and use Qdrant to persist the resulting source vectors."
      ],
      "check": "Why keep earlier projects in one checkout?",
      "links": [],
      "command": "pwd",
      "output": "Expected: the Mini-Projects checkout.",
      "focus": null,
      "eventId": "step:1"
    },
    {
      "id": 2,
      "title": "Create a new index project",
      "phase": "Set up the index package",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create a new index project",
      "mentor": [
        "Create an independent package directory for the vector index. The previous embeddings project remains reusable without any storage dependencies, and the new index can be tested separately."
      ],
      "check": "What is the separation between embedding and indexing?",
      "links": [],
      "command": "mkdir -p ai-d02-m05-persistent-qdrant-index/project",
      "output": "Expected: directory created.",
      "focus": null,
      "eventId": "step:2"
    },
    {
      "id": 3,
      "title": "Enter the index directory",
      "phase": "Set up the index package",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Enter the index directory",
      "mentor": [
        "Enter the new project before creating files or installing dependencies. Keeping commands relative to this location ensures local data and dependencies belong to the intended exercise."
      ],
      "check": "Where do subsequent relative paths resolve?",
      "links": [],
      "command": "cd ai-d02-m05-persistent-qdrant-index/project",
      "output": "Expected: inside the index project.",
      "focus": null,
      "eventId": "step:3"
    },
    {
      "id": 4,
      "title": "Verify the Python version",
      "phase": "Set up the index package",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Verify the Python version",
      "mentor": [
        "The previous chunker and encoder require Python 3.12. Confirm the interpreter before installing the shared packages, client library and the LlamaIndex adapter into one compatible environment."
      ],
      "check": "Which Python minor version is supported?",
      "links": [],
      "command": "python --version",
      "output": "Observed: Python 3.12.16.",
      "focus": null,
      "eventId": "step:4"
    },
    {
      "id": 5,
      "title": "Verify uv",
      "phase": "Set up the index package",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Verify uv",
      "mentor": [
        "Use the same dependency manager as the prior lessons. Its lockfile records the exact dependency resolution, including the existing local projects and the new Qdrant client."
      ],
      "check": "What is the purpose of uv.lock?",
      "links": [],
      "command": "uv --version",
      "output": "Observed: uv 0.13.15.",
      "focus": null,
      "eventId": "step:5"
    },
    {
      "id": 6,
      "title": "Create src/qdrant_document_index",
      "phase": "Set up the index package",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create src/qdrant_document_index",
      "mentor": [
        "Create src/qdrant_document_index for the stable collection and CLI interfaces. The replay makes each folder and empty file appear as it is introduced, keeping the project tree synchronized with the source."
      ],
      "check": "What belongs in src/qdrant_document_index?",
      "links": [],
      "command": "mkdir -p src/qdrant_document_index",
      "output": "Expected: directory created.",
      "focus": null,
      "eventId": "step:6"
    },
    {
      "id": 7,
      "title": "Create tests",
      "phase": "Set up the index package",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create tests",
      "mentor": [
        "Create tests for the persistence and compatibility regression tests. The replay makes each folder and empty file appear as it is introduced, keeping the project tree synchronized with the source."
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
      "title": "Create scripts",
      "phase": "Set up the index package",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create scripts",
      "mentor": [
        "Create scripts for the actual local Qdrant service lifecycle. The replay makes each folder and empty file appear as it is introduced, keeping the project tree synchronized with the source."
      ],
      "check": "What belongs in scripts?",
      "links": [],
      "command": "mkdir -p scripts",
      "output": "Expected: directory created.",
      "focus": null,
      "eventId": "step:8"
    },
    {
      "id": 9,
      "title": "Create .gitignore",
      "phase": "Set up the index package",
      "path": ".gitignore",
      "snapshot": "",
      "highlight": [],
      "goal": "Create .gitignore",
      "mentor": [
        "Create the empty .gitignore file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible."
      ],
      "check": "Why create .gitignore before its first edit?",
      "links": [],
      "command": "touch .gitignore",
      "output": "Expected: empty .gitignore created.",
      "focus": null,
      "eventId": "file:.gitignore"
    },
    {
      "id": 10,
      "title": "Exclude generated data and environments",
      "phase": "Set up the index package",
      "path": ".gitignore",
      "snapshot": "__pycache__/\n.venv/\n.qdrant-index/\n.pytest_cache/\n",
      "highlight": [
        [
          1,
          4
        ]
      ],
      "goal": "Exclude generated data and environments",
      "mentor": [
        "The index stores persistent files on disk, but those files are not authored application source. Exclude local databases, Python caches and the dependency environment from version control."
      ],
      "check": "Why exclude .qdrant-index from Git?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:10"
    },
    {
      "id": 11,
      "title": "Create pyproject.toml",
      "phase": "Set up the index package",
      "path": "pyproject.toml",
      "snapshot": "",
      "highlight": [],
      "goal": "Create pyproject.toml",
      "mentor": [
        "Create the empty pyproject.toml file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible."
      ],
      "check": "Why create pyproject.toml before its first edit?",
      "links": [],
      "command": "touch pyproject.toml",
      "output": "Expected: empty pyproject.toml created.",
      "focus": null,
      "eventId": "file:pyproject.toml"
    },
    {
      "id": 12,
      "title": "Define the new Python distribution",
      "phase": "Set up the index package",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"qdrant-document-index\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\n",
      "highlight": [
        [
          1,
          8
        ]
      ],
      "goal": "Define the new Python distribution",
      "mentor": [
        "Declare a distinct installable Python package for the indexing layer. The same build backend and compatible interpreter as the previous projects keep sibling dependency resolution straightforward."
      ],
      "check": "What is the index distribution name?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:12"
    },
    {
      "id": 13,
      "title": "Pin the real embedding, LlamaIndex adapter and Qdrant client",
      "phase": "Set up the index package",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"qdrant-document-index\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"local-text-embedding==0.1.0\",\n    \"llama-index-vector-stores-qdrant==0.11.0\",\n    \"qdrant-client==1.16.2\",\n]\n",
      "highlight": [
        [
          9,
          13
        ]
      ],
      "goal": "Pin the real embedding, LlamaIndex adapter and Qdrant client",
      "mentor": [
        "The package needs the actual previous embeddings and the database adapter. Pin the Qdrant client compatible with collection metadata and the LlamaIndex vector store that writes TextNodes."
      ],
      "check": "Which library writes LlamaIndex TextNodes to Qdrant?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:13"
    },
    {
      "id": 14,
      "title": "Expose a command and discover source modules",
      "phase": "Set up the index package",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"qdrant-document-index\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"local-text-embedding==0.1.0\",\n    \"llama-index-vector-stores-qdrant==0.11.0\",\n    \"qdrant-client==1.16.2\",\n]\n\n[project.scripts]\nqdrant-index = \"qdrant_document_index.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n",
      "highlight": [
        [
          15,
          19
        ]
      ],
      "goal": "Expose a command and discover source modules",
      "mentor": [
        "Declaring dependencies is not enough to make a learner-facing command. Add an installed console script and tell setuptools where the new Python modules will be authored."
      ],
      "check": "Which function does qdrant-index call?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:14"
    },
    {
      "id": 15,
      "title": "Link all original sibling dependencies and pytest",
      "phase": "Set up the index package",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"qdrant-document-index\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"local-text-embedding==0.1.0\",\n    \"llama-index-vector-stores-qdrant==0.11.0\",\n    \"qdrant-client==1.16.2\",\n]\n\n[project.scripts]\nqdrant-index = \"qdrant_document_index.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.uv.sources]\nlocal-text-embedding = { path = \"../../ai-d02-m04-local-text-embedding/project\", editable = true }\ndocument-chunker = { path = \"../../ai-d02-m03-token-based-document-chunker/project\", editable = true }\npage-aware-ingestion = { path = \"../../ai-d02-m02-page-aware-pdf-ingestion/project\", editable = true }\ncorpus-benchmark = { path = \"../../ai-d02-m01-document-corpus/project\", editable = true }\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]\n",
      "highlight": [
        [
          21,
          28
        ]
      ],
      "goal": "Link all original sibling dependencies and pytest",
      "mentor": [
        "The actual embedding package depends on chunking, ingestion and corpus records. Resolve those exact local sibling paths and add pytest, avoiding disconnected copies of the earlier code."
      ],
      "check": "Why include the transitive sibling source mappings?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:15"
    },
    {
      "id": 16,
      "title": "Create src/qdrant_document_index/__init__.py",
      "phase": "Set up the index package",
      "path": "src/qdrant_document_index/__init__.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create src/qdrant_document_index/__init__.py",
      "mentor": [
        "Create the empty src/qdrant_document_index/__init__.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible."
      ],
      "check": "Why create src/qdrant_document_index/__init__.py before its first edit?",
      "links": [],
      "command": "touch src/qdrant_document_index/__init__.py",
      "output": "Expected: empty src/qdrant_document_index/__init__.py created.",
      "focus": null,
      "eventId": "file:src/qdrant_document_index/__init__.py"
    },
    {
      "id": 17,
      "title": "Publish the index interface version",
      "phase": "Set up the index package",
      "path": "src/qdrant_document_index/__init__.py",
      "snapshot": "__version__ = \"0.1.0\"\n",
      "highlight": [
        [
          1,
          1
        ]
      ],
      "goal": "Publish the index interface version",
      "mentor": [
        "The package definition is ready. Introduce its importable version so later retrieval lessons can identify the index implementation while keeping model and collection schema identities separate from package version."
      ],
      "check": "Is the package version the same as the model identity?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:17"
    },
    {
      "id": 18,
      "title": "Install the locked environment",
      "phase": "Set up the index package",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Install the locked environment",
      "mentor": [
        "Install the provided lockfile using copy mode so shared tokenizer resources are independent files. We can now use LlamaIndex and Qdrant with the exact earlier embedding contracts."
      ],
      "check": "Why use copy mode?",
      "links": [],
      "command": "uv sync --locked --python 3.12 --link-mode copy",
      "output": "Observed: dependencies installed, including Qdrant client 1.16.2, LlamaIndex adapter 0.11.0 and actual siblings.",
      "focus": null,
      "eventId": "step:18"
    },
    {
      "id": 19,
      "title": "Create src/qdrant_document_index/index.py",
      "phase": "Define the collection and source contract",
      "path": "src/qdrant_document_index/index.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create src/qdrant_document_index/index.py",
      "mentor": [
        "Create the empty src/qdrant_document_index/index.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible."
      ],
      "check": "Why create src/qdrant_document_index/index.py before its first edit?",
      "links": [],
      "command": "touch src/qdrant_document_index/index.py",
      "output": "Expected: empty src/qdrant_document_index/index.py created.",
      "focus": null,
      "eventId": "file:src/qdrant_document_index/index.py"
    },
    {
      "id": 20,
      "title": "Import the actual vector database interfaces",
      "phase": "Define the collection and source contract",
      "path": "src/qdrant_document_index/index.py",
      "snapshot": "from dataclasses import asdict, dataclass\nfrom uuid import NAMESPACE_URL, uuid5\n\nfrom llama_index.core.schema import TextNode\nfrom llama_index.core.vector_stores.types import VectorStoreQuery\nfrom llama_index.vector_stores.qdrant import QdrantVectorStore\nfrom qdrant_client import QdrantClient, models\n",
      "highlight": [
        [
          1,
          7
        ]
      ],
      "goal": "Import the actual vector database interfaces",
      "mentor": [
        "Begin the indexing module with the real LlamaIndex node and query contracts, Qdrant client, and UUID tools. These imports will connect our existing chunk vectors to persistent points."
      ],
      "check": "What is a Qdrant point?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:20"
    },
    {
      "id": 21,
      "title": "Reuse the previous typed embeddings and name the storage schema",
      "phase": "Define the collection and source contract",
      "path": "src/qdrant_document_index/index.py",
      "snapshot": "from dataclasses import asdict, dataclass\nfrom uuid import NAMESPACE_URL, uuid5\n\nfrom llama_index.core.schema import TextNode\nfrom llama_index.core.vector_stores.types import VectorStoreQuery\nfrom llama_index.vector_stores.qdrant import QdrantVectorStore\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.records import EmbeddedChunk, Embedding\nfrom local_text_embedding.similarity import unit\n\nDENSE = \"text-dense\"\nSCHEMA = \"d02-m05-v1\"\n",
      "highlight": [
        [
          9,
          13
        ]
      ],
      "goal": "Reuse the previous typed embeddings and name the storage schema",
      "mentor": [
        "The database must store embeddings from the actual prior package, not a new vector definition. Name one dense vector and a collection schema version for compatibility checks."
      ],
      "check": "What is a named dense vector?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:21"
    },
    {
      "id": 22,
      "title": "Validate a collection model contract",
      "phase": "Define the collection and source contract",
      "path": "src/qdrant_document_index/index.py",
      "snapshot": "from dataclasses import asdict, dataclass\nfrom uuid import NAMESPACE_URL, uuid5\n\nfrom llama_index.core.schema import TextNode\nfrom llama_index.core.vector_stores.types import VectorStoreQuery\nfrom llama_index.vector_stores.qdrant import QdrantVectorStore\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.records import EmbeddedChunk, Embedding\nfrom local_text_embedding.similarity import unit\n\nDENSE = \"text-dense\"\nSCHEMA = \"d02-m05-v1\"\n\n\n@dataclass(frozen=True)\nclass Contract:\n    model_id: str\n    dimensions: int\n\n    def __post_init__(self):\n        if not isinstance(self.model_id, str) or not self.model_id.strip():\n            raise ValueError(\"Model identity must not be empty.\")\n        if type(self.dimensions) is not int or self.dimensions < 1:\n",
      "highlight": [
        [
          16,
          24
        ]
      ],
      "goal": "Validate a collection model contract",
      "mentor": [
        "The encoding space must be explicit before any collection exists. Define an immutable contract that rejects missing model identities and requires a positive integer number of vector dimensions."
      ],
      "check": "Why is model identity needed even for equal dimensions?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:22"
    },
    {
      "id": 23,
      "title": "Expose persisted collection identity metadata",
      "phase": "Define the collection and source contract",
      "path": "src/qdrant_document_index/index.py",
      "snapshot": "from dataclasses import asdict, dataclass\nfrom uuid import NAMESPACE_URL, uuid5\n\nfrom llama_index.core.schema import TextNode\nfrom llama_index.core.vector_stores.types import VectorStoreQuery\nfrom llama_index.vector_stores.qdrant import QdrantVectorStore\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.records import EmbeddedChunk, Embedding\nfrom local_text_embedding.similarity import unit\n\nDENSE = \"text-dense\"\nSCHEMA = \"d02-m05-v1\"\n\n\n@dataclass(frozen=True)\nclass Contract:\n    model_id: str\n    dimensions: int\n\n    def __post_init__(self):\n        if not isinstance(self.model_id, str) or not self.model_id.strip():\n            raise ValueError(\"Model identity must not be empty.\")\n        if type(self.dimensions) is not int or self.dimensions < 1:\n            raise ValueError(\"Dimensions must be a positive integer.\")\n\n    def metadata(self) -> dict:\n        return {\"schema\": SCHEMA, \"model_id\": self.model_id, \"dimensions\": self.dimensions}\n",
      "highlight": [
        [
          25,
          28
        ]
      ],
      "goal": "Expose persisted collection identity metadata",
      "mentor": [
        "The contract fields now have validation rules. Complete the dimension failure and return a metadata dictionary containing the schema, full embedding model identity and expected vector length."
      ],
      "check": "Where is this contract saved when creating a collection?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:23"
    },
    {
      "id": 24,
      "title": "Reject incompatible vectors before normalization",
      "phase": "Define the collection and source contract",
      "path": "src/qdrant_document_index/index.py",
      "snapshot": "from dataclasses import asdict, dataclass\nfrom uuid import NAMESPACE_URL, uuid5\n\nfrom llama_index.core.schema import TextNode\nfrom llama_index.core.vector_stores.types import VectorStoreQuery\nfrom llama_index.vector_stores.qdrant import QdrantVectorStore\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.records import EmbeddedChunk, Embedding\nfrom local_text_embedding.similarity import unit\n\nDENSE = \"text-dense\"\nSCHEMA = \"d02-m05-v1\"\n\n\n@dataclass(frozen=True)\nclass Contract:\n    model_id: str\n    dimensions: int\n\n    def __post_init__(self):\n        if not isinstance(self.model_id, str) or not self.model_id.strip():\n            raise ValueError(\"Model identity must not be empty.\")\n        if type(self.dimensions) is not int or self.dimensions < 1:\n            raise ValueError(\"Dimensions must be a positive integer.\")\n\n    def metadata(self) -> dict:\n        return {\"schema\": SCHEMA, \"model_id\": self.model_id, \"dimensions\": self.dimensions}\n\n    def vector(self, embedding: Embedding) -> list[float]:\n        if embedding.model_id != self.model_id:\n            raise ValueError(\"Embedding model identity mismatch.\")\n        if embedding.dimensions != self.dimensions:\n            raise ValueError(\"Embedding dimension mismatch.\")\n        return list(unit(embedding.values))\n",
      "highlight": [
        [
          30,
          35
        ]
      ],
      "goal": "Reject incompatible vectors before normalization",
      "mentor": [
        "The metadata describes an allowed vector space. Check each actual embedding against its full model identity and vector length, then normalize through the verified previous lesson helper."
      ],
      "check": "Why call the previous unit function?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:24"
    },
    {
      "id": 25,
      "title": "Derive deterministic Qdrant point UUIDs",
      "phase": "Define the collection and source contract",
      "path": "src/qdrant_document_index/index.py",
      "snapshot": "from dataclasses import asdict, dataclass\nfrom uuid import NAMESPACE_URL, uuid5\n\nfrom llama_index.core.schema import TextNode\nfrom llama_index.core.vector_stores.types import VectorStoreQuery\nfrom llama_index.vector_stores.qdrant import QdrantVectorStore\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.records import EmbeddedChunk, Embedding\nfrom local_text_embedding.similarity import unit\n\nDENSE = \"text-dense\"\nSCHEMA = \"d02-m05-v1\"\n\n\n@dataclass(frozen=True)\nclass Contract:\n    model_id: str\n    dimensions: int\n\n    def __post_init__(self):\n        if not isinstance(self.model_id, str) or not self.model_id.strip():\n            raise ValueError(\"Model identity must not be empty.\")\n        if type(self.dimensions) is not int or self.dimensions < 1:\n            raise ValueError(\"Dimensions must be a positive integer.\")\n\n    def metadata(self) -> dict:\n        return {\"schema\": SCHEMA, \"model_id\": self.model_id, \"dimensions\": self.dimensions}\n\n    def vector(self, embedding: Embedding) -> list[float]:\n        if embedding.model_id != self.model_id:\n            raise ValueError(\"Embedding model identity mismatch.\")\n        if embedding.dimensions != self.dimensions:\n            raise ValueError(\"Embedding dimension mismatch.\")\n        return list(unit(embedding.values))\n\n\ndef point_id(node_id: str) -> str:\n    if len(node_id) != 64 or any(c not in \"0123456789abcdef\" for c in node_id):\n        raise ValueError(\"Expected a stable SHA-256 chunk ID.\")\n    return str(uuid5(NAMESPACE_URL, \"gradstudio:d02-m05:\" + node_id))\n",
      "highlight": [
        [
          38,
          41
        ]
      ],
      "goal": "Derive deterministic Qdrant point UUIDs",
      "mentor": [
        "The existing chunk IDs are stable SHA-256 text hashes, but Qdrant expects UUIDs or unsigned integers. Validate the hash and derive a deterministic UUID from the full source ID."
      ],
      "check": "Why not generate random UUIDs for ingestion?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:25"
    },
    {
      "id": 26,
      "title": "Validate the original chunk location and span",
      "phase": "Define the collection and source contract",
      "path": "src/qdrant_document_index/index.py",
      "snapshot": "from dataclasses import asdict, dataclass\nfrom uuid import NAMESPACE_URL, uuid5\n\nfrom llama_index.core.schema import TextNode\nfrom llama_index.core.vector_stores.types import VectorStoreQuery\nfrom llama_index.vector_stores.qdrant import QdrantVectorStore\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.records import EmbeddedChunk, Embedding\nfrom local_text_embedding.similarity import unit\n\nDENSE = \"text-dense\"\nSCHEMA = \"d02-m05-v1\"\n\n\n@dataclass(frozen=True)\nclass Contract:\n    model_id: str\n    dimensions: int\n\n    def __post_init__(self):\n        if not isinstance(self.model_id, str) or not self.model_id.strip():\n            raise ValueError(\"Model identity must not be empty.\")\n        if type(self.dimensions) is not int or self.dimensions < 1:\n            raise ValueError(\"Dimensions must be a positive integer.\")\n\n    def metadata(self) -> dict:\n        return {\"schema\": SCHEMA, \"model_id\": self.model_id, \"dimensions\": self.dimensions}\n\n    def vector(self, embedding: Embedding) -> list[float]:\n        if embedding.model_id != self.model_id:\n            raise ValueError(\"Embedding model identity mismatch.\")\n        if embedding.dimensions != self.dimensions:\n            raise ValueError(\"Embedding dimension mismatch.\")\n        return list(unit(embedding.values))\n\n\ndef point_id(node_id: str) -> str:\n    if len(node_id) != 64 or any(c not in \"0123456789abcdef\" for c in node_id):\n        raise ValueError(\"Expected a stable SHA-256 chunk ID.\")\n    return str(uuid5(NAMESPACE_URL, \"gradstudio:d02-m05:\" + node_id))\n\n\ndef to_node(item: EmbeddedChunk, contract: Contract) -> TextNode:\n    chunk = item.chunk\n    if not chunk.file or chunk.page < 1 or not chunk.text.strip():\n        raise ValueError(\"Invalid source chunk provenance.\")\n    if chunk.start < 0 or chunk.end - chunk.start != len(chunk.text):\n        raise ValueError(\"Invalid source chunk offsets.\")\n",
      "highlight": [
        [
          44,
          49
        ]
      ],
      "goal": "Validate the original chunk location and span",
      "mentor": [
        "A vector without its source location is insufficient for cited RAG. Require a valid physical page, nonempty text and consistent character offsets before converting the embedded chunk."
      ],
      "check": "What does the page field represent?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:26"
    },
    {
      "id": 27,
      "title": "Preserve source metadata in a real TextNode",
      "phase": "Define the collection and source contract",
      "path": "src/qdrant_document_index/index.py",
      "snapshot": "from dataclasses import asdict, dataclass\nfrom uuid import NAMESPACE_URL, uuid5\n\nfrom llama_index.core.schema import TextNode\nfrom llama_index.core.vector_stores.types import VectorStoreQuery\nfrom llama_index.vector_stores.qdrant import QdrantVectorStore\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.records import EmbeddedChunk, Embedding\nfrom local_text_embedding.similarity import unit\n\nDENSE = \"text-dense\"\nSCHEMA = \"d02-m05-v1\"\n\n\n@dataclass(frozen=True)\nclass Contract:\n    model_id: str\n    dimensions: int\n\n    def __post_init__(self):\n        if not isinstance(self.model_id, str) or not self.model_id.strip():\n            raise ValueError(\"Model identity must not be empty.\")\n        if type(self.dimensions) is not int or self.dimensions < 1:\n            raise ValueError(\"Dimensions must be a positive integer.\")\n\n    def metadata(self) -> dict:\n        return {\"schema\": SCHEMA, \"model_id\": self.model_id, \"dimensions\": self.dimensions}\n\n    def vector(self, embedding: Embedding) -> list[float]:\n        if embedding.model_id != self.model_id:\n            raise ValueError(\"Embedding model identity mismatch.\")\n        if embedding.dimensions != self.dimensions:\n            raise ValueError(\"Embedding dimension mismatch.\")\n        return list(unit(embedding.values))\n\n\ndef point_id(node_id: str) -> str:\n    if len(node_id) != 64 or any(c not in \"0123456789abcdef\" for c in node_id):\n        raise ValueError(\"Expected a stable SHA-256 chunk ID.\")\n    return str(uuid5(NAMESPACE_URL, \"gradstudio:d02-m05:\" + node_id))\n\n\ndef to_node(item: EmbeddedChunk, contract: Contract) -> TextNode:\n    chunk = item.chunk\n    if not chunk.file or chunk.page < 1 or not chunk.text.strip():\n        raise ValueError(\"Invalid source chunk provenance.\")\n    if chunk.start < 0 or chunk.end - chunk.start != len(chunk.text):\n        raise ValueError(\"Invalid source chunk offsets.\")\n    metadata = asdict(chunk)\n    text = metadata.pop(\"text\")\n    metadata[\"model_id\"] = contract.model_id\n    return TextNode(id_=point_id(chunk.node_id), text=text, metadata=metadata,\n                    embedding=contract.vector(item.embedding))\n",
      "highlight": [
        [
          50,
          54
        ]
      ],
      "goal": "Preserve source metadata in a real TextNode",
      "mentor": [
        "The chunk has passed provenance validation. Keep all existing scalar fields as payload metadata, preserve the original text separately, and give LlamaIndex a validated vector and stable UUID."
      ],
      "check": "Which two IDs are preserved?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:27"
    },
    {
      "id": 28,
      "title": "Define an immutable source-aware lookup result",
      "phase": "Define the collection and source contract",
      "path": "src/qdrant_document_index/index.py",
      "snapshot": "from dataclasses import asdict, dataclass\nfrom uuid import NAMESPACE_URL, uuid5\n\nfrom llama_index.core.schema import TextNode\nfrom llama_index.core.vector_stores.types import VectorStoreQuery\nfrom llama_index.vector_stores.qdrant import QdrantVectorStore\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.records import EmbeddedChunk, Embedding\nfrom local_text_embedding.similarity import unit\n\nDENSE = \"text-dense\"\nSCHEMA = \"d02-m05-v1\"\n\n\n@dataclass(frozen=True)\nclass Contract:\n    model_id: str\n    dimensions: int\n\n    def __post_init__(self):\n        if not isinstance(self.model_id, str) or not self.model_id.strip():\n            raise ValueError(\"Model identity must not be empty.\")\n        if type(self.dimensions) is not int or self.dimensions < 1:\n            raise ValueError(\"Dimensions must be a positive integer.\")\n\n    def metadata(self) -> dict:\n        return {\"schema\": SCHEMA, \"model_id\": self.model_id, \"dimensions\": self.dimensions}\n\n    def vector(self, embedding: Embedding) -> list[float]:\n        if embedding.model_id != self.model_id:\n            raise ValueError(\"Embedding model identity mismatch.\")\n        if embedding.dimensions != self.dimensions:\n            raise ValueError(\"Embedding dimension mismatch.\")\n        return list(unit(embedding.values))\n\n\ndef point_id(node_id: str) -> str:\n    if len(node_id) != 64 or any(c not in \"0123456789abcdef\" for c in node_id):\n        raise ValueError(\"Expected a stable SHA-256 chunk ID.\")\n    return str(uuid5(NAMESPACE_URL, \"gradstudio:d02-m05:\" + node_id))\n\n\ndef to_node(item: EmbeddedChunk, contract: Contract) -> TextNode:\n    chunk = item.chunk\n    if not chunk.file or chunk.page < 1 or not chunk.text.strip():\n        raise ValueError(\"Invalid source chunk provenance.\")\n    if chunk.start < 0 or chunk.end - chunk.start != len(chunk.text):\n        raise ValueError(\"Invalid source chunk offsets.\")\n    metadata = asdict(chunk)\n    text = metadata.pop(\"text\")\n    metadata[\"model_id\"] = contract.model_id\n    return TextNode(id_=point_id(chunk.node_id), text=text, metadata=metadata,\n                    embedding=contract.vector(item.embedding))\n\n\n@dataclass(frozen=True)\nclass Hit:\n    point_id: str\n    node_id: str\n    file: str\n    page: int\n    page_label: str\n    start: int\n",
      "highlight": [
        [
          57,
          64
        ]
      ],
      "goal": "Define an immutable source-aware lookup result",
      "mentor": [
        "The stored point will later be queried by the encoder. Define a typed result that retains its two identities, source file, physical page label and character start offset."
      ],
      "check": "Why retain both physical page and page label?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:28"
    },
    {
      "id": 29,
      "title": "Complete the result with exact text and cosine score",
      "phase": "Define the collection and source contract",
      "path": "src/qdrant_document_index/index.py",
      "snapshot": "from dataclasses import asdict, dataclass\nfrom uuid import NAMESPACE_URL, uuid5\n\nfrom llama_index.core.schema import TextNode\nfrom llama_index.core.vector_stores.types import VectorStoreQuery\nfrom llama_index.vector_stores.qdrant import QdrantVectorStore\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.records import EmbeddedChunk, Embedding\nfrom local_text_embedding.similarity import unit\n\nDENSE = \"text-dense\"\nSCHEMA = \"d02-m05-v1\"\n\n\n@dataclass(frozen=True)\nclass Contract:\n    model_id: str\n    dimensions: int\n\n    def __post_init__(self):\n        if not isinstance(self.model_id, str) or not self.model_id.strip():\n            raise ValueError(\"Model identity must not be empty.\")\n        if type(self.dimensions) is not int or self.dimensions < 1:\n            raise ValueError(\"Dimensions must be a positive integer.\")\n\n    def metadata(self) -> dict:\n        return {\"schema\": SCHEMA, \"model_id\": self.model_id, \"dimensions\": self.dimensions}\n\n    def vector(self, embedding: Embedding) -> list[float]:\n        if embedding.model_id != self.model_id:\n            raise ValueError(\"Embedding model identity mismatch.\")\n        if embedding.dimensions != self.dimensions:\n            raise ValueError(\"Embedding dimension mismatch.\")\n        return list(unit(embedding.values))\n\n\ndef point_id(node_id: str) -> str:\n    if len(node_id) != 64 or any(c not in \"0123456789abcdef\" for c in node_id):\n        raise ValueError(\"Expected a stable SHA-256 chunk ID.\")\n    return str(uuid5(NAMESPACE_URL, \"gradstudio:d02-m05:\" + node_id))\n\n\ndef to_node(item: EmbeddedChunk, contract: Contract) -> TextNode:\n    chunk = item.chunk\n    if not chunk.file or chunk.page < 1 or not chunk.text.strip():\n        raise ValueError(\"Invalid source chunk provenance.\")\n    if chunk.start < 0 or chunk.end - chunk.start != len(chunk.text):\n        raise ValueError(\"Invalid source chunk offsets.\")\n    metadata = asdict(chunk)\n    text = metadata.pop(\"text\")\n    metadata[\"model_id\"] = contract.model_id\n    return TextNode(id_=point_id(chunk.node_id), text=text, metadata=metadata,\n                    embedding=contract.vector(item.embedding))\n\n\n@dataclass(frozen=True)\nclass Hit:\n    point_id: str\n    node_id: str\n    file: str\n    page: int\n    page_label: str\n    start: int\n    end: int\n    text: str\n    score: float\n",
      "highlight": [
        [
          65,
          67
        ]
      ],
      "goal": "Complete the result with exact text and cosine score",
      "mentor": [
        "The typed hit already identifies the source. Complete its provenance with the end offset and exact chunk text, then attach the database similarity value rather than a generated answer."
      ],
      "check": "Is the similarity score a probability?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:29"
    },
    {
      "id": 30,
      "title": "Open an existing collection or require explicit seeding",
      "phase": "Persist and inspect real Qdrant points",
      "path": "src/qdrant_document_index/index.py",
      "snapshot": "from dataclasses import asdict, dataclass\nfrom uuid import NAMESPACE_URL, uuid5\n\nfrom llama_index.core.schema import TextNode\nfrom llama_index.core.vector_stores.types import VectorStoreQuery\nfrom llama_index.vector_stores.qdrant import QdrantVectorStore\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.records import EmbeddedChunk, Embedding\nfrom local_text_embedding.similarity import unit\n\nDENSE = \"text-dense\"\nSCHEMA = \"d02-m05-v1\"\n\n\n@dataclass(frozen=True)\nclass Contract:\n    model_id: str\n    dimensions: int\n\n    def __post_init__(self):\n        if not isinstance(self.model_id, str) or not self.model_id.strip():\n            raise ValueError(\"Model identity must not be empty.\")\n        if type(self.dimensions) is not int or self.dimensions < 1:\n            raise ValueError(\"Dimensions must be a positive integer.\")\n\n    def metadata(self) -> dict:\n        return {\"schema\": SCHEMA, \"model_id\": self.model_id, \"dimensions\": self.dimensions}\n\n    def vector(self, embedding: Embedding) -> list[float]:\n        if embedding.model_id != self.model_id:\n            raise ValueError(\"Embedding model identity mismatch.\")\n        if embedding.dimensions != self.dimensions:\n            raise ValueError(\"Embedding dimension mismatch.\")\n        return list(unit(embedding.values))\n\n\ndef point_id(node_id: str) -> str:\n    if len(node_id) != 64 or any(c not in \"0123456789abcdef\" for c in node_id):\n        raise ValueError(\"Expected a stable SHA-256 chunk ID.\")\n    return str(uuid5(NAMESPACE_URL, \"gradstudio:d02-m05:\" + node_id))\n\n\ndef to_node(item: EmbeddedChunk, contract: Contract) -> TextNode:\n    chunk = item.chunk\n    if not chunk.file or chunk.page < 1 or not chunk.text.strip():\n        raise ValueError(\"Invalid source chunk provenance.\")\n    if chunk.start < 0 or chunk.end - chunk.start != len(chunk.text):\n        raise ValueError(\"Invalid source chunk offsets.\")\n    metadata = asdict(chunk)\n    text = metadata.pop(\"text\")\n    metadata[\"model_id\"] = contract.model_id\n    return TextNode(id_=point_id(chunk.node_id), text=text, metadata=metadata,\n                    embedding=contract.vector(item.embedding))\n\n\n@dataclass(frozen=True)\nclass Hit:\n    point_id: str\n    node_id: str\n    file: str\n    page: int\n    page_label: str\n    start: int\n    end: int\n    text: str\n    score: float\n\n\nclass DocumentIndex:\n    def __init__(self, client: QdrantClient, name: str, contract: Contract, *, create=False):\n        self.client, self.name, self.contract = client, name, contract\n        if not client.collection_exists(name):\n            if not create:\n                raise ValueError(\"Collection not found; seed it first.\")\n",
      "highlight": [
        [
          70,
          75
        ]
      ],
      "goal": "Open an existing collection or require explicit seeding",
      "mentor": [
        "The vector contract and point mapping are ready. Begin the database component by retaining the real client and refusing to invent a missing collection during read-only inspection or lookup."
      ],
      "check": "Which operation is allowed to create a collection?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:30"
    },
    {
      "id": 31,
      "title": "Create a named cosine collection and attach its model identity",
      "phase": "Persist and inspect real Qdrant points",
      "path": "src/qdrant_document_index/index.py",
      "snapshot": "from dataclasses import asdict, dataclass\nfrom uuid import NAMESPACE_URL, uuid5\n\nfrom llama_index.core.schema import TextNode\nfrom llama_index.core.vector_stores.types import VectorStoreQuery\nfrom llama_index.vector_stores.qdrant import QdrantVectorStore\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.records import EmbeddedChunk, Embedding\nfrom local_text_embedding.similarity import unit\n\nDENSE = \"text-dense\"\nSCHEMA = \"d02-m05-v1\"\n\n\n@dataclass(frozen=True)\nclass Contract:\n    model_id: str\n    dimensions: int\n\n    def __post_init__(self):\n        if not isinstance(self.model_id, str) or not self.model_id.strip():\n            raise ValueError(\"Model identity must not be empty.\")\n        if type(self.dimensions) is not int or self.dimensions < 1:\n            raise ValueError(\"Dimensions must be a positive integer.\")\n\n    def metadata(self) -> dict:\n        return {\"schema\": SCHEMA, \"model_id\": self.model_id, \"dimensions\": self.dimensions}\n\n    def vector(self, embedding: Embedding) -> list[float]:\n        if embedding.model_id != self.model_id:\n            raise ValueError(\"Embedding model identity mismatch.\")\n        if embedding.dimensions != self.dimensions:\n            raise ValueError(\"Embedding dimension mismatch.\")\n        return list(unit(embedding.values))\n\n\ndef point_id(node_id: str) -> str:\n    if len(node_id) != 64 or any(c not in \"0123456789abcdef\" for c in node_id):\n        raise ValueError(\"Expected a stable SHA-256 chunk ID.\")\n    return str(uuid5(NAMESPACE_URL, \"gradstudio:d02-m05:\" + node_id))\n\n\ndef to_node(item: EmbeddedChunk, contract: Contract) -> TextNode:\n    chunk = item.chunk\n    if not chunk.file or chunk.page < 1 or not chunk.text.strip():\n        raise ValueError(\"Invalid source chunk provenance.\")\n    if chunk.start < 0 or chunk.end - chunk.start != len(chunk.text):\n        raise ValueError(\"Invalid source chunk offsets.\")\n    metadata = asdict(chunk)\n    text = metadata.pop(\"text\")\n    metadata[\"model_id\"] = contract.model_id\n    return TextNode(id_=point_id(chunk.node_id), text=text, metadata=metadata,\n                    embedding=contract.vector(item.embedding))\n\n\n@dataclass(frozen=True)\nclass Hit:\n    point_id: str\n    node_id: str\n    file: str\n    page: int\n    page_label: str\n    start: int\n    end: int\n    text: str\n    score: float\n\n\nclass DocumentIndex:\n    def __init__(self, client: QdrantClient, name: str, contract: Contract, *, create=False):\n        self.client, self.name, self.contract = client, name, contract\n        if not client.collection_exists(name):\n            if not create:\n                raise ValueError(\"Collection not found; seed it first.\")\n            client.create_collection(\n                collection_name=name, vectors_config={DENSE: models.VectorParams(\n                    size=contract.dimensions, distance=models.Distance.COSINE)},\n                metadata=contract.metadata(),\n            )\n        self.check_contract()\n        self.store = QdrantVectorStore(client=client, collection_name=name,\n                                       dense_vector_name=DENSE, index_doc_id=False)\n",
      "highlight": [
        [
          76,
          83
        ]
      ],
      "goal": "Create a named cosine collection and attach its model identity",
      "mentor": [
        "When seeding a new collection, create its vector layout and persistent contract before insertion. Then verify the real configuration and construct the actual LlamaIndex adapter against that collection."
      ],
      "check": "Why pre-create the collection instead of letting the adapter infer dimensions?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:31"
    },
    {
      "id": 32,
      "title": "Read back and validate persistent collection metadata",
      "phase": "Persist and inspect real Qdrant points",
      "path": "src/qdrant_document_index/index.py",
      "snapshot": "from dataclasses import asdict, dataclass\nfrom uuid import NAMESPACE_URL, uuid5\n\nfrom llama_index.core.schema import TextNode\nfrom llama_index.core.vector_stores.types import VectorStoreQuery\nfrom llama_index.vector_stores.qdrant import QdrantVectorStore\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.records import EmbeddedChunk, Embedding\nfrom local_text_embedding.similarity import unit\n\nDENSE = \"text-dense\"\nSCHEMA = \"d02-m05-v1\"\n\n\n@dataclass(frozen=True)\nclass Contract:\n    model_id: str\n    dimensions: int\n\n    def __post_init__(self):\n        if not isinstance(self.model_id, str) or not self.model_id.strip():\n            raise ValueError(\"Model identity must not be empty.\")\n        if type(self.dimensions) is not int or self.dimensions < 1:\n            raise ValueError(\"Dimensions must be a positive integer.\")\n\n    def metadata(self) -> dict:\n        return {\"schema\": SCHEMA, \"model_id\": self.model_id, \"dimensions\": self.dimensions}\n\n    def vector(self, embedding: Embedding) -> list[float]:\n        if embedding.model_id != self.model_id:\n            raise ValueError(\"Embedding model identity mismatch.\")\n        if embedding.dimensions != self.dimensions:\n            raise ValueError(\"Embedding dimension mismatch.\")\n        return list(unit(embedding.values))\n\n\ndef point_id(node_id: str) -> str:\n    if len(node_id) != 64 or any(c not in \"0123456789abcdef\" for c in node_id):\n        raise ValueError(\"Expected a stable SHA-256 chunk ID.\")\n    return str(uuid5(NAMESPACE_URL, \"gradstudio:d02-m05:\" + node_id))\n\n\ndef to_node(item: EmbeddedChunk, contract: Contract) -> TextNode:\n    chunk = item.chunk\n    if not chunk.file or chunk.page < 1 or not chunk.text.strip():\n        raise ValueError(\"Invalid source chunk provenance.\")\n    if chunk.start < 0 or chunk.end - chunk.start != len(chunk.text):\n        raise ValueError(\"Invalid source chunk offsets.\")\n    metadata = asdict(chunk)\n    text = metadata.pop(\"text\")\n    metadata[\"model_id\"] = contract.model_id\n    return TextNode(id_=point_id(chunk.node_id), text=text, metadata=metadata,\n                    embedding=contract.vector(item.embedding))\n\n\n@dataclass(frozen=True)\nclass Hit:\n    point_id: str\n    node_id: str\n    file: str\n    page: int\n    page_label: str\n    start: int\n    end: int\n    text: str\n    score: float\n\n\nclass DocumentIndex:\n    def __init__(self, client: QdrantClient, name: str, contract: Contract, *, create=False):\n        self.client, self.name, self.contract = client, name, contract\n        if not client.collection_exists(name):\n            if not create:\n                raise ValueError(\"Collection not found; seed it first.\")\n            client.create_collection(\n                collection_name=name, vectors_config={DENSE: models.VectorParams(\n                    size=contract.dimensions, distance=models.Distance.COSINE)},\n                metadata=contract.metadata(),\n            )\n        self.check_contract()\n        self.store = QdrantVectorStore(client=client, collection_name=name,\n                                       dense_vector_name=DENSE, index_doc_id=False)\n\n    def check_contract(self):\n        config = self.client.get_collection(self.name).config\n        if config.metadata != self.contract.metadata():\n            raise ValueError(\"Collection model/schema identity mismatch; use a new collection.\")\n        vectors = config.params.vectors\n        if not isinstance(vectors, dict) or set(vectors) != {DENSE}:\n            raise ValueError(\"Collection vector layout mismatch.\")\n",
      "highlight": [
        [
          85,
          91
        ]
      ],
      "goal": "Read back and validate persistent collection metadata",
      "mentor": [
        "The client must not trust a friendly collection name. Read its actual configuration, require matching schema and model metadata, and check that its named vector layout is exactly expected."
      ],
      "check": "What if a collection was created by an unrelated application?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:32"
    },
    {
      "id": 33,
      "title": "Independently check actual vector dimensions and distance",
      "phase": "Persist and inspect real Qdrant points",
      "path": "src/qdrant_document_index/index.py",
      "snapshot": "from dataclasses import asdict, dataclass\nfrom uuid import NAMESPACE_URL, uuid5\n\nfrom llama_index.core.schema import TextNode\nfrom llama_index.core.vector_stores.types import VectorStoreQuery\nfrom llama_index.vector_stores.qdrant import QdrantVectorStore\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.records import EmbeddedChunk, Embedding\nfrom local_text_embedding.similarity import unit\n\nDENSE = \"text-dense\"\nSCHEMA = \"d02-m05-v1\"\n\n\n@dataclass(frozen=True)\nclass Contract:\n    model_id: str\n    dimensions: int\n\n    def __post_init__(self):\n        if not isinstance(self.model_id, str) or not self.model_id.strip():\n            raise ValueError(\"Model identity must not be empty.\")\n        if type(self.dimensions) is not int or self.dimensions < 1:\n            raise ValueError(\"Dimensions must be a positive integer.\")\n\n    def metadata(self) -> dict:\n        return {\"schema\": SCHEMA, \"model_id\": self.model_id, \"dimensions\": self.dimensions}\n\n    def vector(self, embedding: Embedding) -> list[float]:\n        if embedding.model_id != self.model_id:\n            raise ValueError(\"Embedding model identity mismatch.\")\n        if embedding.dimensions != self.dimensions:\n            raise ValueError(\"Embedding dimension mismatch.\")\n        return list(unit(embedding.values))\n\n\ndef point_id(node_id: str) -> str:\n    if len(node_id) != 64 or any(c not in \"0123456789abcdef\" for c in node_id):\n        raise ValueError(\"Expected a stable SHA-256 chunk ID.\")\n    return str(uuid5(NAMESPACE_URL, \"gradstudio:d02-m05:\" + node_id))\n\n\ndef to_node(item: EmbeddedChunk, contract: Contract) -> TextNode:\n    chunk = item.chunk\n    if not chunk.file or chunk.page < 1 or not chunk.text.strip():\n        raise ValueError(\"Invalid source chunk provenance.\")\n    if chunk.start < 0 or chunk.end - chunk.start != len(chunk.text):\n        raise ValueError(\"Invalid source chunk offsets.\")\n    metadata = asdict(chunk)\n    text = metadata.pop(\"text\")\n    metadata[\"model_id\"] = contract.model_id\n    return TextNode(id_=point_id(chunk.node_id), text=text, metadata=metadata,\n                    embedding=contract.vector(item.embedding))\n\n\n@dataclass(frozen=True)\nclass Hit:\n    point_id: str\n    node_id: str\n    file: str\n    page: int\n    page_label: str\n    start: int\n    end: int\n    text: str\n    score: float\n\n\nclass DocumentIndex:\n    def __init__(self, client: QdrantClient, name: str, contract: Contract, *, create=False):\n        self.client, self.name, self.contract = client, name, contract\n        if not client.collection_exists(name):\n            if not create:\n                raise ValueError(\"Collection not found; seed it first.\")\n            client.create_collection(\n                collection_name=name, vectors_config={DENSE: models.VectorParams(\n                    size=contract.dimensions, distance=models.Distance.COSINE)},\n                metadata=contract.metadata(),\n            )\n        self.check_contract()\n        self.store = QdrantVectorStore(client=client, collection_name=name,\n                                       dense_vector_name=DENSE, index_doc_id=False)\n\n    def check_contract(self):\n        config = self.client.get_collection(self.name).config\n        if config.metadata != self.contract.metadata():\n            raise ValueError(\"Collection model/schema identity mismatch; use a new collection.\")\n        vectors = config.params.vectors\n        if not isinstance(vectors, dict) or set(vectors) != {DENSE}:\n            raise ValueError(\"Collection vector layout mismatch.\")\n        spec = vectors[DENSE]\n        if spec.size != self.contract.dimensions or spec.distance != models.Distance.COSINE:\n            raise ValueError(\"Collection dimension/distance mismatch.\")\n",
      "highlight": [
        [
          92,
          94
        ]
      ],
      "goal": "Independently check actual vector dimensions and distance",
      "mentor": [
        "Persisted metadata alone could disagree with the database vector configuration. Inspect the actual named vector specification and reject a wrong dimension or distance metric before any add or query."
      ],
      "check": "Why compare actual distance configuration as well?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:33"
    },
    {
      "id": 34,
      "title": "Validate an entire batch then upsert through LlamaIndex",
      "phase": "Persist and inspect real Qdrant points",
      "path": "src/qdrant_document_index/index.py",
      "snapshot": "from dataclasses import asdict, dataclass\nfrom uuid import NAMESPACE_URL, uuid5\n\nfrom llama_index.core.schema import TextNode\nfrom llama_index.core.vector_stores.types import VectorStoreQuery\nfrom llama_index.vector_stores.qdrant import QdrantVectorStore\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.records import EmbeddedChunk, Embedding\nfrom local_text_embedding.similarity import unit\n\nDENSE = \"text-dense\"\nSCHEMA = \"d02-m05-v1\"\n\n\n@dataclass(frozen=True)\nclass Contract:\n    model_id: str\n    dimensions: int\n\n    def __post_init__(self):\n        if not isinstance(self.model_id, str) or not self.model_id.strip():\n            raise ValueError(\"Model identity must not be empty.\")\n        if type(self.dimensions) is not int or self.dimensions < 1:\n            raise ValueError(\"Dimensions must be a positive integer.\")\n\n    def metadata(self) -> dict:\n        return {\"schema\": SCHEMA, \"model_id\": self.model_id, \"dimensions\": self.dimensions}\n\n    def vector(self, embedding: Embedding) -> list[float]:\n        if embedding.model_id != self.model_id:\n            raise ValueError(\"Embedding model identity mismatch.\")\n        if embedding.dimensions != self.dimensions:\n            raise ValueError(\"Embedding dimension mismatch.\")\n        return list(unit(embedding.values))\n\n\ndef point_id(node_id: str) -> str:\n    if len(node_id) != 64 or any(c not in \"0123456789abcdef\" for c in node_id):\n        raise ValueError(\"Expected a stable SHA-256 chunk ID.\")\n    return str(uuid5(NAMESPACE_URL, \"gradstudio:d02-m05:\" + node_id))\n\n\ndef to_node(item: EmbeddedChunk, contract: Contract) -> TextNode:\n    chunk = item.chunk\n    if not chunk.file or chunk.page < 1 or not chunk.text.strip():\n        raise ValueError(\"Invalid source chunk provenance.\")\n    if chunk.start < 0 or chunk.end - chunk.start != len(chunk.text):\n        raise ValueError(\"Invalid source chunk offsets.\")\n    metadata = asdict(chunk)\n    text = metadata.pop(\"text\")\n    metadata[\"model_id\"] = contract.model_id\n    return TextNode(id_=point_id(chunk.node_id), text=text, metadata=metadata,\n                    embedding=contract.vector(item.embedding))\n\n\n@dataclass(frozen=True)\nclass Hit:\n    point_id: str\n    node_id: str\n    file: str\n    page: int\n    page_label: str\n    start: int\n    end: int\n    text: str\n    score: float\n\n\nclass DocumentIndex:\n    def __init__(self, client: QdrantClient, name: str, contract: Contract, *, create=False):\n        self.client, self.name, self.contract = client, name, contract\n        if not client.collection_exists(name):\n            if not create:\n                raise ValueError(\"Collection not found; seed it first.\")\n            client.create_collection(\n                collection_name=name, vectors_config={DENSE: models.VectorParams(\n                    size=contract.dimensions, distance=models.Distance.COSINE)},\n                metadata=contract.metadata(),\n            )\n        self.check_contract()\n        self.store = QdrantVectorStore(client=client, collection_name=name,\n                                       dense_vector_name=DENSE, index_doc_id=False)\n\n    def check_contract(self):\n        config = self.client.get_collection(self.name).config\n        if config.metadata != self.contract.metadata():\n            raise ValueError(\"Collection model/schema identity mismatch; use a new collection.\")\n        vectors = config.params.vectors\n        if not isinstance(vectors, dict) or set(vectors) != {DENSE}:\n            raise ValueError(\"Collection vector layout mismatch.\")\n        spec = vectors[DENSE]\n        if spec.size != self.contract.dimensions or spec.distance != models.Distance.COSINE:\n            raise ValueError(\"Collection dimension/distance mismatch.\")\n\n    def add(self, items: list[EmbeddedChunk]) -> list[str]:\n        if not items:\n            raise ValueError(\"At least one embedded chunk is required.\")\n        self.check_contract()\n        nodes = [to_node(item, self.contract) for item in items]\n        ids = [node.node_id for node in nodes]\n        if len(set(ids)) != len(ids):\n            raise ValueError(\"Duplicate chunk node ID.\")\n",
      "highlight": [
        [
          96,
          103
        ]
      ],
      "goal": "Validate an entire batch then upsert through LlamaIndex",
      "mentor": [
        "All writes require a compatible collection. Validate every incoming embedded chunk and reject duplicate source IDs before calling the real vector store, so invalid batches never start uploading points."
      ],
      "check": "What happens when seeding the same three valid chunks again?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:34"
    },
    {
      "id": 35,
      "title": "Call the store and request an exact database count",
      "phase": "Persist and inspect real Qdrant points",
      "path": "src/qdrant_document_index/index.py",
      "snapshot": "from dataclasses import asdict, dataclass\nfrom uuid import NAMESPACE_URL, uuid5\n\nfrom llama_index.core.schema import TextNode\nfrom llama_index.core.vector_stores.types import VectorStoreQuery\nfrom llama_index.vector_stores.qdrant import QdrantVectorStore\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.records import EmbeddedChunk, Embedding\nfrom local_text_embedding.similarity import unit\n\nDENSE = \"text-dense\"\nSCHEMA = \"d02-m05-v1\"\n\n\n@dataclass(frozen=True)\nclass Contract:\n    model_id: str\n    dimensions: int\n\n    def __post_init__(self):\n        if not isinstance(self.model_id, str) or not self.model_id.strip():\n            raise ValueError(\"Model identity must not be empty.\")\n        if type(self.dimensions) is not int or self.dimensions < 1:\n            raise ValueError(\"Dimensions must be a positive integer.\")\n\n    def metadata(self) -> dict:\n        return {\"schema\": SCHEMA, \"model_id\": self.model_id, \"dimensions\": self.dimensions}\n\n    def vector(self, embedding: Embedding) -> list[float]:\n        if embedding.model_id != self.model_id:\n            raise ValueError(\"Embedding model identity mismatch.\")\n        if embedding.dimensions != self.dimensions:\n            raise ValueError(\"Embedding dimension mismatch.\")\n        return list(unit(embedding.values))\n\n\ndef point_id(node_id: str) -> str:\n    if len(node_id) != 64 or any(c not in \"0123456789abcdef\" for c in node_id):\n        raise ValueError(\"Expected a stable SHA-256 chunk ID.\")\n    return str(uuid5(NAMESPACE_URL, \"gradstudio:d02-m05:\" + node_id))\n\n\ndef to_node(item: EmbeddedChunk, contract: Contract) -> TextNode:\n    chunk = item.chunk\n    if not chunk.file or chunk.page < 1 or not chunk.text.strip():\n        raise ValueError(\"Invalid source chunk provenance.\")\n    if chunk.start < 0 or chunk.end - chunk.start != len(chunk.text):\n        raise ValueError(\"Invalid source chunk offsets.\")\n    metadata = asdict(chunk)\n    text = metadata.pop(\"text\")\n    metadata[\"model_id\"] = contract.model_id\n    return TextNode(id_=point_id(chunk.node_id), text=text, metadata=metadata,\n                    embedding=contract.vector(item.embedding))\n\n\n@dataclass(frozen=True)\nclass Hit:\n    point_id: str\n    node_id: str\n    file: str\n    page: int\n    page_label: str\n    start: int\n    end: int\n    text: str\n    score: float\n\n\nclass DocumentIndex:\n    def __init__(self, client: QdrantClient, name: str, contract: Contract, *, create=False):\n        self.client, self.name, self.contract = client, name, contract\n        if not client.collection_exists(name):\n            if not create:\n                raise ValueError(\"Collection not found; seed it first.\")\n            client.create_collection(\n                collection_name=name, vectors_config={DENSE: models.VectorParams(\n                    size=contract.dimensions, distance=models.Distance.COSINE)},\n                metadata=contract.metadata(),\n            )\n        self.check_contract()\n        self.store = QdrantVectorStore(client=client, collection_name=name,\n                                       dense_vector_name=DENSE, index_doc_id=False)\n\n    def check_contract(self):\n        config = self.client.get_collection(self.name).config\n        if config.metadata != self.contract.metadata():\n            raise ValueError(\"Collection model/schema identity mismatch; use a new collection.\")\n        vectors = config.params.vectors\n        if not isinstance(vectors, dict) or set(vectors) != {DENSE}:\n            raise ValueError(\"Collection vector layout mismatch.\")\n        spec = vectors[DENSE]\n        if spec.size != self.contract.dimensions or spec.distance != models.Distance.COSINE:\n            raise ValueError(\"Collection dimension/distance mismatch.\")\n\n    def add(self, items: list[EmbeddedChunk]) -> list[str]:\n        if not items:\n            raise ValueError(\"At least one embedded chunk is required.\")\n        self.check_contract()\n        nodes = [to_node(item, self.contract) for item in items]\n        ids = [node.node_id for node in nodes]\n        if len(set(ids)) != len(ids):\n            raise ValueError(\"Duplicate chunk node ID.\")\n        return self.store.add(nodes)\n\n    def count(self) -> int:\n        self.check_contract()\n        return self.client.count(self.name, exact=True).count\n",
      "highlight": [
        [
          104,
          108
        ]
      ],
      "goal": "Call the store and request an exact database count",
      "mentor": [
        "Every node now has a compatible normalized embedding, source metadata and deterministic UUID. Send the batch through LlamaIndex, then expose an exact count from the actual Qdrant client."
      ],
      "check": "Does add report the number of stored points directly?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:35"
    },
    {
      "id": 36,
      "title": "Check stored payload identity when reading",
      "phase": "Persist and inspect real Qdrant points",
      "path": "src/qdrant_document_index/index.py",
      "snapshot": "from dataclasses import asdict, dataclass\nfrom uuid import NAMESPACE_URL, uuid5\n\nfrom llama_index.core.schema import TextNode\nfrom llama_index.core.vector_stores.types import VectorStoreQuery\nfrom llama_index.vector_stores.qdrant import QdrantVectorStore\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.records import EmbeddedChunk, Embedding\nfrom local_text_embedding.similarity import unit\n\nDENSE = \"text-dense\"\nSCHEMA = \"d02-m05-v1\"\n\n\n@dataclass(frozen=True)\nclass Contract:\n    model_id: str\n    dimensions: int\n\n    def __post_init__(self):\n        if not isinstance(self.model_id, str) or not self.model_id.strip():\n            raise ValueError(\"Model identity must not be empty.\")\n        if type(self.dimensions) is not int or self.dimensions < 1:\n            raise ValueError(\"Dimensions must be a positive integer.\")\n\n    def metadata(self) -> dict:\n        return {\"schema\": SCHEMA, \"model_id\": self.model_id, \"dimensions\": self.dimensions}\n\n    def vector(self, embedding: Embedding) -> list[float]:\n        if embedding.model_id != self.model_id:\n            raise ValueError(\"Embedding model identity mismatch.\")\n        if embedding.dimensions != self.dimensions:\n            raise ValueError(\"Embedding dimension mismatch.\")\n        return list(unit(embedding.values))\n\n\ndef point_id(node_id: str) -> str:\n    if len(node_id) != 64 or any(c not in \"0123456789abcdef\" for c in node_id):\n        raise ValueError(\"Expected a stable SHA-256 chunk ID.\")\n    return str(uuid5(NAMESPACE_URL, \"gradstudio:d02-m05:\" + node_id))\n\n\ndef to_node(item: EmbeddedChunk, contract: Contract) -> TextNode:\n    chunk = item.chunk\n    if not chunk.file or chunk.page < 1 or not chunk.text.strip():\n        raise ValueError(\"Invalid source chunk provenance.\")\n    if chunk.start < 0 or chunk.end - chunk.start != len(chunk.text):\n        raise ValueError(\"Invalid source chunk offsets.\")\n    metadata = asdict(chunk)\n    text = metadata.pop(\"text\")\n    metadata[\"model_id\"] = contract.model_id\n    return TextNode(id_=point_id(chunk.node_id), text=text, metadata=metadata,\n                    embedding=contract.vector(item.embedding))\n\n\n@dataclass(frozen=True)\nclass Hit:\n    point_id: str\n    node_id: str\n    file: str\n    page: int\n    page_label: str\n    start: int\n    end: int\n    text: str\n    score: float\n\n\nclass DocumentIndex:\n    def __init__(self, client: QdrantClient, name: str, contract: Contract, *, create=False):\n        self.client, self.name, self.contract = client, name, contract\n        if not client.collection_exists(name):\n            if not create:\n                raise ValueError(\"Collection not found; seed it first.\")\n            client.create_collection(\n                collection_name=name, vectors_config={DENSE: models.VectorParams(\n                    size=contract.dimensions, distance=models.Distance.COSINE)},\n                metadata=contract.metadata(),\n            )\n        self.check_contract()\n        self.store = QdrantVectorStore(client=client, collection_name=name,\n                                       dense_vector_name=DENSE, index_doc_id=False)\n\n    def check_contract(self):\n        config = self.client.get_collection(self.name).config\n        if config.metadata != self.contract.metadata():\n            raise ValueError(\"Collection model/schema identity mismatch; use a new collection.\")\n        vectors = config.params.vectors\n        if not isinstance(vectors, dict) or set(vectors) != {DENSE}:\n            raise ValueError(\"Collection vector layout mismatch.\")\n        spec = vectors[DENSE]\n        if spec.size != self.contract.dimensions or spec.distance != models.Distance.COSINE:\n            raise ValueError(\"Collection dimension/distance mismatch.\")\n\n    def add(self, items: list[EmbeddedChunk]) -> list[str]:\n        if not items:\n            raise ValueError(\"At least one embedded chunk is required.\")\n        self.check_contract()\n        nodes = [to_node(item, self.contract) for item in items]\n        ids = [node.node_id for node in nodes]\n        if len(set(ids)) != len(ids):\n            raise ValueError(\"Duplicate chunk node ID.\")\n        return self.store.add(nodes)\n\n    def count(self) -> int:\n        self.check_contract()\n        return self.client.count(self.name, exact=True).count\n\n    def check_payload(self, identifier: str, metadata: dict):\n        if metadata.get(\"model_id\") != self.contract.model_id:\n            raise ValueError(\"Stored point model identity mismatch.\")\n        if identifier != point_id(metadata[\"node_id\"]):\n            raise ValueError(\"Stored point source identity mismatch.\")\n",
      "highlight": [
        [
          110,
          114
        ]
      ],
      "goal": "Check stored payload identity when reading",
      "mentor": [
        "A collection contract is necessary but a retrieved point must also belong to the expected model and original source. Check its payload identity and recompute the stable UUID mapping."
      ],
      "check": "Why rederive the UUID from the stored source hash?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:36"
    },
    {
      "id": 37,
      "title": "Inspect a real sample point without downloading the vector",
      "phase": "Persist and inspect real Qdrant points",
      "path": "src/qdrant_document_index/index.py",
      "snapshot": "from dataclasses import asdict, dataclass\nfrom uuid import NAMESPACE_URL, uuid5\n\nfrom llama_index.core.schema import TextNode\nfrom llama_index.core.vector_stores.types import VectorStoreQuery\nfrom llama_index.vector_stores.qdrant import QdrantVectorStore\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.records import EmbeddedChunk, Embedding\nfrom local_text_embedding.similarity import unit\n\nDENSE = \"text-dense\"\nSCHEMA = \"d02-m05-v1\"\n\n\n@dataclass(frozen=True)\nclass Contract:\n    model_id: str\n    dimensions: int\n\n    def __post_init__(self):\n        if not isinstance(self.model_id, str) or not self.model_id.strip():\n            raise ValueError(\"Model identity must not be empty.\")\n        if type(self.dimensions) is not int or self.dimensions < 1:\n            raise ValueError(\"Dimensions must be a positive integer.\")\n\n    def metadata(self) -> dict:\n        return {\"schema\": SCHEMA, \"model_id\": self.model_id, \"dimensions\": self.dimensions}\n\n    def vector(self, embedding: Embedding) -> list[float]:\n        if embedding.model_id != self.model_id:\n            raise ValueError(\"Embedding model identity mismatch.\")\n        if embedding.dimensions != self.dimensions:\n            raise ValueError(\"Embedding dimension mismatch.\")\n        return list(unit(embedding.values))\n\n\ndef point_id(node_id: str) -> str:\n    if len(node_id) != 64 or any(c not in \"0123456789abcdef\" for c in node_id):\n        raise ValueError(\"Expected a stable SHA-256 chunk ID.\")\n    return str(uuid5(NAMESPACE_URL, \"gradstudio:d02-m05:\" + node_id))\n\n\ndef to_node(item: EmbeddedChunk, contract: Contract) -> TextNode:\n    chunk = item.chunk\n    if not chunk.file or chunk.page < 1 or not chunk.text.strip():\n        raise ValueError(\"Invalid source chunk provenance.\")\n    if chunk.start < 0 or chunk.end - chunk.start != len(chunk.text):\n        raise ValueError(\"Invalid source chunk offsets.\")\n    metadata = asdict(chunk)\n    text = metadata.pop(\"text\")\n    metadata[\"model_id\"] = contract.model_id\n    return TextNode(id_=point_id(chunk.node_id), text=text, metadata=metadata,\n                    embedding=contract.vector(item.embedding))\n\n\n@dataclass(frozen=True)\nclass Hit:\n    point_id: str\n    node_id: str\n    file: str\n    page: int\n    page_label: str\n    start: int\n    end: int\n    text: str\n    score: float\n\n\nclass DocumentIndex:\n    def __init__(self, client: QdrantClient, name: str, contract: Contract, *, create=False):\n        self.client, self.name, self.contract = client, name, contract\n        if not client.collection_exists(name):\n            if not create:\n                raise ValueError(\"Collection not found; seed it first.\")\n            client.create_collection(\n                collection_name=name, vectors_config={DENSE: models.VectorParams(\n                    size=contract.dimensions, distance=models.Distance.COSINE)},\n                metadata=contract.metadata(),\n            )\n        self.check_contract()\n        self.store = QdrantVectorStore(client=client, collection_name=name,\n                                       dense_vector_name=DENSE, index_doc_id=False)\n\n    def check_contract(self):\n        config = self.client.get_collection(self.name).config\n        if config.metadata != self.contract.metadata():\n            raise ValueError(\"Collection model/schema identity mismatch; use a new collection.\")\n        vectors = config.params.vectors\n        if not isinstance(vectors, dict) or set(vectors) != {DENSE}:\n            raise ValueError(\"Collection vector layout mismatch.\")\n        spec = vectors[DENSE]\n        if spec.size != self.contract.dimensions or spec.distance != models.Distance.COSINE:\n            raise ValueError(\"Collection dimension/distance mismatch.\")\n\n    def add(self, items: list[EmbeddedChunk]) -> list[str]:\n        if not items:\n            raise ValueError(\"At least one embedded chunk is required.\")\n        self.check_contract()\n        nodes = [to_node(item, self.contract) for item in items]\n        ids = [node.node_id for node in nodes]\n        if len(set(ids)) != len(ids):\n            raise ValueError(\"Duplicate chunk node ID.\")\n        return self.store.add(nodes)\n\n    def count(self) -> int:\n        self.check_contract()\n        return self.client.count(self.name, exact=True).count\n\n    def check_payload(self, identifier: str, metadata: dict):\n        if metadata.get(\"model_id\") != self.contract.model_id:\n            raise ValueError(\"Stored point model identity mismatch.\")\n        if identifier != point_id(metadata[\"node_id\"]):\n            raise ValueError(\"Stored point source identity mismatch.\")\n\n    def inspect(self) -> dict:\n        self.check_contract()\n        points, _ = self.client.scroll(self.name, limit=1, with_payload=True, with_vectors=False)\n        sample = None\n        if points:\n            point = points[0]\n            payload = point.payload or {}\n            self.check_payload(str(point.id), payload)\n",
      "highlight": [
        [
          116,
          123
        ]
      ],
      "goal": "Inspect a real sample point without downloading the vector",
      "mentor": [
        "Now inspect the database from a learner viewpoint. Scroll to one stored point and keep its scalar payload, checking identity while avoiding transfer of the full embedding vector."
      ],
      "check": "What does scroll return in this inspection?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:37"
    },
    {
      "id": 38,
      "title": "Return collection metadata, count and sample provenance",
      "phase": "Persist and inspect real Qdrant points",
      "path": "src/qdrant_document_index/index.py",
      "snapshot": "from dataclasses import asdict, dataclass\nfrom uuid import NAMESPACE_URL, uuid5\n\nfrom llama_index.core.schema import TextNode\nfrom llama_index.core.vector_stores.types import VectorStoreQuery\nfrom llama_index.vector_stores.qdrant import QdrantVectorStore\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.records import EmbeddedChunk, Embedding\nfrom local_text_embedding.similarity import unit\n\nDENSE = \"text-dense\"\nSCHEMA = \"d02-m05-v1\"\n\n\n@dataclass(frozen=True)\nclass Contract:\n    model_id: str\n    dimensions: int\n\n    def __post_init__(self):\n        if not isinstance(self.model_id, str) or not self.model_id.strip():\n            raise ValueError(\"Model identity must not be empty.\")\n        if type(self.dimensions) is not int or self.dimensions < 1:\n            raise ValueError(\"Dimensions must be a positive integer.\")\n\n    def metadata(self) -> dict:\n        return {\"schema\": SCHEMA, \"model_id\": self.model_id, \"dimensions\": self.dimensions}\n\n    def vector(self, embedding: Embedding) -> list[float]:\n        if embedding.model_id != self.model_id:\n            raise ValueError(\"Embedding model identity mismatch.\")\n        if embedding.dimensions != self.dimensions:\n            raise ValueError(\"Embedding dimension mismatch.\")\n        return list(unit(embedding.values))\n\n\ndef point_id(node_id: str) -> str:\n    if len(node_id) != 64 or any(c not in \"0123456789abcdef\" for c in node_id):\n        raise ValueError(\"Expected a stable SHA-256 chunk ID.\")\n    return str(uuid5(NAMESPACE_URL, \"gradstudio:d02-m05:\" + node_id))\n\n\ndef to_node(item: EmbeddedChunk, contract: Contract) -> TextNode:\n    chunk = item.chunk\n    if not chunk.file or chunk.page < 1 or not chunk.text.strip():\n        raise ValueError(\"Invalid source chunk provenance.\")\n    if chunk.start < 0 or chunk.end - chunk.start != len(chunk.text):\n        raise ValueError(\"Invalid source chunk offsets.\")\n    metadata = asdict(chunk)\n    text = metadata.pop(\"text\")\n    metadata[\"model_id\"] = contract.model_id\n    return TextNode(id_=point_id(chunk.node_id), text=text, metadata=metadata,\n                    embedding=contract.vector(item.embedding))\n\n\n@dataclass(frozen=True)\nclass Hit:\n    point_id: str\n    node_id: str\n    file: str\n    page: int\n    page_label: str\n    start: int\n    end: int\n    text: str\n    score: float\n\n\nclass DocumentIndex:\n    def __init__(self, client: QdrantClient, name: str, contract: Contract, *, create=False):\n        self.client, self.name, self.contract = client, name, contract\n        if not client.collection_exists(name):\n            if not create:\n                raise ValueError(\"Collection not found; seed it first.\")\n            client.create_collection(\n                collection_name=name, vectors_config={DENSE: models.VectorParams(\n                    size=contract.dimensions, distance=models.Distance.COSINE)},\n                metadata=contract.metadata(),\n            )\n        self.check_contract()\n        self.store = QdrantVectorStore(client=client, collection_name=name,\n                                       dense_vector_name=DENSE, index_doc_id=False)\n\n    def check_contract(self):\n        config = self.client.get_collection(self.name).config\n        if config.metadata != self.contract.metadata():\n            raise ValueError(\"Collection model/schema identity mismatch; use a new collection.\")\n        vectors = config.params.vectors\n        if not isinstance(vectors, dict) or set(vectors) != {DENSE}:\n            raise ValueError(\"Collection vector layout mismatch.\")\n        spec = vectors[DENSE]\n        if spec.size != self.contract.dimensions or spec.distance != models.Distance.COSINE:\n            raise ValueError(\"Collection dimension/distance mismatch.\")\n\n    def add(self, items: list[EmbeddedChunk]) -> list[str]:\n        if not items:\n            raise ValueError(\"At least one embedded chunk is required.\")\n        self.check_contract()\n        nodes = [to_node(item, self.contract) for item in items]\n        ids = [node.node_id for node in nodes]\n        if len(set(ids)) != len(ids):\n            raise ValueError(\"Duplicate chunk node ID.\")\n        return self.store.add(nodes)\n\n    def count(self) -> int:\n        self.check_contract()\n        return self.client.count(self.name, exact=True).count\n\n    def check_payload(self, identifier: str, metadata: dict):\n        if metadata.get(\"model_id\") != self.contract.model_id:\n            raise ValueError(\"Stored point model identity mismatch.\")\n        if identifier != point_id(metadata[\"node_id\"]):\n            raise ValueError(\"Stored point source identity mismatch.\")\n\n    def inspect(self) -> dict:\n        self.check_contract()\n        points, _ = self.client.scroll(self.name, limit=1, with_payload=True, with_vectors=False)\n        sample = None\n        if points:\n            point = points[0]\n            payload = point.payload or {}\n            self.check_payload(str(point.id), payload)\n            fields = (\"node_id\", \"file\", \"page\", \"page_label\", \"start\", \"end\", \"model_id\")\n            sample = {\"point_id\": str(point.id), **{key: payload[key] for key in fields}}\n        return {\"collection\": self.name, **self.contract.metadata(),\n                \"point_count\": self.count(), \"sample\": sample}\n",
      "highlight": [
        [
          124,
          127
        ]
      ],
      "goal": "Return collection metadata, count and sample provenance",
      "mentor": [
        "The stored point passed identity checks. Expose only the useful provenance sample and collection contract, plus an independently measured count, so the learner can inspect actual persistent data."
      ],
      "check": "Why can sample be None?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:38"
    },
    {
      "id": 39,
      "title": "Issue a minimal one-result lookup for persistence verification",
      "phase": "Persist and inspect real Qdrant points",
      "path": "src/qdrant_document_index/index.py",
      "snapshot": "from dataclasses import asdict, dataclass\nfrom uuid import NAMESPACE_URL, uuid5\n\nfrom llama_index.core.schema import TextNode\nfrom llama_index.core.vector_stores.types import VectorStoreQuery\nfrom llama_index.vector_stores.qdrant import QdrantVectorStore\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.records import EmbeddedChunk, Embedding\nfrom local_text_embedding.similarity import unit\n\nDENSE = \"text-dense\"\nSCHEMA = \"d02-m05-v1\"\n\n\n@dataclass(frozen=True)\nclass Contract:\n    model_id: str\n    dimensions: int\n\n    def __post_init__(self):\n        if not isinstance(self.model_id, str) or not self.model_id.strip():\n            raise ValueError(\"Model identity must not be empty.\")\n        if type(self.dimensions) is not int or self.dimensions < 1:\n            raise ValueError(\"Dimensions must be a positive integer.\")\n\n    def metadata(self) -> dict:\n        return {\"schema\": SCHEMA, \"model_id\": self.model_id, \"dimensions\": self.dimensions}\n\n    def vector(self, embedding: Embedding) -> list[float]:\n        if embedding.model_id != self.model_id:\n            raise ValueError(\"Embedding model identity mismatch.\")\n        if embedding.dimensions != self.dimensions:\n            raise ValueError(\"Embedding dimension mismatch.\")\n        return list(unit(embedding.values))\n\n\ndef point_id(node_id: str) -> str:\n    if len(node_id) != 64 or any(c not in \"0123456789abcdef\" for c in node_id):\n        raise ValueError(\"Expected a stable SHA-256 chunk ID.\")\n    return str(uuid5(NAMESPACE_URL, \"gradstudio:d02-m05:\" + node_id))\n\n\ndef to_node(item: EmbeddedChunk, contract: Contract) -> TextNode:\n    chunk = item.chunk\n    if not chunk.file or chunk.page < 1 or not chunk.text.strip():\n        raise ValueError(\"Invalid source chunk provenance.\")\n    if chunk.start < 0 or chunk.end - chunk.start != len(chunk.text):\n        raise ValueError(\"Invalid source chunk offsets.\")\n    metadata = asdict(chunk)\n    text = metadata.pop(\"text\")\n    metadata[\"model_id\"] = contract.model_id\n    return TextNode(id_=point_id(chunk.node_id), text=text, metadata=metadata,\n                    embedding=contract.vector(item.embedding))\n\n\n@dataclass(frozen=True)\nclass Hit:\n    point_id: str\n    node_id: str\n    file: str\n    page: int\n    page_label: str\n    start: int\n    end: int\n    text: str\n    score: float\n\n\nclass DocumentIndex:\n    def __init__(self, client: QdrantClient, name: str, contract: Contract, *, create=False):\n        self.client, self.name, self.contract = client, name, contract\n        if not client.collection_exists(name):\n            if not create:\n                raise ValueError(\"Collection not found; seed it first.\")\n            client.create_collection(\n                collection_name=name, vectors_config={DENSE: models.VectorParams(\n                    size=contract.dimensions, distance=models.Distance.COSINE)},\n                metadata=contract.metadata(),\n            )\n        self.check_contract()\n        self.store = QdrantVectorStore(client=client, collection_name=name,\n                                       dense_vector_name=DENSE, index_doc_id=False)\n\n    def check_contract(self):\n        config = self.client.get_collection(self.name).config\n        if config.metadata != self.contract.metadata():\n            raise ValueError(\"Collection model/schema identity mismatch; use a new collection.\")\n        vectors = config.params.vectors\n        if not isinstance(vectors, dict) or set(vectors) != {DENSE}:\n            raise ValueError(\"Collection vector layout mismatch.\")\n        spec = vectors[DENSE]\n        if spec.size != self.contract.dimensions or spec.distance != models.Distance.COSINE:\n            raise ValueError(\"Collection dimension/distance mismatch.\")\n\n    def add(self, items: list[EmbeddedChunk]) -> list[str]:\n        if not items:\n            raise ValueError(\"At least one embedded chunk is required.\")\n        self.check_contract()\n        nodes = [to_node(item, self.contract) for item in items]\n        ids = [node.node_id for node in nodes]\n        if len(set(ids)) != len(ids):\n            raise ValueError(\"Duplicate chunk node ID.\")\n        return self.store.add(nodes)\n\n    def count(self) -> int:\n        self.check_contract()\n        return self.client.count(self.name, exact=True).count\n\n    def check_payload(self, identifier: str, metadata: dict):\n        if metadata.get(\"model_id\") != self.contract.model_id:\n            raise ValueError(\"Stored point model identity mismatch.\")\n        if identifier != point_id(metadata[\"node_id\"]):\n            raise ValueError(\"Stored point source identity mismatch.\")\n\n    def inspect(self) -> dict:\n        self.check_contract()\n        points, _ = self.client.scroll(self.name, limit=1, with_payload=True, with_vectors=False)\n        sample = None\n        if points:\n            point = points[0]\n            payload = point.payload or {}\n            self.check_payload(str(point.id), payload)\n            fields = (\"node_id\", \"file\", \"page\", \"page_label\", \"start\", \"end\", \"model_id\")\n            sample = {\"point_id\": str(point.id), **{key: payload[key] for key in fields}}\n        return {\"collection\": self.name, **self.contract.metadata(),\n                \"point_count\": self.count(), \"sample\": sample}\n\n    def lookup(self, query: Embedding) -> Hit | None:\n        self.check_contract()\n        result = self.store.query(VectorStoreQuery(\n            query_embedding=self.contract.vector(query), similarity_top_k=1))\n        if not result.nodes:\n            return None\n",
      "highlight": [
        [
          129,
          134
        ]
      ],
      "goal": "Issue a minimal one-result lookup for persistence verification",
      "mentor": [
        "We need a smoke lookup rather than a full retrieval pipeline yet. Validate the query vector and ask Qdrant through LlamaIndex for one result, handling empty collections clearly."
      ],
      "check": "Why is similarity_top_k set to one here?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:39"
    },
    {
      "id": 40,
      "title": "Return the matched original chunk and its database score",
      "phase": "Persist and inspect real Qdrant points",
      "path": "src/qdrant_document_index/index.py",
      "snapshot": "from dataclasses import asdict, dataclass\nfrom uuid import NAMESPACE_URL, uuid5\n\nfrom llama_index.core.schema import TextNode\nfrom llama_index.core.vector_stores.types import VectorStoreQuery\nfrom llama_index.vector_stores.qdrant import QdrantVectorStore\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.records import EmbeddedChunk, Embedding\nfrom local_text_embedding.similarity import unit\n\nDENSE = \"text-dense\"\nSCHEMA = \"d02-m05-v1\"\n\n\n@dataclass(frozen=True)\nclass Contract:\n    model_id: str\n    dimensions: int\n\n    def __post_init__(self):\n        if not isinstance(self.model_id, str) or not self.model_id.strip():\n            raise ValueError(\"Model identity must not be empty.\")\n        if type(self.dimensions) is not int or self.dimensions < 1:\n            raise ValueError(\"Dimensions must be a positive integer.\")\n\n    def metadata(self) -> dict:\n        return {\"schema\": SCHEMA, \"model_id\": self.model_id, \"dimensions\": self.dimensions}\n\n    def vector(self, embedding: Embedding) -> list[float]:\n        if embedding.model_id != self.model_id:\n            raise ValueError(\"Embedding model identity mismatch.\")\n        if embedding.dimensions != self.dimensions:\n            raise ValueError(\"Embedding dimension mismatch.\")\n        return list(unit(embedding.values))\n\n\ndef point_id(node_id: str) -> str:\n    if len(node_id) != 64 or any(c not in \"0123456789abcdef\" for c in node_id):\n        raise ValueError(\"Expected a stable SHA-256 chunk ID.\")\n    return str(uuid5(NAMESPACE_URL, \"gradstudio:d02-m05:\" + node_id))\n\n\ndef to_node(item: EmbeddedChunk, contract: Contract) -> TextNode:\n    chunk = item.chunk\n    if not chunk.file or chunk.page < 1 or not chunk.text.strip():\n        raise ValueError(\"Invalid source chunk provenance.\")\n    if chunk.start < 0 or chunk.end - chunk.start != len(chunk.text):\n        raise ValueError(\"Invalid source chunk offsets.\")\n    metadata = asdict(chunk)\n    text = metadata.pop(\"text\")\n    metadata[\"model_id\"] = contract.model_id\n    return TextNode(id_=point_id(chunk.node_id), text=text, metadata=metadata,\n                    embedding=contract.vector(item.embedding))\n\n\n@dataclass(frozen=True)\nclass Hit:\n    point_id: str\n    node_id: str\n    file: str\n    page: int\n    page_label: str\n    start: int\n    end: int\n    text: str\n    score: float\n\n\nclass DocumentIndex:\n    def __init__(self, client: QdrantClient, name: str, contract: Contract, *, create=False):\n        self.client, self.name, self.contract = client, name, contract\n        if not client.collection_exists(name):\n            if not create:\n                raise ValueError(\"Collection not found; seed it first.\")\n            client.create_collection(\n                collection_name=name, vectors_config={DENSE: models.VectorParams(\n                    size=contract.dimensions, distance=models.Distance.COSINE)},\n                metadata=contract.metadata(),\n            )\n        self.check_contract()\n        self.store = QdrantVectorStore(client=client, collection_name=name,\n                                       dense_vector_name=DENSE, index_doc_id=False)\n\n    def check_contract(self):\n        config = self.client.get_collection(self.name).config\n        if config.metadata != self.contract.metadata():\n            raise ValueError(\"Collection model/schema identity mismatch; use a new collection.\")\n        vectors = config.params.vectors\n        if not isinstance(vectors, dict) or set(vectors) != {DENSE}:\n            raise ValueError(\"Collection vector layout mismatch.\")\n        spec = vectors[DENSE]\n        if spec.size != self.contract.dimensions or spec.distance != models.Distance.COSINE:\n            raise ValueError(\"Collection dimension/distance mismatch.\")\n\n    def add(self, items: list[EmbeddedChunk]) -> list[str]:\n        if not items:\n            raise ValueError(\"At least one embedded chunk is required.\")\n        self.check_contract()\n        nodes = [to_node(item, self.contract) for item in items]\n        ids = [node.node_id for node in nodes]\n        if len(set(ids)) != len(ids):\n            raise ValueError(\"Duplicate chunk node ID.\")\n        return self.store.add(nodes)\n\n    def count(self) -> int:\n        self.check_contract()\n        return self.client.count(self.name, exact=True).count\n\n    def check_payload(self, identifier: str, metadata: dict):\n        if metadata.get(\"model_id\") != self.contract.model_id:\n            raise ValueError(\"Stored point model identity mismatch.\")\n        if identifier != point_id(metadata[\"node_id\"]):\n            raise ValueError(\"Stored point source identity mismatch.\")\n\n    def inspect(self) -> dict:\n        self.check_contract()\n        points, _ = self.client.scroll(self.name, limit=1, with_payload=True, with_vectors=False)\n        sample = None\n        if points:\n            point = points[0]\n            payload = point.payload or {}\n            self.check_payload(str(point.id), payload)\n            fields = (\"node_id\", \"file\", \"page\", \"page_label\", \"start\", \"end\", \"model_id\")\n            sample = {\"point_id\": str(point.id), **{key: payload[key] for key in fields}}\n        return {\"collection\": self.name, **self.contract.metadata(),\n                \"point_count\": self.count(), \"sample\": sample}\n\n    def lookup(self, query: Embedding) -> Hit | None:\n        self.check_contract()\n        result = self.store.query(VectorStoreQuery(\n            query_embedding=self.contract.vector(query), similarity_top_k=1))\n        if not result.nodes:\n            return None\n        node = result.nodes[0]\n        self.check_payload(node.node_id, node.metadata)\n        m = node.metadata\n        return Hit(node.node_id, m[\"node_id\"], m[\"file\"], m[\"page\"], m[\"page_label\"],\n                   m[\"start\"], m[\"end\"], node.text, float(result.similarities[0]))\n",
      "highlight": [
        [
          135,
          139
        ]
      ],
      "goal": "Return the matched original chunk and its database score",
      "mentor": [
        "The vector store returned a node from Qdrant. Validate its preserved model and source identity before constructing a typed hit with exact text, offsets and the measured score."
      ],
      "check": "Where does the score in the Hit come from?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:40"
    },
    {
      "id": 41,
      "title": "Create src/qdrant_document_index/cli.py",
      "phase": "Create the local command interface",
      "path": "src/qdrant_document_index/cli.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create src/qdrant_document_index/cli.py",
      "mentor": [
        "Create the empty src/qdrant_document_index/cli.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible."
      ],
      "check": "Why create src/qdrant_document_index/cli.py before its first edit?",
      "links": [],
      "command": "touch src/qdrant_document_index/cli.py",
      "output": "Expected: empty src/qdrant_document_index/cli.py created.",
      "focus": null,
      "eventId": "file:src/qdrant_document_index/cli.py"
    },
    {
      "id": 42,
      "title": "Import CLI and JSON serialization utilities",
      "phase": "Create the local command interface",
      "path": "src/qdrant_document_index/cli.py",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\nfrom urllib.parse import urlsplit\n",
      "highlight": [
        [
          1,
          6
        ]
      ],
      "goal": "Import CLI and JSON serialization utilities",
      "mentor": [
        "The index layer is now usable by Python callers. Add a local command interface that accepts arguments, handles paths and URLs, and prints structured JSON for manual inspection."
      ],
      "check": "Why print JSON rather than an informal prose response?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:42"
    },
    {
      "id": 43,
      "title": "Import the previous real encoder and actual index implementation",
      "phase": "Create the local command interface",
      "path": "src/qdrant_document_index/cli.py",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\nfrom urllib.parse import urlsplit\n\nfrom document_chunker.chunk import Chunk\nfrom local_text_embedding.bge import BgeEncoder, DIMENSIONS, MODEL_ID\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom qdrant_client import QdrantClient\nfrom qdrant_client.http.exceptions import ResponseHandlingException, UnexpectedResponse\n\nfrom .index import Contract, DocumentIndex\n",
      "highlight": [
        [
          8,
          15
        ]
      ],
      "goal": "Import the previous real encoder and actual index implementation",
      "mentor": [
        "The command must use the same previous model and source chunks. Import their existing records and encoder, the Qdrant connection errors and the new index contract without copying implementations."
      ],
      "check": "Where do sample chunk IDs and actual BGE vectors originate?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:43"
    },
    {
      "id": 44,
      "title": "Connect to real local disk mode or an explicit localhost service",
      "phase": "Create the local command interface",
      "path": "src/qdrant_document_index/cli.py",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\nfrom urllib.parse import urlsplit\n\nfrom document_chunker.chunk import Chunk\nfrom local_text_embedding.bge import BgeEncoder, DIMENSIONS, MODEL_ID\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom qdrant_client import QdrantClient\nfrom qdrant_client.http.exceptions import ResponseHandlingException, UnexpectedResponse\n\nfrom .index import Contract, DocumentIndex\n\n\ndef make_client(path: Path, url: str | None) -> QdrantClient:\n    if url is None:\n        return QdrantClient(path=str(path))\n    parsed = urlsplit(url)\n    if (parsed.scheme != \"http\" or parsed.hostname != \"127.0.0.1\" or not parsed.port\n            or parsed.netloc != f\"127.0.0.1:{parsed.port}\" or parsed.path not in (\"\", \"/\")\n            or parsed.query or parsed.fragment):\n        raise ValueError(\"Use an explicit local URL: http://127.0.0.1:PORT\")\n",
      "highlight": [
        [
          18,
          25
        ]
      ],
      "goal": "Connect to real local disk mode or an explicit localhost service",
      "mentor": [
        "A learner can practice persistence without a Docker daemon, then switch to the actual service. Restrict network URLs to explicit localhost HTTP ports to avoid accidental remote access."
      ],
      "check": "How does path mode differ from URL mode?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:44"
    },
    {
      "id": 45,
      "title": "Create the network client with a bounded timeout",
      "phase": "Create the local command interface",
      "path": "src/qdrant_document_index/cli.py",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\nfrom urllib.parse import urlsplit\n\nfrom document_chunker.chunk import Chunk\nfrom local_text_embedding.bge import BgeEncoder, DIMENSIONS, MODEL_ID\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom qdrant_client import QdrantClient\nfrom qdrant_client.http.exceptions import ResponseHandlingException, UnexpectedResponse\n\nfrom .index import Contract, DocumentIndex\n\n\ndef make_client(path: Path, url: str | None) -> QdrantClient:\n    if url is None:\n        return QdrantClient(path=str(path))\n    parsed = urlsplit(url)\n    if (parsed.scheme != \"http\" or parsed.hostname != \"127.0.0.1\" or not parsed.port\n            or parsed.netloc != f\"127.0.0.1:{parsed.port}\" or parsed.path not in (\"\", \"/\")\n            or parsed.query or parsed.fragment):\n        raise ValueError(\"Use an explicit local URL: http://127.0.0.1:PORT\")\n    return QdrantClient(url=url, timeout=10)\n",
      "highlight": [
        [
          26,
          26
        ]
      ],
      "goal": "Create the network client with a bounded timeout",
      "mentor": [
        "The URL has passed the local-only validation rules. Construct the actual HTTP Qdrant client with a finite timeout before the index wrapper attempts any collection operations."
      ],
      "check": "Why use a bounded client timeout?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:45"
    },
    {
      "id": 46,
      "title": "Declare seed, inspect and lookup commands with storage options",
      "phase": "Create the local command interface",
      "path": "src/qdrant_document_index/cli.py",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\nfrom urllib.parse import urlsplit\n\nfrom document_chunker.chunk import Chunk\nfrom local_text_embedding.bge import BgeEncoder, DIMENSIONS, MODEL_ID\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom qdrant_client import QdrantClient\nfrom qdrant_client.http.exceptions import ResponseHandlingException, UnexpectedResponse\n\nfrom .index import Contract, DocumentIndex\n\n\ndef make_client(path: Path, url: str | None) -> QdrantClient:\n    if url is None:\n        return QdrantClient(path=str(path))\n    parsed = urlsplit(url)\n    if (parsed.scheme != \"http\" or parsed.hostname != \"127.0.0.1\" or not parsed.port\n            or parsed.netloc != f\"127.0.0.1:{parsed.port}\" or parsed.path not in (\"\", \"/\")\n            or parsed.query or parsed.fragment):\n        raise ValueError(\"Use an explicit local URL: http://127.0.0.1:PORT\")\n    return QdrantClient(url=url, timeout=10)\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Persistent, model-checked Qdrant document index.\")\n    parser.add_argument(\"action\", choices=(\"seed\", \"inspect\", \"lookup\"))\n    storage = parser.add_mutually_exclusive_group()\n    storage.add_argument(\"--path\", type=Path, default=Path(\".qdrant-index\"))\n    storage.add_argument(\"--url\")\n    parser.add_argument(\"--collection\", default=\"documents\")\n",
      "highlight": [
        [
          29,
          35
        ]
      ],
      "goal": "Declare seed, inspect and lookup commands with storage options",
      "mentor": [
        "The connection factory supports both intended execution modes. Add three explicit commands and mutually exclusive storage options so the learner can choose a disk directory or a running service."
      ],
      "check": "Which action writes points?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:46"
    },
    {
      "id": 47,
      "title": "Choose fixture geometry or actual BGE model mode",
      "phase": "Create the local command interface",
      "path": "src/qdrant_document_index/cli.py",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\nfrom urllib.parse import urlsplit\n\nfrom document_chunker.chunk import Chunk\nfrom local_text_embedding.bge import BgeEncoder, DIMENSIONS, MODEL_ID\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom qdrant_client import QdrantClient\nfrom qdrant_client.http.exceptions import ResponseHandlingException, UnexpectedResponse\n\nfrom .index import Contract, DocumentIndex\n\n\ndef make_client(path: Path, url: str | None) -> QdrantClient:\n    if url is None:\n        return QdrantClient(path=str(path))\n    parsed = urlsplit(url)\n    if (parsed.scheme != \"http\" or parsed.hostname != \"127.0.0.1\" or not parsed.port\n            or parsed.netloc != f\"127.0.0.1:{parsed.port}\" or parsed.path not in (\"\", \"/\")\n            or parsed.query or parsed.fragment):\n        raise ValueError(\"Use an explicit local URL: http://127.0.0.1:PORT\")\n    return QdrantClient(url=url, timeout=10)\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Persistent, model-checked Qdrant document index.\")\n    parser.add_argument(\"action\", choices=(\"seed\", \"inspect\", \"lookup\"))\n    storage = parser.add_mutually_exclusive_group()\n    storage.add_argument(\"--path\", type=Path, default=Path(\".qdrant-index\"))\n    storage.add_argument(\"--url\")\n    parser.add_argument(\"--collection\", default=\"documents\")\n    mode = parser.add_mutually_exclusive_group(required=True)\n    mode.add_argument(\"--fixture\", action=\"store_true\")\n    mode.add_argument(\"--model-dir\", type=Path)\n    parser.add_argument(\"--chunks\", type=Path)\n    parser.add_argument(\"--query\", default=QUERY)\n    args = parser.parse_args()\n    client = None\n",
      "highlight": [
        [
          36,
          42
        ]
      ],
      "goal": "Choose fixture geometry or actual BGE model mode",
      "mentor": [
        "The storage target is independent of encoding mode. Require one explicit encoder choice and accept an optional prior chunk JSONL path or query before parsing the command."
      ],
      "check": "Why keep fixture and BGE choices mutually exclusive?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:47"
    },
    {
      "id": 48,
      "title": "Open a compatible collection before reading or seeding",
      "phase": "Create the local command interface",
      "path": "src/qdrant_document_index/cli.py",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\nfrom urllib.parse import urlsplit\n\nfrom document_chunker.chunk import Chunk\nfrom local_text_embedding.bge import BgeEncoder, DIMENSIONS, MODEL_ID\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom qdrant_client import QdrantClient\nfrom qdrant_client.http.exceptions import ResponseHandlingException, UnexpectedResponse\n\nfrom .index import Contract, DocumentIndex\n\n\ndef make_client(path: Path, url: str | None) -> QdrantClient:\n    if url is None:\n        return QdrantClient(path=str(path))\n    parsed = urlsplit(url)\n    if (parsed.scheme != \"http\" or parsed.hostname != \"127.0.0.1\" or not parsed.port\n            or parsed.netloc != f\"127.0.0.1:{parsed.port}\" or parsed.path not in (\"\", \"/\")\n            or parsed.query or parsed.fragment):\n        raise ValueError(\"Use an explicit local URL: http://127.0.0.1:PORT\")\n    return QdrantClient(url=url, timeout=10)\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Persistent, model-checked Qdrant document index.\")\n    parser.add_argument(\"action\", choices=(\"seed\", \"inspect\", \"lookup\"))\n    storage = parser.add_mutually_exclusive_group()\n    storage.add_argument(\"--path\", type=Path, default=Path(\".qdrant-index\"))\n    storage.add_argument(\"--url\")\n    parser.add_argument(\"--collection\", default=\"documents\")\n    mode = parser.add_mutually_exclusive_group(required=True)\n    mode.add_argument(\"--fixture\", action=\"store_true\")\n    mode.add_argument(\"--model-dir\", type=Path)\n    parser.add_argument(\"--chunks\", type=Path)\n    parser.add_argument(\"--query\", default=QUERY)\n    args = parser.parse_args()\n    client = None\n    try:\n        if args.chunks and (args.fixture or args.action != \"seed\"):\n            raise ValueError(\"Custom chunk JSONL requires real-model seed mode.\")\n        contract = Contract(FIXTURE_ID, 3) if args.fixture else Contract(MODEL_ID, DIMENSIONS)\n        client = make_client(args.path, args.url)\n        index = DocumentIndex(client, args.collection, contract, create=args.action == \"seed\")\n        if args.action == \"inspect\":\n            print(json.dumps(index.inspect(), indent=2, ensure_ascii=False))\n",
      "highlight": [
        [
          43,
          50
        ]
      ],
      "goal": "Open a compatible collection before reading or seeding",
      "mentor": [
        "After input parsing, restrict custom chunk files to real-model seed mode. Construct the exact contract, open the selected client and refuse an incompatible or missing collection before reading."
      ],
      "check": "Does inspect need to load model weights?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:48"
    },
    {
      "id": 49,
      "title": "Reuse original chunks, embed them and write through the index",
      "phase": "Create the local command interface",
      "path": "src/qdrant_document_index/cli.py",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\nfrom urllib.parse import urlsplit\n\nfrom document_chunker.chunk import Chunk\nfrom local_text_embedding.bge import BgeEncoder, DIMENSIONS, MODEL_ID\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom qdrant_client import QdrantClient\nfrom qdrant_client.http.exceptions import ResponseHandlingException, UnexpectedResponse\n\nfrom .index import Contract, DocumentIndex\n\n\ndef make_client(path: Path, url: str | None) -> QdrantClient:\n    if url is None:\n        return QdrantClient(path=str(path))\n    parsed = urlsplit(url)\n    if (parsed.scheme != \"http\" or parsed.hostname != \"127.0.0.1\" or not parsed.port\n            or parsed.netloc != f\"127.0.0.1:{parsed.port}\" or parsed.path not in (\"\", \"/\")\n            or parsed.query or parsed.fragment):\n        raise ValueError(\"Use an explicit local URL: http://127.0.0.1:PORT\")\n    return QdrantClient(url=url, timeout=10)\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Persistent, model-checked Qdrant document index.\")\n    parser.add_argument(\"action\", choices=(\"seed\", \"inspect\", \"lookup\"))\n    storage = parser.add_mutually_exclusive_group()\n    storage.add_argument(\"--path\", type=Path, default=Path(\".qdrant-index\"))\n    storage.add_argument(\"--url\")\n    parser.add_argument(\"--collection\", default=\"documents\")\n    mode = parser.add_mutually_exclusive_group(required=True)\n    mode.add_argument(\"--fixture\", action=\"store_true\")\n    mode.add_argument(\"--model-dir\", type=Path)\n    parser.add_argument(\"--chunks\", type=Path)\n    parser.add_argument(\"--query\", default=QUERY)\n    args = parser.parse_args()\n    client = None\n    try:\n        if args.chunks and (args.fixture or args.action != \"seed\"):\n            raise ValueError(\"Custom chunk JSONL requires real-model seed mode.\")\n        contract = Contract(FIXTURE_ID, 3) if args.fixture else Contract(MODEL_ID, DIMENSIONS)\n        client = make_client(args.path, args.url)\n        index = DocumentIndex(client, args.collection, contract, create=args.action == \"seed\")\n        if args.action == \"inspect\":\n            print(json.dumps(index.inspect(), indent=2, ensure_ascii=False))\n        else:\n            encoder = FixtureEncoder() if args.fixture else BgeEncoder(args.model_dir)\n            if args.action == \"seed\":\n                chunks = ([Chunk(**json.loads(line)) for line in\n                           args.chunks.read_text(encoding=\"utf-8\").splitlines()]\n                          if args.chunks else sample_chunks())\n                ids = index.add(embed_chunks(chunks, encoder))\n                print(json.dumps({\"upserted\": len(ids), **index.inspect()}, indent=2, ensure_ascii=False))\n",
      "highlight": [
        [
          51,
          58
        ]
      ],
      "goal": "Reuse original chunks, embed them and write through the index",
      "mentor": [
        "For seed mode, instantiate the previous encoder and either load the actual chunk JSONL or use the existing sample chunk factory. Embed those source objects and upsert them."
      ],
      "check": "What is kept when loading a prior JSONL chunk file?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:49"
    },
    {
      "id": 50,
      "title": "Encode lookup input and report controlled failures",
      "phase": "Create the local command interface",
      "path": "src/qdrant_document_index/cli.py",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\nfrom urllib.parse import urlsplit\n\nfrom document_chunker.chunk import Chunk\nfrom local_text_embedding.bge import BgeEncoder, DIMENSIONS, MODEL_ID\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom qdrant_client import QdrantClient\nfrom qdrant_client.http.exceptions import ResponseHandlingException, UnexpectedResponse\n\nfrom .index import Contract, DocumentIndex\n\n\ndef make_client(path: Path, url: str | None) -> QdrantClient:\n    if url is None:\n        return QdrantClient(path=str(path))\n    parsed = urlsplit(url)\n    if (parsed.scheme != \"http\" or parsed.hostname != \"127.0.0.1\" or not parsed.port\n            or parsed.netloc != f\"127.0.0.1:{parsed.port}\" or parsed.path not in (\"\", \"/\")\n            or parsed.query or parsed.fragment):\n        raise ValueError(\"Use an explicit local URL: http://127.0.0.1:PORT\")\n    return QdrantClient(url=url, timeout=10)\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Persistent, model-checked Qdrant document index.\")\n    parser.add_argument(\"action\", choices=(\"seed\", \"inspect\", \"lookup\"))\n    storage = parser.add_mutually_exclusive_group()\n    storage.add_argument(\"--path\", type=Path, default=Path(\".qdrant-index\"))\n    storage.add_argument(\"--url\")\n    parser.add_argument(\"--collection\", default=\"documents\")\n    mode = parser.add_mutually_exclusive_group(required=True)\n    mode.add_argument(\"--fixture\", action=\"store_true\")\n    mode.add_argument(\"--model-dir\", type=Path)\n    parser.add_argument(\"--chunks\", type=Path)\n    parser.add_argument(\"--query\", default=QUERY)\n    args = parser.parse_args()\n    client = None\n    try:\n        if args.chunks and (args.fixture or args.action != \"seed\"):\n            raise ValueError(\"Custom chunk JSONL requires real-model seed mode.\")\n        contract = Contract(FIXTURE_ID, 3) if args.fixture else Contract(MODEL_ID, DIMENSIONS)\n        client = make_client(args.path, args.url)\n        index = DocumentIndex(client, args.collection, contract, create=args.action == \"seed\")\n        if args.action == \"inspect\":\n            print(json.dumps(index.inspect(), indent=2, ensure_ascii=False))\n        else:\n            encoder = FixtureEncoder() if args.fixture else BgeEncoder(args.model_dir)\n            if args.action == \"seed\":\n                chunks = ([Chunk(**json.loads(line)) for line in\n                           args.chunks.read_text(encoding=\"utf-8\").splitlines()]\n                          if args.chunks else sample_chunks())\n                ids = index.add(embed_chunks(chunks, encoder))\n                print(json.dumps({\"upserted\": len(ids), **index.inspect()}, indent=2, ensure_ascii=False))\n            else:\n                hit = index.lookup(encoder.encode(args.query, query=True))\n                print(json.dumps(asdict(hit) if hit else None, indent=2, ensure_ascii=False))\n    except (ValueError, TypeError, OSError, RuntimeError, KeyError,\n            ResponseHandlingException, UnexpectedResponse) as exc:\n        print(f\"Error: {exc}\", file=sys.stderr)\n        return 1\n",
      "highlight": [
        [
          59,
          65
        ]
      ],
      "goal": "Encode lookup input and report controlled failures",
      "mentor": [
        "The seed command can persist actual data. Implement the single-result lookup by encoding query text with the same model, then convert known application and Qdrant failures into clear errors."
      ],
      "check": "Why encode the query with query=True?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:50"
    },
    {
      "id": 51,
      "title": "Close the storage client regardless of exit path",
      "phase": "Create the local command interface",
      "path": "src/qdrant_document_index/cli.py",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\nfrom urllib.parse import urlsplit\n\nfrom document_chunker.chunk import Chunk\nfrom local_text_embedding.bge import BgeEncoder, DIMENSIONS, MODEL_ID\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom qdrant_client import QdrantClient\nfrom qdrant_client.http.exceptions import ResponseHandlingException, UnexpectedResponse\n\nfrom .index import Contract, DocumentIndex\n\n\ndef make_client(path: Path, url: str | None) -> QdrantClient:\n    if url is None:\n        return QdrantClient(path=str(path))\n    parsed = urlsplit(url)\n    if (parsed.scheme != \"http\" or parsed.hostname != \"127.0.0.1\" or not parsed.port\n            or parsed.netloc != f\"127.0.0.1:{parsed.port}\" or parsed.path not in (\"\", \"/\")\n            or parsed.query or parsed.fragment):\n        raise ValueError(\"Use an explicit local URL: http://127.0.0.1:PORT\")\n    return QdrantClient(url=url, timeout=10)\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Persistent, model-checked Qdrant document index.\")\n    parser.add_argument(\"action\", choices=(\"seed\", \"inspect\", \"lookup\"))\n    storage = parser.add_mutually_exclusive_group()\n    storage.add_argument(\"--path\", type=Path, default=Path(\".qdrant-index\"))\n    storage.add_argument(\"--url\")\n    parser.add_argument(\"--collection\", default=\"documents\")\n    mode = parser.add_mutually_exclusive_group(required=True)\n    mode.add_argument(\"--fixture\", action=\"store_true\")\n    mode.add_argument(\"--model-dir\", type=Path)\n    parser.add_argument(\"--chunks\", type=Path)\n    parser.add_argument(\"--query\", default=QUERY)\n    args = parser.parse_args()\n    client = None\n    try:\n        if args.chunks and (args.fixture or args.action != \"seed\"):\n            raise ValueError(\"Custom chunk JSONL requires real-model seed mode.\")\n        contract = Contract(FIXTURE_ID, 3) if args.fixture else Contract(MODEL_ID, DIMENSIONS)\n        client = make_client(args.path, args.url)\n        index = DocumentIndex(client, args.collection, contract, create=args.action == \"seed\")\n        if args.action == \"inspect\":\n            print(json.dumps(index.inspect(), indent=2, ensure_ascii=False))\n        else:\n            encoder = FixtureEncoder() if args.fixture else BgeEncoder(args.model_dir)\n            if args.action == \"seed\":\n                chunks = ([Chunk(**json.loads(line)) for line in\n                           args.chunks.read_text(encoding=\"utf-8\").splitlines()]\n                          if args.chunks else sample_chunks())\n                ids = index.add(embed_chunks(chunks, encoder))\n                print(json.dumps({\"upserted\": len(ids), **index.inspect()}, indent=2, ensure_ascii=False))\n            else:\n                hit = index.lookup(encoder.encode(args.query, query=True))\n                print(json.dumps(asdict(hit) if hit else None, indent=2, ensure_ascii=False))\n    except (ValueError, TypeError, OSError, RuntimeError, KeyError,\n            ResponseHandlingException, UnexpectedResponse) as exc:\n        print(f\"Error: {exc}\", file=sys.stderr)\n        return 1\n    finally:\n        if client is not None:\n            client.close()\n    return 0\n\n\nif __name__ == \"__main__\":\n    raise SystemExit(main())\n",
      "highlight": [
        [
          66,
          73
        ]
      ],
      "goal": "Close the storage client regardless of exit path",
      "mentor": [
        "A persistent local client holds a storage lock while open. Close its connection even when validation fails, and return the appropriate exit status to the command line."
      ],
      "check": "Why explicitly close the local Qdrant client?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:51"
    },
    {
      "id": 52,
      "title": "Inspect the saved package configuration",
      "phase": "Run the local persistent index",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the saved package configuration",
      "mentor": [
        "The command interface is implemented. Inspect the exact dependency and console-script settings before running ingestion so each executable command uses the package and dependencies just authored."
      ],
      "check": "Does cat execute the console script?",
      "links": [],
      "command": "cat pyproject.toml",
      "output": "Expected: the completed pinned package and sibling paths shown in the editor.",
      "focus": null,
      "eventId": "step:52"
    },
    {
      "id": 53,
      "title": "List the project directory",
      "phase": "Run the local persistent index",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "List the project directory",
      "mentor": [
        "Review the local structure and generated lockfile. The database will be created by the next command, not by manually adding fabricated index records to the source tree."
      ],
      "check": "What creates the disk database directory?",
      "links": [],
      "command": "ls -a",
      "output": "Expected: .gitignore, pyproject.toml, uv.lock, src, tests, scripts and .venv.",
      "focus": null,
      "eventId": "step:53"
    },
    {
      "id": 54,
      "title": "Seed three actual fixed-geometry points",
      "phase": "Run the local persistent index",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Seed three actual fixed-geometry points",
      "mentor": [
        "Start with the known three-dimensional vectors from the previous lesson. The real LlamaIndex adapter writes them to Qdrant disk mode and returns the exact stored count and sample."
      ],
      "check": "How many points should the fixture collection contain?",
      "links": [],
      "command": "uv run --locked qdrant-index seed --fixture",
      "output": "Observed local disk mode:\n{\n  \"upserted\": 3,\n  \"collection\": \"documents\",\n  \"schema\": \"d02-m05-v1\",\n  \"model_id\": \"fixture:geometry-v1\",\n  \"dimensions\": 3,\n  \"point_count\": 3,\n  \"sample\": {\n    \"point_id\": \"42179d54-8096-5532-92ab-2f24c44abaec\",\n    \"node_id\": \"db7c7dc81dbaa57935d0d800c33a2a8cfa0ed676d949a513acb1339600097ad2\",\n    \"file\": \"demo.pdf\",\n    \"page\": 1,\n    \"page_label\": \"1\",\n    \"start\": 0,\n    \"end\": 88,\n    \"model_id\": \"fixture:geometry-v1\"\n  }\n}",
      "focus": null,
      "eventId": "step:54"
    },
    {
      "id": 55,
      "title": "Inspect the collection in a separate process",
      "phase": "Run the local persistent index",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the collection in a separate process",
      "mentor": [
        "The seed process closed its disk client. Open the same path in a separate command, then read persisted collection metadata, exact point count and one source payload."
      ],
      "check": "Why inspect from a separate invocation?",
      "links": [],
      "command": "uv run --locked qdrant-index inspect --fixture",
      "output": "Observed after reopening the same disk store:\n{\n  \"collection\": \"documents\",\n  \"schema\": \"d02-m05-v1\",\n  \"model_id\": \"fixture:geometry-v1\",\n  \"dimensions\": 3,\n  \"point_count\": 3,\n  \"sample\": {\n    \"point_id\": \"42179d54-8096-5532-92ab-2f24c44abaec\",\n    \"node_id\": \"db7c7dc81dbaa57935d0d800c33a2a8cfa0ed676d949a513acb1339600097ad2\",\n    \"file\": \"demo.pdf\",\n    \"page\": 1,\n    \"page_label\": \"1\",\n    \"start\": 0,\n    \"end\": 88,\n    \"model_id\": \"fixture:geometry-v1\"\n  }\n}",
      "focus": null,
      "eventId": "step:55"
    },
    {
      "id": 56,
      "title": "Look up the stored source after reopening",
      "phase": "Run the local persistent index",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Look up the stored source after reopening",
      "mentor": [
        "The collection still has three actual points. Encode the known fixture query and request one persisted match, then inspect the original file, physical page, exact text and score."
      ],
      "check": "What is the expected fixture match?",
      "links": [],
      "command": "uv run --locked qdrant-index lookup --fixture",
      "output": "Observed local disk mode:\n{\n  \"point_id\": \"42179d54-8096-5532-92ab-2f24c44abaec\",\n  \"node_id\": \"db7c7dc81dbaa57935d0d800c33a2a8cfa0ed676d949a513acb1339600097ad2\",\n  \"file\": \"demo.pdf\",\n  \"page\": 1,\n  \"page_label\": \"1\",\n  \"start\": 0,\n  \"end\": 88,\n  \"text\": \"A database index lets a query locate matching records quickly without scanning each row.\",\n  \"score\": 1.0\n}",
      "focus": null,
      "eventId": "step:56"
    },
    {
      "id": 57,
      "title": "Seed the identical source chunks again",
      "phase": "Run the local persistent index",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Seed the identical source chunks again",
      "mentor": [
        "Repeating ingestion should not create duplicate points. Submit the same stable source IDs again and check the exact count, which must remain three rather than increasing to six."
      ],
      "check": "What makes seed idempotent for identical chunks?",
      "links": [],
      "command": "uv run --locked qdrant-index seed --fixture",
      "output": "Expected and regression-tested: upserted 3, point_count 3, same point IDs.",
      "focus": null,
      "eventId": "step:57"
    },
    {
      "id": 58,
      "title": "Download the exact previous BGE artifacts if needed",
      "phase": "Run the local persistent index",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Download the exact previous BGE artifacts if needed",
      "mentor": [
        "Fixture geometry proved the storage interface without model downloads. Reuse the previous verified BGE artifact script rather than choosing a new model or copying weights into Git."
      ],
      "check": "Why reuse the exact checkpoint and tokenizer?",
      "links": [],
      "command": "(cd ../../ai-d02-m04-local-text-embedding/project && bash scripts/download-model.sh)",
      "output": "Expected: pinned ONNX and tokenizer checksum verification; already available for the local real-model run.",
      "focus": null,
      "eventId": "step:58"
    },
    {
      "id": 59,
      "title": "Set the real model path",
      "phase": "Run the local persistent index",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Set the real model path",
      "mentor": [
        "Keep the real artifacts in the earlier embedding project. Save their relative location in a shell variable so the next seed and lookup commands use the same checkpoint."
      ],
      "check": "Where do the BGE files live?",
      "links": [],
      "command": "model_dir=../../ai-d02-m04-local-text-embedding/project/model",
      "output": "Expected: no output; path saved in this Bash session.",
      "focus": null,
      "eventId": "step:59"
    },
    {
      "id": 60,
      "title": "Seed a separate collection with real BGE embeddings",
      "phase": "Run the local persistent index",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Seed a separate collection with real BGE embeddings",
      "mentor": [
        "Now run the actual pinned BGE encoder on the original three chunks. Use a different collection name because its 384-dimensional model space is intentionally incompatible with fixture geometry."
      ],
      "check": "Why use documents_bge rather than the fixture collection?",
      "links": [],
      "command": "uv run --locked qdrant-index seed --collection documents_bge --model-dir \"$model_dir\"",
      "output": "Observed actual 384-dimensional local CPU model and disk mode:\n{\n  \"upserted\": 3,\n  \"collection\": \"documents_bge\",\n  \"schema\": \"d02-m05-v1\",\n  \"model_id\": \"BAAI/bge-small-en-v1.5@5c38ec7c405ec4b44b94cc5a9bb96e735b38267a:cls-l2-query-prefix-v1\",\n  \"dimensions\": 384,\n  \"point_count\": 3,\n  \"sample\": {\n    \"point_id\": \"42179d54-8096-5532-92ab-2f24c44abaec\",\n    \"node_id\": \"db7c7dc81dbaa57935d0d800c33a2a8cfa0ed676d949a513acb1339600097ad2\",\n    \"file\": \"demo.pdf\",\n    \"page\": 1,\n    \"page_label\": \"1\",\n    \"start\": 0,\n    \"end\": 88,\n    \"model_id\": \"BAAI/bge-small-en-v1.5@5c38ec7c405ec4b44b94cc5a9bb96e735b38267a:cls-l2-query-prefix-v1\"\n  }\n}",
      "focus": null,
      "eventId": "step:60"
    },
    {
      "id": 61,
      "title": "Look up persisted real BGE vectors",
      "phase": "Run the local persistent index",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Look up persisted real BGE vectors",
      "mentor": [
        "The real model collection now contains three stored 384-dimensional vectors. Open it again, encode the original query and observe the returned page and actual Qdrant similarity score."
      ],
      "check": "What does the observed 0.7857 score represent?",
      "links": [],
      "command": "uv run --locked qdrant-index lookup --collection documents_bge --model-dir \"$model_dir\"",
      "output": "Observed after closing and reopening the local disk client:\n{\n  \"point_id\": \"42179d54-8096-5532-92ab-2f24c44abaec\",\n  \"node_id\": \"db7c7dc81dbaa57935d0d800c33a2a8cfa0ed676d949a513acb1339600097ad2\",\n  \"file\": \"demo.pdf\",\n  \"page\": 1,\n  \"page_label\": \"1\",\n  \"start\": 0,\n  \"end\": 88,\n  \"text\": \"A database index lets a query locate matching records quickly without scanning each row.\",\n  \"score\": 0.7856618807480311\n}",
      "focus": null,
      "eventId": "step:61"
    },
    {
      "id": 62,
      "title": "Reject an incompatible collection without deleting it",
      "phase": "Run the local persistent index",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Reject an incompatible collection without deleting it",
      "mentor": [
        "Attempt to seed the real model collection with the three-dimensional fixture encoder. The persistent collection contract should fail before uploading points, protecting previously indexed vectors from mixing."
      ],
      "check": "Does the incompatibility guard automatically recreate the collection?",
      "links": [],
      "command": "uv run --locked qdrant-index seed --collection documents_bge --fixture",
      "output": "Expected and verified mismatch: exit 1\nError: Collection model/schema identity mismatch; use a new collection.",
      "focus": null,
      "eventId": "step:62"
    },
    {
      "id": 63,
      "title": "Create tests/test_index.py",
      "phase": "Verify the index contract",
      "path": "tests/test_index.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create tests/test_index.py",
      "mentor": [
        "Create the empty tests/test_index.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible."
      ],
      "check": "Why create tests/test_index.py before its first edit?",
      "links": [],
      "command": "touch tests/test_index.py",
      "output": "Expected: empty tests/test_index.py created.",
      "focus": null,
      "eventId": "file:tests/test_index.py"
    },
    {
      "id": 64,
      "title": "Import isolated database test tools",
      "phase": "Verify the index contract",
      "path": "tests/test_index.py",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient, models\n",
      "highlight": [
        [
          1,
          5
        ]
      ],
      "goal": "Import isolated database test tools",
      "mentor": [
        "The native commands demonstrated real persistent storage. Begin regression testing with a temporary disk client, pytest assertions and context cleanup so every test has independent data."
      ],
      "check": "What does contextlib.closing provide for QdrantClient?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:64"
    },
    {
      "id": 65,
      "title": "Import original fixture records and the actual index API",
      "phase": "Verify the index contract",
      "path": "tests/test_index.py",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\nfrom qdrant_document_index.cli import make_client\nfrom qdrant_document_index.index import Contract, DENSE, DocumentIndex, point_id, to_node\n\nCONTRACT = Contract(FIXTURE_ID, 3)\n",
      "highlight": [
        [
          7,
          13
        ]
      ],
      "goal": "Import original fixture records and the actual index API",
      "mentor": [
        "Regression tests must exercise our real index rather than a substitute implementation. Import the previous chunk factory, encoder and immutable vectors, then declare the fixture collection contract."
      ],
      "check": "Which encoding space is used in the native fixture tests?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:65"
    },
    {
      "id": 66,
      "title": "Generate actual embedded chunks for each test",
      "phase": "Verify the index contract",
      "path": "tests/test_index.py",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\nfrom qdrant_document_index.cli import make_client\nfrom qdrant_document_index.index import Contract, DENSE, DocumentIndex, point_id, to_node\n\nCONTRACT = Contract(FIXTURE_ID, 3)\n\n\n@pytest.fixture\ndef items():\n    return embed_chunks(sample_chunks(), FixtureEncoder())\n",
      "highlight": [
        [
          16,
          18
        ]
      ],
      "goal": "Generate actual embedded chunks for each test",
      "mentor": [
        "The prior sample fixture already creates valid page-aware chunks. Expose embedded items as a pytest fixture so tests consistently reuse the real previous chunk and embedding functions."
      ],
      "check": "Why create embedded items using the prior pipeline?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:66"
    },
    {
      "id": 67,
      "title": "Open and close a fresh disk store per test",
      "phase": "Verify the index contract",
      "path": "tests/test_index.py",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\nfrom qdrant_document_index.cli import make_client\nfrom qdrant_document_index.index import Contract, DENSE, DocumentIndex, point_id, to_node\n\nCONTRACT = Contract(FIXTURE_ID, 3)\n\n\n@pytest.fixture\ndef items():\n    return embed_chunks(sample_chunks(), FixtureEncoder())\n\n\n@pytest.fixture\ndef client(tmp_path):\n    connection = QdrantClient(path=str(tmp_path / \"db\"))\n    yield connection\n    connection.close()\n",
      "highlight": [
        [
          21,
          25
        ]
      ],
      "goal": "Open and close a fresh disk store per test",
      "mentor": [
        "Each regression test needs an empty independent directory. Open Qdrant path mode in pytest’s temporary folder and close the client after yielding it to the test."
      ],
      "check": "Why close the client after each test?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:67"
    },
    {
      "id": 68,
      "title": "Create a model-checked collection for each test",
      "phase": "Verify the index contract",
      "path": "tests/test_index.py",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\nfrom qdrant_document_index.cli import make_client\nfrom qdrant_document_index.index import Contract, DENSE, DocumentIndex, point_id, to_node\n\nCONTRACT = Contract(FIXTURE_ID, 3)\n\n\n@pytest.fixture\ndef items():\n    return embed_chunks(sample_chunks(), FixtureEncoder())\n\n\n@pytest.fixture\ndef client(tmp_path):\n    connection = QdrantClient(path=str(tmp_path / \"db\"))\n    yield connection\n    connection.close()\n\n\n@pytest.fixture\ndef index(client):\n    return DocumentIndex(client, \"docs\", CONTRACT, create=True)\n",
      "highlight": [
        [
          28,
          30
        ]
      ],
      "goal": "Create a model-checked collection for each test",
      "mentor": [
        "The client fixture now supplies an actual empty store. Use the collection wrapper to create a fresh compatible named dense collection with its full persistent metadata contract."
      ],
      "check": "Does this test fixture use a mock database?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:68"
    },
    {
      "id": 69,
      "title": "Assert the node preserves identities and physical provenance",
      "phase": "Verify the index contract",
      "path": "tests/test_index.py",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\nfrom qdrant_document_index.cli import make_client\nfrom qdrant_document_index.index import Contract, DENSE, DocumentIndex, point_id, to_node\n\nCONTRACT = Contract(FIXTURE_ID, 3)\n\n\n@pytest.fixture\ndef items():\n    return embed_chunks(sample_chunks(), FixtureEncoder())\n\n\n@pytest.fixture\ndef client(tmp_path):\n    connection = QdrantClient(path=str(tmp_path / \"db\"))\n    yield connection\n    connection.close()\n\n\n@pytest.fixture\ndef index(client):\n    return DocumentIndex(client, \"docs\", CONTRACT, create=True)\n\n\ndef test_node_keeps_original_identity_and_provenance(items):\n    original = items[0].chunk\n    node = to_node(items[0], CONTRACT)\n    assert node.node_id == point_id(original.node_id)\n    assert node.metadata[\"node_id\"] == original.node_id\n    assert node.metadata[\"file\"] == original.file\n    assert node.metadata[\"page\"] == original.page\n    assert node.metadata[\"start\"] == original.start and node.metadata[\"end\"] == original.end\n",
      "highlight": [
        [
          33,
          40
        ]
      ],
      "goal": "Assert the node preserves identities and physical provenance",
      "mentor": [
        "Start by testing conversion before database insertion. Confirm the deterministic point UUID and original source hash, physical page, filename and exact character span all match the incoming chunk."
      ],
      "check": "Why assert the original chunk hash separately from the point UUID?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:69"
    },
    {
      "id": 70,
      "title": "Assert unchanged source content and normalized vector",
      "phase": "Verify the index contract",
      "path": "tests/test_index.py",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\nfrom qdrant_document_index.cli import make_client\nfrom qdrant_document_index.index import Contract, DENSE, DocumentIndex, point_id, to_node\n\nCONTRACT = Contract(FIXTURE_ID, 3)\n\n\n@pytest.fixture\ndef items():\n    return embed_chunks(sample_chunks(), FixtureEncoder())\n\n\n@pytest.fixture\ndef client(tmp_path):\n    connection = QdrantClient(path=str(tmp_path / \"db\"))\n    yield connection\n    connection.close()\n\n\n@pytest.fixture\ndef index(client):\n    return DocumentIndex(client, \"docs\", CONTRACT, create=True)\n\n\ndef test_node_keeps_original_identity_and_provenance(items):\n    original = items[0].chunk\n    node = to_node(items[0], CONTRACT)\n    assert node.node_id == point_id(original.node_id)\n    assert node.metadata[\"node_id\"] == original.node_id\n    assert node.metadata[\"file\"] == original.file\n    assert node.metadata[\"page\"] == original.page\n    assert node.metadata[\"start\"] == original.start and node.metadata[\"end\"] == original.end\n    assert node.text == original.text\n    assert node.embedding == pytest.approx([0.6, 0.8, 0.0])\n",
      "highlight": [
        [
          41,
          42
        ]
      ],
      "goal": "Assert unchanged source content and normalized vector",
      "mentor": [
        "The point conversion preserved its location metadata. Verify the full original text and normalized geometry vector as well, so indexing cannot hide an accidental text edit or vector change."
      ],
      "check": "What is the unit vector of (6,8,0)?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:70"
    },
    {
      "id": 71,
      "title": "Write and inspect three real points",
      "phase": "Verify the index contract",
      "path": "tests/test_index.py",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\nfrom qdrant_document_index.cli import make_client\nfrom qdrant_document_index.index import Contract, DENSE, DocumentIndex, point_id, to_node\n\nCONTRACT = Contract(FIXTURE_ID, 3)\n\n\n@pytest.fixture\ndef items():\n    return embed_chunks(sample_chunks(), FixtureEncoder())\n\n\n@pytest.fixture\ndef client(tmp_path):\n    connection = QdrantClient(path=str(tmp_path / \"db\"))\n    yield connection\n    connection.close()\n\n\n@pytest.fixture\ndef index(client):\n    return DocumentIndex(client, \"docs\", CONTRACT, create=True)\n\n\ndef test_node_keeps_original_identity_and_provenance(items):\n    original = items[0].chunk\n    node = to_node(items[0], CONTRACT)\n    assert node.node_id == point_id(original.node_id)\n    assert node.metadata[\"node_id\"] == original.node_id\n    assert node.metadata[\"file\"] == original.file\n    assert node.metadata[\"page\"] == original.page\n    assert node.metadata[\"start\"] == original.start and node.metadata[\"end\"] == original.end\n    assert node.text == original.text\n    assert node.embedding == pytest.approx([0.6, 0.8, 0.0])\n\n\ndef test_count_inspect_and_lookup(index, items):\n    ids = index.add(items)\n    assert len(ids) == index.count() == 3\n    snapshot = index.inspect()\n    assert snapshot[\"model_id\"] == FIXTURE_ID\n    assert snapshot[\"sample\"][\"node_id\"] in {item.chunk.node_id for item in items}\n",
      "highlight": [
        [
          45,
          50
        ]
      ],
      "goal": "Write and inspect three real points",
      "mentor": [
        "Now exercise the actual LlamaIndex upload into a local Qdrant collection. Verify the returned ID count, independently measured database count, collection identity and sampled original source ID."
      ],
      "check": "Why compare written IDs and exact count?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:71"
    },
    {
      "id": 72,
      "title": "Check the top match and original source text",
      "phase": "Verify the index contract",
      "path": "tests/test_index.py",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\nfrom qdrant_document_index.cli import make_client\nfrom qdrant_document_index.index import Contract, DENSE, DocumentIndex, point_id, to_node\n\nCONTRACT = Contract(FIXTURE_ID, 3)\n\n\n@pytest.fixture\ndef items():\n    return embed_chunks(sample_chunks(), FixtureEncoder())\n\n\n@pytest.fixture\ndef client(tmp_path):\n    connection = QdrantClient(path=str(tmp_path / \"db\"))\n    yield connection\n    connection.close()\n\n\n@pytest.fixture\ndef index(client):\n    return DocumentIndex(client, \"docs\", CONTRACT, create=True)\n\n\ndef test_node_keeps_original_identity_and_provenance(items):\n    original = items[0].chunk\n    node = to_node(items[0], CONTRACT)\n    assert node.node_id == point_id(original.node_id)\n    assert node.metadata[\"node_id\"] == original.node_id\n    assert node.metadata[\"file\"] == original.file\n    assert node.metadata[\"page\"] == original.page\n    assert node.metadata[\"start\"] == original.start and node.metadata[\"end\"] == original.end\n    assert node.text == original.text\n    assert node.embedding == pytest.approx([0.6, 0.8, 0.0])\n\n\ndef test_count_inspect_and_lookup(index, items):\n    ids = index.add(items)\n    assert len(ids) == index.count() == 3\n    snapshot = index.inspect()\n    assert snapshot[\"model_id\"] == FIXTURE_ID\n    assert snapshot[\"sample\"][\"node_id\"] in {item.chunk.node_id for item in items}\n    hit = index.lookup(FixtureEncoder().encode(QUERY, query=True))\n    assert hit.file == \"demo.pdf\" and hit.page == 1\n    assert hit.node_id == items[0].chunk.node_id\n    assert hit.text == items[0].chunk.text and hit.score == pytest.approx(1.0)\n",
      "highlight": [
        [
          51,
          54
        ]
      ],
      "goal": "Check the top match and original source text",
      "mentor": [
        "The stored point count is correct. Send the known normalized query through the real index, then require the expected source page, original stable ID, text and score."
      ],
      "check": "Which geometric score should the matching fixture passage receive?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:72"
    },
    {
      "id": 73,
      "title": "Prove repeated seeding is idempotent",
      "phase": "Verify the index contract",
      "path": "tests/test_index.py",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\nfrom qdrant_document_index.cli import make_client\nfrom qdrant_document_index.index import Contract, DENSE, DocumentIndex, point_id, to_node\n\nCONTRACT = Contract(FIXTURE_ID, 3)\n\n\n@pytest.fixture\ndef items():\n    return embed_chunks(sample_chunks(), FixtureEncoder())\n\n\n@pytest.fixture\ndef client(tmp_path):\n    connection = QdrantClient(path=str(tmp_path / \"db\"))\n    yield connection\n    connection.close()\n\n\n@pytest.fixture\ndef index(client):\n    return DocumentIndex(client, \"docs\", CONTRACT, create=True)\n\n\ndef test_node_keeps_original_identity_and_provenance(items):\n    original = items[0].chunk\n    node = to_node(items[0], CONTRACT)\n    assert node.node_id == point_id(original.node_id)\n    assert node.metadata[\"node_id\"] == original.node_id\n    assert node.metadata[\"file\"] == original.file\n    assert node.metadata[\"page\"] == original.page\n    assert node.metadata[\"start\"] == original.start and node.metadata[\"end\"] == original.end\n    assert node.text == original.text\n    assert node.embedding == pytest.approx([0.6, 0.8, 0.0])\n\n\ndef test_count_inspect_and_lookup(index, items):\n    ids = index.add(items)\n    assert len(ids) == index.count() == 3\n    snapshot = index.inspect()\n    assert snapshot[\"model_id\"] == FIXTURE_ID\n    assert snapshot[\"sample\"][\"node_id\"] in {item.chunk.node_id for item in items}\n    hit = index.lookup(FixtureEncoder().encode(QUERY, query=True))\n    assert hit.file == \"demo.pdf\" and hit.page == 1\n    assert hit.node_id == items[0].chunk.node_id\n    assert hit.text == items[0].chunk.text and hit.score == pytest.approx(1.0)\n\n\ndef test_idempotent_upsert(index, items):\n    first = index.add(items)\n    assert index.add(items) == first\n    assert index.count() == 3\n",
      "highlight": [
        [
          57,
          60
        ]
      ],
      "goal": "Prove repeated seeding is idempotent",
      "mentor": [
        "The initial write and lookup work. Seed exactly the same source chunks twice and assert that the returned point IDs remain stable and the count remains three."
      ],
      "check": "What does idempotent upsert mean in this project?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:73"
    },
    {
      "id": 74,
      "title": "Persist a collection and capture its inspection before close",
      "phase": "Verify the index contract",
      "path": "tests/test_index.py",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\nfrom qdrant_document_index.cli import make_client\nfrom qdrant_document_index.index import Contract, DENSE, DocumentIndex, point_id, to_node\n\nCONTRACT = Contract(FIXTURE_ID, 3)\n\n\n@pytest.fixture\ndef items():\n    return embed_chunks(sample_chunks(), FixtureEncoder())\n\n\n@pytest.fixture\ndef client(tmp_path):\n    connection = QdrantClient(path=str(tmp_path / \"db\"))\n    yield connection\n    connection.close()\n\n\n@pytest.fixture\ndef index(client):\n    return DocumentIndex(client, \"docs\", CONTRACT, create=True)\n\n\ndef test_node_keeps_original_identity_and_provenance(items):\n    original = items[0].chunk\n    node = to_node(items[0], CONTRACT)\n    assert node.node_id == point_id(original.node_id)\n    assert node.metadata[\"node_id\"] == original.node_id\n    assert node.metadata[\"file\"] == original.file\n    assert node.metadata[\"page\"] == original.page\n    assert node.metadata[\"start\"] == original.start and node.metadata[\"end\"] == original.end\n    assert node.text == original.text\n    assert node.embedding == pytest.approx([0.6, 0.8, 0.0])\n\n\ndef test_count_inspect_and_lookup(index, items):\n    ids = index.add(items)\n    assert len(ids) == index.count() == 3\n    snapshot = index.inspect()\n    assert snapshot[\"model_id\"] == FIXTURE_ID\n    assert snapshot[\"sample\"][\"node_id\"] in {item.chunk.node_id for item in items}\n    hit = index.lookup(FixtureEncoder().encode(QUERY, query=True))\n    assert hit.file == \"demo.pdf\" and hit.page == 1\n    assert hit.node_id == items[0].chunk.node_id\n    assert hit.text == items[0].chunk.text and hit.score == pytest.approx(1.0)\n\n\ndef test_idempotent_upsert(index, items):\n    first = index.add(items)\n    assert index.add(items) == first\n    assert index.count() == 3\n\n\ndef test_persists_after_client_reopen(tmp_path, items):\n    path = str(tmp_path / \"persistent\")\n    with closing(QdrantClient(path=path)) as client:\n        index = DocumentIndex(client, \"docs\", CONTRACT, create=True)\n        index.add(items)\n        before = index.inspect()\n",
      "highlight": [
        [
          63,
          68
        ]
      ],
      "goal": "Persist a collection and capture its inspection before close",
      "mentor": [
        "Idempotence alone does not prove durable storage. Seed a separate named directory, inspect the collection, and let the client close so a new client can reopen it."
      ],
      "check": "Why use a separate on-disk directory for this test?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:74"
    },
    {
      "id": 75,
      "title": "Reopen the same directory without seeding again",
      "phase": "Verify the index contract",
      "path": "tests/test_index.py",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\nfrom qdrant_document_index.cli import make_client\nfrom qdrant_document_index.index import Contract, DENSE, DocumentIndex, point_id, to_node\n\nCONTRACT = Contract(FIXTURE_ID, 3)\n\n\n@pytest.fixture\ndef items():\n    return embed_chunks(sample_chunks(), FixtureEncoder())\n\n\n@pytest.fixture\ndef client(tmp_path):\n    connection = QdrantClient(path=str(tmp_path / \"db\"))\n    yield connection\n    connection.close()\n\n\n@pytest.fixture\ndef index(client):\n    return DocumentIndex(client, \"docs\", CONTRACT, create=True)\n\n\ndef test_node_keeps_original_identity_and_provenance(items):\n    original = items[0].chunk\n    node = to_node(items[0], CONTRACT)\n    assert node.node_id == point_id(original.node_id)\n    assert node.metadata[\"node_id\"] == original.node_id\n    assert node.metadata[\"file\"] == original.file\n    assert node.metadata[\"page\"] == original.page\n    assert node.metadata[\"start\"] == original.start and node.metadata[\"end\"] == original.end\n    assert node.text == original.text\n    assert node.embedding == pytest.approx([0.6, 0.8, 0.0])\n\n\ndef test_count_inspect_and_lookup(index, items):\n    ids = index.add(items)\n    assert len(ids) == index.count() == 3\n    snapshot = index.inspect()\n    assert snapshot[\"model_id\"] == FIXTURE_ID\n    assert snapshot[\"sample\"][\"node_id\"] in {item.chunk.node_id for item in items}\n    hit = index.lookup(FixtureEncoder().encode(QUERY, query=True))\n    assert hit.file == \"demo.pdf\" and hit.page == 1\n    assert hit.node_id == items[0].chunk.node_id\n    assert hit.text == items[0].chunk.text and hit.score == pytest.approx(1.0)\n\n\ndef test_idempotent_upsert(index, items):\n    first = index.add(items)\n    assert index.add(items) == first\n    assert index.count() == 3\n\n\ndef test_persists_after_client_reopen(tmp_path, items):\n    path = str(tmp_path / \"persistent\")\n    with closing(QdrantClient(path=path)) as client:\n        index = DocumentIndex(client, \"docs\", CONTRACT, create=True)\n        index.add(items)\n        before = index.inspect()\n    with closing(QdrantClient(path=path)) as client:\n        index = DocumentIndex(client, \"docs\", CONTRACT)\n        assert index.inspect() == before\n        assert index.lookup(FixtureEncoder().encode(QUERY, query=True)).page == 1\n",
      "highlight": [
        [
          69,
          72
        ]
      ],
      "goal": "Reopen the same directory without seeding again",
      "mentor": [
        "The first client has closed and released its lock. Open a new client using the same path, compare persisted inspection, and issue the query without reinserting anything."
      ],
      "check": "Does reopening require creating the collection again?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:75"
    },
    {
      "id": 76,
      "title": "Reject different model identity even with identical dimensions",
      "phase": "Verify the index contract",
      "path": "tests/test_index.py",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\nfrom qdrant_document_index.cli import make_client\nfrom qdrant_document_index.index import Contract, DENSE, DocumentIndex, point_id, to_node\n\nCONTRACT = Contract(FIXTURE_ID, 3)\n\n\n@pytest.fixture\ndef items():\n    return embed_chunks(sample_chunks(), FixtureEncoder())\n\n\n@pytest.fixture\ndef client(tmp_path):\n    connection = QdrantClient(path=str(tmp_path / \"db\"))\n    yield connection\n    connection.close()\n\n\n@pytest.fixture\ndef index(client):\n    return DocumentIndex(client, \"docs\", CONTRACT, create=True)\n\n\ndef test_node_keeps_original_identity_and_provenance(items):\n    original = items[0].chunk\n    node = to_node(items[0], CONTRACT)\n    assert node.node_id == point_id(original.node_id)\n    assert node.metadata[\"node_id\"] == original.node_id\n    assert node.metadata[\"file\"] == original.file\n    assert node.metadata[\"page\"] == original.page\n    assert node.metadata[\"start\"] == original.start and node.metadata[\"end\"] == original.end\n    assert node.text == original.text\n    assert node.embedding == pytest.approx([0.6, 0.8, 0.0])\n\n\ndef test_count_inspect_and_lookup(index, items):\n    ids = index.add(items)\n    assert len(ids) == index.count() == 3\n    snapshot = index.inspect()\n    assert snapshot[\"model_id\"] == FIXTURE_ID\n    assert snapshot[\"sample\"][\"node_id\"] in {item.chunk.node_id for item in items}\n    hit = index.lookup(FixtureEncoder().encode(QUERY, query=True))\n    assert hit.file == \"demo.pdf\" and hit.page == 1\n    assert hit.node_id == items[0].chunk.node_id\n    assert hit.text == items[0].chunk.text and hit.score == pytest.approx(1.0)\n\n\ndef test_idempotent_upsert(index, items):\n    first = index.add(items)\n    assert index.add(items) == first\n    assert index.count() == 3\n\n\ndef test_persists_after_client_reopen(tmp_path, items):\n    path = str(tmp_path / \"persistent\")\n    with closing(QdrantClient(path=path)) as client:\n        index = DocumentIndex(client, \"docs\", CONTRACT, create=True)\n        index.add(items)\n        before = index.inspect()\n    with closing(QdrantClient(path=path)) as client:\n        index = DocumentIndex(client, \"docs\", CONTRACT)\n        assert index.inspect() == before\n        assert index.lookup(FixtureEncoder().encode(QUERY, query=True)).page == 1\n\n\ndef test_reject_same_dimension_different_model(client, index, items):\n    index.add(items)\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"docs\", Contract(\"other-model\", 3), create=True)\n    assert index.count() == 3\n",
      "highlight": [
        [
          75,
          79
        ]
      ],
      "goal": "Reject different model identity even with identical dimensions",
      "mentor": [
        "Persistence is verified, but compatibility is essential. Attempt to reopen the original collection under a different model with three dimensions and assert the original count remains unchanged."
      ],
      "check": "Why does equal dimension not prove compatible embedding spaces?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:76"
    },
    {
      "id": 77,
      "title": "Reject a changed collection dimension",
      "phase": "Verify the index contract",
      "path": "tests/test_index.py",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\nfrom qdrant_document_index.cli import make_client\nfrom qdrant_document_index.index import Contract, DENSE, DocumentIndex, point_id, to_node\n\nCONTRACT = Contract(FIXTURE_ID, 3)\n\n\n@pytest.fixture\ndef items():\n    return embed_chunks(sample_chunks(), FixtureEncoder())\n\n\n@pytest.fixture\ndef client(tmp_path):\n    connection = QdrantClient(path=str(tmp_path / \"db\"))\n    yield connection\n    connection.close()\n\n\n@pytest.fixture\ndef index(client):\n    return DocumentIndex(client, \"docs\", CONTRACT, create=True)\n\n\ndef test_node_keeps_original_identity_and_provenance(items):\n    original = items[0].chunk\n    node = to_node(items[0], CONTRACT)\n    assert node.node_id == point_id(original.node_id)\n    assert node.metadata[\"node_id\"] == original.node_id\n    assert node.metadata[\"file\"] == original.file\n    assert node.metadata[\"page\"] == original.page\n    assert node.metadata[\"start\"] == original.start and node.metadata[\"end\"] == original.end\n    assert node.text == original.text\n    assert node.embedding == pytest.approx([0.6, 0.8, 0.0])\n\n\ndef test_count_inspect_and_lookup(index, items):\n    ids = index.add(items)\n    assert len(ids) == index.count() == 3\n    snapshot = index.inspect()\n    assert snapshot[\"model_id\"] == FIXTURE_ID\n    assert snapshot[\"sample\"][\"node_id\"] in {item.chunk.node_id for item in items}\n    hit = index.lookup(FixtureEncoder().encode(QUERY, query=True))\n    assert hit.file == \"demo.pdf\" and hit.page == 1\n    assert hit.node_id == items[0].chunk.node_id\n    assert hit.text == items[0].chunk.text and hit.score == pytest.approx(1.0)\n\n\ndef test_idempotent_upsert(index, items):\n    first = index.add(items)\n    assert index.add(items) == first\n    assert index.count() == 3\n\n\ndef test_persists_after_client_reopen(tmp_path, items):\n    path = str(tmp_path / \"persistent\")\n    with closing(QdrantClient(path=path)) as client:\n        index = DocumentIndex(client, \"docs\", CONTRACT, create=True)\n        index.add(items)\n        before = index.inspect()\n    with closing(QdrantClient(path=path)) as client:\n        index = DocumentIndex(client, \"docs\", CONTRACT)\n        assert index.inspect() == before\n        assert index.lookup(FixtureEncoder().encode(QUERY, query=True)).page == 1\n\n\ndef test_reject_same_dimension_different_model(client, index, items):\n    index.add(items)\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"docs\", Contract(\"other-model\", 3), create=True)\n    assert index.count() == 3\n\n\ndef test_reject_different_dimension(client, index):\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"docs\", Contract(FIXTURE_ID, 384))\n",
      "highlight": [
        [
          82,
          84
        ]
      ],
      "goal": "Reject a changed collection dimension",
      "mentor": [
        "Next test a collection contract with a different vector length. The existing metadata must refuse an incompatible request before Qdrant is given a write or search operation."
      ],
      "check": "Why should a 384-dimensional contract fail on a three-dimensional collection?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:77"
    },
    {
      "id": 78,
      "title": "Refuse a legacy collection without the model contract",
      "phase": "Verify the index contract",
      "path": "tests/test_index.py",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\nfrom qdrant_document_index.cli import make_client\nfrom qdrant_document_index.index import Contract, DENSE, DocumentIndex, point_id, to_node\n\nCONTRACT = Contract(FIXTURE_ID, 3)\n\n\n@pytest.fixture\ndef items():\n    return embed_chunks(sample_chunks(), FixtureEncoder())\n\n\n@pytest.fixture\ndef client(tmp_path):\n    connection = QdrantClient(path=str(tmp_path / \"db\"))\n    yield connection\n    connection.close()\n\n\n@pytest.fixture\ndef index(client):\n    return DocumentIndex(client, \"docs\", CONTRACT, create=True)\n\n\ndef test_node_keeps_original_identity_and_provenance(items):\n    original = items[0].chunk\n    node = to_node(items[0], CONTRACT)\n    assert node.node_id == point_id(original.node_id)\n    assert node.metadata[\"node_id\"] == original.node_id\n    assert node.metadata[\"file\"] == original.file\n    assert node.metadata[\"page\"] == original.page\n    assert node.metadata[\"start\"] == original.start and node.metadata[\"end\"] == original.end\n    assert node.text == original.text\n    assert node.embedding == pytest.approx([0.6, 0.8, 0.0])\n\n\ndef test_count_inspect_and_lookup(index, items):\n    ids = index.add(items)\n    assert len(ids) == index.count() == 3\n    snapshot = index.inspect()\n    assert snapshot[\"model_id\"] == FIXTURE_ID\n    assert snapshot[\"sample\"][\"node_id\"] in {item.chunk.node_id for item in items}\n    hit = index.lookup(FixtureEncoder().encode(QUERY, query=True))\n    assert hit.file == \"demo.pdf\" and hit.page == 1\n    assert hit.node_id == items[0].chunk.node_id\n    assert hit.text == items[0].chunk.text and hit.score == pytest.approx(1.0)\n\n\ndef test_idempotent_upsert(index, items):\n    first = index.add(items)\n    assert index.add(items) == first\n    assert index.count() == 3\n\n\ndef test_persists_after_client_reopen(tmp_path, items):\n    path = str(tmp_path / \"persistent\")\n    with closing(QdrantClient(path=path)) as client:\n        index = DocumentIndex(client, \"docs\", CONTRACT, create=True)\n        index.add(items)\n        before = index.inspect()\n    with closing(QdrantClient(path=path)) as client:\n        index = DocumentIndex(client, \"docs\", CONTRACT)\n        assert index.inspect() == before\n        assert index.lookup(FixtureEncoder().encode(QUERY, query=True)).page == 1\n\n\ndef test_reject_same_dimension_different_model(client, index, items):\n    index.add(items)\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"docs\", Contract(\"other-model\", 3), create=True)\n    assert index.count() == 3\n\n\ndef test_reject_different_dimension(client, index):\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"docs\", Contract(FIXTURE_ID, 384))\n\n\ndef test_reject_unowned_collection(client):\n    client.create_collection(\"legacy\", vectors_config=models.VectorParams(size=3, distance=models.Distance.COSINE))\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"legacy\", CONTRACT, create=True)\n",
      "highlight": [
        [
          87,
          90
        ]
      ],
      "goal": "Refuse a legacy collection without the model contract",
      "mentor": [
        "A pre-existing collection might have the expected dimensions but lack any trusted model metadata. Create such a legacy collection and prove that even explicit seed does not overwrite it."
      ],
      "check": "What if a collection has no model identity metadata?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:78"
    },
    {
      "id": 79,
      "title": "Reject an unexpected named vector layout",
      "phase": "Verify the index contract",
      "path": "tests/test_index.py",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\nfrom qdrant_document_index.cli import make_client\nfrom qdrant_document_index.index import Contract, DENSE, DocumentIndex, point_id, to_node\n\nCONTRACT = Contract(FIXTURE_ID, 3)\n\n\n@pytest.fixture\ndef items():\n    return embed_chunks(sample_chunks(), FixtureEncoder())\n\n\n@pytest.fixture\ndef client(tmp_path):\n    connection = QdrantClient(path=str(tmp_path / \"db\"))\n    yield connection\n    connection.close()\n\n\n@pytest.fixture\ndef index(client):\n    return DocumentIndex(client, \"docs\", CONTRACT, create=True)\n\n\ndef test_node_keeps_original_identity_and_provenance(items):\n    original = items[0].chunk\n    node = to_node(items[0], CONTRACT)\n    assert node.node_id == point_id(original.node_id)\n    assert node.metadata[\"node_id\"] == original.node_id\n    assert node.metadata[\"file\"] == original.file\n    assert node.metadata[\"page\"] == original.page\n    assert node.metadata[\"start\"] == original.start and node.metadata[\"end\"] == original.end\n    assert node.text == original.text\n    assert node.embedding == pytest.approx([0.6, 0.8, 0.0])\n\n\ndef test_count_inspect_and_lookup(index, items):\n    ids = index.add(items)\n    assert len(ids) == index.count() == 3\n    snapshot = index.inspect()\n    assert snapshot[\"model_id\"] == FIXTURE_ID\n    assert snapshot[\"sample\"][\"node_id\"] in {item.chunk.node_id for item in items}\n    hit = index.lookup(FixtureEncoder().encode(QUERY, query=True))\n    assert hit.file == \"demo.pdf\" and hit.page == 1\n    assert hit.node_id == items[0].chunk.node_id\n    assert hit.text == items[0].chunk.text and hit.score == pytest.approx(1.0)\n\n\ndef test_idempotent_upsert(index, items):\n    first = index.add(items)\n    assert index.add(items) == first\n    assert index.count() == 3\n\n\ndef test_persists_after_client_reopen(tmp_path, items):\n    path = str(tmp_path / \"persistent\")\n    with closing(QdrantClient(path=path)) as client:\n        index = DocumentIndex(client, \"docs\", CONTRACT, create=True)\n        index.add(items)\n        before = index.inspect()\n    with closing(QdrantClient(path=path)) as client:\n        index = DocumentIndex(client, \"docs\", CONTRACT)\n        assert index.inspect() == before\n        assert index.lookup(FixtureEncoder().encode(QUERY, query=True)).page == 1\n\n\ndef test_reject_same_dimension_different_model(client, index, items):\n    index.add(items)\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"docs\", Contract(\"other-model\", 3), create=True)\n    assert index.count() == 3\n\n\ndef test_reject_different_dimension(client, index):\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"docs\", Contract(FIXTURE_ID, 384))\n\n\ndef test_reject_unowned_collection(client):\n    client.create_collection(\"legacy\", vectors_config=models.VectorParams(size=3, distance=models.Distance.COSINE))\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"legacy\", CONTRACT, create=True)\n\n\ndef test_reject_wrong_vector_layout(client):\n    client.create_collection(\"wrong\", vectors_config={\"wrong\": models.VectorParams(size=3, distance=models.Distance.COSINE)},\n                             metadata=CONTRACT.metadata())\n    with pytest.raises(ValueError, match=\"layout mismatch\"):\n        DocumentIndex(client, \"wrong\", CONTRACT)\n",
      "highlight": [
        [
          93,
          97
        ]
      ],
      "goal": "Reject an unexpected named vector layout",
      "mentor": [
        "Metadata might claim the right model but disagree with the actual database layout. Construct a collection using a different vector name and require the index to catch it."
      ],
      "check": "Why validate the concrete vector name?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:79"
    },
    {
      "id": 80,
      "title": "Refuse a mismatched distance metric",
      "phase": "Verify the index contract",
      "path": "tests/test_index.py",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\nfrom qdrant_document_index.cli import make_client\nfrom qdrant_document_index.index import Contract, DENSE, DocumentIndex, point_id, to_node\n\nCONTRACT = Contract(FIXTURE_ID, 3)\n\n\n@pytest.fixture\ndef items():\n    return embed_chunks(sample_chunks(), FixtureEncoder())\n\n\n@pytest.fixture\ndef client(tmp_path):\n    connection = QdrantClient(path=str(tmp_path / \"db\"))\n    yield connection\n    connection.close()\n\n\n@pytest.fixture\ndef index(client):\n    return DocumentIndex(client, \"docs\", CONTRACT, create=True)\n\n\ndef test_node_keeps_original_identity_and_provenance(items):\n    original = items[0].chunk\n    node = to_node(items[0], CONTRACT)\n    assert node.node_id == point_id(original.node_id)\n    assert node.metadata[\"node_id\"] == original.node_id\n    assert node.metadata[\"file\"] == original.file\n    assert node.metadata[\"page\"] == original.page\n    assert node.metadata[\"start\"] == original.start and node.metadata[\"end\"] == original.end\n    assert node.text == original.text\n    assert node.embedding == pytest.approx([0.6, 0.8, 0.0])\n\n\ndef test_count_inspect_and_lookup(index, items):\n    ids = index.add(items)\n    assert len(ids) == index.count() == 3\n    snapshot = index.inspect()\n    assert snapshot[\"model_id\"] == FIXTURE_ID\n    assert snapshot[\"sample\"][\"node_id\"] in {item.chunk.node_id for item in items}\n    hit = index.lookup(FixtureEncoder().encode(QUERY, query=True))\n    assert hit.file == \"demo.pdf\" and hit.page == 1\n    assert hit.node_id == items[0].chunk.node_id\n    assert hit.text == items[0].chunk.text and hit.score == pytest.approx(1.0)\n\n\ndef test_idempotent_upsert(index, items):\n    first = index.add(items)\n    assert index.add(items) == first\n    assert index.count() == 3\n\n\ndef test_persists_after_client_reopen(tmp_path, items):\n    path = str(tmp_path / \"persistent\")\n    with closing(QdrantClient(path=path)) as client:\n        index = DocumentIndex(client, \"docs\", CONTRACT, create=True)\n        index.add(items)\n        before = index.inspect()\n    with closing(QdrantClient(path=path)) as client:\n        index = DocumentIndex(client, \"docs\", CONTRACT)\n        assert index.inspect() == before\n        assert index.lookup(FixtureEncoder().encode(QUERY, query=True)).page == 1\n\n\ndef test_reject_same_dimension_different_model(client, index, items):\n    index.add(items)\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"docs\", Contract(\"other-model\", 3), create=True)\n    assert index.count() == 3\n\n\ndef test_reject_different_dimension(client, index):\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"docs\", Contract(FIXTURE_ID, 384))\n\n\ndef test_reject_unowned_collection(client):\n    client.create_collection(\"legacy\", vectors_config=models.VectorParams(size=3, distance=models.Distance.COSINE))\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"legacy\", CONTRACT, create=True)\n\n\ndef test_reject_wrong_vector_layout(client):\n    client.create_collection(\"wrong\", vectors_config={\"wrong\": models.VectorParams(size=3, distance=models.Distance.COSINE)},\n                             metadata=CONTRACT.metadata())\n    with pytest.raises(ValueError, match=\"layout mismatch\"):\n        DocumentIndex(client, \"wrong\", CONTRACT)\n\n\ndef test_reject_wrong_distance(client):\n    client.create_collection(\"wrong\", vectors_config={DENSE: models.VectorParams(size=3, distance=models.Distance.DOT)},\n                             metadata=CONTRACT.metadata())\n    with pytest.raises(ValueError, match=\"distance mismatch\"):\n        DocumentIndex(client, \"wrong\", CONTRACT)\n",
      "highlight": [
        [
          100,
          104
        ]
      ],
      "goal": "Refuse a mismatched distance metric",
      "mentor": [
        "A correct model and vector name are still insufficient if the database distance differs. Use a dot product collection instead of cosine and check that the index refuses it."
      ],
      "check": "Which distance metric is required?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:80"
    },
    {
      "id": 81,
      "title": "Validate all embedded chunks before any batch write",
      "phase": "Verify the index contract",
      "path": "tests/test_index.py",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\nfrom qdrant_document_index.cli import make_client\nfrom qdrant_document_index.index import Contract, DENSE, DocumentIndex, point_id, to_node\n\nCONTRACT = Contract(FIXTURE_ID, 3)\n\n\n@pytest.fixture\ndef items():\n    return embed_chunks(sample_chunks(), FixtureEncoder())\n\n\n@pytest.fixture\ndef client(tmp_path):\n    connection = QdrantClient(path=str(tmp_path / \"db\"))\n    yield connection\n    connection.close()\n\n\n@pytest.fixture\ndef index(client):\n    return DocumentIndex(client, \"docs\", CONTRACT, create=True)\n\n\ndef test_node_keeps_original_identity_and_provenance(items):\n    original = items[0].chunk\n    node = to_node(items[0], CONTRACT)\n    assert node.node_id == point_id(original.node_id)\n    assert node.metadata[\"node_id\"] == original.node_id\n    assert node.metadata[\"file\"] == original.file\n    assert node.metadata[\"page\"] == original.page\n    assert node.metadata[\"start\"] == original.start and node.metadata[\"end\"] == original.end\n    assert node.text == original.text\n    assert node.embedding == pytest.approx([0.6, 0.8, 0.0])\n\n\ndef test_count_inspect_and_lookup(index, items):\n    ids = index.add(items)\n    assert len(ids) == index.count() == 3\n    snapshot = index.inspect()\n    assert snapshot[\"model_id\"] == FIXTURE_ID\n    assert snapshot[\"sample\"][\"node_id\"] in {item.chunk.node_id for item in items}\n    hit = index.lookup(FixtureEncoder().encode(QUERY, query=True))\n    assert hit.file == \"demo.pdf\" and hit.page == 1\n    assert hit.node_id == items[0].chunk.node_id\n    assert hit.text == items[0].chunk.text and hit.score == pytest.approx(1.0)\n\n\ndef test_idempotent_upsert(index, items):\n    first = index.add(items)\n    assert index.add(items) == first\n    assert index.count() == 3\n\n\ndef test_persists_after_client_reopen(tmp_path, items):\n    path = str(tmp_path / \"persistent\")\n    with closing(QdrantClient(path=path)) as client:\n        index = DocumentIndex(client, \"docs\", CONTRACT, create=True)\n        index.add(items)\n        before = index.inspect()\n    with closing(QdrantClient(path=path)) as client:\n        index = DocumentIndex(client, \"docs\", CONTRACT)\n        assert index.inspect() == before\n        assert index.lookup(FixtureEncoder().encode(QUERY, query=True)).page == 1\n\n\ndef test_reject_same_dimension_different_model(client, index, items):\n    index.add(items)\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"docs\", Contract(\"other-model\", 3), create=True)\n    assert index.count() == 3\n\n\ndef test_reject_different_dimension(client, index):\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"docs\", Contract(FIXTURE_ID, 384))\n\n\ndef test_reject_unowned_collection(client):\n    client.create_collection(\"legacy\", vectors_config=models.VectorParams(size=3, distance=models.Distance.COSINE))\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"legacy\", CONTRACT, create=True)\n\n\ndef test_reject_wrong_vector_layout(client):\n    client.create_collection(\"wrong\", vectors_config={\"wrong\": models.VectorParams(size=3, distance=models.Distance.COSINE)},\n                             metadata=CONTRACT.metadata())\n    with pytest.raises(ValueError, match=\"layout mismatch\"):\n        DocumentIndex(client, \"wrong\", CONTRACT)\n\n\ndef test_reject_wrong_distance(client):\n    client.create_collection(\"wrong\", vectors_config={DENSE: models.VectorParams(size=3, distance=models.Distance.DOT)},\n                             metadata=CONTRACT.metadata())\n    with pytest.raises(ValueError, match=\"distance mismatch\"):\n        DocumentIndex(client, \"wrong\", CONTRACT)\n\n\ndef test_validate_whole_batch_before_write(index, items):\n    bad = replace(items[1], embedding=Embedding(\"wrong\", (1.0, 0.0, 0.0)))\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        index.add([items[0], bad])\n    assert index.count() == 0\n",
      "highlight": [
        [
          107,
          111
        ]
      ],
      "goal": "Validate all embedded chunks before any batch write",
      "mentor": [
        "Write validation should reject an invalid later item before submitting a valid earlier item. Build a two-item batch containing a different model identity and require zero stored points."
      ],
      "check": "What would a partial validation defect cause?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:81"
    },
    {
      "id": 82,
      "title": "Reject duplicate source IDs within a batch",
      "phase": "Verify the index contract",
      "path": "tests/test_index.py",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\nfrom qdrant_document_index.cli import make_client\nfrom qdrant_document_index.index import Contract, DENSE, DocumentIndex, point_id, to_node\n\nCONTRACT = Contract(FIXTURE_ID, 3)\n\n\n@pytest.fixture\ndef items():\n    return embed_chunks(sample_chunks(), FixtureEncoder())\n\n\n@pytest.fixture\ndef client(tmp_path):\n    connection = QdrantClient(path=str(tmp_path / \"db\"))\n    yield connection\n    connection.close()\n\n\n@pytest.fixture\ndef index(client):\n    return DocumentIndex(client, \"docs\", CONTRACT, create=True)\n\n\ndef test_node_keeps_original_identity_and_provenance(items):\n    original = items[0].chunk\n    node = to_node(items[0], CONTRACT)\n    assert node.node_id == point_id(original.node_id)\n    assert node.metadata[\"node_id\"] == original.node_id\n    assert node.metadata[\"file\"] == original.file\n    assert node.metadata[\"page\"] == original.page\n    assert node.metadata[\"start\"] == original.start and node.metadata[\"end\"] == original.end\n    assert node.text == original.text\n    assert node.embedding == pytest.approx([0.6, 0.8, 0.0])\n\n\ndef test_count_inspect_and_lookup(index, items):\n    ids = index.add(items)\n    assert len(ids) == index.count() == 3\n    snapshot = index.inspect()\n    assert snapshot[\"model_id\"] == FIXTURE_ID\n    assert snapshot[\"sample\"][\"node_id\"] in {item.chunk.node_id for item in items}\n    hit = index.lookup(FixtureEncoder().encode(QUERY, query=True))\n    assert hit.file == \"demo.pdf\" and hit.page == 1\n    assert hit.node_id == items[0].chunk.node_id\n    assert hit.text == items[0].chunk.text and hit.score == pytest.approx(1.0)\n\n\ndef test_idempotent_upsert(index, items):\n    first = index.add(items)\n    assert index.add(items) == first\n    assert index.count() == 3\n\n\ndef test_persists_after_client_reopen(tmp_path, items):\n    path = str(tmp_path / \"persistent\")\n    with closing(QdrantClient(path=path)) as client:\n        index = DocumentIndex(client, \"docs\", CONTRACT, create=True)\n        index.add(items)\n        before = index.inspect()\n    with closing(QdrantClient(path=path)) as client:\n        index = DocumentIndex(client, \"docs\", CONTRACT)\n        assert index.inspect() == before\n        assert index.lookup(FixtureEncoder().encode(QUERY, query=True)).page == 1\n\n\ndef test_reject_same_dimension_different_model(client, index, items):\n    index.add(items)\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"docs\", Contract(\"other-model\", 3), create=True)\n    assert index.count() == 3\n\n\ndef test_reject_different_dimension(client, index):\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"docs\", Contract(FIXTURE_ID, 384))\n\n\ndef test_reject_unowned_collection(client):\n    client.create_collection(\"legacy\", vectors_config=models.VectorParams(size=3, distance=models.Distance.COSINE))\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"legacy\", CONTRACT, create=True)\n\n\ndef test_reject_wrong_vector_layout(client):\n    client.create_collection(\"wrong\", vectors_config={\"wrong\": models.VectorParams(size=3, distance=models.Distance.COSINE)},\n                             metadata=CONTRACT.metadata())\n    with pytest.raises(ValueError, match=\"layout mismatch\"):\n        DocumentIndex(client, \"wrong\", CONTRACT)\n\n\ndef test_reject_wrong_distance(client):\n    client.create_collection(\"wrong\", vectors_config={DENSE: models.VectorParams(size=3, distance=models.Distance.DOT)},\n                             metadata=CONTRACT.metadata())\n    with pytest.raises(ValueError, match=\"distance mismatch\"):\n        DocumentIndex(client, \"wrong\", CONTRACT)\n\n\ndef test_validate_whole_batch_before_write(index, items):\n    bad = replace(items[1], embedding=Embedding(\"wrong\", (1.0, 0.0, 0.0)))\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        index.add([items[0], bad])\n    assert index.count() == 0\n\n\ndef test_reject_duplicate_ids(index, items):\n    with pytest.raises(ValueError, match=\"Duplicate\"):\n        index.add([items[0], items[0]])\n    assert index.count() == 0\n",
      "highlight": [
        [
          114,
          117
        ]
      ],
      "goal": "Reject duplicate source IDs within a batch",
      "mentor": [
        "Repeated seeding is deliberately allowed across calls, but duplicate source IDs within one submitted batch are ambiguous. Submit the same item twice and require rejection without insertion."
      ],
      "check": "How are duplicates inside one batch handled?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:82"
    },
    {
      "id": 83,
      "title": "Reject zero vectors before storage",
      "phase": "Verify the index contract",
      "path": "tests/test_index.py",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\nfrom qdrant_document_index.cli import make_client\nfrom qdrant_document_index.index import Contract, DENSE, DocumentIndex, point_id, to_node\n\nCONTRACT = Contract(FIXTURE_ID, 3)\n\n\n@pytest.fixture\ndef items():\n    return embed_chunks(sample_chunks(), FixtureEncoder())\n\n\n@pytest.fixture\ndef client(tmp_path):\n    connection = QdrantClient(path=str(tmp_path / \"db\"))\n    yield connection\n    connection.close()\n\n\n@pytest.fixture\ndef index(client):\n    return DocumentIndex(client, \"docs\", CONTRACT, create=True)\n\n\ndef test_node_keeps_original_identity_and_provenance(items):\n    original = items[0].chunk\n    node = to_node(items[0], CONTRACT)\n    assert node.node_id == point_id(original.node_id)\n    assert node.metadata[\"node_id\"] == original.node_id\n    assert node.metadata[\"file\"] == original.file\n    assert node.metadata[\"page\"] == original.page\n    assert node.metadata[\"start\"] == original.start and node.metadata[\"end\"] == original.end\n    assert node.text == original.text\n    assert node.embedding == pytest.approx([0.6, 0.8, 0.0])\n\n\ndef test_count_inspect_and_lookup(index, items):\n    ids = index.add(items)\n    assert len(ids) == index.count() == 3\n    snapshot = index.inspect()\n    assert snapshot[\"model_id\"] == FIXTURE_ID\n    assert snapshot[\"sample\"][\"node_id\"] in {item.chunk.node_id for item in items}\n    hit = index.lookup(FixtureEncoder().encode(QUERY, query=True))\n    assert hit.file == \"demo.pdf\" and hit.page == 1\n    assert hit.node_id == items[0].chunk.node_id\n    assert hit.text == items[0].chunk.text and hit.score == pytest.approx(1.0)\n\n\ndef test_idempotent_upsert(index, items):\n    first = index.add(items)\n    assert index.add(items) == first\n    assert index.count() == 3\n\n\ndef test_persists_after_client_reopen(tmp_path, items):\n    path = str(tmp_path / \"persistent\")\n    with closing(QdrantClient(path=path)) as client:\n        index = DocumentIndex(client, \"docs\", CONTRACT, create=True)\n        index.add(items)\n        before = index.inspect()\n    with closing(QdrantClient(path=path)) as client:\n        index = DocumentIndex(client, \"docs\", CONTRACT)\n        assert index.inspect() == before\n        assert index.lookup(FixtureEncoder().encode(QUERY, query=True)).page == 1\n\n\ndef test_reject_same_dimension_different_model(client, index, items):\n    index.add(items)\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"docs\", Contract(\"other-model\", 3), create=True)\n    assert index.count() == 3\n\n\ndef test_reject_different_dimension(client, index):\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"docs\", Contract(FIXTURE_ID, 384))\n\n\ndef test_reject_unowned_collection(client):\n    client.create_collection(\"legacy\", vectors_config=models.VectorParams(size=3, distance=models.Distance.COSINE))\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"legacy\", CONTRACT, create=True)\n\n\ndef test_reject_wrong_vector_layout(client):\n    client.create_collection(\"wrong\", vectors_config={\"wrong\": models.VectorParams(size=3, distance=models.Distance.COSINE)},\n                             metadata=CONTRACT.metadata())\n    with pytest.raises(ValueError, match=\"layout mismatch\"):\n        DocumentIndex(client, \"wrong\", CONTRACT)\n\n\ndef test_reject_wrong_distance(client):\n    client.create_collection(\"wrong\", vectors_config={DENSE: models.VectorParams(size=3, distance=models.Distance.DOT)},\n                             metadata=CONTRACT.metadata())\n    with pytest.raises(ValueError, match=\"distance mismatch\"):\n        DocumentIndex(client, \"wrong\", CONTRACT)\n\n\ndef test_validate_whole_batch_before_write(index, items):\n    bad = replace(items[1], embedding=Embedding(\"wrong\", (1.0, 0.0, 0.0)))\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        index.add([items[0], bad])\n    assert index.count() == 0\n\n\ndef test_reject_duplicate_ids(index, items):\n    with pytest.raises(ValueError, match=\"Duplicate\"):\n        index.add([items[0], items[0]])\n    assert index.count() == 0\n\n\ndef test_reject_zero_vector(index, items):\n    bad = replace(items[0], embedding=Embedding(FIXTURE_ID, (0.0, 0.0, 0.0)))\n    with pytest.raises(ValueError, match=\"nonzero\"):\n        index.add([bad])\n    assert index.count() == 0\n",
      "highlight": [
        [
          120,
          124
        ]
      ],
      "goal": "Reject zero vectors before storage",
      "mentor": [
        "Cosine direction is undefined for a zero vector. Replace one genuine fixture embedding with three zero values and assert that normalization refuses it without storing a point."
      ],
      "check": "Why reject a vector with norm zero?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:83"
    },
    {
      "id": 84,
      "title": "Handle a compatible empty collection explicitly",
      "phase": "Verify the index contract",
      "path": "tests/test_index.py",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\nfrom qdrant_document_index.cli import make_client\nfrom qdrant_document_index.index import Contract, DENSE, DocumentIndex, point_id, to_node\n\nCONTRACT = Contract(FIXTURE_ID, 3)\n\n\n@pytest.fixture\ndef items():\n    return embed_chunks(sample_chunks(), FixtureEncoder())\n\n\n@pytest.fixture\ndef client(tmp_path):\n    connection = QdrantClient(path=str(tmp_path / \"db\"))\n    yield connection\n    connection.close()\n\n\n@pytest.fixture\ndef index(client):\n    return DocumentIndex(client, \"docs\", CONTRACT, create=True)\n\n\ndef test_node_keeps_original_identity_and_provenance(items):\n    original = items[0].chunk\n    node = to_node(items[0], CONTRACT)\n    assert node.node_id == point_id(original.node_id)\n    assert node.metadata[\"node_id\"] == original.node_id\n    assert node.metadata[\"file\"] == original.file\n    assert node.metadata[\"page\"] == original.page\n    assert node.metadata[\"start\"] == original.start and node.metadata[\"end\"] == original.end\n    assert node.text == original.text\n    assert node.embedding == pytest.approx([0.6, 0.8, 0.0])\n\n\ndef test_count_inspect_and_lookup(index, items):\n    ids = index.add(items)\n    assert len(ids) == index.count() == 3\n    snapshot = index.inspect()\n    assert snapshot[\"model_id\"] == FIXTURE_ID\n    assert snapshot[\"sample\"][\"node_id\"] in {item.chunk.node_id for item in items}\n    hit = index.lookup(FixtureEncoder().encode(QUERY, query=True))\n    assert hit.file == \"demo.pdf\" and hit.page == 1\n    assert hit.node_id == items[0].chunk.node_id\n    assert hit.text == items[0].chunk.text and hit.score == pytest.approx(1.0)\n\n\ndef test_idempotent_upsert(index, items):\n    first = index.add(items)\n    assert index.add(items) == first\n    assert index.count() == 3\n\n\ndef test_persists_after_client_reopen(tmp_path, items):\n    path = str(tmp_path / \"persistent\")\n    with closing(QdrantClient(path=path)) as client:\n        index = DocumentIndex(client, \"docs\", CONTRACT, create=True)\n        index.add(items)\n        before = index.inspect()\n    with closing(QdrantClient(path=path)) as client:\n        index = DocumentIndex(client, \"docs\", CONTRACT)\n        assert index.inspect() == before\n        assert index.lookup(FixtureEncoder().encode(QUERY, query=True)).page == 1\n\n\ndef test_reject_same_dimension_different_model(client, index, items):\n    index.add(items)\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"docs\", Contract(\"other-model\", 3), create=True)\n    assert index.count() == 3\n\n\ndef test_reject_different_dimension(client, index):\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"docs\", Contract(FIXTURE_ID, 384))\n\n\ndef test_reject_unowned_collection(client):\n    client.create_collection(\"legacy\", vectors_config=models.VectorParams(size=3, distance=models.Distance.COSINE))\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"legacy\", CONTRACT, create=True)\n\n\ndef test_reject_wrong_vector_layout(client):\n    client.create_collection(\"wrong\", vectors_config={\"wrong\": models.VectorParams(size=3, distance=models.Distance.COSINE)},\n                             metadata=CONTRACT.metadata())\n    with pytest.raises(ValueError, match=\"layout mismatch\"):\n        DocumentIndex(client, \"wrong\", CONTRACT)\n\n\ndef test_reject_wrong_distance(client):\n    client.create_collection(\"wrong\", vectors_config={DENSE: models.VectorParams(size=3, distance=models.Distance.DOT)},\n                             metadata=CONTRACT.metadata())\n    with pytest.raises(ValueError, match=\"distance mismatch\"):\n        DocumentIndex(client, \"wrong\", CONTRACT)\n\n\ndef test_validate_whole_batch_before_write(index, items):\n    bad = replace(items[1], embedding=Embedding(\"wrong\", (1.0, 0.0, 0.0)))\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        index.add([items[0], bad])\n    assert index.count() == 0\n\n\ndef test_reject_duplicate_ids(index, items):\n    with pytest.raises(ValueError, match=\"Duplicate\"):\n        index.add([items[0], items[0]])\n    assert index.count() == 0\n\n\ndef test_reject_zero_vector(index, items):\n    bad = replace(items[0], embedding=Embedding(FIXTURE_ID, (0.0, 0.0, 0.0)))\n    with pytest.raises(ValueError, match=\"nonzero\"):\n        index.add([bad])\n    assert index.count() == 0\n\n\ndef test_empty_collection(index):\n    assert index.inspect()[\"sample\"] is None\n    assert index.lookup(FixtureEncoder().encode(QUERY, query=True)) is None\n    with pytest.raises(ValueError, match=\"At least one\"):\n        index.add([])\n",
      "highlight": [
        [
          127,
          131
        ]
      ],
      "goal": "Handle a compatible empty collection explicitly",
      "mentor": [
        "An identified collection can exist before any vectors are added. Verify that inspection has no sample, a valid lookup returns no hit, and empty insertion is rejected."
      ],
      "check": "What should a valid query against an empty compatible collection return?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:84"
    },
    {
      "id": 85,
      "title": "Refuse queries with model or vector length mismatch",
      "phase": "Verify the index contract",
      "path": "tests/test_index.py",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\nfrom qdrant_document_index.cli import make_client\nfrom qdrant_document_index.index import Contract, DENSE, DocumentIndex, point_id, to_node\n\nCONTRACT = Contract(FIXTURE_ID, 3)\n\n\n@pytest.fixture\ndef items():\n    return embed_chunks(sample_chunks(), FixtureEncoder())\n\n\n@pytest.fixture\ndef client(tmp_path):\n    connection = QdrantClient(path=str(tmp_path / \"db\"))\n    yield connection\n    connection.close()\n\n\n@pytest.fixture\ndef index(client):\n    return DocumentIndex(client, \"docs\", CONTRACT, create=True)\n\n\ndef test_node_keeps_original_identity_and_provenance(items):\n    original = items[0].chunk\n    node = to_node(items[0], CONTRACT)\n    assert node.node_id == point_id(original.node_id)\n    assert node.metadata[\"node_id\"] == original.node_id\n    assert node.metadata[\"file\"] == original.file\n    assert node.metadata[\"page\"] == original.page\n    assert node.metadata[\"start\"] == original.start and node.metadata[\"end\"] == original.end\n    assert node.text == original.text\n    assert node.embedding == pytest.approx([0.6, 0.8, 0.0])\n\n\ndef test_count_inspect_and_lookup(index, items):\n    ids = index.add(items)\n    assert len(ids) == index.count() == 3\n    snapshot = index.inspect()\n    assert snapshot[\"model_id\"] == FIXTURE_ID\n    assert snapshot[\"sample\"][\"node_id\"] in {item.chunk.node_id for item in items}\n    hit = index.lookup(FixtureEncoder().encode(QUERY, query=True))\n    assert hit.file == \"demo.pdf\" and hit.page == 1\n    assert hit.node_id == items[0].chunk.node_id\n    assert hit.text == items[0].chunk.text and hit.score == pytest.approx(1.0)\n\n\ndef test_idempotent_upsert(index, items):\n    first = index.add(items)\n    assert index.add(items) == first\n    assert index.count() == 3\n\n\ndef test_persists_after_client_reopen(tmp_path, items):\n    path = str(tmp_path / \"persistent\")\n    with closing(QdrantClient(path=path)) as client:\n        index = DocumentIndex(client, \"docs\", CONTRACT, create=True)\n        index.add(items)\n        before = index.inspect()\n    with closing(QdrantClient(path=path)) as client:\n        index = DocumentIndex(client, \"docs\", CONTRACT)\n        assert index.inspect() == before\n        assert index.lookup(FixtureEncoder().encode(QUERY, query=True)).page == 1\n\n\ndef test_reject_same_dimension_different_model(client, index, items):\n    index.add(items)\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"docs\", Contract(\"other-model\", 3), create=True)\n    assert index.count() == 3\n\n\ndef test_reject_different_dimension(client, index):\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"docs\", Contract(FIXTURE_ID, 384))\n\n\ndef test_reject_unowned_collection(client):\n    client.create_collection(\"legacy\", vectors_config=models.VectorParams(size=3, distance=models.Distance.COSINE))\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"legacy\", CONTRACT, create=True)\n\n\ndef test_reject_wrong_vector_layout(client):\n    client.create_collection(\"wrong\", vectors_config={\"wrong\": models.VectorParams(size=3, distance=models.Distance.COSINE)},\n                             metadata=CONTRACT.metadata())\n    with pytest.raises(ValueError, match=\"layout mismatch\"):\n        DocumentIndex(client, \"wrong\", CONTRACT)\n\n\ndef test_reject_wrong_distance(client):\n    client.create_collection(\"wrong\", vectors_config={DENSE: models.VectorParams(size=3, distance=models.Distance.DOT)},\n                             metadata=CONTRACT.metadata())\n    with pytest.raises(ValueError, match=\"distance mismatch\"):\n        DocumentIndex(client, \"wrong\", CONTRACT)\n\n\ndef test_validate_whole_batch_before_write(index, items):\n    bad = replace(items[1], embedding=Embedding(\"wrong\", (1.0, 0.0, 0.0)))\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        index.add([items[0], bad])\n    assert index.count() == 0\n\n\ndef test_reject_duplicate_ids(index, items):\n    with pytest.raises(ValueError, match=\"Duplicate\"):\n        index.add([items[0], items[0]])\n    assert index.count() == 0\n\n\ndef test_reject_zero_vector(index, items):\n    bad = replace(items[0], embedding=Embedding(FIXTURE_ID, (0.0, 0.0, 0.0)))\n    with pytest.raises(ValueError, match=\"nonzero\"):\n        index.add([bad])\n    assert index.count() == 0\n\n\ndef test_empty_collection(index):\n    assert index.inspect()[\"sample\"] is None\n    assert index.lookup(FixtureEncoder().encode(QUERY, query=True)) is None\n    with pytest.raises(ValueError, match=\"At least one\"):\n        index.add([])\n\n\ndef test_reject_incompatible_query(index, items):\n    index.add(items)\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        index.lookup(Embedding(\"wrong\", (1.0, 0.0, 0.0)))\n    with pytest.raises(ValueError, match=\"dimension mismatch\"):\n        index.lookup(Embedding(FIXTURE_ID, (1.0, 0.0)))\n",
      "highlight": [
        [
          134,
          139
        ]
      ],
      "goal": "Refuse queries with model or vector length mismatch",
      "mentor": [
        "The stored points are correct, but a caller could send an incompatible query. Seed valid items and test different model identity and incorrect dimensions before vector-store lookup."
      ],
      "check": "Where do incompatible query embeddings fail?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:85"
    },
    {
      "id": 86,
      "title": "Reject malformed source page, offsets and chunk IDs",
      "phase": "Verify the index contract",
      "path": "tests/test_index.py",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\nfrom qdrant_document_index.cli import make_client\nfrom qdrant_document_index.index import Contract, DENSE, DocumentIndex, point_id, to_node\n\nCONTRACT = Contract(FIXTURE_ID, 3)\n\n\n@pytest.fixture\ndef items():\n    return embed_chunks(sample_chunks(), FixtureEncoder())\n\n\n@pytest.fixture\ndef client(tmp_path):\n    connection = QdrantClient(path=str(tmp_path / \"db\"))\n    yield connection\n    connection.close()\n\n\n@pytest.fixture\ndef index(client):\n    return DocumentIndex(client, \"docs\", CONTRACT, create=True)\n\n\ndef test_node_keeps_original_identity_and_provenance(items):\n    original = items[0].chunk\n    node = to_node(items[0], CONTRACT)\n    assert node.node_id == point_id(original.node_id)\n    assert node.metadata[\"node_id\"] == original.node_id\n    assert node.metadata[\"file\"] == original.file\n    assert node.metadata[\"page\"] == original.page\n    assert node.metadata[\"start\"] == original.start and node.metadata[\"end\"] == original.end\n    assert node.text == original.text\n    assert node.embedding == pytest.approx([0.6, 0.8, 0.0])\n\n\ndef test_count_inspect_and_lookup(index, items):\n    ids = index.add(items)\n    assert len(ids) == index.count() == 3\n    snapshot = index.inspect()\n    assert snapshot[\"model_id\"] == FIXTURE_ID\n    assert snapshot[\"sample\"][\"node_id\"] in {item.chunk.node_id for item in items}\n    hit = index.lookup(FixtureEncoder().encode(QUERY, query=True))\n    assert hit.file == \"demo.pdf\" and hit.page == 1\n    assert hit.node_id == items[0].chunk.node_id\n    assert hit.text == items[0].chunk.text and hit.score == pytest.approx(1.0)\n\n\ndef test_idempotent_upsert(index, items):\n    first = index.add(items)\n    assert index.add(items) == first\n    assert index.count() == 3\n\n\ndef test_persists_after_client_reopen(tmp_path, items):\n    path = str(tmp_path / \"persistent\")\n    with closing(QdrantClient(path=path)) as client:\n        index = DocumentIndex(client, \"docs\", CONTRACT, create=True)\n        index.add(items)\n        before = index.inspect()\n    with closing(QdrantClient(path=path)) as client:\n        index = DocumentIndex(client, \"docs\", CONTRACT)\n        assert index.inspect() == before\n        assert index.lookup(FixtureEncoder().encode(QUERY, query=True)).page == 1\n\n\ndef test_reject_same_dimension_different_model(client, index, items):\n    index.add(items)\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"docs\", Contract(\"other-model\", 3), create=True)\n    assert index.count() == 3\n\n\ndef test_reject_different_dimension(client, index):\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"docs\", Contract(FIXTURE_ID, 384))\n\n\ndef test_reject_unowned_collection(client):\n    client.create_collection(\"legacy\", vectors_config=models.VectorParams(size=3, distance=models.Distance.COSINE))\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"legacy\", CONTRACT, create=True)\n\n\ndef test_reject_wrong_vector_layout(client):\n    client.create_collection(\"wrong\", vectors_config={\"wrong\": models.VectorParams(size=3, distance=models.Distance.COSINE)},\n                             metadata=CONTRACT.metadata())\n    with pytest.raises(ValueError, match=\"layout mismatch\"):\n        DocumentIndex(client, \"wrong\", CONTRACT)\n\n\ndef test_reject_wrong_distance(client):\n    client.create_collection(\"wrong\", vectors_config={DENSE: models.VectorParams(size=3, distance=models.Distance.DOT)},\n                             metadata=CONTRACT.metadata())\n    with pytest.raises(ValueError, match=\"distance mismatch\"):\n        DocumentIndex(client, \"wrong\", CONTRACT)\n\n\ndef test_validate_whole_batch_before_write(index, items):\n    bad = replace(items[1], embedding=Embedding(\"wrong\", (1.0, 0.0, 0.0)))\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        index.add([items[0], bad])\n    assert index.count() == 0\n\n\ndef test_reject_duplicate_ids(index, items):\n    with pytest.raises(ValueError, match=\"Duplicate\"):\n        index.add([items[0], items[0]])\n    assert index.count() == 0\n\n\ndef test_reject_zero_vector(index, items):\n    bad = replace(items[0], embedding=Embedding(FIXTURE_ID, (0.0, 0.0, 0.0)))\n    with pytest.raises(ValueError, match=\"nonzero\"):\n        index.add([bad])\n    assert index.count() == 0\n\n\ndef test_empty_collection(index):\n    assert index.inspect()[\"sample\"] is None\n    assert index.lookup(FixtureEncoder().encode(QUERY, query=True)) is None\n    with pytest.raises(ValueError, match=\"At least one\"):\n        index.add([])\n\n\ndef test_reject_incompatible_query(index, items):\n    index.add(items)\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        index.lookup(Embedding(\"wrong\", (1.0, 0.0, 0.0)))\n    with pytest.raises(ValueError, match=\"dimension mismatch\"):\n        index.lookup(Embedding(FIXTURE_ID, (1.0, 0.0)))\n\n\ndef test_reject_invalid_provenance(index, items):\n    for chunk in (replace(items[0].chunk, page=0), replace(items[0].chunk, end=1),\n                  replace(items[0].chunk, node_id=\"not-a-hash\")):\n        with pytest.raises(ValueError):\n            index.add([replace(items[0], chunk=chunk)])\n    assert index.count() == 0\n",
      "highlight": [
        [
          142,
          147
        ]
      ],
      "goal": "Reject malformed source page, offsets and chunk IDs",
      "mentor": [
        "The source payload is what later cited answers depend upon. Test malformed page numbers, inconsistent spans and invalid source hashes to make sure each fails before any upload."
      ],
      "check": "Why validate source provenance before creating a point?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:86"
    },
    {
      "id": 87,
      "title": "Reject network targets outside explicit loopback",
      "phase": "Verify the index contract",
      "path": "tests/test_index.py",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\nfrom qdrant_document_index.cli import make_client\nfrom qdrant_document_index.index import Contract, DENSE, DocumentIndex, point_id, to_node\n\nCONTRACT = Contract(FIXTURE_ID, 3)\n\n\n@pytest.fixture\ndef items():\n    return embed_chunks(sample_chunks(), FixtureEncoder())\n\n\n@pytest.fixture\ndef client(tmp_path):\n    connection = QdrantClient(path=str(tmp_path / \"db\"))\n    yield connection\n    connection.close()\n\n\n@pytest.fixture\ndef index(client):\n    return DocumentIndex(client, \"docs\", CONTRACT, create=True)\n\n\ndef test_node_keeps_original_identity_and_provenance(items):\n    original = items[0].chunk\n    node = to_node(items[0], CONTRACT)\n    assert node.node_id == point_id(original.node_id)\n    assert node.metadata[\"node_id\"] == original.node_id\n    assert node.metadata[\"file\"] == original.file\n    assert node.metadata[\"page\"] == original.page\n    assert node.metadata[\"start\"] == original.start and node.metadata[\"end\"] == original.end\n    assert node.text == original.text\n    assert node.embedding == pytest.approx([0.6, 0.8, 0.0])\n\n\ndef test_count_inspect_and_lookup(index, items):\n    ids = index.add(items)\n    assert len(ids) == index.count() == 3\n    snapshot = index.inspect()\n    assert snapshot[\"model_id\"] == FIXTURE_ID\n    assert snapshot[\"sample\"][\"node_id\"] in {item.chunk.node_id for item in items}\n    hit = index.lookup(FixtureEncoder().encode(QUERY, query=True))\n    assert hit.file == \"demo.pdf\" and hit.page == 1\n    assert hit.node_id == items[0].chunk.node_id\n    assert hit.text == items[0].chunk.text and hit.score == pytest.approx(1.0)\n\n\ndef test_idempotent_upsert(index, items):\n    first = index.add(items)\n    assert index.add(items) == first\n    assert index.count() == 3\n\n\ndef test_persists_after_client_reopen(tmp_path, items):\n    path = str(tmp_path / \"persistent\")\n    with closing(QdrantClient(path=path)) as client:\n        index = DocumentIndex(client, \"docs\", CONTRACT, create=True)\n        index.add(items)\n        before = index.inspect()\n    with closing(QdrantClient(path=path)) as client:\n        index = DocumentIndex(client, \"docs\", CONTRACT)\n        assert index.inspect() == before\n        assert index.lookup(FixtureEncoder().encode(QUERY, query=True)).page == 1\n\n\ndef test_reject_same_dimension_different_model(client, index, items):\n    index.add(items)\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"docs\", Contract(\"other-model\", 3), create=True)\n    assert index.count() == 3\n\n\ndef test_reject_different_dimension(client, index):\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"docs\", Contract(FIXTURE_ID, 384))\n\n\ndef test_reject_unowned_collection(client):\n    client.create_collection(\"legacy\", vectors_config=models.VectorParams(size=3, distance=models.Distance.COSINE))\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"legacy\", CONTRACT, create=True)\n\n\ndef test_reject_wrong_vector_layout(client):\n    client.create_collection(\"wrong\", vectors_config={\"wrong\": models.VectorParams(size=3, distance=models.Distance.COSINE)},\n                             metadata=CONTRACT.metadata())\n    with pytest.raises(ValueError, match=\"layout mismatch\"):\n        DocumentIndex(client, \"wrong\", CONTRACT)\n\n\ndef test_reject_wrong_distance(client):\n    client.create_collection(\"wrong\", vectors_config={DENSE: models.VectorParams(size=3, distance=models.Distance.DOT)},\n                             metadata=CONTRACT.metadata())\n    with pytest.raises(ValueError, match=\"distance mismatch\"):\n        DocumentIndex(client, \"wrong\", CONTRACT)\n\n\ndef test_validate_whole_batch_before_write(index, items):\n    bad = replace(items[1], embedding=Embedding(\"wrong\", (1.0, 0.0, 0.0)))\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        index.add([items[0], bad])\n    assert index.count() == 0\n\n\ndef test_reject_duplicate_ids(index, items):\n    with pytest.raises(ValueError, match=\"Duplicate\"):\n        index.add([items[0], items[0]])\n    assert index.count() == 0\n\n\ndef test_reject_zero_vector(index, items):\n    bad = replace(items[0], embedding=Embedding(FIXTURE_ID, (0.0, 0.0, 0.0)))\n    with pytest.raises(ValueError, match=\"nonzero\"):\n        index.add([bad])\n    assert index.count() == 0\n\n\ndef test_empty_collection(index):\n    assert index.inspect()[\"sample\"] is None\n    assert index.lookup(FixtureEncoder().encode(QUERY, query=True)) is None\n    with pytest.raises(ValueError, match=\"At least one\"):\n        index.add([])\n\n\ndef test_reject_incompatible_query(index, items):\n    index.add(items)\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        index.lookup(Embedding(\"wrong\", (1.0, 0.0, 0.0)))\n    with pytest.raises(ValueError, match=\"dimension mismatch\"):\n        index.lookup(Embedding(FIXTURE_ID, (1.0, 0.0)))\n\n\ndef test_reject_invalid_provenance(index, items):\n    for chunk in (replace(items[0].chunk, page=0), replace(items[0].chunk, end=1),\n                  replace(items[0].chunk, node_id=\"not-a-hash\")):\n        with pytest.raises(ValueError):\n            index.add([replace(items[0], chunk=chunk)])\n    assert index.count() == 0\n\n\ndef test_reject_nonlocal_url(tmp_path):\n    for url in (\"https://example.org\", \"http://0.0.0.0:6333\", \"http://user@127.0.0.1:6333\"):\n        with pytest.raises(ValueError, match=\"explicit local URL\"):\n            make_client(tmp_path, url)\n",
      "highlight": [
        [
          150,
          153
        ]
      ],
      "goal": "Reject network targets outside explicit loopback",
      "mentor": [
        "The CLI is intended for a local service only. Exercise remote HTTPS, an all-interface host and a credential-bearing URL to confirm all are rejected before connection."
      ],
      "check": "Does the CLI accept cloud URLs or credentials?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:87"
    },
    {
      "id": 88,
      "title": "Detect corrupted stored model payload during inspection",
      "phase": "Verify the index contract",
      "path": "tests/test_index.py",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\nfrom qdrant_document_index.cli import make_client\nfrom qdrant_document_index.index import Contract, DENSE, DocumentIndex, point_id, to_node\n\nCONTRACT = Contract(FIXTURE_ID, 3)\n\n\n@pytest.fixture\ndef items():\n    return embed_chunks(sample_chunks(), FixtureEncoder())\n\n\n@pytest.fixture\ndef client(tmp_path):\n    connection = QdrantClient(path=str(tmp_path / \"db\"))\n    yield connection\n    connection.close()\n\n\n@pytest.fixture\ndef index(client):\n    return DocumentIndex(client, \"docs\", CONTRACT, create=True)\n\n\ndef test_node_keeps_original_identity_and_provenance(items):\n    original = items[0].chunk\n    node = to_node(items[0], CONTRACT)\n    assert node.node_id == point_id(original.node_id)\n    assert node.metadata[\"node_id\"] == original.node_id\n    assert node.metadata[\"file\"] == original.file\n    assert node.metadata[\"page\"] == original.page\n    assert node.metadata[\"start\"] == original.start and node.metadata[\"end\"] == original.end\n    assert node.text == original.text\n    assert node.embedding == pytest.approx([0.6, 0.8, 0.0])\n\n\ndef test_count_inspect_and_lookup(index, items):\n    ids = index.add(items)\n    assert len(ids) == index.count() == 3\n    snapshot = index.inspect()\n    assert snapshot[\"model_id\"] == FIXTURE_ID\n    assert snapshot[\"sample\"][\"node_id\"] in {item.chunk.node_id for item in items}\n    hit = index.lookup(FixtureEncoder().encode(QUERY, query=True))\n    assert hit.file == \"demo.pdf\" and hit.page == 1\n    assert hit.node_id == items[0].chunk.node_id\n    assert hit.text == items[0].chunk.text and hit.score == pytest.approx(1.0)\n\n\ndef test_idempotent_upsert(index, items):\n    first = index.add(items)\n    assert index.add(items) == first\n    assert index.count() == 3\n\n\ndef test_persists_after_client_reopen(tmp_path, items):\n    path = str(tmp_path / \"persistent\")\n    with closing(QdrantClient(path=path)) as client:\n        index = DocumentIndex(client, \"docs\", CONTRACT, create=True)\n        index.add(items)\n        before = index.inspect()\n    with closing(QdrantClient(path=path)) as client:\n        index = DocumentIndex(client, \"docs\", CONTRACT)\n        assert index.inspect() == before\n        assert index.lookup(FixtureEncoder().encode(QUERY, query=True)).page == 1\n\n\ndef test_reject_same_dimension_different_model(client, index, items):\n    index.add(items)\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"docs\", Contract(\"other-model\", 3), create=True)\n    assert index.count() == 3\n\n\ndef test_reject_different_dimension(client, index):\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"docs\", Contract(FIXTURE_ID, 384))\n\n\ndef test_reject_unowned_collection(client):\n    client.create_collection(\"legacy\", vectors_config=models.VectorParams(size=3, distance=models.Distance.COSINE))\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"legacy\", CONTRACT, create=True)\n\n\ndef test_reject_wrong_vector_layout(client):\n    client.create_collection(\"wrong\", vectors_config={\"wrong\": models.VectorParams(size=3, distance=models.Distance.COSINE)},\n                             metadata=CONTRACT.metadata())\n    with pytest.raises(ValueError, match=\"layout mismatch\"):\n        DocumentIndex(client, \"wrong\", CONTRACT)\n\n\ndef test_reject_wrong_distance(client):\n    client.create_collection(\"wrong\", vectors_config={DENSE: models.VectorParams(size=3, distance=models.Distance.DOT)},\n                             metadata=CONTRACT.metadata())\n    with pytest.raises(ValueError, match=\"distance mismatch\"):\n        DocumentIndex(client, \"wrong\", CONTRACT)\n\n\ndef test_validate_whole_batch_before_write(index, items):\n    bad = replace(items[1], embedding=Embedding(\"wrong\", (1.0, 0.0, 0.0)))\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        index.add([items[0], bad])\n    assert index.count() == 0\n\n\ndef test_reject_duplicate_ids(index, items):\n    with pytest.raises(ValueError, match=\"Duplicate\"):\n        index.add([items[0], items[0]])\n    assert index.count() == 0\n\n\ndef test_reject_zero_vector(index, items):\n    bad = replace(items[0], embedding=Embedding(FIXTURE_ID, (0.0, 0.0, 0.0)))\n    with pytest.raises(ValueError, match=\"nonzero\"):\n        index.add([bad])\n    assert index.count() == 0\n\n\ndef test_empty_collection(index):\n    assert index.inspect()[\"sample\"] is None\n    assert index.lookup(FixtureEncoder().encode(QUERY, query=True)) is None\n    with pytest.raises(ValueError, match=\"At least one\"):\n        index.add([])\n\n\ndef test_reject_incompatible_query(index, items):\n    index.add(items)\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        index.lookup(Embedding(\"wrong\", (1.0, 0.0, 0.0)))\n    with pytest.raises(ValueError, match=\"dimension mismatch\"):\n        index.lookup(Embedding(FIXTURE_ID, (1.0, 0.0)))\n\n\ndef test_reject_invalid_provenance(index, items):\n    for chunk in (replace(items[0].chunk, page=0), replace(items[0].chunk, end=1),\n                  replace(items[0].chunk, node_id=\"not-a-hash\")):\n        with pytest.raises(ValueError):\n            index.add([replace(items[0], chunk=chunk)])\n    assert index.count() == 0\n\n\ndef test_reject_nonlocal_url(tmp_path):\n    for url in (\"https://example.org\", \"http://0.0.0.0:6333\", \"http://user@127.0.0.1:6333\"):\n        with pytest.raises(ValueError, match=\"explicit local URL\"):\n            make_client(tmp_path, url)\n\n\ndef test_reject_tampered_point_payload(client, index, items):\n    ids = index.add(items)\n    client.set_payload(\"docs\", payload={\"model_id\": \"wrong\"}, points=[ids[0]], wait=True)\n    with pytest.raises(ValueError, match=\"Stored point model identity\"):\n        index.inspect()\n",
      "highlight": [
        [
          156,
          160
        ]
      ],
      "goal": "Detect corrupted stored model payload during inspection",
      "mentor": [
        "The collection-level contract can remain valid even if an individual point payload is changed. Tamper with one point model identity and verify inspection refuses the altered record."
      ],
      "check": "Why validate metadata on points as well as on the collection?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:88"
    },
    {
      "id": 89,
      "title": "Run the 17 real disk-mode regression tests",
      "phase": "Verify the index contract",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Run the 17 real disk-mode regression tests",
      "mentor": [
        "The regression suite now exercises actual Qdrant disk persistence, compatible model identity, batch validation, stable IDs and source provenance. Run all seventeen tests against independent local databases."
      ],
      "check": "Which tests prove real Docker persistence?",
      "links": [],
      "command": "uv run --locked pytest -q",
      "output": "Observed: 17 passed (local disk mode; no Docker server).",
      "focus": null,
      "eventId": "step:89"
    },
    {
      "id": 90,
      "title": "Confirm the local Docker prerequisite",
      "phase": "Verify the Docker-backed service",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Confirm the local Docker prerequisite",
      "mentor": [
        "Reuse the verified Docker lifecycle prerequisite from M19. The remaining integration exercises a real separately running Qdrant server, so confirm the local Docker engine is available first."
      ],
      "check": "Why not run the generic fixture Docker service again?",
      "links": [],
      "command": "docker version",
      "output": "Expected: Client and Server versions; require Docker Engine 28+ before proceeding.",
      "focus": null,
      "eventId": "step:90"
    },
    {
      "id": 91,
      "title": "Create scripts/service-cycle.sh",
      "phase": "Verify the Docker-backed service",
      "path": "scripts/service-cycle.sh",
      "snapshot": "",
      "highlight": [],
      "goal": "Create scripts/service-cycle.sh",
      "mentor": [
        "Create the empty scripts/service-cycle.sh file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible."
      ],
      "check": "Why create scripts/service-cycle.sh before its first edit?",
      "links": [],
      "command": "touch scripts/service-cycle.sh",
      "output": "Expected: empty scripts/service-cycle.sh created.",
      "focus": null,
      "eventId": "file:scripts/service-cycle.sh"
    },
    {
      "id": 92,
      "title": "Select the pinned unprivileged Qdrant image and unique resources",
      "phase": "Verify the Docker-backed service",
      "path": "scripts/service-cycle.sh",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\nmodel_dir=\"${MODEL_DIR:-../../ai-d02-m04-local-text-embedding/project/model}\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\",v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required\")'\nimage=\"qdrant/qdrant:v1.16.3-unprivileged@sha256:9dfabc51ededc48158899a288a19a04de1ab54a11d8c512e1c40eebbd5e2bc92\"\nprefix=\"d02m05-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nvolume=\"$prefix-data\"\n",
      "highlight": [
        [
          1,
          8
        ]
      ],
      "goal": "Select the pinned unprivileged Qdrant image and unique resources",
      "mentor": [
        "Reuse strict Bash and uniquely named resources from the prior lifecycle lesson. This time select Qdrant’s real versioned unprivileged image and the exact earlier BGE model path."
      ],
      "check": "Why pin an unprivileged Qdrant image digest?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:92"
    },
    {
      "id": 93,
      "title": "Prepare the dedicated Qdrant container and cleanup trap",
      "phase": "Verify the Docker-backed service",
      "path": "scripts/service-cycle.sh",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\nmodel_dir=\"${MODEL_DIR:-../../ai-d02-m04-local-text-embedding/project/model}\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\",v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required\")'\nimage=\"qdrant/qdrant:v1.16.3-unprivileged@sha256:9dfabc51ededc48158899a288a19a04de1ab54a11d8c512e1c40eebbd5e2bc92\"\nprefix=\"d02m05-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-qdrant\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker pull \"$image\"\ndocker volume create \"$volume\" >/dev/null\n",
      "highlight": [
        [
          9,
          17
        ]
      ],
      "goal": "Prepare the dedicated Qdrant container and cleanup trap",
      "mentor": [
        "The image and volume names are known. Name the exercise container, register cleanup limited to these resources, pull the pinned image and allocate the independent storage volume."
      ],
      "check": "Does cleanup remove other images or volumes?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:93"
    },
    {
      "id": 94,
      "title": "Resolve the loopback port and poll the actual readiness endpoint",
      "phase": "Verify the Docker-backed service",
      "path": "scripts/service-cycle.sh",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\nmodel_dir=\"${MODEL_DIR:-../../ai-d02-m04-local-text-embedding/project/model}\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\",v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required\")'\nimage=\"qdrant/qdrant:v1.16.3-unprivileged@sha256:9dfabc51ededc48158899a288a19a04de1ab54a11d8c512e1c40eebbd5e2bc92\"\nprefix=\"d02m05-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-qdrant\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker pull \"$image\"\ndocker volume create \"$volume\" >/dev/null\n\nconnect() {\n  binding=\"$(docker port \"$container\" 6333/tcp)\"\n  [[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\n  base=\"http://$binding\"\n  for ((i=0; i<45; i++)); do\n    if curl --noproxy '*' -fsS --max-time 2 \"$base/readyz\" >/dev/null 2>&1; then\n      return 0\n    fi\n",
      "highlight": [
        [
          19,
          26
        ]
      ],
      "goal": "Resolve the loopback port and poll the actual readiness endpoint",
      "mentor": [
        "A running database process might not yet accept requests. Resolve its actual assigned host port, require loopback and poll Qdrant’s real readiness endpoint within a bounded loop."
      ],
      "check": "Which endpoint indicates Qdrant readiness?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:94"
    },
    {
      "id": 95,
      "title": "Fail with database logs if readiness never succeeds",
      "phase": "Verify the Docker-backed service",
      "path": "scripts/service-cycle.sh",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\nmodel_dir=\"${MODEL_DIR:-../../ai-d02-m04-local-text-embedding/project/model}\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\",v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required\")'\nimage=\"qdrant/qdrant:v1.16.3-unprivileged@sha256:9dfabc51ededc48158899a288a19a04de1ab54a11d8c512e1c40eebbd5e2bc92\"\nprefix=\"d02m05-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-qdrant\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker pull \"$image\"\ndocker volume create \"$volume\" >/dev/null\n\nconnect() {\n  binding=\"$(docker port \"$container\" 6333/tcp)\"\n  [[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\n  base=\"http://$binding\"\n  for ((i=0; i<45; i++)); do\n    if curl --noproxy '*' -fsS --max-time 2 \"$base/readyz\" >/dev/null 2>&1; then\n      return 0\n    fi\n    sleep 1\n  done\n  docker logs \"$container\" >&2\n  return 1\n}\n",
      "highlight": [
        [
          27,
          31
        ]
      ],
      "goal": "Fail with database logs if readiness never succeeds",
      "mentor": [
        "The readiness poll must not silently accept a failed service. Wait briefly between attempts, then report the actual database logs and fail if all readiness attempts are exhausted."
      ],
      "check": "Why show logs when the server never becomes ready?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:95"
    },
    {
      "id": 96,
      "title": "Launch the actual Qdrant service using its persistent volume",
      "phase": "Verify the Docker-backed service",
      "path": "scripts/service-cycle.sh",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\nmodel_dir=\"${MODEL_DIR:-../../ai-d02-m04-local-text-embedding/project/model}\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\",v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required\")'\nimage=\"qdrant/qdrant:v1.16.3-unprivileged@sha256:9dfabc51ededc48158899a288a19a04de1ab54a11d8c512e1c40eebbd5e2bc92\"\nprefix=\"d02m05-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-qdrant\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker pull \"$image\"\ndocker volume create \"$volume\" >/dev/null\n\nconnect() {\n  binding=\"$(docker port \"$container\" 6333/tcp)\"\n  [[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\n  base=\"http://$binding\"\n  for ((i=0; i<45; i++)); do\n    if curl --noproxy '*' -fsS --max-time 2 \"$base/readyz\" >/dev/null 2>&1; then\n      return 0\n    fi\n    sleep 1\n  done\n  docker logs \"$container\" >&2\n  return 1\n}\n\nstart() {\n  docker run -d --name \"$container\" --publish 127.0.0.1::6333 \\\n    --mount \"type=volume,source=$volume,target=/qdrant/storage\" \\\n    --cap-drop ALL --security-opt no-new-privileges \\\n    --env QDRANT__TELEMETRY_DISABLED=true \"$image\" >/dev/null\n  connect\n}\n",
      "highlight": [
        [
          33,
          39
        ]
      ],
      "goal": "Launch the actual Qdrant service using its persistent volume",
      "mentor": [
        "The previous M19 fixture used a generic HTTP image. Reuse its isolated container flags with the real Qdrant server, publish its HTTP port and mount storage exactly where Qdrant expects."
      ],
      "check": "Which internal volume path contains the Qdrant database?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:96"
    },
    {
      "id": 97,
      "title": "Inspect the real runtime user and restricted privileges",
      "phase": "Verify the Docker-backed service",
      "path": "scripts/service-cycle.sh",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\nmodel_dir=\"${MODEL_DIR:-../../ai-d02-m04-local-text-embedding/project/model}\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\",v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required\")'\nimage=\"qdrant/qdrant:v1.16.3-unprivileged@sha256:9dfabc51ededc48158899a288a19a04de1ab54a11d8c512e1c40eebbd5e2bc92\"\nprefix=\"d02m05-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-qdrant\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker pull \"$image\"\ndocker volume create \"$volume\" >/dev/null\n\nconnect() {\n  binding=\"$(docker port \"$container\" 6333/tcp)\"\n  [[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\n  base=\"http://$binding\"\n  for ((i=0; i<45; i++)); do\n    if curl --noproxy '*' -fsS --max-time 2 \"$base/readyz\" >/dev/null 2>&1; then\n      return 0\n    fi\n    sleep 1\n  done\n  docker logs \"$container\" >&2\n  return 1\n}\n\nstart() {\n  docker run -d --name \"$container\" --publish 127.0.0.1::6333 \\\n    --mount \"type=volume,source=$volume,target=/qdrant/storage\" \\\n    --cap-drop ALL --security-opt no-new-privileges \\\n    --env QDRANT__TELEMETRY_DISABLED=true \"$image\" >/dev/null\n  connect\n}\n\nstart\ndocker inspect \"$container\" | python3 -I -c '\nimport json, sys\nc = json.load(sys.stdin)[0]\nh = c[\"HostConfig\"]\nassert c[\"Config\"][\"User\"] == \"1000:1000\"\nassert not h[\"Privileged\"] and \"ALL\" in h[\"CapDrop\"]\nassert any(x.startswith(\"no-new-privileges\") for x in h[\"SecurityOpt\"])\n",
      "highlight": [
        [
          41,
          48
        ]
      ],
      "goal": "Inspect the real runtime user and restricted privileges",
      "mentor": [
        "Launch the first actual server and inspect its Docker metadata. Verify the pinned unprivileged image runs as UID and GID one thousand with no privileged mode or capabilities."
      ],
      "check": "Which configured user is required by this pinned image?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:97"
    },
    {
      "id": 98,
      "title": "Verify the sole loopback port and mounted data volume",
      "phase": "Verify the Docker-backed service",
      "path": "scripts/service-cycle.sh",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\nmodel_dir=\"${MODEL_DIR:-../../ai-d02-m04-local-text-embedding/project/model}\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\",v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required\")'\nimage=\"qdrant/qdrant:v1.16.3-unprivileged@sha256:9dfabc51ededc48158899a288a19a04de1ab54a11d8c512e1c40eebbd5e2bc92\"\nprefix=\"d02m05-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-qdrant\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker pull \"$image\"\ndocker volume create \"$volume\" >/dev/null\n\nconnect() {\n  binding=\"$(docker port \"$container\" 6333/tcp)\"\n  [[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\n  base=\"http://$binding\"\n  for ((i=0; i<45; i++)); do\n    if curl --noproxy '*' -fsS --max-time 2 \"$base/readyz\" >/dev/null 2>&1; then\n      return 0\n    fi\n    sleep 1\n  done\n  docker logs \"$container\" >&2\n  return 1\n}\n\nstart() {\n  docker run -d --name \"$container\" --publish 127.0.0.1::6333 \\\n    --mount \"type=volume,source=$volume,target=/qdrant/storage\" \\\n    --cap-drop ALL --security-opt no-new-privileges \\\n    --env QDRANT__TELEMETRY_DISABLED=true \"$image\" >/dev/null\n  connect\n}\n\nstart\ndocker inspect \"$container\" | python3 -I -c '\nimport json, sys\nc = json.load(sys.stdin)[0]\nh = c[\"HostConfig\"]\nassert c[\"Config\"][\"User\"] == \"1000:1000\"\nassert not h[\"Privileged\"] and \"ALL\" in h[\"CapDrop\"]\nassert any(x.startswith(\"no-new-privileges\") for x in h[\"SecurityOpt\"])\nassert h[\"PortBindings\"][\"6333/tcp\"][0][\"HostIp\"] == \"127.0.0.1\"\nassert set(h[\"PortBindings\"]) == {\"6333/tcp\"}\nassert len(c[\"Mounts\"]) == 1\nm = c[\"Mounts\"][0]\nassert m[\"Type\"] == \"volume\" and m[\"Name\"] == sys.argv[1] and m[\"Destination\"] == \"/qdrant/storage\"\n' \"$volume\"\necho \"PASS 1: ready Qdrant, non-root, loopback and named volume\"\ndocker port \"$container\" 6333/tcp\n",
      "highlight": [
        [
          49,
          56
        ]
      ],
      "goal": "Verify the sole loopback port and mounted data volume",
      "mentor": [
        "The runtime identity and privileges are confirmed. Assert the exact published HTTP port, one named volume at the correct database storage path, then inspect the service logs."
      ],
      "check": "Why publish only port 6333 rather than gRPC as well?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:98"
    },
    {
      "id": 99,
      "title": "Read actual logs and seed three real BGE points through HTTP",
      "phase": "Verify the Docker-backed service",
      "path": "scripts/service-cycle.sh",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\nmodel_dir=\"${MODEL_DIR:-../../ai-d02-m04-local-text-embedding/project/model}\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\",v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required\")'\nimage=\"qdrant/qdrant:v1.16.3-unprivileged@sha256:9dfabc51ededc48158899a288a19a04de1ab54a11d8c512e1c40eebbd5e2bc92\"\nprefix=\"d02m05-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-qdrant\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker pull \"$image\"\ndocker volume create \"$volume\" >/dev/null\n\nconnect() {\n  binding=\"$(docker port \"$container\" 6333/tcp)\"\n  [[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\n  base=\"http://$binding\"\n  for ((i=0; i<45; i++)); do\n    if curl --noproxy '*' -fsS --max-time 2 \"$base/readyz\" >/dev/null 2>&1; then\n      return 0\n    fi\n    sleep 1\n  done\n  docker logs \"$container\" >&2\n  return 1\n}\n\nstart() {\n  docker run -d --name \"$container\" --publish 127.0.0.1::6333 \\\n    --mount \"type=volume,source=$volume,target=/qdrant/storage\" \\\n    --cap-drop ALL --security-opt no-new-privileges \\\n    --env QDRANT__TELEMETRY_DISABLED=true \"$image\" >/dev/null\n  connect\n}\n\nstart\ndocker inspect \"$container\" | python3 -I -c '\nimport json, sys\nc = json.load(sys.stdin)[0]\nh = c[\"HostConfig\"]\nassert c[\"Config\"][\"User\"] == \"1000:1000\"\nassert not h[\"Privileged\"] and \"ALL\" in h[\"CapDrop\"]\nassert any(x.startswith(\"no-new-privileges\") for x in h[\"SecurityOpt\"])\nassert h[\"PortBindings\"][\"6333/tcp\"][0][\"HostIp\"] == \"127.0.0.1\"\nassert set(h[\"PortBindings\"]) == {\"6333/tcp\"}\nassert len(c[\"Mounts\"]) == 1\nm = c[\"Mounts\"][0]\nassert m[\"Type\"] == \"volume\" and m[\"Name\"] == sys.argv[1] and m[\"Destination\"] == \"/qdrant/storage\"\n' \"$volume\"\necho \"PASS 1: ready Qdrant, non-root, loopback and named volume\"\ndocker port \"$container\" 6333/tcp\ndocker logs \"$container\" 2>&1 | tail -8\n\nseed=\"$(uv run --locked qdrant-index seed --url \"$base\" --model-dir \"$model_dir\")\"\nprintf '%s\\n' \"$seed\"\nprintf '%s' \"$seed\" | python3 -I -c 'import json,sys; d=json.load(sys.stdin); assert d[\"upserted\"]==d[\"point_count\"]==3 and d[\"dimensions\"]==384; assert d[\"sample\"][\"file\"]==\"demo.pdf\" and d[\"sample\"][\"model_id\"]==d[\"model_id\"]'\necho \"PASS 2: three real BGE points and source payload persisted\"\n",
      "highlight": [
        [
          57,
          62
        ]
      ],
      "goal": "Read actual logs and seed three real BGE points through HTTP",
      "mentor": [
        "The service is correctly configured and ready. Inspect its real logs, then use the same CLI and pinned BGE encoder through the localhost network rather than disk mode."
      ],
      "check": "What proves that HTTP seeding used the real model?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:99"
    },
    {
      "id": 100,
      "title": "Perform actual semantic lookup against the server",
      "phase": "Verify the Docker-backed service",
      "path": "scripts/service-cycle.sh",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\nmodel_dir=\"${MODEL_DIR:-../../ai-d02-m04-local-text-embedding/project/model}\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\",v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required\")'\nimage=\"qdrant/qdrant:v1.16.3-unprivileged@sha256:9dfabc51ededc48158899a288a19a04de1ab54a11d8c512e1c40eebbd5e2bc92\"\nprefix=\"d02m05-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-qdrant\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker pull \"$image\"\ndocker volume create \"$volume\" >/dev/null\n\nconnect() {\n  binding=\"$(docker port \"$container\" 6333/tcp)\"\n  [[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\n  base=\"http://$binding\"\n  for ((i=0; i<45; i++)); do\n    if curl --noproxy '*' -fsS --max-time 2 \"$base/readyz\" >/dev/null 2>&1; then\n      return 0\n    fi\n    sleep 1\n  done\n  docker logs \"$container\" >&2\n  return 1\n}\n\nstart() {\n  docker run -d --name \"$container\" --publish 127.0.0.1::6333 \\\n    --mount \"type=volume,source=$volume,target=/qdrant/storage\" \\\n    --cap-drop ALL --security-opt no-new-privileges \\\n    --env QDRANT__TELEMETRY_DISABLED=true \"$image\" >/dev/null\n  connect\n}\n\nstart\ndocker inspect \"$container\" | python3 -I -c '\nimport json, sys\nc = json.load(sys.stdin)[0]\nh = c[\"HostConfig\"]\nassert c[\"Config\"][\"User\"] == \"1000:1000\"\nassert not h[\"Privileged\"] and \"ALL\" in h[\"CapDrop\"]\nassert any(x.startswith(\"no-new-privileges\") for x in h[\"SecurityOpt\"])\nassert h[\"PortBindings\"][\"6333/tcp\"][0][\"HostIp\"] == \"127.0.0.1\"\nassert set(h[\"PortBindings\"]) == {\"6333/tcp\"}\nassert len(c[\"Mounts\"]) == 1\nm = c[\"Mounts\"][0]\nassert m[\"Type\"] == \"volume\" and m[\"Name\"] == sys.argv[1] and m[\"Destination\"] == \"/qdrant/storage\"\n' \"$volume\"\necho \"PASS 1: ready Qdrant, non-root, loopback and named volume\"\ndocker port \"$container\" 6333/tcp\ndocker logs \"$container\" 2>&1 | tail -8\n\nseed=\"$(uv run --locked qdrant-index seed --url \"$base\" --model-dir \"$model_dir\")\"\nprintf '%s\\n' \"$seed\"\nprintf '%s' \"$seed\" | python3 -I -c 'import json,sys; d=json.load(sys.stdin); assert d[\"upserted\"]==d[\"point_count\"]==3 and d[\"dimensions\"]==384; assert d[\"sample\"][\"file\"]==\"demo.pdf\" and d[\"sample\"][\"model_id\"]==d[\"model_id\"]'\necho \"PASS 2: three real BGE points and source payload persisted\"\n\nlookup() {\n  uv run --locked qdrant-index lookup --url \"$base\" --model-dir \"$model_dir\"\n}\nhit=\"$(lookup)\"\nprintf '%s\\n' \"$hit\"\nprintf '%s' \"$hit\" | python3 -I -c 'import json,sys; d=json.load(sys.stdin); assert d[\"file\"]==\"demo.pdf\" and d[\"page\"]==1 and abs(d[\"score\"]-0.7857)<0.01; assert \"database index\" in d[\"text\"]'\necho \"PASS 3: real semantic lookup returns the source page\"\n",
      "highlight": [
        [
          64,
          70
        ]
      ],
      "goal": "Perform actual semantic lookup against the server",
      "mentor": [
        "The server now has three real embedding points. Define a reusable lookup command, capture its real response and verify the returned evidence page and cosine score against the sample."
      ],
      "check": "Why allow a small score tolerance?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:100"
    },
    {
      "id": 101,
      "title": "Reject incompatible seeding against the live collection",
      "phase": "Verify the Docker-backed service",
      "path": "scripts/service-cycle.sh",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\nmodel_dir=\"${MODEL_DIR:-../../ai-d02-m04-local-text-embedding/project/model}\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\",v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required\")'\nimage=\"qdrant/qdrant:v1.16.3-unprivileged@sha256:9dfabc51ededc48158899a288a19a04de1ab54a11d8c512e1c40eebbd5e2bc92\"\nprefix=\"d02m05-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-qdrant\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker pull \"$image\"\ndocker volume create \"$volume\" >/dev/null\n\nconnect() {\n  binding=\"$(docker port \"$container\" 6333/tcp)\"\n  [[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\n  base=\"http://$binding\"\n  for ((i=0; i<45; i++)); do\n    if curl --noproxy '*' -fsS --max-time 2 \"$base/readyz\" >/dev/null 2>&1; then\n      return 0\n    fi\n    sleep 1\n  done\n  docker logs \"$container\" >&2\n  return 1\n}\n\nstart() {\n  docker run -d --name \"$container\" --publish 127.0.0.1::6333 \\\n    --mount \"type=volume,source=$volume,target=/qdrant/storage\" \\\n    --cap-drop ALL --security-opt no-new-privileges \\\n    --env QDRANT__TELEMETRY_DISABLED=true \"$image\" >/dev/null\n  connect\n}\n\nstart\ndocker inspect \"$container\" | python3 -I -c '\nimport json, sys\nc = json.load(sys.stdin)[0]\nh = c[\"HostConfig\"]\nassert c[\"Config\"][\"User\"] == \"1000:1000\"\nassert not h[\"Privileged\"] and \"ALL\" in h[\"CapDrop\"]\nassert any(x.startswith(\"no-new-privileges\") for x in h[\"SecurityOpt\"])\nassert h[\"PortBindings\"][\"6333/tcp\"][0][\"HostIp\"] == \"127.0.0.1\"\nassert set(h[\"PortBindings\"]) == {\"6333/tcp\"}\nassert len(c[\"Mounts\"]) == 1\nm = c[\"Mounts\"][0]\nassert m[\"Type\"] == \"volume\" and m[\"Name\"] == sys.argv[1] and m[\"Destination\"] == \"/qdrant/storage\"\n' \"$volume\"\necho \"PASS 1: ready Qdrant, non-root, loopback and named volume\"\ndocker port \"$container\" 6333/tcp\ndocker logs \"$container\" 2>&1 | tail -8\n\nseed=\"$(uv run --locked qdrant-index seed --url \"$base\" --model-dir \"$model_dir\")\"\nprintf '%s\\n' \"$seed\"\nprintf '%s' \"$seed\" | python3 -I -c 'import json,sys; d=json.load(sys.stdin); assert d[\"upserted\"]==d[\"point_count\"]==3 and d[\"dimensions\"]==384; assert d[\"sample\"][\"file\"]==\"demo.pdf\" and d[\"sample\"][\"model_id\"]==d[\"model_id\"]'\necho \"PASS 2: three real BGE points and source payload persisted\"\n\nlookup() {\n  uv run --locked qdrant-index lookup --url \"$base\" --model-dir \"$model_dir\"\n}\nhit=\"$(lookup)\"\nprintf '%s\\n' \"$hit\"\nprintf '%s' \"$hit\" | python3 -I -c 'import json,sys; d=json.load(sys.stdin); assert d[\"file\"]==\"demo.pdf\" and d[\"page\"]==1 and abs(d[\"score\"]-0.7857)<0.01; assert \"database index\" in d[\"text\"]'\necho \"PASS 3: real semantic lookup returns the source page\"\n\nif reject=\"$(uv run --locked qdrant-index seed --url \"$base\" --fixture 2>&1)\"; then\n  echo \"Incompatible collection unexpectedly accepted\" >&2\n  exit 1\nfi\ngrep -F 'Collection model/schema identity mismatch; use a new collection.' <<< \"$reject\"\necho \"PASS 4: mismatched model rejected without rebuilding\"\n",
      "highlight": [
        [
          72,
          77
        ]
      ],
      "goal": "Reject incompatible seeding against the live collection",
      "mentor": [
        "The actual server accepts the intended encoder. Try to seed it using the known fixture encoder instead; require a failure with the same explicit compatibility message as disk mode."
      ],
      "check": "Why test incompatible seeding against the real service too?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:101"
    },
    {
      "id": 102,
      "title": "Restart the same database container and compare lookup",
      "phase": "Verify the Docker-backed service",
      "path": "scripts/service-cycle.sh",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\nmodel_dir=\"${MODEL_DIR:-../../ai-d02-m04-local-text-embedding/project/model}\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\",v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required\")'\nimage=\"qdrant/qdrant:v1.16.3-unprivileged@sha256:9dfabc51ededc48158899a288a19a04de1ab54a11d8c512e1c40eebbd5e2bc92\"\nprefix=\"d02m05-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-qdrant\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker pull \"$image\"\ndocker volume create \"$volume\" >/dev/null\n\nconnect() {\n  binding=\"$(docker port \"$container\" 6333/tcp)\"\n  [[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\n  base=\"http://$binding\"\n  for ((i=0; i<45; i++)); do\n    if curl --noproxy '*' -fsS --max-time 2 \"$base/readyz\" >/dev/null 2>&1; then\n      return 0\n    fi\n    sleep 1\n  done\n  docker logs \"$container\" >&2\n  return 1\n}\n\nstart() {\n  docker run -d --name \"$container\" --publish 127.0.0.1::6333 \\\n    --mount \"type=volume,source=$volume,target=/qdrant/storage\" \\\n    --cap-drop ALL --security-opt no-new-privileges \\\n    --env QDRANT__TELEMETRY_DISABLED=true \"$image\" >/dev/null\n  connect\n}\n\nstart\ndocker inspect \"$container\" | python3 -I -c '\nimport json, sys\nc = json.load(sys.stdin)[0]\nh = c[\"HostConfig\"]\nassert c[\"Config\"][\"User\"] == \"1000:1000\"\nassert not h[\"Privileged\"] and \"ALL\" in h[\"CapDrop\"]\nassert any(x.startswith(\"no-new-privileges\") for x in h[\"SecurityOpt\"])\nassert h[\"PortBindings\"][\"6333/tcp\"][0][\"HostIp\"] == \"127.0.0.1\"\nassert set(h[\"PortBindings\"]) == {\"6333/tcp\"}\nassert len(c[\"Mounts\"]) == 1\nm = c[\"Mounts\"][0]\nassert m[\"Type\"] == \"volume\" and m[\"Name\"] == sys.argv[1] and m[\"Destination\"] == \"/qdrant/storage\"\n' \"$volume\"\necho \"PASS 1: ready Qdrant, non-root, loopback and named volume\"\ndocker port \"$container\" 6333/tcp\ndocker logs \"$container\" 2>&1 | tail -8\n\nseed=\"$(uv run --locked qdrant-index seed --url \"$base\" --model-dir \"$model_dir\")\"\nprintf '%s\\n' \"$seed\"\nprintf '%s' \"$seed\" | python3 -I -c 'import json,sys; d=json.load(sys.stdin); assert d[\"upserted\"]==d[\"point_count\"]==3 and d[\"dimensions\"]==384; assert d[\"sample\"][\"file\"]==\"demo.pdf\" and d[\"sample\"][\"model_id\"]==d[\"model_id\"]'\necho \"PASS 2: three real BGE points and source payload persisted\"\n\nlookup() {\n  uv run --locked qdrant-index lookup --url \"$base\" --model-dir \"$model_dir\"\n}\nhit=\"$(lookup)\"\nprintf '%s\\n' \"$hit\"\nprintf '%s' \"$hit\" | python3 -I -c 'import json,sys; d=json.load(sys.stdin); assert d[\"file\"]==\"demo.pdf\" and d[\"page\"]==1 and abs(d[\"score\"]-0.7857)<0.01; assert \"database index\" in d[\"text\"]'\necho \"PASS 3: real semantic lookup returns the source page\"\n\nif reject=\"$(uv run --locked qdrant-index seed --url \"$base\" --fixture 2>&1)\"; then\n  echo \"Incompatible collection unexpectedly accepted\" >&2\n  exit 1\nfi\ngrep -F 'Collection model/schema identity mismatch; use a new collection.' <<< \"$reject\"\necho \"PASS 4: mismatched model rejected without rebuilding\"\n\nbefore=\"$(docker inspect -f '{{.Id}}' \"$container\")\"\ndocker restart \"$container\" >/dev/null\nconnect\n[[ \"$(docker inspect -f '{{.Id}}' \"$container\")\" == \"$before\" ]]\npython3 -I -c 'import json,sys; a,b=map(json.loads,sys.argv[1:]); assert abs(a.pop(\"score\")-b.pop(\"score\"))<0.0001 and a==b' \"$hit\" \"$(lookup)\"\necho \"PASS 5: same container restart retained lookup\"\n",
      "highlight": [
        [
          79,
          84
        ]
      ],
      "goal": "Restart the same database container and compare lookup",
      "mentor": [
        "The server has persisted its model and vectors. Restart the same container, wait for readiness, check its identity and compare the returned hit without writing any fresh data."
      ],
      "check": "How do we prove a simple restart retained the same point?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:102"
    },
    {
      "id": 103,
      "title": "Remove and recreate Qdrant with the same named volume",
      "phase": "Verify the Docker-backed service",
      "path": "scripts/service-cycle.sh",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\nmodel_dir=\"${MODEL_DIR:-../../ai-d02-m04-local-text-embedding/project/model}\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\",v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required\")'\nimage=\"qdrant/qdrant:v1.16.3-unprivileged@sha256:9dfabc51ededc48158899a288a19a04de1ab54a11d8c512e1c40eebbd5e2bc92\"\nprefix=\"d02m05-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-qdrant\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker pull \"$image\"\ndocker volume create \"$volume\" >/dev/null\n\nconnect() {\n  binding=\"$(docker port \"$container\" 6333/tcp)\"\n  [[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\n  base=\"http://$binding\"\n  for ((i=0; i<45; i++)); do\n    if curl --noproxy '*' -fsS --max-time 2 \"$base/readyz\" >/dev/null 2>&1; then\n      return 0\n    fi\n    sleep 1\n  done\n  docker logs \"$container\" >&2\n  return 1\n}\n\nstart() {\n  docker run -d --name \"$container\" --publish 127.0.0.1::6333 \\\n    --mount \"type=volume,source=$volume,target=/qdrant/storage\" \\\n    --cap-drop ALL --security-opt no-new-privileges \\\n    --env QDRANT__TELEMETRY_DISABLED=true \"$image\" >/dev/null\n  connect\n}\n\nstart\ndocker inspect \"$container\" | python3 -I -c '\nimport json, sys\nc = json.load(sys.stdin)[0]\nh = c[\"HostConfig\"]\nassert c[\"Config\"][\"User\"] == \"1000:1000\"\nassert not h[\"Privileged\"] and \"ALL\" in h[\"CapDrop\"]\nassert any(x.startswith(\"no-new-privileges\") for x in h[\"SecurityOpt\"])\nassert h[\"PortBindings\"][\"6333/tcp\"][0][\"HostIp\"] == \"127.0.0.1\"\nassert set(h[\"PortBindings\"]) == {\"6333/tcp\"}\nassert len(c[\"Mounts\"]) == 1\nm = c[\"Mounts\"][0]\nassert m[\"Type\"] == \"volume\" and m[\"Name\"] == sys.argv[1] and m[\"Destination\"] == \"/qdrant/storage\"\n' \"$volume\"\necho \"PASS 1: ready Qdrant, non-root, loopback and named volume\"\ndocker port \"$container\" 6333/tcp\ndocker logs \"$container\" 2>&1 | tail -8\n\nseed=\"$(uv run --locked qdrant-index seed --url \"$base\" --model-dir \"$model_dir\")\"\nprintf '%s\\n' \"$seed\"\nprintf '%s' \"$seed\" | python3 -I -c 'import json,sys; d=json.load(sys.stdin); assert d[\"upserted\"]==d[\"point_count\"]==3 and d[\"dimensions\"]==384; assert d[\"sample\"][\"file\"]==\"demo.pdf\" and d[\"sample\"][\"model_id\"]==d[\"model_id\"]'\necho \"PASS 2: three real BGE points and source payload persisted\"\n\nlookup() {\n  uv run --locked qdrant-index lookup --url \"$base\" --model-dir \"$model_dir\"\n}\nhit=\"$(lookup)\"\nprintf '%s\\n' \"$hit\"\nprintf '%s' \"$hit\" | python3 -I -c 'import json,sys; d=json.load(sys.stdin); assert d[\"file\"]==\"demo.pdf\" and d[\"page\"]==1 and abs(d[\"score\"]-0.7857)<0.01; assert \"database index\" in d[\"text\"]'\necho \"PASS 3: real semantic lookup returns the source page\"\n\nif reject=\"$(uv run --locked qdrant-index seed --url \"$base\" --fixture 2>&1)\"; then\n  echo \"Incompatible collection unexpectedly accepted\" >&2\n  exit 1\nfi\ngrep -F 'Collection model/schema identity mismatch; use a new collection.' <<< \"$reject\"\necho \"PASS 4: mismatched model rejected without rebuilding\"\n\nbefore=\"$(docker inspect -f '{{.Id}}' \"$container\")\"\ndocker restart \"$container\" >/dev/null\nconnect\n[[ \"$(docker inspect -f '{{.Id}}' \"$container\")\" == \"$before\" ]]\npython3 -I -c 'import json,sys; a,b=map(json.loads,sys.argv[1:]); assert abs(a.pop(\"score\")-b.pop(\"score\"))<0.0001 and a==b' \"$hit\" \"$(lookup)\"\necho \"PASS 5: same container restart retained lookup\"\n\ndocker stop \"$container\" >/dev/null\ndocker rm \"$container\" >/dev/null\ndocker volume inspect \"$volume\" >/dev/null\nstart\n[[ \"$(docker inspect -f '{{.Id}}' \"$container\")\" != \"$before\" ]]\n",
      "highlight": [
        [
          86,
          90
        ]
      ],
      "goal": "Remove and recreate Qdrant with the same named volume",
      "mentor": [
        "Restart is not the strongest persistence check. Stop and remove the container, verify the original volume still exists, then instantiate a new server and require a different container ID."
      ],
      "check": "What remains after removing the first Qdrant container?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:103"
    },
    {
      "id": 104,
      "title": "Verify count, provenance and lookup after recreation",
      "phase": "Verify the Docker-backed service",
      "path": "scripts/service-cycle.sh",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\nmodel_dir=\"${MODEL_DIR:-../../ai-d02-m04-local-text-embedding/project/model}\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\",v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required\")'\nimage=\"qdrant/qdrant:v1.16.3-unprivileged@sha256:9dfabc51ededc48158899a288a19a04de1ab54a11d8c512e1c40eebbd5e2bc92\"\nprefix=\"d02m05-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-qdrant\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker pull \"$image\"\ndocker volume create \"$volume\" >/dev/null\n\nconnect() {\n  binding=\"$(docker port \"$container\" 6333/tcp)\"\n  [[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\n  base=\"http://$binding\"\n  for ((i=0; i<45; i++)); do\n    if curl --noproxy '*' -fsS --max-time 2 \"$base/readyz\" >/dev/null 2>&1; then\n      return 0\n    fi\n    sleep 1\n  done\n  docker logs \"$container\" >&2\n  return 1\n}\n\nstart() {\n  docker run -d --name \"$container\" --publish 127.0.0.1::6333 \\\n    --mount \"type=volume,source=$volume,target=/qdrant/storage\" \\\n    --cap-drop ALL --security-opt no-new-privileges \\\n    --env QDRANT__TELEMETRY_DISABLED=true \"$image\" >/dev/null\n  connect\n}\n\nstart\ndocker inspect \"$container\" | python3 -I -c '\nimport json, sys\nc = json.load(sys.stdin)[0]\nh = c[\"HostConfig\"]\nassert c[\"Config\"][\"User\"] == \"1000:1000\"\nassert not h[\"Privileged\"] and \"ALL\" in h[\"CapDrop\"]\nassert any(x.startswith(\"no-new-privileges\") for x in h[\"SecurityOpt\"])\nassert h[\"PortBindings\"][\"6333/tcp\"][0][\"HostIp\"] == \"127.0.0.1\"\nassert set(h[\"PortBindings\"]) == {\"6333/tcp\"}\nassert len(c[\"Mounts\"]) == 1\nm = c[\"Mounts\"][0]\nassert m[\"Type\"] == \"volume\" and m[\"Name\"] == sys.argv[1] and m[\"Destination\"] == \"/qdrant/storage\"\n' \"$volume\"\necho \"PASS 1: ready Qdrant, non-root, loopback and named volume\"\ndocker port \"$container\" 6333/tcp\ndocker logs \"$container\" 2>&1 | tail -8\n\nseed=\"$(uv run --locked qdrant-index seed --url \"$base\" --model-dir \"$model_dir\")\"\nprintf '%s\\n' \"$seed\"\nprintf '%s' \"$seed\" | python3 -I -c 'import json,sys; d=json.load(sys.stdin); assert d[\"upserted\"]==d[\"point_count\"]==3 and d[\"dimensions\"]==384; assert d[\"sample\"][\"file\"]==\"demo.pdf\" and d[\"sample\"][\"model_id\"]==d[\"model_id\"]'\necho \"PASS 2: three real BGE points and source payload persisted\"\n\nlookup() {\n  uv run --locked qdrant-index lookup --url \"$base\" --model-dir \"$model_dir\"\n}\nhit=\"$(lookup)\"\nprintf '%s\\n' \"$hit\"\nprintf '%s' \"$hit\" | python3 -I -c 'import json,sys; d=json.load(sys.stdin); assert d[\"file\"]==\"demo.pdf\" and d[\"page\"]==1 and abs(d[\"score\"]-0.7857)<0.01; assert \"database index\" in d[\"text\"]'\necho \"PASS 3: real semantic lookup returns the source page\"\n\nif reject=\"$(uv run --locked qdrant-index seed --url \"$base\" --fixture 2>&1)\"; then\n  echo \"Incompatible collection unexpectedly accepted\" >&2\n  exit 1\nfi\ngrep -F 'Collection model/schema identity mismatch; use a new collection.' <<< \"$reject\"\necho \"PASS 4: mismatched model rejected without rebuilding\"\n\nbefore=\"$(docker inspect -f '{{.Id}}' \"$container\")\"\ndocker restart \"$container\" >/dev/null\nconnect\n[[ \"$(docker inspect -f '{{.Id}}' \"$container\")\" == \"$before\" ]]\npython3 -I -c 'import json,sys; a,b=map(json.loads,sys.argv[1:]); assert abs(a.pop(\"score\")-b.pop(\"score\"))<0.0001 and a==b' \"$hit\" \"$(lookup)\"\necho \"PASS 5: same container restart retained lookup\"\n\ndocker stop \"$container\" >/dev/null\ndocker rm \"$container\" >/dev/null\ndocker volume inspect \"$volume\" >/dev/null\nstart\n[[ \"$(docker inspect -f '{{.Id}}' \"$container\")\" != \"$before\" ]]\nafter=\"$(uv run --locked qdrant-index inspect --url \"$base\" --model-dir \"$model_dir\")\"\nprintf '%s\\n' \"$after\"\nprintf '%s' \"$after\" | python3 -I -c 'import json,sys; d=json.load(sys.stdin); assert d[\"point_count\"]==3 and d[\"dimensions\"]==384; assert d[\"sample\"][\"file\"]==\"demo.pdf\"'\npython3 -I -c 'import json,sys; a,b=map(json.loads,sys.argv[1:]); assert abs(a.pop(\"score\")-b.pop(\"score\"))<0.0001 and a==b' \"$hit\" \"$(lookup)\"\necho \"PASS 6: new Qdrant container, same volume, same count and lookup\"\n",
      "highlight": [
        [
          91,
          95
        ]
      ],
      "goal": "Verify count, provenance and lookup after recreation",
      "mentor": [
        "The new server is ready with a different ID. Inspect its existing collection, confirm its count and dimensions, and compare the source-aware lookup with the original hit."
      ],
      "check": "What shows the index survived container replacement rather than being rebuilt?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:104"
    },
    {
      "id": 105,
      "title": "Clean only disposable resources and report seven real checkpoints",
      "phase": "Verify the Docker-backed service",
      "path": "scripts/service-cycle.sh",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\nmodel_dir=\"${MODEL_DIR:-../../ai-d02-m04-local-text-embedding/project/model}\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\",v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required\")'\nimage=\"qdrant/qdrant:v1.16.3-unprivileged@sha256:9dfabc51ededc48158899a288a19a04de1ab54a11d8c512e1c40eebbd5e2bc92\"\nprefix=\"d02m05-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-qdrant\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker pull \"$image\"\ndocker volume create \"$volume\" >/dev/null\n\nconnect() {\n  binding=\"$(docker port \"$container\" 6333/tcp)\"\n  [[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\n  base=\"http://$binding\"\n  for ((i=0; i<45; i++)); do\n    if curl --noproxy '*' -fsS --max-time 2 \"$base/readyz\" >/dev/null 2>&1; then\n      return 0\n    fi\n    sleep 1\n  done\n  docker logs \"$container\" >&2\n  return 1\n}\n\nstart() {\n  docker run -d --name \"$container\" --publish 127.0.0.1::6333 \\\n    --mount \"type=volume,source=$volume,target=/qdrant/storage\" \\\n    --cap-drop ALL --security-opt no-new-privileges \\\n    --env QDRANT__TELEMETRY_DISABLED=true \"$image\" >/dev/null\n  connect\n}\n\nstart\ndocker inspect \"$container\" | python3 -I -c '\nimport json, sys\nc = json.load(sys.stdin)[0]\nh = c[\"HostConfig\"]\nassert c[\"Config\"][\"User\"] == \"1000:1000\"\nassert not h[\"Privileged\"] and \"ALL\" in h[\"CapDrop\"]\nassert any(x.startswith(\"no-new-privileges\") for x in h[\"SecurityOpt\"])\nassert h[\"PortBindings\"][\"6333/tcp\"][0][\"HostIp\"] == \"127.0.0.1\"\nassert set(h[\"PortBindings\"]) == {\"6333/tcp\"}\nassert len(c[\"Mounts\"]) == 1\nm = c[\"Mounts\"][0]\nassert m[\"Type\"] == \"volume\" and m[\"Name\"] == sys.argv[1] and m[\"Destination\"] == \"/qdrant/storage\"\n' \"$volume\"\necho \"PASS 1: ready Qdrant, non-root, loopback and named volume\"\ndocker port \"$container\" 6333/tcp\ndocker logs \"$container\" 2>&1 | tail -8\n\nseed=\"$(uv run --locked qdrant-index seed --url \"$base\" --model-dir \"$model_dir\")\"\nprintf '%s\\n' \"$seed\"\nprintf '%s' \"$seed\" | python3 -I -c 'import json,sys; d=json.load(sys.stdin); assert d[\"upserted\"]==d[\"point_count\"]==3 and d[\"dimensions\"]==384; assert d[\"sample\"][\"file\"]==\"demo.pdf\" and d[\"sample\"][\"model_id\"]==d[\"model_id\"]'\necho \"PASS 2: three real BGE points and source payload persisted\"\n\nlookup() {\n  uv run --locked qdrant-index lookup --url \"$base\" --model-dir \"$model_dir\"\n}\nhit=\"$(lookup)\"\nprintf '%s\\n' \"$hit\"\nprintf '%s' \"$hit\" | python3 -I -c 'import json,sys; d=json.load(sys.stdin); assert d[\"file\"]==\"demo.pdf\" and d[\"page\"]==1 and abs(d[\"score\"]-0.7857)<0.01; assert \"database index\" in d[\"text\"]'\necho \"PASS 3: real semantic lookup returns the source page\"\n\nif reject=\"$(uv run --locked qdrant-index seed --url \"$base\" --fixture 2>&1)\"; then\n  echo \"Incompatible collection unexpectedly accepted\" >&2\n  exit 1\nfi\ngrep -F 'Collection model/schema identity mismatch; use a new collection.' <<< \"$reject\"\necho \"PASS 4: mismatched model rejected without rebuilding\"\n\nbefore=\"$(docker inspect -f '{{.Id}}' \"$container\")\"\ndocker restart \"$container\" >/dev/null\nconnect\n[[ \"$(docker inspect -f '{{.Id}}' \"$container\")\" == \"$before\" ]]\npython3 -I -c 'import json,sys; a,b=map(json.loads,sys.argv[1:]); assert abs(a.pop(\"score\")-b.pop(\"score\"))<0.0001 and a==b' \"$hit\" \"$(lookup)\"\necho \"PASS 5: same container restart retained lookup\"\n\ndocker stop \"$container\" >/dev/null\ndocker rm \"$container\" >/dev/null\ndocker volume inspect \"$volume\" >/dev/null\nstart\n[[ \"$(docker inspect -f '{{.Id}}' \"$container\")\" != \"$before\" ]]\nafter=\"$(uv run --locked qdrant-index inspect --url \"$base\" --model-dir \"$model_dir\")\"\nprintf '%s\\n' \"$after\"\nprintf '%s' \"$after\" | python3 -I -c 'import json,sys; d=json.load(sys.stdin); assert d[\"point_count\"]==3 and d[\"dimensions\"]==384; assert d[\"sample\"][\"file\"]==\"demo.pdf\"'\npython3 -I -c 'import json,sys; a,b=map(json.loads,sys.argv[1:]); assert abs(a.pop(\"score\")-b.pop(\"score\"))<0.0001 and a==b' \"$hit\" \"$(lookup)\"\necho \"PASS 6: new Qdrant container, same volume, same count and lookup\"\n\ndocker stop \"$container\" >/dev/null\ndocker rm \"$container\" >/dev/null\ndocker volume rm \"$volume\" >/dev/null\nif docker container inspect \"$container\" >/dev/null 2>&1 || docker volume inspect \"$volume\" >/dev/null 2>&1; then\n  echo \"Disposable resource remains\" >&2\n  exit 1\nfi\ntrap - EXIT\n",
      "highlight": [
        [
          97,
          104
        ]
      ],
      "goal": "Clean only disposable resources and report seven real checkpoints",
      "mentor": [
        "The database persisted through replacement and all checks passed. Remove only the uniquely named service container and its exercise volume, verify deletion, and preserve the reusable image cache."
      ],
      "check": "Why not delete all unused Docker volumes?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:105"
    },
    {
      "id": 106,
      "title": "Report the actual service lifecycle verification summary",
      "phase": "Verify the Docker-backed service",
      "path": "scripts/service-cycle.sh",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\nmodel_dir=\"${MODEL_DIR:-../../ai-d02-m04-local-text-embedding/project/model}\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\",v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required\")'\nimage=\"qdrant/qdrant:v1.16.3-unprivileged@sha256:9dfabc51ededc48158899a288a19a04de1ab54a11d8c512e1c40eebbd5e2bc92\"\nprefix=\"d02m05-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-qdrant\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker pull \"$image\"\ndocker volume create \"$volume\" >/dev/null\n\nconnect() {\n  binding=\"$(docker port \"$container\" 6333/tcp)\"\n  [[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\n  base=\"http://$binding\"\n  for ((i=0; i<45; i++)); do\n    if curl --noproxy '*' -fsS --max-time 2 \"$base/readyz\" >/dev/null 2>&1; then\n      return 0\n    fi\n    sleep 1\n  done\n  docker logs \"$container\" >&2\n  return 1\n}\n\nstart() {\n  docker run -d --name \"$container\" --publish 127.0.0.1::6333 \\\n    --mount \"type=volume,source=$volume,target=/qdrant/storage\" \\\n    --cap-drop ALL --security-opt no-new-privileges \\\n    --env QDRANT__TELEMETRY_DISABLED=true \"$image\" >/dev/null\n  connect\n}\n\nstart\ndocker inspect \"$container\" | python3 -I -c '\nimport json, sys\nc = json.load(sys.stdin)[0]\nh = c[\"HostConfig\"]\nassert c[\"Config\"][\"User\"] == \"1000:1000\"\nassert not h[\"Privileged\"] and \"ALL\" in h[\"CapDrop\"]\nassert any(x.startswith(\"no-new-privileges\") for x in h[\"SecurityOpt\"])\nassert h[\"PortBindings\"][\"6333/tcp\"][0][\"HostIp\"] == \"127.0.0.1\"\nassert set(h[\"PortBindings\"]) == {\"6333/tcp\"}\nassert len(c[\"Mounts\"]) == 1\nm = c[\"Mounts\"][0]\nassert m[\"Type\"] == \"volume\" and m[\"Name\"] == sys.argv[1] and m[\"Destination\"] == \"/qdrant/storage\"\n' \"$volume\"\necho \"PASS 1: ready Qdrant, non-root, loopback and named volume\"\ndocker port \"$container\" 6333/tcp\ndocker logs \"$container\" 2>&1 | tail -8\n\nseed=\"$(uv run --locked qdrant-index seed --url \"$base\" --model-dir \"$model_dir\")\"\nprintf '%s\\n' \"$seed\"\nprintf '%s' \"$seed\" | python3 -I -c 'import json,sys; d=json.load(sys.stdin); assert d[\"upserted\"]==d[\"point_count\"]==3 and d[\"dimensions\"]==384; assert d[\"sample\"][\"file\"]==\"demo.pdf\" and d[\"sample\"][\"model_id\"]==d[\"model_id\"]'\necho \"PASS 2: three real BGE points and source payload persisted\"\n\nlookup() {\n  uv run --locked qdrant-index lookup --url \"$base\" --model-dir \"$model_dir\"\n}\nhit=\"$(lookup)\"\nprintf '%s\\n' \"$hit\"\nprintf '%s' \"$hit\" | python3 -I -c 'import json,sys; d=json.load(sys.stdin); assert d[\"file\"]==\"demo.pdf\" and d[\"page\"]==1 and abs(d[\"score\"]-0.7857)<0.01; assert \"database index\" in d[\"text\"]'\necho \"PASS 3: real semantic lookup returns the source page\"\n\nif reject=\"$(uv run --locked qdrant-index seed --url \"$base\" --fixture 2>&1)\"; then\n  echo \"Incompatible collection unexpectedly accepted\" >&2\n  exit 1\nfi\ngrep -F 'Collection model/schema identity mismatch; use a new collection.' <<< \"$reject\"\necho \"PASS 4: mismatched model rejected without rebuilding\"\n\nbefore=\"$(docker inspect -f '{{.Id}}' \"$container\")\"\ndocker restart \"$container\" >/dev/null\nconnect\n[[ \"$(docker inspect -f '{{.Id}}' \"$container\")\" == \"$before\" ]]\npython3 -I -c 'import json,sys; a,b=map(json.loads,sys.argv[1:]); assert abs(a.pop(\"score\")-b.pop(\"score\"))<0.0001 and a==b' \"$hit\" \"$(lookup)\"\necho \"PASS 5: same container restart retained lookup\"\n\ndocker stop \"$container\" >/dev/null\ndocker rm \"$container\" >/dev/null\ndocker volume inspect \"$volume\" >/dev/null\nstart\n[[ \"$(docker inspect -f '{{.Id}}' \"$container\")\" != \"$before\" ]]\nafter=\"$(uv run --locked qdrant-index inspect --url \"$base\" --model-dir \"$model_dir\")\"\nprintf '%s\\n' \"$after\"\nprintf '%s' \"$after\" | python3 -I -c 'import json,sys; d=json.load(sys.stdin); assert d[\"point_count\"]==3 and d[\"dimensions\"]==384; assert d[\"sample\"][\"file\"]==\"demo.pdf\"'\npython3 -I -c 'import json,sys; a,b=map(json.loads,sys.argv[1:]); assert abs(a.pop(\"score\")-b.pop(\"score\"))<0.0001 and a==b' \"$hit\" \"$(lookup)\"\necho \"PASS 6: new Qdrant container, same volume, same count and lookup\"\n\ndocker stop \"$container\" >/dev/null\ndocker rm \"$container\" >/dev/null\ndocker volume rm \"$volume\" >/dev/null\nif docker container inspect \"$container\" >/dev/null 2>&1 || docker volume inspect \"$volume\" >/dev/null 2>&1; then\n  echo \"Disposable resource remains\" >&2\n  exit 1\nfi\ntrap - EXIT\necho \"PASS 7: removed only disposable container and volume\"\necho \"7 real Qdrant service lifecycle checkpoints passed\"\n",
      "highlight": [
        [
          105,
          106
        ]
      ],
      "goal": "Report the actual service lifecycle verification summary",
      "mentor": [
        "All explicit cleanup and persistence assertions completed. Print the final checkpoint and total count so the integration runner can distinguish a real successful execution from a static expected transcript."
      ],
      "check": "How many real service lifecycle checkpoints must CI observe?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:106"
    },
    {
      "id": 107,
      "title": "Inspect the final authored source tree",
      "phase": "Verify the Docker-backed service",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the final authored source tree",
      "mentor": [
        "The new index code, test cases and real-service lifecycle script are complete. List the actual source files and verify that the expected modules exist before running the service test."
      ],
      "check": "Why inspect source files rather than the generated database directory?",
      "links": [],
      "command": "find src tests scripts -type f ! -path \"*/__pycache__/*\" | sort",
      "output": "Expected: src/qdrant_document_index/{__init__,cli,index}.py, tests/test_index.py and scripts/service-cycle.sh.",
      "focus": null,
      "eventId": "step:107"
    },
    {
      "id": 108,
      "title": "Check the integration script syntax",
      "phase": "Verify the Docker-backed service",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Check the integration script syntax",
      "mentor": [
        "Check the Bash script before creating any Docker resources. Syntax checking is useful but cannot prove readiness, actual network behavior or the persistence of a real Qdrant server."
      ],
      "check": "Does a successful Bash syntax check verify the service?",
      "links": [],
      "command": "bash -n scripts/service-cycle.sh",
      "output": "Observed: exit 0; Bash syntax correct. Docker was not invoked.",
      "focus": null,
      "eventId": "step:108"
    },
    {
      "id": 109,
      "title": "Run the actual Docker-backed Qdrant lifecycle",
      "phase": "Verify the Docker-backed service",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Run the actual Docker-backed Qdrant lifecycle",
      "mentor": [
        "The real service integration now tests the pinned Qdrant image using the same prior model and point contract. Run on a Docker-capable host or the GitHub Actions runner."
      ],
      "check": "When is server-backed persistence actually verified?",
      "links": [],
      "command": "bash scripts/service-cycle.sh",
      "output": "Observed GitHub Actions (selected actual log lines; variable build details omitted):\nDocker server 29.4.2\nPASS 1: ready Qdrant, non-root, loopback and named volume\nPASS 2: three real BGE points and source payload persisted\nPASS 3: real semantic lookup returns the source page\nPASS 4: mismatched model rejected without rebuilding\nPASS 5: same container restart retained lookup\nPASS 6: new Qdrant container, same volume, same count and lookup\nPASS 7: removed only disposable container and volume\n7 real Qdrant service lifecycle checkpoints passed",
      "focus": null,
      "eventId": "step:109"
    }
  ],
  "result": {
    "id": 110,
    "title": "Finished persistent Qdrant index",
    "description": "Real local disk-mode observations with both fixed geometry and actual BGE-small vectors. All seven actual Docker-backed Qdrant lifecycle checks also passed in GitHub Actions. Bootstrap and query the same stored collection without reseeding.",
    "examples": [
      {
        "title": "Three stored fixture points",
        "url": "uv run --locked qdrant-index seed --fixture",
        "method": "CLI",
        "status": "Observed exit 0",
        "body": "{\n  \"upserted\": 3,\n  \"collection\": \"documents\",\n  \"schema\": \"d02-m05-v1\",\n  \"model_id\": \"fixture:geometry-v1\",\n  \"dimensions\": 3,\n  \"point_count\": 3,\n  \"sample\": {\n    \"point_id\": \"42179d54-8096-5532-92ab-2f24c44abaec\",\n    \"node_id\": \"db7c7dc81dbaa57935d0d800c33a2a8cfa0ed676d949a513acb1339600097ad2\",\n    \"file\": \"demo.pdf\",\n    \"page\": 1,\n    \"page_label\": \"1\",\n    \"start\": 0,\n    \"end\": 88,\n    \"model_id\": \"fixture:geometry-v1\"\n  }\n}",
        "bodyLabel": "Observed real local Qdrant disk result",
        "step": 54
      },
      {
        "title": "Real BGE collection and source metadata",
        "url": "uv run --locked qdrant-index seed --collection documents_bge --model-dir \"$model_dir\"",
        "method": "CLI",
        "status": "Observed exit 0",
        "body": "{\n  \"upserted\": 3,\n  \"collection\": \"documents_bge\",\n  \"schema\": \"d02-m05-v1\",\n  \"model_id\": \"BAAI/bge-small-en-v1.5@5c38ec7c405ec4b44b94cc5a9bb96e735b38267a:cls-l2-query-prefix-v1\",\n  \"dimensions\": 384,\n  \"point_count\": 3,\n  \"sample\": {\n    \"point_id\": \"42179d54-8096-5532-92ab-2f24c44abaec\",\n    \"node_id\": \"db7c7dc81dbaa57935d0d800c33a2a8cfa0ed676d949a513acb1339600097ad2\",\n    \"file\": \"demo.pdf\",\n    \"page\": 1,\n    \"page_label\": \"1\",\n    \"start\": 0,\n    \"end\": 88,\n    \"model_id\": \"BAAI/bge-small-en-v1.5@5c38ec7c405ec4b44b94cc5a9bb96e735b38267a:cls-l2-query-prefix-v1\"\n  }\n}",
        "bodyLabel": "Observed actual BGE seed with 384 dimensions",
        "step": 60
      },
      {
        "title": "Reopened BGE collection — original page-one passage",
        "url": "uv run --locked qdrant-index lookup --collection documents_bge --model-dir \"$model_dir\"",
        "method": "CLI",
        "status": "Observed exit 0",
        "body": "{\n  \"point_id\": \"42179d54-8096-5532-92ab-2f24c44abaec\",\n  \"node_id\": \"db7c7dc81dbaa57935d0d800c33a2a8cfa0ed676d949a513acb1339600097ad2\",\n  \"file\": \"demo.pdf\",\n  \"page\": 1,\n  \"page_label\": \"1\",\n  \"start\": 0,\n  \"end\": 88,\n  \"text\": \"A database index lets a query locate matching records quickly without scanning each row.\",\n  \"score\": 0.7856618807480311\n}",
        "bodyLabel": "Observed real local disk lookup",
        "step": 61
      },
      {
        "title": "Refuse incompatible encoder",
        "url": "uv run --locked qdrant-index seed --collection documents_bge --fixture",
        "method": "CLI",
        "status": "Observed exit 1",
        "body": "Error: Collection model/schema identity mismatch; use a new collection.",
        "bodyLabel": "Observed error; existing collection unchanged",
        "step": 62
      },
      {
        "title": "Seven real service checks",
        "url": "bash scripts/service-cycle.sh",
        "method": "CLI",
        "status": "Observed exit 0 · CI",
        "body": "Observed GitHub Actions (selected actual log lines; variable build details omitted):\nDocker server 29.4.2\nPASS 1: ready Qdrant, non-root, loopback and named volume\nPASS 2: three real BGE points and source payload persisted\nPASS 3: real semantic lookup returns the source page\nPASS 4: mismatched model rejected without rebuilding\nPASS 5: same container restart retained lookup\nPASS 6: new Qdrant container, same volume, same count and lookup\nPASS 7: removed only disposable container and volume\n7 real Qdrant service lifecycle checkpoints passed",
        "bodyLabel": "Observed real Docker CI transcript",
        "step": 109
      }
    ],
    "tests": {
      "command": "uv run --locked pytest -q",
      "total": 17,
      "failures": 0,
      "errors": 0,
      "result": "17 passed · real Qdrant disk-mode tests",
      "step": 89
    },
    "note": "17 native tests and actual BGE CPU index/lookup passed locally. All seven real Docker-backed Qdrant checks passed in GitHub Actions; browser output is static. The smoke lookup is top-one only; D02-M06 adds top-k retrieval."
  },
  "review": {
    "id": 111,
    "title": "Learning and confidence checklist",
    "description": "Check only skills you can explain or reproduce; this is self-assessment, not measured mastery.",
    "items": [
      {
        "id": "1",
        "label": "I can explain collections, points and payloads.",
        "step": 20
      },
      {
        "id": "2",
        "label": "I can persist and validate the exact model identity.",
        "step": 32
      },
      {
        "id": "3",
        "label": "I can derive deterministic Qdrant UUIDs from original hashes.",
        "step": 25
      },
      {
        "id": "4",
        "label": "I can retain source file, page, offsets and text in TextNode.",
        "step": 27
      },
      {
        "id": "5",
        "label": "I can write through LlamaIndex and check exact point count.",
        "step": 35
      },
      {
        "id": "6",
        "label": "I can inspect real collection metadata and sample points.",
        "step": 37
      },
      {
        "id": "7",
        "label": "I can reopen the same persistent disk index without re-seeding.",
        "step": 56
      },
      {
        "id": "8",
        "label": "I can use the actual pinned BGE encoder in a separate collection.",
        "step": 60
      },
      {
        "id": "9",
        "label": "I can reject mismatched models without rebuilding data.",
        "step": 62
      },
      {
        "id": "10",
        "label": "I can prove repeated seed retains three point IDs.",
        "step": 73
      },
      {
        "id": "11",
        "label": "I can reuse Docker lifecycle with actual Qdrant storage.",
        "step": 103
      },
      {
        "id": "12",
        "label": "I can run the real service verification.",
        "step": 109
      }
    ]
  }
};
