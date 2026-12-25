globalThis.MINI_PROJECT = {
  "title": "Page-Aware PDF Ingestion and Cleanup",
  "projectId": "ai-d02-m02-page-aware-pdf-ingestion",
  "stack": [
    "Python 3.12",
    "uv",
    "pypdf",
    "corpus-benchmark",
    "JSONL",
    "pytest"
  ],
  "files": [
    "pyproject.toml",
    "src/page_ingest/__init__.py",
    "fixtures/corpus.json",
    "src/page_ingest/records.py",
    "src/page_ingest/extract.py",
    "src/page_ingest/cleanup.py",
    "src/page_ingest/pipeline.py",
    "src/page_ingest/cli.py",
    "tests/test_ingestion.py"
  ],
  "intro": {
    "id": 0,
    "title": "Introduction — preserve provenance before chunking",
    "phase": "Before you write code",
    "path": null,
    "snapshot": null,
    "highlight": [],
    "goal": "Extract clean page-level records with stable identity and auditable text transformations.",
    "mentor": [
      "A retrieval system cannot provide reliable citations if PDF extraction discards physical page identities or removes meaningful content. Build a page-aware ingestion package that reuses the frozen D02-M01 corpus, preserves exact raw text and labels, removes only recurring document-edge lines, and flags pages with no usable text. The real fixture and full-corpus run demonstrate provenance and evidence protection.",
      "Complete D02-M01’s corpus and gold dataset first. Use a checkout of both project directories, Python 3.12, uv, pypdf and Bash/Git Bash. The real upstream validator is installed as a sibling dependency. Download the exact public originals using its documented script. No LLM, vector database, OCR, or paid API is required. The simulator is a static replay."
    ],
    "check": "Why should a RAG pipeline preserve physical page identity during PDF ingestion?",
    "links": [],
    "command": null,
    "output": null,
    "overview": {
      "headline": "Page-Aware PDF Ingestion and Cleanup",
      "description": "A retrieval system cannot provide reliable citations if PDF extraction discards physical page identities or removes meaningful content. Build a page-aware ingestion package that reuses the frozen D02-M01 corpus, preserves exact raw text and labels, removes only recurring document-edge lines, and flags pages with no usable text. The real fixture and full-corpus run demonstrate provenance and evidence protection.",
      "flow": [
        {
          "label": "Verified PDF readers",
          "detail": "Reuse frozen D02-M01 manifest and checksums"
        },
        {
          "label": "Physical page records",
          "detail": "Filename, one-based page, label, raw text, status"
        },
        {
          "label": "Boundary cleanup",
          "detail": "Only repeated first/last lines; reversible audit"
        },
        {
          "label": "JSONL export",
          "detail": "Raw/cleaned pages and gold-anchor protection"
        }
      ],
      "examples": [
        {
          "request": "uv run --locked pdf-ingest --fixture fixtures --output fixture-records.jsonl --preview",
          "status": "Exit 0 · real synthetic PDF",
          "body": "4 physical pages; 2 with text, 1 no-text, 1 image-only; 4 edge removals. Page 1 label: i."
        },
        {
          "request": "uv run --locked pdf-ingest --corpus-project ../../ai-d02-m01-document-corpus/project --output records.jsonl",
          "status": "Exit 0 · full corpus",
          "body": "Pages: 366 across 3 PDFs\nExtraction: text=366, no_text=0, image_only=0, unreadable=0\nRemoved edge lines: 362\nGold anchors preserved in raw and cleaned pages: 30\nOutput: records.jsonl"
        }
      ],
      "prerequisites": "Complete D02-M01’s corpus and gold dataset first. Use a checkout of both project directories, Python 3.12, uv, pypdf and Bash/Git Bash. The real upstream validator is installed as a sibling dependency. Download the exact public originals using its documented script. No LLM, vector database, OCR, or paid API is required. The simulator is a static replay.",
      "roadmap": [
        "Reuse the previous corpus loader and pinned environment.",
        "Define immutable physical page and removal audit records.",
        "Extract each physical PDF page with label and status metadata.",
        "Detect recurring same-edge lines per document, preserve raw and body text.",
        "Verify all original gold anchors and export JSONL.",
        "Test real labels, text, image-only/no-text and controlled failure cases."
      ],
      "concepts": [
        {
          "name": "Physical page",
          "description": "One-based PDF page position; the stable citation index."
        },
        {
          "name": "PDF page label",
          "description": "Optional display label such as roman numeral i or App-1."
        },
        {
          "name": "Raw text",
          "description": "Original extraction result, preserved unchanged."
        },
        {
          "name": "Recurring edge",
          "description": "Matching first/last nonblank line on enough eligible pages of the same PDF."
        },
        {
          "name": "Image-only",
          "description": "No extractable text, but an embedded image is detected. No OCR performed."
        },
        {
          "name": "Audit record",
          "description": "Original removed line text, location, and edge role."
        }
      ],
      "metadata": [
        [
          "Difficulty",
          "Beginner · Day 02",
          "PDF ingestion and source provenance."
        ],
        [
          "Programming language",
          "Python 3.12",
          "Use immutable typed page records."
        ],
        [
          "Build tool",
          "uv + setuptools",
          "Install both locked package contracts."
        ],
        [
          "PDF reader",
          "pypdf 6.21.4",
          "Extract physical pages, text, labels and image presence."
        ],
        [
          "Upstream dependency",
          "corpus-benchmark 0.1.0",
          "Verify the original manifest, PDF bytes and gold dataset."
        ],
        [
          "Interface",
          "Local CLI + JSONL",
          "Export one record per physical page."
        ],
        [
          "Testing",
          "pytest 8.3.5",
          "Verify real fixture and targeted failure cases."
        ],
        [
          "Infrastructure",
          "Local files",
          "No OCR, vector database, cloud or model calls."
        ]
      ]
    }
  },
  "steps": [
    {
      "id": 1,
      "title": "Locate the repository root",
      "phase": "Reuse the benchmark environment",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Locate the repository root",
      "mentor": [
        "Begin at the repository root containing the already completed document corpus. This lesson imports its real validator, so the two project directories must remain available together."
      ],
      "check": "Why start from the repository root for this lesson?",
      "links": [],
      "command": "pwd",
      "output": "Expected: your Mini-Projects checkout.",
      "focus": null,
      "eventId": "step:1"
    },
    {
      "id": 2,
      "title": "Create the separate ingestion project",
      "phase": "Reuse the benchmark environment",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the separate ingestion project",
      "mentor": [
        "Create a distinct project directory rather than modifying the benchmark. Ingestion consumes those frozen PDFs and reference labels without replacing the corpus selection or validation code."
      ],
      "check": "Why keep ingestion separate from corpus labeling?",
      "links": [],
      "command": "mkdir -p ai-d02-m02-page-aware-pdf-ingestion/project",
      "output": "Expected: new project folder created.",
      "focus": null,
      "eventId": "step:2"
    },
    {
      "id": 3,
      "title": "Enter the ingestion project",
      "phase": "Reuse the benchmark environment",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Enter the ingestion project",
      "mentor": [
        "Move into the new project so the relative dependency path and subsequent file commands resolve correctly. Create only the files that belong to this new lesson."
      ],
      "check": "What is the effect of cd on relative dependency paths?",
      "links": [],
      "command": "cd ai-d02-m02-page-aware-pdf-ingestion/project",
      "output": "Expected: working directory is the ingestion project.",
      "focus": null,
      "eventId": "step:3"
    },
    {
      "id": 4,
      "title": "Check Python",
      "phase": "Reuse the benchmark environment",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Check Python",
      "mentor": [
        "Use the same Python version as the frozen benchmark. The previous package contract and our new typed page records should run in one consistent local environment."
      ],
      "check": "What Python minor version is shared by the two projects?",
      "links": [],
      "command": "python --version",
      "output": "Expected: Python 3.12.16 or another compatible 3.12 release.",
      "focus": null,
      "eventId": "step:4"
    },
    {
      "id": 5,
      "title": "Check uv",
      "phase": "Reuse the benchmark environment",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Check uv",
      "mentor": [
        "Confirm uv is available to resolve the pinned PDF reader and the local benchmark dependency together. This preserves the package workflow already learned in the foundation projects."
      ],
      "check": "Why pin dependencies even when two projects use the same reader?",
      "links": [],
      "command": "uv --version",
      "output": "Expected: uv 0.13.15.",
      "focus": null,
      "eventId": "step:5"
    },
    {
      "id": 6,
      "title": "Create src/page_ingest folder",
      "phase": "Reuse the benchmark environment",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create src/page_ingest folder",
      "mentor": [
        "Create the src/page_ingest directory for page extraction and cleanup modules. Keep the new lesson’s test data and source code clearly separated so learners can inspect each role independently."
      ],
      "check": "What belongs in the src/page_ingest directory?",
      "links": [],
      "command": "mkdir -p src/page_ingest",
      "output": "Expected: folder created.",
      "focus": null,
      "eventId": "step:6"
    },
    {
      "id": 7,
      "title": "Create fixtures folder",
      "phase": "Reuse the benchmark environment",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create fixtures folder",
      "mentor": [
        "Create the fixtures directory for the supplied four-page synthetic PDF and manifest. Keep the new lesson’s test data and source code clearly separated so learners can inspect each role independently."
      ],
      "check": "What belongs in the fixtures directory?",
      "links": [],
      "command": "mkdir -p fixtures",
      "output": "Expected: folder created.",
      "focus": null,
      "eventId": "step:7"
    },
    {
      "id": 8,
      "title": "Create tests folder",
      "phase": "Reuse the benchmark environment",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create tests folder",
      "mentor": [
        "Create the tests directory for independent positive and negative checks. Keep the new lesson’s test data and source code clearly separated so learners can inspect each role independently."
      ],
      "check": "What belongs in the tests directory?",
      "links": [],
      "command": "mkdir -p tests",
      "output": "Expected: folder created.",
      "focus": null,
      "eventId": "step:8"
    },
    {
      "id": 9,
      "title": "Create pyproject.toml",
      "phase": "Reuse the benchmark environment",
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
      "title": "Reuse the package backend and pin dependencies",
      "phase": "Reuse the benchmark environment",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"page-aware-ingestion\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"pypdf==6.21.4\", \"corpus-benchmark==0.1.0\"]\n",
      "highlight": [
        [
          1,
          9
        ]
      ],
      "goal": "Reuse the package backend and pin dependencies",
      "mentor": [
        "Use the same tested packaging backend and Python constraints as the earlier project. Add the verified PDF reader and the previous benchmark package as runtime dependencies."
      ],
      "check": "Which previous package does this project consume?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:10"
    },
    {
      "id": 11,
      "title": "Expose the CLI and link the actual sibling project",
      "phase": "Reuse the benchmark environment",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"page-aware-ingestion\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"pypdf==6.21.4\", \"corpus-benchmark==0.1.0\"]\n\n[project.scripts]\npdf-ingest = \"page_ingest.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.uv.sources]\ncorpus-benchmark = { path = \"../../ai-d02-m01-document-corpus/project\", editable = true }\n",
      "highlight": [
        [
          11,
          18
        ]
      ],
      "goal": "Expose the CLI and link the actual sibling project",
      "mentor": [
        "Rather than duplicate the earlier PDF verification logic, configure uv to install the original sibling source. Expose this project through its own installed pdf-ingest command and source layout."
      ],
      "check": "How does the local dependency preserve the prior contract?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:11"
    },
    {
      "id": 12,
      "title": "Pin the automated test dependency",
      "phase": "Reuse the benchmark environment",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"page-aware-ingestion\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"pypdf==6.21.4\", \"corpus-benchmark==0.1.0\"]\n\n[project.scripts]\npdf-ingest = \"page_ingest.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.uv.sources]\ncorpus-benchmark = { path = \"../../ai-d02-m01-document-corpus/project\", editable = true }\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]\n",
      "highlight": [
        [
          20,
          21
        ]
      ],
      "goal": "Pin the automated test dependency",
      "mentor": [
        "The runtime uses the real previous project and PDF reader. Add pytest only to the development dependency group so regression checks use a reproducible test environment."
      ],
      "check": "Why keep pytest in a development dependency group?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:12"
    },
    {
      "id": 13,
      "title": "Create src/page_ingest/__init__.py",
      "phase": "Reuse the benchmark environment",
      "path": "src/page_ingest/__init__.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create src/page_ingest/__init__.py",
      "mentor": [
        "Create the empty src/page_ingest/__init__.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible."
      ],
      "check": "Why create src/page_ingest/__init__.py before its first edit?",
      "links": [],
      "command": "touch src/page_ingest/__init__.py",
      "output": "Expected: empty src/page_ingest/__init__.py created.",
      "focus": null,
      "eventId": "file:src/page_ingest/__init__.py"
    },
    {
      "id": 14,
      "title": "Publish the package version constant",
      "phase": "Reuse the benchmark environment",
      "path": "src/page_ingest/__init__.py",
      "snapshot": "__version__ = \"0.1.0\"\n",
      "highlight": [
        [
          1,
          1
        ]
      ],
      "goal": "Publish the package version constant",
      "mentor": [
        "The package metadata is ready. Expose a small version constant for future chunking and retrieval lessons that need to identify the reusable page ingestion contract precisely."
      ],
      "check": "Which version identifies this page ingestion interface?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:14"
    },
    {
      "id": 15,
      "title": "Create fixtures/corpus.json",
      "phase": "Define page records and fixtures",
      "path": "fixtures/corpus.json",
      "snapshot": "",
      "highlight": [],
      "goal": "Create fixtures/corpus.json",
      "mentor": [
        "Create the empty fixtures/corpus.json file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible."
      ],
      "check": "Why create fixtures/corpus.json before its first edit?",
      "links": [],
      "command": "touch fixtures/corpus.json",
      "output": "Expected: empty fixtures/corpus.json created.",
      "focus": null,
      "eventId": "file:fixtures/corpus.json"
    },
    {
      "id": 16,
      "title": "Pin the four-page synthetic handbook",
      "phase": "Define page records and fixtures",
      "path": "fixtures/corpus.json",
      "snapshot": "[\n  {\n    \"file\": \"handbook.pdf\",\n    \"pages\": 4,\n    \"sha256\": \"28945d6aa945fe4cf8b968de903fc6f9c123db26255b46a564747b339e7beb79\",\n    \"url\": null\n  }\n]\n",
      "highlight": [
        [
          1,
          8
        ]
      ],
      "goal": "Pin the four-page synthetic handbook",
      "mentor": [
        "Use a small deterministic PDF containing two readable pages, a blank page and an embedded image. Verify the actual fixture identity with the earlier loader before testing extraction."
      ],
      "check": "Why use four pages in the test fixture?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:16"
    },
    {
      "id": 17,
      "title": "Obtain the supplied handbook fixture",
      "phase": "Define page records and fixtures",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Obtain the supplied handbook fixture",
      "mentor": [
        "The synthetic handbook is supplied with the project to avoid teaching PDF binary construction here. Retrieve the exact fixture before running the checksum and page-label tests."
      ],
      "check": "What kind of text is contained in the synthetic fixture?",
      "links": [],
      "command": "curl -fL https://raw.githubusercontent.com/sabareeshrao/Mini-Projects/main/ai-d02-m02-page-aware-pdf-ingestion/project/fixtures/handbook.pdf -o fixtures/handbook.pdf",
      "output": "Expected: supplied handbook.pdf saved.",
      "focus": null,
      "eventId": "step:17"
    },
    {
      "id": 18,
      "title": "Inspect the fixture manifest",
      "phase": "Define page records and fixtures",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the fixture manifest",
      "mentor": [
        "Read the fixture metadata before building the page contract. The actual PDF count and source identity are inherited from the earlier benchmark loader rather than invented by ingestion."
      ],
      "check": "Why does the fixture retain a SHA-256 digest?",
      "links": [],
      "command": "cat fixtures/corpus.json",
      "output": "Expected: the handbook.pdf record, four pages and its pinned digest.",
      "focus": null,
      "eventId": "step:18"
    },
    {
      "id": 19,
      "title": "Create src/page_ingest/records.py",
      "phase": "Define page records and fixtures",
      "path": "src/page_ingest/records.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create src/page_ingest/records.py",
      "mentor": [
        "Create the empty src/page_ingest/records.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible."
      ],
      "check": "Why create src/page_ingest/records.py before its first edit?",
      "links": [],
      "command": "touch src/page_ingest/records.py",
      "output": "Expected: empty src/page_ingest/records.py created.",
      "focus": null,
      "eventId": "file:src/page_ingest/records.py"
    },
    {
      "id": 20,
      "title": "Record an auditable removed edge",
      "phase": "Define page records and fixtures",
      "path": "src/page_ingest/records.py",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass RemovedEdge:\n    edge: str\n    line: int\n    text: str\n",
      "highlight": [
        [
          1,
          8
        ]
      ],
      "goal": "Record an auditable removed edge",
      "mentor": [
        "Instead of destroying source text when cleaning, record exactly which edge line was removed. Define a frozen dataclass with the original extracted line number and text."
      ],
      "check": "What information is needed to audit a removed edge line?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:20"
    },
    {
      "id": 21,
      "title": "Define stable physical page metadata",
      "phase": "Define page records and fixtures",
      "path": "src/page_ingest/records.py",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass RemovedEdge:\n    edge: str\n    line: int\n    text: str\n\n\n@dataclass(frozen=True)\nclass PageRecord:\n    file: str\n    page: int\n    page_label: str\n    label_source: str\n    status: str\n",
      "highlight": [
        [
          11,
          17
        ]
      ],
      "goal": "Define stable physical page metadata",
      "mentor": [
        "A source citation needs more than extracted text. Represent each physical page as a typed frozen object with the original filename, physical index, label and extraction status."
      ],
      "check": "Which two fields together identify a source page unambiguously?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:21"
    },
    {
      "id": 22,
      "title": "Keep original text and cleanup evidence separately",
      "phase": "Define page records and fixtures",
      "path": "src/page_ingest/records.py",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass RemovedEdge:\n    edge: str\n    line: int\n    text: str\n\n\n@dataclass(frozen=True)\nclass PageRecord:\n    file: str\n    page: int\n    page_label: str\n    label_source: str\n    status: str\n    raw_text: str | None\n    cleaned_text: str | None\n    removed_edges: tuple[RemovedEdge, ...] = ()\n    error: str | None = None\n",
      "highlight": [
        [
          18,
          21
        ]
      ],
      "goal": "Keep original text and cleanup evidence separately",
      "mentor": [
        "Extend the page record with the exact raw text and a separate cleaned representation. Record removed edge details and extraction errors without altering original provenance or dropping pages."
      ],
      "check": "Why keep raw_text alongside cleaned_text?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:22"
    },
    {
      "id": 23,
      "title": "Create src/page_ingest/extract.py",
      "phase": "Extract physical pages",
      "path": "src/page_ingest/extract.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create src/page_ingest/extract.py",
      "mentor": [
        "Create the empty src/page_ingest/extract.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible."
      ],
      "check": "Why create src/page_ingest/extract.py before its first edit?",
      "links": [],
      "command": "touch src/page_ingest/extract.py",
      "output": "Expected: empty src/page_ingest/extract.py created.",
      "focus": null,
      "eventId": "file:src/page_ingest/extract.py"
    },
    {
      "id": 24,
      "title": "Import the PDF reader and immutable page contract",
      "phase": "Extract physical pages",
      "path": "src/page_ingest/extract.py",
      "snapshot": "from pypdf import PdfReader\n\nfrom .records import PageRecord\n",
      "highlight": [
        [
          1,
          3
        ]
      ],
      "goal": "Import the PDF reader and immutable page contract",
      "mentor": [
        "We have defined the page structure. Import the actual PDF reader and our page record so extraction can produce typed data without losing useful metadata between processing stages."
      ],
      "check": "Which module supplies the PageRecord type?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:24"
    },
    {
      "id": 25,
      "title": "Initialize the physical label fallback",
      "phase": "Extract physical pages",
      "path": "src/page_ingest/extract.py",
      "snapshot": "from pypdf import PdfReader\n\nfrom .records import PageRecord\n\n\ndef extract_pages(filename: str, reader: PdfReader) -> list[PageRecord]:\n    count = len(reader.pages)\n    labels = [str(index) for index in range(1, count + 1)]\n    label_source = \"physical_index\"\n",
      "highlight": [
        [
          6,
          9
        ]
      ],
      "goal": "Initialize the physical label fallback",
      "mentor": [
        "Open the verified document through the earlier reader interface. Start with the physical page count and default labels, which remain available when PDF-specific label metadata is missing."
      ],
      "check": "How are fallback page labels generated?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:25"
    },
    {
      "id": 26,
      "title": "Use genuine PDF page-label metadata when valid",
      "phase": "Extract physical pages",
      "path": "src/page_ingest/extract.py",
      "snapshot": "from pypdf import PdfReader\n\nfrom .records import PageRecord\n\n\ndef extract_pages(filename: str, reader: PdfReader) -> list[PageRecord]:\n    count = len(reader.pages)\n    labels = [str(index) for index in range(1, count + 1)]\n    label_source = \"physical_index\"\n    try:\n        if \"/PageLabels\" in reader.trailer[\"/Root\"]:\n            supplied = reader.page_labels\n            if len(supplied) == count and all(isinstance(label, str) and label for label in supplied):\n                labels, label_source = supplied, \"pdf_metadata\"\n    except Exception:\n        # Broken label metadata cannot change one-based physical identities.\n        pass\n",
      "highlight": [
        [
          10,
          17
        ]
      ],
      "goal": "Use genuine PDF page-label metadata when valid",
      "mentor": [
        "Some PDFs contain roman numerals or section-specific page labels in metadata. Use those labels only when the reader returns a matching valid list; retain physical fallback otherwise."
      ],
      "check": "Can a PDF label replace the stable physical index?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:26"
    },
    {
      "id": 27,
      "title": "Extract one text page at a time",
      "phase": "Extract physical pages",
      "path": "src/page_ingest/extract.py",
      "snapshot": "from pypdf import PdfReader\n\nfrom .records import PageRecord\n\n\ndef extract_pages(filename: str, reader: PdfReader) -> list[PageRecord]:\n    count = len(reader.pages)\n    labels = [str(index) for index in range(1, count + 1)]\n    label_source = \"physical_index\"\n    try:\n        if \"/PageLabels\" in reader.trailer[\"/Root\"]:\n            supplied = reader.page_labels\n            if len(supplied) == count and all(isinstance(label, str) and label for label in supplied):\n                labels, label_source = supplied, \"pdf_metadata\"\n    except Exception:\n        # Broken label metadata cannot change one-based physical identities.\n        pass\n    records = []\n    for index, page in enumerate(reader.pages):\n        raw = None\n        error = None\n        try:\n            raw = page.extract_text()\n            if raw and raw.strip():\n                status = \"text\"\n",
      "highlight": [
        [
          18,
          25
        ]
      ],
      "goal": "Extract one text page at a time",
      "mentor": [
        "The label mapping is established before extraction. Walk through the physical pages individually, initialize absent text and error fields, and classify a page containing meaningful extracted text."
      ],
      "check": "Why iterate through pages rather than concatenate a PDF first?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:27"
    },
    {
      "id": 28,
      "title": "Distinguish image-only, no-text and unreadable pages",
      "phase": "Extract physical pages",
      "path": "src/page_ingest/extract.py",
      "snapshot": "from pypdf import PdfReader\n\nfrom .records import PageRecord\n\n\ndef extract_pages(filename: str, reader: PdfReader) -> list[PageRecord]:\n    count = len(reader.pages)\n    labels = [str(index) for index in range(1, count + 1)]\n    label_source = \"physical_index\"\n    try:\n        if \"/PageLabels\" in reader.trailer[\"/Root\"]:\n            supplied = reader.page_labels\n            if len(supplied) == count and all(isinstance(label, str) and label for label in supplied):\n                labels, label_source = supplied, \"pdf_metadata\"\n    except Exception:\n        # Broken label metadata cannot change one-based physical identities.\n        pass\n    records = []\n    for index, page in enumerate(reader.pages):\n        raw = None\n        error = None\n        try:\n            raw = page.extract_text()\n            if raw and raw.strip():\n                status = \"text\"\n            elif len(page.images):\n                status = \"image_only\"\n            else:\n                status = \"no_text\"\n        except Exception as exc:\n            status, error = \"unreadable\", type(exc).__name__\n",
      "highlight": [
        [
          26,
          31
        ]
      ],
      "goal": "Distinguish image-only, no-text and unreadable pages",
      "mentor": [
        "When extracted text is absent, inspect embedded images to distinguish an image-only page from another no-text page. Record extraction failures explicitly rather than silently dropping affected pages."
      ],
      "check": "How does image_only differ from unreadable?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:28"
    },
    {
      "id": 29,
      "title": "Append immutable page records in physical order",
      "phase": "Extract physical pages",
      "path": "src/page_ingest/extract.py",
      "snapshot": "from pypdf import PdfReader\n\nfrom .records import PageRecord\n\n\ndef extract_pages(filename: str, reader: PdfReader) -> list[PageRecord]:\n    count = len(reader.pages)\n    labels = [str(index) for index in range(1, count + 1)]\n    label_source = \"physical_index\"\n    try:\n        if \"/PageLabels\" in reader.trailer[\"/Root\"]:\n            supplied = reader.page_labels\n            if len(supplied) == count and all(isinstance(label, str) and label for label in supplied):\n                labels, label_source = supplied, \"pdf_metadata\"\n    except Exception:\n        # Broken label metadata cannot change one-based physical identities.\n        pass\n    records = []\n    for index, page in enumerate(reader.pages):\n        raw = None\n        error = None\n        try:\n            raw = page.extract_text()\n            if raw and raw.strip():\n                status = \"text\"\n            elif len(page.images):\n                status = \"image_only\"\n            else:\n                status = \"no_text\"\n        except Exception as exc:\n            status, error = \"unreadable\", type(exc).__name__\n        record = PageRecord(\n            file=filename, page=index + 1, page_label=labels[index],\n            label_source=label_source, status=status, raw_text=raw,\n            cleaned_text=raw, error=error,\n        )\n        records.append(record)\n    return records\n",
      "highlight": [
        [
          32,
          38
        ]
      ],
      "goal": "Append immutable page records in physical order",
      "mentor": [
        "For every physical page, construct the stable record regardless of extraction status. Keep the original raw value and initial identical cleaned value; the next component will handle cleaning."
      ],
      "check": "Why does an unreadable page still receive a record?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:29"
    },
    {
      "id": 30,
      "title": "Create src/page_ingest/cleanup.py",
      "phase": "Clean recurring edge lines",
      "path": "src/page_ingest/cleanup.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create src/page_ingest/cleanup.py",
      "mentor": [
        "Create the empty src/page_ingest/cleanup.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible."
      ],
      "check": "Why create src/page_ingest/cleanup.py before its first edit?",
      "links": [],
      "command": "touch src/page_ingest/cleanup.py",
      "output": "Expected: empty src/page_ingest/cleanup.py created.",
      "focus": null,
      "eventId": "file:src/page_ingest/cleanup.py"
    },
    {
      "id": 31,
      "title": "Import counting and immutable replacement tools",
      "phase": "Clean recurring edge lines",
      "path": "src/page_ingest/cleanup.py",
      "snapshot": "from collections import Counter\nfrom dataclasses import replace\nfrom math import ceil\n\nfrom corpus_benchmark.validate import normalize\n\nfrom .records import PageRecord, RemovedEdge\n",
      "highlight": [
        [
          1,
          7
        ]
      ],
      "goal": "Import counting and immutable replacement tools",
      "mentor": [
        "Extraction now produces page records without modifying source text. For conservative cleanup, use occurrence counts, immutable replacement, a percentage threshold and the same text normalization from D02-M01."
      ],
      "check": "Why reuse normalize from the earlier benchmark package?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:31"
    },
    {
      "id": 32,
      "title": "Select only first and last nonblank lines",
      "phase": "Clean recurring edge lines",
      "path": "src/page_ingest/cleanup.py",
      "snapshot": "from collections import Counter\nfrom dataclasses import replace\nfrom math import ceil\n\nfrom corpus_benchmark.validate import normalize\n\nfrom .records import PageRecord, RemovedEdge\n\n\ndef edge_candidates(raw: str) -> tuple[list[str], int, int] | None:\n    lines = raw.splitlines(keepends=True)\n    nonblank = [index for index, line in enumerate(lines) if line.strip()]\n    if len(nonblank) < 4:\n        return None\n    return lines, nonblank[0], nonblank[-1]\n",
      "highlight": [
        [
          10,
          15
        ]
      ],
      "goal": "Select only first and last nonblank lines",
      "mentor": [
        "Avoid cleaning arbitrary repeated text. Preserve line endings, locate nonblank extracted lines, and consider only pages with enough content that two boundary lines can be evaluated separately."
      ],
      "check": "Why call splitlines with keepends=True?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:32"
    },
    {
      "id": 33,
      "title": "Collect readable pages for one document",
      "phase": "Clean recurring edge lines",
      "path": "src/page_ingest/cleanup.py",
      "snapshot": "from collections import Counter\nfrom dataclasses import replace\nfrom math import ceil\n\nfrom corpus_benchmark.validate import normalize\n\nfrom .records import PageRecord, RemovedEdge\n\n\ndef edge_candidates(raw: str) -> tuple[list[str], int, int] | None:\n    lines = raw.splitlines(keepends=True)\n    nonblank = [index for index, line in enumerate(lines) if line.strip()]\n    if len(nonblank) < 4:\n        return None\n    return lines, nonblank[0], nonblank[-1]\n\n\ndef clean_document(records: list[PageRecord]) -> list[PageRecord]:\n    eligible = {}\n    headers, footers = Counter(), Counter()\n    for index, record in enumerate(records):\n        if record.status != \"text\" or record.raw_text is None:\n            continue\n",
      "highlight": [
        [
          18,
          23
        ]
      ],
      "goal": "Collect readable pages for one document",
      "mentor": [
        "Now process one document’s page records. Exclude blank, image-only and unreadable pages from edge voting, keeping the raw texts and original page sequence intact for the next step."
      ],
      "check": "Which extraction statuses are excluded from edge voting?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:33"
    },
    {
      "id": 34,
      "title": "Count eligible first and last line candidates",
      "phase": "Clean recurring edge lines",
      "path": "src/page_ingest/cleanup.py",
      "snapshot": "from collections import Counter\nfrom dataclasses import replace\nfrom math import ceil\n\nfrom corpus_benchmark.validate import normalize\n\nfrom .records import PageRecord, RemovedEdge\n\n\ndef edge_candidates(raw: str) -> tuple[list[str], int, int] | None:\n    lines = raw.splitlines(keepends=True)\n    nonblank = [index for index, line in enumerate(lines) if line.strip()]\n    if len(nonblank) < 4:\n        return None\n    return lines, nonblank[0], nonblank[-1]\n\n\ndef clean_document(records: list[PageRecord]) -> list[PageRecord]:\n    eligible = {}\n    headers, footers = Counter(), Counter()\n    for index, record in enumerate(records):\n        if record.status != \"text\" or record.raw_text is None:\n            continue\n        candidate = edge_candidates(record.raw_text)\n        if candidate is None:\n            continue\n        lines, first, last = candidate\n        eligible[index] = candidate\n        headers[normalize(lines[first])] += 1\n        footers[normalize(lines[last])] += 1\n",
      "highlight": [
        [
          24,
          30
        ]
      ],
      "goal": "Count eligible first and last line candidates",
      "mentor": [
        "Readable pages can still contain too little context for safe cleanup. Apply the candidate helper, store only eligible positions, and count normalized headers and footers separately by document."
      ],
      "check": "Why keep header and footer counts separate?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:34"
    },
    {
      "id": 35,
      "title": "Apply a conservative occurrence threshold",
      "phase": "Clean recurring edge lines",
      "path": "src/page_ingest/cleanup.py",
      "snapshot": "from collections import Counter\nfrom dataclasses import replace\nfrom math import ceil\n\nfrom corpus_benchmark.validate import normalize\n\nfrom .records import PageRecord, RemovedEdge\n\n\ndef edge_candidates(raw: str) -> tuple[list[str], int, int] | None:\n    lines = raw.splitlines(keepends=True)\n    nonblank = [index for index, line in enumerate(lines) if line.strip()]\n    if len(nonblank) < 4:\n        return None\n    return lines, nonblank[0], nonblank[-1]\n\n\ndef clean_document(records: list[PageRecord]) -> list[PageRecord]:\n    eligible = {}\n    headers, footers = Counter(), Counter()\n    for index, record in enumerate(records):\n        if record.status != \"text\" or record.raw_text is None:\n            continue\n        candidate = edge_candidates(record.raw_text)\n        if candidate is None:\n            continue\n        lines, first, last = candidate\n        eligible[index] = candidate\n        headers[normalize(lines[first])] += 1\n        footers[normalize(lines[last])] += 1\n    threshold = max(2, ceil(len(eligible) * 0.6))\n    repeated_headers = {text for text, count in headers.items() if count >= threshold}\n    repeated_footers = {text for text, count in footers.items() if count >= threshold}\n    output = []\n    for index, record in enumerate(records):\n        if index not in eligible:\n            output.append(record)\n            continue\n",
      "highlight": [
        [
          31,
          38
        ]
      ],
      "goal": "Apply a conservative occurrence threshold",
      "mentor": [
        "We now know how often each normalized boundary appears. Require two or more occurrences covering at least sixty percent of eligible pages, then preserve records that cannot be cleaned."
      ],
      "check": "Why round the sixty-percent threshold upward?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:35"
    },
    {
      "id": 36,
      "title": "Capture each actually removed boundary line",
      "phase": "Clean recurring edge lines",
      "path": "src/page_ingest/cleanup.py",
      "snapshot": "from collections import Counter\nfrom dataclasses import replace\nfrom math import ceil\n\nfrom corpus_benchmark.validate import normalize\n\nfrom .records import PageRecord, RemovedEdge\n\n\ndef edge_candidates(raw: str) -> tuple[list[str], int, int] | None:\n    lines = raw.splitlines(keepends=True)\n    nonblank = [index for index, line in enumerate(lines) if line.strip()]\n    if len(nonblank) < 4:\n        return None\n    return lines, nonblank[0], nonblank[-1]\n\n\ndef clean_document(records: list[PageRecord]) -> list[PageRecord]:\n    eligible = {}\n    headers, footers = Counter(), Counter()\n    for index, record in enumerate(records):\n        if record.status != \"text\" or record.raw_text is None:\n            continue\n        candidate = edge_candidates(record.raw_text)\n        if candidate is None:\n            continue\n        lines, first, last = candidate\n        eligible[index] = candidate\n        headers[normalize(lines[first])] += 1\n        footers[normalize(lines[last])] += 1\n    threshold = max(2, ceil(len(eligible) * 0.6))\n    repeated_headers = {text for text, count in headers.items() if count >= threshold}\n    repeated_footers = {text for text, count in footers.items() if count >= threshold}\n    output = []\n    for index, record in enumerate(records):\n        if index not in eligible:\n            output.append(record)\n            continue\n        lines, first, last = eligible[index]\n        removed = []\n        if normalize(lines[first]) in repeated_headers:\n            removed.append(RemovedEdge(\"header\", first + 1, lines[first]))\n        if normalize(lines[last]) in repeated_footers:\n            removed.append(RemovedEdge(\"footer\", last + 1, lines[last]))\n",
      "highlight": [
        [
          39,
          44
        ]
      ],
      "goal": "Capture each actually removed boundary line",
      "mentor": [
        "For eligible records, inspect only their first and last nonblank locations against the repeated candidate sets. Record exact line contents and original positions before creating cleaned text."
      ],
      "check": "Why not globally replace recurring text across the page?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:36"
    },
    {
      "id": 37,
      "title": "Create cleaned text without changing raw text",
      "phase": "Clean recurring edge lines",
      "path": "src/page_ingest/cleanup.py",
      "snapshot": "from collections import Counter\nfrom dataclasses import replace\nfrom math import ceil\n\nfrom corpus_benchmark.validate import normalize\n\nfrom .records import PageRecord, RemovedEdge\n\n\ndef edge_candidates(raw: str) -> tuple[list[str], int, int] | None:\n    lines = raw.splitlines(keepends=True)\n    nonblank = [index for index, line in enumerate(lines) if line.strip()]\n    if len(nonblank) < 4:\n        return None\n    return lines, nonblank[0], nonblank[-1]\n\n\ndef clean_document(records: list[PageRecord]) -> list[PageRecord]:\n    eligible = {}\n    headers, footers = Counter(), Counter()\n    for index, record in enumerate(records):\n        if record.status != \"text\" or record.raw_text is None:\n            continue\n        candidate = edge_candidates(record.raw_text)\n        if candidate is None:\n            continue\n        lines, first, last = candidate\n        eligible[index] = candidate\n        headers[normalize(lines[first])] += 1\n        footers[normalize(lines[last])] += 1\n    threshold = max(2, ceil(len(eligible) * 0.6))\n    repeated_headers = {text for text, count in headers.items() if count >= threshold}\n    repeated_footers = {text for text, count in footers.items() if count >= threshold}\n    output = []\n    for index, record in enumerate(records):\n        if index not in eligible:\n            output.append(record)\n            continue\n        lines, first, last = eligible[index]\n        removed = []\n        if normalize(lines[first]) in repeated_headers:\n            removed.append(RemovedEdge(\"header\", first + 1, lines[first]))\n        if normalize(lines[last]) in repeated_footers:\n            removed.append(RemovedEdge(\"footer\", last + 1, lines[last]))\n        removed_indices = {edge.line - 1 for edge in removed}\n        clean = \"\".join(line for number, line in enumerate(lines) if number not in removed_indices)\n        output.append(replace(record, cleaned_text=clean, removed_edges=tuple(removed)))\n    return output\n",
      "highlight": [
        [
          45,
          48
        ]
      ],
      "goal": "Create cleaned text without changing raw text",
      "mentor": [
        "The removal audit identifies exact boundary positions. Construct the cleaned representation from every other original line and return a replacement record that keeps the original raw text and metadata."
      ],
      "check": "What is the role of dataclasses.replace here?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:37"
    },
    {
      "id": 38,
      "title": "Create src/page_ingest/pipeline.py",
      "phase": "Preserve evidence and export",
      "path": "src/page_ingest/pipeline.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create src/page_ingest/pipeline.py",
      "mentor": [
        "Create the empty src/page_ingest/pipeline.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible."
      ],
      "check": "Why create src/page_ingest/pipeline.py before its first edit?",
      "links": [],
      "command": "touch src/page_ingest/pipeline.py",
      "output": "Expected: empty src/page_ingest/pipeline.py created.",
      "focus": null,
      "eventId": "file:src/page_ingest/pipeline.py"
    },
    {
      "id": 39,
      "title": "Import the extraction, cleanup and serialization pipeline",
      "phase": "Preserve evidence and export",
      "path": "src/page_ingest/pipeline.py",
      "snapshot": "import json\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom corpus_benchmark.validate import normalize\n\nfrom .cleanup import clean_document\nfrom .extract import extract_pages\nfrom .records import PageRecord\n",
      "highlight": [
        [
          1,
          9
        ]
      ],
      "goal": "Import the extraction, cleanup and serialization pipeline",
      "mentor": [
        "The individual page extractor and conservative document cleaner are ready. Import both, the shared normalization contract and JSON serialization helpers to combine them into one reusable ingestion pipeline."
      ],
      "check": "Which application modules implement the two pipeline stages?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:39"
    },
    {
      "id": 40,
      "title": "Process verified documents independently",
      "phase": "Preserve evidence and export",
      "path": "src/page_ingest/pipeline.py",
      "snapshot": "import json\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom corpus_benchmark.validate import normalize\n\nfrom .cleanup import clean_document\nfrom .extract import extract_pages\nfrom .records import PageRecord\n\n\ndef ingest_corpus(readers: dict) -> list[PageRecord]:\n    records = []\n    for filename, reader in readers.items():\n        records.extend(clean_document(extract_pages(filename, reader)))\n    return records\n",
      "highlight": [
        [
          12,
          16
        ]
      ],
      "goal": "Process verified documents independently",
      "mentor": [
        "Accept the filename-to-reader dictionary returned by D02-M01. Extract page records for each file and clean that file separately, preventing repeated boundary text in unrelated documents from voting together."
      ],
      "check": "Why clean a single document before extending the corpus list?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:40"
    },
    {
      "id": 41,
      "title": "Resolve gold evidence by physical page identity",
      "phase": "Preserve evidence and export",
      "path": "src/page_ingest/pipeline.py",
      "snapshot": "import json\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom corpus_benchmark.validate import normalize\n\nfrom .cleanup import clean_document\nfrom .extract import extract_pages\nfrom .records import PageRecord\n\n\ndef ingest_corpus(readers: dict) -> list[PageRecord]:\n    records = []\n    for filename, reader in readers.items():\n        records.extend(clean_document(extract_pages(filename, reader)))\n    return records\n\n\ndef verify_gold_preserved(records: list[PageRecord], qa_path: Path) -> int:\n    index = {(record.file, record.page): record for record in records}\n    verified = 0\n    for line in qa_path.read_text(encoding=\"utf-8\").splitlines():\n        row = json.loads(line)\n        for evidence in row[\"gold\"]:\n            record = index.get((evidence[\"file\"], evidence[\"page\"]))\n            anchor = normalize(evidence[\"anchor\"])\n",
      "highlight": [
        [
          19,
          26
        ]
      ],
      "goal": "Resolve gold evidence by physical page identity",
      "mentor": [
        "The previous benchmark defines supporting file and page anchors. Index ingested records by the same physical identity and read every gold reference from the frozen JSON Lines dataset."
      ],
      "check": "Which key connects the earlier gold dataset to ingested page records?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:41"
    },
    {
      "id": 42,
      "title": "Fail closed if any gold anchor disappears",
      "phase": "Preserve evidence and export",
      "path": "src/page_ingest/pipeline.py",
      "snapshot": "import json\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom corpus_benchmark.validate import normalize\n\nfrom .cleanup import clean_document\nfrom .extract import extract_pages\nfrom .records import PageRecord\n\n\ndef ingest_corpus(readers: dict) -> list[PageRecord]:\n    records = []\n    for filename, reader in readers.items():\n        records.extend(clean_document(extract_pages(filename, reader)))\n    return records\n\n\ndef verify_gold_preserved(records: list[PageRecord], qa_path: Path) -> int:\n    index = {(record.file, record.page): record for record in records}\n    verified = 0\n    for line in qa_path.read_text(encoding=\"utf-8\").splitlines():\n        row = json.loads(line)\n        for evidence in row[\"gold\"]:\n            record = index.get((evidence[\"file\"], evidence[\"page\"]))\n            anchor = normalize(evidence[\"anchor\"])\n            if record is None or anchor not in normalize(record.raw_text or \"\"):\n                raise ValueError(f\"Original evidence missing: {row['id']}\")\n            if anchor not in normalize(record.cleaned_text or \"\"):\n                raise ValueError(f\"Cleanup removed gold evidence: {row['id']}\")\n            verified += 1\n    return verified\n",
      "highlight": [
        [
          27,
          32
        ]
      ],
      "goal": "Fail closed if any gold anchor disappears",
      "mentor": [
        "Check that each gold anchor still exists in the preserved original page and its cleaned counterpart. Stop with a useful question ID if cleaning removed necessary benchmark evidence."
      ],
      "check": "What is the consequence of cleanup removing a known gold anchor?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:42"
    },
    {
      "id": 43,
      "title": "Export page records as non-overwriting JSON Lines",
      "phase": "Preserve evidence and export",
      "path": "src/page_ingest/pipeline.py",
      "snapshot": "import json\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom corpus_benchmark.validate import normalize\n\nfrom .cleanup import clean_document\nfrom .extract import extract_pages\nfrom .records import PageRecord\n\n\ndef ingest_corpus(readers: dict) -> list[PageRecord]:\n    records = []\n    for filename, reader in readers.items():\n        records.extend(clean_document(extract_pages(filename, reader)))\n    return records\n\n\ndef verify_gold_preserved(records: list[PageRecord], qa_path: Path) -> int:\n    index = {(record.file, record.page): record for record in records}\n    verified = 0\n    for line in qa_path.read_text(encoding=\"utf-8\").splitlines():\n        row = json.loads(line)\n        for evidence in row[\"gold\"]:\n            record = index.get((evidence[\"file\"], evidence[\"page\"]))\n            anchor = normalize(evidence[\"anchor\"])\n            if record is None or anchor not in normalize(record.raw_text or \"\"):\n                raise ValueError(f\"Original evidence missing: {row['id']}\")\n            if anchor not in normalize(record.cleaned_text or \"\"):\n                raise ValueError(f\"Cleanup removed gold evidence: {row['id']}\")\n            verified += 1\n    return verified\n\n\ndef write_records(records: list[PageRecord], output: Path) -> None:\n    with output.open(\"x\", encoding=\"utf-8\") as handle:\n        for record in records:\n            handle.write(json.dumps(asdict(record), ensure_ascii=False) + \"\\n\")\n",
      "highlight": [
        [
          35,
          38
        ]
      ],
      "goal": "Export page records as non-overwriting JSON Lines",
      "mentor": [
        "After verification, serialize the page dataclasses into one UTF-8 JSON object per line. Open the output exclusively so a previous run cannot be accidentally overwritten by new results."
      ],
      "check": "What does open mode x provide?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:43"
    },
    {
      "id": 44,
      "title": "Create src/page_ingest/cli.py",
      "phase": "Build and run the CLI",
      "path": "src/page_ingest/cli.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create src/page_ingest/cli.py",
      "mentor": [
        "Create the empty src/page_ingest/cli.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible."
      ],
      "check": "Why create src/page_ingest/cli.py before its first edit?",
      "links": [],
      "command": "touch src/page_ingest/cli.py",
      "output": "Expected: empty src/page_ingest/cli.py created.",
      "focus": null,
      "eventId": "file:src/page_ingest/cli.py"
    },
    {
      "id": 45,
      "title": "Import command and upstream validation dependencies",
      "phase": "Build and run the CLI",
      "path": "src/page_ingest/cli.py",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom collections import Counter\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\nfrom pypdf.errors import PdfReadError\n",
      "highlight": [
        [
          1,
          9
        ]
      ],
      "goal": "Import command and upstream validation dependencies",
      "mentor": [
        "The pipeline functions are reusable by later projects. Provide a local command with standard argument parsing and import the actual corpus and dataset validators that protect our frozen inputs."
      ],
      "check": "Which upstream functions does the CLI invoke?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:45"
    },
    {
      "id": 46,
      "title": "Connect the CLI to the new pipeline",
      "phase": "Build and run the CLI",
      "path": "src/page_ingest/cli.py",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom collections import Counter\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\nfrom pypdf.errors import PdfReadError\n\nfrom .pipeline import ingest_corpus, verify_gold_preserved, write_records\n",
      "highlight": [
        [
          11,
          11
        ]
      ],
      "goal": "Connect the CLI to the new pipeline",
      "mentor": [
        "The input checks come from the previous package. Import our own ingestion, gold-preservation and output functions so the command orchestrates both the old and newly built components."
      ],
      "check": "Which functions are the new pipeline’s public operations?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:46"
    },
    {
      "id": 47,
      "title": "Define local fixture and full-corpus CLI options",
      "phase": "Build and run the CLI",
      "path": "src/page_ingest/cli.py",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom collections import Counter\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\nfrom pypdf.errors import PdfReadError\n\nfrom .pipeline import ingest_corpus, verify_gold_preserved, write_records\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Extract page records with preserved evidence.\")\n    parser.add_argument(\"--fixture\", type=Path, metavar=\"FOLDER\")\n    parser.add_argument(\"--corpus-project\", type=Path)\n    parser.add_argument(\"--output\", type=Path, required=True)\n    parser.add_argument(\"--preview\", action=\"store_true\")\n    args = parser.parse_args()\n",
      "highlight": [
        [
          14,
          20
        ]
      ],
      "goal": "Define local fixture and full-corpus CLI options",
      "mentor": [
        "Create an installed command that can process either the synthetic handbook or the frozen public PDFs. Require a deliberate output path and allow a first-page preview for inspection."
      ],
      "check": "Why require an explicit output filename?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:47"
    },
    {
      "id": 48,
      "title": "Require one input mode and verify the fixture",
      "phase": "Build and run the CLI",
      "path": "src/page_ingest/cli.py",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom collections import Counter\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\nfrom pypdf.errors import PdfReadError\n\nfrom .pipeline import ingest_corpus, verify_gold_preserved, write_records\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Extract page records with preserved evidence.\")\n    parser.add_argument(\"--fixture\", type=Path, metavar=\"FOLDER\")\n    parser.add_argument(\"--corpus-project\", type=Path)\n    parser.add_argument(\"--output\", type=Path, required=True)\n    parser.add_argument(\"--preview\", action=\"store_true\")\n    args = parser.parse_args()\n    if (args.fixture is None) == (args.corpus_project is None):\n        parser.error(\"Select exactly one of --fixture or --corpus-project.\")\n    try:\n        if args.fixture is not None:\n            readers = load_corpus(args.fixture / \"corpus.json\", args.fixture, True)\n            qa_path = None\n",
      "highlight": [
        [
          21,
          26
        ]
      ],
      "goal": "Require one input mode and verify the fixture",
      "mentor": [
        "Select exactly one input mode before doing any work. For the synthetic handbook, use the prior project’s loader to confirm its manifest, file bytes and physical page count."
      ],
      "check": "Can the command process the fixture and full corpus simultaneously?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:48"
    },
    {
      "id": 49,
      "title": "Reuse the frozen corpus and protect its gold anchors",
      "phase": "Build and run the CLI",
      "path": "src/page_ingest/cli.py",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom collections import Counter\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\nfrom pypdf.errors import PdfReadError\n\nfrom .pipeline import ingest_corpus, verify_gold_preserved, write_records\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Extract page records with preserved evidence.\")\n    parser.add_argument(\"--fixture\", type=Path, metavar=\"FOLDER\")\n    parser.add_argument(\"--corpus-project\", type=Path)\n    parser.add_argument(\"--output\", type=Path, required=True)\n    parser.add_argument(\"--preview\", action=\"store_true\")\n    args = parser.parse_args()\n    if (args.fixture is None) == (args.corpus_project is None):\n        parser.error(\"Select exactly one of --fixture or --corpus-project.\")\n    try:\n        if args.fixture is not None:\n            readers = load_corpus(args.fixture / \"corpus.json\", args.fixture, True)\n            qa_path = None\n        else:\n            root = args.corpus_project\n            readers = load_corpus(root / \"data/corpus.json\", root / \"data/pdfs\", False)\n            qa_path = root / \"evals/qa.jsonl\"\n            validate_dataset(qa_path, readers, False)\n        records = ingest_corpus(readers)\n        gold_count = verify_gold_preserved(records, qa_path) if qa_path else 0\n        write_records(records, args.output)\n",
      "highlight": [
        [
          27,
          34
        ]
      ],
      "goal": "Reuse the frozen corpus and protect its gold anchors",
      "mentor": [
        "For full-corpus mode, verify the exact previous project inputs and benchmark dataset first. Then ingest all physical pages, ensure gold anchors survive cleanup, and only then export records."
      ],
      "check": "What occurs before exporting full-corpus records?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:49"
    },
    {
      "id": 50,
      "title": "Report controlled failures and actual extraction statuses",
      "phase": "Build and run the CLI",
      "path": "src/page_ingest/cli.py",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom collections import Counter\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\nfrom pypdf.errors import PdfReadError\n\nfrom .pipeline import ingest_corpus, verify_gold_preserved, write_records\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Extract page records with preserved evidence.\")\n    parser.add_argument(\"--fixture\", type=Path, metavar=\"FOLDER\")\n    parser.add_argument(\"--corpus-project\", type=Path)\n    parser.add_argument(\"--output\", type=Path, required=True)\n    parser.add_argument(\"--preview\", action=\"store_true\")\n    args = parser.parse_args()\n    if (args.fixture is None) == (args.corpus_project is None):\n        parser.error(\"Select exactly one of --fixture or --corpus-project.\")\n    try:\n        if args.fixture is not None:\n            readers = load_corpus(args.fixture / \"corpus.json\", args.fixture, True)\n            qa_path = None\n        else:\n            root = args.corpus_project\n            readers = load_corpus(root / \"data/corpus.json\", root / \"data/pdfs\", False)\n            qa_path = root / \"evals/qa.jsonl\"\n            validate_dataset(qa_path, readers, False)\n        records = ingest_corpus(readers)\n        gold_count = verify_gold_preserved(records, qa_path) if qa_path else 0\n        write_records(records, args.output)\n    except (OSError, ValueError, PdfReadError) as exc:\n        print(f\"Error: {exc}\", file=sys.stderr)\n        return 1\n    statuses = Counter(record.status for record in records)\n    print(f\"Pages: {len(records)} across {len(readers)} PDFs\")\n    print(f\"Extraction: text={statuses['text']}, no_text={statuses['no_text']}, image_only={statuses['image_only']}, unreadable={statuses['unreadable']}\")\n",
      "highlight": [
        [
          35,
          40
        ]
      ],
      "goal": "Report controlled failures and actual extraction statuses",
      "mentor": [
        "Any input, validation or reader error should be visible and cause a nonzero exit. On success, count status values from the actual generated records rather than making assumptions."
      ],
      "check": "Why report statuses for every physical page?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:50"
    },
    {
      "id": 51,
      "title": "Display cleanup totals and optional before-after metadata",
      "phase": "Build and run the CLI",
      "path": "src/page_ingest/cli.py",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom collections import Counter\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\nfrom pypdf.errors import PdfReadError\n\nfrom .pipeline import ingest_corpus, verify_gold_preserved, write_records\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Extract page records with preserved evidence.\")\n    parser.add_argument(\"--fixture\", type=Path, metavar=\"FOLDER\")\n    parser.add_argument(\"--corpus-project\", type=Path)\n    parser.add_argument(\"--output\", type=Path, required=True)\n    parser.add_argument(\"--preview\", action=\"store_true\")\n    args = parser.parse_args()\n    if (args.fixture is None) == (args.corpus_project is None):\n        parser.error(\"Select exactly one of --fixture or --corpus-project.\")\n    try:\n        if args.fixture is not None:\n            readers = load_corpus(args.fixture / \"corpus.json\", args.fixture, True)\n            qa_path = None\n        else:\n            root = args.corpus_project\n            readers = load_corpus(root / \"data/corpus.json\", root / \"data/pdfs\", False)\n            qa_path = root / \"evals/qa.jsonl\"\n            validate_dataset(qa_path, readers, False)\n        records = ingest_corpus(readers)\n        gold_count = verify_gold_preserved(records, qa_path) if qa_path else 0\n        write_records(records, args.output)\n    except (OSError, ValueError, PdfReadError) as exc:\n        print(f\"Error: {exc}\", file=sys.stderr)\n        return 1\n    statuses = Counter(record.status for record in records)\n    print(f\"Pages: {len(records)} across {len(readers)} PDFs\")\n    print(f\"Extraction: text={statuses['text']}, no_text={statuses['no_text']}, image_only={statuses['image_only']}, unreadable={statuses['unreadable']}\")\n    print(f\"Removed edge lines: {sum(len(record.removed_edges) for record in records)}\")\n    if qa_path:\n        print(f\"Gold anchors preserved in raw and cleaned pages: {gold_count}\")\n    if args.preview:\n        print(json.dumps(asdict(records[0]), ensure_ascii=False, indent=2))\n    print(f\"Output: {args.output}\")\n    return 0\n",
      "highlight": [
        [
          41,
          47
        ]
      ],
      "goal": "Display cleanup totals and optional before-after metadata",
      "mentor": [
        "Show how many boundary lines were removed and how many gold references survived. Display an optional real record containing raw and cleaned text, audit entries and stable page metadata."
      ],
      "check": "What does --preview display?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:51"
    },
    {
      "id": 52,
      "title": "Allow direct module execution",
      "phase": "Build and run the CLI",
      "path": "src/page_ingest/cli.py",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom collections import Counter\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\nfrom pypdf.errors import PdfReadError\n\nfrom .pipeline import ingest_corpus, verify_gold_preserved, write_records\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Extract page records with preserved evidence.\")\n    parser.add_argument(\"--fixture\", type=Path, metavar=\"FOLDER\")\n    parser.add_argument(\"--corpus-project\", type=Path)\n    parser.add_argument(\"--output\", type=Path, required=True)\n    parser.add_argument(\"--preview\", action=\"store_true\")\n    args = parser.parse_args()\n    if (args.fixture is None) == (args.corpus_project is None):\n        parser.error(\"Select exactly one of --fixture or --corpus-project.\")\n    try:\n        if args.fixture is not None:\n            readers = load_corpus(args.fixture / \"corpus.json\", args.fixture, True)\n            qa_path = None\n        else:\n            root = args.corpus_project\n            readers = load_corpus(root / \"data/corpus.json\", root / \"data/pdfs\", False)\n            qa_path = root / \"evals/qa.jsonl\"\n            validate_dataset(qa_path, readers, False)\n        records = ingest_corpus(readers)\n        gold_count = verify_gold_preserved(records, qa_path) if qa_path else 0\n        write_records(records, args.output)\n    except (OSError, ValueError, PdfReadError) as exc:\n        print(f\"Error: {exc}\", file=sys.stderr)\n        return 1\n    statuses = Counter(record.status for record in records)\n    print(f\"Pages: {len(records)} across {len(readers)} PDFs\")\n    print(f\"Extraction: text={statuses['text']}, no_text={statuses['no_text']}, image_only={statuses['image_only']}, unreadable={statuses['unreadable']}\")\n    print(f\"Removed edge lines: {sum(len(record.removed_edges) for record in records)}\")\n    if qa_path:\n        print(f\"Gold anchors preserved in raw and cleaned pages: {gold_count}\")\n    if args.preview:\n        print(json.dumps(asdict(records[0]), ensure_ascii=False, indent=2))\n    print(f\"Output: {args.output}\")\n    return 0\n\n\nif __name__ == \"__main__\":\n    raise SystemExit(main())\n",
      "highlight": [
        [
          50,
          51
        ]
      ],
      "goal": "Allow direct module execution",
      "mentor": [
        "The installed command points to the main function. Add the Python module entry guard so direct module execution can safely use the same implementation and process exit semantics."
      ],
      "check": "When does the __main__ guard run?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:52"
    },
    {
      "id": 53,
      "title": "Inspect page ingestion modules",
      "phase": "Build and run the CLI",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect page ingestion modules",
      "mentor": [
        "Review the source tree before resolving dependencies. The files now form a clear chain from typed metadata and extraction through document cleanup, evidence protection and local output."
      ],
      "check": "Which module owns header and footer detection?",
      "links": [],
      "command": "find src -type f",
      "output": "Expected: __init__.py, records.py, extract.py, cleanup.py, pipeline.py and cli.py.",
      "focus": null,
      "eventId": "step:53"
    },
    {
      "id": 54,
      "title": "Generate the locked dependency graph",
      "phase": "Build and run the CLI",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Generate the locked dependency graph",
      "mentor": [
        "Resolve the already pinned dependencies, including the sibling benchmark installed from source. The generated lockfile captures that dependency relationship without reimplementing a previous foundation."
      ],
      "check": "Where is the corpus-benchmark package resolved from?",
      "links": [],
      "command": "uv lock --python 3.12",
      "output": "Expected: generated uv.lock with the local benchmark dependency.",
      "focus": null,
      "eventId": "step:54"
    },
    {
      "id": 55,
      "title": "Install both package contracts",
      "phase": "Build and run the CLI",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Install both package contracts",
      "mentor": [
        "Install the new project and its upstream dependency into one isolated environment using the generated lock. This makes the CLI import the genuine earlier validation functions."
      ],
      "check": "Why verify dependency installation before executing the CLI?",
      "links": [],
      "command": "uv sync --locked --python 3.12",
      "output": "Expected: page-aware-ingestion, corpus-benchmark, pypdf and pytest installed.",
      "focus": null,
      "eventId": "step:55"
    },
    {
      "id": 56,
      "title": "Ingest the synthetic handbook and preview a record",
      "phase": "Build and run the CLI",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Ingest the synthetic handbook and preview a record",
      "mentor": [
        "Start with the small supplied PDF to examine the observable behavior. Two readable pages lose only matched boundaries; the blank and image-only pages retain their original physical identities."
      ],
      "check": "Which fixture output shows the label is not the physical page number?",
      "links": [],
      "command": "uv run --locked pdf-ingest --fixture fixtures --output fixture-records.jsonl --preview",
      "output": "Pages: 4 across 1 PDFs\nExtraction: text=2, no_text=1, image_only=1, unreadable=0\nRemoved edge lines: 4\n{\n  \"file\": \"handbook.pdf\",\n  \"page\": 1,\n  \"page_label\": \"i\",\n  \"label_source\": \"pdf_metadata\",\n  \"status\": \"text\",\n  \"raw_text\": \"DEMO HANDBOOK\\nRecord E1 has twelve pages.\\nAlways retain this body sentence.\\nThe first section is about records.\\nTRAINING SAMPLE FOOTER\\n\",\n  \"cleaned_text\": \"Record E1 has twelve pages.\\nAlways retain this body sentence.\\nThe first section is about records.\\n\",\n  \"removed_edges\": [\n    {\n      \"edge\": \"header\",\n      \"line\": 1,\n      \"text\": \"DEMO HANDBOOK\\n\"\n    },\n    {\n      \"edge\": \"footer\",\n      \"line\": 5,\n      \"text\": \"TRAINING SAMPLE FOOTER\\n\"\n    }\n  ],\n  \"error\": null\n}\nOutput: fixture-records.jsonl",
      "focus": null,
      "eventId": "step:56"
    },
    {
      "id": 57,
      "title": "Ingest the previously verified 366-page corpus",
      "phase": "Build and run the CLI",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Ingest the previously verified 366-page corpus",
      "mentor": [
        "The fixture behavior is correct. Reuse the earlier project’s downloaded originals and labels now, keeping the physical page sequence and verifying every gold anchor after the cleanup pass."
      ],
      "check": "How many evidence references were preserved in the actual full run?",
      "links": [],
      "command": "uv run --locked pdf-ingest --corpus-project ../../ai-d02-m01-document-corpus/project --output records.jsonl",
      "output": "Pages: 366 across 3 PDFs\nExtraction: text=366, no_text=0, image_only=0, unreadable=0\nRemoved edge lines: 362\nGold anchors preserved in raw and cleaned pages: 30\nOutput: records.jsonl",
      "focus": null,
      "eventId": "step:57"
    },
    {
      "id": 58,
      "title": "Inspect the first exported JSONL record",
      "phase": "Build and run the CLI",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the first exported JSONL record",
      "mentor": [
        "The pipeline now exports one object per physical page. Inspect a single line to understand how a downstream chunker can preserve original identities while consuming cleaned text."
      ],
      "check": "Why use one JSON object per physical page?",
      "links": [],
      "command": "head -n 1 fixture-records.jsonl",
      "output": "Expected: one complete JSON object with file, page, page_label, raw_text, cleaned_text, status and removed_edges.",
      "focus": null,
      "eventId": "step:58"
    },
    {
      "id": 59,
      "title": "Create tests/test_ingestion.py",
      "phase": "Verify the ingestion contract",
      "path": "tests/test_ingestion.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create tests/test_ingestion.py",
      "mentor": [
        "Create the empty tests/test_ingestion.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible."
      ],
      "check": "Why create tests/test_ingestion.py before its first edit?",
      "links": [],
      "command": "touch tests/test_ingestion.py",
      "output": "Expected: empty tests/test_ingestion.py created.",
      "focus": null,
      "eventId": "file:tests/test_ingestion.py"
    },
    {
      "id": 60,
      "title": "Import the test runner and real previous loader",
      "phase": "Verify the ingestion contract",
      "path": "tests/test_ingestion.py",
      "snapshot": "import json\nfrom pathlib import Path\nfrom types import SimpleNamespace\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus\n",
      "highlight": [
        [
          1,
          7
        ]
      ],
      "goal": "Import the test runner and real previous loader",
      "mentor": [
        "The actual local CLI outputs are verified. Build regression tests using pytest, local fixture paths and lightweight controlled fake objects for failure cases that real PDFs may not trigger."
      ],
      "check": "Why include actual PDF fixtures and controlled fake pages?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:60"
    },
    {
      "id": 61,
      "title": "Link the tests to the application modules",
      "phase": "Verify the ingestion contract",
      "path": "tests/test_ingestion.py",
      "snapshot": "import json\nfrom pathlib import Path\nfrom types import SimpleNamespace\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus\n\nfrom page_ingest.cleanup import clean_document\nfrom page_ingest.extract import extract_pages\nfrom page_ingest.pipeline import ingest_corpus, verify_gold_preserved, write_records\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n",
      "highlight": [
        [
          9,
          13
        ]
      ],
      "goal": "Link the tests to the application modules",
      "mentor": [
        "The tests will call the production extraction, cleanup and pipeline functions rather than create separate example implementations. Locate the supplied fixture relative to this test file for portability."
      ],
      "check": "Why avoid depending on the current shell directory in tests?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:61"
    },
    {
      "id": 62,
      "title": "Create fresh verified readers and page records",
      "phase": "Verify the ingestion contract",
      "path": "tests/test_ingestion.py",
      "snapshot": "import json\nfrom pathlib import Path\nfrom types import SimpleNamespace\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus\n\nfrom page_ingest.cleanup import clean_document\nfrom page_ingest.extract import extract_pages\nfrom page_ingest.pipeline import ingest_corpus, verify_gold_preserved, write_records\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef records(readers):\n    return ingest_corpus(readers)\n",
      "highlight": [
        [
          16,
          23
        ]
      ],
      "goal": "Create fresh verified readers and page records",
      "mentor": [
        "Set up reusable pytest fixtures that load the real handbook through its pinned manifest and ingest it. Every test receives independently prepared readers and records without altering the supplied PDF."
      ],
      "check": "What does the readers fixture verify before extraction?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:62"
    },
    {
      "id": 63,
      "title": "Assert physical page identity and metadata labels",
      "phase": "Verify the ingestion contract",
      "path": "tests/test_ingestion.py",
      "snapshot": "import json\nfrom pathlib import Path\nfrom types import SimpleNamespace\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus\n\nfrom page_ingest.cleanup import clean_document\nfrom page_ingest.extract import extract_pages\nfrom page_ingest.pipeline import ingest_corpus, verify_gold_preserved, write_records\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef records(readers):\n    return ingest_corpus(readers)\n\n\ndef test_physical_identity_and_labels(records):\n    assert [(r.file, r.page, r.page_label) for r in records] == [\n        (\"handbook.pdf\", 1, \"i\"), (\"handbook.pdf\", 2, \"ii\"),\n        (\"handbook.pdf\", 3, \"App-1\"), (\"handbook.pdf\", 4, \"App-2\"),\n    ]\n    assert all(r.label_source == \"pdf_metadata\" for r in records)\n",
      "highlight": [
        [
          26,
          31
        ]
      ],
      "goal": "Assert physical page identity and metadata labels",
      "mentor": [
        "The first integration test confirms that every physical page appears in order. Check that roman and appendix PDF labels are preserved alongside the source filename and separate numeric index."
      ],
      "check": "Why test both page and page_label together?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:63"
    },
    {
      "id": 64,
      "title": "Verify exact raw extraction preservation",
      "phase": "Verify the ingestion contract",
      "path": "tests/test_ingestion.py",
      "snapshot": "import json\nfrom pathlib import Path\nfrom types import SimpleNamespace\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus\n\nfrom page_ingest.cleanup import clean_document\nfrom page_ingest.extract import extract_pages\nfrom page_ingest.pipeline import ingest_corpus, verify_gold_preserved, write_records\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef records(readers):\n    return ingest_corpus(readers)\n\n\ndef test_physical_identity_and_labels(records):\n    assert [(r.file, r.page, r.page_label) for r in records] == [\n        (\"handbook.pdf\", 1, \"i\"), (\"handbook.pdf\", 2, \"ii\"),\n        (\"handbook.pdf\", 3, \"App-1\"), (\"handbook.pdf\", 4, \"App-2\"),\n    ]\n    assert all(r.label_source == \"pdf_metadata\" for r in records)\n\n\ndef test_raw_extraction_preserved(readers, records):\n    for page, record in zip(readers[\"handbook.pdf\"].pages, records, strict=True):\n        assert record.raw_text == page.extract_text()\n",
      "highlight": [
        [
          34,
          36
        ]
      ],
      "goal": "Verify exact raw extraction preservation",
      "mentor": [
        "The pipeline must never overwrite original extracted text. Compare each page record against a fresh pypdf extraction of the same physical PDF page, requiring exact character equality."
      ],
      "check": "What does strict=True on zip protect here?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:64"
    },
    {
      "id": 65,
      "title": "Verify actual recurring header and footer removal",
      "phase": "Verify the ingestion contract",
      "path": "tests/test_ingestion.py",
      "snapshot": "import json\nfrom pathlib import Path\nfrom types import SimpleNamespace\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus\n\nfrom page_ingest.cleanup import clean_document\nfrom page_ingest.extract import extract_pages\nfrom page_ingest.pipeline import ingest_corpus, verify_gold_preserved, write_records\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef records(readers):\n    return ingest_corpus(readers)\n\n\ndef test_physical_identity_and_labels(records):\n    assert [(r.file, r.page, r.page_label) for r in records] == [\n        (\"handbook.pdf\", 1, \"i\"), (\"handbook.pdf\", 2, \"ii\"),\n        (\"handbook.pdf\", 3, \"App-1\"), (\"handbook.pdf\", 4, \"App-2\"),\n    ]\n    assert all(r.label_source == \"pdf_metadata\" for r in records)\n\n\ndef test_raw_extraction_preserved(readers, records):\n    for page, record in zip(readers[\"handbook.pdf\"].pages, records, strict=True):\n        assert record.raw_text == page.extract_text()\n\n\ndef test_recurring_header_and_footer_removed(records):\n    assert [edge.edge for edge in records[0].removed_edges] == [\"header\", \"footer\"]\n    assert \"DEMO HANDBOOK\" not in records[0].cleaned_text\n    assert \"TRAINING SAMPLE FOOTER\" not in records[0].cleaned_text\n",
      "highlight": [
        [
          39,
          42
        ]
      ],
      "goal": "Verify actual recurring header and footer removal",
      "mentor": [
        "The synthetic handbook repeats its first and last nonblank lines on both text pages. Assert their recorded audit roles and confirm those boundary texts are absent from cleaned page one."
      ],
      "check": "What proves that header and footer removal actually occurred?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:65"
    },
    {
      "id": 66,
      "title": "Protect meaningful repeated body text",
      "phase": "Verify the ingestion contract",
      "path": "tests/test_ingestion.py",
      "snapshot": "import json\nfrom pathlib import Path\nfrom types import SimpleNamespace\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus\n\nfrom page_ingest.cleanup import clean_document\nfrom page_ingest.extract import extract_pages\nfrom page_ingest.pipeline import ingest_corpus, verify_gold_preserved, write_records\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef records(readers):\n    return ingest_corpus(readers)\n\n\ndef test_physical_identity_and_labels(records):\n    assert [(r.file, r.page, r.page_label) for r in records] == [\n        (\"handbook.pdf\", 1, \"i\"), (\"handbook.pdf\", 2, \"ii\"),\n        (\"handbook.pdf\", 3, \"App-1\"), (\"handbook.pdf\", 4, \"App-2\"),\n    ]\n    assert all(r.label_source == \"pdf_metadata\" for r in records)\n\n\ndef test_raw_extraction_preserved(readers, records):\n    for page, record in zip(readers[\"handbook.pdf\"].pages, records, strict=True):\n        assert record.raw_text == page.extract_text()\n\n\ndef test_recurring_header_and_footer_removed(records):\n    assert [edge.edge for edge in records[0].removed_edges] == [\"header\", \"footer\"]\n    assert \"DEMO HANDBOOK\" not in records[0].cleaned_text\n    assert \"TRAINING SAMPLE FOOTER\" not in records[0].cleaned_text\n\n\ndef test_repeated_body_preserved(records):\n    assert all(\"Always retain this body sentence.\" in r.cleaned_text for r in records[:2])\n    assert \"DEMO HANDBOOK\" in records[1].cleaned_text\n",
      "highlight": [
        [
          45,
          47
        ]
      ],
      "goal": "Protect meaningful repeated body text",
      "mentor": [
        "A naïve string replacement would delete repeated body content or an interior phrase identical to a header. Verify that both readable pages retain their shared sentence and the interior header-like text."
      ],
      "check": "Why include a body occurrence identical to the header?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:66"
    },
    {
      "id": 67,
      "title": "Prove removed-edge audits can reconstruct raw text",
      "phase": "Verify the ingestion contract",
      "path": "tests/test_ingestion.py",
      "snapshot": "import json\nfrom pathlib import Path\nfrom types import SimpleNamespace\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus\n\nfrom page_ingest.cleanup import clean_document\nfrom page_ingest.extract import extract_pages\nfrom page_ingest.pipeline import ingest_corpus, verify_gold_preserved, write_records\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef records(readers):\n    return ingest_corpus(readers)\n\n\ndef test_physical_identity_and_labels(records):\n    assert [(r.file, r.page, r.page_label) for r in records] == [\n        (\"handbook.pdf\", 1, \"i\"), (\"handbook.pdf\", 2, \"ii\"),\n        (\"handbook.pdf\", 3, \"App-1\"), (\"handbook.pdf\", 4, \"App-2\"),\n    ]\n    assert all(r.label_source == \"pdf_metadata\" for r in records)\n\n\ndef test_raw_extraction_preserved(readers, records):\n    for page, record in zip(readers[\"handbook.pdf\"].pages, records, strict=True):\n        assert record.raw_text == page.extract_text()\n\n\ndef test_recurring_header_and_footer_removed(records):\n    assert [edge.edge for edge in records[0].removed_edges] == [\"header\", \"footer\"]\n    assert \"DEMO HANDBOOK\" not in records[0].cleaned_text\n    assert \"TRAINING SAMPLE FOOTER\" not in records[0].cleaned_text\n\n\ndef test_repeated_body_preserved(records):\n    assert all(\"Always retain this body sentence.\" in r.cleaned_text for r in records[:2])\n    assert \"DEMO HANDBOOK\" in records[1].cleaned_text\n\n\ndef test_removed_edge_audit_can_reconstruct_raw(records):\n    for record in records[:2]:\n        clean = iter(record.cleaned_text.splitlines(keepends=True))\n        removed = {edge.line: edge.text for edge in record.removed_edges}\n        original = [removed[i] if i in removed else next(clean)\n                    for i in range(1, len(record.raw_text.splitlines()) + 1)]\n        assert \"\".join(original) == record.raw_text\n",
      "highlight": [
        [
          50,
          56
        ]
      ],
      "goal": "Prove removed-edge audits can reconstruct raw text",
      "mentor": [
        "Verify the audit contains enough information to reverse the transformation. Reinsert removed lines at their original positions and consume cleaned lines for every other position, reproducing the original exactly."
      ],
      "check": "Why preserve original line endings in removal audit entries?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:67"
    },
    {
      "id": 68,
      "title": "Verify no-text and image-only pages stay in place",
      "phase": "Verify the ingestion contract",
      "path": "tests/test_ingestion.py",
      "snapshot": "import json\nfrom pathlib import Path\nfrom types import SimpleNamespace\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus\n\nfrom page_ingest.cleanup import clean_document\nfrom page_ingest.extract import extract_pages\nfrom page_ingest.pipeline import ingest_corpus, verify_gold_preserved, write_records\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef records(readers):\n    return ingest_corpus(readers)\n\n\ndef test_physical_identity_and_labels(records):\n    assert [(r.file, r.page, r.page_label) for r in records] == [\n        (\"handbook.pdf\", 1, \"i\"), (\"handbook.pdf\", 2, \"ii\"),\n        (\"handbook.pdf\", 3, \"App-1\"), (\"handbook.pdf\", 4, \"App-2\"),\n    ]\n    assert all(r.label_source == \"pdf_metadata\" for r in records)\n\n\ndef test_raw_extraction_preserved(readers, records):\n    for page, record in zip(readers[\"handbook.pdf\"].pages, records, strict=True):\n        assert record.raw_text == page.extract_text()\n\n\ndef test_recurring_header_and_footer_removed(records):\n    assert [edge.edge for edge in records[0].removed_edges] == [\"header\", \"footer\"]\n    assert \"DEMO HANDBOOK\" not in records[0].cleaned_text\n    assert \"TRAINING SAMPLE FOOTER\" not in records[0].cleaned_text\n\n\ndef test_repeated_body_preserved(records):\n    assert all(\"Always retain this body sentence.\" in r.cleaned_text for r in records[:2])\n    assert \"DEMO HANDBOOK\" in records[1].cleaned_text\n\n\ndef test_removed_edge_audit_can_reconstruct_raw(records):\n    for record in records[:2]:\n        clean = iter(record.cleaned_text.splitlines(keepends=True))\n        removed = {edge.line: edge.text for edge in record.removed_edges}\n        original = [removed[i] if i in removed else next(clean)\n                    for i in range(1, len(record.raw_text.splitlines()) + 1)]\n        assert \"\".join(original) == record.raw_text\n\n\ndef test_blank_and_image_only_flags(records):\n    assert [r.status for r in records] == [\"text\", \"text\", \"no_text\", \"image_only\"]\n    assert all(not r.removed_edges for r in records[2:])\n    assert all(not (r.cleaned_text or \"\").strip() for r in records[2:])\n",
      "highlight": [
        [
          59,
          62
        ]
      ],
      "goal": "Verify no-text and image-only pages stay in place",
      "mentor": [
        "The fixture contains intentionally blank and embedded-image-only pages. Assert both receive the expected statuses, have no removed edges, and are not incorrectly treated as text-bearing content."
      ],
      "check": "Does image-only classification mean that OCR has been performed?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:68"
    },
    {
      "id": 69,
      "title": "Provide lightweight controlled page and reader doubles",
      "phase": "Verify the ingestion contract",
      "path": "tests/test_ingestion.py",
      "snapshot": "import json\nfrom pathlib import Path\nfrom types import SimpleNamespace\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus\n\nfrom page_ingest.cleanup import clean_document\nfrom page_ingest.extract import extract_pages\nfrom page_ingest.pipeline import ingest_corpus, verify_gold_preserved, write_records\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef records(readers):\n    return ingest_corpus(readers)\n\n\ndef test_physical_identity_and_labels(records):\n    assert [(r.file, r.page, r.page_label) for r in records] == [\n        (\"handbook.pdf\", 1, \"i\"), (\"handbook.pdf\", 2, \"ii\"),\n        (\"handbook.pdf\", 3, \"App-1\"), (\"handbook.pdf\", 4, \"App-2\"),\n    ]\n    assert all(r.label_source == \"pdf_metadata\" for r in records)\n\n\ndef test_raw_extraction_preserved(readers, records):\n    for page, record in zip(readers[\"handbook.pdf\"].pages, records, strict=True):\n        assert record.raw_text == page.extract_text()\n\n\ndef test_recurring_header_and_footer_removed(records):\n    assert [edge.edge for edge in records[0].removed_edges] == [\"header\", \"footer\"]\n    assert \"DEMO HANDBOOK\" not in records[0].cleaned_text\n    assert \"TRAINING SAMPLE FOOTER\" not in records[0].cleaned_text\n\n\ndef test_repeated_body_preserved(records):\n    assert all(\"Always retain this body sentence.\" in r.cleaned_text for r in records[:2])\n    assert \"DEMO HANDBOOK\" in records[1].cleaned_text\n\n\ndef test_removed_edge_audit_can_reconstruct_raw(records):\n    for record in records[:2]:\n        clean = iter(record.cleaned_text.splitlines(keepends=True))\n        removed = {edge.line: edge.text for edge in record.removed_edges}\n        original = [removed[i] if i in removed else next(clean)\n                    for i in range(1, len(record.raw_text.splitlines()) + 1)]\n        assert \"\".join(original) == record.raw_text\n\n\ndef test_blank_and_image_only_flags(records):\n    assert [r.status for r in records] == [\"text\", \"text\", \"no_text\", \"image_only\"]\n    assert all(not r.removed_edges for r in records[2:])\n    assert all(not (r.cleaned_text or \"\").strip() for r in records[2:])\n\n\ndef fake_page(raw):\n    return SimpleNamespace(extract_text=lambda: raw, images=[])\n\n\ndef fake_reader(pages):\n    return SimpleNamespace(pages=pages, trailer={\"/Root\": {}})\n",
      "highlight": [
        [
          65,
          70
        ]
      ],
      "goal": "Provide lightweight controlled page and reader doubles",
      "mentor": [
        "Some failure conditions are inconvenient to generate in a real PDF. Define small test doubles with only the extraction, image and reader metadata interfaces needed by those specific tests."
      ],
      "check": "What is a test double in this lesson?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:69"
    },
    {
      "id": 70,
      "title": "Fallback labels preserve absent extraction",
      "phase": "Verify the ingestion contract",
      "path": "tests/test_ingestion.py",
      "snapshot": "import json\nfrom pathlib import Path\nfrom types import SimpleNamespace\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus\n\nfrom page_ingest.cleanup import clean_document\nfrom page_ingest.extract import extract_pages\nfrom page_ingest.pipeline import ingest_corpus, verify_gold_preserved, write_records\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef records(readers):\n    return ingest_corpus(readers)\n\n\ndef test_physical_identity_and_labels(records):\n    assert [(r.file, r.page, r.page_label) for r in records] == [\n        (\"handbook.pdf\", 1, \"i\"), (\"handbook.pdf\", 2, \"ii\"),\n        (\"handbook.pdf\", 3, \"App-1\"), (\"handbook.pdf\", 4, \"App-2\"),\n    ]\n    assert all(r.label_source == \"pdf_metadata\" for r in records)\n\n\ndef test_raw_extraction_preserved(readers, records):\n    for page, record in zip(readers[\"handbook.pdf\"].pages, records, strict=True):\n        assert record.raw_text == page.extract_text()\n\n\ndef test_recurring_header_and_footer_removed(records):\n    assert [edge.edge for edge in records[0].removed_edges] == [\"header\", \"footer\"]\n    assert \"DEMO HANDBOOK\" not in records[0].cleaned_text\n    assert \"TRAINING SAMPLE FOOTER\" not in records[0].cleaned_text\n\n\ndef test_repeated_body_preserved(records):\n    assert all(\"Always retain this body sentence.\" in r.cleaned_text for r in records[:2])\n    assert \"DEMO HANDBOOK\" in records[1].cleaned_text\n\n\ndef test_removed_edge_audit_can_reconstruct_raw(records):\n    for record in records[:2]:\n        clean = iter(record.cleaned_text.splitlines(keepends=True))\n        removed = {edge.line: edge.text for edge in record.removed_edges}\n        original = [removed[i] if i in removed else next(clean)\n                    for i in range(1, len(record.raw_text.splitlines()) + 1)]\n        assert \"\".join(original) == record.raw_text\n\n\ndef test_blank_and_image_only_flags(records):\n    assert [r.status for r in records] == [\"text\", \"text\", \"no_text\", \"image_only\"]\n    assert all(not r.removed_edges for r in records[2:])\n    assert all(not (r.cleaned_text or \"\").strip() for r in records[2:])\n\n\ndef fake_page(raw):\n    return SimpleNamespace(extract_text=lambda: raw, images=[])\n\n\ndef fake_reader(pages):\n    return SimpleNamespace(pages=pages, trailer={\"/Root\": {}})\n\n\ndef test_fallback_labels_and_absent_text():\n    records = extract_pages(\"fake.pdf\", fake_reader([fake_page(None)]))\n    assert records[0].page_label == \"1\"\n    assert records[0].label_source == \"physical_index\"\n    assert records[0].status == \"no_text\"\n    assert records[0].raw_text is None\n",
      "highlight": [
        [
          73,
          78
        ]
      ],
      "goal": "Fallback labels preserve absent extraction",
      "mentor": [
        "Add a regression check covering a page returning no text and no page-label metadata. This test exercises the real application or a controlled failure, verifying the intended page-ingestion contract."
      ],
      "check": "What label source should be used without PDF metadata?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:70"
    },
    {
      "id": 71,
      "title": "Unreadable pages remain visible",
      "phase": "Verify the ingestion contract",
      "path": "tests/test_ingestion.py",
      "snapshot": "import json\nfrom pathlib import Path\nfrom types import SimpleNamespace\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus\n\nfrom page_ingest.cleanup import clean_document\nfrom page_ingest.extract import extract_pages\nfrom page_ingest.pipeline import ingest_corpus, verify_gold_preserved, write_records\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef records(readers):\n    return ingest_corpus(readers)\n\n\ndef test_physical_identity_and_labels(records):\n    assert [(r.file, r.page, r.page_label) for r in records] == [\n        (\"handbook.pdf\", 1, \"i\"), (\"handbook.pdf\", 2, \"ii\"),\n        (\"handbook.pdf\", 3, \"App-1\"), (\"handbook.pdf\", 4, \"App-2\"),\n    ]\n    assert all(r.label_source == \"pdf_metadata\" for r in records)\n\n\ndef test_raw_extraction_preserved(readers, records):\n    for page, record in zip(readers[\"handbook.pdf\"].pages, records, strict=True):\n        assert record.raw_text == page.extract_text()\n\n\ndef test_recurring_header_and_footer_removed(records):\n    assert [edge.edge for edge in records[0].removed_edges] == [\"header\", \"footer\"]\n    assert \"DEMO HANDBOOK\" not in records[0].cleaned_text\n    assert \"TRAINING SAMPLE FOOTER\" not in records[0].cleaned_text\n\n\ndef test_repeated_body_preserved(records):\n    assert all(\"Always retain this body sentence.\" in r.cleaned_text for r in records[:2])\n    assert \"DEMO HANDBOOK\" in records[1].cleaned_text\n\n\ndef test_removed_edge_audit_can_reconstruct_raw(records):\n    for record in records[:2]:\n        clean = iter(record.cleaned_text.splitlines(keepends=True))\n        removed = {edge.line: edge.text for edge in record.removed_edges}\n        original = [removed[i] if i in removed else next(clean)\n                    for i in range(1, len(record.raw_text.splitlines()) + 1)]\n        assert \"\".join(original) == record.raw_text\n\n\ndef test_blank_and_image_only_flags(records):\n    assert [r.status for r in records] == [\"text\", \"text\", \"no_text\", \"image_only\"]\n    assert all(not r.removed_edges for r in records[2:])\n    assert all(not (r.cleaned_text or \"\").strip() for r in records[2:])\n\n\ndef fake_page(raw):\n    return SimpleNamespace(extract_text=lambda: raw, images=[])\n\n\ndef fake_reader(pages):\n    return SimpleNamespace(pages=pages, trailer={\"/Root\": {}})\n\n\ndef test_fallback_labels_and_absent_text():\n    records = extract_pages(\"fake.pdf\", fake_reader([fake_page(None)]))\n    assert records[0].page_label == \"1\"\n    assert records[0].label_source == \"physical_index\"\n    assert records[0].status == \"no_text\"\n    assert records[0].raw_text is None\n\n\ndef test_unreadable_page_is_not_silently_dropped():\n    def broken():\n        raise ValueError(\"broken stream\")\n    page = SimpleNamespace(extract_text=broken, images=[])\n    record = extract_pages(\"broken.pdf\", fake_reader([page]))[0]\n    assert record.status == \"unreadable\"\n    assert record.raw_text is None and record.cleaned_text is None\n    assert record.error == \"ValueError\"\n",
      "highlight": [
        [
          81,
          88
        ]
      ],
      "goal": "Unreadable pages remain visible",
      "mentor": [
        "Add a regression check covering a controlled extraction exception raised by a single page. This test exercises the real application or a controlled failure, verifying the intended page-ingestion contract."
      ],
      "check": "How should an extraction exception be represented?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:71"
    },
    {
      "id": 72,
      "title": "Never combine votes across documents",
      "phase": "Verify the ingestion contract",
      "path": "tests/test_ingestion.py",
      "snapshot": "import json\nfrom pathlib import Path\nfrom types import SimpleNamespace\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus\n\nfrom page_ingest.cleanup import clean_document\nfrom page_ingest.extract import extract_pages\nfrom page_ingest.pipeline import ingest_corpus, verify_gold_preserved, write_records\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef records(readers):\n    return ingest_corpus(readers)\n\n\ndef test_physical_identity_and_labels(records):\n    assert [(r.file, r.page, r.page_label) for r in records] == [\n        (\"handbook.pdf\", 1, \"i\"), (\"handbook.pdf\", 2, \"ii\"),\n        (\"handbook.pdf\", 3, \"App-1\"), (\"handbook.pdf\", 4, \"App-2\"),\n    ]\n    assert all(r.label_source == \"pdf_metadata\" for r in records)\n\n\ndef test_raw_extraction_preserved(readers, records):\n    for page, record in zip(readers[\"handbook.pdf\"].pages, records, strict=True):\n        assert record.raw_text == page.extract_text()\n\n\ndef test_recurring_header_and_footer_removed(records):\n    assert [edge.edge for edge in records[0].removed_edges] == [\"header\", \"footer\"]\n    assert \"DEMO HANDBOOK\" not in records[0].cleaned_text\n    assert \"TRAINING SAMPLE FOOTER\" not in records[0].cleaned_text\n\n\ndef test_repeated_body_preserved(records):\n    assert all(\"Always retain this body sentence.\" in r.cleaned_text for r in records[:2])\n    assert \"DEMO HANDBOOK\" in records[1].cleaned_text\n\n\ndef test_removed_edge_audit_can_reconstruct_raw(records):\n    for record in records[:2]:\n        clean = iter(record.cleaned_text.splitlines(keepends=True))\n        removed = {edge.line: edge.text for edge in record.removed_edges}\n        original = [removed[i] if i in removed else next(clean)\n                    for i in range(1, len(record.raw_text.splitlines()) + 1)]\n        assert \"\".join(original) == record.raw_text\n\n\ndef test_blank_and_image_only_flags(records):\n    assert [r.status for r in records] == [\"text\", \"text\", \"no_text\", \"image_only\"]\n    assert all(not r.removed_edges for r in records[2:])\n    assert all(not (r.cleaned_text or \"\").strip() for r in records[2:])\n\n\ndef fake_page(raw):\n    return SimpleNamespace(extract_text=lambda: raw, images=[])\n\n\ndef fake_reader(pages):\n    return SimpleNamespace(pages=pages, trailer={\"/Root\": {}})\n\n\ndef test_fallback_labels_and_absent_text():\n    records = extract_pages(\"fake.pdf\", fake_reader([fake_page(None)]))\n    assert records[0].page_label == \"1\"\n    assert records[0].label_source == \"physical_index\"\n    assert records[0].status == \"no_text\"\n    assert records[0].raw_text is None\n\n\ndef test_unreadable_page_is_not_silently_dropped():\n    def broken():\n        raise ValueError(\"broken stream\")\n    page = SimpleNamespace(extract_text=broken, images=[])\n    record = extract_pages(\"broken.pdf\", fake_reader([page]))[0]\n    assert record.status == \"unreadable\"\n    assert record.raw_text is None and record.cleaned_text is None\n    assert record.error == \"ValueError\"\n\n\ndef test_no_cross_document_header_votes():\n    text = \"HEADER\\nbody one\\nbody two\\nFOOTER\\n\"\n    readers = {\"one.pdf\": fake_reader([fake_page(text)]),\n               \"two.pdf\": fake_reader([fake_page(text)])}\n    records = ingest_corpus(readers)\n    assert all(r.cleaned_text == text and not r.removed_edges for r in records)\n",
      "highlight": [
        [
          91,
          96
        ]
      ],
      "goal": "Never combine votes across documents",
      "mentor": [
        "Add a regression check covering two separate one-page documents sharing identical boundary text. This test exercises the real application or a controlled failure, verifying the intended page-ingestion contract."
      ],
      "check": "Why should two different documents not share recurrence counts?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:72"
    },
    {
      "id": 73,
      "title": "Retain very short page content",
      "phase": "Verify the ingestion contract",
      "path": "tests/test_ingestion.py",
      "snapshot": "import json\nfrom pathlib import Path\nfrom types import SimpleNamespace\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus\n\nfrom page_ingest.cleanup import clean_document\nfrom page_ingest.extract import extract_pages\nfrom page_ingest.pipeline import ingest_corpus, verify_gold_preserved, write_records\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef records(readers):\n    return ingest_corpus(readers)\n\n\ndef test_physical_identity_and_labels(records):\n    assert [(r.file, r.page, r.page_label) for r in records] == [\n        (\"handbook.pdf\", 1, \"i\"), (\"handbook.pdf\", 2, \"ii\"),\n        (\"handbook.pdf\", 3, \"App-1\"), (\"handbook.pdf\", 4, \"App-2\"),\n    ]\n    assert all(r.label_source == \"pdf_metadata\" for r in records)\n\n\ndef test_raw_extraction_preserved(readers, records):\n    for page, record in zip(readers[\"handbook.pdf\"].pages, records, strict=True):\n        assert record.raw_text == page.extract_text()\n\n\ndef test_recurring_header_and_footer_removed(records):\n    assert [edge.edge for edge in records[0].removed_edges] == [\"header\", \"footer\"]\n    assert \"DEMO HANDBOOK\" not in records[0].cleaned_text\n    assert \"TRAINING SAMPLE FOOTER\" not in records[0].cleaned_text\n\n\ndef test_repeated_body_preserved(records):\n    assert all(\"Always retain this body sentence.\" in r.cleaned_text for r in records[:2])\n    assert \"DEMO HANDBOOK\" in records[1].cleaned_text\n\n\ndef test_removed_edge_audit_can_reconstruct_raw(records):\n    for record in records[:2]:\n        clean = iter(record.cleaned_text.splitlines(keepends=True))\n        removed = {edge.line: edge.text for edge in record.removed_edges}\n        original = [removed[i] if i in removed else next(clean)\n                    for i in range(1, len(record.raw_text.splitlines()) + 1)]\n        assert \"\".join(original) == record.raw_text\n\n\ndef test_blank_and_image_only_flags(records):\n    assert [r.status for r in records] == [\"text\", \"text\", \"no_text\", \"image_only\"]\n    assert all(not r.removed_edges for r in records[2:])\n    assert all(not (r.cleaned_text or \"\").strip() for r in records[2:])\n\n\ndef fake_page(raw):\n    return SimpleNamespace(extract_text=lambda: raw, images=[])\n\n\ndef fake_reader(pages):\n    return SimpleNamespace(pages=pages, trailer={\"/Root\": {}})\n\n\ndef test_fallback_labels_and_absent_text():\n    records = extract_pages(\"fake.pdf\", fake_reader([fake_page(None)]))\n    assert records[0].page_label == \"1\"\n    assert records[0].label_source == \"physical_index\"\n    assert records[0].status == \"no_text\"\n    assert records[0].raw_text is None\n\n\ndef test_unreadable_page_is_not_silently_dropped():\n    def broken():\n        raise ValueError(\"broken stream\")\n    page = SimpleNamespace(extract_text=broken, images=[])\n    record = extract_pages(\"broken.pdf\", fake_reader([page]))[0]\n    assert record.status == \"unreadable\"\n    assert record.raw_text is None and record.cleaned_text is None\n    assert record.error == \"ValueError\"\n\n\ndef test_no_cross_document_header_votes():\n    text = \"HEADER\\nbody one\\nbody two\\nFOOTER\\n\"\n    readers = {\"one.pdf\": fake_reader([fake_page(text)]),\n               \"two.pdf\": fake_reader([fake_page(text)])}\n    records = ingest_corpus(readers)\n    assert all(r.cleaned_text == text and not r.removed_edges for r in records)\n\n\ndef test_short_pages_are_not_cleaned():\n    text = \"Heading\\nOne body line\\n\"\n    records = extract_pages(\"short.pdf\", fake_reader([fake_page(text), fake_page(text)]))\n    assert clean_document(records) == records\n",
      "highlight": [
        [
          99,
          102
        ]
      ],
      "goal": "Retain very short page content",
      "mentor": [
        "Add a regression check covering a repeated text page with fewer than four nonblank lines. This test exercises the real application or a controlled failure, verifying the intended page-ingestion contract."
      ],
      "check": "Why skip cleaning very short pages?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:73"
    },
    {
      "id": 74,
      "title": "Retain unique numbered edge lines",
      "phase": "Verify the ingestion contract",
      "path": "tests/test_ingestion.py",
      "snapshot": "import json\nfrom pathlib import Path\nfrom types import SimpleNamespace\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus\n\nfrom page_ingest.cleanup import clean_document\nfrom page_ingest.extract import extract_pages\nfrom page_ingest.pipeline import ingest_corpus, verify_gold_preserved, write_records\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef records(readers):\n    return ingest_corpus(readers)\n\n\ndef test_physical_identity_and_labels(records):\n    assert [(r.file, r.page, r.page_label) for r in records] == [\n        (\"handbook.pdf\", 1, \"i\"), (\"handbook.pdf\", 2, \"ii\"),\n        (\"handbook.pdf\", 3, \"App-1\"), (\"handbook.pdf\", 4, \"App-2\"),\n    ]\n    assert all(r.label_source == \"pdf_metadata\" for r in records)\n\n\ndef test_raw_extraction_preserved(readers, records):\n    for page, record in zip(readers[\"handbook.pdf\"].pages, records, strict=True):\n        assert record.raw_text == page.extract_text()\n\n\ndef test_recurring_header_and_footer_removed(records):\n    assert [edge.edge for edge in records[0].removed_edges] == [\"header\", \"footer\"]\n    assert \"DEMO HANDBOOK\" not in records[0].cleaned_text\n    assert \"TRAINING SAMPLE FOOTER\" not in records[0].cleaned_text\n\n\ndef test_repeated_body_preserved(records):\n    assert all(\"Always retain this body sentence.\" in r.cleaned_text for r in records[:2])\n    assert \"DEMO HANDBOOK\" in records[1].cleaned_text\n\n\ndef test_removed_edge_audit_can_reconstruct_raw(records):\n    for record in records[:2]:\n        clean = iter(record.cleaned_text.splitlines(keepends=True))\n        removed = {edge.line: edge.text for edge in record.removed_edges}\n        original = [removed[i] if i in removed else next(clean)\n                    for i in range(1, len(record.raw_text.splitlines()) + 1)]\n        assert \"\".join(original) == record.raw_text\n\n\ndef test_blank_and_image_only_flags(records):\n    assert [r.status for r in records] == [\"text\", \"text\", \"no_text\", \"image_only\"]\n    assert all(not r.removed_edges for r in records[2:])\n    assert all(not (r.cleaned_text or \"\").strip() for r in records[2:])\n\n\ndef fake_page(raw):\n    return SimpleNamespace(extract_text=lambda: raw, images=[])\n\n\ndef fake_reader(pages):\n    return SimpleNamespace(pages=pages, trailer={\"/Root\": {}})\n\n\ndef test_fallback_labels_and_absent_text():\n    records = extract_pages(\"fake.pdf\", fake_reader([fake_page(None)]))\n    assert records[0].page_label == \"1\"\n    assert records[0].label_source == \"physical_index\"\n    assert records[0].status == \"no_text\"\n    assert records[0].raw_text is None\n\n\ndef test_unreadable_page_is_not_silently_dropped():\n    def broken():\n        raise ValueError(\"broken stream\")\n    page = SimpleNamespace(extract_text=broken, images=[])\n    record = extract_pages(\"broken.pdf\", fake_reader([page]))[0]\n    assert record.status == \"unreadable\"\n    assert record.raw_text is None and record.cleaned_text is None\n    assert record.error == \"ValueError\"\n\n\ndef test_no_cross_document_header_votes():\n    text = \"HEADER\\nbody one\\nbody two\\nFOOTER\\n\"\n    readers = {\"one.pdf\": fake_reader([fake_page(text)]),\n               \"two.pdf\": fake_reader([fake_page(text)])}\n    records = ingest_corpus(readers)\n    assert all(r.cleaned_text == text and not r.removed_edges for r in records)\n\n\ndef test_short_pages_are_not_cleaned():\n    text = \"Heading\\nOne body line\\n\"\n    records = extract_pages(\"short.pdf\", fake_reader([fake_page(text), fake_page(text)]))\n    assert clean_document(records) == records\n\n\ndef test_nonrecurring_boundaries_stay():\n    pages = [fake_page(f\"Title {i}\\nbody\\nmore content\\nPage {i}\\n\") for i in range(3)]\n    records = extract_pages(\"numbered.pdf\", fake_reader(pages))\n    assert clean_document(records) == records\n",
      "highlight": [
        [
          105,
          108
        ]
      ],
      "goal": "Retain unique numbered edge lines",
      "mentor": [
        "Add a regression check covering several pages whose first and last lines differ on every page. This test exercises the real application or a controlled failure, verifying the intended page-ingestion contract."
      ],
      "check": "What happens to recurring-looking footers with changing numbers?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:74"
    },
    {
      "id": 75,
      "title": "Enforce the required recurrence share",
      "phase": "Verify the ingestion contract",
      "path": "tests/test_ingestion.py",
      "snapshot": "import json\nfrom pathlib import Path\nfrom types import SimpleNamespace\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus\n\nfrom page_ingest.cleanup import clean_document\nfrom page_ingest.extract import extract_pages\nfrom page_ingest.pipeline import ingest_corpus, verify_gold_preserved, write_records\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef records(readers):\n    return ingest_corpus(readers)\n\n\ndef test_physical_identity_and_labels(records):\n    assert [(r.file, r.page, r.page_label) for r in records] == [\n        (\"handbook.pdf\", 1, \"i\"), (\"handbook.pdf\", 2, \"ii\"),\n        (\"handbook.pdf\", 3, \"App-1\"), (\"handbook.pdf\", 4, \"App-2\"),\n    ]\n    assert all(r.label_source == \"pdf_metadata\" for r in records)\n\n\ndef test_raw_extraction_preserved(readers, records):\n    for page, record in zip(readers[\"handbook.pdf\"].pages, records, strict=True):\n        assert record.raw_text == page.extract_text()\n\n\ndef test_recurring_header_and_footer_removed(records):\n    assert [edge.edge for edge in records[0].removed_edges] == [\"header\", \"footer\"]\n    assert \"DEMO HANDBOOK\" not in records[0].cleaned_text\n    assert \"TRAINING SAMPLE FOOTER\" not in records[0].cleaned_text\n\n\ndef test_repeated_body_preserved(records):\n    assert all(\"Always retain this body sentence.\" in r.cleaned_text for r in records[:2])\n    assert \"DEMO HANDBOOK\" in records[1].cleaned_text\n\n\ndef test_removed_edge_audit_can_reconstruct_raw(records):\n    for record in records[:2]:\n        clean = iter(record.cleaned_text.splitlines(keepends=True))\n        removed = {edge.line: edge.text for edge in record.removed_edges}\n        original = [removed[i] if i in removed else next(clean)\n                    for i in range(1, len(record.raw_text.splitlines()) + 1)]\n        assert \"\".join(original) == record.raw_text\n\n\ndef test_blank_and_image_only_flags(records):\n    assert [r.status for r in records] == [\"text\", \"text\", \"no_text\", \"image_only\"]\n    assert all(not r.removed_edges for r in records[2:])\n    assert all(not (r.cleaned_text or \"\").strip() for r in records[2:])\n\n\ndef fake_page(raw):\n    return SimpleNamespace(extract_text=lambda: raw, images=[])\n\n\ndef fake_reader(pages):\n    return SimpleNamespace(pages=pages, trailer={\"/Root\": {}})\n\n\ndef test_fallback_labels_and_absent_text():\n    records = extract_pages(\"fake.pdf\", fake_reader([fake_page(None)]))\n    assert records[0].page_label == \"1\"\n    assert records[0].label_source == \"physical_index\"\n    assert records[0].status == \"no_text\"\n    assert records[0].raw_text is None\n\n\ndef test_unreadable_page_is_not_silently_dropped():\n    def broken():\n        raise ValueError(\"broken stream\")\n    page = SimpleNamespace(extract_text=broken, images=[])\n    record = extract_pages(\"broken.pdf\", fake_reader([page]))[0]\n    assert record.status == \"unreadable\"\n    assert record.raw_text is None and record.cleaned_text is None\n    assert record.error == \"ValueError\"\n\n\ndef test_no_cross_document_header_votes():\n    text = \"HEADER\\nbody one\\nbody two\\nFOOTER\\n\"\n    readers = {\"one.pdf\": fake_reader([fake_page(text)]),\n               \"two.pdf\": fake_reader([fake_page(text)])}\n    records = ingest_corpus(readers)\n    assert all(r.cleaned_text == text and not r.removed_edges for r in records)\n\n\ndef test_short_pages_are_not_cleaned():\n    text = \"Heading\\nOne body line\\n\"\n    records = extract_pages(\"short.pdf\", fake_reader([fake_page(text), fake_page(text)]))\n    assert clean_document(records) == records\n\n\ndef test_nonrecurring_boundaries_stay():\n    pages = [fake_page(f\"Title {i}\\nbody\\nmore content\\nPage {i}\\n\") for i in range(3)]\n    records = extract_pages(\"numbered.pdf\", fake_reader(pages))\n    assert clean_document(records) == records\n\n\ndef test_requires_sixty_percent_of_eligible_pages():\n    pages = [fake_page(f\"{'Shared' if i < 2 else f'Other {i}'}\\nbody A\\nbody B\\nfooter {i}\\n\")\n             for i in range(4)]\n    records = extract_pages(\"threshold.pdf\", fake_reader(pages))\n    assert clean_document(records) == records\n",
      "highlight": [
        [
          111,
          115
        ]
      ],
      "goal": "Enforce the required recurrence share",
      "mentor": [
        "Add a regression check covering a boundary occurring on only two of four eligible pages. This test exercises the real application or a controlled failure, verifying the intended page-ingestion contract."
      ],
      "check": "Does two of four text pages meet the sixty-percent criterion?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:75"
    },
    {
      "id": 76,
      "title": "Create minimal temporary reference labels",
      "phase": "Verify the ingestion contract",
      "path": "tests/test_ingestion.py",
      "snapshot": "import json\nfrom pathlib import Path\nfrom types import SimpleNamespace\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus\n\nfrom page_ingest.cleanup import clean_document\nfrom page_ingest.extract import extract_pages\nfrom page_ingest.pipeline import ingest_corpus, verify_gold_preserved, write_records\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef records(readers):\n    return ingest_corpus(readers)\n\n\ndef test_physical_identity_and_labels(records):\n    assert [(r.file, r.page, r.page_label) for r in records] == [\n        (\"handbook.pdf\", 1, \"i\"), (\"handbook.pdf\", 2, \"ii\"),\n        (\"handbook.pdf\", 3, \"App-1\"), (\"handbook.pdf\", 4, \"App-2\"),\n    ]\n    assert all(r.label_source == \"pdf_metadata\" for r in records)\n\n\ndef test_raw_extraction_preserved(readers, records):\n    for page, record in zip(readers[\"handbook.pdf\"].pages, records, strict=True):\n        assert record.raw_text == page.extract_text()\n\n\ndef test_recurring_header_and_footer_removed(records):\n    assert [edge.edge for edge in records[0].removed_edges] == [\"header\", \"footer\"]\n    assert \"DEMO HANDBOOK\" not in records[0].cleaned_text\n    assert \"TRAINING SAMPLE FOOTER\" not in records[0].cleaned_text\n\n\ndef test_repeated_body_preserved(records):\n    assert all(\"Always retain this body sentence.\" in r.cleaned_text for r in records[:2])\n    assert \"DEMO HANDBOOK\" in records[1].cleaned_text\n\n\ndef test_removed_edge_audit_can_reconstruct_raw(records):\n    for record in records[:2]:\n        clean = iter(record.cleaned_text.splitlines(keepends=True))\n        removed = {edge.line: edge.text for edge in record.removed_edges}\n        original = [removed[i] if i in removed else next(clean)\n                    for i in range(1, len(record.raw_text.splitlines()) + 1)]\n        assert \"\".join(original) == record.raw_text\n\n\ndef test_blank_and_image_only_flags(records):\n    assert [r.status for r in records] == [\"text\", \"text\", \"no_text\", \"image_only\"]\n    assert all(not r.removed_edges for r in records[2:])\n    assert all(not (r.cleaned_text or \"\").strip() for r in records[2:])\n\n\ndef fake_page(raw):\n    return SimpleNamespace(extract_text=lambda: raw, images=[])\n\n\ndef fake_reader(pages):\n    return SimpleNamespace(pages=pages, trailer={\"/Root\": {}})\n\n\ndef test_fallback_labels_and_absent_text():\n    records = extract_pages(\"fake.pdf\", fake_reader([fake_page(None)]))\n    assert records[0].page_label == \"1\"\n    assert records[0].label_source == \"physical_index\"\n    assert records[0].status == \"no_text\"\n    assert records[0].raw_text is None\n\n\ndef test_unreadable_page_is_not_silently_dropped():\n    def broken():\n        raise ValueError(\"broken stream\")\n    page = SimpleNamespace(extract_text=broken, images=[])\n    record = extract_pages(\"broken.pdf\", fake_reader([page]))[0]\n    assert record.status == \"unreadable\"\n    assert record.raw_text is None and record.cleaned_text is None\n    assert record.error == \"ValueError\"\n\n\ndef test_no_cross_document_header_votes():\n    text = \"HEADER\\nbody one\\nbody two\\nFOOTER\\n\"\n    readers = {\"one.pdf\": fake_reader([fake_page(text)]),\n               \"two.pdf\": fake_reader([fake_page(text)])}\n    records = ingest_corpus(readers)\n    assert all(r.cleaned_text == text and not r.removed_edges for r in records)\n\n\ndef test_short_pages_are_not_cleaned():\n    text = \"Heading\\nOne body line\\n\"\n    records = extract_pages(\"short.pdf\", fake_reader([fake_page(text), fake_page(text)]))\n    assert clean_document(records) == records\n\n\ndef test_nonrecurring_boundaries_stay():\n    pages = [fake_page(f\"Title {i}\\nbody\\nmore content\\nPage {i}\\n\") for i in range(3)]\n    records = extract_pages(\"numbered.pdf\", fake_reader(pages))\n    assert clean_document(records) == records\n\n\ndef test_requires_sixty_percent_of_eligible_pages():\n    pages = [fake_page(f\"{'Shared' if i < 2 else f'Other {i}'}\\nbody A\\nbody B\\nfooter {i}\\n\")\n             for i in range(4)]\n    records = extract_pages(\"threshold.pdf\", fake_reader(pages))\n    assert clean_document(records) == records\n\n\ndef write_gold(path, anchor):\n    label = {\"id\": \"QX\", \"gold\": [{\"file\": \"handbook.pdf\", \"page\": 1, \"anchor\": anchor}]}\n    path.write_text(json.dumps(label) + \"\\n\")\n",
      "highlight": [
        [
          118,
          120
        ]
      ],
      "goal": "Create minimal temporary reference labels",
      "mentor": [
        "Add a regression check covering a helper producing one temporary benchmark anchor for focused tests. This test exercises the real application or a controlled failure, verifying the intended page-ingestion contract."
      ],
      "check": "Why use a temporary gold file instead of changing the real benchmark?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:76"
    },
    {
      "id": 77,
      "title": "Verify body evidence survives cleanup",
      "phase": "Verify the ingestion contract",
      "path": "tests/test_ingestion.py",
      "snapshot": "import json\nfrom pathlib import Path\nfrom types import SimpleNamespace\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus\n\nfrom page_ingest.cleanup import clean_document\nfrom page_ingest.extract import extract_pages\nfrom page_ingest.pipeline import ingest_corpus, verify_gold_preserved, write_records\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef records(readers):\n    return ingest_corpus(readers)\n\n\ndef test_physical_identity_and_labels(records):\n    assert [(r.file, r.page, r.page_label) for r in records] == [\n        (\"handbook.pdf\", 1, \"i\"), (\"handbook.pdf\", 2, \"ii\"),\n        (\"handbook.pdf\", 3, \"App-1\"), (\"handbook.pdf\", 4, \"App-2\"),\n    ]\n    assert all(r.label_source == \"pdf_metadata\" for r in records)\n\n\ndef test_raw_extraction_preserved(readers, records):\n    for page, record in zip(readers[\"handbook.pdf\"].pages, records, strict=True):\n        assert record.raw_text == page.extract_text()\n\n\ndef test_recurring_header_and_footer_removed(records):\n    assert [edge.edge for edge in records[0].removed_edges] == [\"header\", \"footer\"]\n    assert \"DEMO HANDBOOK\" not in records[0].cleaned_text\n    assert \"TRAINING SAMPLE FOOTER\" not in records[0].cleaned_text\n\n\ndef test_repeated_body_preserved(records):\n    assert all(\"Always retain this body sentence.\" in r.cleaned_text for r in records[:2])\n    assert \"DEMO HANDBOOK\" in records[1].cleaned_text\n\n\ndef test_removed_edge_audit_can_reconstruct_raw(records):\n    for record in records[:2]:\n        clean = iter(record.cleaned_text.splitlines(keepends=True))\n        removed = {edge.line: edge.text for edge in record.removed_edges}\n        original = [removed[i] if i in removed else next(clean)\n                    for i in range(1, len(record.raw_text.splitlines()) + 1)]\n        assert \"\".join(original) == record.raw_text\n\n\ndef test_blank_and_image_only_flags(records):\n    assert [r.status for r in records] == [\"text\", \"text\", \"no_text\", \"image_only\"]\n    assert all(not r.removed_edges for r in records[2:])\n    assert all(not (r.cleaned_text or \"\").strip() for r in records[2:])\n\n\ndef fake_page(raw):\n    return SimpleNamespace(extract_text=lambda: raw, images=[])\n\n\ndef fake_reader(pages):\n    return SimpleNamespace(pages=pages, trailer={\"/Root\": {}})\n\n\ndef test_fallback_labels_and_absent_text():\n    records = extract_pages(\"fake.pdf\", fake_reader([fake_page(None)]))\n    assert records[0].page_label == \"1\"\n    assert records[0].label_source == \"physical_index\"\n    assert records[0].status == \"no_text\"\n    assert records[0].raw_text is None\n\n\ndef test_unreadable_page_is_not_silently_dropped():\n    def broken():\n        raise ValueError(\"broken stream\")\n    page = SimpleNamespace(extract_text=broken, images=[])\n    record = extract_pages(\"broken.pdf\", fake_reader([page]))[0]\n    assert record.status == \"unreadable\"\n    assert record.raw_text is None and record.cleaned_text is None\n    assert record.error == \"ValueError\"\n\n\ndef test_no_cross_document_header_votes():\n    text = \"HEADER\\nbody one\\nbody two\\nFOOTER\\n\"\n    readers = {\"one.pdf\": fake_reader([fake_page(text)]),\n               \"two.pdf\": fake_reader([fake_page(text)])}\n    records = ingest_corpus(readers)\n    assert all(r.cleaned_text == text and not r.removed_edges for r in records)\n\n\ndef test_short_pages_are_not_cleaned():\n    text = \"Heading\\nOne body line\\n\"\n    records = extract_pages(\"short.pdf\", fake_reader([fake_page(text), fake_page(text)]))\n    assert clean_document(records) == records\n\n\ndef test_nonrecurring_boundaries_stay():\n    pages = [fake_page(f\"Title {i}\\nbody\\nmore content\\nPage {i}\\n\") for i in range(3)]\n    records = extract_pages(\"numbered.pdf\", fake_reader(pages))\n    assert clean_document(records) == records\n\n\ndef test_requires_sixty_percent_of_eligible_pages():\n    pages = [fake_page(f\"{'Shared' if i < 2 else f'Other {i}'}\\nbody A\\nbody B\\nfooter {i}\\n\")\n             for i in range(4)]\n    records = extract_pages(\"threshold.pdf\", fake_reader(pages))\n    assert clean_document(records) == records\n\n\ndef write_gold(path, anchor):\n    label = {\"id\": \"QX\", \"gold\": [{\"file\": \"handbook.pdf\", \"page\": 1, \"anchor\": anchor}]}\n    path.write_text(json.dumps(label) + \"\\n\")\n\n\ndef test_gold_body_survives_cleanup(tmp_path, records):\n    path = tmp_path / \"qa.jsonl\"\n    write_gold(path, \"Record E1 has twelve pages.\")\n    assert verify_gold_preserved(records, path) == 1\n",
      "highlight": [
        [
          123,
          126
        ]
      ],
      "goal": "Verify body evidence survives cleanup",
      "mentor": [
        "Add a regression check covering a known source sentence present in original and cleaned text. This test exercises the real application or a controlled failure, verifying the intended page-ingestion contract."
      ],
      "check": "How do we prove a specific fixture gold anchor survives?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:77"
    },
    {
      "id": 78,
      "title": "Refuse cleanup that drops required evidence",
      "phase": "Verify the ingestion contract",
      "path": "tests/test_ingestion.py",
      "snapshot": "import json\nfrom pathlib import Path\nfrom types import SimpleNamespace\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus\n\nfrom page_ingest.cleanup import clean_document\nfrom page_ingest.extract import extract_pages\nfrom page_ingest.pipeline import ingest_corpus, verify_gold_preserved, write_records\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef records(readers):\n    return ingest_corpus(readers)\n\n\ndef test_physical_identity_and_labels(records):\n    assert [(r.file, r.page, r.page_label) for r in records] == [\n        (\"handbook.pdf\", 1, \"i\"), (\"handbook.pdf\", 2, \"ii\"),\n        (\"handbook.pdf\", 3, \"App-1\"), (\"handbook.pdf\", 4, \"App-2\"),\n    ]\n    assert all(r.label_source == \"pdf_metadata\" for r in records)\n\n\ndef test_raw_extraction_preserved(readers, records):\n    for page, record in zip(readers[\"handbook.pdf\"].pages, records, strict=True):\n        assert record.raw_text == page.extract_text()\n\n\ndef test_recurring_header_and_footer_removed(records):\n    assert [edge.edge for edge in records[0].removed_edges] == [\"header\", \"footer\"]\n    assert \"DEMO HANDBOOK\" not in records[0].cleaned_text\n    assert \"TRAINING SAMPLE FOOTER\" not in records[0].cleaned_text\n\n\ndef test_repeated_body_preserved(records):\n    assert all(\"Always retain this body sentence.\" in r.cleaned_text for r in records[:2])\n    assert \"DEMO HANDBOOK\" in records[1].cleaned_text\n\n\ndef test_removed_edge_audit_can_reconstruct_raw(records):\n    for record in records[:2]:\n        clean = iter(record.cleaned_text.splitlines(keepends=True))\n        removed = {edge.line: edge.text for edge in record.removed_edges}\n        original = [removed[i] if i in removed else next(clean)\n                    for i in range(1, len(record.raw_text.splitlines()) + 1)]\n        assert \"\".join(original) == record.raw_text\n\n\ndef test_blank_and_image_only_flags(records):\n    assert [r.status for r in records] == [\"text\", \"text\", \"no_text\", \"image_only\"]\n    assert all(not r.removed_edges for r in records[2:])\n    assert all(not (r.cleaned_text or \"\").strip() for r in records[2:])\n\n\ndef fake_page(raw):\n    return SimpleNamespace(extract_text=lambda: raw, images=[])\n\n\ndef fake_reader(pages):\n    return SimpleNamespace(pages=pages, trailer={\"/Root\": {}})\n\n\ndef test_fallback_labels_and_absent_text():\n    records = extract_pages(\"fake.pdf\", fake_reader([fake_page(None)]))\n    assert records[0].page_label == \"1\"\n    assert records[0].label_source == \"physical_index\"\n    assert records[0].status == \"no_text\"\n    assert records[0].raw_text is None\n\n\ndef test_unreadable_page_is_not_silently_dropped():\n    def broken():\n        raise ValueError(\"broken stream\")\n    page = SimpleNamespace(extract_text=broken, images=[])\n    record = extract_pages(\"broken.pdf\", fake_reader([page]))[0]\n    assert record.status == \"unreadable\"\n    assert record.raw_text is None and record.cleaned_text is None\n    assert record.error == \"ValueError\"\n\n\ndef test_no_cross_document_header_votes():\n    text = \"HEADER\\nbody one\\nbody two\\nFOOTER\\n\"\n    readers = {\"one.pdf\": fake_reader([fake_page(text)]),\n               \"two.pdf\": fake_reader([fake_page(text)])}\n    records = ingest_corpus(readers)\n    assert all(r.cleaned_text == text and not r.removed_edges for r in records)\n\n\ndef test_short_pages_are_not_cleaned():\n    text = \"Heading\\nOne body line\\n\"\n    records = extract_pages(\"short.pdf\", fake_reader([fake_page(text), fake_page(text)]))\n    assert clean_document(records) == records\n\n\ndef test_nonrecurring_boundaries_stay():\n    pages = [fake_page(f\"Title {i}\\nbody\\nmore content\\nPage {i}\\n\") for i in range(3)]\n    records = extract_pages(\"numbered.pdf\", fake_reader(pages))\n    assert clean_document(records) == records\n\n\ndef test_requires_sixty_percent_of_eligible_pages():\n    pages = [fake_page(f\"{'Shared' if i < 2 else f'Other {i}'}\\nbody A\\nbody B\\nfooter {i}\\n\")\n             for i in range(4)]\n    records = extract_pages(\"threshold.pdf\", fake_reader(pages))\n    assert clean_document(records) == records\n\n\ndef write_gold(path, anchor):\n    label = {\"id\": \"QX\", \"gold\": [{\"file\": \"handbook.pdf\", \"page\": 1, \"anchor\": anchor}]}\n    path.write_text(json.dumps(label) + \"\\n\")\n\n\ndef test_gold_body_survives_cleanup(tmp_path, records):\n    path = tmp_path / \"qa.jsonl\"\n    write_gold(path, \"Record E1 has twelve pages.\")\n    assert verify_gold_preserved(records, path) == 1\n\n\ndef test_removed_gold_anchor_fails_closed(tmp_path, records):\n    path = tmp_path / \"qa.jsonl\"\n    write_gold(path, \"DEMO HANDBOOK\")\n    with pytest.raises(ValueError, match=\"Cleanup removed gold evidence\"):\n        verify_gold_preserved(records, path)\n",
      "highlight": [
        [
          129,
          133
        ]
      ],
      "goal": "Refuse cleanup that drops required evidence",
      "mentor": [
        "Add a regression check covering a gold anchor matching a removed first-page header line. This test exercises the real application or a controlled failure, verifying the intended page-ingestion contract."
      ],
      "check": "What should the pipeline do if a removed header is actually gold evidence?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:78"
    },
    {
      "id": 79,
      "title": "Reject an anchor missing from original text",
      "phase": "Verify the ingestion contract",
      "path": "tests/test_ingestion.py",
      "snapshot": "import json\nfrom pathlib import Path\nfrom types import SimpleNamespace\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus\n\nfrom page_ingest.cleanup import clean_document\nfrom page_ingest.extract import extract_pages\nfrom page_ingest.pipeline import ingest_corpus, verify_gold_preserved, write_records\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef records(readers):\n    return ingest_corpus(readers)\n\n\ndef test_physical_identity_and_labels(records):\n    assert [(r.file, r.page, r.page_label) for r in records] == [\n        (\"handbook.pdf\", 1, \"i\"), (\"handbook.pdf\", 2, \"ii\"),\n        (\"handbook.pdf\", 3, \"App-1\"), (\"handbook.pdf\", 4, \"App-2\"),\n    ]\n    assert all(r.label_source == \"pdf_metadata\" for r in records)\n\n\ndef test_raw_extraction_preserved(readers, records):\n    for page, record in zip(readers[\"handbook.pdf\"].pages, records, strict=True):\n        assert record.raw_text == page.extract_text()\n\n\ndef test_recurring_header_and_footer_removed(records):\n    assert [edge.edge for edge in records[0].removed_edges] == [\"header\", \"footer\"]\n    assert \"DEMO HANDBOOK\" not in records[0].cleaned_text\n    assert \"TRAINING SAMPLE FOOTER\" not in records[0].cleaned_text\n\n\ndef test_repeated_body_preserved(records):\n    assert all(\"Always retain this body sentence.\" in r.cleaned_text for r in records[:2])\n    assert \"DEMO HANDBOOK\" in records[1].cleaned_text\n\n\ndef test_removed_edge_audit_can_reconstruct_raw(records):\n    for record in records[:2]:\n        clean = iter(record.cleaned_text.splitlines(keepends=True))\n        removed = {edge.line: edge.text for edge in record.removed_edges}\n        original = [removed[i] if i in removed else next(clean)\n                    for i in range(1, len(record.raw_text.splitlines()) + 1)]\n        assert \"\".join(original) == record.raw_text\n\n\ndef test_blank_and_image_only_flags(records):\n    assert [r.status for r in records] == [\"text\", \"text\", \"no_text\", \"image_only\"]\n    assert all(not r.removed_edges for r in records[2:])\n    assert all(not (r.cleaned_text or \"\").strip() for r in records[2:])\n\n\ndef fake_page(raw):\n    return SimpleNamespace(extract_text=lambda: raw, images=[])\n\n\ndef fake_reader(pages):\n    return SimpleNamespace(pages=pages, trailer={\"/Root\": {}})\n\n\ndef test_fallback_labels_and_absent_text():\n    records = extract_pages(\"fake.pdf\", fake_reader([fake_page(None)]))\n    assert records[0].page_label == \"1\"\n    assert records[0].label_source == \"physical_index\"\n    assert records[0].status == \"no_text\"\n    assert records[0].raw_text is None\n\n\ndef test_unreadable_page_is_not_silently_dropped():\n    def broken():\n        raise ValueError(\"broken stream\")\n    page = SimpleNamespace(extract_text=broken, images=[])\n    record = extract_pages(\"broken.pdf\", fake_reader([page]))[0]\n    assert record.status == \"unreadable\"\n    assert record.raw_text is None and record.cleaned_text is None\n    assert record.error == \"ValueError\"\n\n\ndef test_no_cross_document_header_votes():\n    text = \"HEADER\\nbody one\\nbody two\\nFOOTER\\n\"\n    readers = {\"one.pdf\": fake_reader([fake_page(text)]),\n               \"two.pdf\": fake_reader([fake_page(text)])}\n    records = ingest_corpus(readers)\n    assert all(r.cleaned_text == text and not r.removed_edges for r in records)\n\n\ndef test_short_pages_are_not_cleaned():\n    text = \"Heading\\nOne body line\\n\"\n    records = extract_pages(\"short.pdf\", fake_reader([fake_page(text), fake_page(text)]))\n    assert clean_document(records) == records\n\n\ndef test_nonrecurring_boundaries_stay():\n    pages = [fake_page(f\"Title {i}\\nbody\\nmore content\\nPage {i}\\n\") for i in range(3)]\n    records = extract_pages(\"numbered.pdf\", fake_reader(pages))\n    assert clean_document(records) == records\n\n\ndef test_requires_sixty_percent_of_eligible_pages():\n    pages = [fake_page(f\"{'Shared' if i < 2 else f'Other {i}'}\\nbody A\\nbody B\\nfooter {i}\\n\")\n             for i in range(4)]\n    records = extract_pages(\"threshold.pdf\", fake_reader(pages))\n    assert clean_document(records) == records\n\n\ndef write_gold(path, anchor):\n    label = {\"id\": \"QX\", \"gold\": [{\"file\": \"handbook.pdf\", \"page\": 1, \"anchor\": anchor}]}\n    path.write_text(json.dumps(label) + \"\\n\")\n\n\ndef test_gold_body_survives_cleanup(tmp_path, records):\n    path = tmp_path / \"qa.jsonl\"\n    write_gold(path, \"Record E1 has twelve pages.\")\n    assert verify_gold_preserved(records, path) == 1\n\n\ndef test_removed_gold_anchor_fails_closed(tmp_path, records):\n    path = tmp_path / \"qa.jsonl\"\n    write_gold(path, \"DEMO HANDBOOK\")\n    with pytest.raises(ValueError, match=\"Cleanup removed gold evidence\"):\n        verify_gold_preserved(records, path)\n\n\ndef test_original_gold_anchor_must_exist(tmp_path, records):\n    path = tmp_path / \"qa.jsonl\"\n    write_gold(path, \"nonexistent evidence\")\n    with pytest.raises(ValueError, match=\"Original evidence missing\"):\n        verify_gold_preserved(records, path)\n",
      "highlight": [
        [
          136,
          140
        ]
      ],
      "goal": "Reject an anchor missing from original text",
      "mentor": [
        "Add a regression check covering a benchmark anchor absent even from the original extracted page. This test exercises the real application or a controlled failure, verifying the intended page-ingestion contract."
      ],
      "check": "Can cleaned text alone establish the original evidence contract?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:79"
    },
    {
      "id": 80,
      "title": "Reject a missing original page identity",
      "phase": "Verify the ingestion contract",
      "path": "tests/test_ingestion.py",
      "snapshot": "import json\nfrom pathlib import Path\nfrom types import SimpleNamespace\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus\n\nfrom page_ingest.cleanup import clean_document\nfrom page_ingest.extract import extract_pages\nfrom page_ingest.pipeline import ingest_corpus, verify_gold_preserved, write_records\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef records(readers):\n    return ingest_corpus(readers)\n\n\ndef test_physical_identity_and_labels(records):\n    assert [(r.file, r.page, r.page_label) for r in records] == [\n        (\"handbook.pdf\", 1, \"i\"), (\"handbook.pdf\", 2, \"ii\"),\n        (\"handbook.pdf\", 3, \"App-1\"), (\"handbook.pdf\", 4, \"App-2\"),\n    ]\n    assert all(r.label_source == \"pdf_metadata\" for r in records)\n\n\ndef test_raw_extraction_preserved(readers, records):\n    for page, record in zip(readers[\"handbook.pdf\"].pages, records, strict=True):\n        assert record.raw_text == page.extract_text()\n\n\ndef test_recurring_header_and_footer_removed(records):\n    assert [edge.edge for edge in records[0].removed_edges] == [\"header\", \"footer\"]\n    assert \"DEMO HANDBOOK\" not in records[0].cleaned_text\n    assert \"TRAINING SAMPLE FOOTER\" not in records[0].cleaned_text\n\n\ndef test_repeated_body_preserved(records):\n    assert all(\"Always retain this body sentence.\" in r.cleaned_text for r in records[:2])\n    assert \"DEMO HANDBOOK\" in records[1].cleaned_text\n\n\ndef test_removed_edge_audit_can_reconstruct_raw(records):\n    for record in records[:2]:\n        clean = iter(record.cleaned_text.splitlines(keepends=True))\n        removed = {edge.line: edge.text for edge in record.removed_edges}\n        original = [removed[i] if i in removed else next(clean)\n                    for i in range(1, len(record.raw_text.splitlines()) + 1)]\n        assert \"\".join(original) == record.raw_text\n\n\ndef test_blank_and_image_only_flags(records):\n    assert [r.status for r in records] == [\"text\", \"text\", \"no_text\", \"image_only\"]\n    assert all(not r.removed_edges for r in records[2:])\n    assert all(not (r.cleaned_text or \"\").strip() for r in records[2:])\n\n\ndef fake_page(raw):\n    return SimpleNamespace(extract_text=lambda: raw, images=[])\n\n\ndef fake_reader(pages):\n    return SimpleNamespace(pages=pages, trailer={\"/Root\": {}})\n\n\ndef test_fallback_labels_and_absent_text():\n    records = extract_pages(\"fake.pdf\", fake_reader([fake_page(None)]))\n    assert records[0].page_label == \"1\"\n    assert records[0].label_source == \"physical_index\"\n    assert records[0].status == \"no_text\"\n    assert records[0].raw_text is None\n\n\ndef test_unreadable_page_is_not_silently_dropped():\n    def broken():\n        raise ValueError(\"broken stream\")\n    page = SimpleNamespace(extract_text=broken, images=[])\n    record = extract_pages(\"broken.pdf\", fake_reader([page]))[0]\n    assert record.status == \"unreadable\"\n    assert record.raw_text is None and record.cleaned_text is None\n    assert record.error == \"ValueError\"\n\n\ndef test_no_cross_document_header_votes():\n    text = \"HEADER\\nbody one\\nbody two\\nFOOTER\\n\"\n    readers = {\"one.pdf\": fake_reader([fake_page(text)]),\n               \"two.pdf\": fake_reader([fake_page(text)])}\n    records = ingest_corpus(readers)\n    assert all(r.cleaned_text == text and not r.removed_edges for r in records)\n\n\ndef test_short_pages_are_not_cleaned():\n    text = \"Heading\\nOne body line\\n\"\n    records = extract_pages(\"short.pdf\", fake_reader([fake_page(text), fake_page(text)]))\n    assert clean_document(records) == records\n\n\ndef test_nonrecurring_boundaries_stay():\n    pages = [fake_page(f\"Title {i}\\nbody\\nmore content\\nPage {i}\\n\") for i in range(3)]\n    records = extract_pages(\"numbered.pdf\", fake_reader(pages))\n    assert clean_document(records) == records\n\n\ndef test_requires_sixty_percent_of_eligible_pages():\n    pages = [fake_page(f\"{'Shared' if i < 2 else f'Other {i}'}\\nbody A\\nbody B\\nfooter {i}\\n\")\n             for i in range(4)]\n    records = extract_pages(\"threshold.pdf\", fake_reader(pages))\n    assert clean_document(records) == records\n\n\ndef write_gold(path, anchor):\n    label = {\"id\": \"QX\", \"gold\": [{\"file\": \"handbook.pdf\", \"page\": 1, \"anchor\": anchor}]}\n    path.write_text(json.dumps(label) + \"\\n\")\n\n\ndef test_gold_body_survives_cleanup(tmp_path, records):\n    path = tmp_path / \"qa.jsonl\"\n    write_gold(path, \"Record E1 has twelve pages.\")\n    assert verify_gold_preserved(records, path) == 1\n\n\ndef test_removed_gold_anchor_fails_closed(tmp_path, records):\n    path = tmp_path / \"qa.jsonl\"\n    write_gold(path, \"DEMO HANDBOOK\")\n    with pytest.raises(ValueError, match=\"Cleanup removed gold evidence\"):\n        verify_gold_preserved(records, path)\n\n\ndef test_original_gold_anchor_must_exist(tmp_path, records):\n    path = tmp_path / \"qa.jsonl\"\n    write_gold(path, \"nonexistent evidence\")\n    with pytest.raises(ValueError, match=\"Original evidence missing\"):\n        verify_gold_preserved(records, path)\n\n\ndef test_missing_page_fails_gold_check(tmp_path, records):\n    path = tmp_path / \"qa.jsonl\"\n    write_gold(path, \"Record E1 has twelve pages.\")\n    with pytest.raises(ValueError, match=\"Original evidence missing\"):\n        verify_gold_preserved(records[1:], path)\n",
      "highlight": [
        [
          143,
          147
        ]
      ],
      "goal": "Reject a missing original page identity",
      "mentor": [
        "Add a regression check covering a gold label whose physical page record was removed from the list. This test exercises the real application or a controlled failure, verifying the intended page-ingestion contract."
      ],
      "check": "What happens if an ingested page referenced by the benchmark is missing?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:80"
    },
    {
      "id": 81,
      "title": "Verify JSONL retains provenance and before-after fields",
      "phase": "Verify the ingestion contract",
      "path": "tests/test_ingestion.py",
      "snapshot": "import json\nfrom pathlib import Path\nfrom types import SimpleNamespace\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus\n\nfrom page_ingest.cleanup import clean_document\nfrom page_ingest.extract import extract_pages\nfrom page_ingest.pipeline import ingest_corpus, verify_gold_preserved, write_records\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef records(readers):\n    return ingest_corpus(readers)\n\n\ndef test_physical_identity_and_labels(records):\n    assert [(r.file, r.page, r.page_label) for r in records] == [\n        (\"handbook.pdf\", 1, \"i\"), (\"handbook.pdf\", 2, \"ii\"),\n        (\"handbook.pdf\", 3, \"App-1\"), (\"handbook.pdf\", 4, \"App-2\"),\n    ]\n    assert all(r.label_source == \"pdf_metadata\" for r in records)\n\n\ndef test_raw_extraction_preserved(readers, records):\n    for page, record in zip(readers[\"handbook.pdf\"].pages, records, strict=True):\n        assert record.raw_text == page.extract_text()\n\n\ndef test_recurring_header_and_footer_removed(records):\n    assert [edge.edge for edge in records[0].removed_edges] == [\"header\", \"footer\"]\n    assert \"DEMO HANDBOOK\" not in records[0].cleaned_text\n    assert \"TRAINING SAMPLE FOOTER\" not in records[0].cleaned_text\n\n\ndef test_repeated_body_preserved(records):\n    assert all(\"Always retain this body sentence.\" in r.cleaned_text for r in records[:2])\n    assert \"DEMO HANDBOOK\" in records[1].cleaned_text\n\n\ndef test_removed_edge_audit_can_reconstruct_raw(records):\n    for record in records[:2]:\n        clean = iter(record.cleaned_text.splitlines(keepends=True))\n        removed = {edge.line: edge.text for edge in record.removed_edges}\n        original = [removed[i] if i in removed else next(clean)\n                    for i in range(1, len(record.raw_text.splitlines()) + 1)]\n        assert \"\".join(original) == record.raw_text\n\n\ndef test_blank_and_image_only_flags(records):\n    assert [r.status for r in records] == [\"text\", \"text\", \"no_text\", \"image_only\"]\n    assert all(not r.removed_edges for r in records[2:])\n    assert all(not (r.cleaned_text or \"\").strip() for r in records[2:])\n\n\ndef fake_page(raw):\n    return SimpleNamespace(extract_text=lambda: raw, images=[])\n\n\ndef fake_reader(pages):\n    return SimpleNamespace(pages=pages, trailer={\"/Root\": {}})\n\n\ndef test_fallback_labels_and_absent_text():\n    records = extract_pages(\"fake.pdf\", fake_reader([fake_page(None)]))\n    assert records[0].page_label == \"1\"\n    assert records[0].label_source == \"physical_index\"\n    assert records[0].status == \"no_text\"\n    assert records[0].raw_text is None\n\n\ndef test_unreadable_page_is_not_silently_dropped():\n    def broken():\n        raise ValueError(\"broken stream\")\n    page = SimpleNamespace(extract_text=broken, images=[])\n    record = extract_pages(\"broken.pdf\", fake_reader([page]))[0]\n    assert record.status == \"unreadable\"\n    assert record.raw_text is None and record.cleaned_text is None\n    assert record.error == \"ValueError\"\n\n\ndef test_no_cross_document_header_votes():\n    text = \"HEADER\\nbody one\\nbody two\\nFOOTER\\n\"\n    readers = {\"one.pdf\": fake_reader([fake_page(text)]),\n               \"two.pdf\": fake_reader([fake_page(text)])}\n    records = ingest_corpus(readers)\n    assert all(r.cleaned_text == text and not r.removed_edges for r in records)\n\n\ndef test_short_pages_are_not_cleaned():\n    text = \"Heading\\nOne body line\\n\"\n    records = extract_pages(\"short.pdf\", fake_reader([fake_page(text), fake_page(text)]))\n    assert clean_document(records) == records\n\n\ndef test_nonrecurring_boundaries_stay():\n    pages = [fake_page(f\"Title {i}\\nbody\\nmore content\\nPage {i}\\n\") for i in range(3)]\n    records = extract_pages(\"numbered.pdf\", fake_reader(pages))\n    assert clean_document(records) == records\n\n\ndef test_requires_sixty_percent_of_eligible_pages():\n    pages = [fake_page(f\"{'Shared' if i < 2 else f'Other {i}'}\\nbody A\\nbody B\\nfooter {i}\\n\")\n             for i in range(4)]\n    records = extract_pages(\"threshold.pdf\", fake_reader(pages))\n    assert clean_document(records) == records\n\n\ndef write_gold(path, anchor):\n    label = {\"id\": \"QX\", \"gold\": [{\"file\": \"handbook.pdf\", \"page\": 1, \"anchor\": anchor}]}\n    path.write_text(json.dumps(label) + \"\\n\")\n\n\ndef test_gold_body_survives_cleanup(tmp_path, records):\n    path = tmp_path / \"qa.jsonl\"\n    write_gold(path, \"Record E1 has twelve pages.\")\n    assert verify_gold_preserved(records, path) == 1\n\n\ndef test_removed_gold_anchor_fails_closed(tmp_path, records):\n    path = tmp_path / \"qa.jsonl\"\n    write_gold(path, \"DEMO HANDBOOK\")\n    with pytest.raises(ValueError, match=\"Cleanup removed gold evidence\"):\n        verify_gold_preserved(records, path)\n\n\ndef test_original_gold_anchor_must_exist(tmp_path, records):\n    path = tmp_path / \"qa.jsonl\"\n    write_gold(path, \"nonexistent evidence\")\n    with pytest.raises(ValueError, match=\"Original evidence missing\"):\n        verify_gold_preserved(records, path)\n\n\ndef test_missing_page_fails_gold_check(tmp_path, records):\n    path = tmp_path / \"qa.jsonl\"\n    write_gold(path, \"Record E1 has twelve pages.\")\n    with pytest.raises(ValueError, match=\"Original evidence missing\"):\n        verify_gold_preserved(records[1:], path)\n\n\ndef test_write_records_preserves_metadata_and_refuses_overwrite(tmp_path, records):\n    path = tmp_path / \"records.jsonl\"\n    write_records(records, path)\n    data = [json.loads(line) for line in path.read_text().splitlines()]\n    assert len(data) == 4\n    assert data[0][\"raw_text\"] == records[0].raw_text\n    assert data[0][\"page_label\"] == \"i\" and data[0][\"page\"] == 1\n    assert data[0][\"removed_edges\"][0][\"edge\"] == \"header\"\n",
      "highlight": [
        [
          150,
          157
        ]
      ],
      "goal": "Verify JSONL retains provenance and before-after fields",
      "mentor": [
        "The earlier pipeline produced immutable records. Write the actual fixture to a temporary JSONL file and verify the preserved raw value, physical label and original audit metadata survive serialization."
      ],
      "check": "Why test exported text instead of only the in-memory dataclass?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:81"
    },
    {
      "id": 82,
      "title": "Prevent accidental overwrite of earlier ingestion output",
      "phase": "Verify the ingestion contract",
      "path": "tests/test_ingestion.py",
      "snapshot": "import json\nfrom pathlib import Path\nfrom types import SimpleNamespace\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus\n\nfrom page_ingest.cleanup import clean_document\nfrom page_ingest.extract import extract_pages\nfrom page_ingest.pipeline import ingest_corpus, verify_gold_preserved, write_records\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef records(readers):\n    return ingest_corpus(readers)\n\n\ndef test_physical_identity_and_labels(records):\n    assert [(r.file, r.page, r.page_label) for r in records] == [\n        (\"handbook.pdf\", 1, \"i\"), (\"handbook.pdf\", 2, \"ii\"),\n        (\"handbook.pdf\", 3, \"App-1\"), (\"handbook.pdf\", 4, \"App-2\"),\n    ]\n    assert all(r.label_source == \"pdf_metadata\" for r in records)\n\n\ndef test_raw_extraction_preserved(readers, records):\n    for page, record in zip(readers[\"handbook.pdf\"].pages, records, strict=True):\n        assert record.raw_text == page.extract_text()\n\n\ndef test_recurring_header_and_footer_removed(records):\n    assert [edge.edge for edge in records[0].removed_edges] == [\"header\", \"footer\"]\n    assert \"DEMO HANDBOOK\" not in records[0].cleaned_text\n    assert \"TRAINING SAMPLE FOOTER\" not in records[0].cleaned_text\n\n\ndef test_repeated_body_preserved(records):\n    assert all(\"Always retain this body sentence.\" in r.cleaned_text for r in records[:2])\n    assert \"DEMO HANDBOOK\" in records[1].cleaned_text\n\n\ndef test_removed_edge_audit_can_reconstruct_raw(records):\n    for record in records[:2]:\n        clean = iter(record.cleaned_text.splitlines(keepends=True))\n        removed = {edge.line: edge.text for edge in record.removed_edges}\n        original = [removed[i] if i in removed else next(clean)\n                    for i in range(1, len(record.raw_text.splitlines()) + 1)]\n        assert \"\".join(original) == record.raw_text\n\n\ndef test_blank_and_image_only_flags(records):\n    assert [r.status for r in records] == [\"text\", \"text\", \"no_text\", \"image_only\"]\n    assert all(not r.removed_edges for r in records[2:])\n    assert all(not (r.cleaned_text or \"\").strip() for r in records[2:])\n\n\ndef fake_page(raw):\n    return SimpleNamespace(extract_text=lambda: raw, images=[])\n\n\ndef fake_reader(pages):\n    return SimpleNamespace(pages=pages, trailer={\"/Root\": {}})\n\n\ndef test_fallback_labels_and_absent_text():\n    records = extract_pages(\"fake.pdf\", fake_reader([fake_page(None)]))\n    assert records[0].page_label == \"1\"\n    assert records[0].label_source == \"physical_index\"\n    assert records[0].status == \"no_text\"\n    assert records[0].raw_text is None\n\n\ndef test_unreadable_page_is_not_silently_dropped():\n    def broken():\n        raise ValueError(\"broken stream\")\n    page = SimpleNamespace(extract_text=broken, images=[])\n    record = extract_pages(\"broken.pdf\", fake_reader([page]))[0]\n    assert record.status == \"unreadable\"\n    assert record.raw_text is None and record.cleaned_text is None\n    assert record.error == \"ValueError\"\n\n\ndef test_no_cross_document_header_votes():\n    text = \"HEADER\\nbody one\\nbody two\\nFOOTER\\n\"\n    readers = {\"one.pdf\": fake_reader([fake_page(text)]),\n               \"two.pdf\": fake_reader([fake_page(text)])}\n    records = ingest_corpus(readers)\n    assert all(r.cleaned_text == text and not r.removed_edges for r in records)\n\n\ndef test_short_pages_are_not_cleaned():\n    text = \"Heading\\nOne body line\\n\"\n    records = extract_pages(\"short.pdf\", fake_reader([fake_page(text), fake_page(text)]))\n    assert clean_document(records) == records\n\n\ndef test_nonrecurring_boundaries_stay():\n    pages = [fake_page(f\"Title {i}\\nbody\\nmore content\\nPage {i}\\n\") for i in range(3)]\n    records = extract_pages(\"numbered.pdf\", fake_reader(pages))\n    assert clean_document(records) == records\n\n\ndef test_requires_sixty_percent_of_eligible_pages():\n    pages = [fake_page(f\"{'Shared' if i < 2 else f'Other {i}'}\\nbody A\\nbody B\\nfooter {i}\\n\")\n             for i in range(4)]\n    records = extract_pages(\"threshold.pdf\", fake_reader(pages))\n    assert clean_document(records) == records\n\n\ndef write_gold(path, anchor):\n    label = {\"id\": \"QX\", \"gold\": [{\"file\": \"handbook.pdf\", \"page\": 1, \"anchor\": anchor}]}\n    path.write_text(json.dumps(label) + \"\\n\")\n\n\ndef test_gold_body_survives_cleanup(tmp_path, records):\n    path = tmp_path / \"qa.jsonl\"\n    write_gold(path, \"Record E1 has twelve pages.\")\n    assert verify_gold_preserved(records, path) == 1\n\n\ndef test_removed_gold_anchor_fails_closed(tmp_path, records):\n    path = tmp_path / \"qa.jsonl\"\n    write_gold(path, \"DEMO HANDBOOK\")\n    with pytest.raises(ValueError, match=\"Cleanup removed gold evidence\"):\n        verify_gold_preserved(records, path)\n\n\ndef test_original_gold_anchor_must_exist(tmp_path, records):\n    path = tmp_path / \"qa.jsonl\"\n    write_gold(path, \"nonexistent evidence\")\n    with pytest.raises(ValueError, match=\"Original evidence missing\"):\n        verify_gold_preserved(records, path)\n\n\ndef test_missing_page_fails_gold_check(tmp_path, records):\n    path = tmp_path / \"qa.jsonl\"\n    write_gold(path, \"Record E1 has twelve pages.\")\n    with pytest.raises(ValueError, match=\"Original evidence missing\"):\n        verify_gold_preserved(records[1:], path)\n\n\ndef test_write_records_preserves_metadata_and_refuses_overwrite(tmp_path, records):\n    path = tmp_path / \"records.jsonl\"\n    write_records(records, path)\n    data = [json.loads(line) for line in path.read_text().splitlines()]\n    assert len(data) == 4\n    assert data[0][\"raw_text\"] == records[0].raw_text\n    assert data[0][\"page_label\"] == \"i\" and data[0][\"page\"] == 1\n    assert data[0][\"removed_edges\"][0][\"edge\"] == \"header\"\n    with pytest.raises(FileExistsError):\n        write_records(records, path)\n",
      "highlight": [
        [
          158,
          159
        ]
      ],
      "goal": "Prevent accidental overwrite of earlier ingestion output",
      "mentor": [
        "The output from a previous fixture run already exists. Verify that reusing the same output path causes a controlled file-exists failure rather than erasing the prior exported data."
      ],
      "check": "Which exception indicates an existing exclusive output file?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:82"
    },
    {
      "id": 83,
      "title": "Run the complete ingestion regression suite",
      "phase": "Verify the ingestion contract",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Run the complete ingestion regression suite",
      "mentor": [
        "The ingestion contract now has tests for real PDF layouts, extraction status, stable provenance, reversible removal and evidence protection. Run every case against the installed packages."
      ],
      "check": "What does the regression suite verify without claiming retrieval performance?",
      "links": [],
      "command": "uv run --locked pytest -q",
      "output": "Expected: 17 passed.",
      "focus": null,
      "eventId": "step:83"
    },
    {
      "id": 84,
      "title": "Inspect all output files",
      "phase": "Verify the ingestion contract",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect all output files",
      "mentor": [
        "The fixture and full corpus have separate generated files. Inspect their presence before final review; neither exported dataset needs to overwrite the earlier frozen gold questions."
      ],
      "check": "Which project file must remain unchanged during ingestion?",
      "links": [],
      "command": "ls -lh fixture-records.jsonl records.jsonl",
      "output": "Expected: both local JSONL outputs are present.",
      "focus": null,
      "eventId": "step:84"
    }
  ],
  "result": {
    "id": 85,
    "title": "Your finished page-aware ingestion pipeline",
    "description": "Real local outputs show metadata, raw and cleaned text for a four-page synthetic PDF, plus actual integration with the earlier 366-page NIST corpus.",
    "examples": [
      {
        "title": "Inspect a real before-after fixture page",
        "url": "uv run --locked pdf-ingest --fixture fixtures --output fixture-records.jsonl --preview",
        "method": "CLI",
        "status": "Exit 0",
        "body": "Pages: 4 across 1 PDFs\nExtraction: text=2, no_text=1, image_only=1, unreadable=0\nRemoved edge lines: 4\n{\n  \"file\": \"handbook.pdf\",\n  \"page\": 1,\n  \"page_label\": \"i\",\n  \"label_source\": \"pdf_metadata\",\n  \"status\": \"text\",\n  \"raw_text\": \"DEMO HANDBOOK\\nRecord E1 has twelve pages.\\nAlways retain this body sentence.\\nThe first section is about records.\\nTRAINING SAMPLE FOOTER\\n\",\n  \"cleaned_text\": \"Record E1 has twelve pages.\\nAlways retain this body sentence.\\nThe first section is about records.\\n\",\n  \"removed_edges\": [\n    {\n      \"edge\": \"header\",\n      \"line\": 1,\n      \"text\": \"DEMO HANDBOOK\\n\"\n    },\n    {\n      \"edge\": \"footer\",\n      \"line\": 5,\n      \"text\": \"TRAINING SAMPLE FOOTER\\n\"\n    }\n  ],\n  \"error\": null\n}\nOutput: fixture-records.jsonl",
        "bodyLabel": "stdout · actual local run",
        "step": 56
      },
      {
        "title": "Ingest all frozen NIST documents",
        "url": "uv run --locked pdf-ingest --corpus-project ../../ai-d02-m01-document-corpus/project --output records.jsonl",
        "method": "CLI",
        "status": "Exit 0",
        "body": "Pages: 366 across 3 PDFs\nExtraction: text=366, no_text=0, image_only=0, unreadable=0\nRemoved edge lines: 362\nGold anchors preserved in raw and cleaned pages: 30\nOutput: records.jsonl",
        "bodyLabel": "stdout · actual local run",
        "step": 57
      }
    ],
    "tests": {
      "command": "uv run --locked pytest -q",
      "total": 17,
      "failures": 0,
      "errors": 0,
      "result": "17 passed",
      "step": 83
    },
    "note": "Real verification: 366 distinct physical page identities, exact raw extraction retained, 362 recurring edge lines removed, all 30 gold references preserved. Cleanup is a conservative extracted-line heuristic, not layout understanding or OCR. It may leave varying headers and footers or remove meaningful repeated boundary lines; review audits and retain raw text. The unreadable status is tested via a controlled synthetic failure."
  },
  "review": {
    "id": 86,
    "title": "Learning and confidence checklist",
    "description": "Check only skills you can explain or reproduce independently. These checks are self-assessment, not measured mastery.",
    "items": [
      {
        "id": "upstream",
        "label": "I can install and import the real prior corpus validation package.",
        "step": 11
      },
      {
        "id": "identity",
        "label": "I can explain why file and physical page form the evidence identity.",
        "step": 21
      },
      {
        "id": "labels",
        "label": "I can use PDF page-label metadata or physical fallback.",
        "step": 26
      },
      {
        "id": "extract",
        "label": "I can extract and record each physical page separately.",
        "step": 27
      },
      {
        "id": "flags",
        "label": "I can distinguish text, image-only, no-text and unreadable statuses.",
        "step": 28
      },
      {
        "id": "raw",
        "label": "I can preserve raw text while building a separate cleaned representation.",
        "step": 37
      },
      {
        "id": "candidates",
        "label": "I can choose only eligible first and last nonblank lines.",
        "step": 32
      },
      {
        "id": "threshold",
        "label": "I can explain the recurrence threshold and document scope.",
        "step": 35
      },
      {
        "id": "audit",
        "label": "I can reconstruct exact raw text from a cleanup audit.",
        "step": 67
      },
      {
        "id": "body",
        "label": "I can retain repeated body text rather than use global replacement.",
        "step": 66
      },
      {
        "id": "gold",
        "label": "I can fail closed if cleanup removes required gold evidence.",
        "step": 42
      },
      {
        "id": "export",
        "label": "I can write one JSONL record per original physical page.",
        "step": 43
      },
      {
        "id": "real",
        "label": "I can run verification on the full frozen corpus.",
        "step": 57
      },
      {
        "id": "tests",
        "label": "I can run the actual fixture and negative regression checks.",
        "step": 83
      }
    ]
  }
};
