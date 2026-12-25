globalThis.MINI_PROJECT = {
  "title": "BM25 Keyword Retriever",
  "projectId": "ai-d02-m08-bm25-keyword-retriever",
  "stack": [
    "Python 3.12",
    "uv",
    "LlamaIndex BM25",
    "bm25s",
    "BGE-small",
    "Qdrant",
    "pytest"
  ],
  "files": [
    ".gitignore",
    "pyproject.toml",
    "src/bm25_keyword_retriever/__init__.py",
    "src/bm25_keyword_retriever/retriever.py",
    "src/bm25_keyword_retriever/experiment.py",
    "src/bm25_keyword_retriever/cli.py",
    "tests/test_keyword.py"
  ],
  "intro": {
    "id": 0,
    "title": "Introduction — exact terms and semantic meaning",
    "phase": "Before you write code",
    "path": null,
    "snapshot": null,
    "highlight": [],
    "goal": "Build and compare real lexical retrieval using the same original nodes as dense retrieval.",
    "mentor": [
      "Dense retrieval is useful for paraphrases, but exact error codes, names and acronyms can be easier to find with word matching. Build real LlamaIndex BM25 over the same original chunks and deterministic point IDs as the previous dense index. Compare a four-passage example with real BGE/Qdrant, then measure lexical Hit Rate@5 on the original 20-question corpus against its captured dense baseline.",
      "Keep D02-M01 through D02-M07 in the same checkout. Python 3.12, uv 0.13.15 and a locked BM25 package; the keyword-only fixture needs no model or Qdrant server. The real comparison uses the pinned BGE ONNX files; the full lexical comparison needs the original PDFs and M07 saved report. The browser is a static replay of real captured executions."
    ],
    "check": "What is BM25 keyword retrieval?",
    "links": [],
    "command": null,
    "output": null,
    "overview": {
      "headline": "BM25 Keyword Retriever",
      "description": "Dense retrieval is useful for paraphrases, but exact error codes, names and acronyms can be easier to find with word matching. Build real LlamaIndex BM25 over the same original chunks and deterministic point IDs as the previous dense index. Compare a four-passage example with real BGE/Qdrant, then measure lexical Hit Rate@5 on the original 20-question corpus against its captured dense baseline.",
      "flow": [
        {
          "label": "Same original chunks",
          "detail": "256 cl100k tokens · 32 target overlap · shared stable IDs"
        },
        {
          "label": "BM25 lexical search",
          "detail": "Case-insensitive exact terms · rare terms weighted · zero matches excluded"
        },
        {
          "label": "BGE + Qdrant dense search",
          "detail": "Vector similarity · real fixture and saved M07 rankings"
        },
        {
          "label": "Ranked evidence",
          "detail": "Original file, page, scores and Hit Rate@5 for both methods"
        }
      ],
      "examples": [
        {
          "request": "uv run --locked keyword-search fixture ERR-42 --k 3",
          "status": "Observed BM25 lexical result",
          "body": "{\n  \"question\": \"ERR-42\",\n  \"k\": 3,\n  \"hits\": [\n    {\n      \"point_id\": \"d52626e8-afbc-5a2e-b794-9ca9d834612f\",\n      \"node_id\": \"06bedf9572ea99ea840d28219527e0add308a8522caccba3fededbe498c4dcda\",\n      \"file\": \"demo.pdf\",\n      \"page\": 1,\n      \"page_label\": \"1\",\n      \"start\": 0,\n      \"end\": 66,\n      \"text\": \"Northstar Gateway reports ERR-42 when the TLS certificate expires.\",\n      \"score\": 0.4946836829185486,\n      \"rank\": 1\n    }\n  ]\n}"
        }
      ],
      "prerequisites": "Keep D02-M01 through D02-M07 in the same checkout. Python 3.12, uv 0.13.15 and a locked BM25 package; the keyword-only fixture needs no model or Qdrant server. The real comparison uses the pinned BGE ONNX files; the full lexical comparison needs the original PDFs and M07 saved report. The browser is a static replay of real captured executions.",
      "roadmap": [
        "Reuse M03 page-aware chunks, M05 point IDs and M06 ranked hit records.",
        "Keep hyphenated identifiers whole, lowercase terms, remove English stopwords and disable stemming.",
        "Use real BM25 ranking, discard zero scores and return top-k source evidence.",
        "Compare exact codes, names, acronyms and a paraphrase against actual dense retrieval.",
        "Measure the same twenty frozen questions and independently validate all recorded dense source references."
      ],
      "concepts": [
        {
          "name": "Lexical retrieval",
          "description": "Matches words in query and indexed passage."
        },
        {
          "name": "BM25",
          "description": "Weights matching terms by rarity, frequency and length; raw scores are not probabilities."
        },
        {
          "name": "Dense retrieval",
          "description": "Compares vectors representing semantic meaning."
        },
        {
          "name": "Shared node identity",
          "description": "Use the original chunk ID and deterministic Qdrant point ID so both ranking methods refer to the same evidence."
        }
      ],
      "metadata": [
        [
          "Difficulty",
          "Beginner · Day 02",
          "Lexical evidence retrieval."
        ],
        [
          "Programming language",
          "Python 3.12",
          "Typed records, validation and CLI."
        ],
        [
          "Dependency manager",
          "uv 0.13.15",
          "Reproducible lock and sibling packages."
        ],
        [
          "Keyword ranking",
          "LlamaIndex BM25 0.9.0 · bm25s 0.3.17",
          "Term frequency, rarity and document length."
        ],
        [
          "Dense comparison",
          "Pinned BGE-small · Qdrant 1.16.2",
          "Actual local fixture; measured M07 corpus baseline."
        ],
        [
          "Chunker",
          "D02-M03 · tiktoken 0.12.0",
          "Same 256-token original nodes."
        ],
        [
          "Testing",
          "pytest 8.3.5",
          "23 native checks, fixture and actual corpus comparison."
        ]
      ]
    }
  },
  "steps": [
    {
      "id": 1,
      "title": "Locate the Mini-Projects checkout",
      "phase": "Set up the keyword package",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Locate the Mini-Projects checkout",
      "mentor": [
        "Begin in the repository containing the previous PDF, chunking, and retrieval projects. We will build keyword search over exactly those existing chunks rather than start over."
      ],
      "check": "Why keep the previous projects in the same checkout?",
      "links": [],
      "command": "pwd",
      "output": "Expected: Mini-Projects checkout.",
      "focus": null,
      "eventId": "step:1"
    },
    {
      "id": 2,
      "title": "Create the keyword retrieval project",
      "phase": "Set up the keyword package",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the keyword retrieval project",
      "mentor": [
        "Create a new project folder for keyword retrieval. Keeping it separate allows the next hybrid search lesson to import both independent retrievers without overwriting previous behavior."
      ],
      "check": "Why separate the keyword and dense implementations?",
      "links": [],
      "command": "mkdir -p ai-d02-m08-bm25-keyword-retriever/project",
      "output": "Expected: directory created.",
      "focus": null,
      "eventId": "step:2"
    },
    {
      "id": 3,
      "title": "Enter the keyword project",
      "phase": "Set up the keyword package",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Enter the keyword project",
      "mentor": [
        "The directory exists, so enter it before creating files. Subsequent commands will use paths relative to this separate package rather than accidentally changing the earlier dense retriever."
      ],
      "check": "What does cd change?",
      "links": [],
      "command": "cd ai-d02-m08-bm25-keyword-retriever/project",
      "output": "Expected: in project directory.",
      "focus": null,
      "eventId": "step:3"
    },
    {
      "id": 4,
      "title": "Confirm Python version",
      "phase": "Set up the keyword package",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Confirm Python version",
      "mentor": [
        "Confirm the interpreter used by the earlier packages. Matching their Python version avoids compatibility surprises when the new lexical search module imports the previous chunk and record types."
      ],
      "check": "Which Python version does this package require?",
      "links": [],
      "command": "python --version",
      "output": "Observed: Python 3.12.16.",
      "focus": null,
      "eventId": "step:4"
    },
    {
      "id": 5,
      "title": "Confirm uv version",
      "phase": "Set up the keyword package",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Confirm uv version",
      "mentor": [
        "The interpreter is ready. Check the dependency manager so we can resolve and install the real BM25 library with the same pinned versions used by earlier projects."
      ],
      "check": "What does a lock file record?",
      "links": [],
      "command": "uv --version",
      "output": "Observed: uv 0.13.15.",
      "focus": null,
      "eventId": "step:5"
    },
    {
      "id": 6,
      "title": "Create src/bm25_keyword_retriever",
      "phase": "Set up the keyword package",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create src/bm25_keyword_retriever",
      "mentor": [
        "Create src/bm25_keyword_retriever for the new Python package. Separating the authored source, regression tests and actual result artifacts lets us inspect each part of this retrieval experiment independently."
      ],
      "check": "What belongs in src/bm25_keyword_retriever?",
      "links": [],
      "command": "mkdir -p src/bm25_keyword_retriever",
      "output": "Expected: directory created.",
      "focus": null,
      "eventId": "step:6"
    },
    {
      "id": 7,
      "title": "Create tests",
      "phase": "Set up the keyword package",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create tests",
      "mentor": [
        "Create tests for automated regression tests. Separating the authored source, regression tests and actual result artifacts lets us inspect each part of this retrieval experiment independently."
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
      "title": "Create results",
      "phase": "Set up the keyword package",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create results",
      "mentor": [
        "Create results for captured comparison reports. Separating the authored source, regression tests and actual result artifacts lets us inspect each part of this retrieval experiment independently."
      ],
      "check": "What belongs in results?",
      "links": [],
      "command": "mkdir -p results",
      "output": "Expected: directory created.",
      "focus": null,
      "eventId": "step:8"
    },
    {
      "id": 9,
      "title": "Create .gitignore",
      "phase": "Set up the keyword package",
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
      "title": "Exclude generated local files",
      "phase": "Set up the keyword package",
      "path": ".gitignore",
      "snapshot": "__pycache__/\n.venv/\n.pytest_cache/\n*.egg-info/\nbm25-report.json\n",
      "highlight": [
        [
          1,
          5
        ]
      ],
      "goal": "Exclude generated local files",
      "mentor": [
        "Prepare Git to retain authored files and verified reports while excluding the local environment and generated caches. A scratch report can be recreated after running the corpus comparison."
      ],
      "check": "Why ignore the local virtual environment?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:10"
    },
    {
      "id": 11,
      "title": "Create pyproject.toml",
      "phase": "Set up the keyword package",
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
      "title": "Define the package build and identity",
      "phase": "Set up the keyword package",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"bm25-keyword-retriever\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n",
      "highlight": [
        [
          1,
          9
        ]
      ],
      "goal": "Define the package build and identity",
      "mentor": [
        "Now describe the installable keyword package using the same build system and interpreter range as the earlier lessons. The package will expose a separate keyword search command."
      ],
      "check": "What is the distribution name?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:12"
    },
    {
      "id": 13,
      "title": "Pin BM25 and register the console command",
      "phase": "Set up the keyword package",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"bm25-keyword-retriever\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"chunk-size-benchmark==0.1.0\",\n    \"llama-index-retrievers-bm25==0.9.0\",\n]\n\n[project.scripts]\nkeyword-search = \"bm25_keyword_retriever.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n",
      "highlight": [
        [
          10,
          18
        ]
      ],
      "goal": "Pin BM25 and register the console command",
      "mentor": [
        "The package identity is ready. Pin the actual LlamaIndex BM25 implementation and reuse the previous benchmark package, then expose our own console entry point for local search."
      ],
      "check": "Which library performs the lexical ranking?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:13"
    },
    {
      "id": 14,
      "title": "Link the actual preceding projects",
      "phase": "Set up the keyword package",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"bm25-keyword-retriever\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"chunk-size-benchmark==0.1.0\",\n    \"llama-index-retrievers-bm25==0.9.0\",\n]\n\n[project.scripts]\nkeyword-search = \"bm25_keyword_retriever.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.uv.sources]\nchunk-size-benchmark = { path = \"../../ai-d02-m07-chunk-size-benchmark/project\", editable = true }\ndense-vector-retriever = { path = \"../../ai-d02-m06-dense-vector-retriever/project\", editable = true }\nqdrant-document-index = { path = \"../../ai-d02-m05-persistent-qdrant-index/project\", editable = true }\nlocal-text-embedding = { path = \"../../ai-d02-m04-local-text-embedding/project\", editable = true }\ndocument-chunker = { path = \"../../ai-d02-m03-token-based-document-chunker/project\", editable = true }\npage-aware-ingestion = { path = \"../../ai-d02-m02-page-aware-pdf-ingestion/project\", editable = true }\ncorpus-benchmark = { path = \"../../ai-d02-m01-document-corpus/project\", editable = true }\n",
      "highlight": [
        [
          20,
          27
        ]
      ],
      "goal": "Link the actual preceding projects",
      "mentor": [
        "The dependency declarations name the reusable packages. Map each distribution to its existing repository source so our lexical implementation uses the exact same chunks and typed dense interface."
      ],
      "check": "Why use the sibling package paths?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:14"
    },
    {
      "id": 15,
      "title": "Pin the test runner",
      "phase": "Set up the keyword package",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"bm25-keyword-retriever\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"chunk-size-benchmark==0.1.0\",\n    \"llama-index-retrievers-bm25==0.9.0\",\n]\n\n[project.scripts]\nkeyword-search = \"bm25_keyword_retriever.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.uv.sources]\nchunk-size-benchmark = { path = \"../../ai-d02-m07-chunk-size-benchmark/project\", editable = true }\ndense-vector-retriever = { path = \"../../ai-d02-m06-dense-vector-retriever/project\", editable = true }\nqdrant-document-index = { path = \"../../ai-d02-m05-persistent-qdrant-index/project\", editable = true }\nlocal-text-embedding = { path = \"../../ai-d02-m04-local-text-embedding/project\", editable = true }\ndocument-chunker = { path = \"../../ai-d02-m03-token-based-document-chunker/project\", editable = true }\npage-aware-ingestion = { path = \"../../ai-d02-m02-page-aware-pdf-ingestion/project\", editable = true }\ncorpus-benchmark = { path = \"../../ai-d02-m01-document-corpus/project\", editable = true }\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]\n",
      "highlight": [
        [
          29,
          30
        ]
      ],
      "goal": "Pin the test runner",
      "mentor": [
        "Our library dependencies are mapped. Add the same pytest version to the development group so the tests can verify input guards, keyword ranks, and evidence preservation automatically."
      ],
      "check": "Does the search command need pytest at runtime?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:15"
    },
    {
      "id": 16,
      "title": "Inspect the package settings",
      "phase": "Set up the keyword package",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the package settings",
      "mentor": [
        "Inspect the configuration after saving it. Check the new BM25 library, entry point and local source paths before creating the retrieval modules that rely on these dependencies."
      ],
      "check": "What can you check with cat before installation?",
      "links": [],
      "command": "cat pyproject.toml",
      "output": "Expected: distribution, console entry point, BM25 version, sibling paths and pytest.",
      "focus": null,
      "eventId": "step:16"
    },
    {
      "id": 17,
      "title": "Create src/bm25_keyword_retriever/__init__.py",
      "phase": "Set up the keyword package",
      "path": "src/bm25_keyword_retriever/__init__.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create src/bm25_keyword_retriever/__init__.py",
      "mentor": [
        "Create the empty src/bm25_keyword_retriever/__init__.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible."
      ],
      "check": "Why create src/bm25_keyword_retriever/__init__.py before its first edit?",
      "links": [],
      "command": "touch src/bm25_keyword_retriever/__init__.py",
      "output": "Expected: empty src/bm25_keyword_retriever/__init__.py created.",
      "focus": null,
      "eventId": "file:src/bm25_keyword_retriever/__init__.py"
    },
    {
      "id": 18,
      "title": "Describe the package purpose",
      "phase": "Set up the keyword package",
      "path": "src/bm25_keyword_retriever/__init__.py",
      "snapshot": "\"\"\"Keyword retrieval over the earlier page-aware chunks.\"\"\"\n",
      "highlight": [
        [
          1,
          1
        ]
      ],
      "goal": "Describe the package purpose",
      "mentor": [
        "The package settings are complete. Introduce its Python package marker with a short description that clearly distinguishes this keyword retriever from our previously implemented dense vector search."
      ],
      "check": "What is keyword retrieval?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:18"
    },
    {
      "id": 19,
      "title": "Create src/bm25_keyword_retriever/retriever.py",
      "phase": "Build the lexical retriever",
      "path": "src/bm25_keyword_retriever/retriever.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create src/bm25_keyword_retriever/retriever.py",
      "mentor": [
        "Create the empty src/bm25_keyword_retriever/retriever.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible."
      ],
      "check": "Why create src/bm25_keyword_retriever/retriever.py before its first edit?",
      "links": [],
      "command": "touch src/bm25_keyword_retriever/retriever.py",
      "output": "Expected: empty src/bm25_keyword_retriever/retriever.py created.",
      "focus": null,
      "eventId": "file:src/bm25_keyword_retriever/retriever.py"
    },
    {
      "id": 20,
      "title": "Import existing records and the BM25 library",
      "phase": "Build the lexical retriever",
      "path": "src/bm25_keyword_retriever/retriever.py",
      "snapshot": "import math\nfrom dataclasses import asdict, dataclass\n\nfrom dense_vector_retriever.retriever import RankedHit, validate_k\nfrom document_chunker.chunk import Chunk\nfrom llama_index.core.schema import TextNode\nfrom llama_index.retrievers.bm25 import BM25Retriever\nfrom qdrant_document_index.index import point_id\n",
      "highlight": [
        [
          1,
          8
        ]
      ],
      "goal": "Import existing records and the BM25 library",
      "mentor": [
        "The package is ready for its core module. Reuse the typed ranked hit, source chunk and point identity from earlier projects, then import the real LlamaIndex retriever."
      ],
      "check": "What is a TextNode?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:20"
    },
    {
      "id": 21,
      "title": "Keep compound identifiers as exact terms",
      "phase": "Build the lexical retriever",
      "path": "src/bm25_keyword_retriever/retriever.py",
      "snapshot": "import math\nfrom dataclasses import asdict, dataclass\n\nfrom dense_vector_retriever.retriever import RankedHit, validate_k\nfrom document_chunker.chunk import Chunk\nfrom llama_index.core.schema import TextNode\nfrom llama_index.retrievers.bm25 import BM25Retriever\nfrom qdrant_document_index.index import point_id\n\nTOKEN_PATTERN = r\"(?u)\\b\\w+(?:[-.]\\w+)*\\b\"\nPOLICY = \"en-stopwords-lower-no-stem-compound-v1\"\n",
      "highlight": [
        [
          10,
          11
        ]
      ],
      "goal": "Keep compound identifiers as exact terms",
      "mentor": [
        "BM25 ranks terms using word frequency, rarity and passage length. Define a tokenizer pattern that keeps codes like ERR-42 intact instead of separating their shared prefix."
      ],
      "check": "Why keep ERR-42 as one token?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:21"
    },
    {
      "id": 22,
      "title": "Validate original chunk provenance",
      "phase": "Build the lexical retriever",
      "path": "src/bm25_keyword_retriever/retriever.py",
      "snapshot": "import math\nfrom dataclasses import asdict, dataclass\n\nfrom dense_vector_retriever.retriever import RankedHit, validate_k\nfrom document_chunker.chunk import Chunk\nfrom llama_index.core.schema import TextNode\nfrom llama_index.retrievers.bm25 import BM25Retriever\nfrom qdrant_document_index.index import point_id\n\nTOKEN_PATTERN = r\"(?u)\\b\\w+(?:[-.]\\w+)*\\b\"\nPOLICY = \"en-stopwords-lower-no-stem-compound-v1\"\n\n\ndef lexical_node(chunk: Chunk) -> TextNode:\n    if not chunk.file or chunk.page < 1 or not chunk.text.strip():\n        raise ValueError(\"Invalid source chunk provenance.\")\n    if chunk.start < 0 or chunk.end - chunk.start != len(chunk.text):\n        raise ValueError(\"Invalid source chunk offsets.\")\n",
      "highlight": [
        [
          14,
          18
        ]
      ],
      "goal": "Validate original chunk provenance",
      "mentor": [
        "The token policy is fixed. Before creating a search node, validate its existing source and character offsets so retrieval results can still point back to original document text."
      ],
      "check": "What do chunk offsets describe?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:22"
    },
    {
      "id": 23,
      "title": "Reuse the original point ID without indexing metadata",
      "phase": "Build the lexical retriever",
      "path": "src/bm25_keyword_retriever/retriever.py",
      "snapshot": "import math\nfrom dataclasses import asdict, dataclass\n\nfrom dense_vector_retriever.retriever import RankedHit, validate_k\nfrom document_chunker.chunk import Chunk\nfrom llama_index.core.schema import TextNode\nfrom llama_index.retrievers.bm25 import BM25Retriever\nfrom qdrant_document_index.index import point_id\n\nTOKEN_PATTERN = r\"(?u)\\b\\w+(?:[-.]\\w+)*\\b\"\nPOLICY = \"en-stopwords-lower-no-stem-compound-v1\"\n\n\ndef lexical_node(chunk: Chunk) -> TextNode:\n    if not chunk.file or chunk.page < 1 or not chunk.text.strip():\n        raise ValueError(\"Invalid source chunk provenance.\")\n    if chunk.start < 0 or chunk.end - chunk.start != len(chunk.text):\n        raise ValueError(\"Invalid source chunk offsets.\")\n    metadata = asdict(chunk)\n    text = metadata.pop(\"text\")\n    return TextNode(id_=point_id(chunk.node_id), text=text, metadata=metadata,\n                    excluded_embed_metadata_keys=list(metadata))\n",
      "highlight": [
        [
          19,
          22
        ]
      ],
      "goal": "Reuse the original point ID without indexing metadata",
      "mentor": [
        "The chunk is valid. Convert it to a LlamaIndex node with the same deterministic identifier as Qdrant, and prevent source filenames or hashes from becoming searchable words."
      ],
      "check": "Why exclude metadata from BM25 text?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:23"
    },
    {
      "id": 24,
      "title": "Define the typed keyword search response",
      "phase": "Build the lexical retriever",
      "path": "src/bm25_keyword_retriever/retriever.py",
      "snapshot": "import math\nfrom dataclasses import asdict, dataclass\n\nfrom dense_vector_retriever.retriever import RankedHit, validate_k\nfrom document_chunker.chunk import Chunk\nfrom llama_index.core.schema import TextNode\nfrom llama_index.retrievers.bm25 import BM25Retriever\nfrom qdrant_document_index.index import point_id\n\nTOKEN_PATTERN = r\"(?u)\\b\\w+(?:[-.]\\w+)*\\b\"\nPOLICY = \"en-stopwords-lower-no-stem-compound-v1\"\n\n\ndef lexical_node(chunk: Chunk) -> TextNode:\n    if not chunk.file or chunk.page < 1 or not chunk.text.strip():\n        raise ValueError(\"Invalid source chunk provenance.\")\n    if chunk.start < 0 or chunk.end - chunk.start != len(chunk.text):\n        raise ValueError(\"Invalid source chunk offsets.\")\n    metadata = asdict(chunk)\n    text = metadata.pop(\"text\")\n    return TextNode(id_=point_id(chunk.node_id), text=text, metadata=metadata,\n                    excluded_embed_metadata_keys=list(metadata))\n\n\n@dataclass(frozen=True)\nclass KeywordResponse:\n    question: str\n    k: int\n    hits: tuple[RankedHit, ...]\n",
      "highlight": [
        [
          25,
          29
        ]
      ],
      "goal": "Define the typed keyword search response",
      "mentor": [
        "The node conversion preserves the common identity and evidence. Define a compact response record for a keyword query with its original question, requested limit and ranked results."
      ],
      "check": "Why return k with the hits?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:24"
    },
    {
      "id": 25,
      "title": "Construct and validate the lexical node set",
      "phase": "Build the lexical retriever",
      "path": "src/bm25_keyword_retriever/retriever.py",
      "snapshot": "import math\nfrom dataclasses import asdict, dataclass\n\nfrom dense_vector_retriever.retriever import RankedHit, validate_k\nfrom document_chunker.chunk import Chunk\nfrom llama_index.core.schema import TextNode\nfrom llama_index.retrievers.bm25 import BM25Retriever\nfrom qdrant_document_index.index import point_id\n\nTOKEN_PATTERN = r\"(?u)\\b\\w+(?:[-.]\\w+)*\\b\"\nPOLICY = \"en-stopwords-lower-no-stem-compound-v1\"\n\n\ndef lexical_node(chunk: Chunk) -> TextNode:\n    if not chunk.file or chunk.page < 1 or not chunk.text.strip():\n        raise ValueError(\"Invalid source chunk provenance.\")\n    if chunk.start < 0 or chunk.end - chunk.start != len(chunk.text):\n        raise ValueError(\"Invalid source chunk offsets.\")\n    metadata = asdict(chunk)\n    text = metadata.pop(\"text\")\n    return TextNode(id_=point_id(chunk.node_id), text=text, metadata=metadata,\n                    excluded_embed_metadata_keys=list(metadata))\n\n\n@dataclass(frozen=True)\nclass KeywordResponse:\n    question: str\n    k: int\n    hits: tuple[RankedHit, ...]\n\n\nclass KeywordRetriever:\n    def __init__(self, chunks: list[Chunk]):\n        self.nodes = [lexical_node(chunk) for chunk in chunks]\n        self.by_id = {node.node_id: node for node in self.nodes}\n        if len(self.by_id) != len(self.nodes):\n            raise ValueError(\"Duplicate chunk node ID.\")\n",
      "highlight": [
        [
          32,
          37
        ]
      ],
      "goal": "Construct and validate the lexical node set",
      "mentor": [
        "With our response defined, begin the retriever class. Convert every original chunk into a node and build a lookup by point ID before constructing the BM25 index."
      ],
      "check": "Why reject duplicate source node IDs?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:25"
    },
    {
      "id": 26,
      "title": "Build the real BM25 index over all nodes",
      "phase": "Build the lexical retriever",
      "path": "src/bm25_keyword_retriever/retriever.py",
      "snapshot": "import math\nfrom dataclasses import asdict, dataclass\n\nfrom dense_vector_retriever.retriever import RankedHit, validate_k\nfrom document_chunker.chunk import Chunk\nfrom llama_index.core.schema import TextNode\nfrom llama_index.retrievers.bm25 import BM25Retriever\nfrom qdrant_document_index.index import point_id\n\nTOKEN_PATTERN = r\"(?u)\\b\\w+(?:[-.]\\w+)*\\b\"\nPOLICY = \"en-stopwords-lower-no-stem-compound-v1\"\n\n\ndef lexical_node(chunk: Chunk) -> TextNode:\n    if not chunk.file or chunk.page < 1 or not chunk.text.strip():\n        raise ValueError(\"Invalid source chunk provenance.\")\n    if chunk.start < 0 or chunk.end - chunk.start != len(chunk.text):\n        raise ValueError(\"Invalid source chunk offsets.\")\n    metadata = asdict(chunk)\n    text = metadata.pop(\"text\")\n    return TextNode(id_=point_id(chunk.node_id), text=text, metadata=metadata,\n                    excluded_embed_metadata_keys=list(metadata))\n\n\n@dataclass(frozen=True)\nclass KeywordResponse:\n    question: str\n    k: int\n    hits: tuple[RankedHit, ...]\n\n\nclass KeywordRetriever:\n    def __init__(self, chunks: list[Chunk]):\n        self.nodes = [lexical_node(chunk) for chunk in chunks]\n        self.by_id = {node.node_id: node for node in self.nodes}\n        if len(self.by_id) != len(self.nodes):\n            raise ValueError(\"Duplicate chunk node ID.\")\n        self.engine = BM25Retriever.from_defaults(\n            nodes=self.nodes, similarity_top_k=len(self.nodes), language=\"en\",\n            skip_stemming=True, token_pattern=TOKEN_PATTERN,\n        ) if self.nodes else None\n",
      "highlight": [
        [
          38,
          41
        ]
      ],
      "goal": "Build the real BM25 index over all nodes",
      "mentor": [
        "Our nodes are unique. Construct LlamaIndex BM25 with English stopwords, no stemming, and the compound-token pattern; retrieve all candidates so zero-score filtering and deterministic ties are possible."
      ],
      "check": "Why disable stemming in this identifier-focused lesson?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:26"
    },
    {
      "id": 27,
      "title": "Validate search input and handle an empty index",
      "phase": "Build the lexical retriever",
      "path": "src/bm25_keyword_retriever/retriever.py",
      "snapshot": "import math\nfrom dataclasses import asdict, dataclass\n\nfrom dense_vector_retriever.retriever import RankedHit, validate_k\nfrom document_chunker.chunk import Chunk\nfrom llama_index.core.schema import TextNode\nfrom llama_index.retrievers.bm25 import BM25Retriever\nfrom qdrant_document_index.index import point_id\n\nTOKEN_PATTERN = r\"(?u)\\b\\w+(?:[-.]\\w+)*\\b\"\nPOLICY = \"en-stopwords-lower-no-stem-compound-v1\"\n\n\ndef lexical_node(chunk: Chunk) -> TextNode:\n    if not chunk.file or chunk.page < 1 or not chunk.text.strip():\n        raise ValueError(\"Invalid source chunk provenance.\")\n    if chunk.start < 0 or chunk.end - chunk.start != len(chunk.text):\n        raise ValueError(\"Invalid source chunk offsets.\")\n    metadata = asdict(chunk)\n    text = metadata.pop(\"text\")\n    return TextNode(id_=point_id(chunk.node_id), text=text, metadata=metadata,\n                    excluded_embed_metadata_keys=list(metadata))\n\n\n@dataclass(frozen=True)\nclass KeywordResponse:\n    question: str\n    k: int\n    hits: tuple[RankedHit, ...]\n\n\nclass KeywordRetriever:\n    def __init__(self, chunks: list[Chunk]):\n        self.nodes = [lexical_node(chunk) for chunk in chunks]\n        self.by_id = {node.node_id: node for node in self.nodes}\n        if len(self.by_id) != len(self.nodes):\n            raise ValueError(\"Duplicate chunk node ID.\")\n        self.engine = BM25Retriever.from_defaults(\n            nodes=self.nodes, similarity_top_k=len(self.nodes), language=\"en\",\n            skip_stemming=True, token_pattern=TOKEN_PATTERN,\n        ) if self.nodes else None\n\n    def search(self, question: str, k: int = 3) -> KeywordResponse:\n        validate_k(k)\n        if not isinstance(question, str) or not question.strip():\n            raise ValueError(\"Question must not be empty.\")\n        question = question.strip()\n        if self.engine is None:\n            return KeywordResponse(question, k, ())\n",
      "highlight": [
        [
          43,
          49
        ]
      ],
      "goal": "Validate search input and handle an empty index",
      "mentor": [
        "The index is ready for a question. Apply the earlier top-k guard, reject missing text, trim surrounding whitespace and immediately handle a collection containing no document nodes."
      ],
      "check": "Should an empty collection return invented hits?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:27"
    },
    {
      "id": 28,
      "title": "Obtain real BM25 scores and discard zero matches",
      "phase": "Build the lexical retriever",
      "path": "src/bm25_keyword_retriever/retriever.py",
      "snapshot": "import math\nfrom dataclasses import asdict, dataclass\n\nfrom dense_vector_retriever.retriever import RankedHit, validate_k\nfrom document_chunker.chunk import Chunk\nfrom llama_index.core.schema import TextNode\nfrom llama_index.retrievers.bm25 import BM25Retriever\nfrom qdrant_document_index.index import point_id\n\nTOKEN_PATTERN = r\"(?u)\\b\\w+(?:[-.]\\w+)*\\b\"\nPOLICY = \"en-stopwords-lower-no-stem-compound-v1\"\n\n\ndef lexical_node(chunk: Chunk) -> TextNode:\n    if not chunk.file or chunk.page < 1 or not chunk.text.strip():\n        raise ValueError(\"Invalid source chunk provenance.\")\n    if chunk.start < 0 or chunk.end - chunk.start != len(chunk.text):\n        raise ValueError(\"Invalid source chunk offsets.\")\n    metadata = asdict(chunk)\n    text = metadata.pop(\"text\")\n    return TextNode(id_=point_id(chunk.node_id), text=text, metadata=metadata,\n                    excluded_embed_metadata_keys=list(metadata))\n\n\n@dataclass(frozen=True)\nclass KeywordResponse:\n    question: str\n    k: int\n    hits: tuple[RankedHit, ...]\n\n\nclass KeywordRetriever:\n    def __init__(self, chunks: list[Chunk]):\n        self.nodes = [lexical_node(chunk) for chunk in chunks]\n        self.by_id = {node.node_id: node for node in self.nodes}\n        if len(self.by_id) != len(self.nodes):\n            raise ValueError(\"Duplicate chunk node ID.\")\n        self.engine = BM25Retriever.from_defaults(\n            nodes=self.nodes, similarity_top_k=len(self.nodes), language=\"en\",\n            skip_stemming=True, token_pattern=TOKEN_PATTERN,\n        ) if self.nodes else None\n\n    def search(self, question: str, k: int = 3) -> KeywordResponse:\n        validate_k(k)\n        if not isinstance(question, str) or not question.strip():\n            raise ValueError(\"Question must not be empty.\")\n        question = question.strip()\n        if self.engine is None:\n            return KeywordResponse(question, k, ())\n        matches = []\n        for scored in self.engine.retrieve(question):\n            if scored.score is None or not math.isfinite(scored.score):\n                raise ValueError(\"Invalid lexical score.\")\n            if scored.score <= 0:\n                continue\n",
      "highlight": [
        [
          50,
          55
        ]
      ],
      "goal": "Obtain real BM25 scores and discard zero matches",
      "mentor": [
        "The input is valid, so ask LlamaIndex to score the question. Reject invalid numeric values and discard nonpositive candidates instead of giving the learner arbitrary zero-score evidence."
      ],
      "check": "Why remove zero-score results?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:28"
    },
    {
      "id": 29,
      "title": "Recover the exact original passage and metadata",
      "phase": "Build the lexical retriever",
      "path": "src/bm25_keyword_retriever/retriever.py",
      "snapshot": "import math\nfrom dataclasses import asdict, dataclass\n\nfrom dense_vector_retriever.retriever import RankedHit, validate_k\nfrom document_chunker.chunk import Chunk\nfrom llama_index.core.schema import TextNode\nfrom llama_index.retrievers.bm25 import BM25Retriever\nfrom qdrant_document_index.index import point_id\n\nTOKEN_PATTERN = r\"(?u)\\b\\w+(?:[-.]\\w+)*\\b\"\nPOLICY = \"en-stopwords-lower-no-stem-compound-v1\"\n\n\ndef lexical_node(chunk: Chunk) -> TextNode:\n    if not chunk.file or chunk.page < 1 or not chunk.text.strip():\n        raise ValueError(\"Invalid source chunk provenance.\")\n    if chunk.start < 0 or chunk.end - chunk.start != len(chunk.text):\n        raise ValueError(\"Invalid source chunk offsets.\")\n    metadata = asdict(chunk)\n    text = metadata.pop(\"text\")\n    return TextNode(id_=point_id(chunk.node_id), text=text, metadata=metadata,\n                    excluded_embed_metadata_keys=list(metadata))\n\n\n@dataclass(frozen=True)\nclass KeywordResponse:\n    question: str\n    k: int\n    hits: tuple[RankedHit, ...]\n\n\nclass KeywordRetriever:\n    def __init__(self, chunks: list[Chunk]):\n        self.nodes = [lexical_node(chunk) for chunk in chunks]\n        self.by_id = {node.node_id: node for node in self.nodes}\n        if len(self.by_id) != len(self.nodes):\n            raise ValueError(\"Duplicate chunk node ID.\")\n        self.engine = BM25Retriever.from_defaults(\n            nodes=self.nodes, similarity_top_k=len(self.nodes), language=\"en\",\n            skip_stemming=True, token_pattern=TOKEN_PATTERN,\n        ) if self.nodes else None\n\n    def search(self, question: str, k: int = 3) -> KeywordResponse:\n        validate_k(k)\n        if not isinstance(question, str) or not question.strip():\n            raise ValueError(\"Question must not be empty.\")\n        question = question.strip()\n        if self.engine is None:\n            return KeywordResponse(question, k, ())\n        matches = []\n        for scored in self.engine.retrieve(question):\n            if scored.score is None or not math.isfinite(scored.score):\n                raise ValueError(\"Invalid lexical score.\")\n            if scored.score <= 0:\n                continue\n            node = self.by_id[scored.node.node_id]\n            if scored.node.text != node.text or scored.node.metadata != node.metadata:\n                raise ValueError(\"Returned chunk provenance mismatch.\")\n            m = node.metadata\n            matches.append((float(scored.score), node.node_id, m, node.text))\n",
      "highlight": [
        [
          56,
          60
        ]
      ],
      "goal": "Recover the exact original passage and metadata",
      "mentor": [
        "The candidate has a positive lexical score. Recover its canonical source node by point ID and verify the returned text and metadata have not changed during library retrieval."
      ],
      "check": "What is preserved in the returned evidence?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:29"
    },
    {
      "id": 30,
      "title": "Sort evidence, limit k and return ranked hits",
      "phase": "Build the lexical retriever",
      "path": "src/bm25_keyword_retriever/retriever.py",
      "snapshot": "import math\nfrom dataclasses import asdict, dataclass\n\nfrom dense_vector_retriever.retriever import RankedHit, validate_k\nfrom document_chunker.chunk import Chunk\nfrom llama_index.core.schema import TextNode\nfrom llama_index.retrievers.bm25 import BM25Retriever\nfrom qdrant_document_index.index import point_id\n\nTOKEN_PATTERN = r\"(?u)\\b\\w+(?:[-.]\\w+)*\\b\"\nPOLICY = \"en-stopwords-lower-no-stem-compound-v1\"\n\n\ndef lexical_node(chunk: Chunk) -> TextNode:\n    if not chunk.file or chunk.page < 1 or not chunk.text.strip():\n        raise ValueError(\"Invalid source chunk provenance.\")\n    if chunk.start < 0 or chunk.end - chunk.start != len(chunk.text):\n        raise ValueError(\"Invalid source chunk offsets.\")\n    metadata = asdict(chunk)\n    text = metadata.pop(\"text\")\n    return TextNode(id_=point_id(chunk.node_id), text=text, metadata=metadata,\n                    excluded_embed_metadata_keys=list(metadata))\n\n\n@dataclass(frozen=True)\nclass KeywordResponse:\n    question: str\n    k: int\n    hits: tuple[RankedHit, ...]\n\n\nclass KeywordRetriever:\n    def __init__(self, chunks: list[Chunk]):\n        self.nodes = [lexical_node(chunk) for chunk in chunks]\n        self.by_id = {node.node_id: node for node in self.nodes}\n        if len(self.by_id) != len(self.nodes):\n            raise ValueError(\"Duplicate chunk node ID.\")\n        self.engine = BM25Retriever.from_defaults(\n            nodes=self.nodes, similarity_top_k=len(self.nodes), language=\"en\",\n            skip_stemming=True, token_pattern=TOKEN_PATTERN,\n        ) if self.nodes else None\n\n    def search(self, question: str, k: int = 3) -> KeywordResponse:\n        validate_k(k)\n        if not isinstance(question, str) or not question.strip():\n            raise ValueError(\"Question must not be empty.\")\n        question = question.strip()\n        if self.engine is None:\n            return KeywordResponse(question, k, ())\n        matches = []\n        for scored in self.engine.retrieve(question):\n            if scored.score is None or not math.isfinite(scored.score):\n                raise ValueError(\"Invalid lexical score.\")\n            if scored.score <= 0:\n                continue\n            node = self.by_id[scored.node.node_id]\n            if scored.node.text != node.text or scored.node.metadata != node.metadata:\n                raise ValueError(\"Returned chunk provenance mismatch.\")\n            m = node.metadata\n            matches.append((float(scored.score), node.node_id, m, node.text))\n        matches.sort(key=lambda row: (-row[0], row[1]))\n        hits = tuple(RankedHit(identifier, m[\"node_id\"], m[\"file\"], m[\"page\"],\n                               m[\"page_label\"], m[\"start\"], m[\"end\"], text, score, rank)\n                     for rank, (score, identifier, m, text) in enumerate(matches[:k], 1))\n        return KeywordResponse(question, k, hits)\n",
      "highlight": [
        [
          61,
          65
        ]
      ],
      "goal": "Sort evidence, limit k and return ranked hits",
      "mentor": [
        "The positive candidates are verified. Sort by descending lexical score and point ID to break ties, then build at most k results without changing their raw scores."
      ],
      "check": "How are equal BM25 scores ordered?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:30"
    },
    {
      "id": 31,
      "title": "Create src/bm25_keyword_retriever/experiment.py",
      "phase": "Compare exact codes and paraphrases",
      "path": "src/bm25_keyword_retriever/experiment.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create src/bm25_keyword_retriever/experiment.py",
      "mentor": [
        "Create the empty src/bm25_keyword_retriever/experiment.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible."
      ],
      "check": "Why create src/bm25_keyword_retriever/experiment.py before its first edit?",
      "links": [],
      "command": "touch src/bm25_keyword_retriever/experiment.py",
      "output": "Expected: empty src/bm25_keyword_retriever/experiment.py created.",
      "focus": null,
      "eventId": "file:src/bm25_keyword_retriever/experiment.py"
    },
    {
      "id": 32,
      "title": "Import the existing frozen experiment utilities",
      "phase": "Compare exact codes and paraphrases",
      "path": "src/bm25_keyword_retriever/experiment.py",
      "snapshot": "import hashlib\nimport json\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nfrom chunk_size_benchmark.benchmark import freeze_corpus\nfrom chunk_size_benchmark.metrics import hit_at_k, hit_rate\nfrom chunk_size_benchmark.window import WindowEncoder\n",
      "highlight": [
        [
          1,
          8
        ]
      ],
      "goal": "Import the existing frozen experiment utilities",
      "mentor": [
        "The keyword retriever now has a stable public search interface. Prepare the comparison module with file hashing, temporary paths, corpus validation and the existing page-hit metric."
      ],
      "check": "Why reuse M07 hit-rate functions?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:32"
    },
    {
      "id": 33,
      "title": "Import the real dense retrieval dependencies",
      "phase": "Compare exact codes and paraphrases",
      "path": "src/bm25_keyword_retriever/experiment.py",
      "snapshot": "import hashlib\nimport json\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nfrom chunk_size_benchmark.benchmark import freeze_corpus\nfrom chunk_size_benchmark.metrics import hit_at_k, hit_rate\nfrom chunk_size_benchmark.window import WindowEncoder\nfrom dense_vector_retriever.retriever import DenseRetriever\nfrom document_chunker.chunk import ChunkConfig, chunk_pages\nfrom local_text_embedding.bge import BgeEncoder\nfrom local_text_embedding.pipeline import embed_chunks\nfrom page_ingest.records import PageRecord\nfrom qdrant_client import QdrantClient\nfrom qdrant_document_index.index import Contract, DocumentIndex\n",
      "highlight": [
        [
          9,
          15
        ]
      ],
      "goal": "Import the real dense retrieval dependencies",
      "mentor": [
        "The shared metrics are available. Import the original chunker, pinned BGE model, Qdrant store and dense retriever so lexical and semantic retrieval can be compared on identical chunks."
      ],
      "check": "Which retrieval method requires the embedding model?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:33"
    },
    {
      "id": 34,
      "title": "Define a teaching fixture with codes and paraphrases",
      "phase": "Compare exact codes and paraphrases",
      "path": "src/bm25_keyword_retriever/experiment.py",
      "snapshot": "import hashlib\nimport json\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nfrom chunk_size_benchmark.benchmark import freeze_corpus\nfrom chunk_size_benchmark.metrics import hit_at_k, hit_rate\nfrom chunk_size_benchmark.window import WindowEncoder\nfrom dense_vector_retriever.retriever import DenseRetriever\nfrom document_chunker.chunk import ChunkConfig, chunk_pages\nfrom local_text_embedding.bge import BgeEncoder\nfrom local_text_embedding.pipeline import embed_chunks\nfrom page_ingest.records import PageRecord\nfrom qdrant_client import QdrantClient\nfrom qdrant_document_index.index import Contract, DocumentIndex\n\nfrom .retriever import KeywordRetriever, POLICY\n\nSIZE, K = 256, 5\nPASSAGES = (\n    \"Northstar Gateway reports ERR-42 when the TLS certificate expires.\",\n    \"Northstar Gateway reports ERR-43 when a disk fills up.\",\n    \"A database index lets a query locate matching records quickly without scanning each row.\",\n    \"A green parrot feeds on berries in a tropical forest.\",\n)\n",
      "highlight": [
        [
          17,
          25
        ]
      ],
      "goal": "Define a teaching fixture with codes and paraphrases",
      "mentor": [
        "The real comparison dependencies are ready. Choose four controlled fixture passages, including two similar codes, one acronym, a meaningful database passage and unrelated text for contrast."
      ],
      "check": "What makes these teaching passages a controlled fixture?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:34"
    },
    {
      "id": 35,
      "title": "Choose the four teaching questions",
      "phase": "Compare exact codes and paraphrases",
      "path": "src/bm25_keyword_retriever/experiment.py",
      "snapshot": "import hashlib\nimport json\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nfrom chunk_size_benchmark.benchmark import freeze_corpus\nfrom chunk_size_benchmark.metrics import hit_at_k, hit_rate\nfrom chunk_size_benchmark.window import WindowEncoder\nfrom dense_vector_retriever.retriever import DenseRetriever\nfrom document_chunker.chunk import ChunkConfig, chunk_pages\nfrom local_text_embedding.bge import BgeEncoder\nfrom local_text_embedding.pipeline import embed_chunks\nfrom page_ingest.records import PageRecord\nfrom qdrant_client import QdrantClient\nfrom qdrant_document_index.index import Contract, DocumentIndex\n\nfrom .retriever import KeywordRetriever, POLICY\n\nSIZE, K = 256, 5\nPASSAGES = (\n    \"Northstar Gateway reports ERR-42 when the TLS certificate expires.\",\n    \"Northstar Gateway reports ERR-43 when a disk fills up.\",\n    \"A database index lets a query locate matching records quickly without scanning each row.\",\n    \"A green parrot feeds on berries in a tropical forest.\",\n)\nQUERIES = (\"ERR-42\", \"Northstar\", \"TLS\", \"speedy lookups\")\n",
      "highlight": [
        [
          26,
          26
        ]
      ],
      "goal": "Choose the four teaching questions",
      "mentor": [
        "The fixture passages are explicit. Define exact-code, product-name, acronym and no-shared-word paraphrase questions so we can observe where keyword matching succeeds and where semantic retrieval adds value."
      ],
      "check": "Which question tests semantic meaning without shared words?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:35"
    },
    {
      "id": 36,
      "title": "Create the original page-aware fixture chunks",
      "phase": "Compare exact codes and paraphrases",
      "path": "src/bm25_keyword_retriever/experiment.py",
      "snapshot": "import hashlib\nimport json\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nfrom chunk_size_benchmark.benchmark import freeze_corpus\nfrom chunk_size_benchmark.metrics import hit_at_k, hit_rate\nfrom chunk_size_benchmark.window import WindowEncoder\nfrom dense_vector_retriever.retriever import DenseRetriever\nfrom document_chunker.chunk import ChunkConfig, chunk_pages\nfrom local_text_embedding.bge import BgeEncoder\nfrom local_text_embedding.pipeline import embed_chunks\nfrom page_ingest.records import PageRecord\nfrom qdrant_client import QdrantClient\nfrom qdrant_document_index.index import Contract, DocumentIndex\n\nfrom .retriever import KeywordRetriever, POLICY\n\nSIZE, K = 256, 5\nPASSAGES = (\n    \"Northstar Gateway reports ERR-42 when the TLS certificate expires.\",\n    \"Northstar Gateway reports ERR-43 when a disk fills up.\",\n    \"A database index lets a query locate matching records quickly without scanning each row.\",\n    \"A green parrot feeds on berries in a tropical forest.\",\n)\nQUERIES = (\"ERR-42\", \"Northstar\", \"TLS\", \"speedy lookups\")\n\n\ndef fixture_chunks():\n    pages = [PageRecord(\"demo.pdf\", i, str(i), \"physical_index\", \"text\", text, text)\n             for i, text in enumerate(PASSAGES, 1)]\n    return chunk_pages(pages, ChunkConfig(SIZE))\n",
      "highlight": [
        [
          29,
          32
        ]
      ],
      "goal": "Create the original page-aware fixture chunks",
      "mentor": [
        "The passages and questions have been chosen. Construct page records from the teaching passages and call the earlier chunker at the same 256-token target used by M07."
      ],
      "check": "Why not invent separate chunk IDs for the fixture?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:36"
    },
    {
      "id": 37,
      "title": "Serialize comparable ranked references",
      "phase": "Compare exact codes and paraphrases",
      "path": "src/bm25_keyword_retriever/experiment.py",
      "snapshot": "import hashlib\nimport json\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nfrom chunk_size_benchmark.benchmark import freeze_corpus\nfrom chunk_size_benchmark.metrics import hit_at_k, hit_rate\nfrom chunk_size_benchmark.window import WindowEncoder\nfrom dense_vector_retriever.retriever import DenseRetriever\nfrom document_chunker.chunk import ChunkConfig, chunk_pages\nfrom local_text_embedding.bge import BgeEncoder\nfrom local_text_embedding.pipeline import embed_chunks\nfrom page_ingest.records import PageRecord\nfrom qdrant_client import QdrantClient\nfrom qdrant_document_index.index import Contract, DocumentIndex\n\nfrom .retriever import KeywordRetriever, POLICY\n\nSIZE, K = 256, 5\nPASSAGES = (\n    \"Northstar Gateway reports ERR-42 when the TLS certificate expires.\",\n    \"Northstar Gateway reports ERR-43 when a disk fills up.\",\n    \"A database index lets a query locate matching records quickly without scanning each row.\",\n    \"A green parrot feeds on berries in a tropical forest.\",\n)\nQUERIES = (\"ERR-42\", \"Northstar\", \"TLS\", \"speedy lookups\")\n\n\ndef fixture_chunks():\n    pages = [PageRecord(\"demo.pdf\", i, str(i), \"physical_index\", \"text\", text, text)\n             for i, text in enumerate(PASSAGES, 1)]\n    return chunk_pages(pages, ChunkConfig(SIZE))\n\n\ndef references(hits):\n    return [{\"rank\": h.rank, \"node_id\": h.node_id, \"point_id\": h.point_id,\n             \"file\": h.file, \"page\": h.page, \"score\": h.score} for h in hits]\n",
      "highlight": [
        [
          35,
          37
        ]
      ],
      "goal": "Serialize comparable ranked references",
      "mentor": [
        "The original fixture chunks are ready. Create a compact report view that retains rank, both IDs, file, page and score without confusing lexical and cosine score scales."
      ],
      "check": "Can a BM25 score be directly compared with cosine similarity?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:37"
    },
    {
      "id": 38,
      "title": "Build both indexes on the same fixture chunks",
      "phase": "Compare exact codes and paraphrases",
      "path": "src/bm25_keyword_retriever/experiment.py",
      "snapshot": "import hashlib\nimport json\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nfrom chunk_size_benchmark.benchmark import freeze_corpus\nfrom chunk_size_benchmark.metrics import hit_at_k, hit_rate\nfrom chunk_size_benchmark.window import WindowEncoder\nfrom dense_vector_retriever.retriever import DenseRetriever\nfrom document_chunker.chunk import ChunkConfig, chunk_pages\nfrom local_text_embedding.bge import BgeEncoder\nfrom local_text_embedding.pipeline import embed_chunks\nfrom page_ingest.records import PageRecord\nfrom qdrant_client import QdrantClient\nfrom qdrant_document_index.index import Contract, DocumentIndex\n\nfrom .retriever import KeywordRetriever, POLICY\n\nSIZE, K = 256, 5\nPASSAGES = (\n    \"Northstar Gateway reports ERR-42 when the TLS certificate expires.\",\n    \"Northstar Gateway reports ERR-43 when a disk fills up.\",\n    \"A database index lets a query locate matching records quickly without scanning each row.\",\n    \"A green parrot feeds on berries in a tropical forest.\",\n)\nQUERIES = (\"ERR-42\", \"Northstar\", \"TLS\", \"speedy lookups\")\n\n\ndef fixture_chunks():\n    pages = [PageRecord(\"demo.pdf\", i, str(i), \"physical_index\", \"text\", text, text)\n             for i, text in enumerate(PASSAGES, 1)]\n    return chunk_pages(pages, ChunkConfig(SIZE))\n\n\ndef references(hits):\n    return [{\"rank\": h.rank, \"node_id\": h.node_id, \"point_id\": h.point_id,\n             \"file\": h.file, \"page\": h.page, \"score\": h.score} for h in hits]\n\n\ndef compare_fixture(model_dir: Path) -> dict:\n    chunks = fixture_chunks()\n    sparse = KeywordRetriever(chunks)\n    encoder = WindowEncoder(BgeEncoder(model_dir))\n    embedded = embed_chunks(chunks, encoder)\n    contract = Contract(encoder.model_id, embedded[0].embedding.dimensions)\n    with TemporaryDirectory(prefix=\"bm25-fixture-\") as folder:\n        client = QdrantClient(path=folder)\n",
      "highlight": [
        [
          40,
          47
        ]
      ],
      "goal": "Build both indexes on the same fixture chunks",
      "mentor": [
        "The reference serializer is ready. Create the lexical index and embed the identical chunks using actual BGE CPU inference, then open a disposable local Qdrant database."
      ],
      "check": "What stays identical between the fixture retrievers?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:38"
    },
    {
      "id": 39,
      "title": "Assert identical point IDs and compare actual search rankings",
      "phase": "Compare exact codes and paraphrases",
      "path": "src/bm25_keyword_retriever/experiment.py",
      "snapshot": "import hashlib\nimport json\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nfrom chunk_size_benchmark.benchmark import freeze_corpus\nfrom chunk_size_benchmark.metrics import hit_at_k, hit_rate\nfrom chunk_size_benchmark.window import WindowEncoder\nfrom dense_vector_retriever.retriever import DenseRetriever\nfrom document_chunker.chunk import ChunkConfig, chunk_pages\nfrom local_text_embedding.bge import BgeEncoder\nfrom local_text_embedding.pipeline import embed_chunks\nfrom page_ingest.records import PageRecord\nfrom qdrant_client import QdrantClient\nfrom qdrant_document_index.index import Contract, DocumentIndex\n\nfrom .retriever import KeywordRetriever, POLICY\n\nSIZE, K = 256, 5\nPASSAGES = (\n    \"Northstar Gateway reports ERR-42 when the TLS certificate expires.\",\n    \"Northstar Gateway reports ERR-43 when a disk fills up.\",\n    \"A database index lets a query locate matching records quickly without scanning each row.\",\n    \"A green parrot feeds on berries in a tropical forest.\",\n)\nQUERIES = (\"ERR-42\", \"Northstar\", \"TLS\", \"speedy lookups\")\n\n\ndef fixture_chunks():\n    pages = [PageRecord(\"demo.pdf\", i, str(i), \"physical_index\", \"text\", text, text)\n             for i, text in enumerate(PASSAGES, 1)]\n    return chunk_pages(pages, ChunkConfig(SIZE))\n\n\ndef references(hits):\n    return [{\"rank\": h.rank, \"node_id\": h.node_id, \"point_id\": h.point_id,\n             \"file\": h.file, \"page\": h.page, \"score\": h.score} for h in hits]\n\n\ndef compare_fixture(model_dir: Path) -> dict:\n    chunks = fixture_chunks()\n    sparse = KeywordRetriever(chunks)\n    encoder = WindowEncoder(BgeEncoder(model_dir))\n    embedded = embed_chunks(chunks, encoder)\n    contract = Contract(encoder.model_id, embedded[0].embedding.dimensions)\n    with TemporaryDirectory(prefix=\"bm25-fixture-\") as folder:\n        client = QdrantClient(path=folder)\n        try:\n            index = DocumentIndex(client, \"keyword_demo\", contract, create=True)\n            point_ids = index.add(embedded)\n            if set(point_ids) != set(sparse.by_id):\n                raise ValueError(\"Dense and lexical point IDs differ.\")\n            dense = DenseRetriever(index, encoder)\n            rows = [{\"question\": q, \"lexical\": references(sparse.search(q, 3).hits),\n                     \"dense\": references(dense.search(q, 3).hits)} for q in QUERIES]\n",
      "highlight": [
        [
          48,
          55
        ]
      ],
      "goal": "Assert identical point IDs and compare actual search rankings",
      "mentor": [
        "The local database is open. Add embedded copies of the same nodes, check exact point identity equality, and run every fixture question through both actual retrieval methods."
      ],
      "check": "How does the fixture prove matching index identity sets?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:39"
    },
    {
      "id": 40,
      "title": "Close the temporary index and return observed comparisons",
      "phase": "Compare exact codes and paraphrases",
      "path": "src/bm25_keyword_retriever/experiment.py",
      "snapshot": "import hashlib\nimport json\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nfrom chunk_size_benchmark.benchmark import freeze_corpus\nfrom chunk_size_benchmark.metrics import hit_at_k, hit_rate\nfrom chunk_size_benchmark.window import WindowEncoder\nfrom dense_vector_retriever.retriever import DenseRetriever\nfrom document_chunker.chunk import ChunkConfig, chunk_pages\nfrom local_text_embedding.bge import BgeEncoder\nfrom local_text_embedding.pipeline import embed_chunks\nfrom page_ingest.records import PageRecord\nfrom qdrant_client import QdrantClient\nfrom qdrant_document_index.index import Contract, DocumentIndex\n\nfrom .retriever import KeywordRetriever, POLICY\n\nSIZE, K = 256, 5\nPASSAGES = (\n    \"Northstar Gateway reports ERR-42 when the TLS certificate expires.\",\n    \"Northstar Gateway reports ERR-43 when a disk fills up.\",\n    \"A database index lets a query locate matching records quickly without scanning each row.\",\n    \"A green parrot feeds on berries in a tropical forest.\",\n)\nQUERIES = (\"ERR-42\", \"Northstar\", \"TLS\", \"speedy lookups\")\n\n\ndef fixture_chunks():\n    pages = [PageRecord(\"demo.pdf\", i, str(i), \"physical_index\", \"text\", text, text)\n             for i, text in enumerate(PASSAGES, 1)]\n    return chunk_pages(pages, ChunkConfig(SIZE))\n\n\ndef references(hits):\n    return [{\"rank\": h.rank, \"node_id\": h.node_id, \"point_id\": h.point_id,\n             \"file\": h.file, \"page\": h.page, \"score\": h.score} for h in hits]\n\n\ndef compare_fixture(model_dir: Path) -> dict:\n    chunks = fixture_chunks()\n    sparse = KeywordRetriever(chunks)\n    encoder = WindowEncoder(BgeEncoder(model_dir))\n    embedded = embed_chunks(chunks, encoder)\n    contract = Contract(encoder.model_id, embedded[0].embedding.dimensions)\n    with TemporaryDirectory(prefix=\"bm25-fixture-\") as folder:\n        client = QdrantClient(path=folder)\n        try:\n            index = DocumentIndex(client, \"keyword_demo\", contract, create=True)\n            point_ids = index.add(embedded)\n            if set(point_ids) != set(sparse.by_id):\n                raise ValueError(\"Dense and lexical point IDs differ.\")\n            dense = DenseRetriever(index, encoder)\n            rows = [{\"question\": q, \"lexical\": references(sparse.search(q, 3).hits),\n                     \"dense\": references(dense.search(q, 3).hits)} for q in QUERIES]\n        finally:\n            client.close()\n    return {\"model_id\": encoder.model_id, \"point_ids\": sorted(point_ids), \"queries\": rows}\n",
      "highlight": [
        [
          56,
          58
        ]
      ],
      "goal": "Close the temporary index and return observed comparisons",
      "mentor": [
        "All four questions have been measured. Close the local database regardless of success, then return both actual rankings and the complete shared point identity set for inspection."
      ],
      "check": "Why close Qdrant in finally?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:40"
    },
    {
      "id": 41,
      "title": "Load and validate the frozen dense report",
      "phase": "Compare the frozen corpus",
      "path": "src/bm25_keyword_retriever/experiment.py",
      "snapshot": "import hashlib\nimport json\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nfrom chunk_size_benchmark.benchmark import freeze_corpus\nfrom chunk_size_benchmark.metrics import hit_at_k, hit_rate\nfrom chunk_size_benchmark.window import WindowEncoder\nfrom dense_vector_retriever.retriever import DenseRetriever\nfrom document_chunker.chunk import ChunkConfig, chunk_pages\nfrom local_text_embedding.bge import BgeEncoder\nfrom local_text_embedding.pipeline import embed_chunks\nfrom page_ingest.records import PageRecord\nfrom qdrant_client import QdrantClient\nfrom qdrant_document_index.index import Contract, DocumentIndex\n\nfrom .retriever import KeywordRetriever, POLICY\n\nSIZE, K = 256, 5\nPASSAGES = (\n    \"Northstar Gateway reports ERR-42 when the TLS certificate expires.\",\n    \"Northstar Gateway reports ERR-43 when a disk fills up.\",\n    \"A database index lets a query locate matching records quickly without scanning each row.\",\n    \"A green parrot feeds on berries in a tropical forest.\",\n)\nQUERIES = (\"ERR-42\", \"Northstar\", \"TLS\", \"speedy lookups\")\n\n\ndef fixture_chunks():\n    pages = [PageRecord(\"demo.pdf\", i, str(i), \"physical_index\", \"text\", text, text)\n             for i, text in enumerate(PASSAGES, 1)]\n    return chunk_pages(pages, ChunkConfig(SIZE))\n\n\ndef references(hits):\n    return [{\"rank\": h.rank, \"node_id\": h.node_id, \"point_id\": h.point_id,\n             \"file\": h.file, \"page\": h.page, \"score\": h.score} for h in hits]\n\n\ndef compare_fixture(model_dir: Path) -> dict:\n    chunks = fixture_chunks()\n    sparse = KeywordRetriever(chunks)\n    encoder = WindowEncoder(BgeEncoder(model_dir))\n    embedded = embed_chunks(chunks, encoder)\n    contract = Contract(encoder.model_id, embedded[0].embedding.dimensions)\n    with TemporaryDirectory(prefix=\"bm25-fixture-\") as folder:\n        client = QdrantClient(path=folder)\n        try:\n            index = DocumentIndex(client, \"keyword_demo\", contract, create=True)\n            point_ids = index.add(embedded)\n            if set(point_ids) != set(sparse.by_id):\n                raise ValueError(\"Dense and lexical point IDs differ.\")\n            dense = DenseRetriever(index, encoder)\n            rows = [{\"question\": q, \"lexical\": references(sparse.search(q, 3).hits),\n                     \"dense\": references(dense.search(q, 3).hits)} for q in QUERIES]\n        finally:\n            client.close()\n    return {\"model_id\": encoder.model_id, \"point_ids\": sorted(point_ids), \"queries\": rows}\n\n\ndef compare_corpus(corpus_dir: Path, baseline_path: Path) -> dict:\n    pages, questions, fingerprint = freeze_corpus(corpus_dir)\n    raw = baseline_path.read_bytes()\n    baseline = json.loads(raw)\n    if (baseline[\"schema\"] != \"d02-m07-v1\" or baseline[\"fingerprint\"] != fingerprint\n            or baseline[\"page_count\"] != len(pages) or baseline[\"k\"] != K\n            or SIZE not in baseline[\"winning_sizes\"]\n            or baseline[\"query_ids\"] != [q.id for q in questions]):\n",
      "highlight": [
        [
          61,
          68
        ]
      ],
      "goal": "Load and validate the frozen dense report",
      "mentor": [
        "The fixture comparison works. For the full corpus, reuse M07’s original validated pages and labels, then check the report belongs to the same measured experiment before reusing it."
      ],
      "check": "Why use the saved actual M07 dense report?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:41"
    },
    {
      "id": 42,
      "title": "Reject a different benchmark report",
      "phase": "Compare the frozen corpus",
      "path": "src/bm25_keyword_retriever/experiment.py",
      "snapshot": "import hashlib\nimport json\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nfrom chunk_size_benchmark.benchmark import freeze_corpus\nfrom chunk_size_benchmark.metrics import hit_at_k, hit_rate\nfrom chunk_size_benchmark.window import WindowEncoder\nfrom dense_vector_retriever.retriever import DenseRetriever\nfrom document_chunker.chunk import ChunkConfig, chunk_pages\nfrom local_text_embedding.bge import BgeEncoder\nfrom local_text_embedding.pipeline import embed_chunks\nfrom page_ingest.records import PageRecord\nfrom qdrant_client import QdrantClient\nfrom qdrant_document_index.index import Contract, DocumentIndex\n\nfrom .retriever import KeywordRetriever, POLICY\n\nSIZE, K = 256, 5\nPASSAGES = (\n    \"Northstar Gateway reports ERR-42 when the TLS certificate expires.\",\n    \"Northstar Gateway reports ERR-43 when a disk fills up.\",\n    \"A database index lets a query locate matching records quickly without scanning each row.\",\n    \"A green parrot feeds on berries in a tropical forest.\",\n)\nQUERIES = (\"ERR-42\", \"Northstar\", \"TLS\", \"speedy lookups\")\n\n\ndef fixture_chunks():\n    pages = [PageRecord(\"demo.pdf\", i, str(i), \"physical_index\", \"text\", text, text)\n             for i, text in enumerate(PASSAGES, 1)]\n    return chunk_pages(pages, ChunkConfig(SIZE))\n\n\ndef references(hits):\n    return [{\"rank\": h.rank, \"node_id\": h.node_id, \"point_id\": h.point_id,\n             \"file\": h.file, \"page\": h.page, \"score\": h.score} for h in hits]\n\n\ndef compare_fixture(model_dir: Path) -> dict:\n    chunks = fixture_chunks()\n    sparse = KeywordRetriever(chunks)\n    encoder = WindowEncoder(BgeEncoder(model_dir))\n    embedded = embed_chunks(chunks, encoder)\n    contract = Contract(encoder.model_id, embedded[0].embedding.dimensions)\n    with TemporaryDirectory(prefix=\"bm25-fixture-\") as folder:\n        client = QdrantClient(path=folder)\n        try:\n            index = DocumentIndex(client, \"keyword_demo\", contract, create=True)\n            point_ids = index.add(embedded)\n            if set(point_ids) != set(sparse.by_id):\n                raise ValueError(\"Dense and lexical point IDs differ.\")\n            dense = DenseRetriever(index, encoder)\n            rows = [{\"question\": q, \"lexical\": references(sparse.search(q, 3).hits),\n                     \"dense\": references(dense.search(q, 3).hits)} for q in QUERIES]\n        finally:\n            client.close()\n    return {\"model_id\": encoder.model_id, \"point_ids\": sorted(point_ids), \"queries\": rows}\n\n\ndef compare_corpus(corpus_dir: Path, baseline_path: Path) -> dict:\n    pages, questions, fingerprint = freeze_corpus(corpus_dir)\n    raw = baseline_path.read_bytes()\n    baseline = json.loads(raw)\n    if (baseline[\"schema\"] != \"d02-m07-v1\" or baseline[\"fingerprint\"] != fingerprint\n            or baseline[\"page_count\"] != len(pages) or baseline[\"k\"] != K\n            or SIZE not in baseline[\"winning_sizes\"]\n            or baseline[\"query_ids\"] != [q.id for q in questions]):\n        raise ValueError(\"Dense baseline does not match the frozen experiment.\")\n",
      "highlight": [
        [
          69,
          69
        ]
      ],
      "goal": "Reject a different benchmark report",
      "mentor": [
        "The comparisons must refer to the same frozen dataset and previous configuration. Reject any mismatching report before preparing an index, rather than implicitly comparing unrelated retrieval outcomes."
      ],
      "check": "What if the saved baseline belongs to another corpus?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:42"
    },
    {
      "id": 43,
      "title": "Rebuild the same 256-token chunks",
      "phase": "Compare the frozen corpus",
      "path": "src/bm25_keyword_retriever/experiment.py",
      "snapshot": "import hashlib\nimport json\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nfrom chunk_size_benchmark.benchmark import freeze_corpus\nfrom chunk_size_benchmark.metrics import hit_at_k, hit_rate\nfrom chunk_size_benchmark.window import WindowEncoder\nfrom dense_vector_retriever.retriever import DenseRetriever\nfrom document_chunker.chunk import ChunkConfig, chunk_pages\nfrom local_text_embedding.bge import BgeEncoder\nfrom local_text_embedding.pipeline import embed_chunks\nfrom page_ingest.records import PageRecord\nfrom qdrant_client import QdrantClient\nfrom qdrant_document_index.index import Contract, DocumentIndex\n\nfrom .retriever import KeywordRetriever, POLICY\n\nSIZE, K = 256, 5\nPASSAGES = (\n    \"Northstar Gateway reports ERR-42 when the TLS certificate expires.\",\n    \"Northstar Gateway reports ERR-43 when a disk fills up.\",\n    \"A database index lets a query locate matching records quickly without scanning each row.\",\n    \"A green parrot feeds on berries in a tropical forest.\",\n)\nQUERIES = (\"ERR-42\", \"Northstar\", \"TLS\", \"speedy lookups\")\n\n\ndef fixture_chunks():\n    pages = [PageRecord(\"demo.pdf\", i, str(i), \"physical_index\", \"text\", text, text)\n             for i, text in enumerate(PASSAGES, 1)]\n    return chunk_pages(pages, ChunkConfig(SIZE))\n\n\ndef references(hits):\n    return [{\"rank\": h.rank, \"node_id\": h.node_id, \"point_id\": h.point_id,\n             \"file\": h.file, \"page\": h.page, \"score\": h.score} for h in hits]\n\n\ndef compare_fixture(model_dir: Path) -> dict:\n    chunks = fixture_chunks()\n    sparse = KeywordRetriever(chunks)\n    encoder = WindowEncoder(BgeEncoder(model_dir))\n    embedded = embed_chunks(chunks, encoder)\n    contract = Contract(encoder.model_id, embedded[0].embedding.dimensions)\n    with TemporaryDirectory(prefix=\"bm25-fixture-\") as folder:\n        client = QdrantClient(path=folder)\n        try:\n            index = DocumentIndex(client, \"keyword_demo\", contract, create=True)\n            point_ids = index.add(embedded)\n            if set(point_ids) != set(sparse.by_id):\n                raise ValueError(\"Dense and lexical point IDs differ.\")\n            dense = DenseRetriever(index, encoder)\n            rows = [{\"question\": q, \"lexical\": references(sparse.search(q, 3).hits),\n                     \"dense\": references(dense.search(q, 3).hits)} for q in QUERIES]\n        finally:\n            client.close()\n    return {\"model_id\": encoder.model_id, \"point_ids\": sorted(point_ids), \"queries\": rows}\n\n\ndef compare_corpus(corpus_dir: Path, baseline_path: Path) -> dict:\n    pages, questions, fingerprint = freeze_corpus(corpus_dir)\n    raw = baseline_path.read_bytes()\n    baseline = json.loads(raw)\n    if (baseline[\"schema\"] != \"d02-m07-v1\" or baseline[\"fingerprint\"] != fingerprint\n            or baseline[\"page_count\"] != len(pages) or baseline[\"k\"] != K\n            or SIZE not in baseline[\"winning_sizes\"]\n            or baseline[\"query_ids\"] != [q.id for q in questions]):\n        raise ValueError(\"Dense baseline does not match the frozen experiment.\")\n    config = next(c for c in baseline[\"configs\"] if c[\"chunk_size\"] == SIZE)\n    chunks = chunk_pages(pages, ChunkConfig(SIZE))\n    by_id = {chunk.node_id: chunk for chunk in chunks}\n    if len(by_id) != len(chunks) or len(chunks) != config[\"point_count\"]:\n        raise ValueError(\"Chunk population differs from the dense baseline.\")\n    sparse = KeywordRetriever(chunks)\n",
      "highlight": [
        [
          70,
          75
        ]
      ],
      "goal": "Rebuild the same 256-token chunks",
      "mentor": [
        "The report matches the frozen inputs. Recreate the selected chunk configuration from the same cleaned source pages, then validate unique identities and exact population before indexing the text."
      ],
      "check": "Why choose the 256-token setting?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:43"
    },
    {
      "id": 44,
      "title": "Join each frozen question to the recorded gold page",
      "phase": "Compare the frozen corpus",
      "path": "src/bm25_keyword_retriever/experiment.py",
      "snapshot": "import hashlib\nimport json\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nfrom chunk_size_benchmark.benchmark import freeze_corpus\nfrom chunk_size_benchmark.metrics import hit_at_k, hit_rate\nfrom chunk_size_benchmark.window import WindowEncoder\nfrom dense_vector_retriever.retriever import DenseRetriever\nfrom document_chunker.chunk import ChunkConfig, chunk_pages\nfrom local_text_embedding.bge import BgeEncoder\nfrom local_text_embedding.pipeline import embed_chunks\nfrom page_ingest.records import PageRecord\nfrom qdrant_client import QdrantClient\nfrom qdrant_document_index.index import Contract, DocumentIndex\n\nfrom .retriever import KeywordRetriever, POLICY\n\nSIZE, K = 256, 5\nPASSAGES = (\n    \"Northstar Gateway reports ERR-42 when the TLS certificate expires.\",\n    \"Northstar Gateway reports ERR-43 when a disk fills up.\",\n    \"A database index lets a query locate matching records quickly without scanning each row.\",\n    \"A green parrot feeds on berries in a tropical forest.\",\n)\nQUERIES = (\"ERR-42\", \"Northstar\", \"TLS\", \"speedy lookups\")\n\n\ndef fixture_chunks():\n    pages = [PageRecord(\"demo.pdf\", i, str(i), \"physical_index\", \"text\", text, text)\n             for i, text in enumerate(PASSAGES, 1)]\n    return chunk_pages(pages, ChunkConfig(SIZE))\n\n\ndef references(hits):\n    return [{\"rank\": h.rank, \"node_id\": h.node_id, \"point_id\": h.point_id,\n             \"file\": h.file, \"page\": h.page, \"score\": h.score} for h in hits]\n\n\ndef compare_fixture(model_dir: Path) -> dict:\n    chunks = fixture_chunks()\n    sparse = KeywordRetriever(chunks)\n    encoder = WindowEncoder(BgeEncoder(model_dir))\n    embedded = embed_chunks(chunks, encoder)\n    contract = Contract(encoder.model_id, embedded[0].embedding.dimensions)\n    with TemporaryDirectory(prefix=\"bm25-fixture-\") as folder:\n        client = QdrantClient(path=folder)\n        try:\n            index = DocumentIndex(client, \"keyword_demo\", contract, create=True)\n            point_ids = index.add(embedded)\n            if set(point_ids) != set(sparse.by_id):\n                raise ValueError(\"Dense and lexical point IDs differ.\")\n            dense = DenseRetriever(index, encoder)\n            rows = [{\"question\": q, \"lexical\": references(sparse.search(q, 3).hits),\n                     \"dense\": references(dense.search(q, 3).hits)} for q in QUERIES]\n        finally:\n            client.close()\n    return {\"model_id\": encoder.model_id, \"point_ids\": sorted(point_ids), \"queries\": rows}\n\n\ndef compare_corpus(corpus_dir: Path, baseline_path: Path) -> dict:\n    pages, questions, fingerprint = freeze_corpus(corpus_dir)\n    raw = baseline_path.read_bytes()\n    baseline = json.loads(raw)\n    if (baseline[\"schema\"] != \"d02-m07-v1\" or baseline[\"fingerprint\"] != fingerprint\n            or baseline[\"page_count\"] != len(pages) or baseline[\"k\"] != K\n            or SIZE not in baseline[\"winning_sizes\"]\n            or baseline[\"query_ids\"] != [q.id for q in questions]):\n        raise ValueError(\"Dense baseline does not match the frozen experiment.\")\n    config = next(c for c in baseline[\"configs\"] if c[\"chunk_size\"] == SIZE)\n    chunks = chunk_pages(pages, ChunkConfig(SIZE))\n    by_id = {chunk.node_id: chunk for chunk in chunks}\n    if len(by_id) != len(chunks) or len(chunks) != config[\"point_count\"]:\n        raise ValueError(\"Chunk population differs from the dense baseline.\")\n    sparse = KeywordRetriever(chunks)\n    rows = []\n    for q, dense in zip(questions, config[\"questions\"], strict=True):\n        gold = {\"file\": q.file, \"page\": q.page}\n        if dense[\"id\"] != q.id or dense[\"gold\"] != gold:\n            raise ValueError(\"Frozen question or gold reference changed.\")\n",
      "highlight": [
        [
          76,
          80
        ]
      ],
      "goal": "Join each frozen question to the recorded gold page",
      "mentor": [
        "Both retrieval methods refer to the same population. Iterate the frozen questions and their saved dense outcomes in matching order, then validate each expected source page before scoring."
      ],
      "check": "What is the gold reference for one question?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:44"
    },
    {
      "id": 45,
      "title": "Validate recorded dense IDs and provenance",
      "phase": "Compare the frozen corpus",
      "path": "src/bm25_keyword_retriever/experiment.py",
      "snapshot": "import hashlib\nimport json\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nfrom chunk_size_benchmark.benchmark import freeze_corpus\nfrom chunk_size_benchmark.metrics import hit_at_k, hit_rate\nfrom chunk_size_benchmark.window import WindowEncoder\nfrom dense_vector_retriever.retriever import DenseRetriever\nfrom document_chunker.chunk import ChunkConfig, chunk_pages\nfrom local_text_embedding.bge import BgeEncoder\nfrom local_text_embedding.pipeline import embed_chunks\nfrom page_ingest.records import PageRecord\nfrom qdrant_client import QdrantClient\nfrom qdrant_document_index.index import Contract, DocumentIndex\n\nfrom .retriever import KeywordRetriever, POLICY\n\nSIZE, K = 256, 5\nPASSAGES = (\n    \"Northstar Gateway reports ERR-42 when the TLS certificate expires.\",\n    \"Northstar Gateway reports ERR-43 when a disk fills up.\",\n    \"A database index lets a query locate matching records quickly without scanning each row.\",\n    \"A green parrot feeds on berries in a tropical forest.\",\n)\nQUERIES = (\"ERR-42\", \"Northstar\", \"TLS\", \"speedy lookups\")\n\n\ndef fixture_chunks():\n    pages = [PageRecord(\"demo.pdf\", i, str(i), \"physical_index\", \"text\", text, text)\n             for i, text in enumerate(PASSAGES, 1)]\n    return chunk_pages(pages, ChunkConfig(SIZE))\n\n\ndef references(hits):\n    return [{\"rank\": h.rank, \"node_id\": h.node_id, \"point_id\": h.point_id,\n             \"file\": h.file, \"page\": h.page, \"score\": h.score} for h in hits]\n\n\ndef compare_fixture(model_dir: Path) -> dict:\n    chunks = fixture_chunks()\n    sparse = KeywordRetriever(chunks)\n    encoder = WindowEncoder(BgeEncoder(model_dir))\n    embedded = embed_chunks(chunks, encoder)\n    contract = Contract(encoder.model_id, embedded[0].embedding.dimensions)\n    with TemporaryDirectory(prefix=\"bm25-fixture-\") as folder:\n        client = QdrantClient(path=folder)\n        try:\n            index = DocumentIndex(client, \"keyword_demo\", contract, create=True)\n            point_ids = index.add(embedded)\n            if set(point_ids) != set(sparse.by_id):\n                raise ValueError(\"Dense and lexical point IDs differ.\")\n            dense = DenseRetriever(index, encoder)\n            rows = [{\"question\": q, \"lexical\": references(sparse.search(q, 3).hits),\n                     \"dense\": references(dense.search(q, 3).hits)} for q in QUERIES]\n        finally:\n            client.close()\n    return {\"model_id\": encoder.model_id, \"point_ids\": sorted(point_ids), \"queries\": rows}\n\n\ndef compare_corpus(corpus_dir: Path, baseline_path: Path) -> dict:\n    pages, questions, fingerprint = freeze_corpus(corpus_dir)\n    raw = baseline_path.read_bytes()\n    baseline = json.loads(raw)\n    if (baseline[\"schema\"] != \"d02-m07-v1\" or baseline[\"fingerprint\"] != fingerprint\n            or baseline[\"page_count\"] != len(pages) or baseline[\"k\"] != K\n            or SIZE not in baseline[\"winning_sizes\"]\n            or baseline[\"query_ids\"] != [q.id for q in questions]):\n        raise ValueError(\"Dense baseline does not match the frozen experiment.\")\n    config = next(c for c in baseline[\"configs\"] if c[\"chunk_size\"] == SIZE)\n    chunks = chunk_pages(pages, ChunkConfig(SIZE))\n    by_id = {chunk.node_id: chunk for chunk in chunks}\n    if len(by_id) != len(chunks) or len(chunks) != config[\"point_count\"]:\n        raise ValueError(\"Chunk population differs from the dense baseline.\")\n    sparse = KeywordRetriever(chunks)\n    rows = []\n    for q, dense in zip(questions, config[\"questions\"], strict=True):\n        gold = {\"file\": q.file, \"page\": q.page}\n        if dense[\"id\"] != q.id or dense[\"gold\"] != gold:\n            raise ValueError(\"Frozen question or gold reference changed.\")\n        ranked = dense[\"retrieved\"]\n        if (len(ranked) != K or len({h[\"node_id\"] for h in ranked}) != K\n                or any(h[\"rank\"] != i or h[\"node_id\"] not in by_id\n                       or (h[\"file\"], h[\"page\"]) != (by_id[h[\"node_id\"]].file, by_id[h[\"node_id\"]].page)\n                       for i, h in enumerate(ranked, 1))):\n            raise ValueError(\"Dense ranking does not match the original chunk identities.\")\n",
      "highlight": [
        [
          81,
          86
        ]
      ],
      "goal": "Validate recorded dense IDs and provenance",
      "mentor": [
        "The question and gold page agree. Verify all five recorded dense hits have valid ranks and unique original node IDs, and each still points to its original evidence."
      ],
      "check": "What does the dense-reference check prove?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:45"
    },
    {
      "id": 46,
      "title": "Calculate dense and lexical outcomes for every question",
      "phase": "Compare the frozen corpus",
      "path": "src/bm25_keyword_retriever/experiment.py",
      "snapshot": "import hashlib\nimport json\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nfrom chunk_size_benchmark.benchmark import freeze_corpus\nfrom chunk_size_benchmark.metrics import hit_at_k, hit_rate\nfrom chunk_size_benchmark.window import WindowEncoder\nfrom dense_vector_retriever.retriever import DenseRetriever\nfrom document_chunker.chunk import ChunkConfig, chunk_pages\nfrom local_text_embedding.bge import BgeEncoder\nfrom local_text_embedding.pipeline import embed_chunks\nfrom page_ingest.records import PageRecord\nfrom qdrant_client import QdrantClient\nfrom qdrant_document_index.index import Contract, DocumentIndex\n\nfrom .retriever import KeywordRetriever, POLICY\n\nSIZE, K = 256, 5\nPASSAGES = (\n    \"Northstar Gateway reports ERR-42 when the TLS certificate expires.\",\n    \"Northstar Gateway reports ERR-43 when a disk fills up.\",\n    \"A database index lets a query locate matching records quickly without scanning each row.\",\n    \"A green parrot feeds on berries in a tropical forest.\",\n)\nQUERIES = (\"ERR-42\", \"Northstar\", \"TLS\", \"speedy lookups\")\n\n\ndef fixture_chunks():\n    pages = [PageRecord(\"demo.pdf\", i, str(i), \"physical_index\", \"text\", text, text)\n             for i, text in enumerate(PASSAGES, 1)]\n    return chunk_pages(pages, ChunkConfig(SIZE))\n\n\ndef references(hits):\n    return [{\"rank\": h.rank, \"node_id\": h.node_id, \"point_id\": h.point_id,\n             \"file\": h.file, \"page\": h.page, \"score\": h.score} for h in hits]\n\n\ndef compare_fixture(model_dir: Path) -> dict:\n    chunks = fixture_chunks()\n    sparse = KeywordRetriever(chunks)\n    encoder = WindowEncoder(BgeEncoder(model_dir))\n    embedded = embed_chunks(chunks, encoder)\n    contract = Contract(encoder.model_id, embedded[0].embedding.dimensions)\n    with TemporaryDirectory(prefix=\"bm25-fixture-\") as folder:\n        client = QdrantClient(path=folder)\n        try:\n            index = DocumentIndex(client, \"keyword_demo\", contract, create=True)\n            point_ids = index.add(embedded)\n            if set(point_ids) != set(sparse.by_id):\n                raise ValueError(\"Dense and lexical point IDs differ.\")\n            dense = DenseRetriever(index, encoder)\n            rows = [{\"question\": q, \"lexical\": references(sparse.search(q, 3).hits),\n                     \"dense\": references(dense.search(q, 3).hits)} for q in QUERIES]\n        finally:\n            client.close()\n    return {\"model_id\": encoder.model_id, \"point_ids\": sorted(point_ids), \"queries\": rows}\n\n\ndef compare_corpus(corpus_dir: Path, baseline_path: Path) -> dict:\n    pages, questions, fingerprint = freeze_corpus(corpus_dir)\n    raw = baseline_path.read_bytes()\n    baseline = json.loads(raw)\n    if (baseline[\"schema\"] != \"d02-m07-v1\" or baseline[\"fingerprint\"] != fingerprint\n            or baseline[\"page_count\"] != len(pages) or baseline[\"k\"] != K\n            or SIZE not in baseline[\"winning_sizes\"]\n            or baseline[\"query_ids\"] != [q.id for q in questions]):\n        raise ValueError(\"Dense baseline does not match the frozen experiment.\")\n    config = next(c for c in baseline[\"configs\"] if c[\"chunk_size\"] == SIZE)\n    chunks = chunk_pages(pages, ChunkConfig(SIZE))\n    by_id = {chunk.node_id: chunk for chunk in chunks}\n    if len(by_id) != len(chunks) or len(chunks) != config[\"point_count\"]:\n        raise ValueError(\"Chunk population differs from the dense baseline.\")\n    sparse = KeywordRetriever(chunks)\n    rows = []\n    for q, dense in zip(questions, config[\"questions\"], strict=True):\n        gold = {\"file\": q.file, \"page\": q.page}\n        if dense[\"id\"] != q.id or dense[\"gold\"] != gold:\n            raise ValueError(\"Frozen question or gold reference changed.\")\n        ranked = dense[\"retrieved\"]\n        if (len(ranked) != K or len({h[\"node_id\"] for h in ranked}) != K\n                or any(h[\"rank\"] != i or h[\"node_id\"] not in by_id\n                       or (h[\"file\"], h[\"page\"]) != (by_id[h[\"node_id\"]].file, by_id[h[\"node_id\"]].page)\n                       for i, h in enumerate(ranked, 1))):\n            raise ValueError(\"Dense ranking does not match the original chunk identities.\")\n        dense_hit = hit_at_k((q.file, q.page), [(h[\"file\"], h[\"page\"]) for h in ranked], K)\n        if dense_hit != dense[\"hit\"]:\n            raise ValueError(\"Dense baseline hit label is inconsistent.\")\n        lexical = references(sparse.search(q.question, K).hits)\n        lexical_hit = hit_at_k((q.file, q.page), [(h[\"file\"], h[\"page\"]) for h in lexical], K)\n        rows.append({\"id\": q.id, \"gold\": gold, \"lexical_hit\": lexical_hit, \"dense_hit\": dense_hit,\n                     \"lexical\": lexical, \"dense\": ranked})\n",
      "highlight": [
        [
          87,
          93
        ]
      ],
      "goal": "Calculate dense and lexical outcomes for every question",
      "mentor": [
        "The dense ranking is validated. Recompute its page hit, run the same question through real BM25 and record both raw rankings and Boolean hits for independent analysis."
      ],
      "check": "Can a lexical result list have fewer than five hits?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:46"
    },
    {
      "id": 47,
      "title": "Use the identical denominator and verify baseline arithmetic",
      "phase": "Compare the frozen corpus",
      "path": "src/bm25_keyword_retriever/experiment.py",
      "snapshot": "import hashlib\nimport json\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nfrom chunk_size_benchmark.benchmark import freeze_corpus\nfrom chunk_size_benchmark.metrics import hit_at_k, hit_rate\nfrom chunk_size_benchmark.window import WindowEncoder\nfrom dense_vector_retriever.retriever import DenseRetriever\nfrom document_chunker.chunk import ChunkConfig, chunk_pages\nfrom local_text_embedding.bge import BgeEncoder\nfrom local_text_embedding.pipeline import embed_chunks\nfrom page_ingest.records import PageRecord\nfrom qdrant_client import QdrantClient\nfrom qdrant_document_index.index import Contract, DocumentIndex\n\nfrom .retriever import KeywordRetriever, POLICY\n\nSIZE, K = 256, 5\nPASSAGES = (\n    \"Northstar Gateway reports ERR-42 when the TLS certificate expires.\",\n    \"Northstar Gateway reports ERR-43 when a disk fills up.\",\n    \"A database index lets a query locate matching records quickly without scanning each row.\",\n    \"A green parrot feeds on berries in a tropical forest.\",\n)\nQUERIES = (\"ERR-42\", \"Northstar\", \"TLS\", \"speedy lookups\")\n\n\ndef fixture_chunks():\n    pages = [PageRecord(\"demo.pdf\", i, str(i), \"physical_index\", \"text\", text, text)\n             for i, text in enumerate(PASSAGES, 1)]\n    return chunk_pages(pages, ChunkConfig(SIZE))\n\n\ndef references(hits):\n    return [{\"rank\": h.rank, \"node_id\": h.node_id, \"point_id\": h.point_id,\n             \"file\": h.file, \"page\": h.page, \"score\": h.score} for h in hits]\n\n\ndef compare_fixture(model_dir: Path) -> dict:\n    chunks = fixture_chunks()\n    sparse = KeywordRetriever(chunks)\n    encoder = WindowEncoder(BgeEncoder(model_dir))\n    embedded = embed_chunks(chunks, encoder)\n    contract = Contract(encoder.model_id, embedded[0].embedding.dimensions)\n    with TemporaryDirectory(prefix=\"bm25-fixture-\") as folder:\n        client = QdrantClient(path=folder)\n        try:\n            index = DocumentIndex(client, \"keyword_demo\", contract, create=True)\n            point_ids = index.add(embedded)\n            if set(point_ids) != set(sparse.by_id):\n                raise ValueError(\"Dense and lexical point IDs differ.\")\n            dense = DenseRetriever(index, encoder)\n            rows = [{\"question\": q, \"lexical\": references(sparse.search(q, 3).hits),\n                     \"dense\": references(dense.search(q, 3).hits)} for q in QUERIES]\n        finally:\n            client.close()\n    return {\"model_id\": encoder.model_id, \"point_ids\": sorted(point_ids), \"queries\": rows}\n\n\ndef compare_corpus(corpus_dir: Path, baseline_path: Path) -> dict:\n    pages, questions, fingerprint = freeze_corpus(corpus_dir)\n    raw = baseline_path.read_bytes()\n    baseline = json.loads(raw)\n    if (baseline[\"schema\"] != \"d02-m07-v1\" or baseline[\"fingerprint\"] != fingerprint\n            or baseline[\"page_count\"] != len(pages) or baseline[\"k\"] != K\n            or SIZE not in baseline[\"winning_sizes\"]\n            or baseline[\"query_ids\"] != [q.id for q in questions]):\n        raise ValueError(\"Dense baseline does not match the frozen experiment.\")\n    config = next(c for c in baseline[\"configs\"] if c[\"chunk_size\"] == SIZE)\n    chunks = chunk_pages(pages, ChunkConfig(SIZE))\n    by_id = {chunk.node_id: chunk for chunk in chunks}\n    if len(by_id) != len(chunks) or len(chunks) != config[\"point_count\"]:\n        raise ValueError(\"Chunk population differs from the dense baseline.\")\n    sparse = KeywordRetriever(chunks)\n    rows = []\n    for q, dense in zip(questions, config[\"questions\"], strict=True):\n        gold = {\"file\": q.file, \"page\": q.page}\n        if dense[\"id\"] != q.id or dense[\"gold\"] != gold:\n            raise ValueError(\"Frozen question or gold reference changed.\")\n        ranked = dense[\"retrieved\"]\n        if (len(ranked) != K or len({h[\"node_id\"] for h in ranked}) != K\n                or any(h[\"rank\"] != i or h[\"node_id\"] not in by_id\n                       or (h[\"file\"], h[\"page\"]) != (by_id[h[\"node_id\"]].file, by_id[h[\"node_id\"]].page)\n                       for i, h in enumerate(ranked, 1))):\n            raise ValueError(\"Dense ranking does not match the original chunk identities.\")\n        dense_hit = hit_at_k((q.file, q.page), [(h[\"file\"], h[\"page\"]) for h in ranked], K)\n        if dense_hit != dense[\"hit\"]:\n            raise ValueError(\"Dense baseline hit label is inconsistent.\")\n        lexical = references(sparse.search(q.question, K).hits)\n        lexical_hit = hit_at_k((q.file, q.page), [(h[\"file\"], h[\"page\"]) for h in lexical], K)\n        rows.append({\"id\": q.id, \"gold\": gold, \"lexical_hit\": lexical_hit, \"dense_hit\": dense_hit,\n                     \"lexical\": lexical, \"dense\": ranked})\n    ids = {q.id for q in questions}\n    rates = {kind: hit_rate(ids, {r[\"id\"]: r[kind + \"_hit\"] for r in rows})\n             for kind in (\"lexical\", \"dense\")}\n    if rates[\"dense\"] != config[\"hit_rate_at_5\"]:\n        raise ValueError(\"Dense baseline rate is inconsistent.\")\n",
      "highlight": [
        [
          94,
          98
        ]
      ],
      "goal": "Use the identical denominator and verify baseline arithmetic",
      "mentor": [
        "All paired outcomes have been collected. Calculate both hit rates using exactly the same frozen question IDs, and check the independently recomputed dense rate agrees with the report."
      ],
      "check": "How do we fairly compare the two hit rates?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:47"
    },
    {
      "id": 48,
      "title": "Return reproducible corpus comparison evidence",
      "phase": "Compare the frozen corpus",
      "path": "src/bm25_keyword_retriever/experiment.py",
      "snapshot": "import hashlib\nimport json\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nfrom chunk_size_benchmark.benchmark import freeze_corpus\nfrom chunk_size_benchmark.metrics import hit_at_k, hit_rate\nfrom chunk_size_benchmark.window import WindowEncoder\nfrom dense_vector_retriever.retriever import DenseRetriever\nfrom document_chunker.chunk import ChunkConfig, chunk_pages\nfrom local_text_embedding.bge import BgeEncoder\nfrom local_text_embedding.pipeline import embed_chunks\nfrom page_ingest.records import PageRecord\nfrom qdrant_client import QdrantClient\nfrom qdrant_document_index.index import Contract, DocumentIndex\n\nfrom .retriever import KeywordRetriever, POLICY\n\nSIZE, K = 256, 5\nPASSAGES = (\n    \"Northstar Gateway reports ERR-42 when the TLS certificate expires.\",\n    \"Northstar Gateway reports ERR-43 when a disk fills up.\",\n    \"A database index lets a query locate matching records quickly without scanning each row.\",\n    \"A green parrot feeds on berries in a tropical forest.\",\n)\nQUERIES = (\"ERR-42\", \"Northstar\", \"TLS\", \"speedy lookups\")\n\n\ndef fixture_chunks():\n    pages = [PageRecord(\"demo.pdf\", i, str(i), \"physical_index\", \"text\", text, text)\n             for i, text in enumerate(PASSAGES, 1)]\n    return chunk_pages(pages, ChunkConfig(SIZE))\n\n\ndef references(hits):\n    return [{\"rank\": h.rank, \"node_id\": h.node_id, \"point_id\": h.point_id,\n             \"file\": h.file, \"page\": h.page, \"score\": h.score} for h in hits]\n\n\ndef compare_fixture(model_dir: Path) -> dict:\n    chunks = fixture_chunks()\n    sparse = KeywordRetriever(chunks)\n    encoder = WindowEncoder(BgeEncoder(model_dir))\n    embedded = embed_chunks(chunks, encoder)\n    contract = Contract(encoder.model_id, embedded[0].embedding.dimensions)\n    with TemporaryDirectory(prefix=\"bm25-fixture-\") as folder:\n        client = QdrantClient(path=folder)\n        try:\n            index = DocumentIndex(client, \"keyword_demo\", contract, create=True)\n            point_ids = index.add(embedded)\n            if set(point_ids) != set(sparse.by_id):\n                raise ValueError(\"Dense and lexical point IDs differ.\")\n            dense = DenseRetriever(index, encoder)\n            rows = [{\"question\": q, \"lexical\": references(sparse.search(q, 3).hits),\n                     \"dense\": references(dense.search(q, 3).hits)} for q in QUERIES]\n        finally:\n            client.close()\n    return {\"model_id\": encoder.model_id, \"point_ids\": sorted(point_ids), \"queries\": rows}\n\n\ndef compare_corpus(corpus_dir: Path, baseline_path: Path) -> dict:\n    pages, questions, fingerprint = freeze_corpus(corpus_dir)\n    raw = baseline_path.read_bytes()\n    baseline = json.loads(raw)\n    if (baseline[\"schema\"] != \"d02-m07-v1\" or baseline[\"fingerprint\"] != fingerprint\n            or baseline[\"page_count\"] != len(pages) or baseline[\"k\"] != K\n            or SIZE not in baseline[\"winning_sizes\"]\n            or baseline[\"query_ids\"] != [q.id for q in questions]):\n        raise ValueError(\"Dense baseline does not match the frozen experiment.\")\n    config = next(c for c in baseline[\"configs\"] if c[\"chunk_size\"] == SIZE)\n    chunks = chunk_pages(pages, ChunkConfig(SIZE))\n    by_id = {chunk.node_id: chunk for chunk in chunks}\n    if len(by_id) != len(chunks) or len(chunks) != config[\"point_count\"]:\n        raise ValueError(\"Chunk population differs from the dense baseline.\")\n    sparse = KeywordRetriever(chunks)\n    rows = []\n    for q, dense in zip(questions, config[\"questions\"], strict=True):\n        gold = {\"file\": q.file, \"page\": q.page}\n        if dense[\"id\"] != q.id or dense[\"gold\"] != gold:\n            raise ValueError(\"Frozen question or gold reference changed.\")\n        ranked = dense[\"retrieved\"]\n        if (len(ranked) != K or len({h[\"node_id\"] for h in ranked}) != K\n                or any(h[\"rank\"] != i or h[\"node_id\"] not in by_id\n                       or (h[\"file\"], h[\"page\"]) != (by_id[h[\"node_id\"]].file, by_id[h[\"node_id\"]].page)\n                       for i, h in enumerate(ranked, 1))):\n            raise ValueError(\"Dense ranking does not match the original chunk identities.\")\n        dense_hit = hit_at_k((q.file, q.page), [(h[\"file\"], h[\"page\"]) for h in ranked], K)\n        if dense_hit != dense[\"hit\"]:\n            raise ValueError(\"Dense baseline hit label is inconsistent.\")\n        lexical = references(sparse.search(q.question, K).hits)\n        lexical_hit = hit_at_k((q.file, q.page), [(h[\"file\"], h[\"page\"]) for h in lexical], K)\n        rows.append({\"id\": q.id, \"gold\": gold, \"lexical_hit\": lexical_hit, \"dense_hit\": dense_hit,\n                     \"lexical\": lexical, \"dense\": ranked})\n    ids = {q.id for q in questions}\n    rates = {kind: hit_rate(ids, {r[\"id\"]: r[kind + \"_hit\"] for r in rows})\n             for kind in (\"lexical\", \"dense\")}\n    if rates[\"dense\"] != config[\"hit_rate_at_5\"]:\n        raise ValueError(\"Dense baseline rate is inconsistent.\")\n    return {\"schema\": \"d02-m08-v1\", \"policy\": POLICY, \"fingerprint\": fingerprint,\n            \"baseline_sha256\": hashlib.sha256(raw).hexdigest(), \"model_id\": baseline[\"model_id\"],\n            \"page_count\": len(pages), \"chunk_size\": SIZE, \"target_overlap\": SIZE // 8,\n            \"point_count\": len(chunks), \"ids_sha256\": hashlib.sha256(\"\\n\".join(sorted(by_id)).encode()).hexdigest(),\n            \"k\": K, \"query_count\": len(questions), \"hit_rate_at_5\": rates, \"questions\": rows}\n",
      "highlight": [
        [
          99,
          103
        ]
      ],
      "goal": "Return reproducible corpus comparison evidence",
      "mentor": [
        "The hit rates are verified. Return the measured results with both input fingerprints, configuration and original IDs digest, so future hybrid retrieval can audit the exact comparison population."
      ],
      "check": "Why retain hashes in the output?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:48"
    },
    {
      "id": 49,
      "title": "Create src/bm25_keyword_retriever/cli.py",
      "phase": "Expose the keyword command",
      "path": "src/bm25_keyword_retriever/cli.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create src/bm25_keyword_retriever/cli.py",
      "mentor": [
        "Create the empty src/bm25_keyword_retriever/cli.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible."
      ],
      "check": "Why create src/bm25_keyword_retriever/cli.py before its first edit?",
      "links": [],
      "command": "touch src/bm25_keyword_retriever/cli.py",
      "output": "Expected: empty src/bm25_keyword_retriever/cli.py created.",
      "focus": null,
      "eventId": "file:src/bm25_keyword_retriever/cli.py"
    },
    {
      "id": 50,
      "title": "Import the command tools and retrieval functions",
      "phase": "Expose the keyword command",
      "path": "src/bm25_keyword_retriever/cli.py",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom .experiment import compare_corpus, compare_fixture, fixture_chunks\nfrom .retriever import KeywordRetriever\n",
      "highlight": [
        [
          1,
          8
        ]
      ],
      "goal": "Import the command tools and retrieval functions",
      "mentor": [
        "The retrieval and experiment modules are complete. Build a small command-line entry point that can search the controlled fixture, run actual semantic comparisons and save the corpus result."
      ],
      "check": "What does a CLI provide to the learner?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:50"
    },
    {
      "id": 51,
      "title": "Describe the fixture search command",
      "phase": "Expose the keyword command",
      "path": "src/bm25_keyword_retriever/cli.py",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom .experiment import compare_corpus, compare_fixture, fixture_chunks\nfrom .retriever import KeywordRetriever\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Lexical BM25 retrieval and comparison.\")\n    sub = parser.add_subparsers(dest=\"mode\", required=True)\n    search = sub.add_parser(\"fixture\", help=\"Search the four teaching chunks.\")\n    search.add_argument(\"question\")\n    search.add_argument(\"--k\", type=int, default=3)\n",
      "highlight": [
        [
          11,
          16
        ]
      ],
      "goal": "Describe the fixture search command",
      "mentor": [
        "The command dependencies are available. Define the parser and its first subcommand, accepting a free-text question and optional top-k argument for the four teaching passages."
      ],
      "check": "How do you specify the number of hits?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:51"
    },
    {
      "id": 52,
      "title": "Add real fixture and corpus comparison commands",
      "phase": "Expose the keyword command",
      "path": "src/bm25_keyword_retriever/cli.py",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom .experiment import compare_corpus, compare_fixture, fixture_chunks\nfrom .retriever import KeywordRetriever\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Lexical BM25 retrieval and comparison.\")\n    sub = parser.add_subparsers(dest=\"mode\", required=True)\n    search = sub.add_parser(\"fixture\", help=\"Search the four teaching chunks.\")\n    search.add_argument(\"question\")\n    search.add_argument(\"--k\", type=int, default=3)\n    compare = sub.add_parser(\"compare-fixture\", help=\"Compare actual BM25 and BGE/Qdrant.\")\n    compare.add_argument(\"--model-dir\", type=Path, required=True)\n    corpus = sub.add_parser(\"compare-corpus\", help=\"Compare lexical ranks with the M07 dense report.\")\n    corpus.add_argument(\"--corpus-project\", type=Path, required=True)\n    corpus.add_argument(\"--dense-report\", type=Path, required=True)\n    corpus.add_argument(\"--output\", type=Path, required=True)\n    args = parser.parse_args()\n",
      "highlight": [
        [
          17,
          23
        ]
      ],
      "goal": "Add real fixture and corpus comparison commands",
      "mentor": [
        "The standalone search command is defined. Add another mode for real BGE and Qdrant comparison, plus explicit corpus and dense report inputs for the full-corpus evaluation."
      ],
      "check": "Which comparison reads the saved M07 report?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:52"
    },
    {
      "id": 53,
      "title": "Dispatch the selected search or experiment",
      "phase": "Expose the keyword command",
      "path": "src/bm25_keyword_retriever/cli.py",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom .experiment import compare_corpus, compare_fixture, fixture_chunks\nfrom .retriever import KeywordRetriever\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Lexical BM25 retrieval and comparison.\")\n    sub = parser.add_subparsers(dest=\"mode\", required=True)\n    search = sub.add_parser(\"fixture\", help=\"Search the four teaching chunks.\")\n    search.add_argument(\"question\")\n    search.add_argument(\"--k\", type=int, default=3)\n    compare = sub.add_parser(\"compare-fixture\", help=\"Compare actual BM25 and BGE/Qdrant.\")\n    compare.add_argument(\"--model-dir\", type=Path, required=True)\n    corpus = sub.add_parser(\"compare-corpus\", help=\"Compare lexical ranks with the M07 dense report.\")\n    corpus.add_argument(\"--corpus-project\", type=Path, required=True)\n    corpus.add_argument(\"--dense-report\", type=Path, required=True)\n    corpus.add_argument(\"--output\", type=Path, required=True)\n    args = parser.parse_args()\n    try:\n        if args.mode == \"fixture\":\n            result = asdict(KeywordRetriever(fixture_chunks()).search(args.question, args.k))\n        elif args.mode == \"compare-fixture\":\n            result = compare_fixture(args.model_dir)\n        else:\n            if args.output.exists():\n                raise ValueError(\"Output already exists; choose a new report path.\")\n",
      "highlight": [
        [
          24,
          31
        ]
      ],
      "goal": "Dispatch the selected search or experiment",
      "mentor": [
        "All modes have explicit arguments. Route each mode to its actual implementation and guard the full report path so a new comparison cannot silently replace previously measured evidence."
      ],
      "check": "Why reject an existing output path?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:53"
    },
    {
      "id": 54,
      "title": "Persist the real comparison and print its summary",
      "phase": "Expose the keyword command",
      "path": "src/bm25_keyword_retriever/cli.py",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom .experiment import compare_corpus, compare_fixture, fixture_chunks\nfrom .retriever import KeywordRetriever\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Lexical BM25 retrieval and comparison.\")\n    sub = parser.add_subparsers(dest=\"mode\", required=True)\n    search = sub.add_parser(\"fixture\", help=\"Search the four teaching chunks.\")\n    search.add_argument(\"question\")\n    search.add_argument(\"--k\", type=int, default=3)\n    compare = sub.add_parser(\"compare-fixture\", help=\"Compare actual BM25 and BGE/Qdrant.\")\n    compare.add_argument(\"--model-dir\", type=Path, required=True)\n    corpus = sub.add_parser(\"compare-corpus\", help=\"Compare lexical ranks with the M07 dense report.\")\n    corpus.add_argument(\"--corpus-project\", type=Path, required=True)\n    corpus.add_argument(\"--dense-report\", type=Path, required=True)\n    corpus.add_argument(\"--output\", type=Path, required=True)\n    args = parser.parse_args()\n    try:\n        if args.mode == \"fixture\":\n            result = asdict(KeywordRetriever(fixture_chunks()).search(args.question, args.k))\n        elif args.mode == \"compare-fixture\":\n            result = compare_fixture(args.model_dir)\n        else:\n            if args.output.exists():\n                raise ValueError(\"Output already exists; choose a new report path.\")\n            result = compare_corpus(args.corpus_project, args.dense_report)\n            with args.output.open(\"x\", encoding=\"utf-8\") as handle:\n                json.dump(result, handle, indent=2, ensure_ascii=False)\n                handle.write(\"\\n\")\n            result = {k: v for k, v in result.items() if k != \"questions\"}\n        print(json.dumps(result, indent=2, ensure_ascii=False))\n",
      "highlight": [
        [
          32,
          37
        ]
      ],
      "goal": "Persist the real comparison and print its summary",
      "mentor": [
        "The output path is available. Run the verified full-corpus comparison, exclusively create its report file, and print a compact summary while retaining every ranked outcome on disk."
      ],
      "check": "Why save detailed rankings separately from the console summary?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:54"
    },
    {
      "id": 55,
      "title": "Return explicit command failures and success status",
      "phase": "Expose the keyword command",
      "path": "src/bm25_keyword_retriever/cli.py",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom .experiment import compare_corpus, compare_fixture, fixture_chunks\nfrom .retriever import KeywordRetriever\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Lexical BM25 retrieval and comparison.\")\n    sub = parser.add_subparsers(dest=\"mode\", required=True)\n    search = sub.add_parser(\"fixture\", help=\"Search the four teaching chunks.\")\n    search.add_argument(\"question\")\n    search.add_argument(\"--k\", type=int, default=3)\n    compare = sub.add_parser(\"compare-fixture\", help=\"Compare actual BM25 and BGE/Qdrant.\")\n    compare.add_argument(\"--model-dir\", type=Path, required=True)\n    corpus = sub.add_parser(\"compare-corpus\", help=\"Compare lexical ranks with the M07 dense report.\")\n    corpus.add_argument(\"--corpus-project\", type=Path, required=True)\n    corpus.add_argument(\"--dense-report\", type=Path, required=True)\n    corpus.add_argument(\"--output\", type=Path, required=True)\n    args = parser.parse_args()\n    try:\n        if args.mode == \"fixture\":\n            result = asdict(KeywordRetriever(fixture_chunks()).search(args.question, args.k))\n        elif args.mode == \"compare-fixture\":\n            result = compare_fixture(args.model_dir)\n        else:\n            if args.output.exists():\n                raise ValueError(\"Output already exists; choose a new report path.\")\n            result = compare_corpus(args.corpus_project, args.dense_report)\n            with args.output.open(\"x\", encoding=\"utf-8\") as handle:\n                json.dump(result, handle, indent=2, ensure_ascii=False)\n                handle.write(\"\\n\")\n            result = {k: v for k, v in result.items() if k != \"questions\"}\n        print(json.dumps(result, indent=2, ensure_ascii=False))\n    except (ValueError, OSError, KeyError, TypeError, StopIteration) as error:\n        print(f\"Error: {error}\", file=sys.stderr)\n        return 1\n    return 0\n",
      "highlight": [
        [
          38,
          41
        ]
      ],
      "goal": "Return explicit command failures and success status",
      "mentor": [
        "The CLI can print successful results. Handle invalid inputs and filesystem problems with a helpful standard-error message and nonzero exit status, then return zero only for success."
      ],
      "check": "What does exit code one mean here?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:55"
    },
    {
      "id": 56,
      "title": "Create tests/test_keyword.py",
      "phase": "Test lexical behavior",
      "path": "tests/test_keyword.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create tests/test_keyword.py",
      "mentor": [
        "Create the empty tests/test_keyword.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible."
      ],
      "check": "Why create tests/test_keyword.py before its first edit?",
      "links": [],
      "command": "touch tests/test_keyword.py",
      "output": "Expected: empty tests/test_keyword.py created.",
      "focus": null,
      "eventId": "file:tests/test_keyword.py"
    },
    {
      "id": 57,
      "title": "Import regression helpers and actual retrieval code",
      "phase": "Test lexical behavior",
      "path": "tests/test_keyword.py",
      "snapshot": "from dataclasses import replace\n\nimport pytest\nfrom llama_index.core.schema import MetadataMode\n\nfrom bm25_keyword_retriever.experiment import fixture_chunks\nfrom bm25_keyword_retriever.retriever import KeywordRetriever, lexical_node\nfrom qdrant_document_index.index import point_id\n",
      "highlight": [
        [
          1,
          8
        ]
      ],
      "goal": "Import regression helpers and actual retrieval code",
      "mentor": [
        "The keyword command is runnable. Introduce the test module with pytest, immutable record replacement, LlamaIndex metadata mode and the original identity helper for exercising real retrieval behavior."
      ],
      "check": "Why import the production KeywordRetriever in tests?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:57"
    },
    {
      "id": 58,
      "title": "Share the four-node test index",
      "phase": "Test lexical behavior",
      "path": "tests/test_keyword.py",
      "snapshot": "from dataclasses import replace\n\nimport pytest\nfrom llama_index.core.schema import MetadataMode\n\nfrom bm25_keyword_retriever.experiment import fixture_chunks\nfrom bm25_keyword_retriever.retriever import KeywordRetriever, lexical_node\nfrom qdrant_document_index.index import point_id\n\n\n@pytest.fixture(scope=\"module\")\ndef retriever():\n    return KeywordRetriever(fixture_chunks())\n",
      "highlight": [
        [
          11,
          13
        ]
      ],
      "goal": "Share the four-node test index",
      "mentor": [
        "The test imports are ready. Create a module-scoped actual lexical retriever fixture so the test suite can repeatedly query the same four original chunks without rebuilding every time."
      ],
      "check": "What is a pytest fixture?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:58"
    },
    {
      "id": 59,
      "title": "Test exact code and acronym matches",
      "phase": "Test lexical behavior",
      "path": "tests/test_keyword.py",
      "snapshot": "from dataclasses import replace\n\nimport pytest\nfrom llama_index.core.schema import MetadataMode\n\nfrom bm25_keyword_retriever.experiment import fixture_chunks\nfrom bm25_keyword_retriever.retriever import KeywordRetriever, lexical_node\nfrom qdrant_document_index.index import point_id\n\n\n@pytest.fixture(scope=\"module\")\ndef retriever():\n    return KeywordRetriever(fixture_chunks())\n\n\n@pytest.mark.parametrize(\"query,page\", [(\"ERR-42\", 1), (\"err-43\", 2), (\"TLS\", 1)])\ndef test_exact_compound_and_acronym(retriever, query, page):\n    hits = retriever.search(query, 3).hits\n    assert len(hits) == 1 and hits[0].page == page\n    assert hits[0].rank == 1 and hits[0].score > 0\n",
      "highlight": [
        [
          16,
          20
        ]
      ],
      "goal": "Test exact code and acronym matches",
      "mentor": [
        "The test index is available. Parameterize the distinct error codes and TLS acronym, then check that each query returns one correct page at rank one with positive evidence."
      ],
      "check": "Why test err-43 in lowercase?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:59"
    },
    {
      "id": 60,
      "title": "Test name retrieval, stable ties and top-k",
      "phase": "Test lexical behavior",
      "path": "tests/test_keyword.py",
      "snapshot": "from dataclasses import replace\n\nimport pytest\nfrom llama_index.core.schema import MetadataMode\n\nfrom bm25_keyword_retriever.experiment import fixture_chunks\nfrom bm25_keyword_retriever.retriever import KeywordRetriever, lexical_node\nfrom qdrant_document_index.index import point_id\n\n\n@pytest.fixture(scope=\"module\")\ndef retriever():\n    return KeywordRetriever(fixture_chunks())\n\n\n@pytest.mark.parametrize(\"query,page\", [(\"ERR-42\", 1), (\"err-43\", 2), (\"TLS\", 1)])\ndef test_exact_compound_and_acronym(retriever, query, page):\n    hits = retriever.search(query, 3).hits\n    assert len(hits) == 1 and hits[0].page == page\n    assert hits[0].rank == 1 and hits[0].score > 0\n\n\ndef test_exact_name_and_k(retriever):\n    both = retriever.search(\"Northstar\", 5).hits\n    assert {hit.page for hit in both} == {1, 2}\n    assert both[0].score == both[1].score\n    assert both[0].point_id < both[1].point_id\n    assert retriever.search(\"Northstar\", 1).hits == both[:1]\n",
      "highlight": [
        [
          23,
          28
        ]
      ],
      "goal": "Test name retrieval, stable ties and top-k",
      "mentor": [
        "The exact identifiers passed their assertions. Test the shared Northstar name across two passages, verify deterministic ordering for tied scores and enforce a smaller requested limit."
      ],
      "check": "What should k=1 do when two results tie?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:60"
    },
    {
      "id": 61,
      "title": "Test missing terms and metadata exclusion",
      "phase": "Test lexical behavior",
      "path": "tests/test_keyword.py",
      "snapshot": "from dataclasses import replace\n\nimport pytest\nfrom llama_index.core.schema import MetadataMode\n\nfrom bm25_keyword_retriever.experiment import fixture_chunks\nfrom bm25_keyword_retriever.retriever import KeywordRetriever, lexical_node\nfrom qdrant_document_index.index import point_id\n\n\n@pytest.fixture(scope=\"module\")\ndef retriever():\n    return KeywordRetriever(fixture_chunks())\n\n\n@pytest.mark.parametrize(\"query,page\", [(\"ERR-42\", 1), (\"err-43\", 2), (\"TLS\", 1)])\ndef test_exact_compound_and_acronym(retriever, query, page):\n    hits = retriever.search(query, 3).hits\n    assert len(hits) == 1 and hits[0].page == page\n    assert hits[0].rank == 1 and hits[0].score > 0\n\n\ndef test_exact_name_and_k(retriever):\n    both = retriever.search(\"Northstar\", 5).hits\n    assert {hit.page for hit in both} == {1, 2}\n    assert both[0].score == both[1].score\n    assert both[0].point_id < both[1].point_id\n    assert retriever.search(\"Northstar\", 1).hits == both[:1]\n\n\n@pytest.mark.parametrize(\"query\", [\"speedy lookups\", \"unfindable\", \"the\", \"!!!\", \"demo.pdf\"])\ndef test_no_positive_evidence(retriever, query):\n    assert retriever.search(query, 5).hits == ()\n",
      "highlight": [
        [
          31,
          33
        ]
      ],
      "goal": "Test missing terms and metadata exclusion",
      "mentor": [
        "Exact names and codes are covered. Test the paraphrase, a missing word, an English stopword, punctuation and a filename to ensure no arbitrary zero-score evidence is returned."
      ],
      "check": "Why test demo.pdf as a query?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:61"
    },
    {
      "id": 62,
      "title": "Test invalid limits and blank questions",
      "phase": "Test lexical behavior",
      "path": "tests/test_keyword.py",
      "snapshot": "from dataclasses import replace\n\nimport pytest\nfrom llama_index.core.schema import MetadataMode\n\nfrom bm25_keyword_retriever.experiment import fixture_chunks\nfrom bm25_keyword_retriever.retriever import KeywordRetriever, lexical_node\nfrom qdrant_document_index.index import point_id\n\n\n@pytest.fixture(scope=\"module\")\ndef retriever():\n    return KeywordRetriever(fixture_chunks())\n\n\n@pytest.mark.parametrize(\"query,page\", [(\"ERR-42\", 1), (\"err-43\", 2), (\"TLS\", 1)])\ndef test_exact_compound_and_acronym(retriever, query, page):\n    hits = retriever.search(query, 3).hits\n    assert len(hits) == 1 and hits[0].page == page\n    assert hits[0].rank == 1 and hits[0].score > 0\n\n\ndef test_exact_name_and_k(retriever):\n    both = retriever.search(\"Northstar\", 5).hits\n    assert {hit.page for hit in both} == {1, 2}\n    assert both[0].score == both[1].score\n    assert both[0].point_id < both[1].point_id\n    assert retriever.search(\"Northstar\", 1).hits == both[:1]\n\n\n@pytest.mark.parametrize(\"query\", [\"speedy lookups\", \"unfindable\", \"the\", \"!!!\", \"demo.pdf\"])\ndef test_no_positive_evidence(retriever, query):\n    assert retriever.search(query, 5).hits == ()\n\n\n@pytest.mark.parametrize(\"k\", [0, -1, True, 51, 1.5])\ndef test_invalid_k(retriever, k):\n    with pytest.raises(ValueError, match=\"k must be an integer\"):\n        retriever.search(\"TLS\", k)\n\n\n@pytest.mark.parametrize(\"query\", [\"\", \"   \", None])\ndef test_empty_question(retriever, query):\n    with pytest.raises(ValueError, match=\"Question must not be empty\"):\n        retriever.search(query)\n",
      "highlight": [
        [
          36,
          45
        ]
      ],
      "goal": "Test invalid limits and blank questions",
      "mentor": [
        "The no-evidence behavior is covered. Test invalid result limits and absent question text so the public search method rejects malformed input rather than passing it into the underlying library."
      ],
      "check": "Why reject True as a k value?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:62"
    },
    {
      "id": 63,
      "title": "Test empty indexes and duplicate chunks",
      "phase": "Test lexical behavior",
      "path": "tests/test_keyword.py",
      "snapshot": "from dataclasses import replace\n\nimport pytest\nfrom llama_index.core.schema import MetadataMode\n\nfrom bm25_keyword_retriever.experiment import fixture_chunks\nfrom bm25_keyword_retriever.retriever import KeywordRetriever, lexical_node\nfrom qdrant_document_index.index import point_id\n\n\n@pytest.fixture(scope=\"module\")\ndef retriever():\n    return KeywordRetriever(fixture_chunks())\n\n\n@pytest.mark.parametrize(\"query,page\", [(\"ERR-42\", 1), (\"err-43\", 2), (\"TLS\", 1)])\ndef test_exact_compound_and_acronym(retriever, query, page):\n    hits = retriever.search(query, 3).hits\n    assert len(hits) == 1 and hits[0].page == page\n    assert hits[0].rank == 1 and hits[0].score > 0\n\n\ndef test_exact_name_and_k(retriever):\n    both = retriever.search(\"Northstar\", 5).hits\n    assert {hit.page for hit in both} == {1, 2}\n    assert both[0].score == both[1].score\n    assert both[0].point_id < both[1].point_id\n    assert retriever.search(\"Northstar\", 1).hits == both[:1]\n\n\n@pytest.mark.parametrize(\"query\", [\"speedy lookups\", \"unfindable\", \"the\", \"!!!\", \"demo.pdf\"])\ndef test_no_positive_evidence(retriever, query):\n    assert retriever.search(query, 5).hits == ()\n\n\n@pytest.mark.parametrize(\"k\", [0, -1, True, 51, 1.5])\ndef test_invalid_k(retriever, k):\n    with pytest.raises(ValueError, match=\"k must be an integer\"):\n        retriever.search(\"TLS\", k)\n\n\n@pytest.mark.parametrize(\"query\", [\"\", \"   \", None])\ndef test_empty_question(retriever, query):\n    with pytest.raises(ValueError, match=\"Question must not be empty\"):\n        retriever.search(query)\n\n\ndef test_empty_collection():\n    assert KeywordRetriever([]).search(\"TLS\", 5).hits == ()\n\n\ndef test_duplicate_chunk_rejected():\n    chunks = fixture_chunks()\n    with pytest.raises(ValueError, match=\"Duplicate chunk\"):\n        KeywordRetriever(chunks + chunks)\n",
      "highlight": [
        [
          48,
          55
        ]
      ],
      "goal": "Test empty indexes and duplicate chunks",
      "mentor": [
        "The argument guards are covered. Exercise an empty node list and repeated original chunks to ensure the index creates no fake matches and never accepts ambiguous duplicate evidence IDs."
      ],
      "check": "What happens when the same chunk is supplied twice?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:63"
    },
    {
      "id": 64,
      "title": "Test exact ID, page, offsets and searchable text",
      "phase": "Test lexical behavior",
      "path": "tests/test_keyword.py",
      "snapshot": "from dataclasses import replace\n\nimport pytest\nfrom llama_index.core.schema import MetadataMode\n\nfrom bm25_keyword_retriever.experiment import fixture_chunks\nfrom bm25_keyword_retriever.retriever import KeywordRetriever, lexical_node\nfrom qdrant_document_index.index import point_id\n\n\n@pytest.fixture(scope=\"module\")\ndef retriever():\n    return KeywordRetriever(fixture_chunks())\n\n\n@pytest.mark.parametrize(\"query,page\", [(\"ERR-42\", 1), (\"err-43\", 2), (\"TLS\", 1)])\ndef test_exact_compound_and_acronym(retriever, query, page):\n    hits = retriever.search(query, 3).hits\n    assert len(hits) == 1 and hits[0].page == page\n    assert hits[0].rank == 1 and hits[0].score > 0\n\n\ndef test_exact_name_and_k(retriever):\n    both = retriever.search(\"Northstar\", 5).hits\n    assert {hit.page for hit in both} == {1, 2}\n    assert both[0].score == both[1].score\n    assert both[0].point_id < both[1].point_id\n    assert retriever.search(\"Northstar\", 1).hits == both[:1]\n\n\n@pytest.mark.parametrize(\"query\", [\"speedy lookups\", \"unfindable\", \"the\", \"!!!\", \"demo.pdf\"])\ndef test_no_positive_evidence(retriever, query):\n    assert retriever.search(query, 5).hits == ()\n\n\n@pytest.mark.parametrize(\"k\", [0, -1, True, 51, 1.5])\ndef test_invalid_k(retriever, k):\n    with pytest.raises(ValueError, match=\"k must be an integer\"):\n        retriever.search(\"TLS\", k)\n\n\n@pytest.mark.parametrize(\"query\", [\"\", \"   \", None])\ndef test_empty_question(retriever, query):\n    with pytest.raises(ValueError, match=\"Question must not be empty\"):\n        retriever.search(query)\n\n\ndef test_empty_collection():\n    assert KeywordRetriever([]).search(\"TLS\", 5).hits == ()\n\n\ndef test_duplicate_chunk_rejected():\n    chunks = fixture_chunks()\n    with pytest.raises(ValueError, match=\"Duplicate chunk\"):\n        KeywordRetriever(chunks + chunks)\n\n\ndef test_preserve_identity_and_exclude_metadata(retriever):\n    chunks = {chunk.node_id: chunk for chunk in fixture_chunks()}\n    hit = retriever.search(\"ERR-42\").hits[0]\n    chunk = chunks[hit.node_id]\n    assert hit.point_id == point_id(chunk.node_id)\n    assert (hit.file, hit.page, hit.page_label, hit.text, hit.start, hit.end) == (\n        chunk.file, chunk.page, chunk.page_label, chunk.text, chunk.start, chunk.end)\n    node = lexical_node(chunk)\n",
      "highlight": [
        [
          58,
          65
        ]
      ],
      "goal": "Test exact ID, page, offsets and searchable text",
      "mentor": [
        "The collection guards are covered. Compare the returned ranked hit against its original chunk fields, check the real dense point ID and prove metadata is excluded from searchable text."
      ],
      "check": "Which identity will later hybrid fusion join on?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:64"
    },
    {
      "id": 65,
      "title": "Prove that only passage text is indexed",
      "phase": "Test lexical behavior",
      "path": "tests/test_keyword.py",
      "snapshot": "from dataclasses import replace\n\nimport pytest\nfrom llama_index.core.schema import MetadataMode\n\nfrom bm25_keyword_retriever.experiment import fixture_chunks\nfrom bm25_keyword_retriever.retriever import KeywordRetriever, lexical_node\nfrom qdrant_document_index.index import point_id\n\n\n@pytest.fixture(scope=\"module\")\ndef retriever():\n    return KeywordRetriever(fixture_chunks())\n\n\n@pytest.mark.parametrize(\"query,page\", [(\"ERR-42\", 1), (\"err-43\", 2), (\"TLS\", 1)])\ndef test_exact_compound_and_acronym(retriever, query, page):\n    hits = retriever.search(query, 3).hits\n    assert len(hits) == 1 and hits[0].page == page\n    assert hits[0].rank == 1 and hits[0].score > 0\n\n\ndef test_exact_name_and_k(retriever):\n    both = retriever.search(\"Northstar\", 5).hits\n    assert {hit.page for hit in both} == {1, 2}\n    assert both[0].score == both[1].score\n    assert both[0].point_id < both[1].point_id\n    assert retriever.search(\"Northstar\", 1).hits == both[:1]\n\n\n@pytest.mark.parametrize(\"query\", [\"speedy lookups\", \"unfindable\", \"the\", \"!!!\", \"demo.pdf\"])\ndef test_no_positive_evidence(retriever, query):\n    assert retriever.search(query, 5).hits == ()\n\n\n@pytest.mark.parametrize(\"k\", [0, -1, True, 51, 1.5])\ndef test_invalid_k(retriever, k):\n    with pytest.raises(ValueError, match=\"k must be an integer\"):\n        retriever.search(\"TLS\", k)\n\n\n@pytest.mark.parametrize(\"query\", [\"\", \"   \", None])\ndef test_empty_question(retriever, query):\n    with pytest.raises(ValueError, match=\"Question must not be empty\"):\n        retriever.search(query)\n\n\ndef test_empty_collection():\n    assert KeywordRetriever([]).search(\"TLS\", 5).hits == ()\n\n\ndef test_duplicate_chunk_rejected():\n    chunks = fixture_chunks()\n    with pytest.raises(ValueError, match=\"Duplicate chunk\"):\n        KeywordRetriever(chunks + chunks)\n\n\ndef test_preserve_identity_and_exclude_metadata(retriever):\n    chunks = {chunk.node_id: chunk for chunk in fixture_chunks()}\n    hit = retriever.search(\"ERR-42\").hits[0]\n    chunk = chunks[hit.node_id]\n    assert hit.point_id == point_id(chunk.node_id)\n    assert (hit.file, hit.page, hit.page_label, hit.text, hit.start, hit.end) == (\n        chunk.file, chunk.page, chunk.page_label, chunk.text, chunk.start, chunk.end)\n    node = lexical_node(chunk)\n    assert node.get_content(metadata_mode=MetadataMode.EMBED) == chunk.text\n",
      "highlight": [
        [
          66,
          66
        ]
      ],
      "goal": "Prove that only passage text is indexed",
      "mentor": [
        "The source fields are verified. Inspect the exact text LlamaIndex gives to its BM25 index and show that it contains the original passage without extra searchable metadata."
      ],
      "check": "What is the embedding content mode used here?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:65"
    },
    {
      "id": 66,
      "title": "Test rejected invalid source records",
      "phase": "Test lexical behavior",
      "path": "tests/test_keyword.py",
      "snapshot": "from dataclasses import replace\n\nimport pytest\nfrom llama_index.core.schema import MetadataMode\n\nfrom bm25_keyword_retriever.experiment import fixture_chunks\nfrom bm25_keyword_retriever.retriever import KeywordRetriever, lexical_node\nfrom qdrant_document_index.index import point_id\n\n\n@pytest.fixture(scope=\"module\")\ndef retriever():\n    return KeywordRetriever(fixture_chunks())\n\n\n@pytest.mark.parametrize(\"query,page\", [(\"ERR-42\", 1), (\"err-43\", 2), (\"TLS\", 1)])\ndef test_exact_compound_and_acronym(retriever, query, page):\n    hits = retriever.search(query, 3).hits\n    assert len(hits) == 1 and hits[0].page == page\n    assert hits[0].rank == 1 and hits[0].score > 0\n\n\ndef test_exact_name_and_k(retriever):\n    both = retriever.search(\"Northstar\", 5).hits\n    assert {hit.page for hit in both} == {1, 2}\n    assert both[0].score == both[1].score\n    assert both[0].point_id < both[1].point_id\n    assert retriever.search(\"Northstar\", 1).hits == both[:1]\n\n\n@pytest.mark.parametrize(\"query\", [\"speedy lookups\", \"unfindable\", \"the\", \"!!!\", \"demo.pdf\"])\ndef test_no_positive_evidence(retriever, query):\n    assert retriever.search(query, 5).hits == ()\n\n\n@pytest.mark.parametrize(\"k\", [0, -1, True, 51, 1.5])\ndef test_invalid_k(retriever, k):\n    with pytest.raises(ValueError, match=\"k must be an integer\"):\n        retriever.search(\"TLS\", k)\n\n\n@pytest.mark.parametrize(\"query\", [\"\", \"   \", None])\ndef test_empty_question(retriever, query):\n    with pytest.raises(ValueError, match=\"Question must not be empty\"):\n        retriever.search(query)\n\n\ndef test_empty_collection():\n    assert KeywordRetriever([]).search(\"TLS\", 5).hits == ()\n\n\ndef test_duplicate_chunk_rejected():\n    chunks = fixture_chunks()\n    with pytest.raises(ValueError, match=\"Duplicate chunk\"):\n        KeywordRetriever(chunks + chunks)\n\n\ndef test_preserve_identity_and_exclude_metadata(retriever):\n    chunks = {chunk.node_id: chunk for chunk in fixture_chunks()}\n    hit = retriever.search(\"ERR-42\").hits[0]\n    chunk = chunks[hit.node_id]\n    assert hit.point_id == point_id(chunk.node_id)\n    assert (hit.file, hit.page, hit.page_label, hit.text, hit.start, hit.end) == (\n        chunk.file, chunk.page, chunk.page_label, chunk.text, chunk.start, chunk.end)\n    node = lexical_node(chunk)\n    assert node.get_content(metadata_mode=MetadataMode.EMBED) == chunk.text\n\n\n@pytest.mark.parametrize(\"changes\", [{\"page\": 0}, {\"end\": 10000}, {\"node_id\": \"bad\"}])\ndef test_bad_chunk_rejected(changes):\n    chunk = replace(fixture_chunks()[0], **changes)\n    with pytest.raises(ValueError):\n        lexical_node(chunk)\n",
      "highlight": [
        [
          69,
          73
        ]
      ],
      "goal": "Test rejected invalid source records",
      "mentor": [
        "Finally, exercise invalid provenance, mismatched offsets and a malformed deterministic ID. The converter must refuse such chunks before they can enter the lexical index or corrupt citation evidence."
      ],
      "check": "Why validate corrupted source data before indexing?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:66"
    },
    {
      "id": 67,
      "title": "List the saved project files",
      "phase": "Run real retrieval",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "List the saved project files",
      "mentor": [
        "The implementation and tests are saved. List the project directory to verify its source and test folders exist, alongside the project metadata and supplied dependency lock."
      ],
      "check": "Does ls normally show hidden files?",
      "links": [],
      "command": "ls",
      "output": "Expected: .gitignore (hidden), pyproject.toml, src, tests, results, and supplied README.md and uv.lock.",
      "focus": null,
      "eventId": "step:67"
    },
    {
      "id": 68,
      "title": "Inspect the source and test hierarchy",
      "phase": "Run real retrieval",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the source and test hierarchy",
      "mentor": [
        "The project directory is present. Find all authored Python modules and tests to confirm the actual package and test hierarchy before the dependency installation and runtime checks."
      ],
      "check": "Why restrict find to .py files?",
      "links": [],
      "command": "find src tests -type f -name '*.py'",
      "output": "Expected:\nsrc/bm25_keyword_retriever/__init__.py\nsrc/bm25_keyword_retriever/retriever.py\nsrc/bm25_keyword_retriever/experiment.py\nsrc/bm25_keyword_retriever/cli.py\ntests/test_keyword.py",
      "focus": null,
      "eventId": "step:68"
    },
    {
      "id": 69,
      "title": "Install the locked package",
      "phase": "Run real retrieval",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Install the locked package",
      "mentor": [
        "The source files are ready. Install the recorded dependency lock using Python 3.12 and independent file copies, including the new BM25 package and actual preceding packages."
      ],
      "check": "Why use --locked?",
      "links": [],
      "command": "uv sync --locked --python 3.12 --link-mode copy",
      "output": "Observed: environment installed with llama-index-retrievers-bm25 0.9.0, bm25s 0.3.17, and prior sibling packages.",
      "focus": null,
      "eventId": "step:69"
    },
    {
      "id": 70,
      "title": "Run the actual lexical regression tests",
      "phase": "Run real retrieval",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Run the actual lexical regression tests",
      "mentor": [
        "The locked packages are installed. Run the real regression suite for code matching, case normalization, no-match filtering, top-k bounds, identity preservation and invalid input handling."
      ],
      "check": "What does a passing regression suite demonstrate?",
      "links": [],
      "command": "uv run --locked pytest -q",
      "output": ".......................                                                  [100%]\n23 passed in 4.74s",
      "focus": null,
      "eventId": "step:70"
    },
    {
      "id": 71,
      "title": "Search the exact identifier ERR-42",
      "phase": "Run real retrieval",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Search the exact identifier ERR-42",
      "mentor": [
        "The tests pass. Search the fixture for the compound identifier and inspect the original page, exact text, chunk identity, rank and positive lexical score from BM25."
      ],
      "check": "Why is only one hit returned although k is three?",
      "links": [],
      "command": "uv run --locked keyword-search fixture ERR-42 --k 3",
      "output": "{\n  \"question\": \"ERR-42\",\n  \"k\": 3,\n  \"hits\": [\n    {\n      \"point_id\": \"d52626e8-afbc-5a2e-b794-9ca9d834612f\",\n      \"node_id\": \"06bedf9572ea99ea840d28219527e0add308a8522caccba3fededbe498c4dcda\",\n      \"file\": \"demo.pdf\",\n      \"page\": 1,\n      \"page_label\": \"1\",\n      \"start\": 0,\n      \"end\": 66,\n      \"text\": \"Northstar Gateway reports ERR-42 when the TLS certificate expires.\",\n      \"score\": 0.4946836829185486,\n      \"rank\": 1\n    }\n  ]\n}",
      "focus": null,
      "eventId": "step:71"
    },
    {
      "id": 72,
      "title": "Observe the lexical paraphrase miss",
      "phase": "Run real retrieval",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Observe the lexical paraphrase miss",
      "mentor": [
        "The exact code was retrieved successfully. Search the same four-node index using a paraphrase with no shared content terms and observe that BM25 returns no evidence."
      ],
      "check": "Why does a meaningful paraphrase sometimes get no BM25 hits?",
      "links": [],
      "command": "uv run --locked keyword-search fixture \"speedy lookups\"",
      "output": "{\n  \"question\": \"speedy lookups\",\n  \"k\": 3,\n  \"hits\": []\n}",
      "focus": null,
      "eventId": "step:72"
    },
    {
      "id": 73,
      "title": "Reject an invalid top-k selection",
      "phase": "Run real retrieval",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Reject an invalid top-k selection",
      "mentor": [
        "The lexical miss is a valid empty result. Demonstrate a different outcome by requesting an invalid result limit, which should return a clear command error instead."
      ],
      "check": "How does an invalid input differ from a no-match search?",
      "links": [],
      "command": "uv run --locked keyword-search fixture TLS --k 0",
      "output": "Error: k must be an integer from 1 to 50.",
      "focus": null,
      "eventId": "step:73"
    },
    {
      "id": 74,
      "title": "Locate the existing BGE artifacts",
      "phase": "Run real retrieval",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Locate the existing BGE artifacts",
      "mentor": [
        "The keyword-only example needs no embeddings. For comparison, locate the pinned BGE model used in M07 so the four teaching chunks can be searched semantically as well."
      ],
      "check": "Does BM25 require the ONNX model?",
      "links": [],
      "command": "model_dir=../../ai-d02-m04-local-text-embedding/project/model",
      "output": "Expected: path to pinned tokenizer.json and model.onnx.",
      "focus": null,
      "eventId": "step:74"
    },
    {
      "id": 75,
      "title": "Run real BM25 and BGE/Qdrant over the same four chunks",
      "phase": "Run real retrieval",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Run real BM25 and BGE/Qdrant over the same four chunks",
      "mentor": [
        "Run both actual retrieval methods over the four identical original chunks. Inspect exact codes, names and acronym results, then contrast the lexical paraphrase miss with dense retrieval."
      ],
      "check": "Did the dense retriever find the paraphrased database passage?",
      "links": [],
      "command": "uv run --locked keyword-search compare-fixture --model-dir \"$model_dir\"",
      "output": "Observed actual output (abridged to ranks by page and raw scores):\n[\n  {\n    \"question\": \"ERR-42\",\n    \"lexical\": [\n      {\n        \"page\": 1,\n        \"score\": 0.4946836829185486\n      }\n    ],\n    \"dense\": [\n      {\n        \"page\": 1,\n        \"score\": 0.7052044026660612\n      },\n      {\n        \"page\": 2,\n        \"score\": 0.6512167422588538\n      },\n      {\n        \"page\": 3,\n        \"score\": 0.5346102400576485\n      }\n    ]\n  },\n  {\n    \"question\": \"Northstar\",\n    \"lexical\": [\n      {\n        \"page\": 2,\n        \"score\": 0.28479763865470886\n      },\n      {\n        \"page\": 1,\n        \"score\": 0.28479763865470886\n      }\n    ],\n    \"dense\": [\n      {\n        \"page\": 1,\n        \"score\": 0.649212565008206\n      },\n      {\n        \"page\": 2,\n        \"score\": 0.6131416135698056\n      },\n      {\n        \"page\": 3,\n        \"score\": 0.4198661328669919\n      }\n    ]\n  },\n  {\n    \"question\": \"TLS\",\n    \"lexical\": [\n      {\n        \"page\": 1,\n        \"score\": 0.4946836829185486\n      }\n    ],\n    \"dense\": [\n      {\n        \"page\": 1,\n        \"score\": 0.6860430247011052\n      },\n      {\n        \"page\": 3,\n        \"score\": 0.47591822984032844\n      },\n      {\n        \"page\": 2,\n        \"score\": 0.4661644169985276\n      }\n    ]\n  },\n  {\n    \"question\": \"speedy lookups\",\n    \"lexical\": [],\n    \"dense\": [\n      {\n        \"page\": 3,\n        \"score\": 0.7034766134942695\n      },\n      {\n        \"page\": 2,\n        \"score\": 0.540510013209327\n      },\n      {\n        \"page\": 1,\n        \"score\": 0.5015064817468474\n      }\n    ]\n  }\n]",
      "focus": null,
      "eventId": "step:75"
    },
    {
      "id": 76,
      "title": "Locate the previously frozen corpus",
      "phase": "Run real retrieval",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Locate the previously frozen corpus",
      "mentor": [
        "The small fixture proves the methods differ. Locate the real frozen corpus to compare how their different signals affect gold-page discovery across the twenty original single-page questions."
      ],
      "check": "Why not replace the questions after seeing the fixture?",
      "links": [],
      "command": "corpus_dir=../../ai-d02-m01-document-corpus/project",
      "output": "Expected: same three source PDFs and original QA labels.",
      "focus": null,
      "eventId": "step:76"
    },
    {
      "id": 77,
      "title": "Locate the measured M07 dense report",
      "phase": "Run real retrieval",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Locate the measured M07 dense report",
      "mentor": [
        "The original corpus is located. Point to M07’s recorded dense outcomes so we can compare real lexical ranking against previous measured dense ranking without repeating model inference."
      ],
      "check": "Is the full-corpus dense score newly measured in M08?",
      "links": [],
      "command": "dense_report=../../ai-d02-m07-chunk-size-benchmark/project/results/full-benchmark.json",
      "output": "Expected: path to the measured 256/512/1024 comparison report.",
      "focus": null,
      "eventId": "step:77"
    },
    {
      "id": 78,
      "title": "Measure BM25 on the frozen 366-page corpus",
      "phase": "Run real retrieval",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Measure BM25 on the frozen 366-page corpus",
      "mentor": [
        "Execute real lexical ranking with the unchanged 256-token chunks and original twenty questions. Recompute both page-hit rates and retain all paired rankings and input fingerprints."
      ],
      "check": "What did the same frozen dataset reveal?",
      "links": [],
      "command": "uv run --locked keyword-search compare-corpus --corpus-project \"$corpus_dir\" --dense-report \"$dense_report\" --output bm25-report.json",
      "output": "{\n  \"schema\": \"d02-m08-v1\",\n  \"policy\": \"en-stopwords-lower-no-stem-compound-v1\",\n  \"fingerprint\": {\n    \"manifest_sha256\": \"ce01811938302f6ee4c4e096443dbd9c69bbe0f219db101902a545b4b3db253f\",\n    \"labels_sha256\": \"c3b5debc479df87a3673e9ca83b965aa4dfe5939c6ff3513779194fed9c55077\"\n  },\n  \"baseline_sha256\": \"4656586ad98321a74b0d26f9a743b7770f5b977fffc5c9653d6e4ed308559e1c\",\n  \"model_id\": \"BAAI/bge-small-en-v1.5@5c38ec7c405ec4b44b94cc5a9bb96e735b38267a:cls-l2-query-prefix-v1:nonoverlap-window480-unit-mean-v1\",\n  \"page_count\": 366,\n  \"chunk_size\": 256,\n  \"target_overlap\": 32,\n  \"point_count\": 1146,\n  \"ids_sha256\": \"23bd3dac5dcdb6ef4fb1a285fc8e73dc0cce19f97861a4496031c8fa1a3e6f51\",\n  \"k\": 5,\n  \"query_count\": 20,\n  \"hit_rate_at_5\": {\n    \"lexical\": 0.45,\n    \"dense\": 0.4\n  }\n}",
      "focus": null,
      "eventId": "step:78"
    }
  ],
  "result": {
    "id": 79,
    "title": "Finished BM25 keyword retriever",
    "description": "Actual lexical search with preserved chunk identities; real BGE/Qdrant fixture demonstrates complementary semantic evidence. Full-corpus dense ranks are reused from M07, and all lexical rankings were newly measured.",
    "examples": [
      {
        "title": "Exact code ERR-42",
        "url": "uv run --locked keyword-search fixture ERR-42 --k 3",
        "method": "CLI",
        "status": "Observed exit 0",
        "body": "{\n  \"question\": \"ERR-42\",\n  \"k\": 3,\n  \"hits\": [\n    {\n      \"point_id\": \"d52626e8-afbc-5a2e-b794-9ca9d834612f\",\n      \"node_id\": \"06bedf9572ea99ea840d28219527e0add308a8522caccba3fededbe498c4dcda\",\n      \"file\": \"demo.pdf\",\n      \"page\": 1,\n      \"page_label\": \"1\",\n      \"start\": 0,\n      \"end\": 66,\n      \"text\": \"Northstar Gateway reports ERR-42 when the TLS certificate expires.\",\n      \"score\": 0.4946836829185486,\n      \"rank\": 1\n    }\n  ]\n}",
        "bodyLabel": "Actual BM25 ranked evidence",
        "step": 71
      },
      {
        "title": "Same nodes, different search signals",
        "url": "uv run --locked keyword-search compare-fixture --model-dir \"$model_dir\"",
        "method": "CLI",
        "status": "Observed actual fixture comparison",
        "body": "[\n  {\n    \"question\": \"ERR-42\",\n    \"lexical\": [\n      {\n        \"page\": 1,\n        \"score\": 0.4946836829185486\n      }\n    ],\n    \"dense\": [\n      {\n        \"page\": 1,\n        \"score\": 0.7052044026660612\n      },\n      {\n        \"page\": 2,\n        \"score\": 0.6512167422588538\n      },\n      {\n        \"page\": 3,\n        \"score\": 0.5346102400576485\n      }\n    ]\n  },\n  {\n    \"question\": \"Northstar\",\n    \"lexical\": [\n      {\n        \"page\": 2,\n        \"score\": 0.28479763865470886\n      },\n      {\n        \"page\": 1,\n        \"score\": 0.28479763865470886\n      }\n    ],\n    \"dense\": [\n      {\n        \"page\": 1,\n        \"score\": 0.649212565008206\n      },\n      {\n        \"page\": 2,\n        \"score\": 0.6131416135698056\n      },\n      {\n        \"page\": 3,\n        \"score\": 0.4198661328669919\n      }\n    ]\n  },\n  {\n    \"question\": \"TLS\",\n    \"lexical\": [\n      {\n        \"page\": 1,\n        \"score\": 0.4946836829185486\n      }\n    ],\n    \"dense\": [\n      {\n        \"page\": 1,\n        \"score\": 0.6860430247011052\n      },\n      {\n        \"page\": 3,\n        \"score\": 0.47591822984032844\n      },\n      {\n        \"page\": 2,\n        \"score\": 0.4661644169985276\n      }\n    ]\n  },\n  {\n    \"question\": \"speedy lookups\",\n    \"lexical\": [],\n    \"dense\": [\n      {\n        \"page\": 3,\n        \"score\": 0.7034766134942695\n      },\n      {\n        \"page\": 2,\n        \"score\": 0.540510013209327\n      },\n      {\n        \"page\": 1,\n        \"score\": 0.5015064817468474\n      }\n    ]\n  }\n]",
        "bodyLabel": "Abridged real ranking results by source page and raw score",
        "step": 75
      },
      {
        "title": "No overlapping content terms",
        "url": "uv run --locked keyword-search fixture \"speedy lookups\"",
        "method": "CLI",
        "status": "Observed exit 0",
        "body": "{\n  \"question\": \"speedy lookups\",\n  \"k\": 3,\n  \"hits\": []\n}",
        "bodyLabel": "Valid empty lexical result",
        "step": 72
      },
      {
        "title": "Frozen 20-question corpus comparison",
        "url": "uv run --locked keyword-search compare-corpus --corpus-project \"$corpus_dir\" --dense-report \"$dense_report\" --output bm25-report.json",
        "method": "CLI",
        "status": "Observed exit 0",
        "body": "{\n  \"schema\": \"d02-m08-v1\",\n  \"policy\": \"en-stopwords-lower-no-stem-compound-v1\",\n  \"fingerprint\": {\n    \"manifest_sha256\": \"ce01811938302f6ee4c4e096443dbd9c69bbe0f219db101902a545b4b3db253f\",\n    \"labels_sha256\": \"c3b5debc479df87a3673e9ca83b965aa4dfe5939c6ff3513779194fed9c55077\"\n  },\n  \"baseline_sha256\": \"4656586ad98321a74b0d26f9a743b7770f5b977fffc5c9653d6e4ed308559e1c\",\n  \"model_id\": \"BAAI/bge-small-en-v1.5@5c38ec7c405ec4b44b94cc5a9bb96e735b38267a:cls-l2-query-prefix-v1:nonoverlap-window480-unit-mean-v1\",\n  \"page_count\": 366,\n  \"chunk_size\": 256,\n  \"target_overlap\": 32,\n  \"point_count\": 1146,\n  \"ids_sha256\": \"23bd3dac5dcdb6ef4fb1a285fc8e73dc0cce19f97861a4496031c8fa1a3e6f51\",\n  \"k\": 5,\n  \"query_count\": 20,\n  \"hit_rate_at_5\": {\n    \"lexical\": 0.45,\n    \"dense\": 0.4\n  }\n}",
        "bodyLabel": "Actual BM25 45% versus M07 dense 40%",
        "step": 78
      },
      {
        "title": "Invalid k=0",
        "url": "uv run --locked keyword-search fixture TLS --k 0",
        "method": "CLI",
        "status": "Observed exit 1",
        "body": "Error: k must be an integer from 1 to 50.",
        "bodyLabel": "Explicit validation error",
        "step": 73
      }
    ],
    "tests": {
      "command": "uv run --locked pytest -q",
      "total": 23,
      "failures": 0,
      "errors": 0,
      "result": "23 passed · actual lexical tests and captured comparisons",
      "step": 70
    },
    "note": "No held-out accuracy or answer correctness claim. BM25 uses lowercased compound terms without stemming; this is an identifier-focused token policy. It retrieves all candidates to filter zero scores and deterministically break tied ranks, suitable for this small corpus. Full corpus dense ranks are saved M07 evidence; see project/results for complete rankings."
  },
  "review": {
    "id": 80,
    "title": "Learning and confidence checklist",
    "description": "Check only skills you can explain or reproduce. This is a self-assessment, not measured mastery.",
    "items": [
      {
        "id": "1",
        "label": "I can explain BM25 versus dense similarity.",
        "step": 21
      },
      {
        "id": "2",
        "label": "I can preserve the shared chunk and point IDs.",
        "step": 23
      },
      {
        "id": "3",
        "label": "I can exclude metadata from searchable text.",
        "step": 65
      },
      {
        "id": "4",
        "label": "I can set the keyword tokenizer policy.",
        "step": 26
      },
      {
        "id": "5",
        "label": "I can reject invalid queries and top-k.",
        "step": 27
      },
      {
        "id": "6",
        "label": "I can discard nonpositive lexical results.",
        "step": 28
      },
      {
        "id": "7",
        "label": "I can break score ties deterministically.",
        "step": 30
      },
      {
        "id": "8",
        "label": "I can compare real lexical and semantic fixture rankings.",
        "step": 75
      },
      {
        "id": "9",
        "label": "I can identify a paraphrase miss.",
        "step": 72
      },
      {
        "id": "10",
        "label": "I can validate saved dense evidence against original chunks.",
        "step": 45
      },
      {
        "id": "11",
        "label": "I can compute comparable page-hit rates.",
        "step": 47
      },
      {
        "id": "12",
        "label": "I can reproduce the measured frozen corpus comparison.",
        "step": 78
      }
    ]
  }
};
