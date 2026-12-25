globalThis.MINI_PROJECT = {
  "title": "Local Text Embedding and Semantic Similarity",
  "projectId": "ai-d02-m04-local-text-embedding",
  "stack": [
    "Python 3.12",
    "uv",
    "ONNX Runtime",
    "BGE-small",
    "NumPy",
    "pytest"
  ],
  "files": [
    "pyproject.toml",
    "src/local_text_embedding/__init__.py",
    "src/local_text_embedding/records.py",
    "src/local_text_embedding/similarity.py",
    "src/local_text_embedding/fixture.py",
    "src/local_text_embedding/pipeline.py",
    "src/local_text_embedding/bge.py",
    "src/local_text_embedding/cli.py",
    "scripts/download-model.sh",
    "tests/test_embedding.py",
    "tests/live_model.py"
  ],
  "intro": {
    "id": 0,
    "title": "Introduction — from source text to semantic vectors",
    "phase": "Before you write code",
    "path": null,
    "snapshot": null,
    "highlight": [],
    "goal": "Turn genuine source chunks into compatible typed vectors and rank paraphrases using cosine similarity.",
    "mentor": [
      "Keyword matching misses paraphrases such as fast database lookups and efficient index-based retrieval. Build a reusable local embedding component: first compare hand-computable three-dimensional vectors, then execute the pinned BGE-small model on the CPU to rank original D02-M03 chunks with 384-dimensional embeddings and cosine similarity.",
      "Complete D02-M03 and understand D01-M22 typed immutable records. Keep Day 02 projects together, use Python 3.12, uv, Bash/Git Bash and curl/sha256sum. Install dependencies and cache upstream tokenizer resources; fixture mode needs no model weights. The model download is approximately 128 MiB. No GPU, API key or vector database. Browser terminal output is a static replay."
    ],
    "check": "Why use embeddings for semantic similarity rather than only exact keyword matching?",
    "links": [],
    "command": null,
    "output": null,
    "overview": {
      "headline": "Local Text Embedding and Semantic Similarity",
      "description": "Keyword matching misses paraphrases such as fast database lookups and efficient index-based retrieval. Build a reusable local embedding component: first compare hand-computable three-dimensional vectors, then execute the pinned BGE-small model on the CPU to rank original D02-M03 chunks with 384-dimensional embeddings and cosine similarity.",
      "flow": [
        {
          "label": "D02-M03 source chunks",
          "detail": "Text, stable ID, file, page and normalized span"
        },
        {
          "label": "Fixed geometry / local BGE",
          "detail": "3 dimensions vs 384 dimensions"
        },
        {
          "label": "Compatible cosine similarity",
          "detail": "Normalize, dot product, descending score"
        },
        {
          "label": "Ranked source evidence",
          "detail": "Original chunks and actual scores"
        }
      ],
      "examples": [
        {
          "request": "uv run --locked text-embedding --fixture",
          "status": "Exit 0 · known geometry",
          "body": "Model: fixture:geometry-v1\nDimensions: 3\nQuery: fast database lookups\n1. 1.0000 demo.pdf p.1 | A database index lets a query locate matching records quickly without scanning each row.\n2. 0.8000 demo.pdf p.2 | Database administrators schedule nightly backups and check storage capacity.\n3. 0.0000 demo.pdf p.3 | A green parrot feeds on berries in a tropical forest."
        },
        {
          "request": "uv run --locked text-embedding --model-dir model",
          "status": "Exit 0 · actual CPU inference",
          "body": "Model: BAAI/bge-small-en-v1.5@5c38ec7c405ec4b44b94cc5a9bb96e735b38267a:cls-l2-query-prefix-v1\nDimensions: 384\nQuery: fast database lookups\n1. 0.7857 demo.pdf p.1 | A database index lets a query locate matching records quickly without scanning each row.\n2. 0.6031 demo.pdf p.2 | Database administrators schedule nightly backups and check storage capacity.\n3. 0.3662 demo.pdf p.3 | A green parrot feeds on berries in a tropical forest."
        }
      ],
      "prerequisites": "Complete D02-M03 and understand D01-M22 typed immutable records. Keep Day 02 projects together, use Python 3.12, uv, Bash/Git Bash and curl/sha256sum. Install dependencies and cache upstream tokenizer resources; fixture mode needs no model weights. The model download is approximately 128 MiB. No GPU, API key or vector database. Browser terminal output is a static replay.",
      "roadmap": [
        "Reuse the actual D02-M03 chunk interface and earlier typed-record approach.",
        "Define vector dimensions, norm and normalized dot product with compatibility and zero-vector guards.",
        "Run fixed three-dimensional geometry against three passages.",
        "Implement a shared encoder contract and preserve original chunk records.",
        "Download and verify the pinned ONNX BGE-small model; execute actual local CPU inference.",
        "Compare rankings, consume real prior JSONL output and run 18 deterministic plus four real-model tests."
      ],
      "concepts": [
        {
          "name": "Embedding",
          "description": "Numerical representation of text in an encoding space."
        },
        {
          "name": "Dimension",
          "description": "One coordinate of a vector; BGE-small produces 384."
        },
        {
          "name": "Norm",
          "description": "Vector length. For (3,4,0), sqrt(9+16)=5."
        },
        {
          "name": "Dot product",
          "description": "Multiply corresponding components, then sum them."
        },
        {
          "name": "Cosine similarity",
          "description": "Dot product of unit vectors, from −1 to 1; not confidence."
        },
        {
          "name": "CLS pooling",
          "description": "Take the first-token hidden state of this specific BGE model and normalize it."
        },
        {
          "name": "Model identity",
          "description": "Checkpoint revision and encoding policy; compatible vector spaces only."
        }
      ],
      "metadata": [
        [
          "Difficulty",
          "Beginner · Day 02",
          "Foundational embedding and semantic similarity."
        ],
        [
          "Programming language",
          "Python 3.12",
          "Typed immutable vector contracts and mathematics."
        ],
        [
          "Build tool",
          "uv + setuptools",
          "Locked local dependencies in copy mode."
        ],
        [
          "Model",
          "BAAI/bge-small-en-v1.5",
          "Pinned Hugging Face ONNX checkpoint, CLS pooling, 384 dimensions."
        ],
        [
          "Runtime",
          "ONNX Runtime 1.23.2",
          "Execute actual model locally on CPU."
        ],
        [
          "Tokenizer",
          "tokenizers 0.22.1",
          "Correct model token IDs and length check."
        ],
        [
          "Numeric arrays",
          "NumPy 2.4.1",
          "Construct batched ONNX input tensors."
        ],
        [
          "Upstream package",
          "document-chunker 0.1.0",
          "Reuse actual page-aware chunks and stable IDs."
        ],
        [
          "Interface",
          "Local CLI + reusable Python API",
          "Rank source chunks and report scores."
        ],
        [
          "Testing",
          "pytest 8.3.5",
          "18 deterministic and 4 real-model cases."
        ],
        [
          "Infrastructure",
          "Local CPU and files",
          "Separate pinned model download; no paid services."
        ]
      ]
    }
  },
  "steps": [
    {
      "id": 1,
      "title": "Locate the repository",
      "phase": "Set up the reusable package",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Locate the repository",
      "mentor": [
        "Start in the repository containing the earlier chunker, ingestion and corpus projects. We will import their actual chunk interface rather than invent a second source record contract."
      ],
      "check": "Why keep D02-M01 through D02-M04 in the same checkout?",
      "links": [],
      "command": "pwd",
      "output": "Expected: your Mini-Projects checkout.",
      "focus": null,
      "eventId": "step:1"
    },
    {
      "id": 2,
      "title": "Create the embedding project",
      "phase": "Set up the reusable package",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the embedding project",
      "mentor": [
        "Make a new package directory for embedding and scoring. The existing chunking project remains unchanged, so a later vector index can reuse each separate stage independently."
      ],
      "check": "Why separate embedding logic from chunking?",
      "links": [],
      "command": "mkdir -p ai-d02-m04-local-text-embedding/project",
      "output": "Expected: embedding project folder created.",
      "focus": null,
      "eventId": "step:2"
    },
    {
      "id": 3,
      "title": "Enter the project directory",
      "phase": "Set up the reusable package",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Enter the project directory",
      "mentor": [
        "Move into the project before creating dependencies and source files. All local paths in setup, model downloading, test execution and command examples now resolve relative to this directory."
      ],
      "check": "What does cd affect?",
      "links": [],
      "command": "cd ai-d02-m04-local-text-embedding/project",
      "output": "Expected: inside the new project.",
      "focus": null,
      "eventId": "step:3"
    },
    {
      "id": 4,
      "title": "Check Python",
      "phase": "Set up the reusable package",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Check Python",
      "mentor": [
        "The prior chunking and typed-record projects use Python 3.12. Check the interpreter version before installing the packages needed to execute the real model on our local CPU."
      ],
      "check": "Which Python minor version is required?",
      "links": [],
      "command": "python --version",
      "output": "Python 3.12.16 (compatible 3.12 releases work).",
      "focus": null,
      "eventId": "step:4"
    },
    {
      "id": 5,
      "title": "Check the package manager",
      "phase": "Set up the reusable package",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Check the package manager",
      "mentor": [
        "Use the existing locked uv workflow for this new component. Pin the runtime libraries and retain the generated dependency lock so the same contract can be verified later."
      ],
      "check": "What does the dependency lockfile preserve?",
      "links": [],
      "command": "uv --version",
      "output": "uv 0.13.15",
      "focus": null,
      "eventId": "step:5"
    },
    {
      "id": 6,
      "title": "Create src/local_text_embedding",
      "phase": "Set up the reusable package",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create src/local_text_embedding",
      "mentor": [
        "Create src/local_text_embedding for embedding and vector scoring source. Each new source file will appear separately before its first edit so the visible project tree follows our actual build order."
      ],
      "check": "What will src/local_text_embedding contain?",
      "links": [],
      "command": "mkdir -p src/local_text_embedding",
      "output": "Expected: folder created.",
      "focus": null,
      "eventId": "step:6"
    },
    {
      "id": 7,
      "title": "Create tests",
      "phase": "Set up the reusable package",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create tests",
      "mentor": [
        "Create tests for geometry, validation and local-model checks. Each new source file will appear separately before its first edit so the visible project tree follows our actual build order."
      ],
      "check": "What will tests contain?",
      "links": [],
      "command": "mkdir -p tests",
      "output": "Expected: folder created.",
      "focus": null,
      "eventId": "step:7"
    },
    {
      "id": 8,
      "title": "Create scripts",
      "phase": "Set up the reusable package",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create scripts",
      "mentor": [
        "Create scripts for the verified public model download script. Each new source file will appear separately before its first edit so the visible project tree follows our actual build order."
      ],
      "check": "What will scripts contain?",
      "links": [],
      "command": "mkdir -p scripts",
      "output": "Expected: folder created.",
      "focus": null,
      "eventId": "step:8"
    },
    {
      "id": 9,
      "title": "Create pyproject.toml",
      "phase": "Set up the reusable package",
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
      "id": 10,
      "title": "Declare the Python package",
      "phase": "Set up the reusable package",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"local-text-embedding\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\n",
      "highlight": [
        [
          1,
          8
        ]
      ],
      "goal": "Declare the Python package",
      "mentor": [
        "Begin with the familiar project packaging metadata. Give the embedding component a unique distribution name and its own interface version while keeping Python compatible with the existing chunker."
      ],
      "check": "What is the new package distribution name?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:10"
    },
    {
      "id": 11,
      "title": "Pin the local model runtime and chunker",
      "phase": "Set up the reusable package",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"local-text-embedding\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"document-chunker==0.1.0\",\n    \"onnxruntime==1.23.2\",\n    \"tokenizers==0.22.1\",\n    \"numpy==2.4.1\",\n]\n",
      "highlight": [
        [
          9,
          14
        ]
      ],
      "goal": "Pin the local model runtime and chunker",
      "mentor": [
        "Use the actual D02-M03 library for source chunks. Add ONNX Runtime to execute the neural network, tokenizers to convert text into model IDs, and NumPy for tensors."
      ],
      "check": "Why use ONNX Runtime in this lesson?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:11"
    },
    {
      "id": 12,
      "title": "Expose an installed embedding command",
      "phase": "Set up the reusable package",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"local-text-embedding\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"document-chunker==0.1.0\",\n    \"onnxruntime==1.23.2\",\n    \"tokenizers==0.22.1\",\n    \"numpy==2.4.1\",\n]\n\n[project.scripts]\ntext-embedding = \"local_text_embedding.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n",
      "highlight": [
        [
          16,
          20
        ]
      ],
      "goal": "Expose an installed embedding command",
      "mentor": [
        "Create a console entry point that will run the full embedding pipeline. The packaging backend discovers modules under src, keeping executable code separate from the test directory."
      ],
      "check": "Which function will text-embedding execute?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:12"
    },
    {
      "id": 13,
      "title": "Resolve all prior packages and development tests",
      "phase": "Set up the reusable package",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"local-text-embedding\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"document-chunker==0.1.0\",\n    \"onnxruntime==1.23.2\",\n    \"tokenizers==0.22.1\",\n    \"numpy==2.4.1\",\n]\n\n[project.scripts]\ntext-embedding = \"local_text_embedding.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.uv.sources]\ndocument-chunker = { path = \"../../ai-d02-m03-token-based-document-chunker/project\", editable = true }\npage-aware-ingestion = { path = \"../../ai-d02-m02-page-aware-pdf-ingestion/project\", editable = true }\ncorpus-benchmark = { path = \"../../ai-d02-m01-document-corpus/project\", editable = true }\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]\n",
      "highlight": [
        [
          22,
          28
        ]
      ],
      "goal": "Resolve all prior packages and development tests",
      "mentor": [
        "The actual document-chunker depends on ingestion and the corpus benchmark. Point uv at all three existing sibling packages and pin pytest separately for executable regression verification."
      ],
      "check": "Why list all three sibling source paths?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:13"
    },
    {
      "id": 14,
      "title": "Create src/local_text_embedding/__init__.py",
      "phase": "Set up the reusable package",
      "path": "src/local_text_embedding/__init__.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create src/local_text_embedding/__init__.py",
      "mentor": [
        "Create the empty src/local_text_embedding/__init__.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible."
      ],
      "check": "Why create src/local_text_embedding/__init__.py before its first edit?",
      "links": [],
      "command": "touch src/local_text_embedding/__init__.py",
      "output": "Expected: empty src/local_text_embedding/__init__.py created.",
      "focus": null,
      "eventId": "file:src/local_text_embedding/__init__.py"
    },
    {
      "id": 15,
      "title": "Publish the component version",
      "phase": "Set up the reusable package",
      "path": "src/local_text_embedding/__init__.py",
      "snapshot": "__version__ = \"0.1.0\"\n",
      "highlight": [
        [
          1,
          1
        ]
      ],
      "goal": "Publish the component version",
      "mentor": [
        "With the dependency contract defined, expose an importable package version. Future index projects can record which embedding component created vectors instead of relying on an unspecified implementation."
      ],
      "check": "What interface version does this package expose?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:15"
    },
    {
      "id": 16,
      "title": "Install the locked package environment",
      "phase": "Set up the reusable package",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Install the locked package environment",
      "mentor": [
        "Install the supplied lockfile in copy mode, which preserves independent tokenizer resource files. The initial installation needs internet, but it does not require downloading model weights yet."
      ],
      "check": "Why choose copy mode for these dependencies?",
      "links": [],
      "command": "uv sync --locked --python 3.12 --link-mode copy",
      "output": "Expected: pinned packages and the real sibling dependencies installed.",
      "focus": null,
      "eventId": "step:16"
    },
    {
      "id": 17,
      "title": "Create src/local_text_embedding/records.py",
      "phase": "Define typed vector records",
      "path": "src/local_text_embedding/records.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create src/local_text_embedding/records.py",
      "mentor": [
        "Create the empty src/local_text_embedding/records.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible."
      ],
      "check": "Why create src/local_text_embedding/records.py before its first edit?",
      "links": [],
      "command": "touch src/local_text_embedding/records.py",
      "output": "Expected: empty src/local_text_embedding/records.py created.",
      "focus": null,
      "eventId": "file:src/local_text_embedding/records.py"
    },
    {
      "id": 18,
      "title": "Define a vector with a model identity",
      "phase": "Define typed vector records",
      "path": "src/local_text_embedding/records.py",
      "snapshot": "import math\nfrom dataclasses import dataclass\n\nfrom document_chunker.chunk import Chunk\n\n\n@dataclass(frozen=True)\nclass Embedding:\n    model_id: str\n    values: tuple[float, ...]\n",
      "highlight": [
        [
          1,
          10
        ]
      ],
      "goal": "Define a vector with a model identity",
      "mentor": [
        "An embedding is a numeric representation of text with one component per dimension. Use an immutable record to keep the vector and the encoding model identity together."
      ],
      "check": "What is an embedding dimension?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:18"
    },
    {
      "id": 19,
      "title": "Validate nonempty identity and finite vector values",
      "phase": "Define typed vector records",
      "path": "src/local_text_embedding/records.py",
      "snapshot": "import math\nfrom dataclasses import dataclass\n\nfrom document_chunker.chunk import Chunk\n\n\n@dataclass(frozen=True)\nclass Embedding:\n    model_id: str\n    values: tuple[float, ...]\n\n    def __post_init__(self):\n        if not isinstance(self.model_id, str) or not self.model_id.strip():\n            raise ValueError(\"Model identity must not be empty.\")\n        if not isinstance(self.values, tuple) or not self.values:\n            raise ValueError(\"Vector must be a nonempty tuple.\")\n        if any(type(value) not in (int, float) or not math.isfinite(value)\n               for value in self.values):\n            raise ValueError(\"Vector values must be finite.\")\n",
      "highlight": [
        [
          12,
          19
        ]
      ],
      "goal": "Validate nonempty identity and finite vector values",
      "mentor": [
        "A useful vector must come from an identified encoder and contain finite numeric values. Validate the record at construction to reject empty, malformed or nonfinite data before similarity."
      ],
      "check": "Why reject NaN or infinity in embedding values?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:19"
    },
    {
      "id": 20,
      "title": "Expose the vector dimensions",
      "phase": "Define typed vector records",
      "path": "src/local_text_embedding/records.py",
      "snapshot": "import math\nfrom dataclasses import dataclass\n\nfrom document_chunker.chunk import Chunk\n\n\n@dataclass(frozen=True)\nclass Embedding:\n    model_id: str\n    values: tuple[float, ...]\n\n    def __post_init__(self):\n        if not isinstance(self.model_id, str) or not self.model_id.strip():\n            raise ValueError(\"Model identity must not be empty.\")\n        if not isinstance(self.values, tuple) or not self.values:\n            raise ValueError(\"Vector must be a nonempty tuple.\")\n        if any(type(value) not in (int, float) or not math.isfinite(value)\n               for value in self.values):\n            raise ValueError(\"Vector values must be finite.\")\n\n    @property\n    def dimensions(self) -> int:\n        return len(self.values)\n",
      "highlight": [
        [
          21,
          23
        ]
      ],
      "goal": "Expose the vector dimensions",
      "mentor": [
        "The vector is now validated. Give callers a computed dimension property so compatibility checks can compare actual lengths rather than rely on a separately supplied and potentially inconsistent count."
      ],
      "check": "How many dimensions does the vector (3, 4, 0) have?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:20"
    },
    {
      "id": 21,
      "title": "Keep each embedding with the original chunk",
      "phase": "Define typed vector records",
      "path": "src/local_text_embedding/records.py",
      "snapshot": "import math\nfrom dataclasses import dataclass\n\nfrom document_chunker.chunk import Chunk\n\n\n@dataclass(frozen=True)\nclass Embedding:\n    model_id: str\n    values: tuple[float, ...]\n\n    def __post_init__(self):\n        if not isinstance(self.model_id, str) or not self.model_id.strip():\n            raise ValueError(\"Model identity must not be empty.\")\n        if not isinstance(self.values, tuple) or not self.values:\n            raise ValueError(\"Vector must be a nonempty tuple.\")\n        if any(type(value) not in (int, float) or not math.isfinite(value)\n               for value in self.values):\n            raise ValueError(\"Vector values must be finite.\")\n\n    @property\n    def dimensions(self) -> int:\n        return len(self.values)\n\n\n@dataclass(frozen=True)\nclass EmbeddedChunk:\n    chunk: Chunk\n    embedding: Embedding\n",
      "highlight": [
        [
          26,
          29
        ]
      ],
      "goal": "Keep each embedding with the original chunk",
      "mentor": [
        "The existing chunk already stores file, physical page, text span and stable ID. Pair it with the new vector so embedding does not discard those source citation fields."
      ],
      "check": "Why keep the entire Chunk in an EmbeddedChunk?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:21"
    },
    {
      "id": 22,
      "title": "Represent a ranked similarity hit",
      "phase": "Define typed vector records",
      "path": "src/local_text_embedding/records.py",
      "snapshot": "import math\nfrom dataclasses import dataclass\n\nfrom document_chunker.chunk import Chunk\n\n\n@dataclass(frozen=True)\nclass Embedding:\n    model_id: str\n    values: tuple[float, ...]\n\n    def __post_init__(self):\n        if not isinstance(self.model_id, str) or not self.model_id.strip():\n            raise ValueError(\"Model identity must not be empty.\")\n        if not isinstance(self.values, tuple) or not self.values:\n            raise ValueError(\"Vector must be a nonempty tuple.\")\n        if any(type(value) not in (int, float) or not math.isfinite(value)\n               for value in self.values):\n            raise ValueError(\"Vector values must be finite.\")\n\n    @property\n    def dimensions(self) -> int:\n        return len(self.values)\n\n\n@dataclass(frozen=True)\nclass EmbeddedChunk:\n    chunk: Chunk\n    embedding: Embedding\n\n\n@dataclass(frozen=True)\nclass Hit:\n    item: EmbeddedChunk\n    score: float\n",
      "highlight": [
        [
          32,
          35
        ]
      ],
      "goal": "Represent a ranked similarity hit",
      "mentor": [
        "A search result adds a similarity score to an embedded chunk. Define another immutable record so later ranking can return both the score and the corresponding source evidence."
      ],
      "check": "What does a Hit contain?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:22"
    },
    {
      "id": 23,
      "title": "Create src/local_text_embedding/similarity.py",
      "phase": "Implement cosine similarity",
      "path": "src/local_text_embedding/similarity.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create src/local_text_embedding/similarity.py",
      "mentor": [
        "Create the empty src/local_text_embedding/similarity.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible."
      ],
      "check": "Why create src/local_text_embedding/similarity.py before its first edit?",
      "links": [],
      "command": "touch src/local_text_embedding/similarity.py",
      "output": "Expected: empty src/local_text_embedding/similarity.py created.",
      "focus": null,
      "eventId": "file:src/local_text_embedding/similarity.py"
    },
    {
      "id": 24,
      "title": "Compute vector norm and normalize direction",
      "phase": "Implement cosine similarity",
      "path": "src/local_text_embedding/similarity.py",
      "snapshot": "import math\n\nfrom .records import Embedding, EmbeddedChunk, Hit\n\n\ndef unit(values: tuple[float, ...]) -> tuple[float, ...]:\n    norm = math.hypot(*values)\n    if not math.isfinite(norm) or norm == 0:\n        raise ValueError(\"Vector norm must be finite and nonzero.\")\n    return tuple(value / norm for value in values)\n",
      "highlight": [
        [
          1,
          10
        ]
      ],
      "goal": "Compute vector norm and normalize direction",
      "mentor": [
        "A vector norm measures its length, such as five for the vector three four zero. Divide each component by that length, but reject zero or invalid norms."
      ],
      "check": "What is the Euclidean norm of (3, 4, 0)?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:24"
    },
    {
      "id": 25,
      "title": "Reject mismatched vector spaces and dimensions",
      "phase": "Implement cosine similarity",
      "path": "src/local_text_embedding/similarity.py",
      "snapshot": "import math\n\nfrom .records import Embedding, EmbeddedChunk, Hit\n\n\ndef unit(values: tuple[float, ...]) -> tuple[float, ...]:\n    norm = math.hypot(*values)\n    if not math.isfinite(norm) or norm == 0:\n        raise ValueError(\"Vector norm must be finite and nonzero.\")\n    return tuple(value / norm for value in values)\n\n\ndef cosine(left: Embedding, right: Embedding) -> float:\n    if left.model_id != right.model_id:\n        raise ValueError(\"Embedding model identity mismatch.\")\n    if left.dimensions != right.dimensions:\n        raise ValueError(\"Embedding dimension mismatch.\")\n",
      "highlight": [
        [
          13,
          17
        ]
      ],
      "goal": "Reject mismatched vector spaces and dimensions",
      "mentor": [
        "Cosine compares directions in the same coordinate space. Reject different encoding identities and vector lengths before calculating similarity, because compatible dimensions alone do not guarantee meaningful semantic comparison."
      ],
      "check": "Can two 384-dimensional models always share an index?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:25"
    },
    {
      "id": 26,
      "title": "Calculate cosine as a normalized dot product",
      "phase": "Implement cosine similarity",
      "path": "src/local_text_embedding/similarity.py",
      "snapshot": "import math\n\nfrom .records import Embedding, EmbeddedChunk, Hit\n\n\ndef unit(values: tuple[float, ...]) -> tuple[float, ...]:\n    norm = math.hypot(*values)\n    if not math.isfinite(norm) or norm == 0:\n        raise ValueError(\"Vector norm must be finite and nonzero.\")\n    return tuple(value / norm for value in values)\n\n\ndef cosine(left: Embedding, right: Embedding) -> float:\n    if left.model_id != right.model_id:\n        raise ValueError(\"Embedding model identity mismatch.\")\n    if left.dimensions != right.dimensions:\n        raise ValueError(\"Embedding dimension mismatch.\")\n    a, b = unit(left.values), unit(right.values)\n    score = math.fsum(x * y for x, y in zip(a, b, strict=True))\n    return min(1.0, max(-1.0, score))\n",
      "highlight": [
        [
          18,
          20
        ]
      ],
      "goal": "Calculate cosine as a normalized dot product",
      "mentor": [
        "After compatibility is confirmed, normalize both vectors and multiply matching components. Sum the products to obtain cosine, then clamp tiny floating-point drift to the mathematical range."
      ],
      "check": "What is the cosine similarity of orthogonal vectors?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:26"
    },
    {
      "id": 27,
      "title": "Validate the list of candidate passages",
      "phase": "Implement cosine similarity",
      "path": "src/local_text_embedding/similarity.py",
      "snapshot": "import math\n\nfrom .records import Embedding, EmbeddedChunk, Hit\n\n\ndef unit(values: tuple[float, ...]) -> tuple[float, ...]:\n    norm = math.hypot(*values)\n    if not math.isfinite(norm) or norm == 0:\n        raise ValueError(\"Vector norm must be finite and nonzero.\")\n    return tuple(value / norm for value in values)\n\n\ndef cosine(left: Embedding, right: Embedding) -> float:\n    if left.model_id != right.model_id:\n        raise ValueError(\"Embedding model identity mismatch.\")\n    if left.dimensions != right.dimensions:\n        raise ValueError(\"Embedding dimension mismatch.\")\n    a, b = unit(left.values), unit(right.values)\n    score = math.fsum(x * y for x, y in zip(a, b, strict=True))\n    return min(1.0, max(-1.0, score))\n\n\ndef rank(query: Embedding, items: list[EmbeddedChunk]) -> list[Hit]:\n    if not items:\n        raise ValueError(\"At least one passage is required.\")\n    ids = [item.chunk.node_id for item in items]\n    if len(set(ids)) != len(ids):\n        raise ValueError(\"Duplicate chunk node ID.\")\n",
      "highlight": [
        [
          23,
          28
        ]
      ],
      "goal": "Validate the list of candidate passages",
      "mentor": [
        "Ranking needs a set of distinct source chunks. Refuse empty collections and duplicate stable IDs so a future retrieval result cannot falsely count a single source multiple times."
      ],
      "check": "Why reject duplicate node IDs before ranking?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:27"
    },
    {
      "id": 28,
      "title": "Rank by descending score and stable identity",
      "phase": "Implement cosine similarity",
      "path": "src/local_text_embedding/similarity.py",
      "snapshot": "import math\n\nfrom .records import Embedding, EmbeddedChunk, Hit\n\n\ndef unit(values: tuple[float, ...]) -> tuple[float, ...]:\n    norm = math.hypot(*values)\n    if not math.isfinite(norm) or norm == 0:\n        raise ValueError(\"Vector norm must be finite and nonzero.\")\n    return tuple(value / norm for value in values)\n\n\ndef cosine(left: Embedding, right: Embedding) -> float:\n    if left.model_id != right.model_id:\n        raise ValueError(\"Embedding model identity mismatch.\")\n    if left.dimensions != right.dimensions:\n        raise ValueError(\"Embedding dimension mismatch.\")\n    a, b = unit(left.values), unit(right.values)\n    score = math.fsum(x * y for x, y in zip(a, b, strict=True))\n    return min(1.0, max(-1.0, score))\n\n\ndef rank(query: Embedding, items: list[EmbeddedChunk]) -> list[Hit]:\n    if not items:\n        raise ValueError(\"At least one passage is required.\")\n    ids = [item.chunk.node_id for item in items]\n    if len(set(ids)) != len(ids):\n        raise ValueError(\"Duplicate chunk node ID.\")\n    hits = [Hit(item, cosine(query, item.embedding)) for item in items]\n    return sorted(hits, key=lambda hit: (-hit.score, hit.item.chunk.node_id))\n",
      "highlight": [
        [
          29,
          30
        ]
      ],
      "goal": "Rank by descending score and stable identity",
      "mentor": [
        "Compute one cosine score for each passage using the same query. Sort by the negative score for descending order, then by stable node ID to make ties reproducible."
      ],
      "check": "Which ordering is used when two chunks have identical cosine scores?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:28"
    },
    {
      "id": 29,
      "title": "Create src/local_text_embedding/fixture.py",
      "phase": "Create the hand-computable fixture",
      "path": "src/local_text_embedding/fixture.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create src/local_text_embedding/fixture.py",
      "mentor": [
        "Create the empty src/local_text_embedding/fixture.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible."
      ],
      "check": "Why create src/local_text_embedding/fixture.py before its first edit?",
      "links": [],
      "command": "touch src/local_text_embedding/fixture.py",
      "output": "Expected: empty src/local_text_embedding/fixture.py created.",
      "focus": null,
      "eventId": "file:src/local_text_embedding/fixture.py"
    },
    {
      "id": 30,
      "title": "Introduce a sample query and real chunk interfaces",
      "phase": "Create the hand-computable fixture",
      "path": "src/local_text_embedding/fixture.py",
      "snapshot": "from document_chunker.chunk import Chunk, ChunkConfig, chunk_pages\nfrom page_ingest.records import PageRecord\n\nfrom .records import Embedding\n\nQUERY = \"fast database lookups\"\n",
      "highlight": [
        [
          1,
          6
        ]
      ],
      "goal": "Introduce a sample query and real chunk interfaces",
      "mentor": [
        "Before downloading a model, demonstrate geometry with deliberately chosen fixed vectors. Import the genuine chunker and create a small query that makes relevant versus unrelated passages easy to understand."
      ],
      "check": "Is this fixture an actual neural embedding model?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:30"
    },
    {
      "id": 31,
      "title": "Choose relevant, related and unrelated text passages",
      "phase": "Create the hand-computable fixture",
      "path": "src/local_text_embedding/fixture.py",
      "snapshot": "from document_chunker.chunk import Chunk, ChunkConfig, chunk_pages\nfrom page_ingest.records import PageRecord\n\nfrom .records import Embedding\n\nQUERY = \"fast database lookups\"\nPASSAGES = (\n    \"A database index lets a query locate matching records quickly without scanning each row.\",\n    \"Database administrators schedule nightly backups and check storage capacity.\",\n    \"A green parrot feeds on berries in a tropical forest.\",\n)\nFIXTURE_ID = \"fixture:geometry-v1\"\n",
      "highlight": [
        [
          7,
          12
        ]
      ],
      "goal": "Choose relevant, related and unrelated text passages",
      "mentor": [
        "Select three short passages: an index paraphrase, a related backup topic and unrelated bird text. This gives a concrete ranking target and reusable sample inputs for both encoders."
      ],
      "check": "Which passage should best match fast database lookups?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:31"
    },
    {
      "id": 32,
      "title": "Create actual chunks through the prior package",
      "phase": "Create the hand-computable fixture",
      "path": "src/local_text_embedding/fixture.py",
      "snapshot": "from document_chunker.chunk import Chunk, ChunkConfig, chunk_pages\nfrom page_ingest.records import PageRecord\n\nfrom .records import Embedding\n\nQUERY = \"fast database lookups\"\nPASSAGES = (\n    \"A database index lets a query locate matching records quickly without scanning each row.\",\n    \"Database administrators schedule nightly backups and check storage capacity.\",\n    \"A green parrot feeds on berries in a tropical forest.\",\n)\nFIXTURE_ID = \"fixture:geometry-v1\"\n\n\ndef sample_chunks() -> list[Chunk]:\n    pages = [PageRecord(\"demo.pdf\", i, str(i), \"physical_index\", \"text\", text, text)\n             for i, text in enumerate(PASSAGES, 1)]\n    return chunk_pages(pages, ChunkConfig(256))\n",
      "highlight": [
        [
          15,
          18
        ]
      ],
      "goal": "Create actual chunks through the prior package",
      "mentor": [
        "We already have a verified chunking contract. Construct synthetic physical pages with the original PageRecord type, then call the real D02-M03 chunker instead of inventing chunk IDs."
      ],
      "check": "Where do these sample chunk node IDs come from?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:32"
    },
    {
      "id": 33,
      "title": "Map the three-dimensional hand-calculable vectors",
      "phase": "Create the hand-computable fixture",
      "path": "src/local_text_embedding/fixture.py",
      "snapshot": "from document_chunker.chunk import Chunk, ChunkConfig, chunk_pages\nfrom page_ingest.records import PageRecord\n\nfrom .records import Embedding\n\nQUERY = \"fast database lookups\"\nPASSAGES = (\n    \"A database index lets a query locate matching records quickly without scanning each row.\",\n    \"Database administrators schedule nightly backups and check storage capacity.\",\n    \"A green parrot feeds on berries in a tropical forest.\",\n)\nFIXTURE_ID = \"fixture:geometry-v1\"\n\n\ndef sample_chunks() -> list[Chunk]:\n    pages = [PageRecord(\"demo.pdf\", i, str(i), \"physical_index\", \"text\", text, text)\n             for i, text in enumerate(PASSAGES, 1)]\n    return chunk_pages(pages, ChunkConfig(256))\n\n\nclass FixtureEncoder:\n    model_id = FIXTURE_ID\n\n    def encode(self, text: str, *, query: bool = False) -> Embedding:\n        mapping = {(QUERY, True): (3.0, 4.0, 0.0),\n                   (PASSAGES[0], False): (6.0, 8.0, 0.0),\n                   (PASSAGES[1], False): (0.0, 5.0, 0.0),\n                   (PASSAGES[2], False): (0.0, 0.0, 1.0)}\n",
      "highlight": [
        [
          21,
          28
        ]
      ],
      "goal": "Map the three-dimensional hand-calculable vectors",
      "mentor": [
        "The synthetic passages are ready. Assign explicit vectors so the learner can compute the expected ordering using geometry: aligned directions, partially aligned directions, and an orthogonal direction."
      ],
      "check": "What is the dot product of (3,4,0) and (0,5,0)?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:33"
    },
    {
      "id": 34,
      "title": "Reject unknown fixture input and return its typed vector",
      "phase": "Create the hand-computable fixture",
      "path": "src/local_text_embedding/fixture.py",
      "snapshot": "from document_chunker.chunk import Chunk, ChunkConfig, chunk_pages\nfrom page_ingest.records import PageRecord\n\nfrom .records import Embedding\n\nQUERY = \"fast database lookups\"\nPASSAGES = (\n    \"A database index lets a query locate matching records quickly without scanning each row.\",\n    \"Database administrators schedule nightly backups and check storage capacity.\",\n    \"A green parrot feeds on berries in a tropical forest.\",\n)\nFIXTURE_ID = \"fixture:geometry-v1\"\n\n\ndef sample_chunks() -> list[Chunk]:\n    pages = [PageRecord(\"demo.pdf\", i, str(i), \"physical_index\", \"text\", text, text)\n             for i, text in enumerate(PASSAGES, 1)]\n    return chunk_pages(pages, ChunkConfig(256))\n\n\nclass FixtureEncoder:\n    model_id = FIXTURE_ID\n\n    def encode(self, text: str, *, query: bool = False) -> Embedding:\n        mapping = {(QUERY, True): (3.0, 4.0, 0.0),\n                   (PASSAGES[0], False): (6.0, 8.0, 0.0),\n                   (PASSAGES[1], False): (0.0, 5.0, 0.0),\n                   (PASSAGES[2], False): (0.0, 0.0, 1.0)}\n        if (text, query) not in mapping:\n            raise ValueError(\"Fixture supports only the known sample inputs.\")\n        return Embedding(self.model_id, mapping[text, query])\n",
      "highlight": [
        [
          29,
          31
        ]
      ],
      "goal": "Reject unknown fixture input and return its typed vector",
      "mentor": [
        "The fixed map is intentionally limited to known teaching examples. Reject anything else so fixed vectors cannot be mistaken for a general semantic model that understands arbitrary text."
      ],
      "check": "Why refuse arbitrary text in the fixture encoder?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:34"
    },
    {
      "id": 35,
      "title": "Create src/local_text_embedding/pipeline.py",
      "phase": "Connect the reusable embedding pipeline",
      "path": "src/local_text_embedding/pipeline.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create src/local_text_embedding/pipeline.py",
      "mentor": [
        "Create the empty src/local_text_embedding/pipeline.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible."
      ],
      "check": "Why create src/local_text_embedding/pipeline.py before its first edit?",
      "links": [],
      "command": "touch src/local_text_embedding/pipeline.py",
      "output": "Expected: empty src/local_text_embedding/pipeline.py created.",
      "focus": null,
      "eventId": "file:src/local_text_embedding/pipeline.py"
    },
    {
      "id": 36,
      "title": "Import the protocol and reusable record contract",
      "phase": "Connect the reusable embedding pipeline",
      "path": "src/local_text_embedding/pipeline.py",
      "snapshot": "from typing import Protocol\n\nfrom document_chunker.chunk import Chunk\n\nfrom .records import EmbeddedChunk, Embedding, Hit\nfrom .similarity import rank\n",
      "highlight": [
        [
          1,
          6
        ]
      ],
      "goal": "Import the protocol and reusable record contract",
      "mentor": [
        "Both the fixed fixture and real neural model need the same interface. Import the records, actual chunk type and rank function so the pipeline can work with either encoder."
      ],
      "check": "Why not implement the ranking algorithm separately for each encoder?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:36"
    },
    {
      "id": 37,
      "title": "Define the encoder protocol",
      "phase": "Connect the reusable embedding pipeline",
      "path": "src/local_text_embedding/pipeline.py",
      "snapshot": "from typing import Protocol\n\nfrom document_chunker.chunk import Chunk\n\nfrom .records import EmbeddedChunk, Embedding, Hit\nfrom .similarity import rank\n\n\nclass Encoder(Protocol):\n    model_id: str\n\n    def encode(self, text: str, *, query: bool = False) -> Embedding: ...\n",
      "highlight": [
        [
          9,
          12
        ]
      ],
      "goal": "Define the encoder protocol",
      "mentor": [
        "A protocol describes the operations an encoder must provide without forcing a particular implementation. Require a shared model identity and an encode method that returns a validated vector."
      ],
      "check": "What methods and fields does the Encoder protocol require?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:37"
    },
    {
      "id": 38,
      "title": "Embed original chunks and verify encoder identity",
      "phase": "Connect the reusable embedding pipeline",
      "path": "src/local_text_embedding/pipeline.py",
      "snapshot": "from typing import Protocol\n\nfrom document_chunker.chunk import Chunk\n\nfrom .records import EmbeddedChunk, Embedding, Hit\nfrom .similarity import rank\n\n\nclass Encoder(Protocol):\n    model_id: str\n\n    def encode(self, text: str, *, query: bool = False) -> Embedding: ...\n\n\ndef embed_chunks(chunks: list[Chunk], encoder: Encoder) -> list[EmbeddedChunk]:\n    records = []\n    for chunk in chunks:\n        embedding = encoder.encode(chunk.text)\n        if embedding.model_id != encoder.model_id:\n            raise ValueError(\"Passage encoder returned a different identity.\")\n        records.append(EmbeddedChunk(chunk, embedding))\n    return records\n",
      "highlight": [
        [
          15,
          22
        ]
      ],
      "goal": "Embed original chunks and verify encoder identity",
      "mentor": [
        "Loop over real chunks without changing their provenance. Check the identity returned by every embedding call and pair the vector with its original chunk for later retrieval."
      ],
      "check": "Why check the identity on every encoded passage?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:38"
    },
    {
      "id": 39,
      "title": "Encode the query and rank with the same encoder",
      "phase": "Connect the reusable embedding pipeline",
      "path": "src/local_text_embedding/pipeline.py",
      "snapshot": "from typing import Protocol\n\nfrom document_chunker.chunk import Chunk\n\nfrom .records import EmbeddedChunk, Embedding, Hit\nfrom .similarity import rank\n\n\nclass Encoder(Protocol):\n    model_id: str\n\n    def encode(self, text: str, *, query: bool = False) -> Embedding: ...\n\n\ndef embed_chunks(chunks: list[Chunk], encoder: Encoder) -> list[EmbeddedChunk]:\n    records = []\n    for chunk in chunks:\n        embedding = encoder.encode(chunk.text)\n        if embedding.model_id != encoder.model_id:\n            raise ValueError(\"Passage encoder returned a different identity.\")\n        records.append(EmbeddedChunk(chunk, embedding))\n    return records\n\n\ndef search(query: str, chunks: list[Chunk], encoder: Encoder) -> tuple[Embedding, list[Hit]]:\n    if not query.strip():\n        raise ValueError(\"Query must not be empty.\")\n    vector = encoder.encode(query, query=True)\n    if vector.model_id != encoder.model_id:\n        raise ValueError(\"Query encoder returned a different identity.\")\n    return vector, rank(vector, embed_chunks(chunks, encoder))\n",
      "highlight": [
        [
          25,
          31
        ]
      ],
      "goal": "Encode the query and rank with the same encoder",
      "mentor": [
        "The passage pipeline now returns reusable typed objects. Validate the query text, request its query-role vector, check identity and rank passages generated by that exact same encoder."
      ],
      "check": "Why encode the query and passages using the same selected model?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:39"
    },
    {
      "id": 40,
      "title": "Create src/local_text_embedding/bge.py",
      "phase": "Run the local BGE model",
      "path": "src/local_text_embedding/bge.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create src/local_text_embedding/bge.py",
      "mentor": [
        "Create the empty src/local_text_embedding/bge.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible."
      ],
      "check": "Why create src/local_text_embedding/bge.py before its first edit?",
      "links": [],
      "command": "touch src/local_text_embedding/bge.py",
      "output": "Expected: empty src/local_text_embedding/bge.py created.",
      "focus": null,
      "eventId": "file:src/local_text_embedding/bge.py"
    },
    {
      "id": 41,
      "title": "Import the local neural runtime and tokenizer",
      "phase": "Run the local BGE model",
      "path": "src/local_text_embedding/bge.py",
      "snapshot": "import hashlib\nfrom pathlib import Path\n\nimport numpy as np\nimport onnxruntime as ort\nfrom tokenizers import Tokenizer\n\nfrom .records import Embedding\nfrom .similarity import unit\n",
      "highlight": [
        [
          1,
          9
        ]
      ],
      "goal": "Import the local neural runtime and tokenizer",
      "mentor": [
        "The geometry fixture has established the contract. Use ONNX Runtime for the published BGE network, NumPy for model input arrays, and its exact tokenizer for token IDs."
      ],
      "check": "Does the real adapter send text to Hugging Face during inference?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:41"
    },
    {
      "id": 42,
      "title": "Pin model revision, retrieval policy and dimensions",
      "phase": "Run the local BGE model",
      "path": "src/local_text_embedding/bge.py",
      "snapshot": "import hashlib\nfrom pathlib import Path\n\nimport numpy as np\nimport onnxruntime as ort\nfrom tokenizers import Tokenizer\n\nfrom .records import Embedding\nfrom .similarity import unit\n\nREPO = \"BAAI/bge-small-en-v1.5\"\nREVISION = \"5c38ec7c405ec4b44b94cc5a9bb96e735b38267a\"\nMODEL_ID = f\"{REPO}@{REVISION}:cls-l2-query-prefix-v1\"\nPREFIX = \"Represent this sentence for searching relevant passages: \"\nMAX_TOKENS = 512\nDIMENSIONS = 384\n",
      "highlight": [
        [
          11,
          16
        ]
      ],
      "goal": "Pin model revision, retrieval policy and dimensions",
      "mentor": [
        "Select a published English retrieval model and pin its exact revision. Use the documented retrieval query prefix, maximum input length and 384-dimensional output rather than guessing model behavior."
      ],
      "check": "Why store the model revision and encoding policy in its identity?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:42"
    },
    {
      "id": 43,
      "title": "Pin the two exact model artifact hashes",
      "phase": "Run the local BGE model",
      "path": "src/local_text_embedding/bge.py",
      "snapshot": "import hashlib\nfrom pathlib import Path\n\nimport numpy as np\nimport onnxruntime as ort\nfrom tokenizers import Tokenizer\n\nfrom .records import Embedding\nfrom .similarity import unit\n\nREPO = \"BAAI/bge-small-en-v1.5\"\nREVISION = \"5c38ec7c405ec4b44b94cc5a9bb96e735b38267a\"\nMODEL_ID = f\"{REPO}@{REVISION}:cls-l2-query-prefix-v1\"\nPREFIX = \"Represent this sentence for searching relevant passages: \"\nMAX_TOKENS = 512\nDIMENSIONS = 384\nFILES = {\n    \"tokenizer.json\": \"d241a60d5e8f04cc1b2b3e9ef7a4921b27bf526d9f6050ab90f9267a1f9e5c66\",\n    \"model.onnx\": \"828e1496d7fabb79cfa4dcd84fa38625c0d3d21da474a00f08db0f559940cf35\",\n}\n",
      "highlight": [
        [
          17,
          20
        ]
      ],
      "goal": "Pin the two exact model artifact hashes",
      "mentor": [
        "The model and tokenizer are downloaded as separate local artifacts. Record their SHA-256 digests so the runtime can validate the exact files before any inference takes place."
      ],
      "check": "What does a matching SHA-256 digest establish?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:43"
    },
    {
      "id": 44,
      "title": "Verify model files before loading them",
      "phase": "Run the local BGE model",
      "path": "src/local_text_embedding/bge.py",
      "snapshot": "import hashlib\nfrom pathlib import Path\n\nimport numpy as np\nimport onnxruntime as ort\nfrom tokenizers import Tokenizer\n\nfrom .records import Embedding\nfrom .similarity import unit\n\nREPO = \"BAAI/bge-small-en-v1.5\"\nREVISION = \"5c38ec7c405ec4b44b94cc5a9bb96e735b38267a\"\nMODEL_ID = f\"{REPO}@{REVISION}:cls-l2-query-prefix-v1\"\nPREFIX = \"Represent this sentence for searching relevant passages: \"\nMAX_TOKENS = 512\nDIMENSIONS = 384\nFILES = {\n    \"tokenizer.json\": \"d241a60d5e8f04cc1b2b3e9ef7a4921b27bf526d9f6050ab90f9267a1f9e5c66\",\n    \"model.onnx\": \"828e1496d7fabb79cfa4dcd84fa38625c0d3d21da474a00f08db0f559940cf35\",\n}\n\n\ndef verify_model(folder: Path) -> None:\n    for name, expected in FILES.items():\n        with (folder / name).open(\"rb\") as handle:\n            actual = hashlib.file_digest(handle, \"sha256\").hexdigest()\n        if actual != expected:\n            raise ValueError(f\"Model artifact checksum mismatch: {name}\")\n",
      "highlight": [
        [
          23,
          28
        ]
      ],
      "goal": "Verify model files before loading them",
      "mentor": [
        "Read each local model artifact as binary data and compute its SHA-256 digest. Reject a mismatch before handing the files to the tokenizer or local inference runtime."
      ],
      "check": "What happens if the model file is modified after downloading?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:44"
    },
    {
      "id": 45,
      "title": "Initialize the verified tokenizer without hidden truncation",
      "phase": "Run the local BGE model",
      "path": "src/local_text_embedding/bge.py",
      "snapshot": "import hashlib\nfrom pathlib import Path\n\nimport numpy as np\nimport onnxruntime as ort\nfrom tokenizers import Tokenizer\n\nfrom .records import Embedding\nfrom .similarity import unit\n\nREPO = \"BAAI/bge-small-en-v1.5\"\nREVISION = \"5c38ec7c405ec4b44b94cc5a9bb96e735b38267a\"\nMODEL_ID = f\"{REPO}@{REVISION}:cls-l2-query-prefix-v1\"\nPREFIX = \"Represent this sentence for searching relevant passages: \"\nMAX_TOKENS = 512\nDIMENSIONS = 384\nFILES = {\n    \"tokenizer.json\": \"d241a60d5e8f04cc1b2b3e9ef7a4921b27bf526d9f6050ab90f9267a1f9e5c66\",\n    \"model.onnx\": \"828e1496d7fabb79cfa4dcd84fa38625c0d3d21da474a00f08db0f559940cf35\",\n}\n\n\ndef verify_model(folder: Path) -> None:\n    for name, expected in FILES.items():\n        with (folder / name).open(\"rb\") as handle:\n            actual = hashlib.file_digest(handle, \"sha256\").hexdigest()\n        if actual != expected:\n            raise ValueError(f\"Model artifact checksum mismatch: {name}\")\n\n\nclass BgeEncoder:\n    model_id = MODEL_ID\n\n    def __init__(self, folder: Path):\n        verify_model(folder)\n        self.tokenizer = Tokenizer.from_file(str(folder / \"tokenizer.json\"))\n        self.tokenizer.no_padding()\n        self.tokenizer.no_truncation()\n",
      "highlight": [
        [
          31,
          38
        ]
      ],
      "goal": "Initialize the verified tokenizer without hidden truncation",
      "mentor": [
        "Create the real encoder using its pinned model identity. Load the tokenizer only after verifying files, and disable automatic padding and truncation so input limits can be checked explicitly."
      ],
      "check": "Why disable automatic tokenizer truncation?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:45"
    },
    {
      "id": 46,
      "title": "Create an ONNX CPU inference session",
      "phase": "Run the local BGE model",
      "path": "src/local_text_embedding/bge.py",
      "snapshot": "import hashlib\nfrom pathlib import Path\n\nimport numpy as np\nimport onnxruntime as ort\nfrom tokenizers import Tokenizer\n\nfrom .records import Embedding\nfrom .similarity import unit\n\nREPO = \"BAAI/bge-small-en-v1.5\"\nREVISION = \"5c38ec7c405ec4b44b94cc5a9bb96e735b38267a\"\nMODEL_ID = f\"{REPO}@{REVISION}:cls-l2-query-prefix-v1\"\nPREFIX = \"Represent this sentence for searching relevant passages: \"\nMAX_TOKENS = 512\nDIMENSIONS = 384\nFILES = {\n    \"tokenizer.json\": \"d241a60d5e8f04cc1b2b3e9ef7a4921b27bf526d9f6050ab90f9267a1f9e5c66\",\n    \"model.onnx\": \"828e1496d7fabb79cfa4dcd84fa38625c0d3d21da474a00f08db0f559940cf35\",\n}\n\n\ndef verify_model(folder: Path) -> None:\n    for name, expected in FILES.items():\n        with (folder / name).open(\"rb\") as handle:\n            actual = hashlib.file_digest(handle, \"sha256\").hexdigest()\n        if actual != expected:\n            raise ValueError(f\"Model artifact checksum mismatch: {name}\")\n\n\nclass BgeEncoder:\n    model_id = MODEL_ID\n\n    def __init__(self, folder: Path):\n        verify_model(folder)\n        self.tokenizer = Tokenizer.from_file(str(folder / \"tokenizer.json\"))\n        self.tokenizer.no_padding()\n        self.tokenizer.no_truncation()\n        options = ort.SessionOptions()\n        options.intra_op_num_threads = 2\n        self.session = ort.InferenceSession(\n            str(folder / \"model.onnx\"), sess_options=options,\n            providers=[\"CPUExecutionProvider\"],\n        )\n",
      "highlight": [
        [
          39,
          44
        ]
      ],
      "goal": "Create an ONNX CPU inference session",
      "mentor": [
        "The tokenizer is ready. Configure a small CPU thread count and initialize the local inference session with the verified model file, explicitly selecting the CPU execution provider."
      ],
      "check": "Which execution provider runs the model here?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:46"
    },
    {
      "id": 47,
      "title": "Encode query and passage text and enforce model limits",
      "phase": "Run the local BGE model",
      "path": "src/local_text_embedding/bge.py",
      "snapshot": "import hashlib\nfrom pathlib import Path\n\nimport numpy as np\nimport onnxruntime as ort\nfrom tokenizers import Tokenizer\n\nfrom .records import Embedding\nfrom .similarity import unit\n\nREPO = \"BAAI/bge-small-en-v1.5\"\nREVISION = \"5c38ec7c405ec4b44b94cc5a9bb96e735b38267a\"\nMODEL_ID = f\"{REPO}@{REVISION}:cls-l2-query-prefix-v1\"\nPREFIX = \"Represent this sentence for searching relevant passages: \"\nMAX_TOKENS = 512\nDIMENSIONS = 384\nFILES = {\n    \"tokenizer.json\": \"d241a60d5e8f04cc1b2b3e9ef7a4921b27bf526d9f6050ab90f9267a1f9e5c66\",\n    \"model.onnx\": \"828e1496d7fabb79cfa4dcd84fa38625c0d3d21da474a00f08db0f559940cf35\",\n}\n\n\ndef verify_model(folder: Path) -> None:\n    for name, expected in FILES.items():\n        with (folder / name).open(\"rb\") as handle:\n            actual = hashlib.file_digest(handle, \"sha256\").hexdigest()\n        if actual != expected:\n            raise ValueError(f\"Model artifact checksum mismatch: {name}\")\n\n\nclass BgeEncoder:\n    model_id = MODEL_ID\n\n    def __init__(self, folder: Path):\n        verify_model(folder)\n        self.tokenizer = Tokenizer.from_file(str(folder / \"tokenizer.json\"))\n        self.tokenizer.no_padding()\n        self.tokenizer.no_truncation()\n        options = ort.SessionOptions()\n        options.intra_op_num_threads = 2\n        self.session = ort.InferenceSession(\n            str(folder / \"model.onnx\"), sess_options=options,\n            providers=[\"CPUExecutionProvider\"],\n        )\n\n    def encode(self, text: str, *, query: bool = False) -> Embedding:\n        if not text.strip():\n            raise ValueError(\"Text must not be empty.\")\n        encoded = self.tokenizer.encode(PREFIX + text if query else text)\n        if len(encoded.ids) > MAX_TOKENS:\n            raise ValueError(\"Input exceeds BGE's 512-token limit; re-chunk before encoding.\")\n",
      "highlight": [
        [
          46,
          51
        ]
      ],
      "goal": "Encode query and passage text and enforce model limits",
      "mentor": [
        "Reject blank strings before tokenization. Apply the model-specific retrieval instruction only to query input, then verify the true BGE token length including special tokens and any prefix."
      ],
      "check": "Are D02-M03 cl100k token counts the same as BGE token counts?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:47"
    },
    {
      "id": 48,
      "title": "Build the actual integer input tensors",
      "phase": "Run the local BGE model",
      "path": "src/local_text_embedding/bge.py",
      "snapshot": "import hashlib\nfrom pathlib import Path\n\nimport numpy as np\nimport onnxruntime as ort\nfrom tokenizers import Tokenizer\n\nfrom .records import Embedding\nfrom .similarity import unit\n\nREPO = \"BAAI/bge-small-en-v1.5\"\nREVISION = \"5c38ec7c405ec4b44b94cc5a9bb96e735b38267a\"\nMODEL_ID = f\"{REPO}@{REVISION}:cls-l2-query-prefix-v1\"\nPREFIX = \"Represent this sentence for searching relevant passages: \"\nMAX_TOKENS = 512\nDIMENSIONS = 384\nFILES = {\n    \"tokenizer.json\": \"d241a60d5e8f04cc1b2b3e9ef7a4921b27bf526d9f6050ab90f9267a1f9e5c66\",\n    \"model.onnx\": \"828e1496d7fabb79cfa4dcd84fa38625c0d3d21da474a00f08db0f559940cf35\",\n}\n\n\ndef verify_model(folder: Path) -> None:\n    for name, expected in FILES.items():\n        with (folder / name).open(\"rb\") as handle:\n            actual = hashlib.file_digest(handle, \"sha256\").hexdigest()\n        if actual != expected:\n            raise ValueError(f\"Model artifact checksum mismatch: {name}\")\n\n\nclass BgeEncoder:\n    model_id = MODEL_ID\n\n    def __init__(self, folder: Path):\n        verify_model(folder)\n        self.tokenizer = Tokenizer.from_file(str(folder / \"tokenizer.json\"))\n        self.tokenizer.no_padding()\n        self.tokenizer.no_truncation()\n        options = ort.SessionOptions()\n        options.intra_op_num_threads = 2\n        self.session = ort.InferenceSession(\n            str(folder / \"model.onnx\"), sess_options=options,\n            providers=[\"CPUExecutionProvider\"],\n        )\n\n    def encode(self, text: str, *, query: bool = False) -> Embedding:\n        if not text.strip():\n            raise ValueError(\"Text must not be empty.\")\n        encoded = self.tokenizer.encode(PREFIX + text if query else text)\n        if len(encoded.ids) > MAX_TOKENS:\n            raise ValueError(\"Input exceeds BGE's 512-token limit; re-chunk before encoding.\")\n        feed = {\n            \"input_ids\": np.array([encoded.ids], dtype=np.int64),\n            \"attention_mask\": np.array([encoded.attention_mask], dtype=np.int64),\n            \"token_type_ids\": np.array([encoded.type_ids], dtype=np.int64),\n        }\n",
      "highlight": [
        [
          52,
          56
        ]
      ],
      "goal": "Build the actual integer input tensors",
      "mentor": [
        "The tokenizer produced model token IDs, attention masks and segment IDs. Wrap each sequence in a batch dimension and use 64-bit integers matching the verified ONNX input signatures."
      ],
      "check": "What does the attention mask tell the model?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:48"
    },
    {
      "id": 49,
      "title": "Execute local inference and extract the normalized CLS vector",
      "phase": "Run the local BGE model",
      "path": "src/local_text_embedding/bge.py",
      "snapshot": "import hashlib\nfrom pathlib import Path\n\nimport numpy as np\nimport onnxruntime as ort\nfrom tokenizers import Tokenizer\n\nfrom .records import Embedding\nfrom .similarity import unit\n\nREPO = \"BAAI/bge-small-en-v1.5\"\nREVISION = \"5c38ec7c405ec4b44b94cc5a9bb96e735b38267a\"\nMODEL_ID = f\"{REPO}@{REVISION}:cls-l2-query-prefix-v1\"\nPREFIX = \"Represent this sentence for searching relevant passages: \"\nMAX_TOKENS = 512\nDIMENSIONS = 384\nFILES = {\n    \"tokenizer.json\": \"d241a60d5e8f04cc1b2b3e9ef7a4921b27bf526d9f6050ab90f9267a1f9e5c66\",\n    \"model.onnx\": \"828e1496d7fabb79cfa4dcd84fa38625c0d3d21da474a00f08db0f559940cf35\",\n}\n\n\ndef verify_model(folder: Path) -> None:\n    for name, expected in FILES.items():\n        with (folder / name).open(\"rb\") as handle:\n            actual = hashlib.file_digest(handle, \"sha256\").hexdigest()\n        if actual != expected:\n            raise ValueError(f\"Model artifact checksum mismatch: {name}\")\n\n\nclass BgeEncoder:\n    model_id = MODEL_ID\n\n    def __init__(self, folder: Path):\n        verify_model(folder)\n        self.tokenizer = Tokenizer.from_file(str(folder / \"tokenizer.json\"))\n        self.tokenizer.no_padding()\n        self.tokenizer.no_truncation()\n        options = ort.SessionOptions()\n        options.intra_op_num_threads = 2\n        self.session = ort.InferenceSession(\n            str(folder / \"model.onnx\"), sess_options=options,\n            providers=[\"CPUExecutionProvider\"],\n        )\n\n    def encode(self, text: str, *, query: bool = False) -> Embedding:\n        if not text.strip():\n            raise ValueError(\"Text must not be empty.\")\n        encoded = self.tokenizer.encode(PREFIX + text if query else text)\n        if len(encoded.ids) > MAX_TOKENS:\n            raise ValueError(\"Input exceeds BGE's 512-token limit; re-chunk before encoding.\")\n        feed = {\n            \"input_ids\": np.array([encoded.ids], dtype=np.int64),\n            \"attention_mask\": np.array([encoded.attention_mask], dtype=np.int64),\n            \"token_type_ids\": np.array([encoded.type_ids], dtype=np.int64),\n        }\n        hidden = self.session.run([\"last_hidden_state\"], feed)[0]\n        if hidden.shape != (1, len(encoded.ids), DIMENSIONS):\n            raise ValueError(\"Unexpected BGE hidden-state shape.\")\n        values = tuple(float(value) for value in hidden[0, 0, :])\n        return Embedding(self.model_id, unit(values))\n",
      "highlight": [
        [
          57,
          61
        ]
      ],
      "goal": "Execute local inference and extract the normalized CLS vector",
      "mentor": [
        "Run the network to obtain its last hidden state, then verify the expected batch, sequence and dimension shape. Select the first token vector and normalize it for cosine comparisons."
      ],
      "check": "Which hidden-state vector does this BGE model use for sentence embeddings?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:49"
    },
    {
      "id": 50,
      "title": "Create src/local_text_embedding/cli.py",
      "phase": "Run the local BGE model",
      "path": "src/local_text_embedding/cli.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create src/local_text_embedding/cli.py",
      "mentor": [
        "Create the empty src/local_text_embedding/cli.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible."
      ],
      "check": "Why create src/local_text_embedding/cli.py before its first edit?",
      "links": [],
      "command": "touch src/local_text_embedding/cli.py",
      "output": "Expected: empty src/local_text_embedding/cli.py created.",
      "focus": null,
      "eventId": "file:src/local_text_embedding/cli.py"
    },
    {
      "id": 51,
      "title": "Import command parsing and both encoder modes",
      "phase": "Run the local BGE model",
      "path": "src/local_text_embedding/cli.py",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom pathlib import Path\n\nfrom document_chunker.chunk import Chunk\n\nfrom .bge import BgeEncoder\nfrom .fixture import FixtureEncoder, QUERY, sample_chunks\nfrom .pipeline import search\n",
      "highlight": [
        [
          1,
          10
        ]
      ],
      "goal": "Import command parsing and both encoder modes",
      "mentor": [
        "The fixed and real encoders now share one tested contract. Add a CLI that selects either mode and uses the same scoring pipeline with genuine prior chunk records."
      ],
      "check": "Which two modes will the CLI expose?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:51"
    },
    {
      "id": 52,
      "title": "Declare exclusive encoder choices and optional source input",
      "phase": "Run the local BGE model",
      "path": "src/local_text_embedding/cli.py",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom pathlib import Path\n\nfrom document_chunker.chunk import Chunk\n\nfrom .bge import BgeEncoder\nfrom .fixture import FixtureEncoder, QUERY, sample_chunks\nfrom .pipeline import search\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Rank text chunks by local cosine similarity.\")\n    mode = parser.add_mutually_exclusive_group(required=True)\n    mode.add_argument(\"--fixture\", action=\"store_true\")\n    mode.add_argument(\"--model-dir\", type=Path)\n    parser.add_argument(\"--chunks\", type=Path)\n    parser.add_argument(\"--query\", default=QUERY)\n    args = parser.parse_args()\n",
      "highlight": [
        [
          13,
          20
        ]
      ],
      "goal": "Declare exclusive encoder choices and optional source input",
      "mentor": [
        "Require the user to select one encoder mode, then allow a custom JSON Lines chunk file and query. The built-in sample defaults to the familiar database lookup example."
      ],
      "check": "Why make --fixture and --model-dir mutually exclusive?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:52"
    },
    {
      "id": 53,
      "title": "Load source chunks or generate the known sample",
      "phase": "Run the local BGE model",
      "path": "src/local_text_embedding/cli.py",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom pathlib import Path\n\nfrom document_chunker.chunk import Chunk\n\nfrom .bge import BgeEncoder\nfrom .fixture import FixtureEncoder, QUERY, sample_chunks\nfrom .pipeline import search\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Rank text chunks by local cosine similarity.\")\n    mode = parser.add_mutually_exclusive_group(required=True)\n    mode.add_argument(\"--fixture\", action=\"store_true\")\n    mode.add_argument(\"--model-dir\", type=Path)\n    parser.add_argument(\"--chunks\", type=Path)\n    parser.add_argument(\"--query\", default=QUERY)\n    args = parser.parse_args()\n    try:\n        if args.chunks and args.fixture:\n            raise ValueError(\"Custom chunks require the real model.\")\n        if args.chunks:\n            chunks = [Chunk(**json.loads(line)) for line in\n                      args.chunks.read_text(encoding=\"utf-8\").splitlines()]\n        else:\n            chunks = sample_chunks()\n",
      "highlight": [
        [
          21,
          28
        ]
      ],
      "goal": "Load source chunks or generate the known sample",
      "mentor": [
        "Read existing chunk JSONL into the original Chunk type when supplied. Refuse arbitrary chunk input in fixture mode, because the mock encoder is only defined for fixed examples."
      ],
      "check": "What contract must a custom chunk file follow?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:53"
    },
    {
      "id": 54,
      "title": "Select the encoder, run the pipeline and report identity",
      "phase": "Run the local BGE model",
      "path": "src/local_text_embedding/cli.py",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom pathlib import Path\n\nfrom document_chunker.chunk import Chunk\n\nfrom .bge import BgeEncoder\nfrom .fixture import FixtureEncoder, QUERY, sample_chunks\nfrom .pipeline import search\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Rank text chunks by local cosine similarity.\")\n    mode = parser.add_mutually_exclusive_group(required=True)\n    mode.add_argument(\"--fixture\", action=\"store_true\")\n    mode.add_argument(\"--model-dir\", type=Path)\n    parser.add_argument(\"--chunks\", type=Path)\n    parser.add_argument(\"--query\", default=QUERY)\n    args = parser.parse_args()\n    try:\n        if args.chunks and args.fixture:\n            raise ValueError(\"Custom chunks require the real model.\")\n        if args.chunks:\n            chunks = [Chunk(**json.loads(line)) for line in\n                      args.chunks.read_text(encoding=\"utf-8\").splitlines()]\n        else:\n            chunks = sample_chunks()\n        encoder = FixtureEncoder() if args.fixture else BgeEncoder(args.model_dir)\n        query, hits = search(args.query, chunks, encoder)\n    except (ValueError, TypeError, OSError) as exc:\n        print(f\"Error: {exc}\", file=sys.stderr)\n        return 1\n    print(f\"Model: {query.model_id}\")\n    print(f\"Dimensions: {query.dimensions}\")\n    print(f\"Query: {args.query}\")\n",
      "highlight": [
        [
          29,
          36
        ]
      ],
      "goal": "Select the encoder, run the pipeline and report identity",
      "mentor": [
        "Instantiate the selected encoder and use the common search function for both modes. On bad input report a nonzero failure status; otherwise show the actual model and vector dimension."
      ],
      "check": "What tells the learner whether real or fixture vectors were used?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:54"
    },
    {
      "id": 55,
      "title": "Display ranked source evidence and similarity scores",
      "phase": "Run the local BGE model",
      "path": "src/local_text_embedding/cli.py",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom pathlib import Path\n\nfrom document_chunker.chunk import Chunk\n\nfrom .bge import BgeEncoder\nfrom .fixture import FixtureEncoder, QUERY, sample_chunks\nfrom .pipeline import search\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Rank text chunks by local cosine similarity.\")\n    mode = parser.add_mutually_exclusive_group(required=True)\n    mode.add_argument(\"--fixture\", action=\"store_true\")\n    mode.add_argument(\"--model-dir\", type=Path)\n    parser.add_argument(\"--chunks\", type=Path)\n    parser.add_argument(\"--query\", default=QUERY)\n    args = parser.parse_args()\n    try:\n        if args.chunks and args.fixture:\n            raise ValueError(\"Custom chunks require the real model.\")\n        if args.chunks:\n            chunks = [Chunk(**json.loads(line)) for line in\n                      args.chunks.read_text(encoding=\"utf-8\").splitlines()]\n        else:\n            chunks = sample_chunks()\n        encoder = FixtureEncoder() if args.fixture else BgeEncoder(args.model_dir)\n        query, hits = search(args.query, chunks, encoder)\n    except (ValueError, TypeError, OSError) as exc:\n        print(f\"Error: {exc}\", file=sys.stderr)\n        return 1\n    print(f\"Model: {query.model_id}\")\n    print(f\"Dimensions: {query.dimensions}\")\n    print(f\"Query: {args.query}\")\n    for number, hit in enumerate(hits, 1):\n        chunk = hit.item.chunk\n        print(f\"{number}. {hit.score:.4f} {chunk.file} p.{chunk.page} | {chunk.text}\")\n    return 0\n",
      "highlight": [
        [
          37,
          40
        ]
      ],
      "goal": "Display ranked source evidence and similarity scores",
      "mentor": [
        "The search pipeline returned ranked hits with source chunks intact. Print one line per passage containing its rank, cosine score, original physical page and exact snippet of text."
      ],
      "check": "Does a score of 0.7857 mean 78.57 percent confidence?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:55"
    },
    {
      "id": 56,
      "title": "Enable direct module execution",
      "phase": "Run the local BGE model",
      "path": "src/local_text_embedding/cli.py",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom pathlib import Path\n\nfrom document_chunker.chunk import Chunk\n\nfrom .bge import BgeEncoder\nfrom .fixture import FixtureEncoder, QUERY, sample_chunks\nfrom .pipeline import search\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Rank text chunks by local cosine similarity.\")\n    mode = parser.add_mutually_exclusive_group(required=True)\n    mode.add_argument(\"--fixture\", action=\"store_true\")\n    mode.add_argument(\"--model-dir\", type=Path)\n    parser.add_argument(\"--chunks\", type=Path)\n    parser.add_argument(\"--query\", default=QUERY)\n    args = parser.parse_args()\n    try:\n        if args.chunks and args.fixture:\n            raise ValueError(\"Custom chunks require the real model.\")\n        if args.chunks:\n            chunks = [Chunk(**json.loads(line)) for line in\n                      args.chunks.read_text(encoding=\"utf-8\").splitlines()]\n        else:\n            chunks = sample_chunks()\n        encoder = FixtureEncoder() if args.fixture else BgeEncoder(args.model_dir)\n        query, hits = search(args.query, chunks, encoder)\n    except (ValueError, TypeError, OSError) as exc:\n        print(f\"Error: {exc}\", file=sys.stderr)\n        return 1\n    print(f\"Model: {query.model_id}\")\n    print(f\"Dimensions: {query.dimensions}\")\n    print(f\"Query: {args.query}\")\n    for number, hit in enumerate(hits, 1):\n        chunk = hit.item.chunk\n        print(f\"{number}. {hit.score:.4f} {chunk.file} p.{chunk.page} | {chunk.text}\")\n    return 0\n\n\nif __name__ == \"__main__\":\n    raise SystemExit(main())\n",
      "highlight": [
        [
          43,
          44
        ]
      ],
      "goal": "Enable direct module execution",
      "mentor": [
        "The installed command already resolves to main. Make the file directly executable as a Python module too, using its returned success or failure value as the process exit status."
      ],
      "check": "What is the purpose of the module guard?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:56"
    },
    {
      "id": 57,
      "title": "Inspect the versioned source tree",
      "phase": "Run the local BGE model",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the versioned source tree",
      "mentor": [
        "Review the actual separate source modules before running the examples. The tree now includes vector records, cosine similarity, a fixture, pipeline, real model adapter and CLI."
      ],
      "check": "Why inspect the source paths?",
      "links": [],
      "command": "find src -type f",
      "output": "Expected: authored embedding modules plus any generated cache files.",
      "focus": null,
      "eventId": "step:57"
    },
    {
      "id": 58,
      "title": "Run the hand-computable three-dimensional fixture",
      "phase": "Run the local BGE model",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Run the hand-computable three-dimensional fixture",
      "mentor": [
        "Execute the first end-to-end ranking without model weights. Verify that the aligned example scores one, the related vector scores point eight and the orthogonal passage scores zero."
      ],
      "check": "What is the cosine of query (3,4,0) and matching vector (6,8,0)?",
      "links": [],
      "command": "uv run --locked text-embedding --fixture",
      "output": "Model: fixture:geometry-v1\nDimensions: 3\nQuery: fast database lookups\n1. 1.0000 demo.pdf p.1 | A database index lets a query locate matching records quickly without scanning each row.\n2. 0.8000 demo.pdf p.2 | Database administrators schedule nightly backups and check storage capacity.\n3. 0.0000 demo.pdf p.3 | A green parrot feeds on berries in a tropical forest.",
      "focus": null,
      "eventId": "step:58"
    },
    {
      "id": 59,
      "title": "Demonstrate an unknown fixture query",
      "phase": "Run the local BGE model",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Demonstrate an unknown fixture query",
      "mentor": [
        "Prove that the fixed-vector encoder cannot work like a general language model. An unknown query must fail explicitly rather than produce a convincing but invented similarity score."
      ],
      "check": "What does the error prove about fixture scope?",
      "links": [],
      "command": "uv run --locked text-embedding --fixture --query unknown",
      "output": "Error: Fixture supports only the known sample inputs.",
      "focus": null,
      "eventId": "step:59"
    },
    {
      "id": 60,
      "title": "Create scripts/download-model.sh",
      "phase": "Run the local BGE model",
      "path": "scripts/download-model.sh",
      "snapshot": "",
      "highlight": [],
      "goal": "Create scripts/download-model.sh",
      "mentor": [
        "Create the empty scripts/download-model.sh file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible."
      ],
      "check": "Why create scripts/download-model.sh before its first edit?",
      "links": [],
      "command": "touch scripts/download-model.sh",
      "output": "Expected: empty scripts/download-model.sh created.",
      "focus": null,
      "eventId": "file:scripts/download-model.sh"
    },
    {
      "id": 61,
      "title": "Download the pinned public model into a temporary directory",
      "phase": "Run the local BGE model",
      "path": "scripts/download-model.sh",
      "snapshot": "#!/usr/bin/env bash\nset -euo pipefail\nbase=\"https://huggingface.co/BAAI/bge-small-en-v1.5/resolve/5c38ec7c405ec4b44b94cc5a9bb96e735b38267a\"\nmkdir -p model\ntmp=\"$(mktemp -d)\"\ntrap 'rm -rf \"$tmp\"' EXIT\ncurl -fLsS --retry 2 \"$base/tokenizer.json\" -o \"$tmp/tokenizer.json\"\ncurl -fLsS --retry 2 \"$base/onnx/model.onnx\" -o \"$tmp/model.onnx\"\n",
      "highlight": [
        [
          1,
          8
        ]
      ],
      "goal": "Download the pinned public model into a temporary directory",
      "mentor": [
        "Now that known geometry is verified, prepare the real public model files. Use a temporary directory, fail on download errors and retain the revision that our adapter expects."
      ],
      "check": "Why download into a temporary directory first?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:61"
    },
    {
      "id": 62,
      "title": "Verify downloaded bytes before moving the artifacts",
      "phase": "Run the local BGE model",
      "path": "scripts/download-model.sh",
      "snapshot": "#!/usr/bin/env bash\nset -euo pipefail\nbase=\"https://huggingface.co/BAAI/bge-small-en-v1.5/resolve/5c38ec7c405ec4b44b94cc5a9bb96e735b38267a\"\nmkdir -p model\ntmp=\"$(mktemp -d)\"\ntrap 'rm -rf \"$tmp\"' EXIT\ncurl -fLsS --retry 2 \"$base/tokenizer.json\" -o \"$tmp/tokenizer.json\"\ncurl -fLsS --retry 2 \"$base/onnx/model.onnx\" -o \"$tmp/model.onnx\"\n(\n    cd \"$tmp\"\n    printf '%s  %s\\n' \\\n      d241a60d5e8f04cc1b2b3e9ef7a4921b27bf526d9f6050ab90f9267a1f9e5c66 tokenizer.json \\\n      828e1496d7fabb79cfa4dcd84fa38625c0d3d21da474a00f08db0f559940cf35 model.onnx \\\n      | sha256sum --check -\n)\nmv \"$tmp/tokenizer.json\" \"$tmp/model.onnx\" model/\n",
      "highlight": [
        [
          9,
          16
        ]
      ],
      "goal": "Verify downloaded bytes before moving the artifacts",
      "mentor": [
        "Use the same pinned digests as the Python adapter to verify both staged files. Only successful verification permits the two artifacts to enter the final local model directory."
      ],
      "check": "Why verify artifacts during download and again during model initialization?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:62"
    },
    {
      "id": 63,
      "title": "Download the verified BGE-small artifacts",
      "phase": "Run the local BGE model",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Download the verified BGE-small artifacts",
      "mentor": [
        "Download the pinned tokenizer and ONNX weights once, then verify both file hashes. These model artifacts remain local and ignored by Git rather than being committed to the repository."
      ],
      "check": "Are the real model weights part of the GitHub Pages bundle?",
      "links": [],
      "command": "bash scripts/download-model.sh",
      "output": "tokenizer.json: OK\nmodel.onnx: OK",
      "focus": null,
      "eventId": "step:63"
    },
    {
      "id": 64,
      "title": "Inspect both local model artifacts",
      "phase": "Run the local BGE model",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect both local model artifacts",
      "mentor": [
        "Confirm that the verified local tokenizer and neural model are present before inference. The large model is an external artifact, not part of our authored Python source tree."
      ],
      "check": "Why keep model artifacts out of Git?",
      "links": [],
      "command": "ls -lh model",
      "output": "Expected: tokenizer.json (about 695 KiB) and model.onnx (about 127 MiB).",
      "focus": null,
      "eventId": "step:64"
    },
    {
      "id": 65,
      "title": "Run real local 384-dimensional BGE inference",
      "phase": "Run the local BGE model",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Run real local 384-dimensional BGE inference",
      "mentor": [
        "Run the real pinned model on the same query and passages as the fixture. Compare actual semantic scores and verify the database-index paraphrase ranks above related and unrelated text."
      ],
      "check": "How many output dimensions does the real BGE encoder produce?",
      "links": [],
      "command": "uv run --locked text-embedding --model-dir model",
      "output": "Model: BAAI/bge-small-en-v1.5@5c38ec7c405ec4b44b94cc5a9bb96e735b38267a:cls-l2-query-prefix-v1\nDimensions: 384\nQuery: fast database lookups\n1. 0.7857 demo.pdf p.1 | A database index lets a query locate matching records quickly without scanning each row.\n2. 0.6031 demo.pdf p.2 | Database administrators schedule nightly backups and check storage capacity.\n3. 0.3662 demo.pdf p.3 | A green parrot feeds on berries in a tropical forest.",
      "focus": null,
      "eventId": "step:65"
    },
    {
      "id": 66,
      "title": "Generate chunks with the previous installed project",
      "phase": "Run the local BGE model",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Generate chunks with the previous installed project",
      "mentor": [
        "Run the actual D02-M03 command from this environment to generate its long-page fixture output. This will demonstrate that our CLI accepts the unchanged persisted chunk contract."
      ],
      "check": "What is reused in the next command?",
      "links": [],
      "command": "uv run --locked document-chunker --fixture --size 256 --output chunks.jsonl",
      "output": "Pages: 2; chunks: 7\nToken budget: 256; target overlap: 32 (12.5%)\nLargest chunk: 228 tokens\nOutput: chunks.jsonl",
      "focus": null,
      "eventId": "step:66"
    },
    {
      "id": 67,
      "title": "Rank actual prior-project chunks by an evidence query",
      "phase": "Run the local BGE model",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Rank actual prior-project chunks by an evidence query",
      "mentor": [
        "Read the actual previous JSONL output and ask where the emergency recovery key is stored. Preview the header and first ranked result with terminal text shortened for readability."
      ],
      "check": "What proves that this output preserves previous source evidence?",
      "links": [],
      "command": "uv run --locked text-embedding --model-dir model --chunks chunks.jsonl --query \"where is the emergency recovery key stored\" | cut -c1-200 | sed -n '1,4p'",
      "output": "Model: BAAI/bge-small-en-v1.5@5c38ec7c405ec4b44b94cc5a9bb96e735b38267a:cls-l2-query-prefix-v1\nDimensions: 384\nQuery: where is the emergency recovery key stored\n1. 0.7003 demo.pdf p.1 | Section 017 describes a backup check for the laboratory database. The emergency recovery key is stored in the blue cabinet. Section 018 describes a backup check for the labora",
      "focus": null,
      "eventId": "step:67"
    },
    {
      "id": 68,
      "title": "Create tests/test_embedding.py",
      "phase": "Verify geometry and model behavior",
      "path": "tests/test_embedding.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create tests/test_embedding.py",
      "mentor": [
        "Create the empty tests/test_embedding.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible."
      ],
      "check": "Why create tests/test_embedding.py before its first edit?",
      "links": [],
      "command": "touch tests/test_embedding.py",
      "output": "Expected: empty tests/test_embedding.py created.",
      "focus": null,
      "eventId": "file:tests/test_embedding.py"
    },
    {
      "id": 69,
      "title": "Import test tools and the actual embedding functions",
      "phase": "Verify geometry and model behavior",
      "path": "tests/test_embedding.py",
      "snapshot": "import math\nfrom dataclasses import replace\n\nimport pytest\n\nfrom local_text_embedding.bge import verify_model\nfrom local_text_embedding.fixture import FixtureEncoder, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks, search\nfrom local_text_embedding.records import Embedding, EmbeddedChunk\nfrom local_text_embedding.similarity import cosine, rank, unit\n",
      "highlight": [
        [
          1,
          10
        ]
      ],
      "goal": "Import test tools and the actual embedding functions",
      "mentor": [
        "The fixture and real model both ran successfully. Add regression tests that exercise the same mathematical functions, model integrity check and pipeline interfaces instead of duplicating implementation logic."
      ],
      "check": "Why test the production cosine function rather than a second calculation?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:69"
    },
    {
      "id": 70,
      "title": "Build short typed vectors for geometry tests",
      "phase": "Verify geometry and model behavior",
      "path": "tests/test_embedding.py",
      "snapshot": "import math\nfrom dataclasses import replace\n\nimport pytest\n\nfrom local_text_embedding.bge import verify_model\nfrom local_text_embedding.fixture import FixtureEncoder, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks, search\nfrom local_text_embedding.records import Embedding, EmbeddedChunk\nfrom local_text_embedding.similarity import cosine, rank, unit\n\n\ndef vector(*values, model=\"geometry\"):\n    return Embedding(model, values)\n",
      "highlight": [
        [
          13,
          14
        ]
      ],
      "goal": "Build short typed vectors for geometry tests",
      "mentor": [
        "Provide a test helper that accepts numerical coordinates and a model name. It constructs the same validated Embedding class as the actual encoders, making failure cases concise."
      ],
      "check": "How does the helper ensure tests use the real vector contract?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:70"
    },
    {
      "id": 71,
      "title": "Verify hand-calculated norms and cosine scores",
      "phase": "Verify geometry and model behavior",
      "path": "tests/test_embedding.py",
      "snapshot": "import math\nfrom dataclasses import replace\n\nimport pytest\n\nfrom local_text_embedding.bge import verify_model\nfrom local_text_embedding.fixture import FixtureEncoder, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks, search\nfrom local_text_embedding.records import Embedding, EmbeddedChunk\nfrom local_text_embedding.similarity import cosine, rank, unit\n\n\ndef vector(*values, model=\"geometry\"):\n    return Embedding(model, values)\n\n\ndef test_unit_and_hand_calculable_cosine():\n    assert unit((3, 4, 0)) == (0.6, 0.8, 0.0)\n    assert cosine(vector(3, 4, 0), vector(6, 8, 0)) == pytest.approx(1)\n    assert cosine(vector(3, 4, 0), vector(0, 5, 0)) == pytest.approx(0.8)\n    assert cosine(vector(3, 4, 0), vector(0, 0, 1)) == 0\n",
      "highlight": [
        [
          17,
          21
        ]
      ],
      "goal": "Verify hand-calculated norms and cosine scores",
      "mentor": [
        "Check the unit vector of three four zero, then verify parallel, partly aligned and orthogonal vectors. These expected scores are calculated independently using straightforward Euclidean geometry."
      ],
      "check": "Why does vector (3,4,0) become (0.6,0.8,0) after normalization?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:71"
    },
    {
      "id": 72,
      "title": "Check the negative cosine boundary",
      "phase": "Verify geometry and model behavior",
      "path": "tests/test_embedding.py",
      "snapshot": "import math\nfrom dataclasses import replace\n\nimport pytest\n\nfrom local_text_embedding.bge import verify_model\nfrom local_text_embedding.fixture import FixtureEncoder, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks, search\nfrom local_text_embedding.records import Embedding, EmbeddedChunk\nfrom local_text_embedding.similarity import cosine, rank, unit\n\n\ndef vector(*values, model=\"geometry\"):\n    return Embedding(model, values)\n\n\ndef test_unit_and_hand_calculable_cosine():\n    assert unit((3, 4, 0)) == (0.6, 0.8, 0.0)\n    assert cosine(vector(3, 4, 0), vector(6, 8, 0)) == pytest.approx(1)\n    assert cosine(vector(3, 4, 0), vector(0, 5, 0)) == pytest.approx(0.8)\n    assert cosine(vector(3, 4, 0), vector(0, 0, 1)) == 0\n\n\ndef test_opposite_direction():\n    assert cosine(vector(1, 0), vector(-2, 0)) == -1\n",
      "highlight": [
        [
          24,
          25
        ]
      ],
      "goal": "Check the negative cosine boundary",
      "mentor": [
        "Not every pair of vectors points in a similar direction. Compare vectors along exactly opposite directions to confirm the mathematical score can reach minus one, not just zero."
      ],
      "check": "What does a cosine of -1 indicate geometrically?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:72"
    },
    {
      "id": 73,
      "title": "Reject empty and invalid vector values",
      "phase": "Verify geometry and model behavior",
      "path": "tests/test_embedding.py",
      "snapshot": "import math\nfrom dataclasses import replace\n\nimport pytest\n\nfrom local_text_embedding.bge import verify_model\nfrom local_text_embedding.fixture import FixtureEncoder, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks, search\nfrom local_text_embedding.records import Embedding, EmbeddedChunk\nfrom local_text_embedding.similarity import cosine, rank, unit\n\n\ndef vector(*values, model=\"geometry\"):\n    return Embedding(model, values)\n\n\ndef test_unit_and_hand_calculable_cosine():\n    assert unit((3, 4, 0)) == (0.6, 0.8, 0.0)\n    assert cosine(vector(3, 4, 0), vector(6, 8, 0)) == pytest.approx(1)\n    assert cosine(vector(3, 4, 0), vector(0, 5, 0)) == pytest.approx(0.8)\n    assert cosine(vector(3, 4, 0), vector(0, 0, 1)) == 0\n\n\ndef test_opposite_direction():\n    assert cosine(vector(1, 0), vector(-2, 0)) == -1\n\n\n@pytest.mark.parametrize(\"values\", [(), (math.nan,), (math.inf,), (True,)])\ndef test_invalid_vector_values(values):\n    with pytest.raises(ValueError):\n        Embedding(\"geometry\", values)\n",
      "highlight": [
        [
          28,
          31
        ]
      ],
      "goal": "Reject empty and invalid vector values",
      "mentor": [
        "A malformed numeric vector should fail before any similarity is calculated. Parameterize empty, nonfinite and boolean examples so the validated record rejects each unsupported input explicitly."
      ],
      "check": "Why reject True as a vector value despite Python treating it numerically?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:73"
    },
    {
      "id": 74,
      "title": "Reject a missing vector-space identity",
      "phase": "Verify geometry and model behavior",
      "path": "tests/test_embedding.py",
      "snapshot": "import math\nfrom dataclasses import replace\n\nimport pytest\n\nfrom local_text_embedding.bge import verify_model\nfrom local_text_embedding.fixture import FixtureEncoder, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks, search\nfrom local_text_embedding.records import Embedding, EmbeddedChunk\nfrom local_text_embedding.similarity import cosine, rank, unit\n\n\ndef vector(*values, model=\"geometry\"):\n    return Embedding(model, values)\n\n\ndef test_unit_and_hand_calculable_cosine():\n    assert unit((3, 4, 0)) == (0.6, 0.8, 0.0)\n    assert cosine(vector(3, 4, 0), vector(6, 8, 0)) == pytest.approx(1)\n    assert cosine(vector(3, 4, 0), vector(0, 5, 0)) == pytest.approx(0.8)\n    assert cosine(vector(3, 4, 0), vector(0, 0, 1)) == 0\n\n\ndef test_opposite_direction():\n    assert cosine(vector(1, 0), vector(-2, 0)) == -1\n\n\n@pytest.mark.parametrize(\"values\", [(), (math.nan,), (math.inf,), (True,)])\ndef test_invalid_vector_values(values):\n    with pytest.raises(ValueError):\n        Embedding(\"geometry\", values)\n\n\ndef test_empty_model_identity():\n    with pytest.raises(ValueError, match=\"identity\"):\n        Embedding(\" \", (1.0,))\n",
      "highlight": [
        [
          34,
          36
        ]
      ],
      "goal": "Reject a missing vector-space identity",
      "mentor": [
        "Two vectors may have the same size yet belong to unrelated models. Ensure that a record cannot be created with a blank encoding identity, even if its vector is valid."
      ],
      "check": "What is invalid about a vector with a whitespace-only model identity?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:74"
    },
    {
      "id": 75,
      "title": "Reject the undefined zero-vector norm",
      "phase": "Verify geometry and model behavior",
      "path": "tests/test_embedding.py",
      "snapshot": "import math\nfrom dataclasses import replace\n\nimport pytest\n\nfrom local_text_embedding.bge import verify_model\nfrom local_text_embedding.fixture import FixtureEncoder, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks, search\nfrom local_text_embedding.records import Embedding, EmbeddedChunk\nfrom local_text_embedding.similarity import cosine, rank, unit\n\n\ndef vector(*values, model=\"geometry\"):\n    return Embedding(model, values)\n\n\ndef test_unit_and_hand_calculable_cosine():\n    assert unit((3, 4, 0)) == (0.6, 0.8, 0.0)\n    assert cosine(vector(3, 4, 0), vector(6, 8, 0)) == pytest.approx(1)\n    assert cosine(vector(3, 4, 0), vector(0, 5, 0)) == pytest.approx(0.8)\n    assert cosine(vector(3, 4, 0), vector(0, 0, 1)) == 0\n\n\ndef test_opposite_direction():\n    assert cosine(vector(1, 0), vector(-2, 0)) == -1\n\n\n@pytest.mark.parametrize(\"values\", [(), (math.nan,), (math.inf,), (True,)])\ndef test_invalid_vector_values(values):\n    with pytest.raises(ValueError):\n        Embedding(\"geometry\", values)\n\n\ndef test_empty_model_identity():\n    with pytest.raises(ValueError, match=\"identity\"):\n        Embedding(\" \", (1.0,))\n\n\ndef test_zero_norm():\n    with pytest.raises(ValueError, match=\"nonzero\"):\n        cosine(vector(0, 0), vector(1, 0))\n",
      "highlight": [
        [
          39,
          41
        ]
      ],
      "goal": "Reject the undefined zero-vector norm",
      "mentor": [
        "Cosine divides by the product of both vector lengths. Check that a zero vector is refused because there is no defined unit direction or valid denominator."
      ],
      "check": "Why is cosine undefined for a zero vector?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:75"
    },
    {
      "id": 76,
      "title": "Reject different embedding dimensions",
      "phase": "Verify geometry and model behavior",
      "path": "tests/test_embedding.py",
      "snapshot": "import math\nfrom dataclasses import replace\n\nimport pytest\n\nfrom local_text_embedding.bge import verify_model\nfrom local_text_embedding.fixture import FixtureEncoder, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks, search\nfrom local_text_embedding.records import Embedding, EmbeddedChunk\nfrom local_text_embedding.similarity import cosine, rank, unit\n\n\ndef vector(*values, model=\"geometry\"):\n    return Embedding(model, values)\n\n\ndef test_unit_and_hand_calculable_cosine():\n    assert unit((3, 4, 0)) == (0.6, 0.8, 0.0)\n    assert cosine(vector(3, 4, 0), vector(6, 8, 0)) == pytest.approx(1)\n    assert cosine(vector(3, 4, 0), vector(0, 5, 0)) == pytest.approx(0.8)\n    assert cosine(vector(3, 4, 0), vector(0, 0, 1)) == 0\n\n\ndef test_opposite_direction():\n    assert cosine(vector(1, 0), vector(-2, 0)) == -1\n\n\n@pytest.mark.parametrize(\"values\", [(), (math.nan,), (math.inf,), (True,)])\ndef test_invalid_vector_values(values):\n    with pytest.raises(ValueError):\n        Embedding(\"geometry\", values)\n\n\ndef test_empty_model_identity():\n    with pytest.raises(ValueError, match=\"identity\"):\n        Embedding(\" \", (1.0,))\n\n\ndef test_zero_norm():\n    with pytest.raises(ValueError, match=\"nonzero\"):\n        cosine(vector(0, 0), vector(1, 0))\n\n\ndef test_dimension_mismatch():\n    with pytest.raises(ValueError, match=\"dimension\"):\n        cosine(vector(1, 0), vector(1, 0, 0))\n",
      "highlight": [
        [
          44,
          46
        ]
      ],
      "goal": "Reject different embedding dimensions",
      "mentor": [
        "Comparing a two-dimensional vector to a three-dimensional one would leave unmatched coordinates. Test the explicit dimension guard rather than silently truncating or padding either vector automatically."
      ],
      "check": "Can adding zero padding fix arbitrary model dimension mismatches?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:76"
    },
    {
      "id": 77,
      "title": "Reject different embedding model identities",
      "phase": "Verify geometry and model behavior",
      "path": "tests/test_embedding.py",
      "snapshot": "import math\nfrom dataclasses import replace\n\nimport pytest\n\nfrom local_text_embedding.bge import verify_model\nfrom local_text_embedding.fixture import FixtureEncoder, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks, search\nfrom local_text_embedding.records import Embedding, EmbeddedChunk\nfrom local_text_embedding.similarity import cosine, rank, unit\n\n\ndef vector(*values, model=\"geometry\"):\n    return Embedding(model, values)\n\n\ndef test_unit_and_hand_calculable_cosine():\n    assert unit((3, 4, 0)) == (0.6, 0.8, 0.0)\n    assert cosine(vector(3, 4, 0), vector(6, 8, 0)) == pytest.approx(1)\n    assert cosine(vector(3, 4, 0), vector(0, 5, 0)) == pytest.approx(0.8)\n    assert cosine(vector(3, 4, 0), vector(0, 0, 1)) == 0\n\n\ndef test_opposite_direction():\n    assert cosine(vector(1, 0), vector(-2, 0)) == -1\n\n\n@pytest.mark.parametrize(\"values\", [(), (math.nan,), (math.inf,), (True,)])\ndef test_invalid_vector_values(values):\n    with pytest.raises(ValueError):\n        Embedding(\"geometry\", values)\n\n\ndef test_empty_model_identity():\n    with pytest.raises(ValueError, match=\"identity\"):\n        Embedding(\" \", (1.0,))\n\n\ndef test_zero_norm():\n    with pytest.raises(ValueError, match=\"nonzero\"):\n        cosine(vector(0, 0), vector(1, 0))\n\n\ndef test_dimension_mismatch():\n    with pytest.raises(ValueError, match=\"dimension\"):\n        cosine(vector(1, 0), vector(1, 0, 0))\n\n\ndef test_model_mismatch():\n    with pytest.raises(ValueError, match=\"identity\"):\n        cosine(vector(1, 0), vector(1, 0, model=\"different\"))\n",
      "highlight": [
        [
          49,
          51
        ]
      ],
      "goal": "Reject different embedding model identities",
      "mentor": [
        "Even equally sized vectors can use different learned coordinate systems. Verify that the cosine function rejects embeddings carrying different model IDs before attempting any meaningful numerical comparison."
      ],
      "check": "What does the identity mismatch test protect?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:77"
    },
    {
      "id": 78,
      "title": "Verify the fixture ranking and retained provenance",
      "phase": "Verify geometry and model behavior",
      "path": "tests/test_embedding.py",
      "snapshot": "import math\nfrom dataclasses import replace\n\nimport pytest\n\nfrom local_text_embedding.bge import verify_model\nfrom local_text_embedding.fixture import FixtureEncoder, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks, search\nfrom local_text_embedding.records import Embedding, EmbeddedChunk\nfrom local_text_embedding.similarity import cosine, rank, unit\n\n\ndef vector(*values, model=\"geometry\"):\n    return Embedding(model, values)\n\n\ndef test_unit_and_hand_calculable_cosine():\n    assert unit((3, 4, 0)) == (0.6, 0.8, 0.0)\n    assert cosine(vector(3, 4, 0), vector(6, 8, 0)) == pytest.approx(1)\n    assert cosine(vector(3, 4, 0), vector(0, 5, 0)) == pytest.approx(0.8)\n    assert cosine(vector(3, 4, 0), vector(0, 0, 1)) == 0\n\n\ndef test_opposite_direction():\n    assert cosine(vector(1, 0), vector(-2, 0)) == -1\n\n\n@pytest.mark.parametrize(\"values\", [(), (math.nan,), (math.inf,), (True,)])\ndef test_invalid_vector_values(values):\n    with pytest.raises(ValueError):\n        Embedding(\"geometry\", values)\n\n\ndef test_empty_model_identity():\n    with pytest.raises(ValueError, match=\"identity\"):\n        Embedding(\" \", (1.0,))\n\n\ndef test_zero_norm():\n    with pytest.raises(ValueError, match=\"nonzero\"):\n        cosine(vector(0, 0), vector(1, 0))\n\n\ndef test_dimension_mismatch():\n    with pytest.raises(ValueError, match=\"dimension\"):\n        cosine(vector(1, 0), vector(1, 0, 0))\n\n\ndef test_model_mismatch():\n    with pytest.raises(ValueError, match=\"identity\"):\n        cosine(vector(1, 0), vector(1, 0, model=\"different\"))\n\n\ndef test_fixture_end_to_end():\n    chunks = sample_chunks()\n    query, hits = search(QUERY, chunks, FixtureEncoder())\n    assert query.dimensions == 3\n    assert [hit.item.chunk.page for hit in hits] == [1, 2, 3]\n    assert [hit.score for hit in hits] == pytest.approx([1, 0.8, 0])\n    assert all(hit.item.chunk == chunks[i] for i, hit in enumerate(hits))\n    assert all(hit.item.embedding.model_id == query.model_id for hit in hits)\n",
      "highlight": [
        [
          54,
          61
        ]
      ],
      "goal": "Verify the fixture ranking and retained provenance",
      "mentor": [
        "Check the complete fixed-vector pipeline with the original chunk records. Assert three-dimensional output, expected order and scores, exact source-chunk preservation and consistent model identity for every result."
      ],
      "check": "How does the test establish that provenance was preserved?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:78"
    },
    {
      "id": 79,
      "title": "Reject unknown geometry fixture text",
      "phase": "Verify geometry and model behavior",
      "path": "tests/test_embedding.py",
      "snapshot": "import math\nfrom dataclasses import replace\n\nimport pytest\n\nfrom local_text_embedding.bge import verify_model\nfrom local_text_embedding.fixture import FixtureEncoder, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks, search\nfrom local_text_embedding.records import Embedding, EmbeddedChunk\nfrom local_text_embedding.similarity import cosine, rank, unit\n\n\ndef vector(*values, model=\"geometry\"):\n    return Embedding(model, values)\n\n\ndef test_unit_and_hand_calculable_cosine():\n    assert unit((3, 4, 0)) == (0.6, 0.8, 0.0)\n    assert cosine(vector(3, 4, 0), vector(6, 8, 0)) == pytest.approx(1)\n    assert cosine(vector(3, 4, 0), vector(0, 5, 0)) == pytest.approx(0.8)\n    assert cosine(vector(3, 4, 0), vector(0, 0, 1)) == 0\n\n\ndef test_opposite_direction():\n    assert cosine(vector(1, 0), vector(-2, 0)) == -1\n\n\n@pytest.mark.parametrize(\"values\", [(), (math.nan,), (math.inf,), (True,)])\ndef test_invalid_vector_values(values):\n    with pytest.raises(ValueError):\n        Embedding(\"geometry\", values)\n\n\ndef test_empty_model_identity():\n    with pytest.raises(ValueError, match=\"identity\"):\n        Embedding(\" \", (1.0,))\n\n\ndef test_zero_norm():\n    with pytest.raises(ValueError, match=\"nonzero\"):\n        cosine(vector(0, 0), vector(1, 0))\n\n\ndef test_dimension_mismatch():\n    with pytest.raises(ValueError, match=\"dimension\"):\n        cosine(vector(1, 0), vector(1, 0, 0))\n\n\ndef test_model_mismatch():\n    with pytest.raises(ValueError, match=\"identity\"):\n        cosine(vector(1, 0), vector(1, 0, model=\"different\"))\n\n\ndef test_fixture_end_to_end():\n    chunks = sample_chunks()\n    query, hits = search(QUERY, chunks, FixtureEncoder())\n    assert query.dimensions == 3\n    assert [hit.item.chunk.page for hit in hits] == [1, 2, 3]\n    assert [hit.score for hit in hits] == pytest.approx([1, 0.8, 0])\n    assert all(hit.item.chunk == chunks[i] for i, hit in enumerate(hits))\n    assert all(hit.item.embedding.model_id == query.model_id for hit in hits)\n\n\ndef test_unknown_fixture_text():\n    with pytest.raises(ValueError, match=\"known sample\"):\n        FixtureEncoder().encode(\"unknown\")\n",
      "highlight": [
        [
          64,
          66
        ]
      ],
      "goal": "Reject unknown geometry fixture text",
      "mentor": [
        "The fixture is intentionally a limited lookup rather than a trained network. Test an unsupported input to guarantee that it refuses unknown text instead of manufacturing vectors."
      ],
      "check": "Why should the fixture never silently return a default embedding?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:79"
    },
    {
      "id": 80,
      "title": "Reject a blank query",
      "phase": "Verify geometry and model behavior",
      "path": "tests/test_embedding.py",
      "snapshot": "import math\nfrom dataclasses import replace\n\nimport pytest\n\nfrom local_text_embedding.bge import verify_model\nfrom local_text_embedding.fixture import FixtureEncoder, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks, search\nfrom local_text_embedding.records import Embedding, EmbeddedChunk\nfrom local_text_embedding.similarity import cosine, rank, unit\n\n\ndef vector(*values, model=\"geometry\"):\n    return Embedding(model, values)\n\n\ndef test_unit_and_hand_calculable_cosine():\n    assert unit((3, 4, 0)) == (0.6, 0.8, 0.0)\n    assert cosine(vector(3, 4, 0), vector(6, 8, 0)) == pytest.approx(1)\n    assert cosine(vector(3, 4, 0), vector(0, 5, 0)) == pytest.approx(0.8)\n    assert cosine(vector(3, 4, 0), vector(0, 0, 1)) == 0\n\n\ndef test_opposite_direction():\n    assert cosine(vector(1, 0), vector(-2, 0)) == -1\n\n\n@pytest.mark.parametrize(\"values\", [(), (math.nan,), (math.inf,), (True,)])\ndef test_invalid_vector_values(values):\n    with pytest.raises(ValueError):\n        Embedding(\"geometry\", values)\n\n\ndef test_empty_model_identity():\n    with pytest.raises(ValueError, match=\"identity\"):\n        Embedding(\" \", (1.0,))\n\n\ndef test_zero_norm():\n    with pytest.raises(ValueError, match=\"nonzero\"):\n        cosine(vector(0, 0), vector(1, 0))\n\n\ndef test_dimension_mismatch():\n    with pytest.raises(ValueError, match=\"dimension\"):\n        cosine(vector(1, 0), vector(1, 0, 0))\n\n\ndef test_model_mismatch():\n    with pytest.raises(ValueError, match=\"identity\"):\n        cosine(vector(1, 0), vector(1, 0, model=\"different\"))\n\n\ndef test_fixture_end_to_end():\n    chunks = sample_chunks()\n    query, hits = search(QUERY, chunks, FixtureEncoder())\n    assert query.dimensions == 3\n    assert [hit.item.chunk.page for hit in hits] == [1, 2, 3]\n    assert [hit.score for hit in hits] == pytest.approx([1, 0.8, 0])\n    assert all(hit.item.chunk == chunks[i] for i, hit in enumerate(hits))\n    assert all(hit.item.embedding.model_id == query.model_id for hit in hits)\n\n\ndef test_unknown_fixture_text():\n    with pytest.raises(ValueError, match=\"known sample\"):\n        FixtureEncoder().encode(\"unknown\")\n\n\ndef test_blank_query():\n    with pytest.raises(ValueError, match=\"empty\"):\n        search(\" \", sample_chunks(), FixtureEncoder())\n",
      "highlight": [
        [
          69,
          71
        ]
      ],
      "goal": "Reject a blank query",
      "mentor": [
        "The real search interface should never encode meaningless empty input. Test the common pipeline with whitespace only and confirm validation fails before the encoder produces any vector."
      ],
      "check": "Where is an empty query rejected?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:80"
    },
    {
      "id": 81,
      "title": "Reject an empty candidate collection",
      "phase": "Verify geometry and model behavior",
      "path": "tests/test_embedding.py",
      "snapshot": "import math\nfrom dataclasses import replace\n\nimport pytest\n\nfrom local_text_embedding.bge import verify_model\nfrom local_text_embedding.fixture import FixtureEncoder, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks, search\nfrom local_text_embedding.records import Embedding, EmbeddedChunk\nfrom local_text_embedding.similarity import cosine, rank, unit\n\n\ndef vector(*values, model=\"geometry\"):\n    return Embedding(model, values)\n\n\ndef test_unit_and_hand_calculable_cosine():\n    assert unit((3, 4, 0)) == (0.6, 0.8, 0.0)\n    assert cosine(vector(3, 4, 0), vector(6, 8, 0)) == pytest.approx(1)\n    assert cosine(vector(3, 4, 0), vector(0, 5, 0)) == pytest.approx(0.8)\n    assert cosine(vector(3, 4, 0), vector(0, 0, 1)) == 0\n\n\ndef test_opposite_direction():\n    assert cosine(vector(1, 0), vector(-2, 0)) == -1\n\n\n@pytest.mark.parametrize(\"values\", [(), (math.nan,), (math.inf,), (True,)])\ndef test_invalid_vector_values(values):\n    with pytest.raises(ValueError):\n        Embedding(\"geometry\", values)\n\n\ndef test_empty_model_identity():\n    with pytest.raises(ValueError, match=\"identity\"):\n        Embedding(\" \", (1.0,))\n\n\ndef test_zero_norm():\n    with pytest.raises(ValueError, match=\"nonzero\"):\n        cosine(vector(0, 0), vector(1, 0))\n\n\ndef test_dimension_mismatch():\n    with pytest.raises(ValueError, match=\"dimension\"):\n        cosine(vector(1, 0), vector(1, 0, 0))\n\n\ndef test_model_mismatch():\n    with pytest.raises(ValueError, match=\"identity\"):\n        cosine(vector(1, 0), vector(1, 0, model=\"different\"))\n\n\ndef test_fixture_end_to_end():\n    chunks = sample_chunks()\n    query, hits = search(QUERY, chunks, FixtureEncoder())\n    assert query.dimensions == 3\n    assert [hit.item.chunk.page for hit in hits] == [1, 2, 3]\n    assert [hit.score for hit in hits] == pytest.approx([1, 0.8, 0])\n    assert all(hit.item.chunk == chunks[i] for i, hit in enumerate(hits))\n    assert all(hit.item.embedding.model_id == query.model_id for hit in hits)\n\n\ndef test_unknown_fixture_text():\n    with pytest.raises(ValueError, match=\"known sample\"):\n        FixtureEncoder().encode(\"unknown\")\n\n\ndef test_blank_query():\n    with pytest.raises(ValueError, match=\"empty\"):\n        search(\" \", sample_chunks(), FixtureEncoder())\n\n\ndef test_empty_passages():\n    with pytest.raises(ValueError, match=\"passage\"):\n        rank(vector(1, 0), [])\n",
      "highlight": [
        [
          74,
          76
        ]
      ],
      "goal": "Reject an empty candidate collection",
      "mentor": [
        "There is no meaningful ranking when no document chunks are available. Verify that requesting ranks against an empty list raises a clear error rather than reporting misleading success."
      ],
      "check": "What is required before ranking a query?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:81"
    },
    {
      "id": 82,
      "title": "Reject duplicate source node identities",
      "phase": "Verify geometry and model behavior",
      "path": "tests/test_embedding.py",
      "snapshot": "import math\nfrom dataclasses import replace\n\nimport pytest\n\nfrom local_text_embedding.bge import verify_model\nfrom local_text_embedding.fixture import FixtureEncoder, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks, search\nfrom local_text_embedding.records import Embedding, EmbeddedChunk\nfrom local_text_embedding.similarity import cosine, rank, unit\n\n\ndef vector(*values, model=\"geometry\"):\n    return Embedding(model, values)\n\n\ndef test_unit_and_hand_calculable_cosine():\n    assert unit((3, 4, 0)) == (0.6, 0.8, 0.0)\n    assert cosine(vector(3, 4, 0), vector(6, 8, 0)) == pytest.approx(1)\n    assert cosine(vector(3, 4, 0), vector(0, 5, 0)) == pytest.approx(0.8)\n    assert cosine(vector(3, 4, 0), vector(0, 0, 1)) == 0\n\n\ndef test_opposite_direction():\n    assert cosine(vector(1, 0), vector(-2, 0)) == -1\n\n\n@pytest.mark.parametrize(\"values\", [(), (math.nan,), (math.inf,), (True,)])\ndef test_invalid_vector_values(values):\n    with pytest.raises(ValueError):\n        Embedding(\"geometry\", values)\n\n\ndef test_empty_model_identity():\n    with pytest.raises(ValueError, match=\"identity\"):\n        Embedding(\" \", (1.0,))\n\n\ndef test_zero_norm():\n    with pytest.raises(ValueError, match=\"nonzero\"):\n        cosine(vector(0, 0), vector(1, 0))\n\n\ndef test_dimension_mismatch():\n    with pytest.raises(ValueError, match=\"dimension\"):\n        cosine(vector(1, 0), vector(1, 0, 0))\n\n\ndef test_model_mismatch():\n    with pytest.raises(ValueError, match=\"identity\"):\n        cosine(vector(1, 0), vector(1, 0, model=\"different\"))\n\n\ndef test_fixture_end_to_end():\n    chunks = sample_chunks()\n    query, hits = search(QUERY, chunks, FixtureEncoder())\n    assert query.dimensions == 3\n    assert [hit.item.chunk.page for hit in hits] == [1, 2, 3]\n    assert [hit.score for hit in hits] == pytest.approx([1, 0.8, 0])\n    assert all(hit.item.chunk == chunks[i] for i, hit in enumerate(hits))\n    assert all(hit.item.embedding.model_id == query.model_id for hit in hits)\n\n\ndef test_unknown_fixture_text():\n    with pytest.raises(ValueError, match=\"known sample\"):\n        FixtureEncoder().encode(\"unknown\")\n\n\ndef test_blank_query():\n    with pytest.raises(ValueError, match=\"empty\"):\n        search(\" \", sample_chunks(), FixtureEncoder())\n\n\ndef test_empty_passages():\n    with pytest.raises(ValueError, match=\"passage\"):\n        rank(vector(1, 0), [])\n\n\ndef test_duplicate_chunk():\n    item = embed_chunks(sample_chunks(), FixtureEncoder())[0]\n    with pytest.raises(ValueError, match=\"Duplicate\"):\n        rank(FixtureEncoder().encode(QUERY, query=True), [item, item])\n",
      "highlight": [
        [
          79,
          82
        ]
      ],
      "goal": "Reject duplicate source node identities",
      "mentor": [
        "A duplicate chunk could repeat evidence and distort ranked results. Construct one actual embedded chunk, insert it twice and check that the ranking stage rejects duplicate identities."
      ],
      "check": "Why reject the same embedded chunk twice?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:82"
    },
    {
      "id": 83,
      "title": "Prove tied scores use stable node ordering",
      "phase": "Verify geometry and model behavior",
      "path": "tests/test_embedding.py",
      "snapshot": "import math\nfrom dataclasses import replace\n\nimport pytest\n\nfrom local_text_embedding.bge import verify_model\nfrom local_text_embedding.fixture import FixtureEncoder, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks, search\nfrom local_text_embedding.records import Embedding, EmbeddedChunk\nfrom local_text_embedding.similarity import cosine, rank, unit\n\n\ndef vector(*values, model=\"geometry\"):\n    return Embedding(model, values)\n\n\ndef test_unit_and_hand_calculable_cosine():\n    assert unit((3, 4, 0)) == (0.6, 0.8, 0.0)\n    assert cosine(vector(3, 4, 0), vector(6, 8, 0)) == pytest.approx(1)\n    assert cosine(vector(3, 4, 0), vector(0, 5, 0)) == pytest.approx(0.8)\n    assert cosine(vector(3, 4, 0), vector(0, 0, 1)) == 0\n\n\ndef test_opposite_direction():\n    assert cosine(vector(1, 0), vector(-2, 0)) == -1\n\n\n@pytest.mark.parametrize(\"values\", [(), (math.nan,), (math.inf,), (True,)])\ndef test_invalid_vector_values(values):\n    with pytest.raises(ValueError):\n        Embedding(\"geometry\", values)\n\n\ndef test_empty_model_identity():\n    with pytest.raises(ValueError, match=\"identity\"):\n        Embedding(\" \", (1.0,))\n\n\ndef test_zero_norm():\n    with pytest.raises(ValueError, match=\"nonzero\"):\n        cosine(vector(0, 0), vector(1, 0))\n\n\ndef test_dimension_mismatch():\n    with pytest.raises(ValueError, match=\"dimension\"):\n        cosine(vector(1, 0), vector(1, 0, 0))\n\n\ndef test_model_mismatch():\n    with pytest.raises(ValueError, match=\"identity\"):\n        cosine(vector(1, 0), vector(1, 0, model=\"different\"))\n\n\ndef test_fixture_end_to_end():\n    chunks = sample_chunks()\n    query, hits = search(QUERY, chunks, FixtureEncoder())\n    assert query.dimensions == 3\n    assert [hit.item.chunk.page for hit in hits] == [1, 2, 3]\n    assert [hit.score for hit in hits] == pytest.approx([1, 0.8, 0])\n    assert all(hit.item.chunk == chunks[i] for i, hit in enumerate(hits))\n    assert all(hit.item.embedding.model_id == query.model_id for hit in hits)\n\n\ndef test_unknown_fixture_text():\n    with pytest.raises(ValueError, match=\"known sample\"):\n        FixtureEncoder().encode(\"unknown\")\n\n\ndef test_blank_query():\n    with pytest.raises(ValueError, match=\"empty\"):\n        search(\" \", sample_chunks(), FixtureEncoder())\n\n\ndef test_empty_passages():\n    with pytest.raises(ValueError, match=\"passage\"):\n        rank(vector(1, 0), [])\n\n\ndef test_duplicate_chunk():\n    item = embed_chunks(sample_chunks(), FixtureEncoder())[0]\n    with pytest.raises(ValueError, match=\"Duplicate\"):\n        rank(FixtureEncoder().encode(QUERY, query=True), [item, item])\n\n\ndef test_tie_breaks_by_node_id():\n    chunks = sample_chunks()\n    items = [EmbeddedChunk(chunk, vector(1, 0)) for chunk in chunks]\n    hits = rank(vector(1, 0), list(reversed(items)))\n    assert [hit.item.chunk.node_id for hit in hits] == sorted(c.node_id for c in chunks)\n",
      "highlight": [
        [
          85,
          89
        ]
      ],
      "goal": "Prove tied scores use stable node ordering",
      "mentor": [
        "Generate sample chunks with intentionally identical vectors and reverse their input order. The result should still sort by stable IDs once every cosine score is tied."
      ],
      "check": "Why test ranking with reversed input order?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:83"
    },
    {
      "id": 84,
      "title": "Create a deliberately inconsistent encoder for testing",
      "phase": "Verify geometry and model behavior",
      "path": "tests/test_embedding.py",
      "snapshot": "import math\nfrom dataclasses import replace\n\nimport pytest\n\nfrom local_text_embedding.bge import verify_model\nfrom local_text_embedding.fixture import FixtureEncoder, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks, search\nfrom local_text_embedding.records import Embedding, EmbeddedChunk\nfrom local_text_embedding.similarity import cosine, rank, unit\n\n\ndef vector(*values, model=\"geometry\"):\n    return Embedding(model, values)\n\n\ndef test_unit_and_hand_calculable_cosine():\n    assert unit((3, 4, 0)) == (0.6, 0.8, 0.0)\n    assert cosine(vector(3, 4, 0), vector(6, 8, 0)) == pytest.approx(1)\n    assert cosine(vector(3, 4, 0), vector(0, 5, 0)) == pytest.approx(0.8)\n    assert cosine(vector(3, 4, 0), vector(0, 0, 1)) == 0\n\n\ndef test_opposite_direction():\n    assert cosine(vector(1, 0), vector(-2, 0)) == -1\n\n\n@pytest.mark.parametrize(\"values\", [(), (math.nan,), (math.inf,), (True,)])\ndef test_invalid_vector_values(values):\n    with pytest.raises(ValueError):\n        Embedding(\"geometry\", values)\n\n\ndef test_empty_model_identity():\n    with pytest.raises(ValueError, match=\"identity\"):\n        Embedding(\" \", (1.0,))\n\n\ndef test_zero_norm():\n    with pytest.raises(ValueError, match=\"nonzero\"):\n        cosine(vector(0, 0), vector(1, 0))\n\n\ndef test_dimension_mismatch():\n    with pytest.raises(ValueError, match=\"dimension\"):\n        cosine(vector(1, 0), vector(1, 0, 0))\n\n\ndef test_model_mismatch():\n    with pytest.raises(ValueError, match=\"identity\"):\n        cosine(vector(1, 0), vector(1, 0, model=\"different\"))\n\n\ndef test_fixture_end_to_end():\n    chunks = sample_chunks()\n    query, hits = search(QUERY, chunks, FixtureEncoder())\n    assert query.dimensions == 3\n    assert [hit.item.chunk.page for hit in hits] == [1, 2, 3]\n    assert [hit.score for hit in hits] == pytest.approx([1, 0.8, 0])\n    assert all(hit.item.chunk == chunks[i] for i, hit in enumerate(hits))\n    assert all(hit.item.embedding.model_id == query.model_id for hit in hits)\n\n\ndef test_unknown_fixture_text():\n    with pytest.raises(ValueError, match=\"known sample\"):\n        FixtureEncoder().encode(\"unknown\")\n\n\ndef test_blank_query():\n    with pytest.raises(ValueError, match=\"empty\"):\n        search(\" \", sample_chunks(), FixtureEncoder())\n\n\ndef test_empty_passages():\n    with pytest.raises(ValueError, match=\"passage\"):\n        rank(vector(1, 0), [])\n\n\ndef test_duplicate_chunk():\n    item = embed_chunks(sample_chunks(), FixtureEncoder())[0]\n    with pytest.raises(ValueError, match=\"Duplicate\"):\n        rank(FixtureEncoder().encode(QUERY, query=True), [item, item])\n\n\ndef test_tie_breaks_by_node_id():\n    chunks = sample_chunks()\n    items = [EmbeddedChunk(chunk, vector(1, 0)) for chunk in chunks]\n    hits = rank(vector(1, 0), list(reversed(items)))\n    assert [hit.item.chunk.node_id for hit in hits] == sorted(c.node_id for c in chunks)\n\n\ndef test_encoder_identity_guard():\n    class WrongEncoder(FixtureEncoder):\n        def encode(self, text, *, query=False):\n            return replace(super().encode(text, query=query), model_id=\"wrong\")\n",
      "highlight": [
        [
          92,
          95
        ]
      ],
      "goal": "Create a deliberately inconsistent encoder for testing",
      "mentor": [
        "The pipeline also checks the model identity returned by adapters. Build a controlled broken fixture encoder that advertises one identity but returns a different vector identity."
      ],
      "check": "What does the deliberately broken test adapter simulate?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:84"
    },
    {
      "id": 85,
      "title": "Assert query and passage identity guards independently",
      "phase": "Verify geometry and model behavior",
      "path": "tests/test_embedding.py",
      "snapshot": "import math\nfrom dataclasses import replace\n\nimport pytest\n\nfrom local_text_embedding.bge import verify_model\nfrom local_text_embedding.fixture import FixtureEncoder, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks, search\nfrom local_text_embedding.records import Embedding, EmbeddedChunk\nfrom local_text_embedding.similarity import cosine, rank, unit\n\n\ndef vector(*values, model=\"geometry\"):\n    return Embedding(model, values)\n\n\ndef test_unit_and_hand_calculable_cosine():\n    assert unit((3, 4, 0)) == (0.6, 0.8, 0.0)\n    assert cosine(vector(3, 4, 0), vector(6, 8, 0)) == pytest.approx(1)\n    assert cosine(vector(3, 4, 0), vector(0, 5, 0)) == pytest.approx(0.8)\n    assert cosine(vector(3, 4, 0), vector(0, 0, 1)) == 0\n\n\ndef test_opposite_direction():\n    assert cosine(vector(1, 0), vector(-2, 0)) == -1\n\n\n@pytest.mark.parametrize(\"values\", [(), (math.nan,), (math.inf,), (True,)])\ndef test_invalid_vector_values(values):\n    with pytest.raises(ValueError):\n        Embedding(\"geometry\", values)\n\n\ndef test_empty_model_identity():\n    with pytest.raises(ValueError, match=\"identity\"):\n        Embedding(\" \", (1.0,))\n\n\ndef test_zero_norm():\n    with pytest.raises(ValueError, match=\"nonzero\"):\n        cosine(vector(0, 0), vector(1, 0))\n\n\ndef test_dimension_mismatch():\n    with pytest.raises(ValueError, match=\"dimension\"):\n        cosine(vector(1, 0), vector(1, 0, 0))\n\n\ndef test_model_mismatch():\n    with pytest.raises(ValueError, match=\"identity\"):\n        cosine(vector(1, 0), vector(1, 0, model=\"different\"))\n\n\ndef test_fixture_end_to_end():\n    chunks = sample_chunks()\n    query, hits = search(QUERY, chunks, FixtureEncoder())\n    assert query.dimensions == 3\n    assert [hit.item.chunk.page for hit in hits] == [1, 2, 3]\n    assert [hit.score for hit in hits] == pytest.approx([1, 0.8, 0])\n    assert all(hit.item.chunk == chunks[i] for i, hit in enumerate(hits))\n    assert all(hit.item.embedding.model_id == query.model_id for hit in hits)\n\n\ndef test_unknown_fixture_text():\n    with pytest.raises(ValueError, match=\"known sample\"):\n        FixtureEncoder().encode(\"unknown\")\n\n\ndef test_blank_query():\n    with pytest.raises(ValueError, match=\"empty\"):\n        search(\" \", sample_chunks(), FixtureEncoder())\n\n\ndef test_empty_passages():\n    with pytest.raises(ValueError, match=\"passage\"):\n        rank(vector(1, 0), [])\n\n\ndef test_duplicate_chunk():\n    item = embed_chunks(sample_chunks(), FixtureEncoder())[0]\n    with pytest.raises(ValueError, match=\"Duplicate\"):\n        rank(FixtureEncoder().encode(QUERY, query=True), [item, item])\n\n\ndef test_tie_breaks_by_node_id():\n    chunks = sample_chunks()\n    items = [EmbeddedChunk(chunk, vector(1, 0)) for chunk in chunks]\n    hits = rank(vector(1, 0), list(reversed(items)))\n    assert [hit.item.chunk.node_id for hit in hits] == sorted(c.node_id for c in chunks)\n\n\ndef test_encoder_identity_guard():\n    class WrongEncoder(FixtureEncoder):\n        def encode(self, text, *, query=False):\n            return replace(super().encode(text, query=query), model_id=\"wrong\")\n\n    with pytest.raises(ValueError, match=\"Query encoder\"):\n        search(QUERY, sample_chunks(), WrongEncoder())\n    with pytest.raises(ValueError, match=\"Passage encoder\"):\n        embed_chunks(sample_chunks(), WrongEncoder())\n",
      "highlight": [
        [
          97,
          100
        ]
      ],
      "goal": "Assert query and passage identity guards independently",
      "mentor": [
        "Run the broken adapter through both query search and passage encoding paths. Confirm that each path rejects inconsistent model identity even before the cosine function is called."
      ],
      "check": "Why check both the passage and query pathways?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:85"
    },
    {
      "id": 86,
      "title": "Verify that tampered model artifacts fail before inference",
      "phase": "Verify geometry and model behavior",
      "path": "tests/test_embedding.py",
      "snapshot": "import math\nfrom dataclasses import replace\n\nimport pytest\n\nfrom local_text_embedding.bge import verify_model\nfrom local_text_embedding.fixture import FixtureEncoder, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks, search\nfrom local_text_embedding.records import Embedding, EmbeddedChunk\nfrom local_text_embedding.similarity import cosine, rank, unit\n\n\ndef vector(*values, model=\"geometry\"):\n    return Embedding(model, values)\n\n\ndef test_unit_and_hand_calculable_cosine():\n    assert unit((3, 4, 0)) == (0.6, 0.8, 0.0)\n    assert cosine(vector(3, 4, 0), vector(6, 8, 0)) == pytest.approx(1)\n    assert cosine(vector(3, 4, 0), vector(0, 5, 0)) == pytest.approx(0.8)\n    assert cosine(vector(3, 4, 0), vector(0, 0, 1)) == 0\n\n\ndef test_opposite_direction():\n    assert cosine(vector(1, 0), vector(-2, 0)) == -1\n\n\n@pytest.mark.parametrize(\"values\", [(), (math.nan,), (math.inf,), (True,)])\ndef test_invalid_vector_values(values):\n    with pytest.raises(ValueError):\n        Embedding(\"geometry\", values)\n\n\ndef test_empty_model_identity():\n    with pytest.raises(ValueError, match=\"identity\"):\n        Embedding(\" \", (1.0,))\n\n\ndef test_zero_norm():\n    with pytest.raises(ValueError, match=\"nonzero\"):\n        cosine(vector(0, 0), vector(1, 0))\n\n\ndef test_dimension_mismatch():\n    with pytest.raises(ValueError, match=\"dimension\"):\n        cosine(vector(1, 0), vector(1, 0, 0))\n\n\ndef test_model_mismatch():\n    with pytest.raises(ValueError, match=\"identity\"):\n        cosine(vector(1, 0), vector(1, 0, model=\"different\"))\n\n\ndef test_fixture_end_to_end():\n    chunks = sample_chunks()\n    query, hits = search(QUERY, chunks, FixtureEncoder())\n    assert query.dimensions == 3\n    assert [hit.item.chunk.page for hit in hits] == [1, 2, 3]\n    assert [hit.score for hit in hits] == pytest.approx([1, 0.8, 0])\n    assert all(hit.item.chunk == chunks[i] for i, hit in enumerate(hits))\n    assert all(hit.item.embedding.model_id == query.model_id for hit in hits)\n\n\ndef test_unknown_fixture_text():\n    with pytest.raises(ValueError, match=\"known sample\"):\n        FixtureEncoder().encode(\"unknown\")\n\n\ndef test_blank_query():\n    with pytest.raises(ValueError, match=\"empty\"):\n        search(\" \", sample_chunks(), FixtureEncoder())\n\n\ndef test_empty_passages():\n    with pytest.raises(ValueError, match=\"passage\"):\n        rank(vector(1, 0), [])\n\n\ndef test_duplicate_chunk():\n    item = embed_chunks(sample_chunks(), FixtureEncoder())[0]\n    with pytest.raises(ValueError, match=\"Duplicate\"):\n        rank(FixtureEncoder().encode(QUERY, query=True), [item, item])\n\n\ndef test_tie_breaks_by_node_id():\n    chunks = sample_chunks()\n    items = [EmbeddedChunk(chunk, vector(1, 0)) for chunk in chunks]\n    hits = rank(vector(1, 0), list(reversed(items)))\n    assert [hit.item.chunk.node_id for hit in hits] == sorted(c.node_id for c in chunks)\n\n\ndef test_encoder_identity_guard():\n    class WrongEncoder(FixtureEncoder):\n        def encode(self, text, *, query=False):\n            return replace(super().encode(text, query=query), model_id=\"wrong\")\n\n    with pytest.raises(ValueError, match=\"Query encoder\"):\n        search(QUERY, sample_chunks(), WrongEncoder())\n    with pytest.raises(ValueError, match=\"Passage encoder\"):\n        embed_chunks(sample_chunks(), WrongEncoder())\n\n\ndef test_model_artifact_hash_guard(tmp_path):\n    (tmp_path / \"tokenizer.json\").write_text(\"tampered\")\n    with pytest.raises(ValueError, match=\"checksum\"):\n        verify_model(tmp_path)\n",
      "highlight": [
        [
          103,
          106
        ]
      ],
      "goal": "Verify that tampered model artifacts fail before inference",
      "mentor": [
        "Create a tiny deliberately incorrect tokenizer file in a temporary folder. Test the pinned SHA-256 verification function without requiring the full model or actually loading unsafe bytes."
      ],
      "check": "What is the expected outcome of a tampered tokenizer file?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:86"
    },
    {
      "id": 87,
      "title": "Run the eighteen deterministic regression cases",
      "phase": "Verify geometry and model behavior",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Run the eighteen deterministic regression cases",
      "mentor": [
        "Run tests for vector geometry, validation, fixture ranking, provenance and artifact integrity. These deterministic checks require the package and cached tokenizer resources but not downloaded BGE model weights."
      ],
      "check": "Do these tests prove the actual neural model runs?",
      "links": [],
      "command": "uv run --locked pytest -q",
      "output": "..................                                                       [100%]\n18 passed",
      "focus": null,
      "eventId": "step:87"
    },
    {
      "id": 88,
      "title": "Create tests/live_model.py",
      "phase": "Verify geometry and model behavior",
      "path": "tests/live_model.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create tests/live_model.py",
      "mentor": [
        "Create the empty tests/live_model.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible."
      ],
      "check": "Why create tests/live_model.py before its first edit?",
      "links": [],
      "command": "touch tests/live_model.py",
      "output": "Expected: empty tests/live_model.py created.",
      "focus": null,
      "eventId": "file:tests/live_model.py"
    },
    {
      "id": 89,
      "title": "Import the actual model and verification utilities",
      "phase": "Verify geometry and model behavior",
      "path": "tests/live_model.py",
      "snapshot": "import math\nimport os\nfrom pathlib import Path\n\nimport pytest\n\nfrom local_text_embedding.bge import BgeEncoder, DIMENSIONS, MODEL_ID\nfrom local_text_embedding.fixture import QUERY, sample_chunks\nfrom local_text_embedding.pipeline import search\n",
      "highlight": [
        [
          1,
          9
        ]
      ],
      "goal": "Import the actual model and verification utilities",
      "mentor": [
        "The deterministic suite passed. Add a separate model-dependent suite using the installed BGE adapter, expected model identity and actual chunking pipeline, so real inference is tested independently."
      ],
      "check": "Why separate real-model tests from fixture tests?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:89"
    },
    {
      "id": 90,
      "title": "Load one verified model session for the suite",
      "phase": "Verify geometry and model behavior",
      "path": "tests/live_model.py",
      "snapshot": "import math\nimport os\nfrom pathlib import Path\n\nimport pytest\n\nfrom local_text_embedding.bge import BgeEncoder, DIMENSIONS, MODEL_ID\nfrom local_text_embedding.fixture import QUERY, sample_chunks\nfrom local_text_embedding.pipeline import search\n\n\n@pytest.fixture(scope=\"module\")\ndef encoder():\n    return BgeEncoder(Path(os.environ[\"BGE_MODEL_DIR\"]))\n",
      "highlight": [
        [
          12,
          14
        ]
      ],
      "goal": "Load one verified model session for the suite",
      "mentor": [
        "A pytest fixture prepares a reusable model instance once per module. Read its model folder from an environment variable, then use the same verified runtime for every test."
      ],
      "check": "Why use module scope for the real model fixture?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:90"
    },
    {
      "id": 91,
      "title": "Assert real vector dimensions, normalization and ranking",
      "phase": "Verify geometry and model behavior",
      "path": "tests/live_model.py",
      "snapshot": "import math\nimport os\nfrom pathlib import Path\n\nimport pytest\n\nfrom local_text_embedding.bge import BgeEncoder, DIMENSIONS, MODEL_ID\nfrom local_text_embedding.fixture import QUERY, sample_chunks\nfrom local_text_embedding.pipeline import search\n\n\n@pytest.fixture(scope=\"module\")\ndef encoder():\n    return BgeEncoder(Path(os.environ[\"BGE_MODEL_DIR\"]))\n\n\ndef test_real_vectors_and_semantic_ranking(encoder):\n    query, hits = search(QUERY, sample_chunks(), encoder)\n    assert query.model_id == MODEL_ID\n    assert query.dimensions == DIMENSIONS == 384\n    assert math.hypot(*query.values) == pytest.approx(1)\n    assert [hit.item.chunk.page for hit in hits] == [1, 2, 3]\n    assert hits[0].score > hits[1].score > hits[2].score\n    assert all(hit.item.embedding.dimensions == 384 for hit in hits)\n",
      "highlight": [
        [
          17,
          24
        ]
      ],
      "goal": "Assert real vector dimensions, normalization and ranking",
      "mentor": [
        "Verify actual output from the real neural encoder rather than fixed values. Check its pinned identity, 384 dimensions, unit norm, the expected semantic order and score ordering."
      ],
      "check": "Why check score ordering instead of requiring exact cross-device floating-point values?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:91"
    },
    {
      "id": 92,
      "title": "Check repeatability within one local model session",
      "phase": "Verify geometry and model behavior",
      "path": "tests/live_model.py",
      "snapshot": "import math\nimport os\nfrom pathlib import Path\n\nimport pytest\n\nfrom local_text_embedding.bge import BgeEncoder, DIMENSIONS, MODEL_ID\nfrom local_text_embedding.fixture import QUERY, sample_chunks\nfrom local_text_embedding.pipeline import search\n\n\n@pytest.fixture(scope=\"module\")\ndef encoder():\n    return BgeEncoder(Path(os.environ[\"BGE_MODEL_DIR\"]))\n\n\ndef test_real_vectors_and_semantic_ranking(encoder):\n    query, hits = search(QUERY, sample_chunks(), encoder)\n    assert query.model_id == MODEL_ID\n    assert query.dimensions == DIMENSIONS == 384\n    assert math.hypot(*query.values) == pytest.approx(1)\n    assert [hit.item.chunk.page for hit in hits] == [1, 2, 3]\n    assert hits[0].score > hits[1].score > hits[2].score\n    assert all(hit.item.embedding.dimensions == 384 for hit in hits)\n\n\ndef test_repeatability(encoder):\n    assert encoder.encode(QUERY, query=True) == encoder.encode(QUERY, query=True)\n",
      "highlight": [
        [
          27,
          28
        ]
      ],
      "goal": "Check repeatability within one local model session",
      "mentor": [
        "With the model fixed, encode the exact same query twice using the same session. Confirm that this test environment returns identical typed vectors for those repeated inference operations."
      ],
      "check": "Does repeatability in one session guarantee bitwise identity on all hardware?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:92"
    },
    {
      "id": 93,
      "title": "Prove the real model rejects oversized text",
      "phase": "Verify geometry and model behavior",
      "path": "tests/live_model.py",
      "snapshot": "import math\nimport os\nfrom pathlib import Path\n\nimport pytest\n\nfrom local_text_embedding.bge import BgeEncoder, DIMENSIONS, MODEL_ID\nfrom local_text_embedding.fixture import QUERY, sample_chunks\nfrom local_text_embedding.pipeline import search\n\n\n@pytest.fixture(scope=\"module\")\ndef encoder():\n    return BgeEncoder(Path(os.environ[\"BGE_MODEL_DIR\"]))\n\n\ndef test_real_vectors_and_semantic_ranking(encoder):\n    query, hits = search(QUERY, sample_chunks(), encoder)\n    assert query.model_id == MODEL_ID\n    assert query.dimensions == DIMENSIONS == 384\n    assert math.hypot(*query.values) == pytest.approx(1)\n    assert [hit.item.chunk.page for hit in hits] == [1, 2, 3]\n    assert hits[0].score > hits[1].score > hits[2].score\n    assert all(hit.item.embedding.dimensions == 384 for hit in hits)\n\n\ndef test_repeatability(encoder):\n    assert encoder.encode(QUERY, query=True) == encoder.encode(QUERY, query=True)\n\n\ndef test_no_silent_truncation(encoder):\n    with pytest.raises(ValueError, match=\"512-token limit\"):\n        encoder.encode(\"database \" * 600)\n",
      "highlight": [
        [
          31,
          33
        ]
      ],
      "goal": "Prove the real model rejects oversized text",
      "mentor": [
        "The earlier chunker and this neural model count tokens differently. Supply a long input that exceeds the model’s own tokenizer limit and confirm that it refuses silent truncation."
      ],
      "check": "What should the caller do if BGE rejects a long passage?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:93"
    },
    {
      "id": 94,
      "title": "Check real model blank-text validation",
      "phase": "Verify geometry and model behavior",
      "path": "tests/live_model.py",
      "snapshot": "import math\nimport os\nfrom pathlib import Path\n\nimport pytest\n\nfrom local_text_embedding.bge import BgeEncoder, DIMENSIONS, MODEL_ID\nfrom local_text_embedding.fixture import QUERY, sample_chunks\nfrom local_text_embedding.pipeline import search\n\n\n@pytest.fixture(scope=\"module\")\ndef encoder():\n    return BgeEncoder(Path(os.environ[\"BGE_MODEL_DIR\"]))\n\n\ndef test_real_vectors_and_semantic_ranking(encoder):\n    query, hits = search(QUERY, sample_chunks(), encoder)\n    assert query.model_id == MODEL_ID\n    assert query.dimensions == DIMENSIONS == 384\n    assert math.hypot(*query.values) == pytest.approx(1)\n    assert [hit.item.chunk.page for hit in hits] == [1, 2, 3]\n    assert hits[0].score > hits[1].score > hits[2].score\n    assert all(hit.item.embedding.dimensions == 384 for hit in hits)\n\n\ndef test_repeatability(encoder):\n    assert encoder.encode(QUERY, query=True) == encoder.encode(QUERY, query=True)\n\n\ndef test_no_silent_truncation(encoder):\n    with pytest.raises(ValueError, match=\"512-token limit\"):\n        encoder.encode(\"database \" * 600)\n\n\ndef test_blank_text(encoder):\n    with pytest.raises(ValueError, match=\"empty\"):\n        encoder.encode(\" \")\n",
      "highlight": [
        [
          36,
          38
        ]
      ],
      "goal": "Check real model blank-text validation",
      "mentor": [
        "Finally confirm that the actual encoder itself rejects empty text, rather than relying only on the query pipeline. This protects future callers using the reusable encode method directly."
      ],
      "check": "Why validate at the encoder boundary too?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:94"
    },
    {
      "id": 95,
      "title": "Run the combined twenty-two case regression gate",
      "phase": "Verify geometry and model behavior",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Run the combined twenty-two case regression gate",
      "mentor": [
        "Run the complete regression gate with downloaded model artifacts. This repeats deterministic contract checks and exercises four real inference cases for ranking, dimension, repeatability and input limits."
      ],
      "check": "What makes this real-model verification rather than a mock test?",
      "links": [],
      "command": "BGE_MODEL_DIR=\"$PWD/model\" uv run --locked pytest -q tests/test_embedding.py tests/live_model.py",
      "output": "......................                                                   [100%]\n22 passed",
      "focus": null,
      "eventId": "step:95"
    }
  ],
  "result": {
    "id": 96,
    "title": "Finished local embedding and cosine ranking",
    "description": "Observed outputs from both the hand-calculable fixture and the real pinned BGE model. The final example consumes actual prior-project chunk JSONL; its terminal text preview is limited to 200 characters.",
    "examples": [
      {
        "title": "Known 3-dimensional fixture",
        "url": "uv run --locked text-embedding --fixture",
        "method": "CLI",
        "status": "Exit 0",
        "body": "Model: fixture:geometry-v1\nDimensions: 3\nQuery: fast database lookups\n1. 1.0000 demo.pdf p.1 | A database index lets a query locate matching records quickly without scanning each row.\n2. 0.8000 demo.pdf p.2 | Database administrators schedule nightly backups and check storage capacity.\n3. 0.0000 demo.pdf p.3 | A green parrot feeds on berries in a tropical forest.",
        "bodyLabel": "stdout · actual fixture run",
        "step": 58
      },
      {
        "title": "Real 384-dimensional BGE CPU inference",
        "url": "uv run --locked text-embedding --model-dir model",
        "method": "CLI",
        "status": "Exit 0",
        "body": "Model: BAAI/bge-small-en-v1.5@5c38ec7c405ec4b44b94cc5a9bb96e735b38267a:cls-l2-query-prefix-v1\nDimensions: 384\nQuery: fast database lookups\n1. 0.7857 demo.pdf p.1 | A database index lets a query locate matching records quickly without scanning each row.\n2. 0.6031 demo.pdf p.2 | Database administrators schedule nightly backups and check storage capacity.\n3. 0.3662 demo.pdf p.3 | A green parrot feeds on berries in a tropical forest.",
        "bodyLabel": "stdout · actual model run",
        "step": 65
      },
      {
        "title": "Rank actual prior chunk JSONL",
        "url": "uv run --locked text-embedding --model-dir model --chunks chunks.jsonl --query \"where is the emergency recovery key stored\" | cut -c1-200 | sed -n '1,4p'",
        "method": "CLI",
        "status": "Exit 0",
        "body": "Model: BAAI/bge-small-en-v1.5@5c38ec7c405ec4b44b94cc5a9bb96e735b38267a:cls-l2-query-prefix-v1\nDimensions: 384\nQuery: where is the emergency recovery key stored\n1. 0.7003 demo.pdf p.1 | Section 017 describes a backup check for the laboratory database. The emergency recovery key is stored in the blue cabinet. Section 018 describes a backup check for the labora",
        "bodyLabel": "stdout · actual output preview",
        "step": 67
      }
    ],
    "tests": {
      "command": "BGE_MODEL_DIR=\"$PWD/model\" uv run --locked pytest -q tests/test_embedding.py tests/live_model.py",
      "total": 22,
      "failures": 0,
      "errors": 0,
      "result": "22 passed · 18 deterministic + 4 actual model",
      "step": 95
    },
    "note": "22 tests passed across both suites. Actual model scores can vary slightly across CPU implementations; the test requires correct semantic ordering and dimensions. Cosine is not confidence. BGE checks its own 512-token limit and rejects oversized text; no vector index or retrieval benchmark implemented yet."
  },
  "review": {
    "id": 97,
    "title": "Learning and confidence checklist",
    "description": "Check skills you can explain or reproduce, not measured mastery.",
    "items": [
      {
        "id": "1",
        "label": "I can explain vector dimensions and model identity.",
        "step": 18
      },
      {
        "id": "2",
        "label": "I can calculate vector norm and normalize vectors.",
        "step": 24
      },
      {
        "id": "3",
        "label": "I can calculate cosine and interpret its range.",
        "step": 26
      },
      {
        "id": "4",
        "label": "I can reject zero norms and incompatible spaces.",
        "step": 25
      },
      {
        "id": "5",
        "label": "I can explain the fixed geometry vectors and their scores.",
        "step": 58
      },
      {
        "id": "6",
        "label": "I can reuse source chunk records without losing page evidence.",
        "step": 38
      },
      {
        "id": "7",
        "label": "I can verify pinned model artifact checksums.",
        "step": 44
      },
      {
        "id": "8",
        "label": "I can explain query-only instructions and actual token limits.",
        "step": 47
      },
      {
        "id": "9",
        "label": "I can execute BGE-small locally and obtain 384-dimensional vectors.",
        "step": 65
      },
      {
        "id": "10",
        "label": "I can rank real prior JSONL chunks with the shared encoder.",
        "step": 67
      },
      {
        "id": "11",
        "label": "I can run deterministic and actual model tests independently.",
        "step": 95
      }
    ]
  }
};
